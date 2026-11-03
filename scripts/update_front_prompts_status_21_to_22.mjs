import fs from 'fs';

const files = ['./DEAD_ON_FRONT_VIEW_PROMPTS.md', './FLEET_IMAGE_PROMPTS.md'];

const replacements = [
  ['### 21. MG M9 — Dead-On Front View', '### 21. MG M9 — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 22. Mercedes GLS 450 — Dead-On Front View', '### 22. Mercedes GLS 450 — Dead-On Front View (COMPLETED & LIVE)'],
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

