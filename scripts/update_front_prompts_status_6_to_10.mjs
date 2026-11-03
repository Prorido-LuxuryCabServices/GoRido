import fs from 'fs';

const files = ['./DEAD_ON_FRONT_VIEW_PROMPTS.md', './FLEET_IMAGE_PROMPTS.md'];

const replacements = [
  ['### 6. Mini Cooper S Convertible — Dead-On Front View', '### 6. Mini Cooper S Convertible — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 7. BMW 5 Series — Dead-On Front View', '### 7. BMW 5 Series — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 8. Audi A4 — Dead-On Front View', '### 8. Audi A4 — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 9. Jaguar XF — Dead-On Front View', '### 9. Jaguar XF — Dead-On Front View (COMPLETED & LIVE)'],
  ['### 10. Lexus ES 300H — Dead-On Front View', '### 10. Lexus ES 300H — Dead-On Front View (COMPLETED & LIVE)'],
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

