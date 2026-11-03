import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_s_convertible_arctic_white_1793692895028.jpg';
const outputPath = './client/src/CarImages/MiniCooperSConvertible_F3QV.png';
const previewPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_s_convertible_f3qv_final.png';

async function perfectConvertibleCutout() {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const idx = (x, y) => (y * width + x);

  // 1. BFS background flood fill
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let qStart = 0;
  let qEnd = 0;

  function isBg(x, y) {
    const p = idx(x, y) * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    const isNeutral = (max - min) <= 15;

    // Horizon line grey gradient only exists at far margins
    if ((x < 180 || x > 1160) && min >= 195 && isNeutral) return true;
    if (y < 160 && min >= 225 && isNeutral) return true;
    return (min >= 240 && isNeutral);
  }

  // Seed BFS
  for (let x = 0; x < width; x++) {
    if (isBg(x, 0)) { visited[idx(x, 0)] = 1; queue[qEnd++] = idx(x, 0); }
    const bIdx = idx(x, height - 1);
    if (isBg(x, height - 1)) { visited[bIdx] = 1; queue[qEnd++] = bIdx; }
  }
  for (let y = 0; y < height; y++) {
    const lIdx = idx(0, y);
    if (isBg(0, y)) { visited[lIdx] = 1; queue[qEnd++] = lIdx; }
    const rIdx = idx(width - 1, y);
    if (isBg(width - 1, y)) { visited[rIdx] = 1; queue[qEnd++] = rIdx; }
  }

  while (qStart < qEnd) {
    const curr = queue[qStart++];
    const cx = curr % width;
    const cy = Math.floor(curr / width);

    const neighbors = [
      [cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]
    ];

    for (let i = 0; i < 4; i++) {
      const [nx, ny] = neighbors[i];
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nIdx = idx(nx, ny);
        if (!visited[nIdx] && isBg(nx, ny)) {
          visited[nIdx] = 1;
          queue[qEnd++] = nIdx;
        }
      }
    }
  }

  // Clear flooded pixels
  for (let i = 0; i < width * height; i++) {
    if (visited[i] === 1) data[i * 4 + 3] = 0;
  }

  // 2. Clean outer bounds & taper ground shadow
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = idx(x, y) * 4;
      const min = Math.min(data[p], data[p+1], data[p+2]);
      const max = Math.max(data[p], data[p+1], data[p+2]);
      const isNeutral = (max - min) <= 15;

      // Far perimeter
      if (x < 100 || x > 1240 || y < 140) {
        data[p + 3] = 0;
        continue;
      }

      // Top left soft-top noise cleanup
      if (x < 195 && y < 245 && min > 110) {
        data[p + 3] = 0;
        continue;
      }

      // Floor under front bumper chin
      if (x > 720 && y > 585) {
        data[p + 3] = 0;
        continue;
      }

      // Clean floor beneath tires (y > 655)
      if (y > 655 && min > 160 && isNeutral) {
        data[p + 3] = 0;
        continue;
      }
      if (y > 670) {
        data[p + 3] = 0;
        continue;
      }

      // Left shadow fade (x between 100 and 150, y > 580)
      if (y > 580 && x < 150) {
        const fade = Math.max(0, (x - 100) / 50);
        data[p + 3] = Math.round(data[p + 3] * fade);
      }

      // Right shadow fade (x between 1100 and 1180, y > 580)
      if (y > 580 && x > 1100) {
        const fade = Math.max(0, (1180 - x) / 80);
        data[p + 3] = Math.round(data[p + 3] * fade);
      }
    }
  }

  // Edge anti-aliasing
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = idx(x, y) * 4;
      if (data[p + 3] > 0) {
        let bgNeighbors = 0;
        if (data[idx(x + 1, y) * 4 + 3] === 0) bgNeighbors++;
        if (data[idx(x - 1, y) * 4 + 3] === 0) bgNeighbors++;
        if (data[idx(x, y + 1) * 4 + 3] === 0) bgNeighbors++;
        if (data[idx(x, y - 1) * 4 + 3] === 0) bgNeighbors++;

        if (bgNeighbors > 0) {
          const min = Math.min(data[p], data[p+1], data[p+2]);
          if (min > 225) {
            data[p + 3] = Math.round(255 * (1 - (bgNeighbors * 0.2)));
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
  console.log('Spotless convertible cutout saved to:', outputPath);
}

perfectConvertibleCutout().catch(console.error);
