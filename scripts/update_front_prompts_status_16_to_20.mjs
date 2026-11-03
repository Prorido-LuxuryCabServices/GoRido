import fs from 'fs';

const files = ['./DEAD_ON_FRONT_VIEW_PROMPTS.md', './FLEET_IMAGE_PROMPTS.md'];

const replacements = [
  ['### 16. Mercedes-Benz V-Class — Dead-On Front View', '### 16. Mercedes-Benz V-Class — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 17. Mercedes EQS S — Dead-On Front View', '### 17. Mercedes EQS S — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 18. BMW X7 — Dead-On Front View', '### 18. BMW X7 — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 19. MG Cyberster — Dead-On Front View', '### 19. MG Cyberster — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 20. Porsche 718 Cayman — Dead-On Front View', '### 20. Porsche 718 Cayman — Dead-On Front View (COMPLETED & LIVE)'],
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

