import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { vehicleAssets } from './seedFleet.js';
import fleetMap from './fleetImageKitMap.json' with { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const diskPath = path.resolve(__dirname, "../Pricing Details GoRido_Final v1_11092026_Printable-fleet.csv");
const csvContent = fs.readFileSync(diskPath, "utf-8");

// We can test how parseCsv and formatCarDocument behave
const lines = csvContent.trim().split("\n");
console.log(`Total CSV lines: ${lines.length}`);

// Let's check how many vehicleAssets have ik.imagekit.io
let ikCount = 0;
let missingKeys = [];

for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  const parts = line.split(',');
  const name = parts[1]?.trim();
  if (!name) continue;

  const cleanName = name.replace(/\([^)]*\)/g, "").trim().toLowerCase();
  const matchedAssetKey = Object.keys(vehicleAssets).find(k => cleanName.includes(k) || k.includes(cleanName));
  const assetMeta = matchedAssetKey ? vehicleAssets[matchedAssetKey] : null;

  if (assetMeta?.image && assetMeta.image.includes('ik.imagekit.io')) {
    ikCount++;
  } else {
    missingKeys.push({ raw: name, clean: cleanName, matched: matchedAssetKey, img: assetMeta?.image });
  }
}

console.log(`Vehicles with ImageKit: ${ikCount}/${lines.length - 1}`);
if (missingKeys.length > 0) {
  console.log('Vehicles without ImageKit in vehicleAssets:', missingKeys);
}
