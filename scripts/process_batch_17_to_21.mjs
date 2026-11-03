import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../server/node_modules/sharp');

const batch = [
  {
    name: 'MG M9 Side View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793708971928_b12e5d03.jpg',
    outputs: [
      { png: './client/src/CarImages/MGM9_SideView.png', webp: './client/src/CarImages/MGM9_SideView.webp' },
    ],
  },
  {
    name: 'Lexus ES 300H Side View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793709057876_a4f7eaef.jpg',
    outputs: [
      { png: './client/src/CarImages/LexusES300H_SideView.png', webp: './client/src/CarImages/LexusES300H_SideView.webp' },
    ],
  },
  {
    name: 'BMW i4 Rear 3/4 View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793709110971_c8cb5fa3.jpg',
    outputs: [
      { png: './client/src/CarImages/BMWi4_R3QV.png', webp: './client/src/CarImages/BMWi4_R3QV.webp' },
    ],
  },
  {
    name: 'BMW iX Rear 3/4 View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793709155503_ffa3d24b.jpg',
    outputs: [
      { png: './client/src/CarImages/BMWiX_R3QV.png', webp: './client/src/CarImages/BMWiX_R3QV.webp' },
    ],
  },
  {
    name: 'Mercedes EQS S Rear 3/4 View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793709193557_9798991b.jpg',
    outputs: [
      { png: './client/src/CarImages/MercedesEQS_R3QV.png', webp: './client/src/CarImages/MercedesEQS_R3QV.webp' },
    ],
  },
];

async function processCutout(item) {
  console.log(`Processing [${item.name}] from ${item.input}...`);
  const image = sharp(item.input);
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  const alpha = new Uint8Array(width * height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxDiff = Math.max(Math.abs(r - g), Math.abs(r - b), Math.abs(g - b));

      if (brightness >= 250 && maxDiff < 10) {
        alpha[y * width + x] = 0;
      } else if (brightness > 230 && maxDiff < 15) {
        if (y > height * 0.75) {
          const shadowFactor = (250 - brightness) / 20;
          alpha[y * width + x] = Math.round(shadowFactor * 255);
        } else {
          alpha[y * width + x] = Math.round(((250 - brightness) / 20) * 255);
        }
      } else {
        alpha[y * width + x] = 255;
      }
    }
  }

  // Flood fill from corners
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

  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    rgba[i * 4] = data[i * 4];
    rgba[i * 4 + 1] = data[i * 4 + 1];
    rgba[i * 4 + 2] = data[i * 4 + 2];
    rgba[i * 4 + 3] = alpha[i];
  }

  for (const out of item.outputs) {
    await sharp(rgba, { raw: { width, height, channels: 4 } })
      .png({ compressionLevel: 9 })
      .toFile(out.png);

    await sharp(rgba, { raw: { width, height, channels: 4 } })
      .webp({ quality: 95 })
      .toFile(out.webp);
  }

  console.log(`✓ [${item.name}] saved cleanly to ${item.outputs.length} destination(s)`);
}

async function runAll() {
  for (const item of batch) {
    await processCutout(item);
  }
  console.log('\nAll 5 images (17 to 21) processed and saved successfully!');
}

runAll().catch(console.error);

