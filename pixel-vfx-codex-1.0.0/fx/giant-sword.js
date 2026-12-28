// Espada Gigante / Giant Sword — original warrior R (ultimate): a giant crimson sword tears out of a rift in the sky and plummets point-first onto the target.
// The impact cracks the ground, sends shock rings, dust and rocks flying; the blade stays planted pulsing with red energy, then lifts off and dissolves into rising motes.
PXFX.define({
  id: 'giant-sword',
  loop: 4.2,
  beats: [
    { t: .16, kind: 'cast', power: .5 },
    { t: 1.55, kind: 'hit', power: 1.35 },
    { t: 2.88, kind: 'pulse', power: .6 },
  ],
  tune: { hitstop: .16, shake: 3, flash: .85, snap: 1.9 },
  view: { r: 2.05, h: 2.5, z: .62 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    body: ['#2c0d12', '#4e1418', '#7e1e1c', '#b62d22', '#e24a32', '#ff8a5c'],   // solid crimson metal (shaded facets)
    blade: ['#6d3603', '#a13b0e', '#d5482f', '#ed797a', '#ffc0da', '#fff5fb'],   // red emissive light (edges, halo, sparks)
    dust: ['#96897a', '#b3a593', '#d0c3ac', '#ece1cc'],
    rock: ['#4a3a34', '#6e584c', '#93786a', '#b89a86', '#dcc0a8'],
    crack: ['#1c0c0e', '#2c1113', '#3e1716', '#55201b'],
  },
  timeline: [
    { t: [.12, .7], zh: '天空裂口：目標上方天空撕開一道鋸齒狀的紅色裂口，閃著白熱核心，往下掉火星並朝地面劈出細小雷電；地面同時畫出一個紅色瞄準法陣並越轉越快', en: 'sky rift: a jagged red rift tears open in the sky above the target with a white-hot core, dropping sparks and crackling thin lightning down to the ground; a red aiming sigil draws itself on the ground, spinning faster and faster' },
    { t: [.7, 1.55], zh: '墜落：巨大的深紅寶劍從裂口掉出，劍尖朝下越掉越快，一開始微微歪斜再擺正；身後拖著紅色尾焰、速度線與火星，地面上劍的陰影越來越大', en: 'fall: the giant crimson sword drops out of the rift point-first, faster and faster, slightly tilted at first and straightening out; it drags a red tail, speed lines and embers while its shadow swells on the ground' },
    { t: [1.55, 2.1], zh: '命中：劍尖砸進地面，白熱閃光＋12 道星爆，四圈地面衝擊環（紅白、塵、紅、細紅）與兩圈半空光環，鋸齒裂縫與撞擊坑以劍為中心炸開並透出紅光，塵霧翻滾、落石飛濺、火星四射；寶劍牢牢插在地上微微顫抖', en: 'hit: the tip slams into the ground with a white-hot flash and a 12-ray starburst, four ground shock rings (white-red, dust, red, thin red) and two mid-air rings; jagged cracks and a crater burst open around the blade glowing red, dust rolls out, rocks fly and embers spray; the sword stays planted and trembles' },
    { t: [2.1, 2.88], zh: '插入：劍立在地上，一圈圈光環沿著劍身往上收，兩道亮脈衝從劍尖流到劍柄，裂縫紅光持續閃爍', en: 'planted: the sword stands in the ground, rings climb the blade, two bright pulses flow from tip to hilt and the cracks keep glowing' },
    { t: [2.88, 3.55], zh: '消散：寶劍離地緩緩抬起並越升越快，同時抖色淡出化成紅光星粒往天上飄散；裂縫與餘塵逐漸熄滅', en: 'dissolve: the sword lifts off, rising faster and faster while it dithers away into red motes drifting upward; cracks and leftover dust fade out' },
    { t: [3.55, 4.2], zh: '空（只等下一次技能）', en: 'empty (waiting for the next cast)' },
  ],
  layers: [
    { zh: '天空裂口：目標正上方的鋸齒狀透鏡裂口，白熱核心＋紅邊，外圈一團紅光暈，周圍劈出細雷電並掉下火星', en: 'sky rift: a jagged lens-shaped tear right above the target with a white-hot core and red rim, a red halo around it, thin bolts crackling down and falling sparks' },
    { zh: '瞄準法陣：地面上的紅色法陣（外圈粗環＋細線、內圈、16 道刻度、4 個向內箭形、中心點與收縮的掃描環），邊轉邊變快', en: 'aiming sigil: a red ground sigil (thick outer ring plus hairline, inner ring, 16 ticks, 4 inward chevrons, a centre dot and a contracting scan ring) that spins faster as the sword approaches' },
    { zh: '巨劍：深紅金屬實體（菱形斷面劍身、長 2.05、寬 0.62、尖端 0.62 收尖；結晶狀十字護手寬 1.8；握柄與球形柄頭），切面受光、發光稜線與白色熾熱刃口，總長約 3.1', en: 'giant sword: a solid crimson metal blade (diamond cross-section, 2.05 long, 0.62 wide, 0.62 tapered tip; crystalline crossguard 1.8 wide; grip and round pommel) with lit facets, glowing ridge and white-hot edges, about 3.1 long in total' },
    { zh: '墜落尾跡：劍身後方的收尖紅色尾焰、三條從劍柄與護手兩端往上拉出的光和隨機速度線，以及沿路掉落的火星', en: 'fall trail: a tapering red tail behind the blade, three streaks pulled up from the pommel and both guard tips, random speed lines, and embers shed along the way' },
    { zh: '命中：白熱閃光＋星爆、四圈地面衝擊環、兩圈半空光環、14 團向外翻滾的塵霧與 6 段上升塵柱、預設 14 塊帶重力與一次彈跳的碎石、預設 22 粒火星、鋸齒裂縫與撞擊坑', en: 'hit: white-hot flash and starburst, four ground shock rings, two mid-air rings, 14 dust puffs rolling outward with a 6-part rising dust plume, 14 gravity debris chunks with one bounce (default), 22 embers (default), jagged cracks and a crater' },
    { zh: '插入與消散：劍顫抖、光暈脈動、沿劍身上升的光環與兩道亮脈衝；消散時整把劍邊升邊抖色淡出，化成向上飄散的紅光星粒', en: 'planted and dissolve: the sword trembles, its halo pulses, rings climb the blade and two bright pulses run tip to hilt; on dissolve the whole sword rises while dithering out into red motes drifting upward' },
  ],
  params: {
    size: { zh: '寶劍大小', en: 'sword size', min: .8, max: 1.25, step: .05, value: 1 },
    cracks: { zh: '裂縫數量', en: 'crack count', min: 5, max: 16, step: 1, value: 10 },
    debris: { zh: '碎石數量', en: 'debris count', min: 0, max: 28, step: 1, value: 14 },
    sparks: { zh: '火星數量', en: 'ember count', min: 0, max: 40, step: 1, value: 22 },
  },

  draw(p, t) {
    const BD = this.palette.body, B = this.palette.blade, DU = this.palette.dust, RK = this.palette.rock, CR = this.palette.crack;
    const TAU = p.TAU, SZ = p.param('size'), NC = Math.max(5, Math.round(p.param('cracks')));
    const nDeb = Math.round(p.param('debris') * p.density), nSpark = Math.round(p.param('sparks') * p.density);
    const TEL = .12, T_FALL0 = .7, T_HIT = 1.55, T_PULL = 2.88, T_GONE = 3.58, END = 4.2;
    const Z_RIFT = 2.82, Z_START = 4.45, BURY = .17, RT = 1.28 * SZ;
    const flat = p.mode === '2d';
    const ia = t - T_HIT;

    // sword framing: local frame (s across, f toward the camera, h up from the tip)
    const yaw = flat ? 0 : Math.PI / 4;
    const RX = Math.cos(yaw), RY = -Math.sin(yaw), FX = Math.sin(yaw), FY = Math.cos(yaw);
    const uf = p.ph(t, T_FALL0, T_HIT), landed = t >= T_HIT;
    const dU = p.ph(t, T_PULL, T_GONE), lift = landed ? .5 * SZ * p.easeInCubic(dU) : 0;
    const Z_END = -BURY * SZ;
    const zTipAt = u => Z_START + (Z_END - Z_START) * Math.pow(u, 2.2);
    const bz = landed ? Z_END + lift : zTipAt(uf);
    const trem = landed ? .022 * SZ * Math.exp(-Math.max(0, ia) * 2.2) + .012 * SZ * p.smooth(T_PULL, T_PULL + .2, t) * (1 - dU) : 0;
    const tf = Math.floor(t * 30);
    const bx = (p.r(tf, 5) - .5) * 2 * trem, by = (p.r(tf, 6) - .5) * 2 * trem;
    const tilt = landed ? .04 * Math.exp(-Math.max(0, ia) * 5) * Math.sin(Math.max(0, ia) * 34) : .3 * Math.pow(1 - uf, 1.6) + .02 * Math.sin(t * 16) * (1 - uf);
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const W = (s, f, h) => [bx + RX * (s * SZ * ct + h * SZ * st) + FX * f * SZ, by + RY * (s * SZ * ct + h * SZ * st) + FY * f * SZ, bz + h * SZ * ct - s * SZ * st];

    const puff = (x, y, z, sz, alpha, seed) => {
      if (sz < .04 || alpha < .03) return;
      if (flat) { for (let j = 0; j < 4; j++) p.dot(x + (p.r(seed * 4 + j, 75) - .5) * sz * 2.2, y + (p.r(seed * 4 + j, 76) - .5) * sz * 1.2, z + (p.r(seed * 4 + j, 77) - .3) * .3, DU, Math.min(1, alpha * 1.5), j % 2 ? 1 : 2); }
      else p.ball(x, y, z + .1, sz, DU, { alpha: Math.min(.9, alpha), rough: .6, shadow: false, seed });
    };

    // ---------- sky rift ----------
    const rOpen = Math.min(1.12, p.easeOutBack(p.ph(t, TEL, TEL + .3), 2.2)) * (1 - p.easeInCubic(p.ph(t, T_FALL0 + .04, T_FALL0 + .44)));
    if (rOpen > .02) {
      const rw = 1.3 * SZ * rOpen, rh = .46 * SZ * rOpen;
      p.glow(0, 0, Z_RIFT, 1.1 * SZ * rOpen, B, .8 * Math.min(1, rOpen), { pow: 2.3 });
      p.card(0, 0, Z_RIFT, rw * 1.12, rh * 1.2, (u, v) => {
        const lens = Math.sqrt(Math.max(0, 1 - u * u));
        const lim = lens * (.62 + .18 * Math.sin(u * 15 + t * 26) * lens + .1 * Math.sin(u * 33 - t * 17) * lens);
        if (lim < .03) return 0;
        const d = Math.abs(v) / lim;
        return d >= 1 ? 0 : d < .34 ? 1.25 : d < .68 ? .85 : .45 * (1 - d) / .32;
      }, B, 1.15 * Math.min(1.1, rOpen));
      // crackling bolts from the rift down to the target while the sword comes out
      if (t > TEL + .2 && t < T_FALL0 + .06) {
        const fSeg = Math.floor(t * 12);
        p.bolt([(p.r(fSeg, 42) - .5) * rw * .8, 0, Z_RIFT - .08], [(p.r(fSeg, 43) - .5) * RT * 1.1, (p.r(fSeg, 44) - .5) * RT * 1.1, .03], B, { seed: fSeg * 3 + 1, jag: .16, depth: 4, w: .045, I: .8, glow: .45, branches: 1 });
      }
      // sparks dropping out of the rift
      const nS = Math.round(6 * p.density);
      for (let k = 0; k < nS && t > TEL + .2; k++) {
        const per = .55, age = (t - TEL - .2 + p.r(k, 45) * per) % per;
        if ((t - TEL - .2) / per + p.r(k, 45) < 1) continue;
        const szp = Z_RIFT - .1 - 1.4 * age - 3.4 * age * age;
        if (szp < .04) continue;
        p.dot((p.r(k, 46) - .5) * rw * 1.2 * (.4 + age), (p.r(k, 47) - .5) * .3, szp, B, (1 - age / per) * .95, age > .28 ? 1 : 2);
      }
    }

    // ---------- aiming sigil on the ground ----------
    const telEnv = p.env(t, .16, .46, T_HIT, T_HIT + .14);
    if (telEnv > .02) {
      const fill = p.ph(t, .16, T_HIT), sp = .9 + 2.2 * fill;
      const pulse = .8 + .2 * Math.sin(t * (9 + 14 * fill));
      p.decal(0, 0, .011, RT * 1.06, (x, y, rho, ang) => {
        const rn = rho / RT; if (rn > 1.06) return 0;
        let v = 0;
        const dO = Math.abs(rn - 1); if (dO < .036) v = Math.max(v, 1 - dO / .036 * .45);
        const dH = Math.abs(rn - .972); if (dH < .012) v = Math.max(v, .9);
        const dI = Math.abs(rn - .72); if (dI < .022) v = Math.max(v, .82 - dI / .022 * .4);
        const a = ang - t * sp;
        // 16 radial ticks (alternating long and short) between the rings
        const k = a / TAU * 16, kf = Math.floor(k), f = k - kf;
        if (rn > .755 && rn < .92 && Math.abs(f - .5) < ((kf & 1) ? .09 : .17)) v = Math.max(v, .85);
        // 4 inward chevrons
        const a4 = a / TAU * 4, f4 = a4 - Math.floor(a4) - .5;
        if (rn > .4 && rn < .6) {
          const lat = f4 * (TAU / 4) * rn, arm = (rn - .4) * .95;
          if (Math.abs(Math.abs(lat) - arm) < .03) v = Math.max(v, .98);
        }
        // contracting scan ring + centre mark
        const dS = Math.abs(rn - (.93 - .7 * fill)); if (dS < .02) v = Math.max(v, .6);
        if (rn < .075) v = Math.max(v, .95);
        return v;
      }, B, telEnv * pulse * (.6 + .4 * fill));
    }

    // ---------- shadow of the falling sword ----------
    if (t >= T_FALL0 && !landed) {
      for (const h of [.3, .9, 1.5, 2.1, 2.8]) {
        const zz = bz + h * SZ; if (zz < .05) continue;
        p.shadow(0, 0, zz, (.24 + .05 * h) * SZ, .55 * uf + .2);
      }
    }

    // ---------- fall trail: tail, streaks, speed lines, embers ----------
    if (t >= T_FALL0 && t < T_HIT + .05) {
      const sp = Math.pow(uf, 1.25), fadeOut = 1 - p.ph(t, T_HIT, T_HIT + .05);
      // tapering comet tail behind the blade
      const tz0 = bz + .7 * SZ, tailLen = 2.3 * SZ * sp, n = 6, TL = [], TR = [];
      for (let i = 0; i <= n; i++) {
        const q = i / n, wq = .44 * SZ * (1 - q) * (.82 + .18 * Math.sin(q * 9 + 3)), z = tz0 + tailLen * q;
        TL.push([RX * -wq, RY * -wq, z]); TR.push([RX * wq, RY * wq, z]);
      }
      p.ribbon(TL, TR, (uu, v) => {
        const core = Math.pow(Math.max(0, 1 - Math.abs(v - .5) * 2), 1.4);
        return (1 - uu) * (1 - uu * .6) * (core * 1.05 + .16) * (.72 + .28 * Math.sin(uu * 26 - t * 55 + v * 6)) * (.5 + .5 * sp);
      }, B, 1.05 * fadeOut);
      // streaks pulled up from the pommel and both guard tips
      for (const [s0, f0, h0, L0, w0] of [[0, 0, 3.1, 1.1, .05], [-.9, 0, 2.39, 1.5, .055], [.9, 0, 2.39, 1.5, .055], [0, .12, 1.3, 1.35, .04]]) {
        const a = W(s0, f0, h0), len = L0 * SZ * sp;
        if (len > .05) p.line(a, [a[0], a[1], a[2] + len], w0 * SZ, B, .95 * fadeOut * (.55 + .45 * sp), { w1: .01, i1: 0 });
      }
      // speed lines around the sword
      for (let k = 0; k < 4; k++) {
        const sx = (p.r(k, 31) - .5) * 1.5 * SZ, sy = (p.r(k, 32) - .5) * 1.2 * SZ;
        const z0 = bz + (.7 + 1.1 * p.r(k, 33)) * SZ, len = (.7 + .9 * p.r(k, 34)) * SZ * sp;
        const fl = .55 + .45 * Math.sin(t * 50 + k * 2.1);
        p.line([sx, sy, z0], [sx, sy, z0 + len], .03 * SZ, B, .62 * fl * (.35 + .65 * sp) * fadeOut, { w1: .01, i1: 0 });
      }
      // embers shed along the way
      const nE = Math.round(12 * p.density);
      for (let k = 0; k < nE; k++) {
        const ub = .45 + p.r(k, 20) * .53, tb = p.lerp(T_FALL0, T_HIT, ub), age = t - tb;
        if (age <= 0 || age >= .34) continue;
        const hb = (p.r(k, 21) * 2.6 + .15) * SZ, sb = (p.r(k, 22) - .5) * .46 * SZ;
        const x = RX * sb + (p.r(k, 23) - .5) * 1.1 * age, y = RY * sb + (p.r(k, 24) - .5) * .9 * age, z = zTipAt(ub) + hb + .5 * age - 1.6 * age * age;
        if (z < .04) continue;
        p.line([x, y, z], [x, y, z + .14], .055, B, (1 - age / .34) * 1.05, { w1: .02, i1: .2 });
      }
    }

    // ---------- ground light ----------
    const impactFl = ia >= 0 ? Math.pow(1 - p.ph(ia, 0, .28), 2) : 0;
    const lightI = .3 * telEnv + (t >= T_FALL0 && t < T_HIT ? .65 * uf * uf : 0) + (ia >= 0 ? 1.05 * impactFl + .42 * (1 - p.ph(ia, 0, 2.2)) * (1 - p.easeInCubic(p.ph(t, T_PULL, T_GONE + .1))) : 0);
    if (lightI > .02) p.light(0, 0, .04, 2.4 * SZ, B, Math.min(1.2, lightI));

    // ---------- impact: cracks, rings, dust, rocks, sparks, flash ----------
    if (ia >= 0) {
      const cg = p.easeOutExpo(p.ph(ia, 0, .22)), cFade = 1 - p.easeInCubic(p.ph(t, T_PULL + .1, END - .16));
      if (cg > .02 && cFade > .02) {
        const RMAX = 1.75 * SZ, pitR = a => (.36 + .05 * Math.sin(a * 5 + 1.1) + .035 * Math.sin(a * 9 + .4)) * SZ * cg;
        const crackAt = (rho, ang, wMul) => {
          const i = ((Math.round(ang / TAU * NC) % NC) + NC) % NC, ac = i / NC * TAU;
          let da = ang - ac; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU;
          const Li = (.42 + .58 * p.r(i, 52)) * RMAX * cg;
          if (rho <= .05 || rho >= Li) return 0;
          const wob = (p.noise(rho * 3.4 / SZ + i * 7.7, i * 3.3 + 1.1) - .5) * .7 * SZ * Math.min(1, rho / (.55 * SZ));
          const perp = rho * da - wob, wC = (.095 * Math.pow(1 - rho / Li, .7) + .018) * SZ * wMul;
          return Math.abs(perp) < wC ? 1 - Math.abs(perp) / wC * .5 : 0;
        };
        // dark cracks + pit
        p.decal(0, 0, .012, RMAX * 1.05, (x, y, rho, ang) => Math.max(crackAt(rho, ang, 1), rho < pitR(ang) ? 1 : 0), CR, 1.05 * cFade);
        // red-hot glow inside the cracks and the pit
        const gI = cFade * (1.2 * impactFl + (.52 + .14 * Math.sin(t * 12)) * (1 - .75 * p.ph(ia, .5, 2.6)));
        if (gI > .03) p.decal(0, 0, .014, RMAX * 1.05, (x, y, rho, ang) => {
          const pr = pitR(ang);
          if (rho < pr * .82) return .95 - .55 * (rho / (pr * .82));
          return crackAt(rho, ang, .45);
        }, B, gI);
      }
      // white-hot flash and sparkles at the tip
      if (impactFl > .02) {
        p.glow(0, 0, .38 * SZ, (.55 + .6 * impactFl) * SZ, B, 1.15 * impactFl, { pow: 1.8 });
        p.glow(0, 0, .32 * SZ, (.5 + .5 * impactFl) * SZ, DU, .85 * impactFl, { pow: 1.8 });
        p.sparkle(0, 0, .55 * SZ, Math.round(10 + 6 * impactFl), B, 1.35 * impactFl);
      }
      // 12-ray starburst card
      if (ia < .34) {
        const k = ia / .34, size = (2.55 - .5 * p.easeOutCubic(k)) * SZ;
        p.card(0, 0, .52 * SZ, size, size, (u, v) => {
          const rho = Math.hypot(u, v), ang = Math.atan2(v, u);
          const rL = Math.pow(Math.abs(Math.cos(ang * 6 + .35)), 22) * Math.pow(Math.max(0, 1 - rho), .8);
          const rS = Math.pow(Math.abs(Math.cos(ang * 6 + .35 + Math.PI / 6)), 34) * .62 * Math.pow(Math.max(0, 1 - rho * 1.12), .8);
          const core = Math.pow(Math.max(0, 1 - rho * 4.2), 2) * 1.15;
          return Math.min(1.45, (rL + rS + core) * 1.15);
        }, B, 2.3 * Math.pow(1 - k, .75));
      }
      // ground shock rings: white-red, dust, red, thin red
      const rings = [[0, .62, 2.55, .15, 1.2, B], [.05, .9, 2.1, .22, 1.0, DU], [.11, .8, 1.7, .16, .8, B], [.18, .85, 2.35, .08, .62, B]];
      for (const [dl, dur, rmax, w0, I0, ramp] of rings) {
        const ra = ia - dl; if (ra <= 0 || ra >= dur) continue;
        const k = ra / dur, rr = (.3 + p.easeOutExpo(k) * rmax) * SZ;
        p.ring(0, 0, .04, rr, w0 * SZ * Math.pow(1 - k, 1.5) + .02, ramp, (1 - k * .85) * I0);
      }
      // mid-air rings bursting off the blade
      for (let i = 0; i < 2; i++) {
        const ra = ia - i * .09; if (ra <= 0 || ra >= .55) continue;
        const k = ra / .55, rr = (.25 + p.easeOutExpo(k) * (1.4 - i * .35)) * SZ;
        p.ring(0, 0, (.8 + i * .65) * SZ, rr, .09 * Math.pow(1 - k, 1.4) + .02, B, (1 - k) * (1.0 - i * .25));
      }
      // rings climbing the planted blade
      if (t < T_PULL + .15) {
        for (let i = 0; i < 2; i++) {
          const ph = (((ia - .35 + i * .3) / .6) % 1 + 1) % 1;
          if (ia < .35 + i * .1) continue;
          const a = 1 - ph;
          p.ring(0, 0, (.15 + ph * 1.6) * SZ, (.42 + ph * .3) * SZ, .05 * SZ, B, Math.sin(Math.PI * ph) * .75 * a);
        }
      }
      // dust rolling outward
      const ND = 14;
      for (let k = 0; k < ND; k++) {
        const u = p.ph(ia, k * .012, .98 + k * .035);
        if (u <= 0 || u >= 1) continue;
        const ang = k / ND * TAU + .3, out = (.24 + p.easeOutExpo(u) * 1.95 * SZ);
        const dx = Math.cos(ang) * out, dy = Math.sin(ang) * out * .95, dz = .14 + u * .62;
        const sz = (.22 + u * .5) * SZ;
        if (flat) { for (let j = 0; j < 6; j++) p.dot(dx + (p.r(k * 8 + j, 80) - .5) * sz * 2.2, dy + (p.r(k * 8 + j, 81) - .5) * sz * 1.1, dz + (p.r(k * 8 + j, 82) - .3) * .3, DU, .95 * (1 - u), j % 2 ? 1 : 2); }
        else p.ball(dx, dy, dz, sz, DU, { alpha: .76 * (1 - u * u), rough: .6, shadow: false, seed: k + 30 });
      }
      // dust plume rising on both sides of the blade
      for (let k = 0; k < 6; k++) {
        const u = p.ph(ia, .05 + k * .05, 1.15 + k * .06);
        if (u <= 0 || u >= 1) continue;
        const side = k % 2 ? 1 : -1, off = (.34 + .2 * u + (k >> 1) * .12) * side * SZ;
        puff(RX * off + FX * .2 * SZ, RY * off + FY * .2 * SZ, .16 + (k >> 1) * .34 + p.easeOutCubic(u) * .85, (.17 + .2 * u) * SZ, .55 * (1 - u * u), k + 60);
      }
      // debris chunks: gravity + one bounce, fading as they settle
      const debA = p.clamp((1.62 - ia) / .28, 0, 1);
      if (debA > .02) for (let k = 0; k < nDeb; k++) {
        if (ia > 1.65) break;
        const big = k % 4 === 0, ang = p.r(k, 60) * TAU, sp = (big ? 1.15 : 1.65) + p.r(k, 61) * (big ? 1.6 : 2.5), vz = 1.9 + p.r(k, 62) * 3.1, g = 7.5;
        const vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp;
        let tt = ia, x = vx * tt, y = vy * tt, z = .12 + vz * tt - g * tt * tt * .5;
        const land = (vz + Math.sqrt(vz * vz + 2 * g * (.12 - .06))) / g;
        if (tt > land) { const b = tt - land; x = vx * land + vx * .42 * b; y = vy * land + vy * .42 * b; z = Math.max(.0, .06 + vz * .28 * b - g * b * b * .5); }
        const rr = (big ? .13 + p.r(k, 63) * .07 : .065 + p.r(k, 63) * .05) * (.8 + .2 * SZ);
        p.rock(x, y, Math.max(rr * .5, z + rr), rr, RK, k * 11 + 3, { shadow: false, alpha: debA });
      }
      // embers spraying out
      for (let k = 0; k < nSpark; k++) {
        const age = ia - p.r(k, 70) * .06, life = .45 + p.r(k, 71) * .35;
        if (age <= 0 || age >= life) continue;
        const ang = p.r(k, 72) * TAU, sp = 1.6 + p.r(k, 73) * 3.2, vz = 1.6 + p.r(k, 74) * 3.4;
        const d = p.drag(sp, 2.6, age), dp = p.drag(sp, 2.6, Math.max(0, age - .04));
        const ez = .25 + vz * age - 4.4 * age * age;
        if (ez < .03) continue;
        const pz = .25 + vz * (age - .04) - 4.4 * (age - .04) * (age - .04);
        p.line([Math.cos(ang) * d, Math.sin(ang) * d, ez], [Math.cos(ang) * dp, Math.sin(ang) * dp, Math.max(.02, pz)], .065, B, (1 - age / life) * 1.1, { w1: .025, i1: .3 });
      }
    }

    // ---------- light column behind the sword ----------
    const colI = (landed ? Math.min(1.1, 1.15 * Math.pow(1 - p.ph(ia, 0, .95), 1.5) + .28) : 0) * (1 - p.smooth(T_PULL, T_PULL + .2, t));
    if (colI > .02) {
      const ch = 3.25 * SZ, n = 6, CL = [], CRr = [];
      for (let i = 0; i <= n; i++) { const q = i / n, wq = .56 * SZ * (1 - .22 * q); CL.push([-RX * wq, -RY * wq, .02 + ch * q]); CRr.push([RX * wq, RY * wq, .02 + ch * q]); }
      p.ribbon(CL, CRr, (u, v) => Math.pow(1 - u, 1.3) * (1 - Math.abs(v - .5) * 2) * (.34 + .1 * Math.sin(u * 14 - t * 10)), B, colI);
    }

    // ---------- the giant sword ----------
    const swordA = 1 - p.smooth(.3, 1, dU), showSword = t >= T_FALL0 && swordA > .02 && t < T_GONE;
    if (showSword) {
      const HB = 2.05, WB = .31, TT = .62, TF = .095, GW = .9, GH = .25, GR2 = .18, TC = .16;
      const g0 = HB + .4, g1 = g0 + .4, hg = HB + .15;
      const hw = h => h < TT ? WB * h / TT : WB;
      const flare = landed ? Math.pow(1 - p.ph(ia, 0, .3), 2) : 0;
      const pulseE = .5 + .5 * Math.sin(t * 8.5);
      const glowS = (landed ? .5 + .16 * pulseE + .7 * flare : .28 + .42 * uf) * swordA;
      const emI = swordA * (landed ? .9 + .14 * pulseE + .45 * flare : .78 + .28 * uf);

      // tight halo behind the blade and guard
      if (glowS > .03) {
        for (const [h, r, k] of [[.55, .28, .75], [1.3, .3, .85], [2.05, .3, .7], [2.95, .17, .55]]) {
          const q = W(0, TF, h); p.glow(q[0], q[1], q[2], r * SZ * (1 + .2 * flare), B, glowS * k, { pow: 2.4 });
        }
      }

      // ---- solids ----
      const ST = (a, b, c, sh) => p.tri(a, b, c, BD, { shade: sh, alpha: swordA });
      const SQ = (a, b, c, d, sh) => p.quad(a, b, c, d, BD, { shade: sh, alpha: swordA, shadow: false });
      // blade: diamond cross-section (front ridge + back ridge between the two edges)
      const hsB = [0, TT * .4, TT * .72, TT, 1.32, HB];
      for (let k = 0; k < hsB.length - 1; k++) {
        const h0 = hsB[k], h1 = hsB[k + 1], w0 = hw(h0), w1 = hw(h1);
        SQ(W(0, TF, h0), W(-w0, 0, h0), W(-w1, 0, h1), W(0, TF, h1), .82);   // front-left facet (lit)
        SQ(W(0, TF, h0), W(w0, 0, h0), W(w1, 0, h1), W(0, TF, h1), .54);     // front-right facet
        SQ(W(0, -TF, h0), W(-w0, 0, h0), W(-w1, 0, h1), W(0, -TF, h1), .3);  // back-left
        SQ(W(0, -TF, h0), W(w0, 0, h0), W(w1, 0, h1), W(0, -TF, h1), .22);   // back-right
      }
      // crossguard: crystalline bar sweeping slightly up to both tips
      const Lp = W(-GW, 0, hg + GR2), Rp = W(GW, 0, hg + GR2), Tp = W(0, 0, hg + GH), Bt = W(0, 0, hg - GH), Cf = W(0, TC, hg), Cb = W(0, -TC, hg);
      ST(Lp, Tp, Cf, .92); ST(Lp, Cf, Bt, .7); ST(Lp, Bt, Cb, .32); ST(Lp, Cb, Tp, .3);
      ST(Rp, Tp, Cf, .8); ST(Rp, Cf, Bt, .56); ST(Rp, Bt, Cb, .24); ST(Rp, Cb, Tp, .22);
      // grip with wrapped bands
      const gf = .085, gw2 = .11;
      for (const [a, b, sh] of [[g0 - .02, g0 + .12, .86], [g0 + .12, g0 + .27, .5], [g0 + .27, g1, .74]]) SQ(W(-gw2, gf, a), W(gw2, gf, a), W(gw2, gf, b), W(-gw2, gf, b), sh);
      SQ(W(gw2, gf, g0), W(gw2, -gf, g0), W(gw2, -gf, g1), W(gw2, gf, g1), .4);
      SQ(W(-gw2, gf, g0), W(-gw2, -gf, g0), W(-gw2, -gf, g1), W(-gw2, gf, g1), .26);
      // pommel
      const pc = W(0, 0, g1 + .115); p.ball(pc[0], pc[1], pc[2], .155 * SZ, BD, { lit: .46, alpha: swordA, shadow: false });

      // ---- emissive overlays ----
      const fo = .13;   // pull overlays towards the camera so they sit on the facets
      // glowing ridge from tip to guard
      p.line(W(0, TF + fo, .04), W(0, TF + fo, HB - .02), .028 * SZ, B, .82 * emI, { w1: .036, i1: .95 });
      // white-hot edges
      for (const sgn of [-1, 1]) {
        const pts = hsB.map(h => W(sgn * hw(h), .03, h));
        p.trail(pts, .042 * SZ, .04 * SZ, B, .72 * emI, .85 * emI, { w1: .04 * SZ });
      }
      // guard rim light, tip glints and centre gem
      for (const [a, t0] of [[Lp, 1], [Rp, 1]]) {
        p.line(Cf, a, .045 * SZ, B, .9 * emI, { w1: .026, i1: .55 });
        p.dot(a[0], a[1], a[2], B, .95 * emI, 2);
      }
      p.line(Tp, Cf, .03 * SZ, B, .6 * emI, { w1: .02, i1: .3 });
      const gem = W(0, TC + .07, hg);
      p.glow(gem[0], gem[1], gem[2], (.12 + .04 * pulseE) * SZ, B, (.95 + .3 * pulseE) * emI, { pow: 2.2 });
      // tip sparkle and pommel glint
      const tp = W(0, TF + .04, .03);
      p.sparkle(tp[0], tp[1], tp[2], Math.round((2.2 + 1.4 * pulseE) * SZ + 4 * flare), B, (.72 + .3 * pulseE) * emI);
      p.dot(pc[0] - RX * .05 * SZ, pc[1] - RY * .05 * SZ, pc[2] + .06 * SZ, B, .55 * emI);
      // bright pulses running from the tip to the hilt while the sword is planted
      if (landed && t < T_GONE) {
        for (let j = 0; j < 2; j++) {
          const ph = (((ia - .12) * 1.15 + j * .5) % 1 + 1) % 1; if (ia < .12) continue;
          const hb = ph * (HB + .12), wB = hw(Math.min(hb, HB));
          p.lquad(W(-wB, TF + fo + .03, hb - .07), W(wB, TF + fo + .03, hb - .07), W(wB, TF + fo + .03, hb + .07), W(-wB, TF + fo + .03, hb + .07), (uu, vv) => (vv > .2 && vv < .8 ? 1 : .35) * (.8 + .2 * Math.sin(uu * 14 + t * 20)), B, 1.15 * Math.sin(ph * Math.PI) * swordA);
        }
      }
    }

    // ---------- dissolve motes ----------
    if (t >= T_PULL && t < T_GONE + .3) {
      const nM = Math.round(28 * p.density);
      for (let k = 0; k < nM; k++) {
        const tb = T_PULL + p.r(k, 80) * (T_GONE - T_PULL) * .72, age = t - tb;
        if (age <= 0 || age >= .55) continue;
        const u = age / .55, hk = p.r(k, 81) * 3.15 * SZ, sk = (p.r(k, 82) - .5) * .6 * SZ, fk = (p.r(k, 83) - .5) * .25 * SZ;
        const z0 = Z_END + hk + .5 * SZ * p.easeInCubic(p.ph(tb, T_PULL, T_GONE));
        const x = RX * sk + FX * fk + (p.r(k, 84) - .5) * .3 * age, y = RY * sk + FY * fk + (p.r(k, 85) - .5) * .3 * age;
        const z = z0 + (1.5 + p.r(k, 86) * 1.3) * age * (1 - .45 * age);
        p.dot(x, y, z, B, (1 - u) * 1.1, k % 4 === 0 ? 2 : 1);
        if (k % 4 === 0) p.line([x, y, z], [x, y, z - .14], .035, B, (1 - u) * .7, { i1: 0 });
      }
    }
  },
});
