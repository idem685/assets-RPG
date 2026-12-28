// Terremoto / Earthquake — original earth R (ultimate): the ground cracks and shakes around the enemy, rock spikes burst out in a ring, launch themselves into it, and the impact erupts in a rock spire, shock rings and falling debris
PXFX.define({
  id: 'earthquake',
  loop: 4.6,
  beats: [
    { t: .06, kind: 'cast', power: .6 },
    { t: 1.05, kind: 'hit', power: 1.05 },
    { t: 1.6, kind: 'pulse', power: .5 },
    { t: 2.35, kind: 'hit', power: 1.6 },
    { t: 2.6, kind: 'pulse', power: .7 },
  ],
  view: { r: 2.9, h: 3.0, z: .85 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    rock: ['#4a3428', '#7a5a3a', '#a9814f', '#d0a86c', '#edd09a', '#fff3d2'],
    hole: ['#140e11', '#1e1518', '#281c1c', '#342522', '#402e28'],
    dust: ['#96897a', '#b3a593', '#d0c3ac', '#ece1cc'],
    shine: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
  },
  timeline: [
    { t: [0, 1.05], zh: '大地震動：以敵人為中心裂開一圈更大的鋸齒裂環（半徑 1.7×大小）與內外放射裂縫，先快後慢；裂環裡透出琥珀光並持續抖動，小碎石在地面亂跳，裂縫不斷冒出小塵團，地面琥珀光越來越亮', en: 'the ground shakes: a bigger jagged crack ring (radius 1.7 x size) with inward and outward radial cracks tears open around the enemy, fast then slow; the ring glows amber inside and keeps jittering, pebbles hop everywhere, dust puffs keep rising from the cracks and the amber light on the ground grows' },
    { t: [1.05, 1.78], zh: '破土：一圈高低交錯的尖銳岩柱同時破土彈出（粗大岩柱夾著矮岩柱），根部塵團四起、一圈塵環與一圈細琥珀環彈開；岩柱持續顫抖，裂環琥珀光達到最亮', en: 'burst out: a ring of sharp rock columns erupts together (huge pillars mixed with short spikes), dust bursts at their bases and a dust ring plus a thin amber ring shoot out; the columns keep trembling while the amber crack glow peaks' },
    { t: [1.78, 2.35], zh: '齊射：岩柱一根根拔地而起（先急後加速），轉向敵人、拖著塵尾與速度線一起射向中心', en: 'volley: the columns tear off the ground one after another (quick kick, then accelerating), turn to point at the enemy and rocket into the centre trailing dust and speed lines' },
    { t: [2.35, 3.2], zh: '重擊：中心大閃光＋星芒，半空兩道光環與四圈地面衝擊環（塵、琥珀、塵、琥珀）接連擴開；煙塵向四周翻滾並衝起一道高塵柱；一根巨大的岩石尖塔在中心破土而出（超出再回穩），兩根較小的尖石分列兩旁；預設 24 塊碎石帶重力彈跳，之後還有碎石從天而降；中心壓上更大的鋸齒撞擊坑', en: 'impact: a big central flash with sparkles, two mid-air halos and four ground shock rings (dust, amber, dust, amber) expanding in sequence; dust rolls outward and a tall dust plume shoots up; a giant rock spire erupts from the centre (overshoot then settle) flanked by two smaller shards; 24 debris chunks bounce under gravity and more rocks rain down from the sky; a larger jagged crater is stamped at the centre' },
    { t: [3.2, 4.6], zh: '收尾：岩塔沉回地下並冒起塵煙，落石停了下來，撞擊坑、外圈裂環、餘塵與殘留碎石依次淡出', en: 'settle: the spire sinks back into the ground with a puff of dust, the rock rain stops, and the crater, the outer crack ring, the leftover dust and debris fade away in turn' },
  ],
  layers: [
    { zh: '地面裂痕：以敵人為中心的鋸齒裂環（半徑 1.7×大小）＋每根岩柱對應一條向外的放射裂縫與內側短裂縫，深色貼花整體以 30Hz 抖動；裂環內側的琥珀光在破土時最亮，重擊瞬間再次閃亮', en: 'ground cracks: a jagged crack ring around the enemy (radius 1.7 x size) plus one outward radial crack per rock column and short inner cracks, all as dark decals jittering at 30 Hz; the amber glow inside the ring peaks when the columns burst out and flashes again on the impact' },
    { zh: '震動：14 粒小碎石到處亂跳、6 處裂縫持續冒塵團、地面琥珀光漸亮', en: 'rumble: 14 pebbles hop everywhere, 6 cracks keep puffing dust, and the amber ground light brightens' },
    { zh: '岩柱：一圈 12 根實心低多邊形岩石柱（每三根一根粗大、其餘高低交錯），破土時由根部長出並顫抖，之後拔起、轉向敵人、加速射向中心並拖出塵尾與速度線', en: 'columns: a ring of 12 solid low-poly rock columns (every third one huge, the rest alternating tall and short) that grow from their bases trembling, then tear off, turn toward the enemy, accelerate into the centre and drag dust trails and speed lines' },
    { zh: '重擊：中心雙層閃光＋星芒、兩道半空光環、四圈地面衝擊環（塵／琥珀交替）、14 團向外翻滾的大塵霧、往上衝的 7 段高塵柱', en: 'impact: double central flash with sparkles, two mid-air halos, four ground shock rings (alternating dust and amber), 14 big dust puffs rolling outward, and a 7-segment tall dust plume shooting upward' },
    { zh: '岩塔與碎石：中心一根巨大岩石尖塔（兩旁各一根小尖石）以 ease-out-back 衝出再回穩、最後加速沉回地下；預設 24 塊帶重力與一次彈跳的碎石，外加 10 顆從天而降的落石與落地塵團；地面壓上更大的鋸齒撞擊坑', en: 'spire and debris: a giant central rock spire (with two smaller shards beside it) erupts with ease-out-back overshoot, settles, then sinks back accelerating; 24 debris chunks with gravity and one bounce by default, plus 10 rocks raining from the sky with landing dust puffs; a larger jagged crater is stamped on the ground' },
  ],
  params: {
    rocks: { zh: '岩石數量', en: 'rock count', min: 8, max: 16, step: 1, value: 12 },
    size: { zh: '大小', en: 'size', min: .75, max: 1.4, step: .05, value: 1 },
    debris: { zh: '碎石數量', en: 'debris count', min: 0, max: 36, step: 1, value: 24 },
    rumble: { zh: '震動強度', en: 'rumble strength', min: 0, max: 2, step: .1, value: 1 },
  },

  draw(p, t) {
    const P = this.palette, RK = P.rock, HL = P.hole, DU = P.dust, SH = P.shine, TAU = p.TAU;
    const N = Math.max(8, Math.round(p.param('rocks'))), SZ = p.param('size'), RUM = p.param('rumble');
    const T_E1 = 1.05, T_LAUNCH = 1.78, T_IMPACT = 2.35, T_SPIRE0 = 2.44, T_SPIRE1 = 3.18, T_FADE = 3.72, END = 4.58;
    const flat = p.mode === '2d';
    const fade = 1 - p.easeInCubic(p.ph(t, T_FADE, END));
    if (fade <= 0) return;
    const R0 = 1.7 * SZ;                                 // radius of the crack ring / column bases
    const ia = t - T_IMPACT;

    // ground jitter while the quake rumbles
    const jAmp = .04 * RUM * Math.max(p.env(t, 0, .12, 2.3, 2.75), .7 * p.env(t, T_IMPACT, T_IMPACT + .05, 2.95, 3.35));
    const jf = Math.floor(t * 30);
    const jx = (p.r(jf, 71) - .5) * 2 * jAmp, jy = (p.r(jf, 72) - .5) * 2 * jAmp;
    const puff = (x, y, z, sz, alpha, seed) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(x + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, y + (p.r(seed * 4 + j, 76) - .5) * sz * 1.2, z + (p.r(seed * 4 + j, 77) - .3) * .3, DU, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(x, y, z, sz, DU, { alpha: Math.min(.9, alpha), rough: .6, shadow: false, seed });
    };

    // ---------- ground cracks: wide ring + radial cracks around the enemy ----------
    const reach = R0 * 1.55 * p.easeOutExpo(p.ph(t, .02, .62)), cgrow = p.easeOutCubic(p.ph(t, .02, .55));
    const ringR = a => R0 * (1 + .06 * Math.sin(a * 6 + 1.3) + .04 * Math.sin(a * 11 + .4));
    if (cgrow > .02) {
      p.decal(jx, jy, .012, R0 * 1.62, (x, y, rho, ang) => {
        if (rho > reach) return 0;
        let v = 0;
        const rr = ringR(ang), dw = rho - rr, jw = .06 + .028 * Math.sin(ang * 9 + rho * 6);
        if (Math.abs(dw) < jw) v = .95 - Math.abs(dw) / jw * .45;
        const sN = TAU / N;
        // outer radial cracks, one per column
        const a1 = ((ang - .3) % sN + sN) % sN, d1 = Math.min(a1, sN - a1);
        if (rho > rr * .95 && rho < rr * 1.52) {
          const f = (rho - rr * .95) / (rr * .57);
          if (rho * Math.sin(d1) < .085 * (1 - f * .72)) v = Math.max(v, .88 * (1 - f * .75));
        }
        // short inner cracks pointing at the enemy
        const a2 = ((ang - .3 - sN / 2) % sN + sN) % sN, d2 = Math.min(a2, sN - a2);
        if (rho > rr * .48 && rho < rr * .94) {
          const f = (rho - rr * .48) / (rr * .46);
          if (rho * Math.sin(d2) < .06 * (1 - f * .6)) v = Math.max(v, .72 * (1 - f * .7));
        }
        return v * cgrow;
      }, HL, fade);
      // amber glow inside the ring crack: builds up, peaks as the columns burst, flashes again on the impact
      const gj = (p.env(t, .12, .85, T_LAUNCH + .15, T_LAUNCH + .6) + (ia >= 0 ? 1.1 * Math.pow(1 - p.ph(ia, 0, .6), 2) : 0)) * (.8 + .2 * Math.sin(t * 22)) * fade;
      if (gj > .03) p.decal(jx, jy, .013, R0 * 1.22, (x, y, rho, ang) => {
        if (rho > reach * .86) return 0;
        const dw = Math.abs(rho - ringR(ang)), jw = .05;
        return dw < jw ? 1.05 - dw / jw * .35 : 0;
      }, SH, Math.min(1.3, gj * 1.15));
    }

    // ---------- rumble: hopping pebbles and dust jets from the cracks ----------
    if (RUM > .05 && t < 2.6) {
      const vis = p.env(t, .05, .2, 2.3, 2.65);
      if (vis > .03) {
        const nP = Math.round(16 * RUM * p.density);
        for (let k = 0; k < nP; k++) {
          const per = .55 + p.r(k, 3) * .5, a = (t + p.r(k, 4) * per) % per;
          const ang = p.r(k, 5) * TAU, rr = R0 * (.4 + .85 * p.r(k, 6));
          const vz = 1.4 + p.r(k, 7) * 1.7, z = .04 + vz * a - 5.5 * a * a;
          if (z < .03) continue;
          p.rock(Math.cos(ang) * rr + jx, Math.sin(ang) * rr + jy, z, .055 + p.r(k, 8) * .045, RK, k * 7 + 5, { shadow: false, alpha: vis });
        }
        const nJ = Math.round(8 * RUM * p.density);
        for (let k = 0; k < nJ; k++) {
          const per = .95, u = ((t - .1) / per + p.r(k, 9)) % 1;
          if (t < .1) continue;
          const ang = k * 1.7 + .5, rr = ringR(ang);
          puff(Math.cos(ang) * rr + jx, Math.sin(ang) * rr + jy, .1 + u * .45, .11 + u * .22, .5 * (1 - u) * vis, k + 3);
        }
      }
    }

    // ---------- rock columns: burst out of the ring, tremble, then launch themselves into the enemy ----------
    for (let k = 0; k < N; k++) {
      const a = k / N * TAU + .3 + (p.r(k, 1) - .5) * .16;
      const rad = R0 * (.93 + .18 * p.r(k, 2));
      const bx = Math.cos(a) * rad, by = Math.sin(a) * rad;
      const huge = k % 3 === 0, small = k % 2 === 1 && !huge;
      const L = (huge ? 1.55 : small ? .85 : 1.15) * (1 + .18 * p.r(k, 3)) * SZ;
      const W = (huge ? .62 : small ? .34 : .46) * SZ;
      const tg = T_E1 + k * .02, tl = T_LAUNCH + k * .014, ti = T_IMPACT + k * .008;
      if (t < tg) continue;
      if (t < tl) {
        const s = Math.max(0, Math.min(1.13, p.easeOutBack(p.ph(t, tg, tg + .2), 2.0)));
        if (s < .03) continue;
        const wob = 1 + .055 * Math.sin(t * 27 + k * 2.1) * p.env(t, tg + .14, tg + .24, tl - .03, tl + .04);
        const Lg = L * s * wob, Wg = W * Math.min(1, .35 + .65 * s);
        let dx = Math.cos(a) * .22, dy = Math.sin(a) * .22, dz = .97;
        const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
        const back = .5;
        const cx = bx + dx * Lg * back, cy = by + dy * Lg * back, cz = .02 + dz * Lg * back;
        p.shard(cx, cy, cz, Lg, Wg, [dx, dy, dz], RK, { back, sides: small ? 4 : 5, spin: a * 1.3 + .2 * Math.sin(t * 3 + k), lit: .08 });
        const u = p.ph(t, tg, tg + .55);
        if (u > 0 && u < 1) puff(bx + Math.cos(a) * .24 * p.easeOutExpo(u), by + Math.sin(a) * .24 * p.easeOutExpo(u), .12 + u * .36, .16 + .26 * u, .72 * (1 - u), k + 20);
      } else {
        const u = p.ph(t, tl, ti);
        if (u >= 1) continue;
        const kf = .1 * p.easeOutCubic(Math.min(1, u / .18)) + .9 * Math.pow(u, 2.1);
        const sdir = [Math.cos(a) * .22, Math.sin(a) * .22, .97];
        const sl = Math.hypot(sdir[0], sdir[1], sdir[2]); sdir[0] /= sl; sdir[1] /= sl; sdir[2] /= sl;
        const sx = bx + sdir[0] * L * .5, sy = by + sdir[1] * L * .5, sz = .02 + sdir[2] * L * .5;
        const tx = -Math.cos(a) * .35, ty = -Math.sin(a) * .35, tz = .42;
        const pos = f => [p.lerp(sx, tx, f), p.lerp(sy, ty, f), p.lerp(sz, tz, f) + Math.sin(f * Math.PI) * .26];
        const cur = pos(kf);
        const turn = Math.min(1, u * 2.2);
        const tdir = [-Math.cos(a), -Math.sin(a), -.12], tl2 = Math.hypot(tdir[0], tdir[1], tdir[2]);
        let dx = p.lerp(sdir[0], tdir[0] / tl2, turn), dy = p.lerp(sdir[1], tdir[1] / tl2, turn), dz = p.lerp(sdir[2], tdir[2] / tl2, turn);
        const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
        p.shard(cur[0], cur[1], cur[2], L, W, [dx, dy, dz], RK, { back: .5, sides: small ? 4 : 5, spin: a * 1.3 + u * 7, lit: .08, shadow: false });
        // dust trail + speed line at previous positions
        for (let j = 1; j <= 3; j++) {
          const uj = Math.max(0, u - j * .075), kfj = .1 * p.easeOutCubic(Math.min(1, uj / .18)) + .9 * Math.pow(uj, 2.1);
          const q = pos(kfj), f = 1 - j / 4.2;
          if (flat) p.dot(q[0], q[1], q[2], DU, .55 * f, 2);
          else p.ball(q[0], q[1], q[2], .13 + j * .045, DU, { alpha: .45 * f, rough: .6, shadow: false, seed: k * 3 + j });
        }
        const pv = pos(Math.max(0, kf - .06));
        p.line(pv, cur, .12 * SZ, DU, .55, { w1: .04, i1: .2 });
      }
    }

    // ---------- impact ----------
    if (ia >= 0) {
      // central flash + sparkles
      const f = Math.pow(1 - p.ph(ia, 0, .26), 2);
      if (f > .03) {
        p.glow(0, 0, .45, .55 + .70 * f, SH, 1.25 * f, { pow: 1.7 });
        p.glow(0, 0, .45, .45 + .5 * f, DU, 1.0 * f, { pow: 1.8 });
        p.sparkle(0, 0, .55, 13, SH, f * 1.25);
        p.sparkle(0, 0, .5, 7, DU, f * .9);
      }
      // mid-air halos: two rings, the second delayed and wider
      for (let i = 0; i < 2; i++) {
        const ra = ia - i * .12;
        if (ra > 0 && ra < .85) {
          const k = ra / .85, rr = (.4 + p.easeOutExpo(k) * (1.9 + i * .4)) * SZ;
          p.ring(0, 0, .42 + i * .22, rr, (.11 - i * .025) * Math.pow(1 - k, 1.4) + .02, i ? DU : SH, (i ? .8 : 1.05) * (1 - k));
        }
      }
      // ground shock rings: dust, amber, dust, amber
      for (let i = 0; i < 4; i++) {
        const ra = ia - i * .07;
        if (ra > 0 && ra < .92) {
          const k = ra / .88, rr = (.38 + p.easeOutExpo(k) * (2.15 + i * .06)) * SZ;
          const amber = i % 2 === 1;
          p.ring(0, 0, .04, rr, .22 * Math.pow(1 - k, 1.5) + .02, amber ? SH : DU, (1 - k * .85) * (amber ? .62 : 1.1));
        }
      }
      // dust explosion rolling outward
      const ND = 14;
      for (let k = 0; k < ND; k++) {
        const u = p.ph(ia, k * .012, 1.05 + k * .035);
        if (u <= 0 || u >= 1) continue;
        const ang = k / ND * TAU + .35, out = .28 + p.easeOutExpo(u) * 1.95 * SZ;
        const dx = Math.cos(ang) * out, dy = Math.sin(ang) * out * .95, dz = .16 + u * .72, sz = (.26 + u * .56) * SZ;
        if (flat) { for (let j = 0; j < 8; j++) p.dot(dx + (p.r(k * 8 + j, 80) - .5) * sz * 2.2, dy + (p.r(k * 8 + j, 81) - .5) * sz * 1.1, dz + (p.r(k * 8 + j, 82) - .3) * .35, DU, 1.05 * (1 - u), j % 2 ? 1 : 2); }
        else p.ball(dx, dy, dz, sz, DU, { alpha: .78 * (1 - u * u), rough: .6, shadow: false, seed: k + 30 });
      }
      // dust plume puffing up from the top of the spire (starts once the spire is up, so it frames it instead of hiding it)
      for (let k = 0; k < 6; k++) {
        const u = p.ph(ia, .26 + k * .05, 1.35 + k * .07);
        if (u <= 0 || u >= 1) continue;
        const sz = (.2 + .055 * k) * (0.7 + .5 * u) * SZ, z = 1.5 + k * .17 + p.easeOutCubic(u) * .95;
        const ang = k * 2.4 + .6, rr = .22 * (1 - u * .5);
        puff(Math.cos(ang) * rr, Math.sin(ang) * rr * .8, z, sz, .56 * (1 - u * u), k + 60);
      }
      // debris: big chunks + small pieces, gravity + one bounce
      const nD = Math.round(p.param('debris') * p.density);
      for (let k = 0; k < nD; k++) {
        if (ia > 1.25) continue;
        const big = k % 4 === 0;
        const ang = p.r(k, 20) * TAU, sp = (big ? 1.5 : 1.9) + p.r(k, 21) * (big ? 2.0 : 2.9), vz = 1.9 + p.r(k, 22) * 3.1, g = 7;
        const vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp;
        let tt = ia, x = vx * tt, y = vy * tt, z = .45 + vz * tt - g * tt * tt * .5;
        const land = (vz + Math.sqrt(vz * vz + 2 * g * .45)) / g;
        if (tt > land) { const b = tt - land; x = vx * land + vx * .4 * b; y = vy * land + vy * .4 * b; z = Math.max(0, vz * .3 * b - g * b * b * .5); }
        const rr = (big ? .16 + p.r(k, 23) * .08 : .085 + p.r(k, 23) * .07) * (.75 + .25 * SZ);
        p.rock(x, y, z + rr, rr, RK, k * 11 + 3, { shadow: ia > .2 });
      }
      // rock rain falling from the sky after the blast
      const nR = Math.round(10 * p.density);
      for (let k = 0; k < nR; k++) {
        const t0 = T_IMPACT + .35 + p.r(k, 40) * .95, a = t - t0;
        if (a <= 0) continue;
        const fall = .42, rr = R0 * (.3 + .95 * p.r(k, 41)), ang = p.r(k, 42) * TAU;
        const x = Math.cos(ang) * rr, y = Math.sin(ang) * rr, rad = .09 + p.r(k, 43) * .07;
        if (a < fall) {
          p.rock(x, y, p.lerp(2.3, .12, (a / fall) * (a / fall)) + rad, rad, RK, k * 9 + 7, { shadow: a / fall > .35 });
        } else if (a < fall + .3) {
          const u = (a - fall) / .3;
          puff(x, y, .12 + u * .1, .14 + u * .18, .5 * (1 - u), k + 80);
        }
      }
      // giant central rock spire + two flanking shards
      const sg = p.easeOutBack(p.ph(t, T_SPIRE0, T_SPIRE0 + .3), 1.9);
      const sr = p.easeInCubic(p.ph(t, T_SPIRE1, T_SPIRE1 + .42));
      const ss = Math.max(0, Math.min(1.12, sg)) * (1 - sr);
      if (ss > .03) {
        const bs = .5, spinB = .15 * Math.sin(t * 3.1);
        // main spire
        const L0 = 2.3 * SZ * ss, W0 = .9 * SZ * (0.45 + .55 * Math.min(1, ss));
        p.shard(0 + (p.r(0, 71) - .5) * .05, 0, .02 + L0 * bs * .98, L0, W0, [.04 * Math.sin(t * 5), .03, .97], RK, { back: bs, sides: 5, spin: .6 + spinB, lit: .14 });
        // flanking shards
        for (let j = 0; j < 2; j++) {
          const sgn = j ? -1 : 1, Lj = 1.05 * SZ * ss, Wj = .46 * SZ * (0.45 + .55 * Math.min(1, ss));
          const dxj = sgn * .42, dzj = .9, dlj = Math.hypot(dxj, dzj);
          p.shard(sgn * .3 * SZ, sgn * .12 * SZ, .02 + (dzj / dlj) * Lj * bs, Lj, Wj, [dxj / dlj, sgn * .1, dzj / dlj], RK, { back: bs, sides: 4, spin: 1 + sgn * .4 + spinB, lit: .08, shadow: false });
        }
        // dust puff when the spire sinks
        const u = p.ph(t, T_SPIRE1, T_SPIRE1 + .7);
        if (u > 0 && u < 1) {
          for (let j = 0; j < 4; j++) { const ang = j * 1.57 + .4; puff(Math.cos(ang) * .5 * p.easeOutExpo(u), Math.sin(ang) * .5 * p.easeOutExpo(u), .15 + u * .3, .2 + u * .28, .6 * (1 - u), j + 95); }
        }
      }
      // big jagged crater at the centre
      const cg = p.easeOutBack(p.ph(ia, 0, .2), 1.4), cf = 1 - p.easeInCubic(p.ph(t, T_FADE - .25, END - .3));
      if (cg > .02 && cf > .02) {
        const crater = (an, sc) => sc * (.36 + .07 * Math.sin(an * 4 + .7) + .045 * Math.sin(an * 7 + 1.9) + .46 * Math.pow(Math.max(0, Math.cos(an * 8 + .35)), 6));
        const k0 = cg * 1.32 * SZ;
        p.decal(0, 0, .014, Math.max(.2, 1.05 * k0 + .08), (x, y, rho, ang) => {
          const rm = crater(ang, k0);
          return rho > rm ? 0 : .16 + .64 * Math.pow(rho / rm, 2.3);
        }, HL, cf * fade);
        p.decal(0, 0, .016, Math.max(.2, 1.05 * k0 + .12), (x, y, rho, ang) => {
          const d = rho - crater(ang, k0);
          return d < -.02 || d > .085 ? 0 : .9 - Math.abs(d - .015) * 6;
        }, RK, 1.05 * cf * fade);
      }
    }

    // ---------- ground light ----------
    const rumEnv = p.env(t, .06, .8, 2.3, 2.8) * RUM;
    const lit = .3 * rumEnv + (ia >= 0 ? .95 * Math.pow(1 - p.ph(ia, 0, .3), 2) + .3 * (1 - p.ph(ia, 0, 1.4)) : 0);
    if (lit > .02) p.light(0, 0, .3, 2.7 * Math.max(.85, SZ), SH, Math.min(1.15, lit) * fade);
  },
});
