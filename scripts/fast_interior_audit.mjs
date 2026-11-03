import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');

async function fastAudit() {
  const files = fs.readdirSync('./client/src/CarImages');
  const insideFiles = files.filter(f => /inside/i.test(f));

  console.log('Total inside files:', insideFiles.length);

  const transparent = [];
  const solid = [];
  const lowRes = [];

  for (const f of insideFiles) {
    try {
      const meta = await sharp('./client/src/CarImages/' + f).metadata();

      // Check resolution
      if (meta.width < 800 || meta.height < 450) {
        lowRes.push({ file: f, res: `${meta.width}x${meta.height}` });
      }

      // Fast transparency check: sample a tiny thumbnail to check alpha
      if (meta.hasAlpha) {
        const { data } = await sharp('./client/src/CarImages/' + f)
          .resize(20, 20, { fit: 'fill' })
          .ensureAlpha()
          .raw()
          .toBuffer({ resolveWithObject: true });
        
        let transPixels = 0;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] < 128) transPixels++;
        }
        if (transPixels > 5) {
          transparent.push({ file: f, res: `${meta.width}x${meta.height}`, trans: ((transPixels/400)*100).toFixed(0) + '%' });
        } else {
          solid.push({ file: f, res: `${meta.width}x${meta.height}` });
        }
      } else {
        solid.push({ file: f, res: `${meta.width}x${meta.height}` });
      }
    } catch (e) {
      console.log('Error reading', f, e.message);
    }
  }

  console.log('\n=== TRANSPARENT INTERIOR VIEWS (' + transparent.length + ') ===');
  transparent.forEach(t => console.log(t.file, t.res, 'transparency: ' + t.trans));

  console.log('\n=== SOLID / NON-TRANSPARENT INTERIOR VIEWS (' + solid.length + ') ===');
  solid.forEach(s => console.log(s.file, s.res));

  console.log('\n=== LOW RESOLUTION / UNCLEAR INTERIOR VIEWS (' + lowRes.length + ') ===');
  lowRes.forEach(l => console.log(l.file, l.res));
}

fastAudit().catch(console.error);
