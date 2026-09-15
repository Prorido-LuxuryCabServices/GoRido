import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath, pathToFileURL } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from server/.env
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.error('❌ Cloudinary credentials missing in server/.env!');
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true
});

const zipPath = path.resolve(__dirname, '../../i2fpd1rsashdcn7gql58c46qog_2026-09-16_01-14-44.zip');
const tempDir = path.resolve(__dirname, '.temp_cities');
const citiesDataPath = path.resolve(__dirname, '../../client/src/data/citiesData.js');
const cloudinaryAssetsPath = path.resolve(__dirname, '../../client/src/data/cloudinaryAssets.json');

function optimizeImageUrl(url) {
  if (!url) return url;
  return url.replace('/image/upload/', '/image/upload/q_auto,f_auto/');
}

function uploadImageFile(filePath, folder, publicId) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      filePath,
      {
        resource_type: 'image',
        folder: folder,
        public_id: publicId,
        overwrite: true
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
  });
}

async function run() {
  console.log('==========================================');
  console.log('🏙️  GORIDO CITIES ASSET MIGRATION TO CLOUDINARY');
  console.log(`Cloud Name: ${cloudName}`);
  console.log('==========================================\n');

  if (!fs.existsSync(zipPath)) {
    console.error(`❌ Zip file not found at: ${zipPath}`);
    process.exit(1);
  }

  // 1. Extract zip file to temp directory
  console.log('📦 Step 1: Extracting zip archive...');
  if (fs.existsSync(tempDir)) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
  fs.mkdirSync(tempDir, { recursive: true });

  const extractCmd = `powershell -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${tempDir}' -Force"`;
  execSync(extractCmd, { stdio: 'inherit' });

  const extractedFiles = fs.readdirSync(tempDir).filter(f => /\.(jpe?g|png|webp)$/i.test(f));
  console.log(`✅ Extracted ${extractedFiles.length} images to ${tempDir}\n`);

  // 2. Load citiesData.js
  console.log('📋 Step 2: Loading citiesData.js...');
  const { allCitiesData } = await import(pathToFileURL(citiesDataPath).href);
  console.log(`✅ Loaded ${allCitiesData.length} cities.\n`);

  // 3. Load or initialize cloudinaryAssets.json
  let assetMap = {};
  if (fs.existsSync(cloudinaryAssetsPath)) {
    try {
      assetMap = JSON.parse(fs.readFileSync(cloudinaryAssetsPath, 'utf8'));
    } catch {
      assetMap = {};
    }
  }

  // 4. Map and Upload
  console.log('☁️  Step 3: Uploading images to Cloudinary (folder: gorido/cities)...');
  let updatedCitiesContent = fs.readFileSync(citiesDataPath, 'utf8');
  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;

  for (let i = 0; i < allCitiesData.length; i++) {
    const city = allCitiesData[i];
    const originalUrl = city.image;
    const cityId = city.id;

    // Find corresponding extracted file
    const matchedFile = extractedFiles.find(file => {
      const fileBase = path.parse(file).name;
      return originalUrl.includes(fileBase) || originalUrl.includes(file);
    });

    if (!matchedFile) {
      console.error(`  [${i + 1}/${allCitiesData.length}] ❌ No matching file found for city: ${city.name} (${cityId})`);
      errorCount++;
      continue;
    }

    const filePath = path.join(tempDir, matchedFile);
    const mapKey = `cities/${cityId}`;
    const publicId = cityId;

    let cdnUrl = assetMap[mapKey];

    if (!cdnUrl) {
      console.log(`  [${i + 1}/${allCitiesData.length}] ⏳ Uploading ${city.name} (${cityId}) from ${matchedFile}...`);
      try {
        const uploadRes = await uploadImageFile(filePath, 'gorido/cities', publicId);
        cdnUrl = optimizeImageUrl(uploadRes.secure_url);
        successCount++;
        console.log(`    ✅ Uploaded: ${cdnUrl}`);
      } catch (err) {
        console.error(`    ❌ Failed to upload ${city.name}:`, err.message || err);
        errorCount++;
        continue;
      }
    } else {
      console.log(`  [${i + 1}/${allCitiesData.length}] ⏭️  Already in asset map: ${city.name} (${cityId})`);
      skipCount++;
    }

    // Update assetMap with multiple useful keys
    assetMap[mapKey] = cdnUrl;
    assetMap[`/cities/${cityId}`] = cdnUrl;
    assetMap[matchedFile] = cdnUrl;
    assetMap[originalUrl] = cdnUrl; // Maps old URL to CDN URL

    // Replace original URL with cdnUrl in citiesData.js content
    if (updatedCitiesContent.includes(originalUrl)) {
      updatedCitiesContent = updatedCitiesContent.replace(originalUrl, cdnUrl);
    }

    // Periodically save cloudinaryAssets.json every 10 items
    if ((successCount + skipCount) % 10 === 0) {
      fs.writeFileSync(cloudinaryAssetsPath, JSON.stringify(assetMap, null, 2), 'utf8');
    }
  }

  // 5. Save files
  console.log('\n💾 Step 4: Saving updated asset map and citiesData.js...');
  fs.writeFileSync(cloudinaryAssetsPath, JSON.stringify(assetMap, null, 2), 'utf8');
  fs.writeFileSync(citiesDataPath, updatedCitiesContent, 'utf8');
  console.log(`✅ Updated ${cloudinaryAssetsPath}`);
  console.log(`✅ Updated ${citiesDataPath}`);

  // 6. Clean up temp directory
  console.log('\n🧹 Step 5: Cleaning up temporary extraction folder...');
  try {
    fs.rmSync(tempDir, { recursive: true, force: true });
    console.log('✅ Temporary folder deleted.');
  } catch (err) {
    console.warn('⚠️ Could not remove temp folder:', err.message);
  }

  console.log('\n==========================================');
  console.log('🎉 MIGRATION COMPLETE!');
  console.log(`  Uploaded: ${successCount}`);
  console.log(`  Skipped (existing): ${skipCount}`);
  console.log(`  Errors: ${errorCount}`);
  console.log('==========================================\n');
}

run().catch(console.error);
