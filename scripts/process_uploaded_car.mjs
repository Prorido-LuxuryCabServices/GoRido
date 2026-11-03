import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

async function processCutout(inputPath, outputPathPng, outputPathWebp) {
  console.log('Processing uploaded image:', inputPath);
  const image = sharp(inputPath);
  const meta = await image.metadata();
  console.log(`Original dimensions: ${meta.width}x${meta.height}`);

  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  const alpha = new Uint8Array(width * height);

  // We want to remove the solid white/light background while preserving the car and the ground shadow under tires
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxDiff = Math.max(Math.abs(r - g), Math.abs(r - b), Math.abs(g - b));

      // Pure background is neutral white/light grey (maxDiff is very small, brightness > 245)
      if (brightness >= 250 && maxDiff < 10) {
        alpha[y * width + x] = 0;
      } else if (brightness > 230 && maxDiff < 15) {
        // Soft gradient / contact shadow transition
        // In the bottom 25% of the image, keep shadows as semi-transparent
        if (y > height * 0.75) {
          const shadowFactor = (250 - brightness) / 20; // 0 at 250, 1 at 230
          alpha[y * width + x] = Math.round(shadowFactor * 255);
        } else {
          // Near the roof or side panels
          const fade = (250 - brightness) / 20;
          alpha[y * width + x] = Math.round(fade * 255);
        }
      } else {
        alpha[y * width + x] = 255;
      }
    }
  }

  // Refine alpha: flood fill from top-left corners to ensure clean background removal
  // and prevent any trapped light pixels along outer edges
  const visited = new Uint8Array(width * height);
  const queue = [0, width - 1];
  visited[0] = 1;
  visited[width - 1] = 1;

  while (queue.length > 0) {
    const curr = queue.pop();
    const cx = curr % width;
    const cy = Math.floor(curr / width);

    const idx = curr * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
    const maxDiff = Math.max(Math.abs(r - g), Math.abs(r - b), Math.abs(g - b));

    if (brightness > 238 && maxDiff < 15 && cy < height * 0.88) {
      alpha[curr] = 0;

      const neighbors = [
        { x: cx + 1, y: cy },
        { x: cx - 1, y: cy },
        { x: cx, y: cy + 1 },
        { x: cx, y: cy - 1 },
      ];

      for (const n of neighbors) {
        if (n.x >= 0 && n.x < width && n.y >= 0 && n.y < height) {
          const nIdx = n.y * width + n.x;
          if (!visited[nIdx]) {
            visited[nIdx] = 1;
            queue.push(nIdx);
          }
        }
      }
    }
  }

  // Assemble RGBA buffer
  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    rgba[i * 4] = data[i * 4];
    rgba[i * 4 + 1] = data[i * 4 + 1];
    rgba[i * 4 + 2] = data[i * 4 + 2];
    rgba[i * 4 + 3] = alpha[i];
  }

  // Save HD PNG
  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(outputPathPng);

  console.log(`✓ Saved transparent PNG to ${outputPathPng}`);

  // Also save WebP version
  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .webp({ quality: 95 })
    .toFile(outputPathWebp);

  console.log(`✓ Saved transparent WebP to ${outputPathWebp}`);
}

const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793706844333_af84fa02.jpg';
const outPng = './client/src/CarImages/MiniCooperCountrymen_F3QV.png';
const outWebp = './client/src/CarImages/MiniCooperCountrymen_F3QV.webp';

processCutout(inputPath, outPng, outWebp).catch(console.error);

