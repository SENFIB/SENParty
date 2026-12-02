const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'public');
const dst = path.join(__dirname, 'site');
try {
  if (!fs.existsSync(src)) { console.log('public not found, skipped'); process.exit(0); }
  fs.rmSync(dst, { recursive: true, force: true });
  fs.cpSync(src, dst, { recursive: true });
  console.log('site copied');
} catch (e) { console.log('copy failed: ' + e.message); }
