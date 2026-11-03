import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const dir = './client/src/CarImages';
const files = fs.readdirSync(dir).filter(f => /\.(webp|png|jpg|jpeg)$/i.test(f));

async function getLaplacianVariance(sharpInstance, width, height) {
  // Convolve with Laplacian filter on grayscale to detect sharpness / blur
  const laplacianKernel = {
    width: 3,
    height: 3,
    kernel: [
      0,  1, 0,
      1, -4, 1,
      0,  1, 0
    ]
  };

  const { data } = await sharpInstance
    .clone()
    .grayscale()
    .resize(Math.min(width, 400), Math.min(height, 300), { fit: 'inside' })
    .convolve(laplacianKernel)
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Calculate variance of Laplacian
  let sum = 0;
  let sumSq = 0;
  for (let i = 0; i < data.length; i++) {
    const val = data[i];
    sum += val;
    sumSq += val * val;
  }
  const mean = sum / data.length;
  const variance = (sumSq / data.length) - (mean * mean);
  return Math.round(variance * 10) / 10;
}

async function audit() {
  const results = [];

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stats = fs.statSync(filePath);
    const s = sharp(filePath);
    const meta = await s.metadata();

    let laplacianVar = 0;
    try {
      laplacianVar = await getLaplacianVariance(s, meta.width, meta.height);
    } catch (e) {
      laplacianVar = -1;
    }

    // Check transparency bounding box
    let trimMeta = null;
    let alphaRatio = 0;
    if (meta.hasAlpha) {
      try {
        const { data, info } = await sharp(filePath)
          .resize(50, 50, { fit: 'fill' })
          .ensureAlpha()
          .raw()
          .toBuffer({ resolveWithObject: true });
        let visibleCount = 0;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] > 20) visibleCount++;
        }
        alphaRatio = Math.round((visibleCount / (50 * 50)) * 100);
      } catch (e) {}
    }

    results.push({
      file,
      width: meta.width,
      height: meta.height,
      sizeKB: Math.round(stats.size / 1024),
      format: meta.format,
      hasAlpha: meta.hasAlpha,
      alphaRatio,
      laplacianVar,
    });
  }

  // Save full results to scratch JSON
  fs.writeFileSync('./scripts/all_images_audit.json', JSON.stringify(results, null, 2));

  // Sort by width asc, then size asc
  const lowRes = results.filter(r => r.width < 700 || r.height < 400 || r.sizeKB < 20);
  const lowSharpness = results.filter(r => r.laplacianVar < 20 && r.laplacianVar >= 0);

  console.log(`Total audited images: ${results.length}`);
  console.log(`Low resolution / very small (<700px width or <400px height or <20KB): ${lowRes.length}`);
  console.log(`Low sharpness/blurry (variance < 20): ${lowSharpness.length}`);
}

audit().catch(console.error);

