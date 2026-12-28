// Roca Arrancada / Stone Throw — original effect: cracks the ground, rips a boulder out of it and hurls it forward
PXFX.define({
  id: 'stone-throw',
  loop: 2.9,
  beats: [
    { t: .05, kind: 'cast', power: .45 },
    { t: .48, kind: 'cast', power: .8 },
    { t: 1.62, kind: 'hit', power: 1 },
  ],
  view: { r: 2.75, h: 2.6, z: .85 },
  stage: { ground: 'dirt', tiles: true },
  palette: {
    rock: ['#1f1a24', '#332c3a', '#4d4352', '#6b5f68', '#8f817f', '#b9aaa0'],
    hole: ['#140e11', '#1e1518', '#281c1c', '#342522', '#402e28'],
    dust: ['#96897a', '#b3a593', '#d0c3ac', '#ece1cc'],
    shine: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
  },
  timeline: [
    { t: [0, .45], zh: '地面裂開：一塊帶尖刺的鋸齒狀暗色凹痕由中心往外張開（先快後慢），邊緣透出微弱琥珀光，塵土與小碎石彈起', en: 'the ground cracks: a dark jagged splat with radial spikes opens from the centre fast then slow, its rim glowing faint amber, dust and small pebbles hop up' },
    { t: [.45, .86], zh: '拔出：凹痕彈大一下變成坑洞（周圍碎石板翻起），一塊大岩石從洞裡彈出、衝過頭再回穩，停在洞上方；一圈塵土炸開，碎石沿拋物線飛起再落下', en: 'rip out: the crater pops wider into a hole (broken slabs tilt up around it), a big boulder pops out with overshoot and settles hovering above; a ring of dust bursts out and pebbles fly up and fall back' },
    { t: [.86, 1.16], zh: '蓄力：岩石懸在洞口微微起伏，洞裡的琥珀色光點被吸進岩石，坑洞邊緣與岩石周圍的微光變亮；投擲前岩石往後一收', en: 'charge: the boulder hovers and bobs, amber motes are pulled from the hole into it, the glow on the crater rim and around the rock brightens; just before the throw the rock pulls back' },
    { t: [1.16, 1.62], zh: '投擲：岩石先一下急衝，之後加速沿弧線飛向目標，身後拖著塵霧、掉下碎屑', en: 'throw: the rock kicks off fast, then accelerates along an arc to the target, leaving dust puffs and dropping grit behind it' },
    { t: [1.62, 2.3], zh: '命中：煙塵閃光＋星芒，地面兩圈衝擊環急彈而出，岩石炸成碎石帶重力彈跳，塵團向外翻滾擴散，落點炸出同一種鋸齒凹痕', en: 'hit: dust flash with a sparkle, two ground shock rings shoot out, the boulder bursts into debris chunks that bounce under gravity, dust puffs roll outward, and the same jagged crater is stamped at the impact point' },
    { t: [2.3, 2.9], zh: '收尾：塵埃落定，落點的凹痕與原地的坑洞一起淡出', en: 'settle: the dust clears and the impact crater and the origin hole fade out together' },
  ],
  layers: [
    { zh: '凹痕（起點與落點共用同一形狀）：帶放射尖刺的鋸齒狀暗色貼花（中心最暗、邊緣較亮）＋一圈受光的碎裂邊緣；起點的凹痕由中心花 0.4 秒張開，拔出時彈大，蓄力時邊緣發出琥珀光', en: 'crater (same silhouette at origin and target): dark jagged splat with radial spikes (darkest at the centre, lighter at the edge) plus a lit chipped rim; at the origin it opens from the centre over 0.4 s, pops wider on the rip and its rim glows amber while charging' },
    { zh: '碎石板：起點凹痕周圍 7 塊翻起的低多邊形石板，在拔出時彈起', en: 'slabs: 7 tilted low-poly dirt slabs around the origin crater that pop up during the rip' },
    { zh: '岩石：低多邊形主岩（半徑 0.44×岩石大小）＋3 塊環繞的小岩塊，投擲時小岩塊繞著中心翻轉；地面有一塊跟著高度縮小的陰影', en: 'boulder: low-poly main rock (radius 0.44 x rock size) plus 3 small attached rocks orbiting it in flight; a ground shadow shrinks as it rises' },
    { zh: '塵土與粒子：拔出時一圈塵團與 10 粒拋物線小碎石；蓄力時 14 個琥珀色光點從坑洞被吸進岩石；投擲時沿路留下塵霧與 8 粒掉落的碎屑', en: 'dust and particles: a ring of dust puffs and 10 lobbed pebbles on the rip; 14 amber motes pulled from the hole into the rock while charging; dust puffs and 8 falling grit specks along the flight path' },
    { zh: '命中：閃光＋星芒、兩圈地面衝擊環、帶重力與一次彈跳的碎石（預設 24 塊）、8 團擴散塵霧、落點的鋸齒凹痕', en: 'hit: flash and sparkle, two ground shock rings, gravity debris chunks with one bounce (24 by default), 8 expanding dust puffs, and the jagged crater at the landing point' },
  ],
  params: {
    rockSize: { zh: '岩石大小', en: 'rock size', min: .7, max: 1.4, step: .05, value: 1.4 },
    distance: { zh: '投擲距離', en: 'throw distance', min: 1.2, max: 2.1, step: .05, value: 1.75 },
    debris: { zh: '碎石數量', en: 'debris count', min: 0, max: 24, step: 1, value: 24 },
    cracks: { zh: '裂縫數量', en: 'crack count', min: 3, max: 9, step: 1, value: 6 },
  },

  draw(p, t) {
    const P = this.palette, RK = P.rock, HL = P.hole, DU = P.dust, SH = P.shine, TAU = p.TAU;
    const R = .44 * p.param('rockSize'), HX = p.param('distance'), H0 = -.85;
    const T_CR = .02, T_RIP = .45, T_HOLD = .86, T_THROW = 1.16, T_HIT = 1.62, T_FADE = 2.42, END = 2.86;
    const fade = 1 - p.easeInCubic(p.ph(t, T_FADE, END));
    if (fade <= 0) return;
    const flat = p.mode === '2d';

    // ---------- crater silhouette shared by the origin hole and the impact crater ----------
    const NC = Math.max(3, Math.round(p.param('cracks')));
    // jagged dark splat with NC radial spikes; sc = overall scale (1 = impact crater size)
    const crater = (a, sc) => sc * (.36 + .07 * Math.sin(a * 4 + .7) + .045 * Math.sin(a * 7 + 1.9) + .46 * Math.pow(Math.max(0, Math.cos(a * NC + .35)), 6));
    const cg = p.env(t, .12, .5, 1.06, 1.42) * fade;                 // amber charge glow envelope
    const fk = cg * (.8 + .2 * Math.sin(t * 24));

    // ---------- origin crater (opens, then pops wider when the rock is ripped out) ----------
    const openG = .62 * p.easeOutCubic(p.ph(t, T_CR, T_CR + .4)) + .66 * p.easeOutBack(p.ph(t, T_RIP - .03, T_RIP + .2), 1.4);
    if (openG > .02) {
      const big = 1.3 * openG;
      p.decal(H0, 0, .012, Math.max(.2, big + .08), (x, y, rho, ang) => {
        const rm = crater(ang, openG);
        if (rho > rm) return 0;
        return .16 + .66 * Math.pow(rho / rm, 2.3);
      }, HL, fade);
      p.decal(H0, 0, .014, Math.max(.2, big + .12), (x, y, rho, ang) => {
        const d = rho - crater(ang, openG);
        if (d < -.02 || d > .09) return 0;
        return .95 - Math.abs(d - .02) * 6;
      }, RK, 1.15 * fade);
      // amber glow seeping out of the crater rim while charging
      if (fk > .03) p.decal(H0, 0, .016, Math.max(.2, big + .1), (x, y, rho, ang) => {
        const d = rho - crater(ang, openG);
        return d > -.035 && d < .06 ? .9 - Math.abs(d - .012) * 9 : 0;
      }, SH, .7 * fk);
    }

    // ---------- broken slabs around the rim ----------
    const NS = 7, rs = .8 + .2 * p.param('rockSize');
    for (let k = 0; k < NS; k++) {
      const a = k / NS * TAU + .35 + (p.r(k, 30) - .5) * .3, rad = .62 + p.r(k, 31) * .16;
      const sx = H0 + Math.cos(a) * rad, sy = Math.sin(a) * rad;
      const b = t - (T_RIP + .02 + k * .02);
      if (b < 0) continue;
      const lift = (.1 + p.r(k, 32) * .2) * p.easeOutBack(p.ph(b, 0, .16), 2.2) + .03 * Math.sin(b * 6 + k);
      const sr = (.13 + p.r(k, 33) * .08) * rs;
      p.rock(sx, sy, lift + sr * .4, sr, RK, k * 13 + 5, { alpha: fade });
    }

    // ---------- rip dust ring + pebbles ----------
    if (t > T_RIP && t < T_RIP + 1.3) for (let k = 0; k < 8; k++) {
      const u = p.ph(t, T_RIP + k * .015, T_RIP + .75 + k * .02);
      if (u <= 0 || u >= 1) continue;
      const ang = k / 8 * TAU + .3, out = .48 + p.easeOutExpo(u) * .6;
      const dx = H0 + Math.cos(ang) * out, dy = Math.sin(ang) * out * .9, z = .1 + u * .45, sz = .17 + u * .3;
      if (flat) { for (let j = 0; j < 6; j++) p.dot(dx + (p.r(k * 6 + j, 70) - .5) * sz * 2.4, dy + (p.r(k * 6 + j, 71) - .5) * sz * 1.2, z + (p.r(k * 6 + j, 72) - .3) * .25, DU, .95 * (1 - u), j % 2 ? 1 : 2); }
      else p.ball(dx, dy, z, sz + .04, DU, { alpha: .68 * (1 - u), rough: .6, shadow: false, seed: k });
    }
    if (t > T_RIP && t < T_RIP + .95) for (let k = 0; k < 10; k++) {
      const a = t - (T_RIP + p.r(k, 40) * .09);
      if (a <= 0 || a >= .8) continue;
      const ang = p.r(k, 41) * TAU, sp = 1.2 + p.r(k, 42) * 2.2, vz = 2 + p.r(k, 43) * 2.2;
      const d = p.drag(sp, 3, a), z = .1 + vz * a - 5.5 * a * a;
      if (z < .03) continue;
      p.dot(H0 + Math.cos(ang) * (.35 + d), Math.sin(ang) * (.35 + d) * .8, z, RK, .9, k % 3 ? 1 : 2);
    }

    // ---------- boulder kinematics ----------
    let bx = H0, bz = 0, spin = 0, bvis = false;
    if (t >= T_RIP && t < T_HIT) {
      bvis = true;
      if (t < T_THROW) {
        const ur = p.ph(t, T_RIP, T_HOLD);
        bz = p.lerp(-.25, 1.26, p.easeOutBack(ur, 1.5));
        if (ur >= 1) bz = 1.26 + .05 * Math.sin((t - T_HOLD) * 5.2);
        bx = H0 - .14 * p.easeInCubic(p.ph(t, 1.0, T_THROW));
        spin = (t - T_RIP) * 2.2;
      } else {
        const u2 = p.ph(t, T_THROW, T_HIT);
        const k = .16 * p.easeOutCubic(Math.min(1, u2 / .2)) + .84 * p.easeInCubic(u2);
        bx = p.lerp(H0 - .14, HX, k);
        bz = p.lerp(1.26, .42, k) + Math.sin(k * Math.PI) * .46;
        spin = (T_THROW - T_RIP) * 2.2 + u2 * 9;
      }
    }

    // ---------- amber motes drawn into the boulder while charging ----------
    if (t > T_HOLD - .1 && t < T_THROW + .04) for (let k = 0; k < 14; k++) {
      const u = ((t - (T_HOLD - .1)) * 2.5 + p.r(k, 50)) % 1, a = p.r(k, 51) * TAU, r0 = .45 + p.r(k, 52) * .35;
      const q = p.easeInCubic(u);
      p.dot(p.lerp(H0 + Math.cos(a) * r0, bx, q), p.lerp(Math.sin(a) * r0, 0, q), p.lerp(.05, bz, q), SH, .3 + .7 * u, k % 3 ? 1 : 2);
    }

    // ---------- boulder, shadow, trail ----------
    if (bvis) {
      p.shadow(bx, 0, 0, R * .78 * (1 - .28 * p.clamp(bz / 1.5, 0, 1)), .85);
      p.rock(bx, 0, bz, R * 1.12, RK, 7);
      for (let j = 0; j < 3; j++) {
        const a = spin + j * TAU / 3 + .6;
        p.rock(bx + Math.cos(a) * R * .68, Math.sin(a) * R * .42, bz + Math.sin(a) * R * .5, R * (.3 + .06 * j), RK, 11 + j * 4, { shadow: false });
      }
      if (fk > .03) p.glow(bx, 0, bz, R * .98, SH, .16 * fk, { pow: 2.2 });
    }
    if (t >= T_THROW && t < T_HIT + .16) {
      const posAt = tt => {
        const u2 = p.ph(tt, T_THROW, T_HIT);
        const k = .16 * p.easeOutCubic(Math.min(1, u2 / .2)) + .84 * p.easeInCubic(u2);
        return [p.lerp(H0 - .14, HX, k), p.lerp(1.26, .42, k) + Math.sin(k * Math.PI) * .46];
      };
      for (let j = 1; j <= 4; j++) {
        const tp = t - j * .04;
        if (tp < T_THROW) break;
        const [x, z] = posAt(tp), f = 1 - j / 5.2;
        if (flat) { for (let q = 0; q < 3; q++) p.dot(x - .05 + (p.r(j * 3 + q, 90) - .5) * R * 1.6, (p.r(j * 3 + q, 91) - .5) * R * 1.2, z + (p.r(j * 3 + q, 92) - .5) * R * 1.4, DU, .9 * f, 2); }
        else p.ball(x, 0, z, R * (.52 + j * .1), DU, { alpha: .58 * f, rough: .65, shadow: false, seed: j + 3 });
      }
      for (let j = 1; j <= 3; j++) {
        const tp = t - j * .028;
        if (tp < T_THROW) break;
        const [x0, z0] = posAt(tp), [x1, z1] = posAt(t - (j - 1) * .028), f = 1 - j / 4;
        p.line([x0, 0, z0], [x1, 0, z1], .16, DU, .8 * f, { w1: .05, i1: .2 * f });
      }
    }
    if (t > T_THROW && t < T_HIT + .72) for (let k = 0; k < 8; k++) {
      const born = T_THROW + p.r(k, 60) * .36, a = t - born;
      if (a <= 0 || a > .72) continue;
      const u2 = p.ph(born, T_THROW, T_HIT), kb = .16 * p.easeOutCubic(Math.min(1, u2 / .2)) + .84 * p.easeInCubic(u2);
      const x0 = p.lerp(H0 - .14, HX, kb) - .1;
      const z0 = p.lerp(1.26, .42, kb) + Math.sin(kb * Math.PI) * .46 + (p.r(k, 61) - .5) * .3;
      const z = z0 - 3.8 * a * a;
      if (z <= .03) continue;
      p.dot(x0 + (p.r(k, 62) - .5) * .5 * a, (p.r(k, 63) - .5) * .5 * a, z, RK, .85, 1);
    }

    // ---------- impact ----------
    const ia = t - T_HIT;
    if (ia >= 0) {
      const f = Math.pow(1 - p.ph(ia, 0, .2), 2);
      p.glow(HX, 0, .4, .3 + .28 * f, SH, .9 * f, { pow: 1.8 });
      if (f > .05) p.sparkle(HX, 0, .5, 9, SH, f * 1.15);
      for (let i = 0; i < 2; i++) {
        const ra = ia - i * .06;
        if (ra > 0 && ra < .62) {
          const k = ra / .6, rr = .3 + p.easeOutExpo(k) * (1.25 + i * .25);
          p.ring(HX, 0, .04, rr, .16 * Math.pow(1 - k, 1.5) + .02, i ? SH : DU, (1 - k * .85) * (i ? .55 : 1.05));
        }
      }
      // dust cloud
      const ND = 8;
      for (let k = 0; k < ND; k++) {
        const u = p.ph(ia, k * .015, .88 + k * .035);
        if (u <= 0 || u >= 1) continue;
        const ang = k / ND * TAU + .4, out = p.easeOutExpo(u);
        const dx = HX + Math.cos(ang) * (.1 + out * .75), dy = Math.sin(ang) * (.1 + out * .75);
        const z = .14 + u * .62, sz = .22 + u * .52;
        if (flat) { for (let j = 0; j < 8; j++) p.dot(dx + (p.r(k * 8 + j, 80) - .5) * sz * 2.2, dy + (p.r(k * 8 + j, 81) - .5) * sz * 1.1, z + (p.r(k * 8 + j, 82) - .3) * .35, DU, 1.05 * (1 - u), j % 2 ? 1 : 2); }
        else p.ball(dx, dy, z, sz, DU, { alpha: .8 * (1 - u * u), rough: .6, shadow: false, seed: k + 20 });
      }
      // debris chunks with one bounce
      const nD = Math.round(p.param('debris') * p.density);
      for (let k = 0; k < nD; k++) {
        if (ia > 1.05) continue;
        const ang = p.r(k, 20) * TAU, sp = 1.5 + p.r(k, 21) * 2.6, vz = 2 + p.r(k, 22) * 2.8, g = 7;
        const vx = Math.cos(ang) * sp * .9 + .8, vy = Math.sin(ang) * sp * .8;
        let tt = ia, x = HX + vx * tt, y = vy * tt, z = .45 + vz * tt - g * tt * tt * .5;
        const land = (vz + Math.sqrt(vz * vz + 2 * g * .45)) / g;
        if (tt > land) { const b = tt - land; x = HX + vx * land + vx * .4 * b; y = vy * land + vy * .4 * b; z = Math.max(0, vz * .3 * b - g * b * b * .5); }
        p.rock(x, y, z + .08, (.09 + p.r(k, 23) * .09) * (.7 + .3 * p.param('rockSize')), RK, k * 11 + 3, { shadow: ia > .2 });
      }
      // crater decal
      const cgrow = p.easeOutCubic(p.ph(ia, 0, .14)), cfade = 1 - p.easeInCubic(p.ph(t, 2.3, 2.8));
      if (cgrow > .02 && cfade > .02) {
        p.decal(HX, 0, .013, 1.05 * cgrow + .08, (x, y, rho, ang) => {
          const rm = crater(ang, cgrow);
          return rho > rm ? 0 : .16 + .64 * Math.pow(rho / rm, 2.3);
        }, HL, cfade);
        p.decal(HX, 0, .015, 1.05 * cgrow + .12, (x, y, rho, ang) => {
          const d = rho - crater(ang, cgrow);
          return d < -.02 || d > .085 ? 0 : .9 - Math.abs(d - .015) * 6;
        }, RK, 1.05 * cfade);
      }
    }

    // ---------- ground light ----------
    if (cg > .02) p.light(H0, 0, .3, 1.7, SH, .5 * cg);
    p.light(HX, 0, .3, 2.2, SH, ia >= 0 ? (.9 * Math.pow(1 - p.ph(ia, 0, .2), 2) + .22 * (1 - p.ph(ia, 0, 1.1))) : 0);
  },
});
