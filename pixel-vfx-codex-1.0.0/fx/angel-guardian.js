// 聖護天使 / Guardian Angel — original effect: the angel descends from the sky and its wings become the shield
PXFX.define({
  id: 'angel-guardian',
  loop: 5.4,
  beats: [
    { t: .06, kind: 'cast', power: .6 },
    { t: 1.6, kind: 'hit', power: 1 },
    { t: 2.75, kind: 'pulse', power: .55 },
    { t: 3.55, kind: 'pulse', power: .55 },
    { t: 4.3, kind: 'burst', power: .85 },
  ],
  view: { r: 2.15, h: 3.15, z: .95 },
  stage: { ground: 'marble', tiles: true },
  palette: {
    gold: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
    holy: ['#b98a3a', '#e8bb5e', '#ffe08e', '#fff0c2', '#fffaf0', '#ffffff'],
    sky: ['#7f9cc4', '#a9c2e2', '#cfe0f2', '#ecf4fc', '#fbfdff', '#ffffff'],
  },
  timeline: [
    { t: [0, .5], zh: '天空打開：一道光柱由地面往上衝開，地面法陣由中心彈出（外環、符文帶、八道射線、四角星），光點上升', en: 'the sky opens: a light pillar rushes up from the ground, the ground sigil pops out from the centre (outer ring, rune band, eight rays, four-point star), motes rise' },
    { t: [.3, 1.6], zh: '天使由上方高速降下、到地前急減速，雙翼展開，身後拖著光塵並掉下羽毛', en: 'the angel drops fast from above, brakes hard just before landing, wings spread, light dust trails and feathers fall behind' },
    { t: [1.6, 1.78], zh: '落地：白熱閃光＋八道星芒、地面衝擊環急彈而出、雙翼一張（彈過頭再回彈）', en: 'landing: white-hot flash with eight star rays, a ground shock ring shoots out, the wings flare past their rest pose and settle' },
    { t: [1.78, 2.22], zh: '雙翼向前合攏，羽毛一片片彎成半球罩住中心，光罩沿翼面亮起', en: 'the wings sweep forward and wrap into a half dome around the centre, feather by feather, and a winged shell lights along them' },
    { t: [2.22, 4.3], zh: '守護：天使留在罩內，羽翼隨呼吸起伏，光環轉動；2.75、3.55 秒兩次脈衝：羽翼與光罩一亮，一道亮帶由下往上掃過罩面', en: 'hold: the angel stays inside, the wings breathe, the halo turns; pulses at 2.75 s and 3.55 s: wings and shell flare and a bright band sweeps up the dome' },
    { t: [4.24, 5.4], zh: '解除：羽翼向外彈開、光罩由下而上碎裂成光羽，碎片先快後慢飛散再下墜，天使加速升回天上，光柱與法陣熄滅', en: 'release: the wings snap open, the dome breaks up into light flecks that fly out fast, slow down and fall, the angel accelerates back up into the sky, the pillar and sigil fade' },
  ],
  layers: [
    { zh: '地面法陣：外環＋細內環、48 齒外圈、8 道細射線、符文帶（20 格）、旋轉四角星', en: 'ground sigil: outer ring with a fine inner ring, 48 outer teeth, 8 thin rays, a 20-cell rune band, a rotating four-point star' },
    { zh: '天空光柱：兩片十字相交的垂直光面（寬 1.2，淡藍白）加中央窄光芯（寬 0.5，暖白），帶向上流動的條紋；下降時最亮，守護時只剩淡淡一層', en: 'sky pillar: two crossed vertical light sheets (1.2 wide, pale blue-white) plus a narrow warm-white core (0.5 wide), with streaks flowing upward; brightest during the descent, faint while the shield holds' },
    { zh: '天使本體：面向鏡頭的 21×27 像素剪影（光環頭、張開的寬袖、鐘形長袍），中央亮、兩側暗，袍面有直向褶紋，袍腳較亮', en: 'angel body: camera-facing 21x27 pixel silhouette (round head, open wide sleeves, bell robe), bright centre and dimmer edges, vertical robe folds, brighter hem' },
    { zh: '光環：頭頂水平光環，兩段亮點繞環轉動，邊上有一顆四角星光', en: 'halo: horizontal ring above the head with two bright spots orbiting it and a four-point sparkle on its edge' },
    { zh: '雙翼：每側 8 根羽毛，沿四分之一拱形翼骨排列（內側短而下垂，中段最長），羽毛由粗到細、末端彎下垂；落地一張後整隻翼包成半球，持續時輕微呼吸', en: 'wings: 8 feathers per side fanned along a quarter-arch wing bone (short and drooping inside, longest mid-wing), tapered and curling down at the tips; after the landing flare the whole wing wraps into a dome and breathes gently' },
    { zh: '羽翼光罩：罩住施術者的圓頂（預設底部半徑 1.25，越高越窄），只在輪廓邊緣（菲涅耳）亮起，表面是拉長的羽鱗弧紋與經線', en: 'wing dome: a dome around the caster (default base radius 1.25, narrowing with height), lit only at the silhouette (fresnel), surface of stretched feather-scale arcs and meridian ribs' },
    { zh: '粒子：上升的金色光點、護罩外飄落的羽毛、解除時 22 片光羽碎片（帶阻力與重力）、落地兩圈衝擊環', en: 'particles: rising golden motes, feathers drifting down outside the dome, 22 light flecks on release (drag and gravity), two landing shock rings' },
  ],
  params: {
    wingspan: { zh: '翼展', en: 'wingspan', min: .6, max: 1.4, step: .05, value: 1 },
    shieldRadius: { zh: '護罩半徑', en: 'shield radius', min: .95, max: 1.6, step: .05, value: 1.25 },
    feathers: { zh: '羽毛數量', en: 'feathers', min: 0, max: 24, step: 1, value: 10 },
  },
  // 21 x 27 robed figure, front view, open sleeves; '#' = lit pixel
  figure: [
    '.........###.........',
    '........#####........',
    '........#####........',
    '........#####........',
    '.........###.........',
    '.........###.........',
    '.......#######.......',
    '....###.#####.###....',
    '..###...#####...###..',
    '.###....#####....###.',
    '###.....#####.....###',
    '###.....#####.....###',
    '.###...#######...###.',
    '.......#######.......',
    '......#########......',
    '......#########......',
    '.....###########.....',
    '.....###########.....',
    '....#############....',
    '....#############....',
    '...###############...',
    '...###############...',
    '..#################..',
    '..#################..',
    '.###################.',
    '.###################.',
    '#####################',
  ],

  draw(p, t) {
    const G = this.palette.gold, H = this.palette.holy, SK = this.palette.sky, TAU = p.TAU, Q = Math.PI / 2;
    const FIG = this.figure, FR = FIG.length, FC = FIG[0].length;
    const wk = p.param('wingspan'), Rd = p.param('shieldRadius');
    const LAND = 1.6, BRK = 4.3, land = t - LAND;
    const domeR = z => Rd * Math.sqrt(Math.max(.05, 1 - Math.pow((z - .18) / 2.15, 2)));

    // ----- envelopes -----
    const vis = p.smooth(.33, .4, t) * (1 - p.smooth(4.98, 5.16, t));               // angel on screen
    const fall = 1 - p.easeOutCubic(p.ph(t, .3, LAND));                            // 1 top - 0 landed
    const rise = p.easeInCubic(p.ph(t, 4.38, 5.2));                                // back up to the sky
    const zoff = fall * 3.6 + rise * 3.3
      + (land > 0 && t < BRK ? -.07 * Math.exp(-6 * land) * Math.sin(land * 20) : 0)
      + (t > 2.2 && t < BRK ? .035 * Math.sin(t * 2.2) : 0);
    const ext = Math.min(1, .22 + .78 * p.easeOutCubic(p.ph(t, .45, 1.15)));        // wings open on entry
    const open = 1 + (land > 0 ? .16 * Math.exp(-7 * land) * Math.sin(land * 24) : 0); // landing flare
    const wrap = p.easeOutCubic(p.ph(t, 1.78, 2.22)) * (1 - p.easeOutExpo(p.ph(t, BRK - .06, BRK + .38)));
    const lock = land > 0 ? Math.pow(1 - p.ph(land, 0, .22), 2) : 0;                // landing flash
    let flare = 0;
    for (const tp of [2.75, 3.55]) { const d = t - tp; if (d >= 0 && d < .7) flare = Math.max(flare, Math.pow(1 - d / .7, 3)); }

    // ----- ground light & sigil -----
    const sig = p.easeOutCubic(p.ph(t, .03, .55)), sigFade = 1 - p.easeInCubic(p.ph(t, 4.3, 5.05));
    const lit = Math.max(vis * .5, sig * sigFade * .4) * (1 + flare * .5) + lock * .55;
    p.light(0, 0, .35, 2.5, G, .62 * lit);
    const R1 = 1.5, reach = .22 + (R1 + .16) * sig, rot = .45 * t - 1.1 * (1 - p.easeOutCubic(p.ph(t, .03, 1)));
    if (sigFade > .02) {
      const sigil = (x, y, rho, ang) => {
        if (rho > reach) return 0;
        let v = Math.max(p.band(rho, R1, .034), p.band(rho, R1 - .085, .018) * .7, p.band(rho, .44, .022) * .65);
        // eight thin rays between the inner ring and the outer ring
        const s8 = TAU / 8, ar = ((ang + rot) % s8 + s8) % s8, dr = Math.min(ar, s8 - ar);
        if (rho > .6 && rho < R1 - .12 && rho * Math.sin(dr) < .045) v = Math.max(v, .75);
        // rune band: alternating glyphs and dashes
        if (rho > .6 && rho < .82) {
          const a = ((ang + rot * .6) / TAU % 1 + 1) % 1, cell = Math.floor(a * 20), uu = a * 20 - cell, vv = (rho - .6) / .22;
          v = Math.max(v, cell % 2 ? p.rune(uu * 1.15 - .08, vv * .9 + .05, cell) * .7 : (vv > .35 && vv < .65 && uu > .12 && uu < .88 ? .75 : 0));
        }
        // outer teeth
        if (rho > R1 + .04 && rho < R1 + .15 && ((ang / TAU * 48 + 48) % 1) < .32) v = Math.max(v, .55);
        // rotating four-point star outline
        const st = .34 + .62 * Math.pow(Math.abs(Math.cos(ang * 2 + rot * 1.6)), 2.2);
        if (rho > .3 && Math.abs(rho - st) < .04) v = Math.max(v, .9);
        return v;
      };
      p.decal(0, 0, .01, R1 + .2, sigil, G, .95 * sigFade * (1 + flare * .35));
    }

    // ----- sky pillar: narrow pale shaft, strong while the angel comes down, faint while the shield holds -----
    const bOpen = p.easeOutCubic(p.ph(t, .02, .48)), benv = Math.min(1, t / .12) * (1 - p.easeInCubic(p.ph(t, 4.35, 5.05)));
    if (benv > .01) {
      const zt = 4.4 * bOpen, soft = .15 + .85 * (1 - p.smooth(.6, 1, wrap));
      const beam = (u, v) => {
        const ear = 1 - Math.abs(u - .5) * 2;
        if (ear <= 0) return 0;
        const a = Math.pow(ear, 2) * (.64 + .36 * Math.sin(v * 30 - t * 6 + u * 4));
        const topFade = v < .62 ? 1 : Math.max(0, 1 - (v - .62) / .38), baseFade = v < .1 ? .5 + v / .1 * .5 : 1;
        return a * topFade * baseFade * soft;
      };
      const bw = .6, cw = .24;
      p.lquad([-bw, 0, 0], [bw, 0, 0], [bw, 0, zt], [-bw, 0, zt], beam, SK, .55 * benv);
      p.lquad([0, -bw, 0], [0, bw, 0], [0, bw, zt], [0, -bw, zt], beam, SK, .55 * benv);
      p.lquad([-cw, 0, 0], [cw, 0, 0], [cw, 0, zt], [-cw, 0, zt], beam, H, .5 * benv);
      p.lquad([0, -cw, 0], [0, cw, 0], [0, cw, zt], [0, -cw, zt], beam, H, .5 * benv);
    }

    // ----- angel body, halo -----
    const AW = 1.36, AH = AW * FR / FC, zc = 1.02 + zoff;
    if (vis > .01) {
      p.glow(0, 0, zc + .1, .74, G, .46 * vis * (1 + flare * .25));
      const maskFn = (u, v) => {
        const col = Math.min(FC - 1, Math.floor((u + 1) * .5 * FC)), row = Math.min(FR - 1, Math.floor((1 - v) * .5 * FR));
        if (FIG[row][col] !== '#') return 0;
        const ax = Math.abs(u);
        let b = .86 - .44 * ax * ax;                        // rounded shading across the body
        if (row >= 13 && col % 3 === 0) b *= .74;           // robe folds
        if (row >= 24) b = Math.min(.96, b + .1);           // brighter hem
        if (row <= 4) b = Math.min(1, b + .14);             // brighter head
        return b;
      };
      p.card(0, 0, zc, AW, AH, maskFn, H, vis);
      p.glow(0, 0, zc + AH * .25, .17, H, .45 * vis);       // head shine
      const hz = zc + AH / 2 + .12;
      p.ring(0, 0, hz, .27, .04, G, 1.05 * vis, { fn: a => .8 + .2 * Math.pow(Math.max(0, Math.cos(a * 2 - t * 3.2)), 3) });
      const ha = t * 2.4;
      p.sparkle(Math.cos(ha) * .27, Math.sin(ha) * .27, hz, 2, H, .9 * vis);
    }

    // ----- wings: 8 feathers per side, camera-independent world space -----
    if (vis > .01) {
      const bez = (a, b, c, x) => { const m = 1 - x; return m * m * a + 2 * m * x * b + x * x * c; };
      const zSh = zc + AH / 2 - (7.3 / FR) * AH, NS = 8, e = ext * open;
      // wings spread along the screen-right axis of each camera, so both wings read at full width in all modes
      const q2 = Math.SQRT1_2, m3 = p.mode, EXx = m3 === '2d' ? 1 : m3 === '25d' ? q2 : Math.cos(.5), EXy = m3 === '2d' ? 0 : m3 === '25d' ? -q2 : -Math.sin(.5);
      const EYx = -EXy, EYy = EXx;
      // wing-local (a = outward screen-right, b = towards the viewer) to world
      const W2 = (a, b, z) => [a * EXx + b * EYx, a * EXy + b * EYy, z];
      const wrapP = (q, s, fi, u) => {
        const a = q[0] * EXx + q[1] * EXy, b = q[0] * EYx + q[1] * EYy;
        const azS = Math.atan2(b, a);
        const phi = .34 + .62 * fi + .86 * u + .05 * Math.sin(t * 1.7 + fi * 2.5 + u * 3 + s);
        const azT = s > 0 ? phi : Math.PI - phi;
        const az = azS + (azT - azS) * wrap;
        const r = p.lerp(Math.hypot(a, b), domeR(q[2]) * (1 + .025 * Math.sin(t * 1.9 + fi * 1.5 + s) + flare * .05), wrap);
        return W2(Math.cos(az) * r, Math.sin(az) * r, q[2] + .04 * Math.sin(t * 2.3 + fi * 3 + s) * wrap);
      };
      const wI = vis * (1 + flare * .18);
      for (const s of [-1, 1]) {
        // wing bone
        let prev = null;
        for (let j = 0; j <= 6; j++) {
          const fi = j / 6, a = s * (.17 + (bez(.17, .92, 1.5, fi) - .17) * e * wk), z = zSh + bez(0, .44, .16, fi) * e * wk;
          const q = wrapP(W2(a, .02 * Math.sin(t * 2 + fi * 4 + s) * fi, z), s, fi, 0);
          if (prev) p.line(prev, q, .13, G, 1.15 * wI, { w1: .08, i1: .85 * wI });
          prev = q;
        }
        // feathers
        for (let k = 0; k < NS; k++) {
          const fi = k / (NS - 1);
          const ra = s * (.17 + (bez(.17, .92, 1.5, fi) - .17) * e * wk), rz = zSh + bez(0, .44, .16, fi) * e * wk;
          const th = (.16 + 1.05 * fi) * (1 + .5 * (open - 1));
          const fl = wk * e * (.56 + .54 * Math.sin(Math.PI * Math.pow(fi, .85)));
          const at = u => {
            const a = th * (1 - .3 * u), wig = Math.sin(t * 2.1 + k * .9 + s * 1.7 + u * 2.6) * .05 * u * ext;
            return wrapP(W2(ra + s * Math.sin(a) * fl * u, wig - .12 * u * u * fl, rz - Math.cos(a) * fl * u), s, fi, u);
          };
          const A = at(0), B = at(.5), C = at(1);
          p.line(A, B, .11, G, 1 * wI, { w1: .085, i1: .92 * wI });
          p.line(B, C, .085, G, .92 * wI, { w1: .012, i1: .38 * wI });
        }
      }
    }

    // ----- winged dome: fresnel rim, feather-scale arcs, meridian ribs, pulse bands -----
    const domeI = p.easeOutCubic(p.ph(wrap, .25, 1)) * (1 - p.easeInCubic(p.ph(t, BRK, BRK + .25)));
    if (domeI > .02) {
      let band = -1;
      for (const tp of [2.75, 3.55]) { const d = t - tp; if (d >= 0 && d < .6) band = Math.max(band, p.easeOutCubic(d / .5) * 1.05); }
      const off = p.ph(t, BRK, BRK + .25);
      p.shell(0, 0, .05, Rd, (nx, ny, nz, rim) => {
        const lat = Math.asin(Math.min(1, Math.max(0, nz))) / Q;
        if (off > 0 && p.r(Math.floor(lat * 7), 5) * .8 + lat * .2 < off) return 0;
        let v = Math.pow(rim, 2) * 1.35 * (1 + flare * .5);
        const az = Math.atan2(ny, nx);
        // meridian ribs
        if (Math.abs(Math.sin(az * 7 + lat * 1.8 + t * .5)) < .09) v = Math.max(v, .34 + .24 * lat);
        // staggered scale arcs
        const row = lat * 5 - t * .32, fy = row - Math.floor(row), fx = az / TAU * 14 + Math.floor(row) * .5, fxx = fx - Math.floor(fx);
        if (Math.abs(fy - .14) < .05 && fxx > .15 && fxx < .85) v = Math.max(v, .28 + .18 * lat);
        if (band >= 0) v = Math.max(v, p.band(lat, band, .14) * (1.1 - .4 * band));
        if (flare > 0) v *= 1 + flare * .25;
        return v;
      }, H, domeI, { zmin: 0, back: .42 });
      p.ring(0, 0, .04, Rd, .05, G, (.85 + .3 * flare) * domeI);
    }

    // ----- landing flash, star rays, shock rings -----
    if (land >= 0 && land < .3) {
      const f = Math.pow(1 - land / .3, 2);
      p.glow(0, 0, 1.12, .6 + f * .8, G, 1.2 * f);
      p.card(0, 0, 1.08, 2.8, 2.8, (u, v) => {
        const rho = Math.hypot(u, v), ang = Math.atan2(v, u);
        const spike = Math.pow(Math.abs(Math.cos(ang * 4 + .4)), 30);
        return rho > .08 ? spike * Math.max(0, 1 - rho * .9) : 0;
      }, H, 1.25 * f, { add: true });
      p.sparkle(0, 0, 1.08, 12, H, 1.1 * f);
    }
    for (let i = 0; i < 2; i++) {
      const ra = land - i * .07;
      if (ra > 0 && ra < .62) {
        const k = ra / .6, rr = .3 + p.easeOutExpo(k) * (1.9 + i * .35);
        p.ring(0, 0, .03, rr, .16 * Math.pow(1 - k, 1.5) + .015, G, (1 - k * .85) * (i ? .7 : 1.1));
      }
    }

    // ----- release: light flecks thrown off the dome, drag + gravity -----
    const ba = t - BRK;
    if (ba > 0 && ba < 1.1) {
      const nFl = Math.round(22 * p.density);
      for (let k = 0; k < nFl; k++) {
        const ang = p.r(k, 31) * TAU, z0 = .2 + p.r(k, 32) * 1.75, rz = domeR(z0), d = p.drag(2.4 + p.r(k, 33) * 2.4, 3.4, ba);
        const x = Math.cos(ang) * (rz + d), y = Math.sin(ang) * (rz + d), z = z0 + d * .35 - 2.6 * ba * ba;
        if (z > .02 && d < 3) p.dot(x, y, z, G, (1 - ba / 1.1) * 1.05, k % 3 ? 1 : 2);
      }
    }

    // ----- drifting feathers & rising motes -----
    const nF = Math.round(p.param('feathers') * p.density), fVis = p.smooth(.45, .9, t) * (1 - p.smooth(4.9, 5.35, t));
    if (fVis > .01) for (let k = 0; k < nF; k++) {
      const per = 1.9 + p.r(k, 1) * .9, u = ((t + p.r(k, 2) * 7) % per) / per, a = p.r(k, 3) * TAU, rad = .35 + p.r(k, 4) * .85;
      const x = Math.cos(a) * rad + Math.sin(u * 4 + k) * .22 * u, y = Math.sin(a) * rad * .8 + Math.cos(u * 3 + k) * .12 * u;
      const z = 1.45 + p.r(k, 5) * .5 - 1.45 * u - .55 * u * u;
      if (z < .05) continue;
      p.line([x, y, z], [x + Math.sin(u * 5 + k) * .09, y, z - .17], .06, G, .9 * (1 - u) * fVis, { w1: .015, i1: .3 * (1 - u) * fVis });
    }
    const nM = Math.round(16 * p.density), mVis = Math.min(1, p.ph(t, .05, .3)) * (1 - p.ph(t, BRK, 5.1));
    if (mVis > .01) for (let k = 0; k < nM; k++) {
      const u = (t * .34 + p.r(k, 21)) % 1, ang = p.r(k, 22) * TAU, rad = (.3 + p.r(k, 23) * .9) * Rd / 1.25 * (1 - .2 * u);
      p.dot(Math.cos(ang) * rad, Math.sin(ang) * rad, .08 + p.easeOutCubic(u) * 2.1, G, .95 * (1 - u) * mVis, k % 4 ? 1 : 2);
    }
  },
});
