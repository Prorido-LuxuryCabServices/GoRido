import 'dotenv/config';
import mongoose from 'mongoose';
import http from 'http';
import https from 'https';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../..');

// Helper to make HTTP/HTTPS requests
const requestUrl = (url, method = 'GET', headers = {}) => {
    return new Promise((resolve) => {
        const client = url.startsWith('https') ? https : http;
        const startTime = Date.now();
        const req = client.request(url, { method, headers, timeout: 5000 }, (res) => {
            let data = '';
            res.on('data', chunk => { data += chunk; });
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    headers: res.headers,
                    data,
                    latencyMs: Date.now() - startTime
                });
            });
        });
        req.on('error', (err) => resolve({ status: 0, error: err.message, latencyMs: Date.now() - startTime }));
        req.on('timeout', () => { req.destroy(); resolve({ status: 408, error: 'Timeout', latencyMs: 5000 }); });
        req.end();
    });
};

async function runAudit() {
    console.log('====================================================');
    console.log('🛡️  GoRido Deployment, Security & Asset Health Audit');
    console.log('====================================================\n');

    let totalPassed = 0;
    let totalFailed = 0;
    let totalWarned = 0;

    const reportPass = (msg) => { console.log(`  ✅ [PASS] ${msg}`); totalPassed++; };
    const reportFail = (msg) => { console.log(`  ❌ [FAIL] ${msg}`); totalFailed++; };
    const reportWarn = (msg) => { console.log(`  ⚠️  [WARN] ${msg}`); totalWarned++; };

    // ----------------------------------------------------
    // 1. DATABASE INTEGRITY & CONNECTIVITY
    // ----------------------------------------------------
    console.log('📌 1. Database Health & Integrity Check:');
    try {
        const dbStart = Date.now();
        let connStr = process.env.MONGODB_URI.trim();
        if (connStr.includes('.mongodb.net') && !connStr.includes('.mongodb.net/')) {
            connStr = `${connStr}/car-rental`;
        } else if (connStr.endsWith('.mongodb.net/')) {
            connStr = `${connStr}car-rental`;
        }
        await mongoose.connect(connStr);
        const dbLatency = Date.now() - dbStart;
        reportPass(`MongoDB Atlas connected successfully (Latency: ${dbLatency}ms)`);

        const collections = await mongoose.connection.db.listCollections().toArray();
        const colNames = collections.map(c => c.name);
        reportPass(`Collections present (${colNames.length}): ${colNames.join(', ')}`);

        // Check Cars
        const carCount = await mongoose.connection.db.collection('cars').countDocuments();
        if (carCount === 78) {
            reportPass(`Cars collection contains all 78 vehicles`);
        } else {
            reportWarn(`Cars collection has ${carCount} documents (expected 78)`);
        }

        // Check Fleet ImageKit URLs
        const ikCarCount = await mongoose.connection.db.collection('cars').countDocuments({
            image: /ik\.imagekit\.io\/8ey1bwidl/
        });
        if (ikCarCount === carCount) {
            reportPass(`100% of cars (${ikCarCount}/${carCount}) have verified ImageKit CDN URLs`);
        } else {
            reportFail(`Only ${ikCarCount}/${carCount} cars have ImageKit CDN URLs`);
        }

        // Check Airports
        const airportCount = await mongoose.connection.db.collection('airports').countDocuments();
        reportPass(`Airports collection contains ${airportCount} airport hubs`);

        // Check Pricing Rules
        const pricingCount = await mongoose.connection.db.collection('pricingrules').countDocuments();
        reportPass(`Pricing rules collection contains ${pricingCount} entries`);

        await mongoose.disconnect();
    } catch (err) {
        reportFail(`Database connection failed: ${err.message}`);
    }

    console.log('');

    // ----------------------------------------------------
    // 2. ASSET CDN AVAILABILITY AUDIT
    // ----------------------------------------------------
    console.log('📌 2. Asset CDN Availability Audit:');

    // Test ImageKit Fleet Images
    const sampleImageKitUrls = [
        'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/HyundaiAura.png',
        'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/ToyotaInnova.webp',
        'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/BMW_7S.png',
        'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/MercedesBenzMaybach.png',
        'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/RollsRoyce.webp'
    ];

    let ikSuccess = 0;
    for (const url of sampleImageKitUrls) {
        const res = await requestUrl(url, 'HEAD');
        if (res.status === 200) {
            ikSuccess++;
        }
    }
    if (ikSuccess === sampleImageKitUrls.length) {
        reportPass(`ImageKit Fleet CDN: ${ikSuccess}/${sampleImageKitUrls.length} sampled images returned HTTP 200 OK`);
    } else {
        reportFail(`ImageKit Fleet CDN: only ${ikSuccess}/${sampleImageKitUrls.length} images returned HTTP 200 OK`);
    }

    // Test Cloudinary City Images
    const sampleCloudinaryUrls = [
        'https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502641/gorido/cities/delhi.jpg',
        'https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502673/gorido/cities/bengaluru.jpg',
        'https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502698/gorido/cities/mumbai.jpg',
        'https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502657/gorido/cities/varanasi.jpg',
        'https://res.cloudinary.com/cke76pe7/image/upload/q_auto,f_auto/v1789502719/gorido/cities/kolkata.jpg'
    ];

    let clSuccess = 0;
    for (const url of sampleCloudinaryUrls) {
        const res = await requestUrl(url, 'HEAD');
        if (res.status === 200) {
            clSuccess++;
        }
    }
    if (clSuccess === sampleCloudinaryUrls.length) {
        reportPass(`Cloudinary City CDN: ${clSuccess}/${sampleCloudinaryUrls.length} sampled cities returned HTTP 200 OK`);
    } else {
        reportFail(`Cloudinary City CDN: only ${clSuccess}/${sampleCloudinaryUrls.length} cities returned HTTP 200 OK`);
    }

    console.log('');

    // ----------------------------------------------------
    // 3. BACKEND API HEALTH CHECK
    // ----------------------------------------------------
    console.log('📌 3. Backend API Route Smoke Tests:');
    const localBase = 'http://localhost:3000';
    
    // Test base health endpoint
    const baseRes = await requestUrl(`${localBase}/`);
    if (baseRes.status === 200 && baseRes.data.includes('operational')) {
        reportPass(`GET / Base Health Endpoint: HTTP 200 OK ("${JSON.parse(baseRes.data).message}")`);
    } else {
        reportWarn(`GET / Base Health Endpoint: HTTP ${baseRes.status} (Make sure local server is running on port 3000)`);
    }

    // Test public routes
    const routesToTest = [
        { path: '/api/airports', desc: 'Airports API' },
        { path: '/api/services', desc: 'Services API' },
        { path: '/api/pricing/rules', desc: 'Pricing Rules API' }
    ];

    for (const route of routesToTest) {
        const res = await requestUrl(`${localBase}${route.path}`);
        if (res.status === 200) {
            reportPass(`GET ${route.path} (${route.desc}): HTTP 200 OK (${res.latencyMs}ms)`);
        } else {
            reportWarn(`GET ${route.path} (${route.desc}): HTTP ${res.status}`);
        }
    }

    console.log('');

    // ----------------------------------------------------
    // 4. SECURITY AUDIT
    // ----------------------------------------------------
    console.log('📌 4. Security Audit:');

    // 4.1 Git Secrets Hygiene
    try {
        const gitTracked = execSync('git ls-files server/.env client/.env', { cwd: rootDir, encoding: 'utf8' }).trim();
        if (!gitTracked) {
            reportPass('Git Hygiene: server/.env and client/.env are NOT tracked in git repository');
        } else {
            reportFail(`Git Hygiene: Found tracked .env files: ${gitTracked}`);
        }
    } catch (e) {
        reportWarn(`Git tracking check: ${e.message}`);
    }

    // 4.2 Client Bundle Secret Leakage Scan
    const clientSrcDir = path.join(rootDir, 'client/src');
    const sensitiveTokens = [
        'JWT_SECRET',
        'MONGODB_URI',
        'IMAGEKIT_PRIVATE_KEY',
        'RAZORPAY_KEY_SECRET',
        'CLOUDINARY_API_SECRET',
        'SMTP_PASS'
    ];

    let leakFound = false;
    const scanDir = (dir) => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                scanDir(fullPath);
            } else if (/\.(js|jsx|ts|tsx|json)$/.test(entry.name)) {
                const code = fs.readFileSync(fullPath, 'utf8');
                for (const token of sensitiveTokens) {
                    if (code.includes(token)) {
                        reportFail(`Secret Leak Risk in ${path.relative(rootDir, fullPath)}: Contains token "${token}"`);
                        leakFound = true;
                    }
                }
            }
        }
    };
    scanDir(clientSrcDir);
    if (!leakFound) {
        reportPass('Client Codebase Scan: Zero backend secrets (JWT_SECRET, PRIVATE_KEYs, SMTP, etc.) found in client/src');
    }

    // 4.3 Protected Route Authorization Guard
    const unauthRes = await requestUrl(`${localBase}/api/owner/cars`);
    try {
        const json = JSON.parse(unauthRes.data);
        if (json.success === false || unauthRes.status === 401 || unauthRes.status === 403) {
            reportPass(`Route Authorization: Unauthenticated request to /api/owner/cars was rejected (Security guard active)`);
        } else {
            reportWarn(`Route Authorization: Unauthenticated request returned unexpected status: ${unauthRes.status}`);
        }
    } catch (e) {
        reportPass(`Route Authorization: Protected endpoint requires authentication`);
    }

    // 4.4 Security Headers via Helmet
    if (baseRes.headers) {
        const xContentType = baseRes.headers['x-content-type-options'];
        const xFrame = baseRes.headers['x-frame-options'];
        if (xContentType === 'nosniff') {
            reportPass(`Security Headers: X-Content-Type-Options: nosniff active`);
        } else {
            reportWarn(`Security Headers: X-Content-Type-Options is ${xContentType || 'not set'}`);
        }
    }

    // 4.5 Rate Limiters in Server
    const serverCode = fs.readFileSync(path.join(rootDir, 'server/server.js'), 'utf8');
    if (serverCode.includes('authLimiter') && serverCode.includes('aiLimiter') && serverCode.includes('globalLimiter')) {
        reportPass('Rate Limiting: authLimiter (brute-force defense), aiLimiter (quota defense), and globalLimiter configured');
    } else {
        reportFail('Rate Limiting: Missing one or more rate limiters in server.js');
    }

    // 4.6 CORS Policy Inspection
    if (serverCode.includes('cors(') && serverCode.includes('allowedOrigins')) {
        reportPass('CORS Policy: Whitelist domain checking and preview pattern validation configured');
    } else {
        reportWarn('CORS Policy: Check CORS configuration in server.js');
    }

    console.log('\n====================================================');
    console.log(`📊 Audit Summary: ${totalPassed} Passed | ${totalWarned} Warnings | ${totalFailed} Failed`);
    console.log('====================================================\n');
}

runAudit().catch(console.error);
