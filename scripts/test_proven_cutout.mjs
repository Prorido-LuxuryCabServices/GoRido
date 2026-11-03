import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_countryman_white_1793690638050.jpg';
const outputPath = './client/src/CarImages/MiniCooperCountrymen_F3QV.png';
const previewPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_countryman_f3qv_final.png';

async function processCutout() {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  // Background is pure/near white
  const isBg = (x, y) => {
    const idx = (y * width + x) * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    return r > 234 && g > 234 && b > 234;
  };

  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let qStart = 0;
  let qEnd = 0;

  // Enqueue outer border pixels
  for (let x = 0; x < width; x++) {
    if (isBg(x, 0)) { visited[x] = 1; queue[qEnd++] = x; }
    const bIdx = (height - 1) * width + x;
    if (isBg(x, height - 1)) { visited[bIdx] = 1; queue[qEnd++] = bIdx; }
  }
  for (let y = 0; y < height; y++) {
    const lIdx = y * width;
    if (isBg(0, y)) { visited[lIdx] = 1; queue[qEnd++] = lIdx; }
    const rIdx = y * width + (width - 1);
    if (isBg(width - 1, y)) { visited[rIdx] = 1; queue[qEnd++] = rIdx; }
  }

  // BFS flood fill
  while (qStart < qEnd) {
    const curr = queue[qStart++];
    const cx = curr % width;
    const cy = Math.floor(curr / width);

    const neighbors = [
      [cx + 1, cy],
      [cx - 1, cy],
      [cx, cy + 1],
      [cx, cy - 1]
    ];

    for (let i = 0; i < 4; i++) {
      const [nx, ny] = neighbors[i];
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nIdx = ny * width + nx;
        if (!visited[nIdx] && isBg(nx, ny)) {
          visited[nIdx] = 1;
          queue[qEnd++] = nIdx;
        }
      }
    }
  }

  // Make visited background pixels transparent
  for (let i = 0; i < width * height; i++) {
    if (visited[i] === 1) {
      data[i * 4 + 3] = 0;
    }
  }

  // Soft edge anti-aliasing
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (!visited[idx]) {
        let bgCount = 0;
        if (visited[idx + 1]) bgCount++;
        if (visited[idx - 1]) bgCount++;
        if (visited[idx + width]) bgCount++;
        if (visited[idx - width]) bgCount++;

        if (bgCount > 0) {
          const p = idx * 4;
          const min = Math.min(data[p], data[p+1], data[p+2]);
          if (min > 220) {
            data[p + 3] = Math.round(255 * (1 - (bgCount * 0.22)));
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
      top: 30,
      bottom: 65,
      left: 50,
      right: 50,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png({ compressionLevel: 8 })
    .toFile(outputPath);

  fs.copyFileSync(outputPath, previewPath);
  console.log('Saved to:', outputPath);
}

processCutout().catch(console.error);

