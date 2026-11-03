import fs from 'fs';
import readline from 'readline';

const fileStream = fs.createReadStream('C:/Users/SKY/.gemini/antigravity-ide/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.system_generated/logs/transcript.jsonl');
const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

let idx = 0;
rl.on('line', (line) => {
  idx++;
  if (idx >= 3165 && idx <= 3385) {
    try {
      const data = JSON.parse(line);
      if (data.type === 'PLANNER_RESPONSE' && data.content) {
        console.log(`=== PLANNER RESPONSE ${idx} ===`);
        console.log(data.content.slice(0, 500));
      }
    } catch (e) {}
  }
});
