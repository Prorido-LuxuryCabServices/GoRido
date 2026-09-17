import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import ImageKit from 'imagekit';
import Car from '../models/Car.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const carsDir = path.resolve(__dirname, '../../cloudinary_backup/cars');
const manifestPath = path.join(__dirname, 'multiViewsImageKitMap.json');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

const classifyView = (filename) => {
    const lower = filename.toLowerCase();
    if (lower.includes('f3qv') || lower.includes('f3vq')) return 'f3qv';
    if (lower.includes('r3qv') || lower.includes('r3vq') || lower.includes('rear')) return 'rear';
    if (lower.includes('inside')) return 'inside';
    if (lower.includes('side')) return 'side';
    if (lower.includes('front')) return 'front';
    return null;
};

// Clean vehicle base name for matching
const extractVehicleKey = (filename) => {
    return filename
        .replace(/\.[^/.]+$/, '') // remove extension
        .replace(/(_|\s|-)?(f3qv|f3vq|r3qv|r3vq|frontview|front|insideview|inside|sideview|side|view)(\s*\([0-9]+\))?/gi, '')
        .replace(/[^a-zA-Z0-9]/g, '')
        .toLowerCase();
};

async function main() {
    console.log('===========================================================');
    console.log('🚀 GoRido Multi-Angle Fleet Views ImageKit Migration');
    console.log('===========================================================');
    console.log('Destination folder: /gorido/fleet/views/');
    console.log('Target ImageKit Endpoint:', process.env.IMAGEKIT_URL_ENDPOINT);

    const files = fs.readdirSync(carsDir).filter(f => f.endsWith('.png') || f.endsWith('.webp') || f.endsWith('.jpg'));
    console.log(`Found ${files.length} multi-angle images to process.\n`);

    // Load existing manifest if restarting to avoid duplicate uploads
    let uploadedMap = {};
    if (fs.existsSync(manifestPath)) {
        try {
            uploadedMap = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            console.log(`Loaded ${Object.keys(uploadedMap).length} already uploaded views from manifest.`);
        } catch (e) {}
    }

    let successCount = 0;
    let skipCount = 0;
    let failCount = 0;

    // Process uploads with concurrency control (batch of 3)
    const BATCH_SIZE = 3;
    for (let i = 0; i < files.length; i += BATCH_SIZE) {
        const batch = files.slice(i, i + BATCH_SIZE);

        await Promise.all(batch.map(async (file) => {
            if (uploadedMap[file]) {
                skipCount++;
                return;
            }

            const filePath = path.join(carsDir, file);
            const buffer = fs.readFileSync(filePath);

            try {
                const res = await imagekit.upload({
                    file: buffer,
                    fileName: file,
                    folder: '/gorido/fleet/views/',
                    useUniqueFileName: false
                });
                uploadedMap[file] = res.url;
                successCount++;
                console.log(`   [${successCount + skipCount}/${files.length}] Uploaded: ${file}`);
            } catch (err) {
                console.error(`   ❌ Failed ${file}: ${err.message}`);
                failCount++;
            }
        }));

        // Periodically save manifest
        if (i % 30 === 0) {
            fs.writeFileSync(manifestPath, JSON.stringify(uploadedMap, null, 2), 'utf8');
        }

        // Throttle
        await new Promise(r => setTimeout(r, 120));
    }

    fs.writeFileSync(manifestPath, JSON.stringify(uploadedMap, null, 2), 'utf8');
    console.log(`\n🎉 Upload Phase Complete: ${successCount} new, ${skipCount} cached, ${failCount} failed.`);

    // ---------------------------------------------------------
    // Organize by Vehicle Key & View Type
    // ---------------------------------------------------------
    const vehicleViews = {};
    for (const [file, url] of Object.entries(uploadedMap)) {
        const view = classifyView(file);
        const key = extractVehicleKey(file);
        if (!view || !key) continue;

        if (!vehicleViews[key]) vehicleViews[key] = {};
        vehicleViews[key][view] = url;
    }

    console.log(`\nAggregated views for ${Object.keys(vehicleViews).length} vehicle models.`);

    // ---------------------------------------------------------
    // Connect to MongoDB and Populate car.images
    // ---------------------------------------------------------
    console.log('\nConnecting to MongoDB to update Car multi-angle views...');
    await mongoose.connect(process.env.MONGODB_URI);

    const cars = await Car.find({});
    console.log(`Found ${cars.length} cars in MongoDB.`);

    let dbUpdated = 0;
    for (const car of cars) {
        const cleanName = (car.name || car.model || '')
            .replace(/\s*\([^)]*\)/g, '')
            .replace(/[^a-zA-Z0-9]/g, '')
            .toLowerCase();

        // Find best matching key in vehicleViews
        let matchedViews = vehicleViews[cleanName];

        if (!matchedViews) {
            // Partial matching
            const foundKey = Object.keys(vehicleViews).find(k => cleanName.includes(k) || k.includes(cleanName));
            if (foundKey) {
                matchedViews = vehicleViews[foundKey];
            }
        }

        if (matchedViews) {
            car.images = {
                f3qv: matchedViews.f3qv || car.image,
                front: matchedViews.front || car.image,
                inside: matchedViews.inside || car.image,
                side: matchedViews.side || car.image,
                rear: matchedViews.rear || car.image
            };
            await car.save();
            dbUpdated++;
            console.log(`   ✅ Synced views for [${car.brand} - ${car.model}] -> ${Object.keys(matchedViews).length} unique views`);
        } else {
            console.log(`   ⚠️ No multi-views found for [${car.brand} - ${car.model}], setting fallback to main image`);
            car.images = {
                f3qv: car.image,
                front: car.image,
                inside: car.image,
                side: car.image,
                rear: car.image
            };
            await car.save();
            dbUpdated++;
        }
    }

    console.log(`\n🎉 MongoDB Multi-Angle Views Sync Complete: ${dbUpdated}/${cars.length} cars populated!`);
    await mongoose.disconnect();
    console.log('✨ All operations completed successfully!');
}

main().catch(err => {
    console.error('Fatal Error:', err);
    process.exit(1);
});
