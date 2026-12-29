// Muerte de Enemigo / Enemy Death — default death shared by the orc and future enemies: the body vanishes in a puff of pale smoke that rolls out and curls upward, a small pale-blue spirit orb floats away with a twinkle, and a little dust settles. Neutral colours so it fits any enemy.
PXFX.define({
  id: 'enemy-death',
  loop: 1.62,
  beats: [{ t: .08, kind: 'burst', power: .65 }],
  tune: { hitstop: .06, shake: 1.4, flash: .5, snap: 1.8 },
  view: { r: 2.2, h: 2.6, z: .9 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    smoke: ['#75727e', '#93909c', '#b5b2be', '#d6d4dc', '#f1f0f5'],
    spirit: ['#3f5a8a', '#5b86c8', '#8fc0f0', '#c8e6ff', '#f2fbff'],
    dust: ['#8f8c94', '#aeabb2', '#cdcad0', '#e9e7ec'],
  },
  timeline: [
    { t: [.08, .26], zh: '爆散：一道淡灰白光＋星芒、一圈衝擊環在腳下彈開，身體高度炸出 5 團向外滾的淡灰煙霧', en: 'pop: a pale grey-white flash with sparkles, a shock ring pops at the feet and 5 pale puffs burst out around body height' },
    { t: [.12, 1.1], zh: '升煙：7 團煙霧從身體高度一邊變大一邊往上捲升（先快後慢），左右輕輕搖擺，最後淡出', en: 'rise: 7 puffs swell and curl upward from body height (fast then slowing), swaying gently before fading out' },
    { t: [.12, 1.2], zh: '靈魂：一顆淡藍色光球從身體裡慢慢往上升，路線搖曳，後面拖著 3 點尾跡；升到頂端時閃出一顆小四角星後熄滅', en: 'spirit: a pale-blue orb slowly floats up from the body on a wavy path with a 3-dot tail, twinkles as a small four-point star at the top and goes out' },
    { t: [.1, 1.3], zh: '塵埃：8 粒灰色碎屑往外彈出後受重力落下，地面一圈細塵環與一小片冷光慢慢散去', en: 'dust: 8 grey specks pop out and fall under gravity while a thin dust ring and a small pool of pale light fade on the ground' },
  ],
  layers: [
    { zh: '煙霧：5 團外滾的煙霧（預設半徑 0.2 → 0.38）＋7 團往上捲升的煙霧（半徑 0.16 → 0.4，高度升至 1.7–2.1），淡灰白色、抖色半透明', en: 'smoke: 5 puffs rolling outward (radius 0.2 to 0.38) and 7 puffs curling upward (radius 0.16 to 0.4, rising to 1.7–2.1), pale grey-white and dithered semi-transparent' },
    { zh: '靈魂光球：淡藍色光球（半徑 0.16 的光暈＋2 像素亮點）沿著搖曳的路徑由 0.85 升到 2.85，拖 3 點尾跡，頂端閃出一顆小四角星', en: 'spirit orb: a pale-blue orb (0.16 glow plus a 2 px bright dot) rising from 0.85 to 2.85 on a wavy path with a 3-dot tail, ending in a small four-point twinkle' },
    { zh: '衝擊：淡灰白閃光＋星芒、一圈腳下衝擊環、8 粒灰色碎屑與地面的細塵環和冷光', en: 'burst: a pale grey-white flash with sparkles, a shock ring at the feet, 8 grey specks, plus a thin dust ring and pale light on the ground' },
  ],
  params: {
    smoke: { zh: '煙霧數量', en: 'smoke puffs', min: 0, max: 16, step: 1, value: 7 },
    spirit: { zh: '靈魂光球', en: 'spirit orb', min: 0, max: 1, step: 1, value: 1 },
    dust: { zh: '碎屑數量', en: 'dust specks', min: 0, max: 20, step: 1, value: 8 },
  },

  draw(p, t) {
    const SM = this.palette.smoke, SP = this.palette.spirit, DU = this.palette.dust, TAU = p.TAU;
    const T0 = .08, nS = Math.round(p.param('smoke') * Math.min(1.5, p.density)), spOn = p.param('spirit') > .5, nD = Math.round(p.param('dust') * Math.min(1.5, p.density));
    if (t > 1.75) return;
    const flat = p.mode === '2d';

    const puff = (px, py, pz, sz, alpha, seed, ramp) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(px + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, py + (p.r(seed * 4 + j, 76) - .5) * sz * 1.4, pz + (p.r(seed * 4 + j, 77) - .5) * sz * 2, ramp, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(px, py, pz, sz, ramp, { alpha: Math.min(.85, alpha), rough: .45, shadow: false, seed, lit: .08 });
    };

    const a0 = t - T0;
    if (a0 < 0) return;

    // ---------- burst: flash, ring, rolling puffs ----------
    const fl = Math.pow(1 - p.ph(a0, 0, .2), 2);
    if (fl > .02) {
      p.glow(0, 0, .6, .3 + .24 * fl, DU, .95 * fl, { pow: 1.8 });
      p.sparkle(0, 0, .62, Math.round(7 + 4 * fl), DU, 1.05 * fl);
    }
    const rk = p.ph(a0, 0, .42);
    if (rk > 0 && rk < 1) p.ring(0, 0, .04, .22 + p.easeOutExpo(rk) * 1.15, .1 * Math.pow(1 - rk, 1.5) + .02, DU, (1 - rk * .85) * .85);
    for (let k = 0; k < 5; k++) {
      const u = p.ph(a0, 0, .62 + k * .06); if (u <= 0 || u >= 1) continue;
      const ang = k / 5 * TAU + .5, out = .1 + .52 * p.easeOutCubic(u), sz = .17 + .19 * p.easeOutCubic(u);
      puff(Math.cos(ang) * out, Math.sin(ang) * out * .9, .55 + .08 * k - .12 * u, sz, .82 * (1 - p.easeInCubic(u)), k + 1, SM);
    }
    // dust at the feet rolling out
    for (let k = 0; k < 4; k++) {
      const u = p.ph(a0, k * .02, .5 + k * .05); if (u <= 0 || u >= 1) continue;
      const ang = k / 4 * TAU + 1.1, out = .18 + .5 * p.easeOutExpo(u);
      puff(Math.cos(ang) * out, Math.sin(ang) * out * .85, .08 + .06 * u, .1 + .14 * u, .4 * (1 - u), k + 20, DU);
    }

    // ---------- rising smoke: curls up, swelling and fading ----------
    for (let k = 0; k < nS; k++) {
      const t0 = T0 + .03 + (k % 5) * .045, dur = 1.0 + (k % 3) * .1, u = p.ph(t, t0, t0 + dur);
      if (u <= 0 || u >= 1) continue;
      const e = p.easeOutCubic(u), z = .5 + .16 * (k % 3) + e * (1.35 + .22 * (k % 2)), x = .13 * Math.sin(k * 2.3 + u * 4.5 + 1) + .06 * (p.r(k, 21) - .5);
      const y = .12 * Math.cos(k * 1.7 + u * 3.5) * .8, sz = .15 + .25 * e;
      puff(x, y, z, sz, .8 * p.smooth(0, .14, u) * Math.pow(1 - u, 1.15), k + 10, k % 3 === 0 ? DU : SM);
    }
    // a few pale motes drifting up with the smoke
    for (let k = 0; k < Math.round(7 * p.density); k++) {
      const t0 = T0 + .08 + k * .045, u = p.ph(t, t0, t0 + .85); if (u <= 0 || u >= 1) continue;
      const ang = p.r(k, 31) * TAU, rr = .25 + .3 * p.r(k, 32);
      p.dot(Math.cos(ang) * rr + .1 * Math.sin(u * 6 + k), Math.sin(ang) * rr * .7, .55 + u * 1.5 * (.8 + .3 * p.r(k, 33)), DU, (1 - u) * .9 * Math.sin(u * Math.PI), k % 3 === 0 ? 2 : 1);
    }

    // ---------- dust specks falling under gravity ----------
    for (let k = 0; k < nD; k++) {
      const age = a0 - p.r(k, 41) * .06; if (age <= 0 || age >= .7) continue;
      const ang = p.r(k, 42) * TAU, sp = .5 + p.r(k, 43) * 1.1, vz = 1.6 + p.r(k, 44) * 2.0;
      const x = Math.cos(ang) * sp * age, y = Math.sin(ang) * sp * age, z = .55 + vz * age - 6.5 * .5 * age * age;
      if (z < .03) continue;
      p.dot(x, y, z, k % 2 ? DU : SM, (1 - age / .7) * 1.0, k % 4 === 0 ? 2 : 1);
    }

    // ---------- spirit orb rising, then twinkling out at the top ----------
    if (spOn) {
      const u = p.ph(t, T0 + .04, 1.12);
      const at = q => [.2 * Math.sin(q * 6 + 1), .1 * Math.cos(q * 5), .85 + 2.0 * p.easeOutCubic(q) + .1 * Math.sin(q * 9)];
      if (u > 0 && u < 1) {
        const I = p.env(u, 0, .1, .8, 1), hd = at(u);
        p.glow(hd[0], hd[1], hd[2], .17, SP, .95 * I, { pow: 2.2 });
        p.dot(hd[0], hd[1], hd[2], SP, 1.15 * I, 2);
        for (let j = 1; j <= 3; j++) { const P = at(Math.max(0, u - j * .05)); p.dot(P[0], P[1], P[2], SP, .75 * I * (1 - j * .24), j === 1 ? 2 : 1); }
      }
      const tw = p.ph(t, 1.12, 1.45);
      if (tw > 0 && tw < 1) {
        const f = Math.pow(1 - tw, 2), top = at(1);
        p.glow(top[0], top[1], top[2] + .1, .2 + .12 * f, SP, 1.0 * f, { pow: 2 });
        p.sparkle(top[0], top[1], top[2] + .1, Math.round(4 + 3 * f), SP, 1.25 * f);
      }
    }

    // ---------- ground light ----------
    const li = .32 * Math.pow(1 - p.ph(a0, 0, .3), 2) + .15 * (1 - p.ph(a0, 0, 1.05));
    if (li > .02) p.light(0, 0, .04, 1.7, DU, li);
  },
});
