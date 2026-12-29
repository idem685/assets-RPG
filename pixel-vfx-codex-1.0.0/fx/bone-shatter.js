// Muerte de Esqueleto / Skeleton Death — custom death for skeleton enemies: the body collapses in a puff of bone dust while its skull and bones pop out, tumble, bounce on the ground, lie there a moment and crumble to dust (a little soul wisp floats away)
PXFX.define({
  id: 'bone-shatter',
  loop: 1.72,
  beats: [{ t: .1, kind: 'burst', power: .65 }],
  tune: { hitstop: .06, shake: 1.4, flash: .5, snap: 1.8 },
  view: { r: 2.3, h: 2.5, z: .9 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    bone: ['#7d7462', '#a39a82', '#c8bfa6', '#e6dec6', '#f7f2e2', '#ffffff'],
    dust: ['#8f8a82', '#aca69b', '#cac3b6', '#e8e1d4'],
    shade: ['#0e0c12', '#16131c'],
    soul: ['#3a2f6e', '#5a4bb0', '#8a7cf0', '#c4b8ff', '#f0eaff'],
  },
  timeline: [
    { t: [.1, .3], zh: '崩解：骨白色閃光、一圈衝擊環與一團骨灰塵霧炸開，骨頭與頭骨從身體高度往上往外噴出', en: 'collapse: a bone-white flash, a shock ring and a puff of bone dust burst out while the skull and bones pop up and out from body height' },
    { t: [.1, 1.1], zh: '彈跳：骨頭一邊翻滾一邊受重力落下，落地後再小幅彈起一次，最後躺平在地上；落地處揚起小塵團', en: 'bounce: the bones tumble and fall under gravity, bounce once on the ground and settle flat; small dust puffs rise where they land' },
    { t: [.15, 1.5], zh: '靈魂：一縷淡紫色光點從骨堆上方蜿蜒升起，後面拖著短短的尾跡，1.45 秒左右消散', en: 'soul: a violet wisp snakes up from above the bones with a short trailing tail and fades at about 1.45 s' },
    { t: [1.08, 1.55], zh: '化塵：散落的骨頭與頭骨抖色淡出並微微下陷，塵霧落定，場地清空', en: 'crumble: the scattered bones and skull dither away while sinking slightly, the dust settles and the ground is clear' },
  ],
  layers: [
    { zh: '骨頭：預設 14 根實心骨頭（兩端各兩個圓球＋中間骨幹，受光有明暗），以拋物線往上往外飛、翻滾、受重力落下並反彈一次，最後平躺', en: 'bones: 14 solid bones by default (two round knobs at each end plus a shaft, shaded by the light) that fly up and out in parabolas, tumble, fall under gravity, bounce once and settle flat' },
    { zh: '頭骨：一顆較大的頭骨（顱骨＋下顎＋兩個深色眼窩），飛得最高最遠，翻滾後落地反彈', en: 'skull: one bigger skull (cranium, jaw and two dark eye sockets) that flies highest and farthest, tumbles, lands and bounces' },
    { zh: '衝擊：骨白色閃光＋星芒、一圈骨白衝擊環、7 團向外翻滾的骨灰塵霧、5 處落地小塵團與十幾粒骨屑', en: 'burst: a bone-white flash with sparkles, a bone-white shock ring, 7 bone-dust puffs rolling outward, 5 small landing puffs and a dozen bone chips' },
    { zh: '靈魂：一縷淡紫色光點帶著 3 點尾跡蜿蜒上升，頭端微微閃爍', en: 'soul: a violet wisp with a 3-dot tail snakes upward, its head twinkling' },
  ],
  params: {
    bones: { zh: '骨頭數量', en: 'bone count', min: 4, max: 24, step: 1, value: 14 },
    size: { zh: '骨頭大小', en: 'bone size', min: .7, max: 1.4, step: .05, value: 1 },
    soul: { zh: '靈魂光點', en: 'soul wisp', min: 0, max: 1, step: 1, value: 1 },
  },

  draw(p, t) {
    const BONE = this.palette.bone, DU = this.palette.dust, SH = this.palette.shade, SO = this.palette.soul, TAU = p.TAU;
    const nB = Math.max(0, Math.round(p.param('bones'))), SZ = p.param('size'), soulOn = p.param('soul') > .5;
    const T0 = .1, T_FADE0 = 1.08, T_FADE1 = 1.55, REST = .06, G = 7;
    const fadeF = 1 - p.smooth(T_FADE0, T_FADE1, t);
    if (t > T_FADE1 + .15) return;
    const flat = p.mode === '2d';
    const yaw = flat ? 0 : Math.PI / 4;
    const RX = Math.cos(yaw), RY = -Math.sin(yaw), FX = Math.sin(yaw), FY = Math.cos(yaw);
    const sink = .1 * (1 - fadeF);

    const puff = (px, py, pz, sz, alpha, seed) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(px + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, py + (p.r(seed * 4 + j, 76) - .5) * sz * 1.2, pz + (p.r(seed * 4 + j, 77) - .3) * .3, DU, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(px, py, pz + .08, sz, DU, { alpha: Math.min(.9, alpha), rough: .55, shadow: false, seed });
    };

    // ---------- burst: flash, ring, dust, chips ----------
    const a0 = t - T0;
    if (a0 >= 0) {
      const fl = Math.pow(1 - p.ph(a0, 0, .2), 2);
      if (fl > .02) {
        p.glow(0, 0, .6, .28 + .24 * fl, BONE, .95 * fl, { pow: 1.8 });
        p.sparkle(0, 0, .62, Math.round(8 + 4 * fl), BONE, 1.15 * fl);
      }
      const rk = p.ph(a0, 0, .42);
      if (rk > 0 && rk < 1) p.ring(0, 0, .04, .24 + p.easeOutExpo(rk) * 1.15 * SZ, .11 * SZ * Math.pow(1 - rk, 1.5) + .02, BONE, 1 - rk * .85);
      // bone dust rolling out at the feet
      for (let k = 0; k < 7; k++) {
        const u = p.ph(a0, k * .012, .52 + k * .035 * 6 * .15); if (u <= 0 || u >= 1) continue;
        const ang = k / 7 * TAU + .3, out = .18 + p.easeOutExpo(u) * 1.05 * SZ;
        puff(Math.cos(ang) * out, Math.sin(ang) * out * .9, .1 + u * .32, (.13 + .2 * u) * SZ, .56 * (1 - u * u), k + 20);
      }
      // small landing puffs
      for (let k = 0; k < 5; k++) {
        const tk = T0 + .42 + k * .09, u = p.ph(t, tk, tk + .5); if (u <= 0 || u >= 1) continue;
        const ang = k * 2.4 + .7, rr = (.55 + .35 * p.r(k, 31)) * SZ;
        puff(Math.cos(ang) * rr, Math.sin(ang) * rr * .85, .08 + u * .08, (.1 + .13 * u) * SZ, .42 * (1 - u), k + 40);
      }
      // bone chips (tiny specks) flying out
      const nC = Math.round(14 * p.density);
      for (let k = 0; k < nC; k++) {
        const tb = T0 + p.r(k, 51) * .08, age = t - tb; if (age <= 0 || age >= .75) continue;
        const ang = p.r(k, 52) * TAU, sp = .6 + p.r(k, 53) * 1.4, vz = 2.2 + p.r(k, 54) * 2.6;
        const x = Math.cos(ang) * sp * age, y = Math.sin(ang) * sp * age, z = .5 + vz * age - G * .5 * age * age;
        if (z < .03) continue;
        p.dot(x, y, z, BONE, (1 - age / .75) * 1.0, k % 3 === 0 ? 2 : 1);
      }
    }

    // ---------- bones: launched from body height, tumble, bounce once, settle flat ----------
    const n = Math.round(nB * Math.min(1.5, p.density));
    for (let k = 0; k < n; k++) {
      const tb = T0 + p.r(k, 1) * .09, tau = t - tb;
      if (tau <= 0 || fadeF <= .03) continue;
      const ang = p.r(k, 2) * TAU, sp = .48 + p.r(k, 3) * 1.0, vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp, vz = 2.05 + p.r(k, 4) * 2.3;
      const x0 = (p.r(k, 5) - .5) * .32, y0 = (p.r(k, 6) - .5) * .32, z0 = .32 + .55 * p.r(k, 7);
      const th0 = p.r(k, 8) * TAU, om = (p.r(k, 9) - .5) * 22;
      const L = (.18 + .07 * p.r(k, 10)) * SZ, kR = .064 * SZ * (.85 + .3 * p.r(k, 11)), sR = .04 * SZ;
      const tL = (vz + Math.sqrt(vz * vz + 2 * G * (z0 - REST))) / G;
      let x, y, z, th, rest = 0;
      if (tau < tL) { x = x0 + vx * tau; y = y0 + vy * tau; z = z0 + vz * tau - G * .5 * tau * tau; th = th0 + om * tau; }
      else {
        const xL = x0 + vx * tL, yL = y0 + vy * tL, thL = th0 + om * tL, vz1 = (G * tL - vz) * .36, tb2 = tau - tL, tL2 = 2 * vz1 / G;
        if (tb2 < tL2) { x = xL + vx * .5 * tb2; y = yL + vy * .5 * tb2; z = REST + vz1 * tb2 - G * .5 * tb2 * tb2; th = thL + om * .5 * tb2; }
        else {
          const ts = tb2 - tL2, x2 = xL + vx * (.5 * tL2 + .16 * Math.min(ts, .2)), th2 = thL + om * .5 * tL2, thR = Math.round(th2 / Math.PI) * Math.PI;
          x = x2; y = yL + vy * (.5 * tL2 + .16 * Math.min(ts, .2)); z = REST - sink; th = p.lerp(th2, thR, p.smooth(0, .09, ts)); rest = p.smooth(0, .09, ts);
        }
      }
      if (Math.abs(x) > 2.8 || Math.abs(y) > 2.8) continue;
      const cs = Math.cos(th), sn = Math.sin(th);
      const ux = RX * cs, uy = RY * cs, uz = sn;                         // along the bone
      const kx = p.lerp(-RX * sn, FX, rest), ky = p.lerp(-RY * sn, FY, rest), kz = p.lerp(cs, 0, rest);   // knob offset: in the camera plane while flying, flat on the ground at rest
      const A = [x - ux * L, y - uy * L, z - uz * L], B = [x + ux * L, y + uy * L, z + uz * L];
      const o = { alpha: fadeF, shadow: false };
      // knobs first (background pair then foreground), shaft on top
      p.ball(A[0] - kx * kR * 1.05, A[1] - ky * kR * 1.05, A[2] - kz * kR * 1.05, kR, BONE, o);
      p.ball(A[0] + kx * kR * 1.05, A[1] + ky * kR * 1.05, A[2] + kz * kR * 1.05, kR, BONE, o);
      p.ball(B[0] - kx * kR * 1.05, B[1] - ky * kR * 1.05, B[2] - kz * kR * 1.05, kR, BONE, o);
      p.ball(B[0] + kx * kR * 1.05, B[1] + ky * kR * 1.05, B[2] + kz * kR * 1.05, kR, BONE, o);
      p.capsule(A, B, sR, sR, BONE, { alpha: fadeF, shadow: false });
    }

    // ---------- the skull ----------
    if (fadeF > .03) {
      const k = 97, tb = T0, tau = t - tb;
      if (tau > 0) {
        const ang = p.r(k, 2) * TAU, sp = .46 + p.r(k, 3) * .3, vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp, vz = 3.35 + p.r(k, 4) * .5;
        const z0 = .9, th0 = p.r(k, 8) * TAU, om = 8.5, tL = (vz + Math.sqrt(vz * vz + 2 * G * (z0 - REST))) / G;
        let x, y, z, th, rest = 0;
        if (tau < tL) { x = vx * tau; y = vy * tau; z = z0 + vz * tau - G * .5 * tau * tau; th = th0 + om * tau; }
        else {
          const xL = vx * tL, yL = vy * tL, thL = th0 + om * tL, vz1 = (G * tL - vz) * .34, tb2 = tau - tL, tL2 = 2 * vz1 / G;
          if (tb2 < tL2) { x = xL + vx * .45 * tb2; y = yL + vy * .45 * tb2; z = REST + vz1 * tb2 - G * .5 * tb2 * tb2; th = thL + om * .45 * tb2; }
          else {
            const ts = tb2 - tL2, th2 = thL + om * .45 * tL2, thR = Math.round(th2 / Math.PI) * Math.PI;
            x = xL + vx * (.45 * tL2 + .12 * Math.min(ts, .2)); y = yL + vy * (.45 * tL2 + .12 * Math.min(ts, .2)); z = REST + .07 * SZ - sink; th = p.lerp(th2, thR, p.smooth(0, .09, ts)); rest = p.smooth(0, .09, ts);
          }
        }
        const cs = Math.cos(th), sn = Math.sin(th), o = { alpha: fadeF, shadow: false, lit: .06 };
        const ux = RX * cs, uy = RY * cs, uz = sn, vx2 = p.lerp(-RX * sn, 0, rest), vy2 = p.lerp(-RY * sn, 0, rest), vz2 = p.lerp(cs, 1, rest);
        const C = [x, y, z];
        // cranium + jaw
        p.ball(C[0] + vx2 * .02 * SZ, C[1] + vy2 * .02 * SZ, C[2] + vz2 * .02 * SZ, .155 * SZ, BONE, o);
        p.ball(C[0] - vx2 * .125 * SZ - ux * .04 * SZ, C[1] - vy2 * .125 * SZ - uy * .04 * SZ, C[2] - vz2 * .125 * SZ - uz * .04 * SZ, .088 * SZ, BONE, o);
        // eye sockets on the camera side of the cranium (dark, along the horizontal axis across the face)
        const ex = FY * uz, ey = -FX * uz, ez = FX * uy - FY * ux;   // F x U
        for (const sg of [-1, 1]) {
          p.ball(C[0] + FX * .115 * SZ + ex * sg * .06 * SZ + vx2 * .015 * SZ, C[1] + FY * .115 * SZ + ey * sg * .06 * SZ + vy2 * .015 * SZ, C[2] + ez * sg * .06 * SZ + vz2 * .015 * SZ, .036 * SZ, SH, { alpha: fadeF, shadow: false });
        }
      }
    }

    // ---------- soul wisp ----------
    if (soulOn) {
      const u = p.ph(t, T0 + .12, 1.5);
      if (u > 0 && u < 1) {
        const I = p.env(u, 0, .18, .62, 1);
        const at = q => [.24 * Math.sin(q * 7 + 1) * SZ, .12 * Math.cos(q * 5) * SZ, .62 + q * 1.75 * SZ];
        const hd = at(u);
        p.glow(hd[0], hd[1], hd[2], .17 * SZ, SO, .85 * I, { pow: 2.2 });
        p.sparkle(hd[0], hd[1], hd[2], Math.round(2 + 2 * I), SO, .9 * I);
        for (let j = 1; j <= 3; j++) { const q = Math.max(0, u - j * .045), P = at(q); p.dot(P[0], P[1], P[2], SO, .8 * I * (1 - j * .24), j === 1 ? 2 : 1); }
      }
    }

    // ---------- ground light ----------
    const li = (a0 >= 0 ? .35 * Math.pow(1 - p.ph(a0, 0, .3), 2) + .16 * (1 - p.ph(a0, 0, 1.15)) : 0) * (0.4 + 0.6 * fadeF);
    if (li > .02) p.light(0, 0, .04, 1.8, BONE, li);
  },
});
