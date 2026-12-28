// Tornado de Filos / Blade Tornado — original swordsman Q: a spinning funnel of wind with crescent blades orbiting it rolls forward like a projectile (origin = middle of the path, travels along +x)
PXFX.define({
  id: 'blade-tornado',
  loop: 2.12,
  beats: [{ t: .14, kind: 'cast', power: .6 }, { t: 1.52, kind: 'burst', power: .55 }],
  tune: { hitstop: .08, flash: .6, snap: 1.8 },
  view: { r: 2.5, h: 2.6, z: .95 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    wind: ['#2f5aa8', '#3f7ed6', '#5fa8f0', '#8fd0ff', '#c8ecff', '#ffffff'],
    cut: ['#3f4fb0', '#5a74e0', '#729dff', '#a8c6ff', '#dceaff', '#ffffff'],
    dust: ['#8f96a8', '#a8afc0', '#c2c8d6', '#dde2ec'],
  },
  timeline: [
    { t: [0, .34], zh: '成形：地面風圈一閃，漏斗由下往上撐開（略為超出再回彈），開始旋轉，底部塵土打轉', en: 'spin-up: a ground wind ring flashes, the funnel unfurls from the ground up (slight overshoot) and starts spinning, kicking up dust at its base' },
    { t: [.34, 1.52], zh: '前進：漏斗一邊高速旋轉一邊水平衝過整段距離（−2 → +2），左右輕微搖擺；新月形風帶沿著漏斗往上盤旋，3 把彎月形刀光在不同高度繞著它公轉，光點被捲著往上飛，底部拖著塵土', en: 'travel: the funnel spins fast while rolling across the whole path (-2 to +2), swaying slightly; crescent wind bands climb around the funnel, 3 crescent blade arcs orbit it at different heights, motes get swept up and dust trails at its base' },
    { t: [1.52, 2], zh: '消散：到達終點，刀光沿切線甩出去，漏斗變寬變淡往上散開，地面一圈風環彈開，塵土與光點四散', en: 'dissipate: at the end point the blades are flung off along the tangent, the funnel widens, thins and drifts up, a wind ring pops out on the ground and dust and motes scatter' },
  ],
  layers: [
    { zh: '漏斗：圓錐形旋風（底部半徑 0.32、頂部 0.98、高 2.55，頂端微微後傾）；6 條新月形風帶沿錐面往上盤旋，兩端收尖、外緣較亮，背面的風帶較暗', en: 'funnel: a conical whirlwind (base radius 0.32, top 0.98, height 2.55, top leaning slightly back); 6 crescent wind bands climb around the cone, pinched at both ends, brighter rims and dimmer on the far side' },
    { zh: '刀光：3 把彎月形斬擊弧（半徑隨高度再外擴 0.3，長約 130°、厚 0.15，外緣白熱），分佈在不同高度高速繞著漏斗公轉，前緣帶四角星', en: 'blade arcs: 3 crescent slash arcs (radius follows the funnel plus 0.3, about 130 degrees long, 0.15 thick, white-hot outer rim) orbiting the funnel fast at different heights, each with a four-point sparkle on its leading tip' },
    { zh: '內部：3 條反向旋轉的細螺旋線與沿軸的藍色光暈，讓漏斗有深度', en: 'core: 3 counter-spinning thin helix lines and a blue glow along the axis give the funnel depth' },
    { zh: '地面與塵土：跟著移動的雙臂風漩貼花、底部的風環、成形與消散時的擴散風環，以及沿路留下的塵團；14 粒光點被捲著盤旋往上', en: 'ground and dust: a two-armed wind swirl decal that travels along, a wind ring at the base, expanding rings on spin-up and on dissipate, dust puffs left along the path, and 14 motes spiralling upward' },
  ],
  params: {
    dist: { zh: '飛行距離', en: 'travel distance', min: 1, max: 2.6, step: .05, value: 2 },
    blades: { zh: '刀光數量', en: 'blade arcs', min: 0, max: 6, step: 1, value: 3 },
    bands: { zh: '風帶數量', en: 'wind bands', min: 2, max: 9, step: 1, value: 6 },
    spin: { zh: '旋轉速度', en: 'spin speed', min: .4, max: 2, step: .1, value: 1 },
  },

  draw(p, t) {
    const WD = this.palette.wind, CU = this.palette.cut, DU = this.palette.dust, TAU = p.TAU;
    const D = p.param('dist'), H0 = 2.55, RB = .32, RT = .98, spinK = p.param('spin');
    const nB = Math.max(2, Math.round(p.param('bands'))), nBl = Math.round(p.param('blades'));
    const T_GO = .34, T_END = 1.52, T_GONE = 2;
    const dis = p.ph(t, T_END, T_GONE);
    if (t > T_GONE - 1e-3) return;
    const flat = p.mode === '2d';

    // travel: tiny kick, then a steady march along +x
    const march = f => .07 * p.easeOutCubic(Math.min(1, f / .1)) + .93 * f;
    const xAt = tau => -D + 2 * D * march(p.ph(tau, T_GO, T_END));
    const x = xAt(t);

    // spin (radians, negative = clockwise seen from above), slows down after the end
    const spinAt = tau => -spinK * (7.5 * Math.min(tau, T_END) + 9 * p.easeInCubic(Math.min(1, tau / T_GO)) + 16 * p.drag(1, 2.6, Math.max(0, tau - T_END)));
    const spin = spinAt(t);

    // size: unfurls with overshoot on spin-up, then widens and thins while dissipating
    const grow = Math.min(1.07, p.easeOutBack(p.ph(t, 0, T_GO), 1.7));
    const I0 = Math.min(1, p.ph(t, 0, .14)) * (1 - p.easeInCubic(dis));
    const rK = grow * (1 + .6 * p.easeOutCubic(dis)), hK = grow * (1 + .22 * dis);
    const H = H0 * hK, lean = .17 + .08 * Math.sin(t * 9.5);
    const oy = .1 * Math.sin(t * 12.5) * (1 - dis);
    const AX = u => [x - lean * u * u * .55 + .035 * Math.sin(t * 16 + u * 4), oy, H * u];
    const RAD = u => (RB + (RT - RB) * Math.pow(u, 1.28)) * rK;

    const puff = (px, py, pz, sz, alpha, seed) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(px + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, py + (p.r(seed * 4 + j, 76) - .5) * sz * 1.2, pz + (p.r(seed * 4 + j, 77) - .3) * .3, DU, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(px, py, pz + .1, sz, DU, { alpha: Math.min(.9, alpha), rough: .6, shadow: false, seed });
    };

    // ---- ground: travelling wind swirl + rings + dust trail ----
    const Rdec = 1.05 * rK;
    p.decal(x, oy * .3, .012, Rdec, (dx, dy, rho, ang) => {
      const rn = rho / Rdec; if (rn > 1) return 0;
      const a = ang - t * 5.2 * spinK - rn * 4.8;
      const arm = Math.abs(Math.sin(a + .9)), edge = p.smooth(.7, .9, arm) * (1 - rn * .65);
      const ring = Math.abs(rn - .93) < .055 ? .9 : 0, inner = Math.abs(rn - .44) < .03 ? .5 : 0;
      return Math.max(edge * (.4 + .6 * rn), ring, inner) * I0;
    }, WD, .72);
    if (I0 > .02) p.ring(x, oy * .3, .04, (.56 + .08 * Math.sin(t * 19)) * rK, .09, WD, .6 * I0);
    for (const [t0, dur, rmax, I, px] of [[.02, .38, 1.05, 1.0, -D], [T_END, .42, 1.6, .9, D]]) {
      const ra = t - t0; if (ra <= 0 || ra >= dur) continue;
      const k = ra / dur, rr = RB * 1.1 + p.easeOutExpo(k) * rmax * rK;
      p.ring(px, 0, .04, rr, .11 * Math.pow(1 - k, 1.5) + .02, t0 === T_END ? CU : WD, I * (1 - k * .85));
    }
    for (let k = 0; k < 7; k++) {
      const tk = T_GO + k * .17; if (t <= tk || tk > T_END) continue;
      const u = p.ph(t, tk, tk + .5); if (u >= 1) continue;
      puff(xAt(tk) - .1 - .2 * u, (p.r(k, 61) - .5) * .25, .06 + u * .08, (.12 + .18 * u) * (.7 + .3 * grow), .5 * (1 - u), k + 10);
    }
    if (t >= T_END) for (let k = 0; k < 5; k++) {
      const u = p.ph(t, T_END + k * .02, T_END + .42 + k * .03); if (u <= 0 || u >= 1) continue;
      const ang = k / 5 * TAU + .4, out = .15 + p.easeOutExpo(u) * .8 * rK;
      puff(x + Math.cos(ang) * out, oy + Math.sin(ang) * out * .8, .1 + u * .25, (.14 + .18 * u) * grow, .5 * (1 - u), k + 30);
    }

    // ---- funnel body ----
    if (I0 > .02) {
      // soft blue core along the axis
      for (const [u0, r, k] of [[.14, .42, .5], [.44, .6, .62], [.74, .62, .66], [.94, .44, .5]]) {
        const a0 = AX(u0); p.glow(a0[0], a0[1], a0[2], r * rK, WD, I0 * k * .55, { pow: 2.4 });
      }
      // crescent wind bands climbing the funnel: arc around the axis while rising, pinched ends, far side dimmer
      const climb = t * 1.05, S = 18;
      for (let k = 0; k < nB; k++) {
        const f = (((k / nB + climb + p.r(k, 7) * .04) % 1) + 1) % 1;
        const z0 = (f * 1.2 - .2) * H, fade = p.env(f, 0, .13, .76, 1) * I0;
        if (fade <= .01) continue;
        const span = 2.5 + p.r(k, 1) * 1.5, rise = (.24 + .16 * p.r(k, 2)) * H, a0 = p.r(k, 3) * TAU + spin;
        const L = [], Rr = [], I = [];
        for (let s = 0; s <= S; s++) {
          const u = s / S, a = a0 + u * span, z = z0 + u * rise, zc = Math.max(0, z);
          const w = .2 * (.55 + .68 * Math.min(1.05, zc / H)) * (.72 + .28 * rK);
          const uc = Math.min(1.05, zc / H), u1 = Math.min(1.05, (zc + w) / H), c0 = AX(uc), c1 = AX(u1), r0 = RAD(uc), r1 = RAD(u1);
          const ca = Math.cos(a), sa = Math.sin(a);
          L.push([c0[0] + ca * r0, c0[1] + sa * r0, zc]);
          Rr.push([c1[0] + ca * r1, c1[1] + sa * r1, zc + w]);
          const pp = p.project(L[s][0], L[s][1], zc), pc = p.project(c0[0], c0[1], zc);
          const front = pp && pc ? p.clamp(.5 + (pp[2] - pc[2]) / (r0 + .05) * .5, 0, 1) : .5;
          I.push((z < -.04 || z > H * 1.04 ? 0 : 1) * fade * p.lerp(.34, 1, front));
        }
        p.ribbon(L, Rr, (u, v) => {
          const xq = u * S, i0 = Math.min(S - 1, xq | 0), ii = I[i0] + (I[i0 + 1] - I[i0]) * (xq - i0);
          if (ii <= .01) return 0;
          const tp = Math.pow(Math.sin(Math.PI * u), .55), dv = (v - .5) * 2;
          if (Math.abs(dv) > tp) return 0;
          return ii * (dv > tp * .4 ? 1.08 : dv < -tp * .45 ? .32 : .66);
        }, WD, .98);
      }
      // thin counter-spinning threads inside the funnel give it depth
      for (let b = 0; b < 3; b++) {
        const L = [], Rr = [], N = 16;
        for (let s = 0; s <= N; s++) {
          const u = s / N, a0 = AX(u), R = RAD(u) * (.46 + .12 * b), ang = b * TAU / 3 + u * TAU * 1.5 - spin * 1.4 + .6;
          L.push([a0[0] + Math.cos(ang - .11) * R, a0[1] + Math.sin(ang - .11) * R, a0[2] + .02]);
          Rr.push([a0[0] + Math.cos(ang + .11) * R, a0[1] + Math.sin(ang + .11) * R, a0[2] + .02]);
        }
        p.ribbon(L, Rr, (u, v) => Math.sin(v * Math.PI) * p.smooth(.06, .22, u) * (1 - p.smooth(.8, 1, u)) * (.55 + .45 * u), b === 1 ? CU : WD, .62 * I0);
      }
    }

    // ---- orbiting crescent blade arcs ----
    for (let j = 0; j < nBl; j++) {
      const uj = .2 + .62 * ((j + .5) / nBl) + .04 * Math.sin(j * 2.1 + 1);
      const a0 = AX(Math.min(.98, uj)), zc = H * uj + .08 * Math.sin(t * 14 + j * 1.7);
      const R = RAD(uj) + .3 + 1.0 * p.easeOutCubic(dis) * (0.6 + .4 * p.r(j, 41));
      const span = 2.25, N = 12, wB = .15 * (.6 + .4 * grow);
      const start = spin * 1.35 + j * 2.4 + 2.2 * p.easeOutCubic(dis);
      const outer = [], inner = [], halo = [];
      for (let k = 0; k <= N; k++) {
        const q = k / N, an = start + q * span, tap = Math.pow(Math.max(0, Math.sin(q * Math.PI)), .55), ca = Math.cos(an), sa = Math.sin(an);
        const zz = zc + .3 * (q - .5) + .1 * dis;
        outer.push([a0[0] + ca * R, a0[1] + sa * R, zz]);
        inner.push([a0[0] + ca * (R - wB * tap), a0[1] + sa * (R - wB * tap), zz - .02]);
        halo.push([a0[0] + ca * (R + .11 * tap), a0[1] + sa * (R + .11 * tap), zz + .02]);
      }
      const I = I0 * (1 - .15 * dis);
      p.ribbon(halo, outer, (u, v) => .32 * v * p.smooth(0, .08, u) * (1 - p.smooth(.92, 1, u)), CU, I);
      p.ribbon(outer, inner, (u, v) => {
        const ends = p.smooth(0, .06, u) * (1 - p.smooth(.94, 1, u));
        return ends * (v < .26 ? 1.15 : .22 + .52 * Math.pow(1 - v, 1.4));
      }, CU, 1.08 * I);
      p.trail(outer, .06, .032, CU, .95 * I, .7 * I, { w1: .032 });
      const tip = outer[N];
      p.sparkle(tip[0], tip[1], tip[2], Math.round(2.5 + 1.6 * grow), CU, 1.0 * I);
    }

    // ---- motes spiralling up through the funnel ----
    const nM = Math.round(14 * p.density);
    for (let m = 0; m < nM; m++) {
      if (t < .06) continue;
      const u = ((t * (.52 + .3 * p.r(m, 22)) + p.r(m, 23)) % 1 + 1) % 1;
      const hh = Math.min(.97, u), a0 = AX(hh), R = RAD(hh) * (1.16 + .22 * p.r(m, 24)) * (1 + .55 * dis);
      const ang = p.r(m, 21) * TAU + spin * 1.5 + u * 5.2;
      p.dot(a0[0] + Math.cos(ang) * R, a0[1] + Math.sin(ang) * R, a0[2] + .06 * u, m % 3 ? WD : CU, (1 - dis) * (.55 + .45 * Math.sin(u * Math.PI)) * I0, m % 4 === 0 ? 2 : 1);
    }

    // ---- dissipation flash ----
    const fl = t >= T_END ? Math.pow(1 - p.ph(t, T_END, T_END + .14), 2) : 0;
    if (fl > .02) {
      p.glow(x, 0, H * .45, .6 + .5 * fl, CU, 1.1 * fl, { pow: 1.7 });
      p.sparkle(x, 0, H * .5, Math.round(8 + 5 * fl), CU, 1.2 * fl);
      const nFl = 9;
      for (let k = 0; k < nFl; k++) {
        const age = t - T_END - p.r(k, 71) * .04, life = .3 + p.r(k, 72) * .16, uu = age / life;
        if (uu <= 0 || uu >= 1) continue;
        const ang = k / nFl * TAU + .3, d = p.drag(2.6 + p.r(k, 73) * 2.2, 3, age);
        const zf = H * (.35 + .3 * p.r(k, 74)) + .5 * age - 1.6 * age * age;
        p.line([x + Math.cos(ang) * d, oy + Math.sin(ang) * d, zf], [x + Math.cos(ang) * d * .7, oy + Math.sin(ang) * d * .7, zf + .14], .05, k % 2 ? CU : WD, (1 - uu) * 1.05, { w1: .02, i1: .2 });
      }
    }
  },
});
