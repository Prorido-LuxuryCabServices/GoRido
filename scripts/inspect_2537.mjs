import fs from 'fs';
import readline from 'readline';

const fileStream = fs.createReadStream('C:/Users/SKY/.gemini/antigravity-ide/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.system_generated/logs/transcript.jsonl');
const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

let idx = 0;
let capture = false;
rl.on('line', (line) => {
  idx++;
  if (idx >= 2537 && idx <= 2574) {
    try {
      const data = JSON.parse(line);
      if (data.type === 'PLANNER_RESPONSE' && data.content) {
        console.log(`=== PLANNER RESPONSE AT ${idx} ===`);
        console.log(data.content);
      }
    } catch (e) {}
  }
});
