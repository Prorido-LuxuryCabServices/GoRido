import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

async function isolateWhiteCar() {
  const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_countryman_white_1793690638050.jpg';
  const outputPath = './client/src/CarImages/MiniCooperCountrymen_F3QV.png';
  const previewPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_countryman_white_cutout.png';

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const visited = new Uint8Array(width * height);
  const queue = [];

  const idx = (x, y) => (y * width + x);

  // Background is bright studio neutral (including horizon line down to ~200)
  function isBgPixel(x, y) {
    const p = idx(x, y) * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    // Studio horizon and floor gradient
    return (min >= 205 && (max - min) <= 15);
  }

  // Seed BFS from all 4 borders
  for (let x = 0; x < width; x++) {
    if (isBgPixel(x, 0)) { visited[idx(x, 0)] = 1; queue.push([x, 0]); }
    if (isBgPixel(x, height - 1)) { visited[idx(x, height - 1)] = 1; queue.push([x, height - 1]); }
  }
  for (let y = 0; y < height; y++) {
    if (isBgPixel(0, y)) { visited[idx(0, y)] = 1; queue.push([0, y]); }
    if (isBgPixel(width - 1, y)) { visited[idx(width - 1, y)] = 1; queue.push([width - 1, y]); }
  }

  // BFS
  let head = 0;
  while (head < queue.length) {
    const [x, y] = queue[head++];
    const neighbors = [
      [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]
    ];

    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nIdx = idx(nx, ny);
        if (!visited[nIdx] && isBgPixel(nx, ny)) {
          visited[nIdx] = 1;
          queue.push([nx, ny]);
        }
      }
    }
  }

  console.log(`Flooded ${queue.length} background pixels out of ${width * height}`);

  // Set flooded background pixels to alpha 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const nIdx = idx(x, y);
      if (visited[nIdx]) {
        data[nIdx * 4 + 3] = 0;
      }
    }
  }

  // Soft anti-alias edge: if a non-visited pixel borders a visited pixel, soften alpha slightly
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const nIdx = idx(x, y);
      if (!visited[nIdx]) {
        let bgNeighbors = 0;
        if (visited[idx(x + 1, y)]) bgNeighbors++;
        if (visited[idx(x - 1, y)]) bgNeighbors++;
        if (visited[idx(x, y + 1)]) bgNeighbors++;
        if (visited[idx(x, y - 1)]) bgNeighbors++;

        if (bgNeighbors > 0) {
          const p = nIdx * 4;
          const min = Math.min(data[p], data[p+1], data[p+2]);
          if (min > 200) {
            data[p + 3] = Math.round(255 * Math.max(0, 1 - (bgNeighbors * 0.2)));
          }
        }
      }
    }
  }

  const alphaBuf = await sharp(data, {
    raw: { width, height, channels: 4 }
  }).png().toBuffer();

  // Trim and scale onto standard 1200x675 canvas
  const trimmed = await sharp(alphaBuf).trim().toBuffer({ resolveWithObject: true });

  const resized = await sharp(trimmed.data)
    .resize({
      width: 1100,
      height: 580,
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    })
    .toBuffer({ resolveWithObject: true });

  const padLeft = Math.max(0, Math.floor((1200 - resized.info.width) / 2));
  const padRight = Math.max(0, 1200 - resized.info.width - padLeft);
  const padTop = Math.max(0, Math.floor((675 - resized.info.height) / 2) + 15);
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

  fs.copyFileSync(outputPath, previewPath);
  console.log(`Successfully generated and installed ${outputPath} & preview!`);
}

isolateWhiteCar().catch(console.error);
