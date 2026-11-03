import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_countryman_white_1793690638050.jpg';
const outputPath = './client/src/CarImages/MiniCooperCountrymen_F3QV.png';
const previewPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_countryman_f3qv_final.png';

async function perfectCutout() {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  // Car geometry in 1376x768 coordinates:
  // Car leftmost edge (bumper tip): ~140px
  // Car rightmost edge (rear light tip): ~1230px
  // Car topmost edge (roof rails): ~140px
  // Car bottommost edge (tires on ground): ~640px

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const min = Math.min(r, g, b);
      const max = Math.max(r, g, b);
      const isNeutral = (max - min) <= 15;

      // 1. Outside left of front bumper (x < 145)
      if (x < 145) {
        data[idx + 3] = 0;
        continue;
      }

      // 2. Outside right of rear tailgate (x > 1245)
      if (x > 1245) {
        data[idx + 3] = 0;
        continue;
      }

      // 3. Above roofline (y < 135)
      if (y < 135) {
        data[idx + 3] = 0;
        continue;
      }

      // 4. Studio horizon bands on far left (x < 240, y between 340 and 460)
      if (x < 240 && y >= 340 && y <= 470 && min > 190 && isNeutral) {
        data[idx + 3] = 0;
        continue;
      }

      // 5. Studio horizon bands on far right (x > 1100, y between 340 and 470)
      if (x > 1100 && y >= 340 && y <= 470 && min > 190 && isNeutral) {
        data[idx + 3] = 0;
        continue;
      }

      // 6. Floor outside wheels:
      // Left of front tire (x < 360, y > 620)
      if (x < 360 && y > 620 && min > 180 && isNeutral) {
        data[idx + 3] = 0;
        continue;
      }

      // Right of rear tire (x > 1180, y > 620)
      if (x > 1180 && y > 620 && min > 180 && isNeutral) {
        data[idx + 3] = 0;
        continue;
      }

      // 7. General pure white background
      if (min >= 235 && isNeutral) {
        data[idx + 3] = 0;
      }
    }
  }

  // Feather edges by 1px
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * 4;
      if (data[idx + 3] > 0) {
        let transparentNeighbors = 0;
        if (data[((y) * width + (x + 1)) * 4 + 3] === 0) transparentNeighbors++;
        if (data[((y) * width + (x - 1)) * 4 + 3] === 0) transparentNeighbors++;
        if (data[((y + 1) * width + (x)) * 4 + 3] === 0) transparentNeighbors++;
        if (data[((y - 1) * width + (x)) * 4 + 3] === 0) transparentNeighbors++;

        if (transparentNeighbors > 0) {
          const min = Math.min(data[idx], data[idx + 1], data[idx + 2]);
          if (min > 215) {
            data[idx + 3] = Math.round(255 * (1 - transparentNeighbors * 0.22));
          }
        }
      }
    }
  }

  const alphaBuf = await sharp(data, { raw: { width, height, channels: 4 } })
    .png()
    .toBuffer();

  const trimmed = await sharp(alphaBuf).trim().toBuffer({ resolveWithObject: true });

  await sharp(trimmed.data)
    .resize({
      width: 1100,
      height: 580,
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    })
    .extend({
      top: 35,
      bottom: 60,
      left: 50,
      right: 50,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png({ compressionLevel: 8 })
    .toFile(outputPath);

  fs.copyFileSync(outputPath, previewPath);
  console.log('Spotless cutout saved to:', outputPath);
}

perfectCutout().catch(console.error);

