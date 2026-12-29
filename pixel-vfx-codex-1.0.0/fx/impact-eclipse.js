// Eclipse — full-screen impact frame (2D overlay, 480x270) for a final blow: a black sun with a ragged corona grows through black/paper comic frames (halftone, focus lines, inverted detonation) and bursts into a violet corona, embers and twinkles, dissolving through halftone dots.
PXFX.define({
  id: 'impact-eclipse',
  loop: .85,
  beats: [],
  view: { r: 21.43, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    paper: ['#0f0b16', '#221a2c', '#3a3148', '#6a6480', '#b9b3c4', '#f5efe0'],
    accent: ['#2e1460', '#5526a8', '#7d3fe0', '#a866ff', '#d6b2ff', '#ffffff'],   // violet burst
  },
  timeline: [
    { t: [0, .3], zh: '衝擊幀：紙底墨色黑日（半徑 44）＋放射集中線＋角落網點 → 反轉：墨底紙白日冕（半徑 58、24 根鋸齒日珥）→ 紙底墨日擴大（82）＋網點 → 反轉並放大（104）→ 墨底紙白日冕（116）＋12 道向外光束 → 反轉的爆裂（124）', en: 'impact frames: an ink black sun (radius 44) on paper with focus lines and corner halftone, inverted to a paper sun with a corona (radius 58, 24 ragged rays) on ink, back to an ink sun growing to 82 with halftone, inverted again at 104, a paper sun at 116 with 12 outward beams and the inverted detonation at 124' },
    { t: [.3, .85], zh: '彩色：透明背景上紫羅蘭色日冕光環向外擴散並長出鋸齒光芒、中心白熱閃光、20 粒餘燼慢慢飄散、4 顆星芒，全部以半調點陣溶解', en: 'colour: on a transparent background a violet corona ring expands with ragged rays, a white-hot centre flash, 20 embers drift slowly outward and 4 twinkles blink, all dissolving through halftone dots' },
  ],
  layers: [
    { zh: '黑日與日冕：圓盤半徑每格 44→58→82→104→116→124；日冕由 |cos(6θ)|⁴（12 根長日珥）＋ |sin(6θ)|⁶（12 根短日珥）構成', en: 'black sun and corona: disc radius goes 44, 58, 82, 104, 116, 124 per frame; the corona is |cos(6θ)|^4 (12 long rays) plus |sin(6θ)|^6 (12 short rays)' },
    { zh: '集中線與網點：前兩格 90 條放射集中線，角落半調網點隨日冕擴大', en: 'focus lines and halftone: 90 radial focus lines on the first frames; corner halftone dots grow with the sun' },
    { zh: '爆裂與彩色：12 道向外光束；彩色階段用紫色階，日冕光環（半徑 120→320）長出 16 根鋸齒光芒，餘燼受阻力往外飄', en: 'detonation and colour: 12 outward beams; the colour phase uses the violet ramp, the corona ring (radius 120 to 320) grows 16 ragged rays and embers drift outward with drag' },
  ],
  params: {
    corona: { zh: '日珥長度', en: 'corona length', min: .5, max: 1.6, step: .05, value: 1 },
    lines: { zh: '集中線密度', en: 'focus line density', min: .2, max: 1.4, step: .05, value: .5 },
    embers: { zh: '餘燼數量', en: 'ember count', min: 0, max: 44, step: 1, value: 20 },
  },

  draw(p, t) {
    const PAPER = this.palette.paper, AC = this.palette.accent, TAU = p.TAU;
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 480, p.H / 270), TH = Math.max(1, .95 / K);
    const CO = p.param('corona'), LD = p.param('lines'), NE = Math.round(p.param('embers') * p.density);
    const T_COL = .3, bay = PXFX.bayerAt;
    const FR = [[0, 0], [1, 1], [2, 0], [3, 1], [4, 0], [5, 1]];
    const kf = Math.round(t * 20), fr = kf < FR.length ? FR[kf] : null, seed = kf * 13 + 7;
    const focus = (ang, rho, dens, sd) => {
      const N = 90, aa = ((ang / TAU) + 1) % 1 * N, lane = Math.floor(aa), f = aa - lane;
      if (p.r(lane, sd) <= 1 - dens) return false;
      const rin = (.1 + p.r(lane, sd + 1) * .3) * 270, wd = .14 + .8 * p.smooth(rin, rin + 190, rho) * (.4 + .6 * p.r(lane, sd + 2));
      return rho > rin && Math.abs(f - .5) < wd * .5;
    };

    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      if (!fr) return 0;
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      const pose = fr[0], inv = fr[1];
      const R0 = [44, 58, 82, 104, 116, 124][pose];
      const sp = Math.pow(Math.abs(Math.cos(ang * 6 + .3)), 4), sp2 = Math.pow(Math.abs(Math.sin(ang * 6 + .3)), 6);
      const corona = (26 * sp + 12 * sp2) * CO * (pose >= 1 ? 1 : 0);
      let paper;
      if (pose === 0) paper = rho < R0 || focus(ang, rho, LD, seed) || (((x % 11) / 11 - .5) ** 2 + ((y % 11) / 11 - .5) ** 2 < (.1 + .3 * p.clamp((rho / 280 - .55) * 1.6, 0, 1)) ** 2);
      else if (pose <= 3) paper = rho < R0 + corona || (pose <= 1 && focus(ang, rho, LD, seed)) || ((x % 11) / 11 - .5) ** 2 + ((y % 11) / 11 - .5) ** 2 < (.1 + .34 * p.clamp((rho / 250 - .5 + pose * .18) * 1.7, 0, 1)) ** 2;
      else {
        const n = p.noise(ang * 6 + seed, rho * .03) - .5, k = ang / (TAU / 12) - .1, f = Math.abs(k - Math.round(k));
        paper = rho < R0 + corona + n * 8 || (f < .22 * Math.max(0, 1 - rho / 250) + n * .04 && rho < 250);
      }
      let ink = !paper; if (inv) ink = !ink;
      return ink ? .2 : 1;
    }, PAPER, 1);

    const ka = t + 1e-4 - T_COL; if (ka < 0) return;   // 1e-4: frame boundaries land a hair below the exact time
    const kk = p.ph(t + 1e-4, T_COL, this.loop), fade = 1 - p.easeInCubic(p.ph(kk, .55, 1));
    const EMB = [];
    for (let i = 0; i < NE; i++) {
      const life = .3 + p.r(i, 31) * .2, age = ka - p.r(i, 33) * .05;
      if (age <= 0 || age >= life) continue;
      const an = p.r(i, 32) * TAU, d = 150 + p.drag(120 + p.r(i, 35) * 180, 2.6, age);
      EMB.push({ x: 240 + Math.cos(an) * d, y: 135 + Math.sin(an) * d * .9 - 14 * age, h: (i % 3 === 0 ? 2.4 : 1.5) * TH, f: 1 - age / life, bright: i % 3 === 0 });
    }
    const kG = p.ph(kk, 0, .9), rRing = 104 + p.easeOutCubic(kG) * 170, wRing = 18 * (1 - kG * .5), spike = 54 * CO * (1 - kG * .5);
    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy) || .01, ang = Math.atan2(dy, dx);
      let val = 0;
      // corona ring with ragged rays
      if (kG < 1) {
        const sp = Math.pow(Math.abs(Math.cos(ang * 8 + .3)), 5);
        if (rho > rRing - wRing * .5 && rho < rRing + wRing * .5 + spike * sp) val = Math.max(val, rho < rRing + wRing * .5 ? .62 * (1 - kG * .4) : .82 * (1 - kG * .3));
      }
      // white-hot centre flash that collapses quickly
      if (kk < .3) { const r = 40 * (1 - p.ph(kk, 0, .3)); if (rho < r) val = Math.max(val, 1); }
      for (let i = 0; i < 4; i++) {
        const an = i * 1.7 + .4, d = 110 + i * 24, sx = 240 + Math.cos(an) * d, sy = 135 + Math.sin(an) * d * .7, k = Math.sin(Math.PI * p.ph(kk, .06 + i * .07, .52 + i * .07));
        if (k > .1) {
          const qx = Math.abs(x - sx) / (9 + i * 3), qy = Math.abs(y - sy) / (9 + i * 3);
          if (Math.sqrt(qx) + Math.sqrt(qy) < Math.sqrt(k)) val = Math.max(val, .88);
        }
      }
      for (let i = 0; i < EMB.length; i++) {
        const s = EMB[i];
        if (Math.abs(x - s.x) < s.h && Math.abs(y - s.y) < s.h) val = Math.max(val, s.bright ? .95 : .7 * s.f);
      }
      if (val <= 0) return 0;
      if (fade < 1) { if (bay(Math.floor(x), Math.floor(y)) > fade) return 0; val *= .5 + .5 * fade; }
      return val;
    }, AC, 1);
  },
});
