import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

const inputPath = 'C:/Users/SKY/.gemini/antigravity/brain/d8b994c3-b946-49bf-9fa0-49955b5fa13e/mini_cooper_s_convertible_arctic_white_1793692895028.jpg';

async function checkBumper() {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const { width } = info;
  // Sample column x=900, y from 500 to 650
  for (let y = 500; y <= 650; y += 10) {
    const p = (y * width + 900) * 3;
    console.log(`y=${y}: RGB=[${data[p]}, ${data[p+1]}, ${data[p+2]}]`);
  }
}

checkBumper().catch(console.error);
