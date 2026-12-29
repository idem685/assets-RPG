// Subida de Nivel / Level Up — original world effect: a golden pillar of light erupts around the character, rings of light climb it, a rune sigil spins on the ground and golden motes and glints rise
PXFX.define({
  id: 'level-up',
  loop: 1.62,
  beats: [{ t: .08, kind: 'cast', power: .7 }, { t: .52, kind: 'pulse', power: .5 }],
  tune: { hitstop: .07, shake: 1.6, flash: .65, snap: 1.9 },
  view: { r: 2.2, h: 3.1, z: .95 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    gold: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
    spark: ['#b07a20', '#e8a830', '#ffd25a', '#ffe9a0', '#fffbe6', '#ffffff'],
  },
  timeline: [
    { t: [.05, .3], zh: '噴發：腳下金色法陣一亮、一圈衝擊環彈開，一道金色光柱環繞著人物從地面直衝而上（先快後慢），柱心白熱、兩側管壁發亮', en: 'eruption: the golden sigil flashes under the character, a shock ring pops out and a golden pillar of light shoots straight up around the character (fast then slowing), white-hot core and glowing tube walls' },
    { t: [.15, 1.05], zh: '上升：4 圈光環從腳邊一圈接一圈往上升（略為變寬），金色光點與小四角星不斷從地面往上飄，光柱微微脈動', en: 'rising: 4 rings of light climb one after another from the feet (widening a little), golden motes and small four-point glints keep floating up from the ground, and the pillar pulses' },
    { t: [.95, 1.42], zh: '收尾：光柱逐漸變細變淡往上散開，法陣與地面金光熄滅', en: 'fade: the pillar thins and fades into the air, the sigil and the golden ground light go out' },
  ],
  layers: [
    { zh: '光柱：一個半透明金色圓柱（預設半徑 0.82、高 4.5，頂端柔和淡出），中心白熱核心＋兩側管壁亮線＋直向流光', en: 'pillar: a translucent golden cylinder (radius 0.82 by default, 4.5 tall, softly fading at the top) with a white-hot core, bright tube walls on both sides and vertical light streaks' },
    { zh: '光環：腳下一圈彈開的衝擊環，加上 4 圈從腳邊往上盤升的光環（升至 2.2–2.9 高，越往上越細越淡）', en: 'rings: a shock ring popping out at the feet plus 4 rings climbing from the feet (up to 2.2–2.9, thinner and fainter as they rise)' },
    { zh: '光點與閃星：約 24 粒金色光點從法陣內往外螺旋上升，每 5 粒有 1 粒是四角星；另有 5 顆小閃星在光柱周圍邊升邊閃', en: 'motes and glints: about 24 golden motes spiral upward from inside the sigil, 1 in 5 is a four-point star; 5 small glints rise and twinkle around the pillar' },
    { zh: '地面：金色法陣（外環、反向虛線環、16 道刻度、中心小環）、腳邊的擴散光環與金色地面光', en: 'ground: a golden sigil (outer ring, counter-rotating dashed ring, 16 ticks, centre ring), the expanding ring at the feet and a golden light pool' },
  ],
  params: {
    height: { zh: '光柱高度', en: 'pillar height', min: .7, max: 1.3, step: .05, value: 1 },
    radius: { zh: '光柱半徑', en: 'pillar radius', min: .6, max: 1.2, step: .05, value: .82 },
    motes: { zh: '光點數量', en: 'mote count', min: 0, max: 44, step: 1, value: 24 },
  },

  draw(p, t) {
    const GO = this.palette.gold, SP = this.palette.spark, TAU = p.TAU;
    const T0 = .05, T_END = 1.42;
    const H0 = 4.5 * p.param('height'), RC0 = p.param('radius'), nM = Math.round(p.param('motes') * Math.min(1.5, p.density));
    if (t < T0 || t > T_END + .2) return;
    const flat = p.mode === '2d', yaw = flat ? 0 : Math.PI / 4;
    const RX = Math.cos(yaw), RY = -Math.sin(yaw);

    const envI = p.env(t, T0, T0 + .08, 1.0, T_END);
    const grow = p.easeOutExpo(p.ph(t, T0, T0 + .28));
    const H = H0 * Math.max(.02, grow);
    const fadeThin = 1 - .4 * p.ph(t, 1.0, T_END);
    const Rc = RC0 * (.5 + .5 * p.easeOutCubic(p.ph(t, T0, T0 + .2))) * fadeThin;
    const a0 = t - T0;

    // ---------- ground: sigil, pop ring, light ----------
    const gI = envI * (.82 + .14 * Math.sin(t * 8));
    if (gI > .02) {
      p.decal(0, 0, .012, 1.42, (dx, dy, rho, ang) => {
        const rn = rho / 1.32; if (rn > 1) return 0;
        let v = 0;
        const dO = Math.abs(rn - .94); if (dO < .035) v = Math.max(v, 1 - dO / .035 * .4);
        const k = ((ang - t * 1.2) / TAU * 20 % 1 + 1) % 1;
        const dM = Math.abs(rn - .72); if (dM < .03 && k < .58) v = Math.max(v, .82);
        const k2 = ((ang + t * 1.8) / TAU * 16 % 1 + 1) % 1;
        if (rn > .76 && rn < .9 && k2 < .14) v = Math.max(v, .85);
        if (Math.abs(rn - .2) < .03) v = Math.max(v, .85);
        return v;
      }, GO, gI);
      p.light(0, 0, .04, 2.2, GO, Math.min(1.1, gI * .78 + .3 * Math.pow(1 - p.ph(a0, 0, .3), 2)));
    }
    const rk = p.ph(a0, 0, .38);
    if (rk > 0 && rk < 1) p.ring(0, 0, .04, RC0 * .45 + p.easeOutExpo(rk) * RC0 * 1.25, .11 * Math.pow(1 - rk, 1.5) + .02, GO, (1 - rk * .85) * 1.05);

    // ---------- pillar of light ----------
    if (envI > .02 && H > .05) {
      // soft golden glow at the base
      p.glow(0, 0, .25, .7 + .5 * RC0, GO, .7 * envI, { pow: 2.2 });
      const n = 8, L = [], Rr = [], L2 = [], R2 = [];
      for (let k = 0; k <= n; k++) {
        const z = H * k / n;
        L.push([-RX * Rc, -RY * Rc, z]); Rr.push([RX * Rc, RY * Rc, z]);
        L2.push([-RX * Rc * .46 - 0, -RY * Rc * .46, z]); R2.push([RX * Rc * .46, RY * Rc * .46, z]);
      }
      // outer tube: translucent body + bright walls
      p.ribbon(L, Rr, (u, v) => {
        const c = 1 - Math.abs(v - .5) * 2, core = Math.pow(c, 2.2);
        const limb = Math.pow(Math.max(0, 1 - Math.abs(Math.abs(v - .5) * 2 - .86) / .12), 2);
        const streak = .84 + .16 * Math.sin(u * 24 - t * 13 + v * 6);
        const vert = p.smooth(0, .03, u) * (1 - p.smooth(.8, 1, u) * .72) * (.9 + .1 * Math.sin(u * 9 - t * 7));
        return (core * .55 + limb * .8 + .1) * vert * streak;
      }, GO, 1.0 * envI);
      // inner white-hot core
      p.ribbon(L2, R2, (u, v) => {
        const c = Math.sin(v * Math.PI);
        const vert = p.smooth(0, .02, u) * (1 - p.smooth(.62, 1, u));
        return c * c * vert * (.8 + .2 * Math.sin(u * 30 - t * 16));
      }, GO, .95 * envI);
    }

    // ---------- rings climbing from the feet ----------
    for (let i = 0; i < 4; i++) {
      const t0 = T0 + .12 + i * .15, u = p.ph(t, t0, t0 + .62); if (u <= 0 || u >= 1) continue;
      const e = p.easeOutCubic(u), z = .04 + e * (2.2 + i * .24) * p.param('height') * .82;
      p.ring(0, 0, z, RC0 * (1.0 + .3 * e), (.075 * (1 - .5 * u) + .018), GO, (1 - u * .85) * (.95 - i * .08));
    }

    // ---------- golden motes rising from the sigil ----------
    for (let k = 0; k < nM; k++) {
      const t0 = T0 + .05 + p.r(k, 1) * .82, dur = .5 + .26 * p.r(k, 2), u = p.ph(t, t0, t0 + dur); if (u <= 0 || u >= 1) continue;
      const ang = p.r(k, 3) * TAU + u * 2.4, rr = RC0 * (.3 + .85 * Math.sqrt(p.r(k, 4))) * (1 + .14 * u);
      const x = Math.cos(ang) * rr, y = Math.sin(ang) * rr, z = .06 + (1.5 + 1.6 * p.r(k, 5)) * (1 - (1 - u) * (1 - u));
      const I = Math.pow(Math.sin(Math.PI * u), .7) * (.8 + .2 * Math.sin(t * 20 + k));
      if (k % 5 === 0) p.sparkle(x, y, z, Math.round(1.5 + 1.6 * I), SP, I);
      else p.dot(x, y, z, k % 3 ? SP : GO, I, k % 3 === 0 ? 2 : 1);
    }
    // small twinkling glints orbiting the pillar
    for (let k = 0; k < 5; k++) {
      const t0 = .24 + k * .16, u = p.ph(t, t0, t0 + .42); if (u <= 0 || u >= 1) continue;
      const ang = k * 2.4 + u * 2.2 + 1, rr = RC0 * (1.15 + .25 * p.r(k, 11));
      const I = Math.pow(Math.sin(Math.PI * u), .8) * (k % 2 ? .95 : .8);
      p.sparkle(Math.cos(ang) * rr, Math.sin(ang) * rr, .55 + u * 1.75, Math.round(1 + 2.2 * I), SP, I);
    }
    // burst star at the start
    const bf = Math.pow(1 - p.ph(a0, .04, .3), 2);
    if (bf > .02) p.sparkle(0, 0, 1.15, Math.round(6 + 5 * bf), SP, 1.1 * bf);
  },
});
