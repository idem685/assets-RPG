// Export UI overlay effects (2D, transparent, 1 px = 1 UI px at 760x210) as game-ready sprite sheets.
// usage: node tools/export-ui.mjs [--out dir] [--only name]
// Writes <out>/<file>.png (sheet, cols per row, RGBA) and updates <out>/manifest.json.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const outDir = path.resolve(opt('out', path.join(root, '..', 'animaciones-ui')));
const only = opt('only', null);
const W = 760, H = 210, FPS = 20, COLS = 8, DITHER = .85;
// the roulette panel of the game (RaceGui.luau): panel 760x210, ticker / winning card centre at (380, 93)
const FOCO = { x: 380, y: 93 };
const RAREZAS = [
  { n: 1, slug: 'comun', nombre: 'Comun', color: '#b4becd' },
  { n: 2, slug: 'rara', nombre: 'Rara', color: '#5fb4ff' },
  { n: 3, slug: 'epica', nombre: 'Epica', color: '#c378ff' },
  { n: 4, slug: 'legendaria', nombre: 'Legendaria', color: '#ffc355' },
  { n: 5, slug: 'secreta', nombre: 'Secreta', color: '#ff5a82' },
];
const JOBS = [
  { id: 'roll-aura', key: 'roll-aura', file: 'roll-aura.png', params: {}, info: { ui: 'ruleta-giro', loop: true, nota: 'Overlay encima del panel Roulette (760x210). Loop perfecto: se repite mientras la ruleta gira.' } },
  ...RAREZAS.map(r => ({
    id: 'roll-reveal', key: 'roll-reveal-' + r.slug, file: 'roll-reveal-' + r.slug + '.png', params: { rarity: r.n },
    info: { ui: 'ruleta-revelacion', rareza: r.nombre, color: r.color, loop: false, nota: 'Una vez al revelar la raza (' + r.nombre + '). El golpe va en los primeros 0.35 s; la cola de chispas dura ~0.9 s (~1.15 s en Legendaria/Secreta).' },
  })),
].filter(j => !only || j.key === only);

function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const crc = buf => { let c = ~0; for (const b of buf) { c ^= b; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

vm.runInThisContext(fs.readFileSync(path.join(root, 'engine', 'pxfx.js'), 'utf8'), { filename: 'engine/pxfx.js' });
const PXFX = globalThis.PXFX;
fs.mkdirSync(outDir, { recursive: true });
const mPath = path.join(outDir, 'manifest.json');
const manifest = fs.existsSync(mPath) ? JSON.parse(fs.readFileSync(mPath, 'utf8')) : {};

let failed = 0;
for (const job of JOBS) {
  const file = path.join(root, 'fx', job.id + '.js');
  if (!fs.existsSync(file)) { console.log('missing', job.id); failed++; continue; }
  vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: 'fx/' + job.id + '.js' });
  const def = PXFX.get(job.id);
  if (!def) { console.log('not defined', job.id); failed++; continue; }
  const tune = { dither: DITHER };
  const tm = PXFX.timing(def, tune), n = Math.max(1, Math.round(tm.length * FPS));
  const cols = Math.min(n, COLS), rows = Math.ceil(n / cols);
  const v = new PXFX.View(null, W, H);
  v.mode = '2d'; v.transparent = true; v.noProps = true; v.tune = tune; v.params = job.params;
  v.camera(def); v.P(0, 0, 0);
  const originX = Math.round(v.px * 10) / 10, originY = Math.round(v.py * 10) / 10;
  const sheet = Buffer.alloc(cols * W * rows * H * 4);
  for (let k = 0; k < n; k++) {
    v.renderAt(def, k / FPS, tm, { noShake: true });
    const cx = (k % cols) * W, cy = Math.floor(k / cols) * H;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = v.pix[y * W + x], o = ((cy + y) * cols * W + cx + x) * 4;
      sheet[o] = c & 255; sheet[o + 1] = (c >> 8) & 255; sheet[o + 2] = (c >> 16) & 255; sheet[o + 3] = (c >>> 24) & 255;
    }
  }
  fs.writeFileSync(path.join(outDir, job.file), png(cols * W, rows * H, sheet));
  manifest[job.key] = Object.assign({ file: job.file, effect: job.id, mode: '2d', width: W, height: H, fps: FPS, cols, rows, frames: n, seconds: Math.round(tm.length * 100) / 100, originX, originY, foco: FOCO }, job.info);
  console.log('ok', job.key.padEnd(26), job.id.padEnd(12), `${n} frames (${cols}x${rows})`, `${W}x${H} @${FPS}fps`, `${tm.length.toFixed(2)}s`, `origin ${originX},${originY}`, 'errors ' + (v.errors || 0), path.relative(process.cwd(), path.join(outDir, job.file)));
}
fs.writeFileSync(mPath, JSON.stringify(manifest, null, 1) + '\n');
process.exitCode = failed ? 1 : 0;
