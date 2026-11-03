import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

export async function processAiCutout(inputPath, outputPath, options = {}) {
  const meta = await sharp(inputPath).metadata();
  console.log(`Processing ${inputPath} (${meta.width}x${meta.height}) -> ${outputPath}`);

  // 1. Isolate white background
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixelCount = info.width * info.height;
  for (let i = 0; i < pixelCount; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];

    const minVal = Math.min(r, g, b);
    const maxVal = Math.max(r, g, b);
    const diff = maxVal - minVal;

    // Pure white or near-white neutral background
    if (minVal > 248 && diff < 12) {
      data[i * 4 + 3] = 0;
    } else if (minVal > 238 && diff < 16) {
      const alphaFactor = (248 - minVal) / 10;
      data[i * 4 + 3] = Math.round(255 * Math.max(0, Math.min(1, alphaFactor)));
    }
  }

  const alphaBuffer = await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4
    }
  })
  .png()
  .toBuffer();

  // 2. Trim excess empty transparent space around the car
  const trimmed = await sharp(alphaBuffer).trim().toBuffer({ resolveWithObject: true });

  // 3. Place on standard 1200x675 canvas with clean centering and balanced padding
  const targetWidth = 1100;
  const targetHeight = 580;

  const resized = await sharp(trimmed.data)
    .resize({
      width: targetWidth,
      height: targetHeight,
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    })
    .toBuffer({ resolveWithObject: true });

  const padLeft = Math.max(0, Math.floor((1200 - resized.info.width) / 2));
  const padRight = Math.max(0, 1200 - resized.info.width - padLeft);
  const padTop = Math.max(0, Math.floor((675 - resized.info.height) / 2) + 10);
  const padBottom = Math.max(0, 675 - resized.info.height - padTop);

  await sharp(resized.data)
    .extend({
      top: padTop,
      bottom: padBottom,
      left: padLeft,
      right: padRight,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png({ compressionLevel: 8 })
    .toFile(outputPath);

  const outMeta = await sharp(outputPath).metadata();
  console.log(`✓ Created clean transparent cutout: ${outputPath} (${outMeta.width}x${outMeta.height}, alpha: ${outMeta.hasAlpha})`);
}

