// Corte Cruzado / Cross Cut — full-screen impact frame (2D overlay, 480x270) for a final blow: a strobe of black/paper comic frames (two torn slashes crossing in an X, focus lines, star, inverted detonation) that breaks into an astral blue colour burst and dissolves.
PXFX.define({
  id: 'impact-cross',
  loop: .85,
  beats: [],
  view: { r: 21.43, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    paper: ['#0f0b16', '#221a2c', '#3a3148', '#6a6480', '#b9b3c4', '#f5efe0'],
    accent: ['#16256e', '#2a46b8', '#3f6ee6', '#6fa8ff', '#bfe0ff', '#ffffff'],   // astral blue burst
  },
  timeline: [
    { t: [0, .4], zh: '衝擊幀：全墨一格 → 紙白 X 形交叉斬（兩道鋸齒撕裂斬痕）→ 反轉 → 墨底紙白 X＋放射集中線＋星芒 → 反轉＋更大星芒＋半調網點 → 墨底加粗 X＋大星 → 反轉的 8 道光束爆裂（紙底墨色）→ 墨底紙白核心與 8 道光束', en: 'impact frames: one full ink frame, then a paper X made of two torn slashes, inverted, paper X with focus lines and a star on ink, inverted with a bigger star and halftone dots, thicker X with a big star on ink, an inverted 8-beam detonation on paper and a paper core with 8 beams on ink' },
    { t: [.4, .85], zh: '彩色：透明背景上星藍色 X 形斬痕亮起、白色核心、光環擴散、星芒與 26 粒火花，全部以半調點陣溶解', en: 'colour: on a transparent background the astral-blue X flares back with a white core, an expanding ring, twinkles and 26 sparks, all dissolving through halftone dots' },
  ],
  layers: [
    { zh: '墨/紙雙色：整張畫面二值化（墨 #0f0b16、紙 #f5efe0），每格反相', en: 'ink/paper two-tone: the whole screen is binary (ink #0f0b16, paper #f5efe0) and inverts every frame' },
    { zh: '交叉斬：兩道約 ±35° 的粗筆觸鋸齒斬痕在畫面中心交叉成 X，中段最粗兩端收尖，各帶兩道細伴隨線', en: 'cross slash: two torn brushed slashes at about ±35 degrees crossing at the centre in an X, thickest in the middle and pinched at the ends, each with two thin companion lines' },
    { zh: '星星、集中線與網點：四角凹星由 52 放大到 98 像素；90 條放射集中線；角落半調網點', en: 'stars, focus lines and halftone: concave four-point stars growing from 52 to 98 px, 90 radial focus lines and corner halftone dots' },
    { zh: '爆裂與彩色：核心＋沿 X 軸的 8 道光束；彩色階段用星藍色階，以 Bayer 網點溶解', en: 'detonation and colour: core plus 8 beams along the X axes; the colour phase uses the astral-blue ramp and dissolves through Bayer dots' },
  ],
  params: {
    slash: { zh: '斬痕寬度', en: 'slash width', min: .6, max: 1.6, step: .05, value: 1 },
    lines: { zh: '集中線密度', en: 'focus line density', min: .2, max: 1.4, step: .05, value: .5 },
    sparks: { zh: '火花數量', en: 'spark count', min: 0, max: 50, step: 1, value: 26 },
  },

  draw(p, t) {
    const PAPER = this.palette.paper, AC = this.palette.accent, TAU = p.TAU;
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 480, p.H / 270), TH = Math.max(1, .95 / K);
    const SW = p.param('slash'), LD = p.param('lines'), NS = Math.round(p.param('sparks') * p.density);
    const T_COL = .4, bay = PXFX.bayerAt;
    const U1x = .819, U1y = -.574, U2x = .819, U2y = .574;
    const FR = [[0, 0], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [4, 1], [4, 0]];   // [pose, inverted] per 20 fps frame
    const kf = Math.round(t * 20), fr = kf < FR.length ? FR[kf] : null, seed = kf * 13 + 7;
    const star = (dx, dy, s, rot) => {
      const cs = Math.cos(rot), sn = Math.sin(rot), lx = (dx * cs + dy * sn) / s, ly = (-dx * sn + dy * cs) / s;
      return Math.sqrt(Math.abs(lx)) + Math.sqrt(Math.abs(ly)) < 1;
    };
    const focus = (ang, rho, dens, sd) => {
      const N = 90, aa = ((ang / TAU) + 1) % 1 * N, lane = Math.floor(aa), f = aa - lane;
      if (p.r(lane, sd) <= 1 - dens) return false;
      const rin = (.1 + p.r(lane, sd + 1) * .3) * 270, wd = .14 + .8 * p.smooth(rin, rin + 190, rho) * (.4 + .6 * p.r(lane, sd + 2));
      return rho > rin && Math.abs(f - .5) < wd * .5;
    };
    const cross = (dx, dy, wMul) => {
      for (const [ux, uy] of [[U1x, U1y], [U2x, U2y]]) {
        const nx = -uy, ny = ux, a = dx * ux + dy * uy, q = dx * nx + dy * ny;
        const jag = (p.noise(a * .04 + 3.1, ux * 5) - .5) * 9 + (p.noise(a * .11 + 1.3, uy * 7) - .5) * 5;
        const taper = Math.pow(Math.max(0, 1 - Math.abs(a) / 296), .5), w = 15 * taper * SW * wMul;
        if (Math.abs(q - jag) < w || Math.abs(q - jag - 30) < 2.4 * taper || Math.abs(q - jag + 30) < 2.4 * taper) return true;
      }
      return false;
    };
    const ht = (x, y, g) => ((x % 11) / 11 - .5) ** 2 + ((y % 11) / 11 - .5) ** 2 < (.1 + .34 * g) ** 2;

    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      if (!fr) return 0;
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      const pose = fr[0], inv = fr[1];
      let paper = false;
      if (pose === 1) paper = cross(dx, dy, 1);
      else if (pose === 2) paper = cross(dx, dy, 1) || star(dx, dy, 52, .2) || focus(ang, rho, LD, seed) || (inv && ht(x, y, p.clamp((rho / 290 - .45) * 1.7, 0, 1)));
      else if (pose === 3) paper = cross(dx, dy, 1.35) || star(dx, dy, 98, -.1) || ht(x, y, p.clamp((rho / 290 - .45) * 1.7, 0, 1));
      else if (pose === 4) {
        // detonation along the X axes: 8 beams + core
        const n = p.noise(ang * 6 + seed, rho * .03) - .5, k = ang / (TAU / 8) - .125, f = Math.abs(k - Math.round(k));
        paper = rho < 40 + n * 9 || (f < .24 * Math.max(0, 1 - rho / 250) + n * .04 && rho < 250);
      }
      let ink = !paper; if (inv) ink = !ink;
      return ink ? .2 : 1;
    }, PAPER, 1);

    const ka = t + 1e-4 - T_COL; if (ka < 0) return;   // 1e-4: frame boundaries land a hair below the exact time
    const kk = p.ph(t + 1e-4, T_COL, this.loop), fade = 1 - p.easeInCubic(p.ph(kk, .5, 1));
    const SPK = [];
    for (let i = 0; i < NS; i++) {
      const life = .2 + p.r(i, 31) * .24, age = ka - p.r(i, 33) * .03;
      if (age <= 0 || age >= life) continue;
      const an = p.r(i, 32) * TAU, d = p.drag(190 + p.r(i, 35) * 330, 3.4, age);
      SPK.push({ x: 240 + Math.cos(an) * d, y: 135 + Math.sin(an) * d * .85 + 80 * age * age, h: (i % 3 === 0 ? 2.6 : 1.6) * TH, f: 1 - age / life, bright: i % 3 === 0 });
    }
    const rRing = 44 + p.easeOutExpo(p.ph(kk, 0, .78)) * 300, wRing = 10 * (1 - p.ph(kk, 0, .8)) + 3;
    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy) || .01, ang = Math.atan2(dy, dx);
      let val = 0;
      // the X flares back with a white-hot core
      if (kk < .62) {
        const wMul = 1 - kk * .85;
        for (const [ux, uy] of [[U1x, U1y], [U2x, U2y]]) {
          const nx = -uy, ny = ux, a = dx * ux + dy * uy, q = dx * nx + dy * ny;
          const jag = (p.noise(a * .04 + 3.1, ux * 5) - .5) * 9, taper = Math.pow(Math.max(0, 1 - Math.abs(a) / 296), .55), w = 20 * taper * SW * wMul;
          const d = Math.abs(q - jag);
          if (d < w) val = Math.max(val, d < w * .42 ? 1 : .68);
        }
      }
      // 8-ray accent star around the crossing for the first frames
      if (kk < .34) {
        const kr = ang / (TAU / 8) - .125, f8 = Math.abs(kr - Math.round(kr)), RR = 74 + 190 * p.easeOutExpo(p.ph(kk, 0, .34));
        if (f8 < .2 * (1 - rho / RR) && rho < RR && rho > 12) val = Math.max(val, .82 * (1 - p.ph(kk, 0, .34)) + .2);
      }
      if (Math.abs(rho - rRing) < wRing && kk < .8) val = Math.max(val, .64 * (1 - kk * .5));
      for (let i = 0; i < 4; i++) {
        const an = i * 1.7 + .6, d = 96 + i * 22, sx = 240 + Math.cos(an) * d, sy = 135 + Math.sin(an) * d * .7, k = Math.sin(Math.PI * p.ph(kk, .06 + i * .07, .52 + i * .07));
        if (k > .1 && star(x - sx, y - sy, (9 + i * 3) * k, 0)) val = Math.max(val, .88);
      }
      for (let i = 0; i < SPK.length; i++) {
        const s = SPK[i];
        if (Math.abs(x - s.x) < s.h && Math.abs(y - s.y) < s.h) val = Math.max(val, s.bright ? 1 : .72 * s.f);
      }
      if (val <= 0) return 0;
      if (fade < 1) { if (bay(Math.floor(x), Math.floor(y)) > fade) return 0; val *= .5 + .5 * fade; }
      return val;
    }, AC, 1);
  },
});
