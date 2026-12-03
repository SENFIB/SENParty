const fs = require('fs');
const path = require('path');
const req = (m) => require(path.join(process.cwd(), 'node_modules', m));
const sharp = req('sharp');
const mode = process.argv[2];
const svgPath = path.resolve(process.argv[3]);
const out = path.resolve(process.argv[4]);
const svg = fs.readFileSync(svgPath);
const png = (size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer();

async function win() {
  const pngToIco = req('png-to-ico');
  const bufs = [];
  for (const s of [16, 24, 32, 48, 64, 128, 256]) bufs.push(await png(s));
  fs.writeFileSync(path.join(out, 'icon.ico'), await pngToIco(bufs));
  fs.writeFileSync(path.join(out, 'icon.png'), await png(256));
  console.log('windows icon ok');
}

async function android() {
  const res = path.join(out, 'app', 'src', 'main', 'res');
  const D = { mdpi: [48, 108], hdpi: [72, 162], xhdpi: [96, 216], xxhdpi: [144, 324], xxxhdpi: [192, 432] };
  for (const d of Object.keys(D)) {
    const l = D[d][0], f = D[d][1];
    const dir = path.join(res, 'mipmap-' + d);
    fs.mkdirSync(dir, { recursive: true });
    const sq = await png(l);
    fs.writeFileSync(path.join(dir, 'ic_launcher.png'), sq);
    const mask = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="' + l + '" height="' + l + '"><circle cx="' + l / 2 + '" cy="' + l / 2 + '" r="' + l / 2 + '" fill="#fff"/></svg>');
    const round = await sharp(sq).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), round);
    const inner = await png(Math.round(f * 0.62));
    const fg = await sharp({ create: { width: f, height: f, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: inner, gravity: 'center' }]).png().toBuffer();
    fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), fg);
  }
  const vd = path.join(res, 'values');
  fs.mkdirSync(vd, { recursive: true });
  fs.writeFileSync(path.join(vd, 'ic_launcher_background.xml'),
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0B0B10</color>\n</resources>\n');
  console.log('android icons ok');
}

(async () => {
  if (mode === 'win') await win();
  else if (mode === 'android') await android();
  else throw new Error('mode?');
})().catch((e) => { console.error(e); process.exit(1); });
