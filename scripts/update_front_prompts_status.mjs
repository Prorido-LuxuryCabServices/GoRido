import fs from 'fs';

const files = ['./DEAD_ON_FRONT_VIEW_PROMPTS.md', './FLEET_IMAGE_PROMPTS.md'];

const replacements = [
  ['### 1. Hyundai Aura — Dead-On Front View', '### 1. Hyundai Aura — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 2. Toyota Urban Cruiser — Dead-On Front View', '### 2. Toyota Urban Cruiser — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 3. MG ZS EV — Dead-On Front View', '### 3. MG ZS EV — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 4. Hyundai Kona — Dead-On Front View', '### 4. Hyundai Kona — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 5. Mini Cooper Countryman — Dead-On Front View', '### 5. Mini Cooper Countryman — Dead-On Front View (COMPLETED & LIVE)'],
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

