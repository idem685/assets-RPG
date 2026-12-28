// Embestida / Charging Slash — original warrior E: the warrior lunges forward; a red energy cone shaped like a sword tip streaks along the ground and bursts on arrival (no weapon or body drawn)
PXFX.define({
  id: 'charge-slash',
  loop: 1.5,
  beats: [{ t: .06, kind: 'cast', power: .5 }, { t: .52, kind: 'hit', power: 1.05 }],
  view: { r: 2.8, h: 2.0, z: .65 },
  stage: { ground: 'stone', tiles: true },
  palette: {
    blade: ['#6d3603', '#a13b0e', '#d5482f', '#ed797a', '#ffc0da', '#fff5fb'],
    dust: ['#96897a', '#b3a593', '#d0c3ac', '#ece1cc'],
  },
  timeline: [
    { t: [0, .15], zh: '蓄勢：起點（x = −1.5）閃起一點紅光，往後颳起一小股反向氣流與塵土', en: 'wind-up: a red glint flares at the start point (x = -1.5) while a small back-draft and some dust kick backward' },
    { t: [.15, .52], zh: '衝刺：一個像劍尖的紅色能量錐（尖端朝前）先一下急衝、再加速衝過整段距離（−1.5 → +1.5），身後拖著紅色速度光帶與地面塵煙，沿路掉下火星', en: 'lunge: a red energy cone shaped like a sword tip (point forward) kicks off and accelerates across the whole dash (-1.5 to +1.5), dragging red speed bands and ground dust, shedding embers along the way' },
    { t: [.52, .66], zh: '命中：到達終點，星爆（8 道細芒＋白熱核心）閃出並收縮，紅光閃＋星芒，地面兩圈衝擊環（紅與塵）急彈擴開，塵團四起', en: 'hit: on arrival a starburst (8 thin rays plus a white-hot core) flashes and collapses, a red flash with a sparkle, two ground shock rings (red and dust) shoot out, dust bursts around' },
    { t: [.52, 1.05], zh: '收尾：光帶熄滅，火星帶阻力與重力往後上方飛散再落下，塵埃落定', en: 'settle: the speed bands go out, embers fly back and up, slow down (drag) and fall under gravity, and the dust clears' },
    { t: [1.05, 1.5], zh: '空（只等下一次技能）', en: 'empty (waiting for the next cast)' },
  ],
  layers: [
    { zh: '能量錐：劍尖形狀的紅色錐體（長 1.05×大小、底部半寬 0.44×大小，尖端朝 +x）：兩側邊緣與中央稜線發亮、內部半透明、尖端白熱、有脈衝沿錐體往後流動，外圍一圈淡紅光暈', en: 'energy cone: a red cone shaped like a sword tip (1.05 x size long, 0.44 x size base half-width, point towards +x): bright outer edges and central ridge, translucent body, white-hot point, pulses running back along it, with a faint red halo around' },
    { zh: '速度光帶：錐體身後一條水平紅色光帶，三條亮線（中央最亮），越靠尾端越淡；命中後迅速熄滅', en: 'speed bands: a horizontal red band behind the cone with three bright lanes (the centre one strongest), fading toward the tail; it goes out quickly after the hit' },
    { zh: '塵煙：起點一小團、沿路每隔幾步一團（隨錐體經過的位置冒出、擴大、淡出），命中點周圍五團', en: 'dust: one puff at the start, one every few steps along the path (rising where the cone passed, swelling and fading) and five around the impact point' },
    { zh: '星爆：命中點一張面向鏡頭的紅光卡，8 道細芒（4 長 4 短交替）＋白熱核心，0.26 秒內收縮', en: 'starburst: a screen-facing red card at the impact point with 8 thin rays (4 long, 4 short alternating) and a white-hot core, collapsing within 0.26 s' },
    { zh: '命中特效與火星：紅色閃光＋星芒、地面兩圈衝擊環（紅、塵）、預設 10 粒火星往後上方噴出，受阻力減速再受重力落下', en: 'hit effects and embers: a red flash plus sparkle, two ground shock rings (red, dust), and 10 embers (default) spraying back and up, slowed by drag and pulled down by gravity' },
  ],
  params: {
    dash: { zh: '衝刺距離', en: 'lunge distance', min: 1, max: 1.8, step: .05, value: 1.5 },
    size: { zh: '能量錐大小', en: 'cone size', min: .75, max: 1.4, step: .05, value: 1 },
    motes: { zh: '火星數量', en: 'ember count', min: 0, max: 20, step: 1, value: 10 },
  },

  draw(p, t) {
    const B = this.palette.blade, DU = this.palette.dust;
    const D = p.param('dash'), SC = p.param('size'), SX = -D, EX = D;
    const T_GO = .15, T_HIT = .52, Z = .55, flat = p.mode === '2d';
    const a = t - T_HIT;
    const puff = (x, y, z, sz, alpha, seed) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(x + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, y + (p.r(seed * 4 + j, 76) - .5) * sz * 1.2, z + (p.r(seed * 4 + j, 77) - .3) * .3, DU, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(x, y, z + .12, sz, DU, { alpha: Math.min(.9, alpha), rough: .6, shadow: false, seed });
    };
    // travel: quick kick, then accelerate to the end point
    const xAt = tau => {
      const u = p.ph(tau, T_GO, T_HIT);
      const k = .14 * p.easeOutCubic(Math.min(1, u / .2)) + .86 * u * u;
      return p.lerp(SX, EX, k);
    };

    // ---------- wind-up: glint at the start, back-draft lines + dust ----------
    if (t < T_GO + .04) {
      const g = p.env(t, 0, .1, .12, .17);
      if (g > .02) {
        p.sparkle(SX, 0, Z, 2.5 + 1.5 * g, B, g);
        p.glow(SX, 0, Z, .22 + .12 * g, B, .5 * g);
        const w = p.ph(t, 0, T_GO);
        for (let k = 0; k < 3; k++) p.line([SX - .15, (k - 1) * .16, Z + (k - 1) * .04], [SX - .15 - .5 * w, (k - 1) * .22, Z + (k - 1) * .05], .05, B, .75 * g, { w1: .02, i1: .15 * g });
        if (w > .3) puff(SX + .05, .06, .08, .1 + .12 * w, .5 * g, 3);
      }
    }

    // ---------- lunge: sword-tip energy cone + speed bands + dust wake + embers ----------
    if (t >= T_GO && t < T_HIT + .24) {
      const flying = t < T_HIT;
      const x = flying ? xAt(t) : EX + .08;
      const uf = p.ph(t, T_GO, T_HIT);
      const fadeOut = flying ? 1 : 1 - p.easeInCubic(p.ph(a, 0, .22));
      // speed band from the start to behind the cone base (it shrinks away after the hit)
      const tailX = flying ? p.lerp(SX, x - .2, .06 + .2 * uf) : p.lerp(SX, EX, p.easeInCubic(p.ph(a, 0, .22)));
      const headX = flying ? x - .3 * SC : EX;
      if (fadeOut > .01 && headX - tailX > .05) {
        const n = 12, envAt = u => (.42 + .58 * u) * (1 - p.smooth(.9, 1, u)) * fadeOut;
        const hlo = [], hhi = [];
        for (let i = 0; i <= n; i++) { const xx = p.lerp(tailX, headX, i / n), hh = .15 * SC; hlo.push([xx, 0, Z - hh]); hhi.push([xx, 0, Z + hh]); }
        p.ribbon(hlo, hhi, (u, v) => .3 * envAt(u) * (1 - Math.abs(v - .5) * 2) * (.75 + .25 * Math.sin(u * 22 - t * 34)), B, 1);
        for (const [dz, hh, kk] of [[0, .05, 1.0], [-.1, .026, .72], [.1, .026, .72]]) {
          const lo = [], hi = [];
          for (let i = 0; i <= n; i++) {
            const q = i / n, xx = p.lerp(tailX, headX, q), w2 = hh * SC * (.55 + .45 * Math.sin(q * Math.PI));
            lo.push([xx, 0, Z + dz * SC - w2]); hi.push([xx, 0, Z + dz * SC + w2]);
          }
          p.ribbon(lo, hi, (u, v) => kk * envAt(u) * (.8 + .55 * Math.pow(Math.max(0, 1 - Math.abs(v - .5) * 2.2), .7)) * (.86 + .14 * Math.sin(u * 30 - t * 42)), B, 1);
        }
      }
      if (flying) {
        // energy cone shaped like a sword tip, point forward (+x)
        const cs = SC * (1 + .04 * Math.sin(t * 36));
        const L = 1.05 * cs, W = .44 * cs, tipX = x + L * .45, n = 12;
        const lo = [], hi = [], hlo = [], hhi = [];
        for (let i = 0; i <= n; i++) {
          const u = i / n, px = tipX - L * u, w2 = W * Math.pow(u, .95);
          lo.push([px, -w2, Z]); hi.push([px, w2, Z]);
          hlo.push([px, -w2 * 1.3, Z]); hhi.push([px, w2 * 1.3, Z]);
        }
        p.ribbon(hlo, hhi, (u, v) => .2 * Math.pow(u, .7) * Math.max(0, 1 - Math.abs(v - .5) * 2) * (1 - p.smooth(.85, 1, u) * .5), B, 1);
        p.ribbon(lo, hi, (u, v) => {
          const edge = Math.pow(Math.max(0, 1 - Math.min(v, 1 - v) * 6), 1.6);
          const ridge = Math.pow(Math.max(0, 1 - Math.abs(v - .5) * 7), 1.5);
          const pulse = Math.pow(Math.max(0, Math.sin((u * 2.6 + t * 16) * Math.PI)), 6) * .42;
          const hot = Math.pow(Math.max(0, 1 - u * 3.4), 1.4) * .55;
          const env = Math.pow(u, .55) * (1 - p.smooth(.86, 1, u) * .5);
          return (0.16 + 0.2 * (1 - u) + Math.max(edge * .95, ridge * .85) + pulse + hot) * env;
        }, B, 1);
        p.sparkle(tipX, 0, Z, 2.2 + 1.2 * uf, B, .95);
        p.light(x + .1, 0, Z, 1.3, B, .42);
      }
    }
    // dust wake along the path + embers dropped behind
    if (t > T_GO && t < 1.02) {
      for (let k = 0; k < 6; k++) {
        const tk = T_GO + .04 + k * .058;
        if (t < tk) break;
        const wu = p.ph(t, tk, tk + .52);
        if (wu >= 1) continue;
        puff(xAt(tk) + .05, .05, .08 + wu * .1, (.11 + .17 * wu) * SC, .62 * (1 - wu), k + 10);
      }
      const nE = Math.round(p.param('motes') * p.density);
      for (let k = 0; k < nE; k++) {
        const ts = T_GO + .04 + p.r(k, 1) * .34, age = t - ts;
        if (age <= 0 || age >= .6) continue;
        const xs = xAt(ts) - .1, back = .7 + p.r(k, 2) * 1.3;
        const ex = xs - p.drag(back, 2.6, age), ez = Z + (p.r(k, 3) - .35) * .35 + (p.r(k, 4) - .2) * 1.1 * age - 2.4 * age * age;
        if (ez < .03) continue;
        const ey = (p.r(k, 5) - .5) * .12 + (p.r(k, 6) - .5) * 1.3 * age;
        p.dot(ex, ey, ez, B, (1 - age / .6) * 1.05, k % 3 ? 1 : 2);
      }
    }

    // ---------- impact at the end point ----------
    if (a >= 0) {
      const fl = Math.pow(1 - p.ph(a, 0, .2), 2);
      if (fl > .03) {
        p.glow(EX, 0, Z + .05, .32 + .32 * fl, B, 1.05 * fl, { pow: 1.7 });
        p.sparkle(EX, 0, Z, 8 + 4 * fl, B, 1.15 * fl);
      }
      // red starburst: 8 thin rays (4 long, 4 short) with a white-hot core, collapsing fast
      if (a < .26) {
        const k = a / .26, size = (1.45 - .35 * p.easeOutCubic(k)) * SC;
        p.card(EX, 0, Z, size, size, (u, v) => {
          const rho = Math.hypot(u, v), ang = Math.atan2(v, u);
          const spikes = Math.pow(Math.abs(Math.cos(ang * 4 + .4)), 26) + Math.pow(Math.abs(Math.cos(ang * 4 + .4 + Math.PI / 4)), 34) * .6;
          const ray = spikes * Math.pow(Math.max(0, 1 - rho), .7);
          const core = Math.pow(Math.max(0, 1 - rho * 4.5), 2) * 1.1;
          return Math.min(1.4, (ray + core) * 1.15);
        }, B, 2.1 * Math.pow(1 - k, .8));
      }
      // ground shock rings: red + dust
      for (let i = 0; i < 2; i++) {
        const ra = a - i * .05;
        if (ra > 0 && ra < .55) {
          const k = ra / .52, rr = .3 + p.easeOutExpo(k) * (1.0 + i * .18) * SC;
          p.ring(EX, 0, .04, rr, .14 * Math.pow(1 - k, 1.5) + .02, i ? DU : B, (1 - k * .85) * (i ? .85 : 1.05));
        }
      }
      // dust burst
      for (let k = 0; k < 5; k++) {
        const u = p.ph(a, k * .02, .7 + k * .04);
        if (u <= 0 || u >= 1) continue;
        const ang = k / 5 * p.TAU + .5, out = .12 + p.easeOutExpo(u) * .55 * SC;
        puff(EX + Math.cos(ang) * out * .8, Math.sin(ang) * out * .7, .12 + u * .3, (.14 + .2 * u) * SC, .68 * (1 - u), k + 40);
      }
      // embers spraying back and up
      const nS = Math.round(p.param('motes') * p.density);
      for (let k = 0; k < nS; k++) {
        const age = a - p.r(k, 20) * .04, life = .4 + p.r(k, 21) * .3;
        if (age <= 0 || age >= life) continue;
        const vx = -(1.2 + p.r(k, 22) * 2.2), vy = (p.r(k, 23) - .5) * 2.6, vz = 1.4 + p.r(k, 24) * 2.2;
        const d = p.drag(1, 2.4, age), d2 = p.drag(1, 2.4, Math.max(0, age - .04));
        const ex = EX + vx * d, ey = vy * age * .8, ez = .45 + vz * age - 4.6 * age * age;
        if (ez < .03) continue;
        const pz = .45 + vz * (age - .04) - 4.6 * (age - .04) * (age - .04);
        p.line([ex, ey, ez], [EX + vx * d2, vy * (age - .04) * .8, Math.max(.03, pz)], .06, B, (1 - age / life) * 1.05, { w1: .025, i1: .3 });
      }
      p.light(EX, 0, Z, 1.7 * SC, B, Math.min(1.05, .9 * fl + .22 * (1 - p.ph(a, 0, .9))));
    }
  },
});
