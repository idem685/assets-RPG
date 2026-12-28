// Erizo de Arena / Sand Spikes — original earth E: a swirl of sand wraps the caster, then spikes of packed sand burst out in every direction
PXFX.define({
  id: 'sand-spikes',
  loop: 3.0,
  beats: [{ t: .06, kind: 'cast', power: .5 }, { t: .74, kind: 'hit', power: .95 }, { t: 1.4, kind: 'pulse', power: .5 }],
  view: { r: 2.6, h: 2.4, z: .7 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    sand: ['#6b4e34', '#93724f', '#bf9a66', '#dfba7c', '#f3dcaa', '#fff3d8'],
    spike: ['#4a3428', '#7a5a3a', '#a9814f', '#d0a86c', '#edd09a', '#fff3d2'],
    dust: ['#96897a', '#b3a593', '#d0c3ac', '#ece1cc'],
    shine: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
  },
  timeline: [
    { t: [0, .74], zh: '沙圈成形：三股沙流貼地繞著中心旋轉（內圈較快），沙粒從地面被捲起、盤旋上升，中心地面透出微弱琥珀光；越接近爆發，沙圈轉得越急', en: 'the sand ring forms: three arms of sand sweep around the centre at ground level (faster inside), grains lift off and spiral upward, a faint amber light glows underfoot; the swirl keeps speeding up toward the burst' },
    { t: [.74, .9], zh: '爆發：8 根沙刺由沙圈底部同時向四周破土而出（衝過頭再回穩，長短交錯），底部揚起塵團、向外噴出沙粒，一圈塵環與一圈細琥珀環彈開，中心閃光＋星芒', en: 'burst: 8 packed-sand spikes break out of the ring in every direction at once (overshoot then settle, alternating long and short), dust puffs rise at their bases, grains spray outward, a dust ring and a thin amber ring pop out, and the centre flashes with a sparkle' },
    { t: [.9, 1.85], zh: '包圍：沙刺立成一圈向外斜指的尖刺，微微顫動，尖端閃著星芒；沙圈持續繞著中心旋轉，沙粒持續上捲；1.4 秒一次脈衝：沙刺與沙圈一亮、再彈出一圈光環', en: 'surround: the spikes stand as a ring of outward-leaning thorns, trembling slightly with sparkles on their tips; the sand swirl keeps turning and grains keep curling upward; a pulse at 1.4 s brightens the spikes and the swirl and puffs out another ring' },
    { t: [1.85, 2.25], zh: '收刺：沙刺由根部加速縮回地面，每根收回時底部冒出一小團塵土', en: 'retract: the spikes sink back into the ground, accelerating toward their bases, each one leaving a small dust puff behind' },
    { t: [2.0, 3.0], zh: '收尾：沙圈散開消失，殘留沙粒慢慢落下，地面恢復乾淨', en: 'settle: the sand swirl disperses and vanishes, leftover grains drift down, and the ground is clean again' },
  ],
  layers: [
    { zh: '貼地沙圈：半徑 0.9 的環形沙漩貼花，三股螺旋沙臂繞著中心轉（內外緣柔和淡出，帶細沙紋閃爍），蓄勢時越轉越急', en: 'ground swirl: an annular sand-swirl decal of radius 0.9 whose three spiral arms turn around the centre (soft inner/outer edges with fine sand grain shimmer), spinning faster while charging' },
    { zh: '捲起的沙：沙圈上方 26 條短弧形沙痕繞中心旋轉（內圈較快），加上 14 粒沿螺旋向上盤旋的沙粒，形成包圍施術者的沙圈', en: 'lifted sand: 26 short sand streaks orbit above the ring (faster inside) plus 14 grains spiralling upward, wrapping the caster in a ring of sand' },
    { zh: '沙刺：預設 8 根實心低多邊形沙岩錐（4–5 面，由根部向外上方斜指，長短交錯），以 ease-out-back 破土彈出、輕微顫動、尖端閃星芒、脈衝時發亮，最後由根部加速縮回', en: 'spikes: 8 solid low-poly sandstone bipyramids by default (4-5 sides, leaning outward-up from their bases, long and short alternating) that pop out with ease-out-back, tremble, sparkle at their tips, glow on the pulse and finally sink back accelerating' },
    { zh: '爆發：中心塵土閃光＋琥珀星芒、塵環與細琥珀環各一圈、每根沙刺底部的塵團、18 粒向外噴出受重力下落的沙粒', en: 'burst: a dust flash and amber sparkle at the centre, one dust ring and one thin amber ring, a dust puff at each spike base, and 18 grains sprayed outward falling under gravity' },
    { zh: '脈衝與收尾：脈衝時一圈亮環與沙刺尖端的星芒；收刺時每根底部一團小塵煙，之後殘留沙粒慢慢落下', en: 'pulse and settle: a bright ring and sparkles on the spike tips on the pulse; a small dust puff at every base on retraction; leftover grains drift down afterwards' },
  ],
  params: {
    spikes: { zh: '沙刺數量', en: 'spike count', min: 4, max: 12, step: 1, value: 12 },
    length: { zh: '沙刺長度', en: 'spike length', min: .6, max: 1.6, step: .05, value: 1.6 },
    swirlR: { zh: '沙圈半徑', en: 'ring radius', min: .6, max: 1.3, step: .05, value: 1.3 },
    spin: { zh: '旋轉速度', en: 'spin speed', min: 0, max: 3, step: .1, value: 1 },
  },

  draw(p, t) {
    const P = this.palette, SAND = P.sand, SP = P.spike, DU = P.dust, SH = P.shine, TAU = p.TAU;
    const NS = Math.max(4, Math.round(p.param('spikes'))), LENK = p.param('length'), SW = p.param('swirlR'), spinK = p.param('spin');
    const T_ERUPT = .74, T_PULSE = 1.4, T_RET = 1.85, END = 2.96;
    const flat = p.mode === '2d';
    const sw = p.env(t, 0, .5, 1.8, 2.5);                     // swirl envelope: grows in, holds, fades out
    const es = p.ph(t, T_ERUPT - .34, T_ERUPT);                // spin-up into the eruption
    const spin = spinK * (1 + .8 * p.easeInCubic(es) + .45 * p.env(t, T_RET - .3, T_RET, 2.1, 2.5));
    const ea = t - T_ERUPT;
    const pul = t >= T_PULSE ? Math.pow(1 - p.ph(t, T_PULSE, T_PULSE + .55), 2.5) : 0;

    // ---------- ground swirl: a ring of sand with three spiral arms turning around the caster ----------
    if (sw > .03) {
      const R0 = SW * (.55 + .45 * p.easeOutCubic(p.ph(t, 0, .45)));
      p.decal(0, 0, .012, R0 * 1.08, (x, y, rho, ang) => {
        const u = rho / R0;
        if (u < .38 || u > 1.04) return 0;
        const edge = Math.min(1, (u - .38) / .13) * Math.min(1, (1.04 - u) / .17);
        if (edge <= 0) return 0;
        const arm = .5 + .5 * Math.sin(ang * 3 + u * 5.4 - t * spin * 3.2);
        const fine = .78 + .22 * Math.sin(ang * 17 - u * 11 + t * spin * 7);
        return edge * (Math.pow(arm, 3.2) * .95 + .14) * fine * (.85 + .3 * pul) * sw;
      }, SAND, 1.05);
      // orbiting short streaks above the ring (faster inside)
      const nS = Math.round(20 * p.density);
      for (let k = 0; k < nS; k++) {
        const r = SW * (.5 + .46 * p.r(k, 1));
        const w = spin * 2.4 * (1.55 + .85 * (1 - (r / SW - .5) / .46));
        const ang = p.r(k, 2) * TAU + w * t;
        const z = .07 + .05 * Math.sin(t * 4 + k * 1.7);
        const lag = (.34 + .14 * p.r(k, 3)) * Math.min(1, spin * .7 + .25);
        const I = (.45 + .3 * p.r(k, 4)) * sw * (.78 + .22 * Math.sin(t * 8 + k * 2.3));
        p.line([Math.cos(ang - lag) * r, Math.sin(ang - lag) * r, z], [Math.cos(ang) * r, Math.sin(ang) * r, z], .05, SAND, I, { w1: .018, i1: I * .3 });
      }
      // grains spiralling upward around the caster
      const nG = Math.round(14 * p.density);
      for (let k = 0; k < nG; k++) {
        const u = (t * .85 + p.r(k, 11)) % 1;
        if (t > T_RET + .2 && u > .4) continue;
        const ang = p.r(k, 12) * TAU + spin * 1.5 * t + u * 2.6, r = SW * (.55 + .24 * u + .12 * p.r(k, 13));
        const z = .09 + u * .9, I = Math.sin(Math.PI * u) * sw;
        if (I > .04) p.dot(Math.cos(ang) * r, Math.sin(ang) * r, z, SAND, I, k % 3 ? 1 : 2);
      }
    }

    // ---------- burst flash, shock rings ----------
    if (ea >= 0 && ea < .62) {
      const fl = Math.pow(1 - p.ph(ea, 0, .18), 2.5);
      if (fl > .03) {
        p.glow(0, 0, .35, .45 + .45 * fl, DU, 1.0 * fl, { pow: 1.7 });
        p.sparkle(0, 0, .45, 9, SH, fl * 1.1);
      }
      for (let i = 0; i < 2; i++) {
        const ra = ea - i * .06;
        if (ra > 0 && ra < .62) {
          const kk = ra / .6, rr = (.5 + p.easeOutExpo(kk) * (1.25 + i * .22)) * (SW / .9);
          p.ring(0, 0, .04, rr, .15 * Math.pow(1 - kk, 1.5) + .02, i ? SH : DU, (1 - kk * .85) * (i ? .55 : 1.05));
        }
      }
    }
    // pulse ring on the accent beat
    if (t >= T_PULSE && t < T_PULSE + .6) {
      const kk = (t - T_PULSE) / .6;
      p.ring(0, 0, .045, (.7 + p.easeOutExpo(kk) * .9) * (SW / .9), .12 * Math.pow(1 - kk, 1.5) + .02, SH, .95 * (1 - kk));
    }

    // ---------- spikes: solid low-poly sandstone thorns bursting out of the ring ----------
    const CE = Math.cos(.82), SE = Math.sin(.82);              // outward-up elevation (~47 deg)
    for (let k = 0; k < NS; k++) {
      const a = k / NS * TAU + .39;
      const grow = p.easeOutBack(p.ph(t, T_ERUPT + k * .012, T_ERUPT + .16 + k * .012), 2.0);
      const ret = p.easeInCubic(p.ph(t, T_RET + k * .012, T_RET + .22 + k * .012));
      const s = Math.max(0, grow * (1 - ret));
      const wob = 1 + .025 * Math.sin(t * 9 + k * 1.9) * p.ph(t, T_ERUPT + .2, T_ERUPT + .35);
      const L = LENK * (k % 2 ? .64 : 1) * s * wob;
      if (L < .04) continue;
      const W = .36 * LENK * (k % 2 ? .78 : 1) * Math.min(1, .3 + .7 * s);
      const r0 = SW * .56;
      const bx = Math.cos(a) * r0, by = Math.sin(a) * r0, bz = .04;
      const dx = Math.cos(a) * CE, dy = Math.sin(a) * CE;
      const cx = bx + dx * L * .55, cy = by + dy * L * .55, cz = bz + SE * L * .55;
      const spinA = a * 1.7 + .25 * Math.sin(t * 2 + k);
      p.shard(cx, cy, cz, L, W, [dx, dy, SE], SP, { back: .55, sides: k % 2 ? 4 : 5, spin: spinA, lit: .12 });
      // sparkle on the tip during the hold and pulse
      const holdTw = p.env(t, T_ERUPT + .2, T_ERUPT + .32, T_RET - .05, T_RET + .12) * (Math.pow(Math.max(0, Math.sin(t * 5 + k * 1.3)), 4) * .85 + pul);
      if (holdTw > .12) p.sparkle(bx + dx * L * 1.07, by + dy * L * 1.07, bz + SE * L * 1.07, 1 + (k % 2), SH, Math.min(1.1, holdTw));
      // dust puff at the base on eruption and on retraction
      for (let e = 0; e < 2; e++) {
        const t0 = e === 0 ? T_ERUPT + k * .012 : T_RET + k * .012;
        const u = p.ph(t, t0, t0 + (e === 0 ? .62 : .5));
        if (u <= 0 || u >= 1) continue;
        const out = r0 + (e === 0 ? .55 : .3) * p.easeOutExpo(u), sz = (e === 0 ? .13 + .24 * u : .11 + .14 * u);
        const dx2 = Math.cos(a) * out, dy2 = Math.sin(a) * out * .95, dz = .12 + u * (e === 0 ? .45 : .28);
        if (flat) { for (let j = 0; j < 4; j++) p.dot(dx2 + (p.r(k * 4 + j + e * 60, 70) - .5) * sz * 2.2, dy2 + (p.r(k * 4 + j + e * 60, 71) - .5) * sz * 1.2, dz + (p.r(k * 4 + j + e * 60, 72) - .3) * .25, DU, .9 * (1 - u), j % 2 ? 1 : 2); }
        else p.ball(dx2, dy2, dz, sz, DU, { alpha: .62 * (1 - u), rough: .6, shadow: false, seed: k + e * 40 });
      }
    }

    // ---------- grains sprayed outward on the eruption (drag + gravity) ----------
    if (ea > 0 && ea < .9) {
      const nE = Math.round(18 * p.density);
      for (let k = 0; k < nE; k++) {
        const a = ea - p.r(k, 20) * .05;
        if (a <= 0 || a >= .8) continue;
        const ang = k / nE * TAU + (p.r(k, 21) - .5) * .5, sp = 1.6 + p.r(k, 22) * 2.2;
        const dist = SW * .5 + p.drag(sp, 3.2, a), z = .15 + (1.4 + p.r(k, 23) * 1.6) * a - 5 * a * a;
        if (z < .03) continue;
        p.dot(Math.cos(ang) * dist, Math.sin(ang) * dist, z, SAND, (1 - a / .8) * 1.05, k % 3 ? 1 : 2);
      }
    }
    // ---------- leftover grains drifting down while the swirl fades ----------
    if (t > 2.05 && t < 2.95) {
      const nL = Math.round(12 * p.density);
      for (let k = 0; k < nL; k++) {
        const u = p.ph(t, 2.05 + p.r(k, 30) * .35, 2.55 + p.r(k, 30) * .35);
        if (u <= 0 || u >= 1) continue;
        const ang = p.r(k, 31) * TAU, r = SW * (.55 + .35 * p.r(k, 32));
        p.dot(Math.cos(ang) * r, Math.sin(ang) * r, .55 + p.r(k, 33) * .4 - u * .55, SAND, (1 - u) * .9, k % 2 ? 1 : 2);
      }
    }

    // ---------- ground light ----------
    const lit = .24 * sw + (ea >= 0 ? .45 * Math.pow(1 - p.ph(ea, 0, .3), 2) : 0) + .3 * pul;
    if (lit > .02) p.light(0, 0, .3, 2.2 * Math.max(.85, SW / .9), SH, Math.min(1, lit));
  },
});
