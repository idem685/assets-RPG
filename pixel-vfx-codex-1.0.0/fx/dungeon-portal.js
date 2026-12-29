// Portal Lobby-Dungeon / Dungeon Portal — original world effect: a violet oval gateway tears open from a seam of light, swirls like a vortex inside a glowing ring while motes are pulled in, then collapses back into a seam and pops shut
PXFX.define({
  id: 'dungeon-portal',
  loop: 2.2,
  beats: [{ t: .08, kind: 'cast', power: .55 }, { t: 1.72, kind: 'burst', power: .55 }],
  tune: { hitstop: .05, shake: 1.2, flash: .55, snap: 1.8 },
  view: { r: 2.0, h: 2.8, z: .95 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    void: ['#1a0f3a', '#2e1a66', '#4a2ba8', '#7a4ee8', '#a98bff', '#e6dcff'],
    spark: ['#2a6a9a', '#4fa8e0', '#7fd4ff', '#b8ecff', '#eafaff', '#ffffff'],
  },
  timeline: [
    { t: [.04, .32], zh: '裂縫：目標點亮起一點紫光，往上往下拉成一道垂直的光縫（像閉著的眼）', en: 'seam: a point of violet light at the target stretches up and down into a vertical seam of light, like a closed eye' },
    { t: [.32, .56], zh: '張開：光縫向兩側撐開成直立的橢圓傳送門（略為超出再回彈），一圈發光的門框同時成形，門內浮現旋轉的紫色漩渦', en: 'open: the seam opens sideways into an upright oval gateway (slight overshoot) while a glowing frame forms around it and a violet swirl appears inside' },
    { t: [.56, 1.5], zh: '開啟：門內兩條旋臂持續扭轉，門框發光並繞著符文閃動，14 粒光點從外側盤旋被吸進門裡，細小電弧在門面閃爍，地面法陣旋轉發光', en: 'open portal: two swirl arms turn inside, the frame glows with flickering runes, 14 motes spiral in from outside, thin arcs flicker across the membrane and the ground sigil spins and glows' },
    { t: [1.5, 2], zh: '關閉：門面向內收窄回一道光縫，門框與漩渦被吸回去，縫隙一閃後消失', en: 'close: the portal narrows back into a seam of light, the frame and swirl are sucked in, and the seam flashes and vanishes' },
  ],
  layers: [
    { zh: '門面：直立的橢圓漩渦（半徑 0.9 × 1.32，中心高 1.42），兩條旋臂由外往內扭轉，外圈較亮、中心較暗', en: 'membrane: an upright oval vortex (radius 0.9 x 1.32, centred at height 1.42) with two swirl arms winding inward, brighter rim and darker core' },
    { zh: '門框：厚 0.085 的發光橢圓框（內外緣更亮）＋外側淡光暈，框上 9 段符文隨時間閃動', en: 'frame: a 0.085 thick glowing oval frame (brighter on both rims) with a faint outer halo and 9 rune marks flickering along it' },
    { zh: '光點與電弧：14 粒光點從外側盤旋往門心被吸入（越近越快），3 粒是白藍色的；門面不時閃過細小電弧', en: 'motes and arcs: 14 motes spiral inward from outside (faster as they get closer), 3 of them white-blue; thin lightning arcs flicker across the membrane now and then' },
    { zh: '地面：橢圓形紫色法陣（外環、反向旋轉的虛線環、12 道刻度、中心小環）與紫色地面光', en: 'ground: a round violet sigil (outer ring, counter-rotating dashed ring, 12 ticks, centre ring) with a violet light pool' },
  ],
  params: {
    width: { zh: '門寬', en: 'portal width', min: .6, max: 1.2, step: .05, value: .9 },
    runes: { zh: '光點數量', en: 'mote count', min: 0, max: 26, step: 1, value: 14 },
    arcs: { zh: '電弧', en: 'lightning arcs', min: 0, max: 1, step: 1, value: 1 },
  },

  draw(p, t) {
    const VO = this.palette.void, SP = this.palette.spark, TAU = p.TAU;
    const T_O0 = .04, T_O1 = .56, T_C0 = 1.5, T_C1 = 1.98, CZ = 1.42;
    const RX0 = p.param('width'), RZ0 = RX0 * 1.47, nMo = Math.round(p.param('runes') * Math.min(1.5, p.density)), arcsOn = p.param('arcs') > .5;
    if (t < T_O0 || t > T_C1 + .22) return;
    const flat = p.mode === '2d', yaw = flat ? 0 : Math.PI / 4;
    const RX = Math.cos(yaw), RY = -Math.sin(yaw), FX = Math.sin(yaw), FY = Math.cos(yaw);

    // shape: seam opens (vertical first, then sideways with overshoot); closes the other way round
    const openW = Math.min(1.09, p.easeOutBack(p.ph(t, T_O0, T_O1), 1.8)), openH = p.easeOutCubic(p.ph(t, T_O0 - .02, .3));
    const close = p.easeInCubic(p.ph(t, T_C0, T_C1));
    const sx = Math.max(0, openW * (1 - close)), ch = 1 - p.easeInCubic(p.ph(t, T_C0 + .2, T_C1));
    const Rx = RX0 * sx, Rz = RZ0 * openH * Math.max(0, ch);
    const vis = p.smooth(.02, .16, t) * (1 - p.smooth(T_C0 + .08, T_C1 - .02, t));
    const PT = (a, r, f = 0) => [RX * Rx * r * Math.cos(a) + FX * f, RY * Rx * r * Math.cos(a) + FY * f, CZ + Rz * r * Math.sin(a)];

    // ---------- ground sigil + light ----------
    const gI = vis * (.78 + .12 * Math.sin(t * 6.5));
    if (gI > .02) {
      p.decal(0, 0, .012, 1.5, (dx, dy, rho, ang) => {
        const rn = rho / 1.4; if (rn > 1) return 0;
        let v = 0;
        const dO = Math.abs(rn - .93); if (dO < .035) v = Math.max(v, 1 - dO / .035 * .4);
        const k = ((ang - t * 1.1) / TAU * 24 % 1 + 1) % 1;
        const dM = Math.abs(rn - .7); if (dM < .03 && k < .6) v = Math.max(v, .8);
        const k2 = ((ang + t * 1.7) / TAU * 12 % 1 + 1) % 1;
        if (rn > .74 && rn < .88 && k2 < .16) v = Math.max(v, .75);
        if (Math.abs(rn - .2) < .028) v = Math.max(v, .8);
        return v;
      }, VO, gI);
      p.light(0, 0, .04, 1.9 * Math.max(.7, RX0), VO, .5 * gI);
    }

    // ---------- seam of light (start / end) ----------
    const seam = p.env(t, T_O0 - .02, T_O0 + .05, T_O0 + .2, T_O1 - .12) + p.env(t, T_C0 + .18, T_C1 - .1, T_C1 - .02, T_C1 + .1);
    if (seam > .02) {
      const HH = RZ0 * openH * Math.max(.15, ch);
      p.line([0, 0, CZ - HH * 1.04], [0, 0, CZ + HH * 1.04], .085, VO, 1.15 * seam, { w1: .05, i1: .9 });
      p.line([0, 0, CZ - HH * 1.04], [0, 0, CZ + HH * 1.04], .03, VO, 1.3 * seam, { w1: .03, i1: 1.3 });
      p.sparkle(0, 0, CZ, Math.round(3 + 3 * seam), VO, 1.1 * seam);
    }

    if (Rx > .01 && Rz > .01 && vis > .02 && ch > .01) {
      // ---------- glow behind the gateway ----------
      p.glow(0, 0, CZ, 1.05 + .3 * (Rx / .9), VO, .42 * vis, { pow: 2.3, flatten: 1.15 });

      // ---------- membrane: oval vortex ----------
      const mI = vis * p.smooth(.1, .5, t) * (1 - .55 * close);
      if (mI > .02) {
        p.card(0, 0, CZ, Rx * 2.12, Rz * 2.12, (u, v) => {
          const rn = 1.06 * Math.hypot(u, v); if (rn > 1) return 0;
          const ang = Math.atan2(v, u);
          const ph = 3 * ang + 8.5 * rn - t * 4.4;                       // 3 arms winding inward, spinning
          const a1 = Math.pow(.5 + .5 * Math.sin(ph), 3), a2 = Math.pow(.5 + .5 * Math.sin(ph + 1.9), 7) * .7;
          const rim = p.smooth(.78, .97, rn) * .8, ringIn = p.band(rn, .9, .028) * .55;
          const hole = .35 + .65 * p.smooth(0, .42, rn), edge = 1 - p.smooth(.95, 1, rn);
          return Math.max(.05, (0.16 + (.95 * a1 + a2) * (.5 + .5 * rn) + rim + ringIn) * hole) * edge;
        }, VO, 1.12 * mI);
      }

      // ---------- glowing oval frame + halo ----------
      const N = 44, TH = .085, fO = [], fI = [], hO = [], hI = [];
      for (let k = 0; k <= N; k++) {
        const a = k / N * TAU;
        hO.push(PT(a, 1 + TH + .13, .02)); fO.push(PT(a, 1 + TH, .02)); fI.push(PT(a, 1 - TH, .02)); hI.push(PT(a, 1 - .02, .02));
      }
      const frI = vis * (.9 + .1 * Math.sin(t * 7));
      p.ribbon(hO, fO, (u, v) => .26 * v * p.smooth(0, .04, u) * (1 - p.smooth(.96, 1, u)), VO, 1.05 * frI);
      p.ribbon(fO, fI, (u, v) => {
        const ed = Math.max(p.band(v, 0, .32), p.band(v, 1, .32));
        const rune = Math.sin(u * TAU * 9 - t * 2.2) > .55 ? .42 : 0;
        return (.6 + .55 * ed + rune) * (.88 + .12 * Math.sin(u * TAU * 2 + t * 4));
      }, VO, 1.12 * frI);

      // ---------- lightning arcs across the membrane ----------
      if (arcsOn && t > T_O1 - .15 && t < T_C0) {
        const fSeg = Math.floor(t * 9);
        for (let k = 0; k < 2; k++) {
          const a1 = p.r(fSeg * 3 + k, 41) * TAU, a2 = p.r(fSeg * 3 + k, 42) * TAU, r2 = .15 + .45 * p.r(fSeg * 3 + k, 43);
          p.bolt(PT(a1, .92, .04), PT(a2, r2, .06), SP, { seed: fSeg * 5 + k + 1, jag: .22, depth: 3, w: .03, I: .8 * vis, glow: .45, branches: 0 });
        }
      }

      // ---------- motes spiralling into the vortex ----------
      for (let m = 0; m < nMo; m++) {
        const u = ((t * (.42 + .16 * p.r(m, 1)) + p.r(m, 2)) % 1 + 1) % 1;
        const rad = 1.85 - 1.72 * p.easeInCubic(u), a = p.r(m, 3) * TAU + t * (2.2 + p.r(m, 4)) + u * 2.6;
        const P = PT(a, rad, .12 * Math.sin(a * 1.3 + t * 2.5));
        const I = vis * Math.sin(Math.PI * Math.min(1, u * 1.08)) * (.55 + .45 * u);
        const ramp = m % 4 === 0 ? SP : VO;
        p.dot(P[0], P[1], P[2], ramp, I, m % 2 === 0 ? 2 : 1);
        if (m % 5 === 0) p.glow(P[0], P[1], P[2], .09, ramp, .6 * I, { pow: 2.2 });
      }
    }

    // ---------- open flash and closing pop ----------
    for (const [tc, arm, ramp] of [[T_O1, 7, VO], [T_C1, 9, SP]]) {
      const f = t < tc ? (t > tc - .2 ? Math.pow(p.ph(t, tc - .2, tc), 2) : 0) : Math.pow(1 - p.ph(t, tc, tc + .24), 2);
      if (f > .03) {
        p.glow(0, 0, CZ, .3 + .3 * f, ramp, .95 * f, { pow: 1.9 });
        p.sparkle(0, 0, CZ, Math.round(arm * (.6 + .6 * f)), ramp, 1.2 * f);
      }
    }
  },
});
