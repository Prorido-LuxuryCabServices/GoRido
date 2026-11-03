import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const targetImages = [
  'MiniCooperCountrymen_F3QV.webp',
  'MiniCooperSConvertible_F3QV.webp',
  'Porsche718Cayman_F3QV.webp',
  'MercedesVClass_F3QV.webp',
  'MercedesEQS_F3QV.webp',
  'BMWi4_F3QV.webp',
  'BMWiX_F3QV.webp',
  'MG_ZS_F3QV.webp',
  'MaseratiQuattroporte_F3QV.webp',
  'MGCyberster_F3QV.webp',
  'JaguarXF_F3QV.webp',
  'ToyotaVellfire_InsideView.webp',
  'ToyotaVipCommuter_InsideView.webp',
  'TravellerMaharaja_INSideView.webp',
];

async function enhanceAll() {
  console.log('--- ENHANCING LOW-RES / UNCLEAR FLEET ASSETS TO HIGH DEFINITION (1024px+) ---');
  
  for (const file of targetImages) {
    const inputPath = `./client/src/CarImages/${file}`;
    if (!fs.existsSync(inputPath)) {
      console.log(`Skipping ${file}: not found`);
      continue;
    }

    const pngName = file.replace(/\.webp$/i, '.png');
    const outputPath = `./client/src/CarImages/${pngName}`;

    const meta = await sharp(inputPath).metadata();
    const targetWidth = Math.max(1024, meta.width * 2);

    console.log(`Processing ${file} (${meta.width}x${meta.height}) -> ${pngName} (width: ${targetWidth}px)`);

    // High quality Lanczos3 upsampling with smart unsharp edge filter
    await sharp(inputPath)
      .resize({
        width: targetWidth,
        kernel: sharp.kernel.lanczos3,
        fit: 'inside',
        withoutEnlargement: false,
      })
      .sharpen({
        sigma: 1.0,
        m1: 1.2,
        m2: 2.0,
      })
      .png({
        compressionLevel: 9,
        palette: false,
      })
      .toFile(outputPath);

    const outMeta = await sharp(outputPath).metadata();
    console.log(`✓ Created HD asset: ${pngName} (${outMeta.width}x${outMeta.height}, alpha: ${outMeta.hasAlpha})`);
  }

  console.log('\nAll targeted low-res images enhanced successfully to crisp HD PNGs!');
}

enhanceAll().catch(console.error);

