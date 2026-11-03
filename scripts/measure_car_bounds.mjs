import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_s_convertible_arctic_white_1793692895028.jpg';

async function measure() {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  
  // Find rightmost point where pixel is NOT background (min < 225)
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 3;
      const min = Math.min(data[idx], data[idx+1], data[idx+2]);
      const diff = Math.max(data[idx], data[idx+1], data[idx+2]) - min;
      if (min < 220 || diff > 15) {
        if (x > maxX) {
          maxX = x;
          maxY = y;
        }
      }
    }
  }
  console.log(`Rightmost car point: x=${maxX}, y=${maxY}`);
}

measure().catch(console.error);
