// Tajo Rift / Rift Slash — original swordsman basic: one single rift-shattering cut (the same cut language as Rift-Shattering Slashes) with a few glass shards that pop on the cut and scatter
PXFX.define({
  id: 'rift-slash',
  loop: 1,
  beats: [{ t: .1, kind: 'hit', power: .9 }],
  tune: { hitstop: .07, flash: .55, snap: 1.9 },
  view: { r: 2.5, h: 2.35, z: .92 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    cut: ['#3f4fb0', '#5a74e0', '#729dff', '#a8c6ff', '#dceaff', '#ffffff'],
    glass: ['#262c55', '#3a4580', '#5563a8', '#7e8ccc', '#b4c2f0'],
  },
  timeline: [
    { t: [0, .1], zh: '預兆：斬痕位置閃過一條極細的導引線，越閃越快', en: 'omen: a hair-thin guide line flickers where the cut will be, flickering faster' },
    { t: [.1, .2], zh: '斬擊：一道斬痕在 1–2 幀內由一端劃到另一端（ease-out-expo），首 0.08 秒最粗最白，之後收成細針', en: 'slash: one cut is drawn end to end within 1–2 frames (ease-out-expo), thickest and whitest for the first 0.08 s, then thinning to a needle' },
    { t: [.1, .44], zh: '碎空：3 塊三角形空間玻璃沿斬痕彈開（略為超出再回彈），邊緣亮線，微微浮動；0.34 秒起向外彈出、旋轉、受重力落下並縮小消失', en: 'shatter: 3 triangular glass shards pop open along the cut (slight overshoot) with lit edges and float a moment; from 0.34 s they pop outwards, spin, fall under gravity and shrink away' },
    { t: [.14, .5], zh: '收尾：斬痕變細並在 0.3 秒內淡出，中點甩出火花，地面亮一下', en: 'close: the cut thins and fades within 0.3 s, sparks fly off its middle and the ground lights up briefly' },
    { t: [.5, 1], zh: '空（只等下一次普通攻擊）', en: 'empty (waiting for the next basic attack)' },
  ],
  layers: [
    { zh: '斬痕：白色 1 像素芯線＋藍色光暈，針形（中間粗兩端尖），預設長 3.3、與水平約 31 度斜劃', en: 'cut: 1 px white core with a blue halo, needle profile (thick middle, sharp ends), 3.3 long by default, slashing at about 31 degrees' },
    { zh: '劃出閃光：斬痕前端在劃出時帶一個四角星，中點甩出 4 粒帶阻力的光屑', en: 'draw flash: a four-point sparkle rides the leading end while the cut is drawn, and 4 sparks fly off its middle, slowed by drag' },
    { zh: '空間玻璃：3 塊深藍玻璃三角形沿斬痕排列，亮邊，彈開後浮著微動，0.34 秒起向外彈出、旋轉漸慢、受重力落下', en: 'space glass: 3 dark-blue glass triangles along the cut with lit edges, popping open and floating with a slight wobble, then flung outwards from 0.34 s, spin slowing down and falling under gravity' },
    { zh: '地面光：斬痕出現瞬間照亮地面，0.25 秒內暗下', en: 'ground light: each cut lights the ground as it appears, fading within 0.25 s' },
  ],
  params: {
    length: { zh: '斬痕長度', en: 'cut length', min: .7, max: 1.4, step: .05, value: 1 },
    shards: { zh: '玻璃碎片數量', en: 'glass shards', min: 0, max: 8, step: 1, value: 3 },
    shatter: { zh: '碎片飛散距離', en: 'shatter distance', min: 0, max: 2, step: .1, value: 1 },
  },

  draw(p, t) {
    const CU = this.palette.cut, GL = this.palette.glass;
    const L = 3.3 * p.param('length'), w0 = .09, C0 = [.04, -.04, .92];
    // one diagonal cut: screen right and up in the 2.5D camera (about 31 degrees)
    const dl = Math.hypot(.62, -.5, .6), d = [.62 / dl, -.5 / dl, .6 / dl];
    // sideways axis (in the plane of the cut and the vertical), for the glass shards
    const sl = Math.hypot(d[1], d[0]) || 1, nx = d[1] / sl, ny = -d[0] / sl;
    const e = [-d[2] * ny, d[2] * nx, d[0] * ny - d[1] * nx];
    const TA = .1;

    // omen: hair-thin guide line flickering faster as the cut approaches
    const g = p.env(t, .0, .02, .08, .1);
    if (g > 0) {
      p.line([C0[0] - d[0] * L * .5, C0[1] - d[1] * L * .5, C0[2] - d[2] * L * .5], [C0[0] + d[0] * L * .5, C0[1] + d[1] * L * .5, C0[2] + d[2] * L * .5], .015, CU, .5 * g * ((Math.floor(t * 30) & 1) ? 1 : .45));
    }

    const age = t - TA;
    // ---- glass shards: pop open on the cut, hold, then shatter ----
    const nSh = Math.round(p.param('shards')), shK = p.param('shatter');
    for (let i = 0; i < nSh; i++) {
      const q = ((i + .5) / nSh - .5) * 1.15, at = TA + i * .02;
      if (t < at) continue;
      const open = p.easeOutBack(p.ph(t, at, at + .08), 2.4);
      const len0 = (.3 + p.r(i, 11) * .2) * (L / 3), hgt0 = (.2 + p.r(i, 12) * .12) * (L / 3), skew = p.lerp(-.7, 1.1, p.r(i, 13));
      if (open < .03) continue;
      let c = [C0[0] + d[0] * q * L + e[0] * (p.r(i, 14) - .5) * .16, C0[1] + d[1] * q * L + e[1] * (p.r(i, 14) - .5) * .16, C0[2] + d[2] * q * L + e[2] * (p.r(i, 14) - .5) * .16 + .03 * Math.sin(t * 11 + i)];
      let ang = .12 * Math.sin(t * 9 + i * 2), sc = open, al = 1;
      const T0 = .34 + i * .03, T = t - T0;
      if (T > 0) {
        const life = .42 + p.r(i, 15) * .14;
        if (T >= life) continue;
        const da = p.r(i, 16) * p.TAU, out = p.drag(1.5 + p.r(i, 17) * 1.2, 3.4, T) * (.5 + .5 * shK);
        c = [c[0] + Math.cos(da) * out, c[1] + Math.sin(da) * out, c[2] + p.drag(1.5, 4, T) - 2.1 * T * T - .03 * Math.sin(t * 11 + i)];
        if (c[2] < .05) continue;
        ang += p.drag(9 + p.r(i, 18) * 9, 1.5, T) + i;
        sc *= 1 - p.easeInCubic(p.ph(T, life - .22, life));
        al = Math.min(1, (life - T) / .16);
      }
      const cs = Math.cos(ang), sn = Math.sin(ang), ln = len0 * sc, hg = hgt0 * sc;
      const V = (u, w) => { const u2 = (u * cs - w * sn) * ln, w2 = (u * sn + w * cs) * hg; return [c[0] + d[0] * u2 + e[0] * w2, c[1] + d[1] * u2 + e[1] * w2, c[2] + d[2] * u2 + e[2] * w2]; };
      const A = V(-1, 0), B = V(1, 0), C = V(skew, 1);
      const lit = Math.min(1, open * 1.4) * al;
      p.tri(A, B, C, GL, { alpha: al, lit: .22 });
      p.line(A, B, .022, CU, .78 * lit);
      p.line(B, C, .022, CU, .62 * lit);
    }

    // ---- the cut ----
    if (age < 0) return;
    const fade = 1 - p.easeInCubic(p.ph(age, .15, .46));
    if (fade <= 0) return;
    const sweep = p.easeOutExpo(age / .06), x1 = sweep * 2 - 1;
    const kick = Math.pow(1 - p.ph(age, 0, .1), 2);
    const small = 1 - .6 * p.easeOutCubic(p.ph(age, .14, .44));
    const wMul = (1 + 1.5 * kick) * small, iMul = fade * (1 + .55 * kick + .6 * Math.pow(1 - p.ph(age, 0, .16), 2));
    const q = s => -1 + (x1 + 1) * s / 8;
    const P = u => [C0[0] + d[0] * u * L * .5, C0[1] + d[1] * u * L * .5, C0[2] + d[2] * u * L * .5];
    const tp = u => Math.pow(Math.max(0, 1 - u * u), .7);
    for (let s = 0; s < 8; s++) {
      const q0 = q(s), q1 = q(s + 1), a = P(q0), b = P(q1);
      p.line(a, b, w0 * 4 * tp(q0) * wMul, CU, .32 * iMul, { w1: w0 * 4 * tp(q1) * wMul, pow: 2 });
      p.line(a, b, w0 * tp(q0) * wMul + .012, CU, iMul, { w1: w0 * tp(q1) * wMul + .012 });
    }
    if (age < .07) { const h = P(-1 + (x1 + 1)); p.sparkle(h[0], h[1], h[2], 4, CU, 1); }
    p.light(0, 0, 0, 1.3, CU, .45 * Math.pow(1 - p.ph(age, 0, .28), 2));
    // sparks off the middle of the cut: fast, then slowed by drag
    const nS = Math.round(4 * p.density);
    for (let s = 0; s < nS; s++) {
      const life = .2 + p.r(s, 31) * .14, u = age / life;
      if (u >= 1) continue;
      const m = P((p.r(s, 32) - .5) * .7), an = p.r(s, 33) * p.TAU, dd = p.drag(2.6 + p.r(s, 34) * 2, 9, age);
      p.dot(m[0] - d[1] * Math.cos(an) * dd, m[1] + d[0] * Math.cos(an) * dd, m[2] + Math.sin(an) * dd - age * age * 2, CU, 1 - u * .8, s % 2 ? 1 : 2);
    }
  },
});
