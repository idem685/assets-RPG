// Veredicto / Verdict — full-screen impact frame (2D overlay, 480x270) for a final blow: a giant sword silhouette drops from the top through black/paper comic frames (descent streaks, impact star, inverted detonation) and lands in a golden colour burst: light pillar, ground ring, sparks.
PXFX.define({
  id: 'impact-verdict',
  loop: .85,
  beats: [],
  view: { r: 21.43, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    paper: ['#0f0b16', '#221a2c', '#3a3148', '#6a6480', '#b9b3c4', '#f5efe0'],
    accent: ['#5a3a06', '#a06c10', '#e09a1c', '#ffcd5e', '#ffe9a8', '#fffbe8'],   // golden burst
  },
  timeline: [
    { t: [0, .3], zh: '衝擊幀：墨底紙白巨劍（尖端朝下）從畫面上方落下，帶垂直下墜速度線與放射集中線 → 反轉（紙底墨劍）→ 墨底巨劍砸到底部，撞擊點爆出凹角星芒與集中線 → 反轉並放大星芒 → 墨底紙白巨劍＋核心與 14 道光束 → 反轉的爆裂', en: 'impact frames: a paper giant sword (point down) drops from the top on ink with vertical descent streaks and focus lines, inverts to an ink sword on paper, then slams into the lower area on ink with a concave impact star and focus lines, inverts with a bigger star, shows a paper sword with core and 14 beams on ink and finally the inverted detonation' },
    { t: [.3, .85], zh: '彩色：透明背景上金色光柱從撞擊點衝起、地面光環擴散、劍身金色殘影、26 粒火花向上噴出再落下、星芒閃爍，全部以半調點陣溶解', en: 'colour: on a transparent background a golden light pillar shoots up from the impact, a ground ring expands, the sword lingers as a golden afterimage, 26 sparks shoot up and fall back, twinkles blink and everything dissolves through halftone dots' },
  ],
  layers: [
    { zh: '巨劍剪影：劍長 132、護手寬 92、握柄 38、球形柄頭半徑 10（總高約 202 像素），二值剪影', en: 'giant sword silhouette: blade 132 long, crossguard 92 wide, grip 38, round pommel radius 10 (about 202 px tall), binary silhouette' },
    { zh: '下墜：第 0 格劍尖在 y=44、第 1 格 124、第 2 格砸到 y=196（撞擊點），兩側垂直速度線', en: 'descent: sword tip at y=44 on frame 0, 124 on frame 1 and slamming to y=196 (impact point) on frame 2, with vertical speed streaks on both sides' },
    { zh: '撞擊星與集中線：撞擊點 4 角凹星（半徑 86→108）＋自撞擊點放射的 90 條集中線＋角落半調網點', en: 'impact star and focus lines: a concave 4-point star at the impact (86 to 108 px) with 90 focus lines radiating from it and corner halftone dots' },
    { zh: '彩色：光柱（寬 30、上升 240 像素）、橢圓地面光環、劍身殘影（邊緣較亮）、向上噴出的火花（受重力回落）', en: 'colour: a light pillar (30 wide, rising 240 px), an elliptical ground ring, the sword afterimage (brighter rim) and sparks shot upward that fall back under gravity' },
  ],
  params: {
    slash: { zh: '光柱寬度', en: 'pillar width', min: .6, max: 1.6, step: .05, value: 1 },
    lines: { zh: '集中線密度', en: 'focus line density', min: .2, max: 1.4, step: .05, value: .55 },
    sparks: { zh: '火花數量', en: 'spark count', min: 0, max: 50, step: 1, value: 26 },
  },

  draw(p, t) {
    const PAPER = this.palette.paper, AC = this.palette.accent, TAU = p.TAU;
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 480, p.H / 270), TH = Math.max(1, .95 / K);
    const PW = p.param('slash'), LD = p.param('lines'), NS = Math.round(p.param('sparks') * p.density);
    const T_COL = .3, bay = PXFX.bayerAt;
    const LB = 132, GT = 12, HG = 38, PM = 10, IX = 240, IY = 196;   // blade, guard thickness, grip, pommel radius, impact point
    // sword silhouette: true inside (tip at cx, ty; blade points down)
    const swordAt = (x, y, cx, ty) => {
      const dx = Math.abs(x - cx), Y = ty - y;
      if (Y < 0) return false;
      if (Y <= LB) { if (dx < 16 * Math.min(1, Y / 40)) return true; }
      if (Y > LB && Y <= LB + GT && dx < 46 - Math.abs(Y - (LB + GT / 2)) * .9) return true;
      if (Y > LB + GT && Y <= LB + GT + HG) { if (dx < 9 && !(Math.floor((Y - LB - GT) / 9) % 2 === 1 && dx > 6.5)) return true; }
      const py = Y - (LB + GT + HG + PM + 2); return py * py + dx * dx < PM * PM;
    };
    const star = (dx, dy, s, rot) => {
      const cs = Math.cos(rot), sn = Math.sin(rot), lx = (dx * cs + dy * sn) / s, ly = (-dx * sn + dy * cs) / s;
      return Math.sqrt(Math.abs(lx)) + Math.sqrt(Math.abs(ly)) < 1;
    };
    const focusAt = (ang, rho, dens, sd) => {
      const N = 90, aa = ((ang / TAU) + 1) % 1 * N, lane = Math.floor(aa), f = aa - lane;
      if (p.r(lane, sd) <= 1 - dens) return false;
      const rin = (.08 + p.r(lane, sd + 1) * .3) * 270, wd = .14 + .8 * p.smooth(rin, rin + 190, rho) * (.4 + .6 * p.r(lane, sd + 2));
      return rho > rin && Math.abs(f - .5) < wd * .5;
    };
    // per-frame sword state: [pose, inverted, tipX, tipY]
    const FR = [[0, 0, 236, 44], [1, 1, 243, 124], [2, 0, IX, IY], [3, 1, IX, IY], [4, 0, IX, IY], [5, 1, IX, IY]];
    const kf = Math.round(t * 20), fr = kf < FR.length ? FR[kf] : null, seed = kf * 13 + 7;

    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      if (!fr) return 0;
      const x = 240 + u * 240, y = 135 - v * 135, pose = fr[0], inv = fr[1];
      const ix = fr[2], iy = fr[3], dx = x - ix, dy = y - iy, rhoI = Math.hypot(dx, dy), angI = Math.atan2(dy, dx);
      const sw = swordAt(x, y, ix, iy), dxc = x - 240, dyc = y - 135, rho = Math.hypot(dxc, dyc), ang = Math.atan2(dyc, dxc);
      let paper = sw;
      if (pose <= 1) {
        // descent streaks + focus lines from the falling tip
        const stripe = ((x * .37 + 3.7) % 23) < 2.2 && ((y * .11 + x * .07) % 3.4) < 1.6 && Math.abs(dx) > 26 && Math.abs(dx) < 210;
        paper = sw || stripe || focusAt(angI, rhoI, LD * .8, seed);
      } else if (pose <= 3) {
        paper = sw || star(dx, dy, pose === 2 ? 88 : 110, 0) || focusAt(angI, rhoI, LD, seed)
          || ((x % 12) / 12 - .5) ** 2 + ((y % 12) / 12 - .5) ** 2 < (.1 + .32 * p.clamp((140 - y) / 140, 0, 1) * p.clamp((rho / 260), 0, 1)) ** 2;
      } else {
        const n = p.noise(angI * 6 + seed, rhoI * .03) - .5, k = angI / (TAU / 14) - .25, f = Math.abs(k - Math.round(k));
        paper = sw || rhoI < 38 + n * 9 || (f < .24 * Math.max(0, 1 - rhoI / 250) + n * .04 && rhoI < 250);
      }
      let ink = !paper; if (inv) ink = !ink;
      return ink ? .2 : 1;
    }, PAPER, 1);

    const ka = t + 1e-4 - T_COL; if (ka < 0) return;   // 1e-4: frame boundaries land a hair below the exact time
    const kk = p.ph(t + 1e-4, T_COL, this.loop), fade = 1 - p.easeInCubic(p.ph(kk, .55, 1));
    const SPK = [];
    for (let i = 0; i < NS; i++) {
      const life = .24 + p.r(i, 31) * .24, age = ka - p.r(i, 33) * .03;
      if (age <= 0 || age >= life) continue;
      const an = -Math.PI / 2 + (p.r(i, 32) - .5) * 2.5, v = 240 + p.r(i, 35) * 380, d = p.drag(v, 3.2, age);
      SPK.push({ x: IX + Math.cos(an) * d, y: IY + Math.sin(an) * d + 300 * age * age, h: (i % 3 === 0 ? 2.6 : 1.6) * TH, f: 1 - age / life, bright: i % 3 === 0 });
    }
    const pUp = p.easeOutExpo(p.ph(kk, 0, .38)), pH = 250 * pUp, pW = 30 * PW * (1 - p.ph(kk, .3, .8));
    const rRing = 50 + p.easeOutExpo(p.ph(kk, 0, .8)) * 290, wRing = 10 * (1 - p.ph(kk, 0, .82)) + 3;
    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - IX, dy = y - IY, rhoI = Math.hypot(dx, dy) || .01;
      let val = 0;
      // golden light pillar rising from the impact
      if (kk < .55 && y < IY + 4) {
        const hUp = IY - y, w = pW * (hUp < pH ? 1 : Math.max(0, 1 - (hUp - pH) / 40));
        if (hUp < pH + 40) {
          const d = Math.abs(x - IX);
          if (d < w) val = Math.max(val, d < w * .35 ? 1 : .62);
        }
      }
      // ground ring (squashed ellipse)
      if (kk < .82) {
        const q = Math.abs(Math.hypot(dx, dy / .42) - rRing);
        if (q < wRing) val = Math.max(val, .64 * (1 - kk * .5));
      }
      // sword afterimage (bright rim) for the first third
      if (kk < .36) {
        const e = !swordAt(x - 2, y, IX, IY) || !swordAt(x + 2, y, IX, IY) || !swordAt(x, y - 2, IX, IY) || !swordAt(x, y + 2, IX, IY);
        if (swordAt(x, y, IX, IY)) val = Math.max(val, e ? 1 : .55);
      }
      // sharp 4-point glint on the impact
      if (kk < .3) {
        const s = 46 * (1 - p.ph(kk, 0, .3)), qx = Math.abs(dx) / s, qy = Math.abs(dy) / s;
        if (Math.sqrt(qx) + Math.sqrt(qy) < 1) val = Math.max(val, 1);
      }
      for (let i = 0; i < 4; i++) {
        const an = i * 1.7 + .9, d = 92 + i * 22, sx = IX + Math.cos(an) * d, sy = IY - 70 - i * 16 + Math.sin(an) * d * .4, k = Math.sin(Math.PI * p.ph(kk, .06 + i * .07, .52 + i * .07));
        if (k > .1) {
          const qx = Math.abs(x - sx) / (9 + i * 3), qy = Math.abs(y - sy) / (9 + i * 3);
          if (Math.sqrt(qx) + Math.sqrt(qy) < Math.sqrt(k)) val = Math.max(val, .88);
        }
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
