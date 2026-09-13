import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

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

const videosDir = path.resolve(__dirname, '../../client/public/videos');
const testimonialsDir = path.resolve(__dirname, '../../client/public/testimonials');
const blogsDir = path.resolve(__dirname, '../../client/src/assets/blogs');
const assetsDir = path.resolve(__dirname, '../../client/src/assets');
const outputJson = path.resolve(__dirname, '../../client/src/data/cloudinaryAssets.json');

// Helper to optimize video URL with q_auto,f_auto
function optimizeVideoUrl(url) {
  if (!url) return url;
  return url.replace('/video/upload/', '/video/upload/q_auto,f_auto/');
}

// Helper to optimize image URL
function optimizeImageUrl(url) {
  if (!url) return url;
  return url.replace('/image/upload/', '/image/upload/q_auto,f_auto/');
}

function uploadLargeVideo(filePath, publicId) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_large(
      filePath,
      {
        resource_type: 'video',
        folder: 'gorido/videos',
        public_id: publicId,
        overwrite: true,
        chunk_size: 6000000
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
  });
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

async function runUpload() {
  console.log('==========================================');
  console.log('☁️  CLOUDINARY ASSET MIGRATION');
  console.log(`Account: ${cloudName}`);
  console.log('==========================================\n');

  let assetMap = {};
  if (fs.existsSync(outputJson)) {
    try {
      assetMap = JSON.parse(fs.readFileSync(outputJson, 'utf-8'));
    } catch {
      assetMap = {};
    }
  }

  // 1. Upload Videos from client/public/videos
  if (fs.existsSync(videosDir)) {
    const videoFiles = fs.readdirSync(videosDir).filter(f => f.endsWith('.mp4') || f.endsWith('.webm'));
    console.log(`\n📹 Uploading ${videoFiles.length} videos from client/public/videos:`);

    for (let i = 0; i < videoFiles.length; i++) {
      const file = videoFiles[i];
      const filePath = path.join(videosDir, file);
      const stats = fs.statSync(filePath);
      const sizeMb = (stats.size / (1024 * 1024)).toFixed(1);
      const mapKey = `/videos/${file}`;

      if (assetMap[mapKey]) {
        console.log(`  [${i + 1}/${videoFiles.length}] ⏭️  Skipping already uploaded: ${file}`);
        continue;
      }

      console.log(`  [${i + 1}/${videoFiles.length}] ⏳ Uploading ${file} (${sizeMb} MB)...`);
      try {
        const publicId = path.parse(file).name;
        const result = await uploadLargeVideo(filePath, publicId);

        if (result && result.secure_url) {
          const optimized = optimizeVideoUrl(result.secure_url);
          assetMap[mapKey] = optimized;
          assetMap[file] = optimized;
          console.log(`  ✅ Uploaded: ${optimized}`);
          
          fs.mkdirSync(path.dirname(outputJson), { recursive: true });
          fs.writeFileSync(outputJson, JSON.stringify(assetMap, null, 2));
        } else {
          console.error(`  ❌ No secure_url returned for ${file}`);
        }
      } catch (err) {
        console.error(`  ❌ Failed to upload ${file}:`, err.message || err);
      }
    }
  }

  // 2. Upload Testimonials
  if (fs.existsSync(testimonialsDir)) {
    const imageFiles = fs.readdirSync(testimonialsDir).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    console.log(`\n🖼️  Checking ${imageFiles.length} testimonial images:`);

    for (let i = 0; i < imageFiles.length; i++) {
      const file = imageFiles[i];
      const filePath = path.join(testimonialsDir, file);
      const mapKey = `/testimonials/${file}`;

      if (assetMap[mapKey]) {
        continue;
      }

      console.log(`  [${i + 1}/${imageFiles.length}] ⏳ Uploading ${file}...`);
      try {
        const publicId = path.parse(file).name;
        const result = await uploadImageFile(filePath, 'gorido/testimonials', publicId);
        const optimized = optimizeImageUrl(result.secure_url);
        assetMap[mapKey] = optimized;
        assetMap[file] = optimized;
        console.log(`  ✅ Uploaded: ${optimized}`);

        fs.writeFileSync(outputJson, JSON.stringify(assetMap, null, 2));
      } catch (err) {
        console.error(`  ❌ Failed to upload ${file}:`, err.message || err);
      }
    }
  }

  // 3. Upload Blogs
  if (fs.existsSync(blogsDir)) {
    const blogFiles = fs.readdirSync(blogsDir).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    console.log(`\n📰 Checking ${blogFiles.length} blog images:`);

    for (let i = 0; i < blogFiles.length; i++) {
      const file = blogFiles[i];
      const filePath = path.join(blogsDir, file);
      const mapKey = `blogs/${file}`;

      if (assetMap[mapKey]) {
        continue;
      }

      console.log(`  [${i + 1}/${blogFiles.length}] ⏳ Uploading ${file}...`);
      try {
        const publicId = path.parse(file).name;
        const result = await uploadImageFile(filePath, 'gorido/blogs', publicId);
        const optimized = optimizeImageUrl(result.secure_url);
        assetMap[mapKey] = optimized;
        assetMap[file] = optimized;
        console.log(`  ✅ Uploaded: ${optimized}`);

        fs.writeFileSync(outputJson, JSON.stringify(assetMap, null, 2));
      } catch (err) {
        console.error(`  ❌ Failed to upload ${file}:`, err.message || err);
      }
    }
  }

  // 4. Upload Large UI Graphic Assets
  if (fs.existsSync(assetsDir)) {
    const assetFiles = [
      'main_car.png',
      'banner_car_image.png',
      'banner_promo.png',
      'banner_promo_card_clean.png',
      'hero_car_banner.png',
      'hero_luxury_sedan.jpg',
      'tariff_hycross.webp',
      'tariff_dzire.webp',
      'tariff_ertiga.webp',
      'tariff_mercedes.webp',
      'fleet_hycross.png',
      'fleet_dzire.webp',
      'fleet_ertiga.webp',
      'fleet_mercedes.webp'
    ];

    console.log(`\n🚗 Uploading ${assetFiles.length} primary fleet & banner assets:`);
    for (let i = 0; i < assetFiles.length; i++) {
      const file = assetFiles[i];
      const filePath = path.join(assetsDir, file);
      if (!fs.existsSync(filePath)) continue;

      const mapKey = `assets/${file}`;
      if (assetMap[mapKey]) continue;

      console.log(`  [${i + 1}/${assetFiles.length}] ⏳ Uploading ${file}...`);
      try {
        const publicId = path.parse(file).name;
        const result = await uploadImageFile(filePath, 'gorido/assets', publicId);
        const optimized = optimizeImageUrl(result.secure_url);
        assetMap[mapKey] = optimized;
        assetMap[file] = optimized;
        console.log(`  ✅ Uploaded: ${optimized}`);

        fs.writeFileSync(outputJson, JSON.stringify(assetMap, null, 2));
      } catch (err) {
        console.error(`  ❌ Failed to upload ${file}:`, err.message || err);
      }
    }
  }

  // 5. Upload Car Fleet Multi-Angle Images
  const carImagesDir = path.resolve(__dirname, '../../client/src/CarImages');
  if (fs.existsSync(carImagesDir)) {
    const carFiles = fs.readdirSync(carImagesDir).filter(f => /\.(webp|png|jpg|jpeg)$/i.test(f));
    console.log(`\n🚗 Checking ${carFiles.length} vehicle images from client/src/CarImages:`);

    let newUploads = 0;
    for (let i = 0; i < carFiles.length; i++) {
      const file = carFiles[i];
      const filePath = path.join(carImagesDir, file);
      const mapKey = `CarImages/${file}`;

      if (assetMap[mapKey] || assetMap[file]) {
        continue;
      }

      console.log(`  [${i + 1}/${carFiles.length}] ⏳ Uploading car image ${file}...`);
      try {
        const publicId = path.parse(file).name;
        const result = await uploadImageFile(filePath, 'gorido/cars', publicId);
        const optimized = optimizeImageUrl(result.secure_url);
        assetMap[mapKey] = optimized;
        assetMap[file] = optimized;
        newUploads++;
        console.log(`  ✅ Uploaded: ${optimized}`);

        if (newUploads % 10 === 0) {
          fs.writeFileSync(outputJson, JSON.stringify(assetMap, null, 2));
        }
      } catch (err) {
        console.error(`  ❌ Failed to upload ${file}:`, err.message || err);
      }
    }
    fs.writeFileSync(outputJson, JSON.stringify(assetMap, null, 2));
  }

  console.log('\n==========================================');
  console.log('🎉 ALL ASSETS PROCESSED SUCCESSFULLY!');
  console.log(`Total mapped assets: ${Object.keys(assetMap).length}`);
  console.log(`Manifest: ${outputJson}`);
  console.log('==========================================\n');
}

runUpload();
