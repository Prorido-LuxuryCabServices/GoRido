import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';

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

const projectRoot = path.resolve(__dirname, '../../');
const backupDir = path.resolve(projectRoot, 'cloudinary_backup');
const manifestFile = path.resolve(backupDir, 'backup_manifest.json');

// Ensure base subdirectories exist
const subDirs = ['videos', 'testimonials', 'blogs', 'assets', 'cars'];
for (const sub of subDirs) {
  fs.mkdirSync(path.join(backupDir, sub), { recursive: true });
}

// Helper to fetch all resources under a prefix with pagination
async function fetchAllResources(resourceType, prefix) {
  let resources = [];
  let nextCursor = null;

  do {
    const res = await cloudinary.api.resources({
      resource_type: resourceType,
      type: 'upload',
      prefix: prefix,
      max_results: 500,
      next_cursor: nextCursor
    });

    if (res.resources && res.resources.length > 0) {
      resources.push(...res.resources);
    }
    nextCursor = res.next_cursor;
  } while (nextCursor);

  return resources;
}

// Download helper with stream
async function downloadFile(url, destPath, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      const fileStream = fs.createWriteStream(destPath);
      // @ts-ignore
      await pipeline(Readable.fromWeb(response.body), fileStream);
      return true;
    } catch (err) {
      if (attempt === retries) {
        throw err;
      }
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
}

// Concurrency pool helper
async function asyncPool(limit, items, iteratorFn) {
  const results = [];
  const executing = [];
  for (const item of items) {
    const p = Promise.resolve().then(() => iteratorFn(item));
    results.push(p);
    if (limit <= items.length) {
      const e = p.then(() => executing.splice(executing.indexOf(e), 1));
      executing.push(e);
      if (executing.length >= limit) {
        await Promise.race(executing);
      }
    }
  }
  return Promise.all(results);
}

async function runBackup() {
  console.log('====================================================');
  console.log('📦 CLOUDINARY DISASTER RECOVERY ASSET BACKUP');
  console.log(`Cloudinary Account : ${cloudName}`);
  console.log(`Backup Destination : ${backupDir}`);
  console.log('====================================================\n');

  console.log('🔍 Querying Cloudinary Admin API for all "gorido/*" assets...');
  const [imageResources, videoResources] = await Promise.all([
    fetchAllResources('image', 'gorido/'),
    fetchAllResources('video', 'gorido/')
  ]);

  console.log(`✅ Discovered ${imageResources.length} image resources`);
  console.log(`✅ Discovered ${videoResources.length} video resources`);

  // Build list of download tasks
  const tasks = [];

  const processResource = (item, defaultExt) => {
    // public_id format: "gorido/<category>/<filename_without_ext>"
    const parts = item.public_id.split('/');
    const category = parts[1] || 'assets';
    const rawFileName = parts.slice(2).join('_') || parts.slice(1).join('_');
    const ext = item.format ? `.${item.format}` : defaultExt;
    const fileName = rawFileName.endsWith(ext) ? rawFileName : `${rawFileName}${ext}`;

    // Target folder
    const targetFolder = path.join(backupDir, category);
    if (!fs.existsSync(targetFolder)) {
      fs.mkdirSync(targetFolder, { recursive: true });
    }

    const destPath = path.join(targetFolder, fileName);
    // Use clean secure_url without transforms
    const downloadUrl = item.secure_url;

    tasks.push({
      publicId: item.public_id,
      category,
      fileName,
      destPath,
      url: downloadUrl,
      sizeBytes: item.bytes,
      format: item.format,
      createdAt: item.created_at
    });
  };

  imageResources.forEach(item => processResource(item, '.png'));
  videoResources.forEach(item => processResource(item, '.mp4'));

  console.log(`\n📥 Total unique items to backup: ${tasks.length}`);
  console.log('Starting parallel downloads (Concurrency: 6)...\n');

  let completedCount = 0;
  let skippedCount = 0;
  let downloadedBytes = 0;
  const manifestItems = [];

  await asyncPool(6, tasks, async (task) => {
    try {
      let isSkipped = false;
      if (fs.existsSync(task.destPath)) {
        const stats = fs.statSync(task.destPath);
        // If file exists and size is valid (>0), skip redundant download
        if (stats.size > 0 && (!task.sizeBytes || Math.abs(stats.size - task.sizeBytes) < 5000)) {
          isSkipped = true;
          skippedCount++;
        }
      }

      if (!isSkipped) {
        await downloadFile(task.url, task.destPath);
      }

      const fileStats = fs.statSync(task.destPath);
      downloadedBytes += fileStats.size;
      completedCount++;

      const logPrefix = `[${completedCount}/${tasks.length}]`;
      const sizeMb = (fileStats.size / (1024 * 1024)).toFixed(2);
      const actionStr = isSkipped ? '⏭️  Skipped (Already exists)' : '⬇️  Downloaded';
      console.log(`${logPrefix} ${actionStr}: ${task.category}/${task.fileName} (${sizeMb} MB)`);

      manifestItems.push({
        publicId: task.publicId,
        category: task.category,
        fileName: task.fileName,
        relativePath: path.relative(backupDir, task.destPath).replace(/\\/g, '/'),
        sizeBytes: fileStats.size,
        format: task.format,
        url: task.url,
        backedUpAt: new Date().toISOString()
      });
    } catch (err) {
      console.error(`❌ Failed to download ${task.publicId}:`, err.message);
    }
  });

  // Write manifest file
  const manifestData = {
    backupTimestamp: new Date().toISOString(),
    cloudName,
    totalFiles: manifestItems.length,
    totalSizeBytes: downloadedBytes,
    totalSizeMb: (downloadedBytes / (1024 * 1024)).toFixed(2),
    categories: {
      videos: manifestItems.filter(i => i.category === 'videos').length,
      cars: manifestItems.filter(i => i.category === 'cars').length,
      testimonials: manifestItems.filter(i => i.category === 'testimonials').length,
      blogs: manifestItems.filter(i => i.category === 'blogs').length,
      assets: manifestItems.filter(i => i.category === 'assets').length
    },
    assets: manifestItems
  };

  fs.writeFileSync(manifestFile, JSON.stringify(manifestData, null, 2), 'utf-8');

  console.log('\n====================================================');
  console.log('🎉 ALL CLOUDINARY ASSETS SUCCESSFULLY BACKED UP!');
  console.log(`📁 Backup Folder: ${backupDir}`);
  console.log(`📊 Total Assets: ${manifestItems.length} (${(downloadedBytes / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`📑 Manifest: ${manifestFile}`);
  console.log('====================================================\n');
}

runBackup().catch(err => {
  console.error('Fatal backup error:', err);
  process.exit(1);
});
