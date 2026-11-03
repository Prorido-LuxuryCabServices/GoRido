import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const artifactDir = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e';
const scratchDir = './scratch';

async function processSamples() {
  // --- SAMPLE A: Authentic OEM Studio Cutout ---
  const rawA = './scratch/sample_option_a_raw.png';
  const outA_scratch = path.join(scratchDir, 'sample_option_a_mini_countryman.png');
  const outA_artifact = path.join(artifactDir, 'sample_option_a_mini_countryman.png');

  // Trim transparent padding, then resize onto a standard 1200x675 transparent canvas
  const trimmedA = await sharp(rawA).trim().toBuffer({ resolveWithObject: true });
  
  await sharp(trimmedA.data)
    .resize({
      width: 1100,
      height: 600,
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    })
    .extend({
      top: 35,
      bottom: 40,
      left: 50,
      right: 50,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png({ compressionLevel: 8 })
    .toFile(outA_scratch);

  fs.copyFileSync(outA_scratch, outA_artifact);
  console.log('Sample A processed & saved to artifact dir.');

  // --- SAMPLE B: AI Studio Generated ---
  const rawB = path.join(artifactDir, 'mini_cooper_countryman_1793689882247.jpg');
  const outB_scratch = path.join(scratchDir, 'sample_option_b_mini_countryman.png');
  const outB_artifact = path.join(artifactDir, 'sample_option_b_mini_countryman.png');

  // For Sample B, isolate the white background into transparent alpha
  // Since it's on a pure white studio background (#fcfcfc), replace near-white with alpha 0
  const { data, info } = await sharp(rawB)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixelCount = info.width * info.height;
  for (let i = 0; i < pixelCount; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];

    // Check if background pixel (high brightness, low saturation)
    const minVal = Math.min(r, g, b);
    const maxVal = Math.max(r, g, b);
    const isNeutral = (maxVal - minVal) < 15;

    if (minVal > 248 && isNeutral) {
      data[i * 4 + 3] = 0; // Pure transparent
    } else if (minVal > 235 && isNeutral) {
      // Soft antialiased edge
      const factor = (248 - minVal) / 13;
      data[i * 4 + 3] = Math.round(255 * factor);
    }
  }

  const alphaBuf = await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4
    }
  })
  .png()
  .toBuffer();

  // Trim and standardize
  const trimmedB = await sharp(alphaBuf).trim().toBuffer({ resolveWithObject: true });

  await sharp(trimmedB.data)
    .resize({
      width: 1100,
      height: 600,
      fit: 'inside',
      kernel: sharp.kernel.lanczos3
    })
    .extend({
      top: 35,
      bottom: 40,
      left: 50,
      right: 50,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png({ compressionLevel: 8 })
    .toFile(outB_scratch);

  fs.copyFileSync(outB_scratch, outB_artifact);
  console.log('Sample B processed & saved to artifact dir.');
}

processSamples().catch(console.error);

