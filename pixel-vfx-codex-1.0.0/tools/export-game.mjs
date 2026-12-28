// Export effects as game-ready transparent sprite sheets, in the same framing the Roblox game uses
// (see Rpg Tomi: Shared/Assets/CombatFx.luau -> 160x100, 20 fps, 2.5D camera, transparent, no props).
//
// usage: node tools/export-game.mjs <id...> [--w 160] [--h 100] [--fps 20] [--mode 25d] [--cols 8]
//                                   [--out dir] [--tune key=value,...]
// Writes <out>/<id>.png (sheet, cols per row, RGBA) and updates <out>/manifest.json.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const W = +opt('w', 160), H = +opt('h', 100), FPS = +opt('fps', 20), MODE = opt('mode', '25d'), MAXCOLS = +opt('cols', 8);
const outDir = path.resolve(opt('out', path.join(root, '..', 'animaciones-mago')));
const kv = s => Object.fromEntries((s || '').split(',').filter(Boolean).map(x => { const [k, v] = x.split('='); return [k, v === 'true' ? true : v === 'false' ? false : +v]; }));
const tune = kv(opt('tune', ''));
const ids = args.slice();
if (!ids.length) { console.error('usage: node tools/export-game.mjs <id...> [--out dir]'); process.exit(1); }

function png(W, H, rgba) {
  const raw = Buffer.alloc((W * 4 + 1) * H);
  for (let y = 0; y < H; y++) { raw[y * (W * 4 + 1)] = 0; rgba.copy(raw, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4); }
  const crc = buf => { let c = ~0; for (const b of buf) { c ^= b; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

vm.runInThisContext(fs.readFileSync(path.join(root, 'engine', 'pxfx.js'), 'utf8'), { filename: 'engine/pxfx.js' });
const PXFX = globalThis.PXFX;
fs.mkdirSync(outDir, { recursive: true });
const mPath = path.join(outDir, 'manifest.json');
const manifest = fs.existsSync(mPath) ? JSON.parse(fs.readFileSync(mPath, 'utf8')) : {};

let failed = 0;
for (const id of ids) {
  const file = path.join(root, 'fx', id + '.js');
  if (!fs.existsSync(file)) { console.log('missing', id); failed++; continue; }
  vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: 'fx/' + id + '.js' });
  const def = PXFX.get(id);
  if (!def) { console.log('not defined', id); failed++; continue; }
  const tm = PXFX.timing(def, tune), n = Math.max(1, Math.round(tm.length * FPS));
  const cols = Math.min(n, MAXCOLS), rows = Math.ceil(n / cols);
  const v = new PXFX.View(null, W, H);
  v.mode = MODE; v.transparent = true; v.noProps = true; v.tune = tune;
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
  const pngName = id + '.png';
  fs.writeFileSync(path.join(outDir, pngName), png(cols * W, rows * H, sheet));
  manifest[id] = { file: pngName, mode: MODE, width: W, height: H, fps: FPS, cols, rows, frames: n, seconds: Math.round(tm.length * 100) / 100, originX, originY, loop: def.loop };
  console.log('ok', id.padEnd(22), `${n} frames (${cols}x${rows})`, `${W}x${H} @${FPS}fps`, `${tm.length.toFixed(2)}s`, `origin ${originX},${originY}`, path.relative(process.cwd(), path.join(outDir, pngName)));
}
fs.writeFileSync(mPath, JSON.stringify(manifest, null, 1) + '\n');
process.exitCode = failed ? 1 : 0;
