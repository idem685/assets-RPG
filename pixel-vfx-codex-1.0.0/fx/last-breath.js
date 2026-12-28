// Último Suspiro / Last Breath — original swordsman R (ultimate, Yasuo-style): the swordsman blinks around the target in a flurry of dashes and rift cuts while a whirlwind holds the enemy up, then plunges with a huge vertical cut that bursts on the ground. No character or weapon is drawn.
PXFX.define({
  id: 'last-breath',
  loop: 3.45,
  beats: [
    { t: .24, kind: 'hit', power: .9 },
    { t: .74, kind: 'pulse', power: .45 },
    { t: 1.12, kind: 'pulse', power: .45 },
    { t: 1.5, kind: 'pulse', power: .5 },
    { t: 1.86, kind: 'pulse', power: .6 },
    { t: 2.18, kind: 'hit', power: 1.6 },
  ],
  tune: { hitstop: .12, shake: 2.6, flash: .72, snap: 2.05 },
  view: { r: 2.4, h: 2.6, z: .95 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    cut: ['#3f4fb0', '#5a74e0', '#729dff', '#a8c6ff', '#dceaff', '#ffffff'],
    wind: ['#2f5aa8', '#3f7ed6', '#5fa8f0', '#8fd0ff', '#c8ecff', '#ffffff'],
    glass: ['#262c55', '#3a4580', '#5563a8', '#7e8ccc', '#b4c2f0'],
    dust: ['#8f96a8', '#a8afc0', '#c2c8d6', '#dde2ec'],
  },
  timeline: [
    { t: [0, .24], zh: '突進：一道水平殘影從左側衝向目標，劃出一道向上的裂空斬，把敵人挑到半空；地面同時捲起一道小旋風', en: 'dash-in: a horizontal streak rushes in from the left and draws a rising rift cut that lifts the target; a small whirlwind starts to coil around it' },
    { t: [.36, 1.85], zh: '連斬：8 道殘影左右來回高速穿梭（高度與斜率各不相同），每當殘影穿過目標就閃出一道裂空斬，斬痕短暫停在目標上；旋風越轉越快，把敵人托在半空，光點與塵土盤旋上升', en: 'flurry: 8 streaks zip back and forth across the target (at different heights and slopes); every time one crosses it, a rift cut flashes and lingers briefly; the whirlwind spins faster, holding the enemy up while motes and dust spiral upward' },
    { t: [1.82, 2.12], zh: '凝滯：旋風收緊變亮，所有斬痕同時微閃', en: 'gather: the whirlwind tightens and brightens while every cut gives a last pulse' },
    { t: [2.12, 2.6], zh: '終結：一道巨大的垂直斬從天而降劈穿目標，落地瞬間白熱閃光＋星爆、三圈地面衝擊環（白藍、塵、藍）與一圈半空光環，塵霧翻滾，12 片空間玻璃與 18 粒火花炸開', en: 'finisher: a huge vertical cut plunges from above through the target; on landing a white-hot flash and starburst, three ground shock rings (white-blue, dust, blue) and a mid-air ring, rolling dust, 12 space-glass shards and 18 sparks burst out' },
    { t: [2.6, 3.45], zh: '收尾：斬痕熄滅，玻璃碎片旋轉受重力落下，塵埃落定', en: 'settle: the cuts fade, the glass shards spin down under gravity and the dust clears' },
  ],
  layers: [
    { zh: '斬痕：與裂空碎斬相同的針形斬痕（白色 1 像素芯線＋藍色光暈），斬痕在落地後短暫停留再變細消失', en: 'cuts: the same needle cuts as Rift-Shattering Slashes (1 px white core with a blue halo) that linger briefly and then thin away' },
    { zh: '殘影：左右來回的水平光帶（亮頭暗尾、白色細芯＋兩條平行細線），頭端帶一個小四角星', en: 'streaks: horizontal light bands zipping left and right (bright head, dim tail, thin white core plus two parallel lines) with a small four-point sparkle at the head' },
    { zh: '旋風：4 條新月形風帶繞著目標往上盤旋（底部半徑 0.34、頂部 0.76、高 2.25，終結前收緊到 0.5 左右並加快），底部風環、一條虛線光環、軸心藍光與盤旋上升的光點和塵土', en: 'whirlwind: 4 crescent wind bands climbing around the target (base radius 0.34, top 0.76, height 2.25, tightening to about 0.5 and speeding up before the finisher), a base ring, a dashed halo, an axis glow and spiralling motes and dust' },
    { zh: '終結：一道 3.6 長的垂直巨斬（落點 2.12 秒），落地爆出閃光、12 道星爆、三圈地面衝擊環與半空光環、塵霧、空間玻璃碎片與火花', en: 'finisher: a 3.6 long vertical cut (landing at 2.12 s) followed by a flash, a 12-ray starburst, three ground shock rings with a mid-air ring, dust, space-glass shards and sparks' },
  ],
  params: {
    cuts: { zh: '連斬次數', en: 'flurry cuts', min: 3, max: 10, step: 1, value: 8 },
    shards: { zh: '玻璃碎片數量', en: 'glass shards', min: 0, max: 24, step: 1, value: 12 },
    sparks: { zh: '火花數量', en: 'spark count', min: 0, max: 36, step: 1, value: 18 },
  },
  // flurry choreography: direction (normalised in draw), centre, length, width, dash side and height
  GEO: [
    { d: [.55, -.5, .62], c: [-.05, .05, .95], L: 2.6, w: .06, z: .78 },
    { d: [.6, -.3, -.62], c: [.05, -.02, 1.05], L: 2.7, w: .06, z: 1 },
    { d: [.62, -.62, .02], c: [0, 0, .9], L: 2.8, w: .058, z: .72 },
    { d: [-.5, .35, .82], c: [.03, .03, 1], L: 2.5, w: .06, z: 1.02 },
    { d: [-.62, .4, -.5], c: [-.04, 0, .95], L: 2.7, w: .06, z: .84 },
    { d: [.1, -.08, .95], c: [.06, .04, 1], L: 2.9, w: .065, z: .92 },
    { d: [.6, -.55, .5], c: [0, -.05, 1.1], L: 2.6, w: .06, z: .8 },
    { d: [.35, -.25, -.9], c: [.02, -.02, .98], L: 3, w: .07, z: .88 },
    { d: [-.62, .3, .7], c: [0, .05, .92], L: 2.5, w: .06, z: .76 },
    { d: [.5, -.5, -.55], c: [-.03, 0, 1.02], L: 2.7, w: .06, z: .94 },
  ],

  draw(p, t) {
    const CU = this.palette.cut, WD = this.palette.wind, GL = this.palette.glass, DU = this.palette.dust, TAU = p.TAU;
    const T_GO = .36, T_LAST = 1.69, T_FIN = 2.12, T_BURST = T_FIN + .07, T_END = 3.45;
    const nC = Math.min(8, Math.max(3, Math.round(p.param('cuts')))), nSh = Math.round(p.param('shards') * p.density), nSp = Math.round(p.param('sparks') * p.density);
    const flat = p.mode === '2d';
    const ib = t - T_BURST;

    const puff = (px, py, pz, sz, alpha, seed) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(px + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, py + (p.r(seed * 4 + j, 76) - .5) * sz * 1.2, pz + (p.r(seed * 4 + j, 77) - .3) * .3, DU, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(px, py, pz + .1, sz, DU, { alpha: Math.min(.9, alpha), rough: .6, shadow: false, seed });
    };

    // ---------- whirlwind that holds the enemy up ----------
    const whI = p.env(t, .14, .42, T_FIN, T_FIN + .04);
    if (whI > .02) {
      const tight = p.easeInCubic(p.ph(t, 1.8, T_FIN));
      const R = (.76 - .28 * tight) * (1 + .07 * Math.sin(t * 15)), Hw = (2.25 + .1 * Math.sin(t * 9.3)) * (1 - .1 * tight);
      const spinW = t * (11 + 9 * tight) + 8 * p.easeInCubic(p.ph(t, 0, .42));
      const whR = u => R * (.44 + .56 * Math.pow(p.clamp(u, 0, 1.08), 1.25));   // narrow base, wide top
      // crescent wind bands climbing around the target (same language as Blade Tornado), far side dimmer
      const S = 16;
      for (let k = 0; k < 4; k++) {
        const f = (((k / 4 + t * 1.05 + p.r(k, 7) * .05) % 1) + 1) % 1;
        const z0 = (f * 1.2 - .2) * Hw, fade = p.env(f, 0, .13, .76, 1) * whI * (.75 + .25 * tight);
        if (fade <= .01) continue;
        const span = 2.5 + p.r(k, 1) * 1.2, rise = (.24 + .14 * p.r(k, 2)) * Hw, a0 = p.r(k, 3) * TAU + spinW;
        const L = [], Rr = [], I = [];
        for (let s = 0; s <= S; s++) {
          const u = s / S, a = a0 + u * span, z = z0 + u * rise, zc = Math.max(0, z);
          const w = .17 * (.5 + .6 * Math.min(1.05, zc / Hw));
          const r0 = whR(zc / Hw), r1 = whR((zc + w) / Hw), ca = Math.cos(a), sa = Math.sin(a);
          L.push([ca * r0, sa * r0, zc]); Rr.push([ca * r1, sa * r1, zc + w]);
          const pp = p.project(L[s][0], L[s][1], zc), pc = p.project(0, 0, zc);
          const front = pp && pc ? p.clamp(.5 + (pp[2] - pc[2]) / (r0 + .05) * .5, 0, 1) : .5;
          I.push((z < -.04 || z > Hw * 1.05 ? 0 : 1) * fade * p.lerp(.36, 1, front));
        }
        p.ribbon(L, Rr, (u, v) => {
          const xq = u * S, i0 = Math.min(S - 1, xq | 0), ii = I[i0] + (I[i0 + 1] - I[i0]) * (xq - i0);
          if (ii <= .01) return 0;
          const tp = Math.pow(Math.sin(Math.PI * u), .55), dv = (v - .5) * 2;
          if (Math.abs(dv) > tp) return 0;
          return ii * (dv > tp * .4 ? 1.05 : dv < -tp * .45 ? .3 : .62);
        }, k === 1 ? CU : WD, 1);
      }
      p.ring(0, 0, .05, R * .46, .075, WD, .72 * whI);
      p.ring(0, 0, .06, R * .68, .05, CU, .5 * whI, { axis: [.1 * Math.sin(t * 6), 0, 1], fn: a => (Math.sin(a * 3 + spinW * 1.5) > -.1 ? 1 : 0) });
      p.glow(0, 0, Hw * .45, .62 * (1 - .2 * tight), WD, .45 * whI * (.7 + .3 * tight), { pow: 2.4 });
      // motes spiralling up and dust dragged around the base
      const nM = Math.round(12 * p.density);
      for (let m = 0; m < nM; m++) {
        const u = ((t * (.55 + .3 * p.r(m, 51)) + p.r(m, 52)) % 1 + 1) % 1, hh = u * .96;
        const rr = whR(hh) * (1.12 + .26 * p.r(m, 53)), ang = p.r(m, 54) * TAU + spinW * 1.25 + u * 5.4;
        p.dot(Math.cos(ang) * rr, Math.sin(ang) * rr, .08 + hh * Hw, m % 3 ? WD : CU, whI * (.55 + .45 * Math.sin(u * Math.PI)), m % 4 === 0 ? 2 : 1);
      }
      for (let k = 0; k < 4; k++) {
        const per = .55, u = ((t / per + p.r(k, 56)) % 1 + 1) % 1; if (t < .3) continue;
        const ang = k * 1.57 + u * 4 + t * 5;
        puff(Math.cos(ang) * R * .8, Math.sin(ang) * R * .8, .08 + u * .16, .12 + .12 * u, .38 * (1 - u) * whI, k + 70);
      }
    }

    // ---------- the cuts: dash-in uppercut + flurry + finisher design ----------
    const cutList = [];
    // uppercut (dash-in from the left)
    { const d = [.35, -.25, .9], l = Math.hypot(...d); cutList.push({ at: .24, d: d.map(v => v / l), c: [0, 0, 1.02], L: 3, w: .078, life: .46, fin: 1.18, dash: { side: -1, z: .95, X0: -2.7, X1: .35 } }); }
    // flurry: the last cut of the full 8-cut flurry is the steep down-right cross; shorter counts take the front of the list
    const geo = nC === 8 ? this.GEO : this.GEO.slice(0, nC);
    geo.forEach((g, k) => {
      const at = geo.length > 1 ? T_GO + k * (T_LAST - T_GO) / (geo.length - 1) : T_GO;
      const isLast = k === geo.length - 1 && nC === 8, l = Math.hypot(...g.d);
      cutList.push({ at, d: g.d.map(v => v / l), c: g.c, L: isLast ? 3 : g.L, w: isLast ? .07 : g.w, life: isLast ? .4 : .36, fin: isLast ? 1.15 : 1, dash: { side: k % 2 === 0 ? -1 : 1, z: g.z, X0: 0, X1: 0 }, shard: true });
    });
    // finisher: huge vertical plunge
    { const d = [-.04, -.03, -1], l = Math.hypot(...d); cutList.push({ at: T_FIN, d: d.map(v => v / l), c: [.06, .02, 1.86], L: 3.62, w: .115, life: .72, fin: 1.3, plunge: true }); }

    for (const k of cutList) {
      const age = t - k.at;
      // ---- dash streak: crosses the target at the cut time ----
      if (k.dash) {
        const X0 = k.dash.X0 || k.dash.side * 2.7, X1 = k.dash.X1 || -k.dash.side * 2.6;
        const dur = .19, u = (t - (k.at - dur * .5)) / dur;
        if (u > 0 && u < 1) {
          const I = p.env(u, 0, .16, .78, 1), dir = Math.sign(X1 - X0);
          const hx = p.lerp(X0, X1, u), tl = (.95 + .3 * Math.sin(t * 60 + k.at * 9)) * Math.min(1, u * 5);
          for (const [dy, dz, w, ii] of [[0, 0, .07, 1], [0, 0, .032, 1.15], [.06, .09, .034, .45], [-.06, -.09, .034, .45]]) {
            const hz = k.dash.z + dz;
            p.line([Math.max(-2.8, Math.min(2.8, hx - dir * tl)), dy, hz], [hx, dy, hz + .02 * dir], w, CU, ii * I, { w1: .015, i1: .12 });
          }
          p.sparkle(hx, 0, k.dash.z, 3, CU, I * .95);
        }
      }
      // ---- the cut itself ----
      if (age < 0 || age >= k.life) continue;
      const rel = 1 - p.easeInCubic(p.ph(age, k.life * .5, k.life));
      const sweep = p.easeOutExpo(age / .06), x1 = sweep * 2 - 1, kick = Math.pow(1 - p.ph(age, 0, .1), 2);
      const thin = 1 - .62 * p.easeOutCubic(p.ph(age, k.life * .32, k.life)), fin = k.fin || 1;
      const wMul = (1 + 1.4 * kick) * thin * fin, iMul = rel * (1 + .5 * kick + .7 * Math.pow(1 - p.ph(age, 0, .14), 2));
      const at = u => [k.c[0] + k.d[0] * u * k.L * .5, k.c[1] + k.d[1] * u * k.L * .5, k.c[2] + k.d[2] * u * k.L * .5];
      const tp = u => Math.pow(Math.max(0, 1 - u * u), .7), N = 10;
      for (let s = 0; s < N; s++) {
        const q0 = -1 + (x1 + 1) * s / N, q1 = -1 + (x1 + 1) * (s + 1) / N, a = at(q0), b = at(q1);
        p.line(a, b, k.w * 4 * tp(q0) * wMul, CU, .34 * iMul, { w1: k.w * 4 * tp(q1) * wMul, pow: 2 });
        p.line(a, b, k.w * tp(q0) * wMul + .012, CU, iMul, { w1: k.w * tp(q1) * wMul + .012 });
      }
      const hd = at(-1 + (x1 + 1));
      if (age < .07) p.sparkle(hd[0], hd[1], hd[2], k.plunge ? 5 : 3, CU, 1);
      p.light(k.c[0], k.c[1], 0, k.plunge ? 1.8 : 1.1, CU, .42 * Math.pow(1 - age / k.life, 2));
      // particles: a spark or two off every cut, a glass shard on every other flurry cut
      const nS = k.plunge ? 0 : Math.round(2 * p.density);
      for (let s = 0; s < nS; s++) {
        const j = Math.round(k.at * 100) + s * 7, life = .2 + p.r(j, 31) * .14, uu = age / life;
        if (uu >= 1) continue;
        const m = at((p.r(j, 32) - .5) * .7), an = p.r(j, 33) * TAU, dd = p.drag(2.6 + p.r(j, 34) * 2, 9, age);
        p.dot(m[0] - k.d[1] * Math.cos(an) * dd, m[1] + k.d[0] * Math.cos(an) * dd, m[2] + Math.sin(an) * dd - age * age * 2, CU, 1 - uu * .8, s % 2 ? 1 : 2);
      }
      if (k.shard && (Math.round(k.at * 100) % 2 === 0) && p.param('shards') >= 4) this.shard(p, k.at * 37.7, k, t, GL, CU, .9);
    }

    // ---------- finisher: plunge speed lines, burst, shards ----------
    if (t >= T_FIN - .05 && t < T_FIN + .1) {
      const u = p.ph(t, T_FIN - .05, T_FIN + .08), fa = Math.sin(Math.PI * u);
      for (const [dx, dy, w] of [[-.2, .04, .04], [.22, -.03, .035], [-.42, -.06, .028], [.45, .07, .028]]) {
        p.line([dx, dy, 3.7], [dx * .9, dy * .9, 1.1], w, CU, .8 * fa, { w1: .015, i1: .1 });
      }
    }
    if (ib >= 0) {
      const fl = Math.pow(1 - p.ph(ib, 0, .24), 2);
      if (fl > .02) {
        p.glow(0, 0, .9, .42 + .42 * fl, CU, 1.15 * fl, { pow: 1.9 });
        p.glow(0, 0, .3, .4 + .4 * fl, DU, .7 * fl, { pow: 1.8 });
        p.sparkle(0, 0, 1, Math.round(10 + 5 * fl), CU, 1.35 * fl);
      }
      // 12-ray starburst around the chest
      if (ib < .34) {
        const k = ib / .34, size = (2.6 - .5 * p.easeOutCubic(k));
        p.card(0, 0, .92, size, size, (u, v) => {
          const rho = Math.hypot(u, v), ang = Math.atan2(v, u);
          const rL = Math.pow(Math.abs(Math.cos(ang * 6 + .3)), 22) * Math.pow(Math.max(0, 1 - rho), .8);
          const rS = Math.pow(Math.abs(Math.cos(ang * 6 + .3 + Math.PI / 6)), 34) * .62 * Math.pow(Math.max(0, 1 - rho * 1.12), .8);
          const core = Math.pow(Math.max(0, 1 - rho * 4.2), 2) * 1.15;
          return Math.min(1.45, (rL + rS + core) * 1.15);
        }, CU, 2.2 * Math.pow(1 - k, .75));
      }
      // ground shock rings: white-blue, dust, blue; plus one mid-air ring bursting off the target
      for (const [dl, dur, rmax, w0, I0, ramp] of [[0, .56, 2.35, .16, 1.25, CU], [.05, .85, 1.9, .22, .95, DU], [.11, .8, 2.2, .09, .7, WD]]) {
        const ra = ib - dl; if (ra <= 0 || ra >= dur) continue;
        const k = ra / dur;
        p.ring(0, 0, .04, .3 + p.easeOutExpo(k) * rmax, w0 * Math.pow(1 - k, 1.5) + .02, ramp, (1 - k * .85) * I0);
      }
      { const ra = ib - .02; if (ra > 0 && ra < .55) { const k = ra / .55; p.ring(0, 0, .95, .25 + p.easeOutExpo(k) * 1.65, .1 * Math.pow(1 - k, 1.4) + .02, CU, (1 - k)); } }
      // dust rolling outward + a low plume
      const ND = 10;
      for (let k = 0; k < ND; k++) {
        const u = p.ph(ib, k * .015, .9 + k * .04); if (u <= 0 || u >= 1) continue;
        const ang = k / ND * TAU + .35, out = .22 + p.easeOutExpo(u) * 1.7;
        puff(Math.cos(ang) * out, Math.sin(ang) * out * .95, .12 + u * .5, .2 + u * .42, .72 * (1 - u * u), k + 30);
      }
      // sparks spraying out
      for (let k = 0; k < nSp; k++) {
        const age = ib - p.r(k, 70) * .06, life = .45 + p.r(k, 71) * .35, uu = age / life;
        if (uu <= 0 || uu >= 1) continue;
        const ang = p.r(k, 72) * TAU, sp = 1.6 + p.r(k, 73) * 3.4, vz = 1.6 + p.r(k, 74) * 3.6;
        const d = p.drag(sp, 2.6, age), dp = p.drag(sp, 2.6, Math.max(0, age - .04));
        const ez = .85 + vz * age - 4.4 * age * age; if (ez < .04) continue;
        const pz = .85 + vz * (age - .04) - 4.4 * (age - .04) * (age - .04);
        p.line([Math.cos(ang) * d, Math.sin(ang) * d, ez], [Math.cos(ang) * dp, Math.sin(ang) * dp, Math.max(.03, pz)], .06, CU, (1 - uu) * 1.1, { w1: .024, i1: .3 });
      }
    }
    // glass shards blasted out by the finisher
    for (let i = 0; i < nSh; i++) this.shard(p, i + 100, null, t - T_BURST, GL, CU, 1, ib);

    // ---------- ground light ----------
    const li = .22 * whI + (ib >= 0 ? 1.0 * Math.pow(1 - p.ph(ib, 0, .3), 2) + .35 * (1 - p.ph(ib, 0, 2)) : 0);
    if (li > .02) p.light(0, 0, .04, 2.3, CU, Math.min(1.15, li));
  },

  // glass shard: pops open on its cut (when k is given), or is blasted out by the finisher (k = null, ts = time since the burst)
  shard(p, seed, k, ts, GL, CU, sizeK, ib) {
    if (k) {
      // attached to a flurry cut: pops open at the cut time, holds briefly, then flies off
      const at = k.at, open = p.easeOutBack(p.ph(ts, at, at + .08), 2.4); if (open < .03) return;
      const q = (p.r(seed, 11) - .5) * .8, len0 = .3 * sizeK, hgt0 = .2 * sizeK, skew = p.lerp(-.7, 1.1, p.r(seed, 13));
      let c = [k.c[0] + k.d[0] * q * k.L, k.c[1] + k.d[1] * q * k.L, k.c[2] + k.d[2] * q * k.L];
      let ang = .1 * Math.sin(ts * 10 + seed), sc = open, al = 1;
      const T = ts - (at + .14);
      if (T > 0) {
        const life = .5 + p.r(seed, 15) * .15; if (T >= life) return;
        const da = p.r(seed, 16) * p.TAU, out = p.drag(1.6 + p.r(seed, 17) * 1.2, 3.2, T);
        c = [c[0] + Math.cos(da) * out, c[1] + Math.sin(da) * out, c[2] + p.drag(1.3, 4, T) - 2.2 * T * T]; if (c[2] < .06) return;
        ang += p.drag(9 + p.r(seed, 18) * 9, 1.5, T) + seed; sc *= 1 - p.easeInCubic(p.ph(T, life - .22, life)); al = Math.min(1, (life - T) / .16);
      }
      this.drawGlass(p, c, k.d, seed, len0, hgt0, skew, ang, sc, al, GL, CU);
    } else {
      // finisher shards: T = ib
      const T = ib - p.r(seed, 21) * .05; if (T <= 0) return;
      const life = .75 + p.r(seed, 22) * .45; if (T >= life) return;
      const da = p.r(seed, 23) * p.TAU, sp = .8 + p.r(seed, 24) * 1.1, vz = 1.6 + p.r(seed, 25) * 2.6;
      const c = [Math.cos(da) * p.drag(sp, 2.8, T) + (p.r(seed, 26) - .5) * .3, Math.sin(da) * p.drag(sp, 2.8, T) + (p.r(seed, 27) - .5) * .3, .9 + vz * T - 4.6 * T * T];
      if (c[2] < .06) return;
      const d = [p.r(seed, 28) - .5, p.r(seed, 29) - .5, .55 + p.r(seed, 30) * .6], l = Math.hypot(...d);
      const ang = p.drag(12 + p.r(seed, 31) * 12, 1.6, T) + seed, sc = (1 - p.easeInCubic(p.ph(T, life - .32, life))) * (.75 + .5 * p.r(seed, 32)), al = Math.min(1, (life - T) / .2);
      this.drawGlass(p, c, d.map(v => v / l), seed, .34, .24, p.lerp(-.7, 1.1, p.r(seed, 33)), ang, sc, al, GL, CU);
    }
  },
  drawGlass(p, c, d, seed, len0, hgt0, skew, ang, sc, al, GL, CU) {
    if (sc <= .03 || al <= .02) return;
    // local frame: u along d, w sideways (perp to d in the vertical sense)
    let sx = d[1], sy = -d[0], sl = Math.hypot(sx, sy);
    if (sl < .05) { sx = 1; sy = 0; sl = 1; }
    const nx = sx / sl, ny = sy / sl, e = [-d[2] * ny, d[2] * nx, d[0] * ny - d[1] * nx];
    const cs = Math.cos(ang), sn = Math.sin(ang), ln = len0 * sc, hg = hgt0 * sc;
    const V = (u, w) => { const u2 = (u * cs - w * sn) * ln, w2 = (u * sn + w * cs) * hg; return [c[0] + d[0] * u2 + e[0] * w2, c[1] + d[1] * u2 + e[1] * w2, c[2] + d[2] * u2 + e[2] * w2]; };
    const A = V(-1, 0), B = V(1, 0), C = V(skew, 1);
    p.tri(A, B, C, GL, { alpha: al, lit: .22 });
    p.line(A, B, .022, CU, .78 * al);
    p.line(B, C, .022, CU, .62 * al);
  },
});
