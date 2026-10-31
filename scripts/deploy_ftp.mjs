import * as ftp from 'basic-ftp';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Target GoRido FTP server
const FTP_HOST = process.env.FTP_SERVER || process.env.FTP_HOST || "mumult3.hostarmada.net";
const FTP_USER = process.env.FTP_USERNAME || process.env.FTP_USER || "ftpaccount@gorido.in";
const FTP_PASS = process.env.FTP_PASSWORD || process.env.FTP_PASS || "Z+Cuwb9=~r.PRj8wJPf";
const FTP_PORT = parseInt(process.env.FTP_PORT || '21', 10);

if (!FTP_USER.includes("gorido.in")) {
    throw new Error(`SAFETY CHECK FAILED: Refusing to upload to non-gorido account (${FTP_USER})!`);
}

async function deploy() {
    const client = new ftp.Client();
    client.ftp.verbose = false;

    const distPath = path.resolve(__dirname, '../client/dist');
    const indexHtmlPath = path.resolve(distPath, 'index.html');

    if (!fs.existsSync(distPath) || !fs.existsSync(indexHtmlPath)) {
        console.error(`❌ Build directory or index.html not found at: ${distPath}`);
        console.error("Please run 'npm run build' in client/ before deploying.");
        process.exit(1);
    }

    try {
        console.log(`Connecting to ${FTP_HOST}:${FTP_PORT} as ${FTP_USER}...`);
        await client.access({
            host: FTP_HOST,
            user: FTP_USER,
            password: FTP_PASS,
            port: FTP_PORT,
            secure: "explicit",
            secureOptions: {
                rejectUnauthorized: false
            }
        });

        console.log("✅ Authenticated to GoRido FTP server!");
        console.log(`Source directory: ${distPath}`);
        console.log("Uploading all build files to GoRido root (/)...");

        let lastReportedTime = Date.now();
        client.trackProgress(info => {
            const now = Date.now();
            if (now - lastReportedTime > 2000 || info.bytesOverall === info.bytes) {
                lastReportedTime = now;
                const mb = (info.bytesOverall / 1024 / 1024).toFixed(2);
                console.log(`  Transferring: ${info.name} [${mb} MB transferred]`);
            }
        });

        await client.uploadFromDir(distPath, "/");
        console.log("\n✅ All build files transferred to GoRido root!");

        // Upload .htaccess explicitly (often hidden by default in file systems)
        const htaccessPath = path.resolve(distPath, '.htaccess');
        if (fs.existsSync(htaccessPath)) {
            console.log("Ensuring .htaccess is uploaded...");
            await client.uploadFrom(htaccessPath, "/.htaccess");
            console.log("✅ /.htaccess verified!");
        }

        // Explicitly upload .well-known directory and AI manifests
        console.log("Ensuring .well-known and AI manifests are uploaded...");
        await client.ensureDir("/.well-known");
        const wellKnownArd = path.resolve(distPath, '.well-known/ard.json');
        if (fs.existsSync(wellKnownArd)) {
            await client.uploadFrom(wellKnownArd, "/.well-known/ard.json");
            console.log("✅ /.well-known/ard.json uploaded!");
        }
        const wellKnownCatalog = path.resolve(distPath, '.well-known/ai-catalog.json');
        if (fs.existsSync(wellKnownCatalog)) {
            await client.uploadFrom(wellKnownCatalog, "/.well-known/ai-catalog.json");
            console.log("✅ /.well-known/ai-catalog.json uploaded!");
        }
        const wellKnownPlugin = path.resolve(distPath, '.well-known/ai-plugin.json');
        if (fs.existsSync(wellKnownPlugin)) {
            await client.uploadFrom(wellKnownPlugin, "/.well-known/ai-plugin.json");
            console.log("✅ /.well-known/ai-plugin.json uploaded!");
        }

        await client.cd("/");
        const rootArd = path.resolve(distPath, 'ard.json');
        if (fs.existsSync(rootArd)) {
            await client.uploadFrom(rootArd, "/ard.json");
            console.log("✅ /ard.json uploaded!");
        }
        const rootCatalog = path.resolve(distPath, 'ai-catalog.json');
        if (fs.existsSync(rootCatalog)) {
            await client.uploadFrom(rootCatalog, "/ai-catalog.json");
            console.log("✅ /ai-catalog.json uploaded!");
        }

        console.log("\nListing root directory to verify deployment:");
        const list = await client.list("/");
        const keyFiles = list.filter(f => 
            f.name.endsWith('.html') || 
            f.name.endsWith('.xml') || 
            f.name === 'assets' || 
            f.name === '.htaccess'
        );
        for (const item of keyFiles) {
            console.log(`  ${item.isDirectory ? '[DIR]' : '[FILE]'} ${item.name} (${item.size} bytes)`);
        }

        console.log("\n🚀 DEPLOYMENT COMPLETED SUCCESSFULLY!");
    } catch (err) {
        console.error("❌ Deployment error:", err);
        process.exit(1);
    } finally {
        client.close();
    }
}

deploy();
