// Estallido de Rareza / Rarity Burst — UI overlay (760x210 px, 2D) for the race roll reveal: a burst of light around the winning card, in the colour of the rolled rarity (1 común … 5 secreta). Legendaria and Secreta get an extra wave.
// Drawn on one camera-facing light card: the 760x210 design fits any preview canvas and is pixel-exact in the 760x210 game export.
PXFX.define({
  id: 'roll-reveal',
  loop: 1.2,
  beats: [],
  // 2D UI framing: centred origin at 20 px per unit in a 760x210 cell (export); other canvases just scale the card around the origin.
  view: { r: 8.5227, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    r1: ['#4e5868', '#77828f', '#a2adba', '#c9d2dc', '#e9eef5', '#ffffff'],   // Común: gris
    r2: ['#1c4a94', '#2b6fd0', '#4792f0', '#72b9ff', '#bfe2ff', '#ffffff'],   // Rara: azul
    r3: ['#45267f', '#6a3cc0', '#8f55ea', '#b47cff', '#dbb8ff', '#ffffff'],   // Épica: violeta
    r4: ['#8a4a10', '#c2761f', '#ed9c2c', '#ffc44d', '#ffe290', '#fffbe8'],   // Legendaria: dorada
    r5: ['#8a1736', '#c62848', '#ef4260', '#ff6c8c', '#ffa8bb', '#fff2f5'],   // Secreta: rosa-roja
  },
  timeline: [
    { t: [0, .16], zh: '閃光：中獎卡一圈亮起並往中心閃一下白光（前 0.15 秒），同時卡片外框以圓角矩形往外彈開並淡出', en: 'flash: a white-hot flash over the winning card (first 0.15 s) while its rounded-rect outline pops outward and fades' },
    { t: [0, .52], zh: '光芒：16 道長短交替的放射光從卡片四周往外長出（ease-out-expo），一邊緩慢旋轉一邊變細消失', en: 'rays: 16 alternating long and short light wedges grow outward from around the card (ease-out-expo), slowly turning while thinning away' },
    { t: [.02, .72], zh: '衝擊環：兩圈圓形光環先後從卡片邊緣往外擴散、變細變淡', en: 'rings: two circular shock rings leave the card edge one after the other, thinning and fading' },
    { t: [0, 1.15], zh: '星粒：18 顆四角星在卡片四周與面板各處陸續閃爍，34 片 2–3 像素的彩屑沿徑向噴出、帶阻力並稍微下墜', en: 'sparkles: 18 four-point twinkles pop around the card and across the panel while 34 two-to-three-pixel confetti bits are flung outward, dragged and pulled slightly down' },
    { t: [.28, 1.02], zh: '（僅傳說與祕寶）第二波：20 道細光芒反向旋轉＋一圈虛線光環＋6 顆額外星粒，彩屑尾巴延長到約 1.15 秒', en: '(Legendaria and Secreta only) second wave: 20 thinner rays turning the other way, a dashed ring and 6 extra twinkles; the confetti tail stretches to about 1.15 s' },
  ],
  layers: [
    { zh: '單張 2D 疊加層（760×210，中心 380,93 對準中獎卡）；所有元素用同一條稀有度色階，數值越高越白', en: 'single 2D overlay card (760x210, centre 380,93 on the winning card); every element uses the rarity ramp, higher values go whiter' },
    { zh: '核心與外框：中心圓形閃光（半徑約 72 像素，0.16 秒內熄滅）、與中獎卡同尺寸（144×102）的圓角外框往外擴張到約 3 倍', en: 'core and outline: a round flash at the centre (radius about 72 px, gone within 0.16 s) and a rounded outline matching the winning card (144x102) that expands to about 3x' },
    { zh: '光芒與光環：16 道光楔（長短交替）＋兩圈衝擊環；傳說與祕寶再加第二波 20 道細光楔與一圈 28 段虛線環', en: 'rays and rings: 16 light wedges (long/short) plus two shock rings; Legendaria and Secreta add a second wave of 20 thinner wedges and one 28-dash ring' },
    { zh: '星粒與彩屑：18 顆四角星＋34 片小方塊彩屑（較亮的與較暗的交錯），從卡片邊緣往外噴出', en: 'sparkles and confetti: 18 four-point twinkles plus 34 small square bits (bright and dim alternating) flung out from the card edge' },
  ],
  params: {
    rarity: { zh: '稀有度（1 普通 2 稀有 3 史詩 4 傳說 5 祕寶）', en: 'rarity (1 común, 2 rara, 3 épica, 4 legendaria, 5 secreta)', min: 1, max: 5, step: 1, value: 3 },
    power: { zh: '亮度', en: 'brightness', min: .6, max: 1.5, step: .05, value: 1 },
  },

  draw(p, t) {
    const rr = Math.min(5, Math.max(1, Math.round(p.param('rarity')))), CO = this.palette['r' + rr], TAU = p.TAU, GL = p.param('power');
    const epic = rr >= 4, CX = 380, CYp = 93;
    // design box 760x210 fitted into the current canvas: K = canvas px per design px, TH keeps hairlines visible in small previews (TH = 1 in the game export)
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 760, p.H / 210), TH = Math.max(1, .95 / K);

    // ---- per-frame tables (kept outside the pixel loop) ----
    // twinkles: 10 around the winning card + 8 across the panel (+ 6 late ones for Legendaria/Secreta)
    const TW = [];
    const nTW = 18 + (epic ? 6 : 0);
    for (let i = 0; i < nTW; i++) {
      let x, y, t0, dur;
      if (i < 10) { const a = i / 10 * TAU + p.r(i, 1) * .4, d = 76 + p.r(i, 2) * 46; x = CX + Math.cos(a) * d; y = CYp + Math.sin(a) * d * .72; t0 = .02 + p.r(i, 3) * .2; dur = .38 + p.r(i, 4) * .22; }
      else if (i < 18) { x = 40 + p.r(i, 1) * 680; y = 14 + p.r(i, 2) * 182; if (Math.abs(x - CX) < 86 && Math.abs(y - CYp) < 60) x = CX + (x < CX ? -92 : 92); t0 = .05 + p.r(i, 3) * .38; dur = .34 + p.r(i, 4) * .2; }
      else { const a = p.r(i, 1) * TAU, d = 92 + p.r(i, 2) * 56; x = CX + Math.cos(a) * d; y = Math.max(12, Math.min(198, CYp + Math.sin(a) * d * .7)); t0 = .34 + p.r(i, 3) * .3; dur = .34 + p.r(i, 4) * .18; }
      const k = Math.sin(Math.PI * p.ph(t, t0, t0 + dur)); if (k < .1) continue;
      TW.push({ x, y, k, arm: ((2.4 + p.r(i, 5) * 3.2) * k + .7) * TH });
    }
    // confetti: flung from the card edge, dragged, pulled slightly down
    const CF = [];
    for (let i = 0; i < 34; i++) {
      const t0 = .005 + p.r(i, 11) * .06, age = t - t0, life = (epic ? .92 + p.r(i, 12) * .28 : .6 + p.r(i, 12) * .22);
      if (age <= 0 || age >= life) continue;
      const a = i * 2.39996 + p.r(i, 13) * .35, r0 = 56 + p.r(i, 14) * 14, d = r0 + p.drag(95 + p.r(i, 15) * 150, 2.9, age);
      CF.push({ x: CX + Math.cos(a) * d, y: CYp + Math.sin(a) * d * .8 + 26 * age * age, h: (p.r(i, 16) < .35 ? 1.4 : .9) * TH, v: (i % 3 === 0 ? 1.25 : .8) * Math.min(1, (1 - age / life) * 1.6) });
    }

    // ---- timing of the light elements ----
    const fl = Math.pow(1 - p.ph(t, 0, .16), 2);
    const kR = p.ph(t, 0, .52), rayI = Math.pow(1 - kR, 1.15) * 1.15, RR = 66 + 118 * p.easeOutExpo(kR), rot1 = .12 + .38 * kR;
    const kR2 = p.ph(t, .28, 1.02), rayI2 = epic && t > .28 ? Math.pow(1 - kR2, 1.2) * 1.0 : 0, RR2 = 70 + 128 * p.easeOutExpo(kR2), rot2 = .2 - .4 * kR2;
    const kc = p.ph(t, 0, .46), eo = p.easeOutExpo(kc), outW = 72 + 84 * eo, outH = 51 + 58 * eo, outR = 10 + 12 * kc, outSW = 4.2 * (1 - kc) + .8, outI = Math.pow(1 - kc, 1.1) * 1.3;
    const rings = [];
    { const k = p.ph(t, .02, .52); if (k > 0 && k < 1) rings.push([70 + p.easeOutExpo(k) * 100, 3.6 * (1 - k) + .8, Math.pow(1 - k, 1.15) * 1.2, 0]); }
    { const k = p.ph(t, .1, .72); if (k > 0 && k < 1) rings.push([62 + p.easeOutExpo(k) * 140, 2.8 * (1 - k) + .7, Math.pow(1 - k, 1.2) * .9, 0]); }
    if (epic) { const k = p.ph(t, .3, 1); if (k > 0 && k < 1) rings.push([74 + p.easeOutExpo(k) * 124, 3 * (1 - k) + .8, Math.pow(1 - k, 1.15) * 1, 28]); }

    p.card(0, 0, 0, 760 * K / ps, 210 * K / ps, (u, v) => {
      const x = 380 + u * 380, y = 105 - v * 105, dx = x - CX, dy = y - CYp, rho = Math.hypot(dx, dy) || .001, ang = Math.atan2(dy, dx);
      let val = 0;
      // core flash
      if (fl > .02) val = Math.max(val, fl * (1.05 * Math.exp(-(rho * rho) / (66 * 66)) + .32 * Math.exp(-(rho * rho) / (140 * 140))));
      // light rays: two waves (wave 2 only for Legendaria / Secreta)
      for (let wv = 0; wv < 2; wv++) {
        const wI = wv ? rayI2 : rayI; if (wI <= .015) continue;
        const wR = wv ? RR2 : RR, wRot = wv ? rot2 : rot1, n = wv ? 20 : 16, hole = wv ? 58 : 40;
        if (rho >= wR || rho <= hole) continue;
        let k = (ang - wRot) / TAU * n; k = ((k % n) + n) % n;
        const idx = Math.floor(k), f = k - idx, half = (idx & 1) ? (wv ? .1 : .12) : (wv ? .21 : .25), da = Math.abs(f - .5);
        if (da >= half) continue;
        const across = 1 - da / half, inner = Math.min(1, (rho - hole) / (24 * TH));
        val = Math.max(val, wI * ((idx & 1) ? .72 : 1.05) * Math.pow(across, .55) * inner * Math.pow(Math.max(0, 1 - rho / wR), .38));
      }
      // expanding rounded-rect outline (matches the winning card 144x102 at k = 0)
      if (outI > .015) {
        const qx = Math.abs(dx) - (outW - outR), qy = Math.abs(dy) - (outH - outR);
        const sd = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - outR, d = Math.abs(sd), sw = outSW * TH;
        if (d < sw) val = Math.max(val, outI * (1 - (d / sw) * .4));
      }
      // shock rings
      for (let i = 0; i < rings.length; i++) {
        const r = rings[i], d = Math.abs(rho - r[0]), w = r[1] * TH;
        if (d >= w) continue;
        let vv = r[2] * (1 - Math.pow(d / w, 1.6));
        if (r[3]) { const f = ((ang / TAU * r[3]) % 1 + 1) % 1; if (f > .56) vv = 0; }
        val = Math.max(val, vv);
      }
      // twinkles
      for (let i = 0; i < TW.length; i++) {
        const s = TW[i], sx = Math.abs(x - s.x), sy = Math.abs(y - s.y), lim = s.arm + 1.5 * TH;
        if (sx > lim || sy > lim) continue;
        const c = Math.max(0, 1 - Math.min(sx, sy) / (1.15 * TH)) * Math.max(0, 1 - Math.max(sx, sy) / s.arm);
        const core = Math.max(0, 1 - Math.hypot(sx, sy) / ((1.5 + 1.2 * s.k) * TH));
        val = Math.max(val, Math.max(c, core * 1.1) * 1.15);
      }
      // confetti bits
      for (let i = 0; i < CF.length; i++) {
        const c = CF[i];
        if (Math.abs(x - c.x) < c.h && Math.abs(y - c.y) < c.h) val = Math.max(val, c.v);
      }
      return val * GL;
    }, CO, 1);
  },
});
