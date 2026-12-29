// Estallido Final / Final Burst — full-screen impact frame (2D overlay, 480x270) for a final blow: converging focus lines, a strobe of black/paper comic frames (explosion star growing, inverted detonation) that breaks into a red-orange colour burst and dissolves.
PXFX.define({
  id: 'impact-burst',
  loop: .7,
  beats: [],
  view: { r: 21.43, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    paper: ['#0f0b16', '#221a2c', '#3a3148', '#6a6480', '#b9b3c4', '#f5efe0'],
    accent: ['#5a1608', '#a02a10', '#e04a20', '#ff7a3c', '#ffc49a', '#fff6ee'],   // red-orange burst
  },
  timeline: [
    { t: [0, .3], zh: '衝擊幀：白底墨色放射集中線向中心收束＋中心墨點 → 反轉（墨底紙白集中線）→ 墨底紙白爆炸星（16 尖、半徑 110）＋集中線 → 反轉並放大 → 墨底白色核心與 14 道光束 → 反轉的爆裂（紙底墨色核心與光束）', en: 'impact frames: ink focus lines converge on the centre dot on paper, invert to paper lines on ink, then an explosion star (16 spikes, radius up to 132) with focus lines on black, an inverted bigger star, a white core with 14 beams on ink and finally the inverted detonation (ink core and beams on paper)' },
    { t: [.3, .7], zh: '彩色：透明背景上紅橙色 16 尖星爆開、白色核心、光環擴散、26 粒火花與 4 顆星芒，全部以半調點陣溶解', en: 'colour: on a transparent background a red-orange 16-spike star bursts open with a white core, an expanding ring, 26 sparks and 4 twinkles, all dissolving through halftone dots' },
  ],
  layers: [
    { zh: '墨/紙雙色：整張畫面二值化（墨 #0f0b16、紙 #f5efe0），每格反相；爆炸星以 |cos(8θ)| 調變半徑（16 尖）', en: 'ink/paper two-tone: the whole screen is binary (ink #0f0b16, paper #f5efe0) and inverts every frame; the explosion star modulates its radius with |cos(8θ)| (16 spikes)' },
    { zh: '集中線：90 條放射線每格重抽，由外向中心收束', en: 'focus lines: 90 radial lanes re-rolled every frame, converging toward the centre' },
    { zh: '爆裂與彩色：核心＋14 道光束；彩色階段用紅橙色階，白色核心先縮小，再以 Bayer 網點溶解', en: 'detonation and colour: core plus 14 beams; the colour phase uses the red-orange ramp, the white core shrinks first and everything dissolves through Bayer dots' },
  ],
  params: {
    spikes: { zh: '星芒尖數', en: 'star spikes', min: 8, max: 24, step: 1, value: 16 },
    beams: { zh: '光束數量', en: 'beams', min: 6, max: 20, step: 1, value: 14 },
    sparks: { zh: '火花數量', en: 'spark count', min: 0, max: 50, step: 1, value: 26 },
  },

  draw(p, t) {
    const PAPER = this.palette.paper, AC = this.palette.accent, TAU = p.TAU;
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 480, p.H / 270), TH = Math.max(1, .95 / K);
    const NSP = Math.round(p.param('spikes')), NB = Math.round(p.param('beams')), NS = Math.round(p.param('sparks') * p.density);
    const T_COL = .3, bay = PXFX.bayerAt;
    const FR = [[0, 0], [1, 1], [2, 0], [3, 1], [4, 0], [5, 1]];
    const kf = Math.round(t * 20), fr = kf < FR.length ? FR[kf] : null, seed = kf * 13 + 7;
    const focus = (ang, rho, dens, sd) => {
      const N = 90, aa = ((ang / TAU) + 1) % 1 * N, lane = Math.floor(aa), f = aa - lane;
      if (p.r(lane, sd) <= 1 - dens) return false;
      const rin = (.08 + p.r(lane, sd + 1) * .32) * 270, wd = .16 + .9 * p.smooth(rin, rin + 200, rho) * (.4 + .6 * p.r(lane, sd + 2));
      return rho > rin && Math.abs(f - .5) < wd * .5;
    };

    p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      if (!fr) return 0;
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      const pose = fr[0], inv = fr[1];
      let paper = false;
      if (pose <= 1) paper = focus(ang, rho, .68, seed) || rho < 5 + pose * 3;
      else if (pose <= 3) {
        const sp = Math.pow(Math.abs(Math.cos(ang * NSP / 4 + .2)), 2.6), base = Math.round(pose) === 2 ? 38 : 46, grow = pose === 2 ? 66 : 86;
        paper = rho < base + grow * sp || focus(ang, rho, .4, seed);
      } else {
        const n = p.noise(ang * 6 + seed, rho * .03) - .5, k = ang / (TAU / NB) - .25, f = Math.abs(k - Math.round(k));
        paper = rho < 40 + n * 9 || (f < .26 * Math.max(0, 1 - rho / 262) + n * .04 && rho < 262);
      }
      let ink = !paper; if (inv) ink = !ink;
      return ink ? .2 : 1;
    }, PAPER, 1);

    const ka = t + 1e-4 - T_COL; if (ka < 0) return;   // 1e-4: frame boundaries land a hair below the exact time
    const kk = p.ph(t + 1e-4, T_COL, this.loop), fade = 1 - p.easeInCubic(p.ph(kk, .42, 1));
    const SPK = [];
    for (let i = 0; i < NS; i++) {
      const life = .18 + p.r(i, 31) * .2, age = ka - p.r(i, 33) * .03;
      if (age <= 0 || age >= life) continue;
      const an = p.r(i, 32) * TAU, d = p.drag(190 + p.r(i, 35) * 330, 3.6, age);
      SPK.push({ x: 240 + Math.cos(an) * d, y: 135 + Math.sin(an) * d * .85 + 70 * age * age, h: (i % 3 === 0 ? 2.6 : 1.6) * TH, f: 1 - age / life, bright: i % 3 === 0 });
    }
    const rRing = 48 + p.easeOutExpo(p.ph(kk, 0, .8)) * 290, wRing = 10 * (1 - p.ph(kk, 0, .82)) + 3;
        p.card(0, 0, 0, 480 * K / ps, 270 * K / ps, (u, v) => {
      const x = 240 + u * 240, y = 135 - v * 135, dx = x - 240, dy = y - 135, rho = Math.hypot(dx, dy) || .01, ang = Math.atan2(dy, dx);
      let val = 0;
      // 16-spike accent star for the first half of the colour phase
      if (kk < .5) {
        const sp = Math.pow(Math.abs(Math.cos(ang * NSP / 4 + .2)), 2.4), R = 62 + 112 * p.easeOutExpo(p.ph(kk, 0, .42));
        if (rho < R * (.3 + .7 * sp)) val = Math.max(val, rho < 30 * (1 - kk * 1.5) ? 1 : .62 * (1 - kk * .8) + .12);
      }
      if (Math.abs(rho - rRing) < wRing && kk < .82) val = Math.max(val, .64 * (1 - kk * .5));
      for (let i = 0; i < 4; i++) {
        const an = i * 1.7 + .6, d = 96 + i * 22, sx = 240 + Math.cos(an) * d, sy = 135 + Math.sin(an) * d * .7, k = Math.sin(Math.PI * p.ph(kk, .06 + i * .07, .52 + i * .07));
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
