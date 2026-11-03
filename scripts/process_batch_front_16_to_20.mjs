import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../server/node_modules/sharp');

const batch = [
  {
    name: 'Mercedes-Benz V-Class Dead-On Front View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793715885396_52fe4a83.jpg',
    outputs: [
      { png: './client/src/CarImages/MercedesVClass_FrontView.png', webp: './client/src/CarImages/MercedesVClass_FrontView.webp' },
    ],
  },
  {
    name: 'Mercedes EQS S Dead-On Front View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793715916945_5c72eafd.jpg',
    outputs: [
      { png: './client/src/CarImages/MercedesEQS_FrontView.png', webp: './client/src/CarImages/MercedesEQS_FrontView.webp' },
      { png: './client/src/CarImages/MercedesEQSS_FrontView.png', webp: './client/src/CarImages/MercedesEQSS_FrontView.webp' },
    ],
  },
  {
    name: 'BMW X7 Dead-On Front View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793715943835_e290d5fc.jpg',
    outputs: [
      { png: './client/src/CarImages/BMWX7_FrontView.png', webp: './client/src/CarImages/BMWX7_FrontView.webp' },
    ],
  },
  {
    name: 'MG Cyberster Dead-On Front View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793715983022_bca4bc29.jpg',
    outputs: [
      { png: './client/src/CarImages/MGCyberster_FrontView.png', webp: './client/src/CarImages/MGCyberster_FrontView.webp' },
    ],
  },
  {
    name: 'Porsche 718 Cayman Dead-On Front View',
    input: 'C:/Users/SKY/.gemini/antigravity/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.user_uploaded/media_1793716020778_5ca41bdb.jpg',
    outputs: [
      { png: './client/src/CarImages/Porsche718Cayman_FrontView.png', webp: './client/src/CarImages/Porsche718Cayman_FrontView.webp' },
      { png: './client/src/CarImages/Porshe718Cayman_FrontView.png', webp: './client/src/CarImages/Porshe718Cayman_FrontView.webp' },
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
  console.log('\nAll Front View images (16 to 20) processed and saved successfully!');
}

runAll().catch(console.error);

