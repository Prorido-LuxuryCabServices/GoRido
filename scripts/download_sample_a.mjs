import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

async function downloadSampleA() {
  const url = 'https://imgd.aeplcdn.com/1920x1080/n/cw/ec/34290/countryman-exterior-right-front-three-quarter-49.png';
  console.log('Downloading from:', url);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  console.log('Status:', res.status, 'Content-Type:', res.headers.get('content-type'));
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync('./scratch/sample_option_a_raw.png', buf);
  const meta = await sharp(buf).metadata();
  console.log('Downloaded Sample A Meta:', meta.width, 'x', meta.height, 'alpha:', meta.hasAlpha, 'size:', Math.round(buf.length/1024) + 'KB');
}

downloadSampleA().catch(console.error);
