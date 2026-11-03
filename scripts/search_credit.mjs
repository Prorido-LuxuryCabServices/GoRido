import fs from 'fs';
import readline from 'readline';

const fileStream = fs.createReadStream('C:/Users/SKY/.gemini/antigravity-ide/brain/e4241919-8023-4107-ac51-fd06bbdb0614/.system_generated/logs/transcript.jsonl');
const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

let idx = 0;
rl.on('line', (line) => {
  idx++;
  if (line.includes('"type":"USER_INPUT"')) {
    const data = JSON.parse(line);
    const content = data.content.toLowerCase();
    if (content.includes('credit') || content.includes('limit') || content.includes('clear')) {
      console.log(`[USER at step ${idx}]:\n${data.content}`);
    }
  }
});
