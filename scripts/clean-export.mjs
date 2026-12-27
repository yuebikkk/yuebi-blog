import fs from 'fs';
import path from 'path';

const OUT_DIR = path.join(process.cwd(), 'out');
let removed = 0;

function clean(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      clean(full);
    } else if (entry.endsWith('.b64')) {
      fs.unlinkSync(full);
      removed += 1;
    }
  }
}

clean(OUT_DIR);
console.log(`[clean-export] 已从 out/ 移除 ${removed} 个 .b64 源文件，减小 Pages 部署包体积`);
