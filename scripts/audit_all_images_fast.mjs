import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const dir = './client/src/CarImages';
const files = fs.readdirSync(dir).filter(f => /\.(webp|png|jpg|jpeg)$/i.test(f));

console.log(`Auditing ${files.length} image files in ${dir}...`);

async function run() {
  const results = [];
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stats = fs.statSync(filePath);
    try {
      const meta = await sharp(filePath).metadata();
      results.push({
        file,
        width: meta.width,
        height: meta.height,
        sizeKB: Math.round(stats.size / 1024),
        format: meta.format,
        hasAlpha: meta.hasAlpha,
      });
    } catch (e) {
      console.error(`Error on ${file}: ${e.message}`);
    }
  }

  fs.writeFileSync('./scripts/images_metadata.json', JSON.stringify(results, null, 2));
  console.log(`Saved metadata for ${results.length} files.`);
}

run().catch(console.error);

