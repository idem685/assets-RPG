// Tajo Final / Final Slash — full-screen impact frame (2D overlay, 480x270) for a final blow: strobe of black/paper comic frames (a huge torn diagonal slash, focus lines, giant star, inverted detonation) that breaks into an amber colour burst and dissolves.
// Drawn on two camera-facing light cards: the 480x270 design fits any preview canvas and is pixel-exact in the 480x270 export.
PXFX.define({
  id: 'impact-slash',
  loop: .85,
  beats: [],
  // centred origin; at 480x270 this gives 10 px per unit, other canvases just scale the cards around the origin.
  view: { r: 21.43, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    paper: ['#0f0b16', '#221a2c', '#3a3148', '#6a6480', '#b9b3c4', '#f5efe0'],   // ink -> paper (2-tone comic frames use only the ends)
    accent: ['#5a2a08', '#a04a12', '#e07a1e', '#ffb347', '#ffe0a0', '#fffaf0'],  // amber burst
  },
  timeline: [
    { t: [0, .4], zh: '衝擊幀：全黑一格 → 紙白斜斬在墨黑畫面上撕裂劃過（邊緣鋸齒、兩道細伴隨線）→ 反轉成紙底墨斬＋星芒 → 墨底紙斬＋放射集中線＋大星 → 反轉 → 巨型星＋半調網點 → 反轉的爆裂（紙底墨色核心與光束）→ 墨底白色核心與光束', en: 'impact frames: one full ink frame, then a paper-white torn diagonal slash rips across the ink screen (jagged edges, two thin companion lines), inverts to ink slash on paper with a star, paper slash with focus lines and a big star on ink, inverts again, giant star with halftone dots, an inverted detonation (ink core and beams on paper) and finally a paper core with beams on ink' },
    { t: [.4, .85], zh: '彩色：透明背景上琥珀色斬痕重新亮起、光環擴散、星芒閃爍、26 粒火花飛散，全部以半調點陣溶解消失', en: 'colour: on a transparent background the amber slash flares back, a ring expands, stars twinkle and 26 sparks fly out, all dissolving away in halftone dots' },
  ],
  layers: [
    { zh: '墨/紙雙色：整個畫面只做二值（墨 #0f0b16、紙 #f5efe0），每 1–2 格反相一次；半調網點與鋸齒撕裂由程序雜訊生成', en: 'ink/paper two-tone: the whole screen is binary (ink #0f0b16, paper #f5efe0) and inverts every 1-2 frames; halftone dots and torn edges are made with procedural noise' },
    { zh: '斬痕：480×270 畫面上從左下到右上的粗筆觸對角斬（中心最粗、兩端收尖、邊緣鋸齒）＋兩道細伴隨線', en: 'slash: a thick torn diagonal stroke from bottom-left to top-right (thickest in the middle, pinched at both ends, jagged edges) plus two thin companion lines' },
    { zh: '星星與集中線：四角凹星（sqrt(|x|)+sqrt(|y|)<1 的漫畫星形）在中心依序放大到 108 像素；90 條放射集中線每格重抽', en: 'stars and focus lines: concave four-point stars (sqrt(|x|)+sqrt(|y|)<1) grow at the centre up to 108 px, with 90 radial focus lines re-rolled every frame' },
    { zh: '爆裂與彩色：反相的白色核心＋12 道光束；彩色階段用琥珀色階（核心近白），以 Bayer 網點溶解', en: 'detonation and colour: inverted white core with 12 beams; the colour phase uses the amber ramp (near-white core) and dissolves through Bayer dots' },
  ],
  params: {
    slash: { zh: '斬痕寬度', en: 'slash width', min: .6, max: 1.6, step: .05, value: 1 },
    lines: { zh: '集中線密度', en: 'focus line density', min: .2, max: 1.4, step: .05, value: .55 },
    sparks: { zh: '火花數量', en: 'spark count', min: 0, max: 50, step: 1, value: 26 },
  },

  draw(p, t) {
    const PAPER = this.palette.paper, AC = this.palette.accent, TAU = p.TAU;
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 480, p.H / 270), TH = Math.max(1, .95 / K);
    const SW = p.param('slash'), LD = p.param('lines'), NS = Math.round(p.param('sparks') * p.density);
    const T_COL = .4, UX = .848, UY = -.53, NX = .53, NY = .848;
    const bay = PXFX.bayerAt;

    // ---- current comic frame ----
    // comic frames by 20 fps frame index: [pose, inverted]
    const FR = [[0, 0], [1, 0], [2, 1], [3, 0], [4, 1], [5, 0], [6, 1], [7, 0]];
    const kf = Math.round(t * 20);
    const fr = kf < FR.length ? FR[kf] : null;
    const seed = fr ? kf * 13 + 7 : 7;

    const star = (dx, dy, s, rot, rim) => {
      const cs = Math.cos(rot), sn = Math.sin(rot), lx = (dx * cs + dy * sn) / s, ly = (-dx * sn + dy * cs) / s;
      const q = Math.sqrt(Math.abs(lx)) + Math.sqrt(Math.abs(ly));
      return rim ? q < 1 && q > .8 : q < 1;
    };
    const focus = (ang, rho, dens, sd) => {
      const N = 90, aa = ((ang / TAU) + 1) % 1 * N, lane = Math.floor(aa), f = aa - lane;
      if (p.r(lane, sd) <= 1 - dens) return false;
      const rin = (.1 + p.r(lane, sd + 1) * .3) * 270, wd = .14 + .8 * p.smooth(rin, rin + 190, rho) * (.4 + .6 * p.r(lane, sd + 2));
      return rho > rin && Math.abs(f - .5) < wd * .5;
    };

    // ---- card 1: ink & paper comic frames ----
    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      if (!fr) return 0;
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      const pose = fr[0], inv = fr[1];
      let paper = false;
      if (pose === 0) paper = false;                                    // full ink frame
      else if (pose >= 1 && pose <= 4) {
        const a = dx * UX + dy * UY, q = dx * NX + dy * NY;
        const jag = (p.noise(a * .04 + 7.3, 2.2) - .5) * 11 + (p.noise(a * .11 + 1.7, 5.1) - .5) * 6;
        const taper = Math.pow(Math.max(0, 1 - Math.abs(a) / 292), .5), w = 20 * taper * SW * (pose === 4 ? 1.3 : 1);
        paper = Math.abs(q - jag) < w || Math.abs(q - jag - 36) < 2.6 * taper || Math.abs(q - jag + 36) < 2.6 * taper;
        if (pose === 3) paper = paper || star(dx, dy, 56, .2, false) || focus(ang, rho, LD, seed);
        if (pose === 4) paper = paper || star(dx, dy, 80, -.3, false) || focus(ang, rho, LD, seed) || (Math.hypot(dx + 150, dy + 80) < 120 && ((x % 11) / 11 - .5) ** 2 + ((y % 11) / 11 - .5) ** 2 < .12);
      } else if (pose === 5) {
        paper = star(dx, dy, 106, .1, false) || ((x % 12) / 12 - .5) ** 2 + ((y % 12) / 12 - .5) ** 2 < (.1 + .34 * p.clamp((rho / 290 - .45) * 1.7, 0, 1)) ** 2;
      } else {
        // detonation: core + 12 beams (paper on ink, or ink on paper when inverted)
        const n = p.noise(ang * 6 + seed, rho * .03) - .5, k12 = ang / (TAU / 12) - .3, f = Math.abs(k12 - Math.round(k12));
        const beam = f < .2 * Math.max(0, 1 - rho / 250) + n * .04 && rho < 250;
        paper = rho < 42 + n * 10 || beam;
      }
      let ink = !paper; if (inv) ink = !ink;
      return ink ? .2 : 1;
    }, PAPER, 1);

    // ---- card 2: amber colour burst ----
    const ka = t + 1e-4 - T_COL;   // 1e-4: frame boundaries land a hair below the exact time
    if (ka < 0) return;
    const END = this.loop, kk = p.ph(t + 1e-4, T_COL, END), fade = 1 - p.easeInCubic(p.ph(kk, .5, 1));
    const SPK = [];
    for (let i = 0; i < NS; i++) {
      const life = .2 + p.r(i, 31) * .24, age = ka - p.r(i, 33) * .03;
      if (age <= 0 || age >= life) continue;
      const an = p.r(i, 32) * TAU, d = p.drag(190 + p.r(i, 35) * 330, 3.4, age);
      SPK.push({ x: 240 + Math.cos(an) * d, y: 135 + Math.sin(an) * d * .85 + 80 * age * age, h: (i % 3 === 0 ? 2.6 : 1.6) * TH, f: 1 - age / life, bright: i % 3 === 0 });
    }
    const rRing = 40 + p.easeOutExpo(p.ph(kk, 0, .78)) * 300, wRing = 10 * (1 - p.ph(kk, 0, .8)) + 3;
    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy) || .01, ang0 = Math.atan2(dy, dx);
      let val = 0;
      // centre burst rays for the first frames of the colour phase
      if (kk < .3) {
        const kr = ang0 / (TAU / 16) - .2, f16 = Math.abs(kr - Math.round(kr)), RR = 70 + 230 * p.easeOutExpo(p.ph(kk, 0, .3));
        if (f16 < .22 * (1 - rho / RR) && rho < RR && rho > 12) val = Math.max(val, .8 * (1 - p.ph(kk, 0, .3)) + .2);
      }
      // the slash flares back (thinner), with a white-hot core
      if (kk < .62) {
        const a = dx * UX + dy * UY, q = dx * NX + dy * NY, jag = (p.noise(a * .04 + 7.3, 2.2) - .5) * 11;
        const taper = Math.pow(Math.max(0, 1 - Math.abs(a) / 292), .55), w = 20 * taper * SW * (1 - kk * .85);
        const d = Math.abs(q - jag);
        if (d < w) val = Math.max(val, d < w * .42 ? 1 : .68);
      }
      // expanding ring
      if (Math.abs(rho - rRing) < wRing && kk < .8) val = Math.max(val, .62 * (1 - kk * .5));
      // small twinkles
      for (let i = 0; i < 4; i++) {
        const an = i * 1.7 + .6, d = 92 + i * 22, sx = 240 + Math.cos(an) * d, sy = 135 + Math.sin(an) * d * .7, k = Math.sin(Math.PI * p.ph(kk, .05 + i * .07, .5 + i * .07));
        if (k > .1 && star(x - sx, y - sy, (9 + i * 3) * k * TH / Math.max(1, TH / 1), 0, false)) val = Math.max(val, .85);
      }
      // sparks
      for (let i = 0; i < SPK.length; i++) {
        const s = SPK[i];
        if (Math.abs(x - s.x) < s.h && Math.abs(y - s.y) < s.h) val = Math.max(val, s.bright ? 1 : .72 * s.f);
      }
      if (val <= 0) return 0;
      // halftone dissolve as the burst fades
      const f = Math.max(fade, .0);
      if (f < 1) { const b = bay(Math.floor(x), Math.floor(y)); if (b > f) return 0; val *= .5 + .5 * f; }
      return val;
    }, AC, 1);
  },
});
