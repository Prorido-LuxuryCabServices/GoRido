import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import ImageKit from 'imagekit';
import Car from '../models/Car.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempFleetDir = path.join(__dirname, '.temp_fleet');
const seedFleetPath = path.join(__dirname, '../seedFleet.js');
const mapOutputPath = path.join(__dirname, 'fleetImageKitMap.json');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function main() {
    console.log('🚀 Starting GoRido Fleet ImageKit Migration...');
    console.log('Target ImageKit Endpoint:', process.env.IMAGEKIT_URL_ENDPOINT);

    if (!fs.existsSync(tempFleetDir)) {
        throw new Error(`.temp_fleet directory does not exist at ${tempFleetDir}`);
    }

    const files = fs.readdirSync(tempFleetDir).filter(f => !f.startsWith('.'));
    console.log(`Found ${files.length} images to upload.\n`);

    const uploadedMap = {};
    let successCount = 0;
    let failCount = 0;

    // 1. Upload files to ImageKit with small delay between requests
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const filePath = path.join(tempFleetDir, file);
        const fileBuffer = fs.readFileSync(filePath);

        try {
            console.log(`[${i + 1}/${files.length}] Uploading ${file}...`);
            const uploadRes = await imagekit.upload({
                file: fileBuffer,
                fileName: file,
                folder: '/gorido/fleet/',
                useUniqueFileName: false
            });

            uploadedMap[file] = uploadRes.url;
            uploadedMap[file.toLowerCase()] = uploadRes.url;
            successCount++;
            console.log(`   ✅ URL: ${uploadRes.url}`);
        } catch (err) {
            console.error(`   ❌ Failed to upload ${file}:`, err.message);
            failCount++;
        }

        // 150ms throttle to stay comfortably within rate limits
        await new Promise(r => setTimeout(r, 150));
    }

    console.log(`\nUpload complete: ${successCount} succeeded, ${failCount} failed.`);
    fs.writeFileSync(mapOutputPath, JSON.stringify(uploadedMap, null, 2), 'utf8');
    console.log(`Saved mapping to ${mapOutputPath}`);

    // 2. Update seedFleet.js with the new ImageKit URLs
    console.log('\nUpdating server/seedFleet.js...');
    let seedFleetContent = fs.readFileSync(seedFleetPath, 'utf8');
    let replacedInSeed = 0;

    // Replace prorido URLs matching filename
    for (const [filename, ikUrl] of Object.entries(uploadedMap)) {
        const escaped = filename.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`https:\\/\\/www\\.prorido\\.com\\/[^\\s"']*\\/${escaped}`, 'gi');
        if (regex.test(seedFleetContent)) {
            seedFleetContent = seedFleetContent.replace(regex, ikUrl);
            replacedInSeed++;
        }
    }

    fs.writeFileSync(seedFleetPath, seedFleetContent, 'utf8');
    console.log(`✅ Updated server/seedFleet.js (${replacedInSeed} vehicle asset URLs updated)`);

    // 3. Update MongoDB database cars collection
    console.log('\nConnecting to MongoDB to update Car documents...');
    await mongoose.connect(process.env.MONGODB_URI);

    const { vehicleAssets } = await import(`../seedFleet.js?updateTime=${Date.now()}`);
    const cars = await Car.find({});
    console.log(`Found ${cars.length} cars in MongoDB.`);

    let dbUpdated = 0;
    for (const car of cars) {
        const fullName = car.name || car.model || '';
        const cleanName = fullName.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();
        
        let matchedUrl = null;

        // Primary: Match from vehicleAssets
        if (vehicleAssets) {
            const matchedKey = Object.keys(vehicleAssets).find(k => cleanName.includes(k) || k.includes(cleanName));
            if (matchedKey && vehicleAssets[matchedKey]?.image) {
                matchedUrl = vehicleAssets[matchedKey].image;
            }
        }

        // Secondary: Direct filename matching
        if (!matchedUrl || !matchedUrl.includes('imagekit.io')) {
            for (const [key, url] of Object.entries(uploadedMap)) {
                const baseName = key.replace(/\.[^/.]+$/, '').toLowerCase();
                const cleanAlphanumeric = cleanName.replace(/[^a-z0-9]/g, '');
                const baseAlphanumeric = baseName.replace(/[^a-z0-9]/g, '');

                if (cleanAlphanumeric === baseAlphanumeric || cleanAlphanumeric.includes(baseAlphanumeric) || baseAlphanumeric.includes(cleanAlphanumeric)) {
                    matchedUrl = url;
                    break;
                }
            }
        }

        if (matchedUrl && matchedUrl.includes('imagekit.io')) {
            car.image = matchedUrl;
            await car.save();
            dbUpdated++;
            console.log(`   ✅ Updated [${car.brand} - ${car.model}] -> ${matchedUrl}`);
        } else {
            console.log(`   ⚠️ No ImageKit match for [${car.brand} - ${car.model}] (Current: ${car.image})`);
        }
    }

    console.log(`\n🎉 Database Update Complete: ${dbUpdated}/${cars.length} cars updated with ImageKit URLs!`);
    await mongoose.disconnect();

    // 4. Cleanup temporary directory
    console.log('\nCleaning up staging files...');
    fs.rmSync(tempFleetDir, { recursive: true, force: true });
    console.log('✅ Temporary staging directory removed.');

    console.log('\n✨ All operations completed successfully!');
}

main().catch(err => {
    console.error('Fatal Error:', err);
    process.exit(1);
});
