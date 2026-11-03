import fs from 'fs';

const files = ['./DEAD_ON_FRONT_VIEW_PROMPTS.md', './FLEET_IMAGE_PROMPTS.md'];

const replacements = [
  ['### 11. Volvo S60 — Dead-On Front View', '### 11. Volvo S60 — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 12. BMW i4 — Dead-On Front View', '### 12. BMW i4 — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 13. BMW iX — Dead-On Front View', '### 13. BMW iX — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 14. Mercedes C 300 Cabriolet — Dead-On Front View', '### 14. Mercedes C 300 Cabriolet — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 15. Maserati Quattroporte — Dead-On Front View', '### 15. Maserati Quattroporte — Dead-On Front View (COMPLETED & LIVE)'],
];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let text = fs.readFileSync(f, 'utf8');
  for (const [target, repl] of replacements) {
    text = text.replace(target, repl);
  }
  fs.writeFileSync(f, text, 'utf8');
  console.log(`Updated ${f}`);
}

