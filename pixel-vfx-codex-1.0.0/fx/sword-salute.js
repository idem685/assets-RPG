// Juramento de la Espada / Sword Salute — original effect: the hero (Intersect base male sprite, idle frame) draws a sword and raises it skyward; the tip flares
PXFX.define({
  id: 'sword-salute',
  loop: 3.2,
  beats: [
    { t: .45, kind: 'cast', power: .45 },
    { t: 1.25, kind: 'hit', power: 1 },
    { t: 1.75, kind: 'pulse', power: .5 },
  ],
  view: { r: 1.9, h: 3.3, z: 1.0 },
  stage: { ground: 'stone', tiles: true },
  palette: {
    gold: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
    holy: ['#b98a3a', '#e8bb5e', '#ffe08e', '#fff0c2', '#fffaf0', '#ffffff'],
  },
  timeline: [
    { t: [0, .45], zh: '英雄站定（正面待機格），劍未出鞘', en: 'the hero stands (front idle frame), sword still sheathed' },
    { t: [.45, .52], zh: '拔劍：右手在身側出現並握劍，劍尖朝右上方，手部一點小閃光', en: 'draw: the right arm appears at his side gripping the sword, tip up-right, a small flash at the hand' },
    { t: [.52, 1.25], zh: '舉劍：手臂由右側向上劃弧到頭頂，劍順勢轉正朝上；揮動時劍身拖出金色光尾，身體微微上提', en: 'raise: the arm sweeps from the side up overhead and the sword turns straight up; the blade leaves a golden trail, the body lifts slightly' },
    { t: [1.25, 2.15], zh: '定格：劍尖白熱四芒星閃光擴散、光環彈開、光束沖天、火星四散、地面亮起金環法陣；維持期間劍尖閃爍、光點上升（1.75 秒一次脈衝）', en: 'hold: a white-hot four-point star flares at the tip, a halo ring shoots out, a beam rises, sparks scatter, a golden ring sigil lights on the ground; the tip twinkles and motes rise while held (pulse at 1.75 s)' },
    { t: [2.15, 2.72], zh: '收劍：手臂與劍沿弧線降回右側，光尾變淡；法陣與光暈收掉', en: 'lower: the arm and sword swing back down to the side with a faint trail; sigil and glow fade' },
    { t: [2.72, 3.2], zh: '劍消失（手部小閃光），英雄回到待機', en: 'the sword vanishes with a small flash at the hand and the hero returns to idle' },
  ],
  layers: [
    { zh: '角色：Intersect 基礎男性待機格（16×24 邏輯像素，放大 2 倍；2D 模式 1 倍），正面、灰髮、赤膊、深色長褲', en: 'character: Intersect base male idle frame (16x24 logical pixels, drawn at 2x; 1x in 2D mode), front view, grey hair, bare torso, dark trousers' },
    { zh: '手部：擦掉待機的右臂後，補上一隻可旋轉的手臂像素（4×10，膚色，手掌在上），以肩膀為軸跟著劍轉', en: 'arm: the idle right arm is erased and replaced by a rotatable pixel arm (4x10, skin tones, hand on top) pivoting at the shoulder with the sword' },
    { zh: '劍：9×21 像素的直劍（白亮劍脊、藍灰鋼刃、金色護手與柄頭、棕色握柄），繞握柄中心旋轉', en: 'sword: 9x21 pixel straight sword (white highlight, blue-grey steel, gold guard and pommel, brown grip), rotating around the grip centre' },
    { zh: '光尾：揮劍時沿過去 6 個取樣角度畫出逐漸變細變暗的劍身光線', en: 'trail: while the sword swings, the blade line is drawn at the last 6 sampled angles, thinning and dimming' },
    { zh: '劍尖閃光：白熱四芒星卡（旋轉 22° 的次星疊在後面）＋核心光暈＋衝擊圓環；1.75 秒脈衝時再亮一次', en: 'tip flare: white-hot four-point star card (plus a smaller 22°-rotated star behind), core glow and shock ring; flares again on the 1.75 s pulse' },
    { zh: '天空光柱與光環：劍尖向上噴出一道逐漸淡出的細光柱，水平光環由劍尖急彈擴散', en: 'sky beam and halo: a thin light shaft rises from the tip and fades upward; a horizontal halo ring shoots out from the tip' },
    { zh: '粒子：命中時從劍尖迸出的火星（阻力減速＋重力）與持續上升的金色光點，劍身沿線閃爍的星芒', en: 'particles: sparks bursting from the tip on the hit (drag + gravity), golden motes rising while held, sparkles twinkling along the blade' },
    { zh: '地面：腳下柔和陰影、劍光亮起的地面照明、命中後展開的金色法陣（雙環＋菱形星＋刻度）', en: 'ground: soft contact shadow, sword light pooling on the ground, and a golden sigil (double ring, diamond star, ticks) that unfolds after the hit' },
  ],
  params: {
    glintSize: { zh: '閃光大小', en: 'glint size', min: .5, max: 2, step: .05, value: 1 },
    sparks: { zh: '火花數量', en: 'spark count', min: 0, max: 30, step: 1, value: 14 },
    motes: { zh: '光點數量', en: 'mote count', min: 0, max: 30, step: 1, value: 14 },
    sigil: { zh: '地面法陣', en: 'ground sigil', min: 0, max: 1, step: 1, value: 1 },
  },

  // ---- pixel art data ----
  // pal: single characters used by every mask below
  pal: {
    a: '#3f3f3f', b: '#7f7f7f', c: '#626262', d: '#653731', e: '#ffffff', f: '#fff8d1', g: '#c54c48', h: '#f47b71', i: '#ffc496', j: '#fff8d0', k: '#ffc395',
    W: '#f4f8ff', S: '#c2d2ea', M: '#7e93b8', G: '#ffd35a', q: '#bd8426', B: '#8a4f3a', r: '#5c3122',
  },
  // front idle frame of intersect/resources/entities/Base_Male_001.png (16x24; the 32x48 cell is this drawn 2x)
  base: [
    '.....aaabbaaaa..',
    '.aaaaccbbcccba..',
    '.abbbacbcbbbba..',
    '..abbcccbbbbaa..',
    '..aacbcacccaaa..',
    '..aaccabbbbbaa..',
    '..acababbabbba..',
    '..acbdabadaaba..',
    '..dadeaafdedaa..',
    '...dgfdffdfgd...',
    '...ddhiffihdd...',
    '..dfhddddddhfd..',
    '.dhfhhhhhhhhfhd.',
    '.difdiffffidfid.',
    'dfihdhffffhdhifd',
    'dffhdijjfjidhffd',
    '.dhdhikkkkihdhd.',
    '..ddhihhhhihdd..',
    '...dhikddkihd...',
    '..ddiefddfeidd..',
    '..ddhfhddhfhdd..',
    '...dddddddddd...',
    '....dddddddd....',
    '................',
  ],
  // raised arm, hand on top (4x10); pivot = bottom centre
  arm: [
    '.ff.',
    'ffhf',
    'fhhf',
    'dfih',
    'dfih',
    'dfih',
    'dfih',
    'dfih',
    'dfih',
    'ddih',
  ],
  // sword, tip on top (9x21); pivot = grip centre (4.5, 18)
  sword: [
    '....W....',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    '...WSM...',
    'qGGGGGGGq',
    '...GGG...',
    '...BrB...',
    '...BrB...',
    '..GGGGG..',
    '...GGG...',
  ],

  // decode the masks once into { w, h, px } (px: 0 = transparent, else ABGR like PXFX.rgb)
  build() {
    if (this._sprites) return this._sprites;
    const pal = this.pal;
    const mk = rows => {
      const h = rows.length, w = rows[0].length, px = new Uint32Array(w * h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const hex = pal[rows[y][x]];
        if (!hex) continue;
        const n = parseInt(hex.slice(1), 16);
        px[y * w + x] = (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | ((n >> 16) & 255)) >>> 0;
      }
      return { w, h, px };
    };
    const base = mk(this.base), torso = { w: base.w, h: base.h, px: Uint32Array.from(base.px) };
    // erase the idle right arm (screen-left): rows 12..16 cols 0..3 and row 11 cols 2..3
    for (let y = 11; y <= 16; y++) for (let x = 0; x <= 3; x++) { if (y === 11 && x < 2) continue; torso.px[y * torso.w + x] = 0; }
    return (this._sprites = { base, torso, arm: mk(this.arm), sword: mk(this.sword) });
  },

  draw(p, t) {
    const G = this.palette.gold, H = this.palette.holy, TAU = p.TAU, DEG = Math.PI / 180;
    const art = this.build();
    const gs = p.param('glintSize'), nSp = Math.round(p.param('sparks') * p.density), nM = Math.round(p.param('motes') * p.density), sigOn = p.param('sigil') >= .5;
    // ---- camera helpers: anchor-relative screen px -> world coordinates ----
    const P0 = p.project(0, 0, 0), PX = p.project(1, 0, 0), PY = p.project(0, 1, 0), P1 = p.project(0, 0, 1);
    const ps = P0[3];
    const rx = (PX[0] - P0[0]) / ps, ry = (PY[0] - P0[0]) / ps;   // world direction of screen-right (per px)
    const fsv = Math.hypot(rx, ry) || 1;                         // shared "size" knob scale about the origin
    const K = Math.max(1, Math.round((p.mode === '2d' ? 1 : 2) * fsv)); // screen px per sprite pixel
    const pxZ = Math.max(1, (P0[1] - P1[1]) / fsv);              // screen px per world unit of height at the hero
    const at = (dx, dz) => [dx * rx / ps, dx * ry / ps, dz / pxZ]; // dx right px, dz up px from the hero's feet
    const fx = sx => (sx - 8) * K, fz = sz => sz * K;            // logical sprite px (from frame left / from ground) -> anchor px

    // ---- timeline ----
    const T_DRAW = .45, T_UP0 = .52, T_HIT = 1.25, T_PULSE = 1.75, T_HOLD_END = 2.15, T_LOW_END = 2.72;
    const easeIO = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const hitA = t - T_HIT;
    const pop = hitA >= 0 ? Math.pow(1 - p.ph(hitA, 0, .55), 2) : 0;                       // flash right at the hit
    const pul = t >= T_PULSE ? Math.pow(1 - p.ph(t, T_PULSE, T_PULSE + .55), 2.5) : 0;     // pulse accent
    const holdEnv = p.env(t, T_HIT - .04, T_HIT + .12, T_HOLD_END - .08, T_HOLD_END + .28);
    const on = t >= T_DRAW && t < T_LOW_END;                                                 // sword + arm visible
    const lift = on ? Math.round(Math.sin(Math.PI * p.ph(t, T_UP0, T_HIT + .1))) : 0;       // 1 px body lift during the swing

    // ---- poses (logical px, from the frame's bottom-left) ----
    const SH_X = 3.2, SH_Z = 12.2, L_ARM = 8.5;            // shoulder + shoulder-to-hand length
    const A_LOW = 100 * DEG, A_UP = -24 * DEG;             // arm angle from vertical (clockwise; negative = screen-left)
    const S_LOW = 40 * DEG, S_UP = 10 * DEG;               // sword angle from vertical (clockwise)
    const poseAt = tt => {
      const qq = tt < T_UP0 ? 0 : tt < T_HIT ? p.easeOutBack(p.ph(tt, T_UP0, T_HIT - .02), 1.15) : tt < T_HOLD_END ? 1 : 1 - easeIO(p.ph(tt, T_HOLD_END, T_LOW_END));
      const envH = p.env(tt, T_HIT - .04, T_HIT + .12, T_HOLD_END - .08, T_HOLD_END + .28);
      const a = A_LOW + (A_UP - A_LOW) * qq, s = S_LOW + (S_UP - S_LOW) * qq + .022 * Math.sin(tt * 2.6) * envH;
      return { a, s, q: qq, x: SH_X + L_ARM * Math.sin(a), z: SH_Z + L_ARM * Math.cos(a) };
    };
    const P = poseAt(t), thA = P.a, thS = P.s, HX = P.x, HZ = P.z + lift;
    const tipRel = [fx(HX + 18 * Math.sin(thS)), fz(HZ + 18 * Math.cos(thS))];   // tip position in anchor px

    // ---- ground: shadow, light, sigil ----
    p.shadow(0, 0, .02, .3, .85);
    const lit = .18 + .5 * pop + .3 * holdEnv * (.8 + .5 * pul);
    p.light(0, 0, .3, 1.8, G, Math.min(1.1, lit));
    if (sigOn && t >= T_HIT) {
      const grow = p.easeOutCubic(p.ph(t, T_HIT, T_HIT + .35)), fade = 1 - p.easeInCubic(p.ph(t, T_HOLD_END - .05, T_LOW_END + .2));
      if (grow > .02 && fade > .02) {
        const rot = .6 * t, ca = Math.cos(rot), sa = Math.sin(rot);
        p.decal(0, 0, .01, 1.12, (x, y, rho, ang) => {
          if (rho > 1.02 * grow) return 0;
          let v = Math.max(p.band(rho, .94, .032), p.band(rho, .86, .016) * .65, p.band(rho, .2, .02) * .7);
          const xr = Math.abs(x * ca - y * sa), yr = Math.abs(x * sa + y * ca), dia = xr + yr;
          if (Math.abs(dia - .52) < .028) v = Math.max(v, .85);
          if (dia < .2) v = Math.max(v, (1 - dia / .2) * .55);
          if (rho > .97 && rho < 1.08 && ((ang / TAU * 32 + 32) % 1) < .3) v = Math.max(v, .6);
          return v;
        }, G, fade * (.85 + .45 * Math.max(pop, pul)));
      }
    }

    // ---- character, arm and sword (solids) ----
    const feet = at(0, lift * K);
    p.sprite(on ? art.torso : art.base, feet[0], feet[1], feet[2], { size: K, ax: 8, ay: 24 });
    if (on) {
      const sh = at(fx(SH_X), fz(SH_Z + lift));
      p.sprite(art.arm, sh[0], sh[1], sh[2], { size: K, ax: 2, ay: 10, angle: thA });
      const hw = at(fx(HX), fz(HZ));
      p.sprite(art.sword, hw[0], hw[1], hw[2], { size: K, ax: 4.5, ay: 18, angle: thS });
    }

    // ---- emissive: blade trail while swinging ----
    if (on) {
      const spd = Math.min(1, Math.abs(poseAt(t).s - poseAt(t - .035).s) / .06);
      if (spd > .04) {
        for (let j = 1; j <= 5; j++) {
          const Q = poseAt(t - j * .03), hz = Q.z + lift;
          const A = at(fx(Q.x + 6 * Math.sin(Q.s)), fz(hz + 6 * Math.cos(Q.s)));
          const B = at(fx(Q.x + 18 * Math.sin(Q.s)), fz(hz + 18 * Math.cos(Q.s)));
          const f = (1 - j / 6.2) * spd;
          p.line(B, A, .06, H, .8 * f, { w1: .022, i1: .14 * f });
        }
      }
    }

    // ---- emissive: tip flare, halo, beam, sparks, motes, blade twinkles ----
    const tw = .62 + .38 * Math.abs(Math.sin(t * 3.7 + .5));
    const lvl = Math.min(1.5, pop * 1.45 + holdEnv * (tw * .62 + pul * .5));
    if (on && lvl > .02) {
      const T = at(tipRel[0], tipRel[1]);
      const core = 1 + pop * .8 + pul * .5;
      p.glow(T[0], T[1], T[2], (.24 + .26 * pop + .1 * pul) * gs, H, .85 * lvl * core);
      p.orb(T[0], T[1], T[2], .04 * gs, H, Math.min(1.3, lvl * core));
      // crisp 4-point star in the screen plane: thin vertical and horizontal rays plus a hot core
      const sz = (17 + 34 * pop + 12 * (tw - .6) + 12 * pul) * gs, wS = sz / ps;
      const star = (u, v) => {
        const au = Math.abs(u), av = Math.abs(v);
        const vs = Math.pow(Math.max(0, 1 - au * 7), 1.6) * Math.pow(Math.max(0, 1 - av), .8);
        const hs = Math.pow(Math.max(0, 1 - av * 7), 1.6) * Math.pow(Math.max(0, 1 - au), .8) * .85;
        const core = Math.pow(Math.max(0, 1 - Math.hypot(u, v) * 4), 2.5) * 1.15;
        return Math.min(1.5, Math.max(vs, hs) + core);
      };
      p.card(T[0], T[1], T[2], wS * .9, wS * 1.35, star, H, lvl, { add: true });
      // shock ring at the hit (screen plane) + expanding horizontal halo
      if (hitA >= 0 && hitA < .5) {
        const k = hitA / .5, rr = .12 + p.easeOutExpo(k) * .85;
        const rz = (18 + 66 * p.easeOutExpo(k)) * gs / ps;
        p.card(T[0], T[1], T[2], rz, rz, (u, v) => (Math.abs(Math.hypot(u, v) - rr) < .035 ? (1 - k) * 1.05 : 0), H, 1, { add: true });
      }
      if (hitA >= 0 && hitA < .8) {
        const k = hitA / .8, r0 = .1 + p.easeOutExpo(k) * .62 * gs;
        p.ring(T[0], T[1], T[2], r0, .055 * (1 - k) + .014, G, (1 - k * .9) * (1 + pul * .4), { fn: a => .68 + .32 * Math.cos(a * 3 + hitA * 6) });
      }
      // thin light shaft rising from the tip (strong at the hit and on pulses, faint while holding)
      const bAmt = Math.min(1.3, pop * 1.15 + pul * .8 + holdEnv * tw * .22);
      if (bAmt > .04) {
        const bH = (44 + 30 * pop + 16 * pul) * gs, bw = (9 + 8 * pop + 4 * pul) * gs;
        const Bc = at(tipRel[0], tipRel[1] + bH * .5);
        p.card(Bc[0], Bc[1], Bc[2], bw / ps, bH / ps, (u, v) => {
          const vb = (v + 1) * .5, col = Math.pow(Math.max(0, 1 - Math.abs(u)), 3.2), fade = Math.pow(1 - vb, 1.5);
          return col * fade * (.74 + .26 * Math.sin(vb * 16 - t * 7)) * (vb < .08 ? vb / .08 : 1);
        }, H, bAmt * 1.25, { add: true });
      }
      // twinkles sliding along the blade while held
      if (holdEnv > .05) {
        for (let k = 0; k < 3; k++) {
          const su = .3 + k * .27, ph2 = t * (3.4 + k * .9) + k * 2.1, twk = Math.pow(Math.max(0, Math.sin(ph2)), 3);
          if (twk < .05) continue;
          const d = 6 + su * 12;
          const Q = at(fx(HX + d * Math.sin(thS)), fz(HZ + d * Math.cos(thS)));
          p.sparkle(Q[0], Q[1], Q[2], 1 + k % 2, H, twk * holdEnv * .95);
        }
      }
    }
    // sparks thrown from the tip on the hit (screen-plane physics, drag + gravity)
    if (hitA > 0 && hitA < .95) {
      for (let k = 0; k < nSp; k++) {
        const ang = p.r(k, 3) * TAU, sp = 70 + p.r(k, 4) * 150, d = p.drag(sp, 3.2, hitA);
        const dx = Math.cos(ang) * d + 6 * Math.sin(hitA * 9 + k), dz = Math.sin(ang) * d * .9 - 90 * hitA * hitA;
        if (Math.abs(dx) > 150 || dz < -tipRel[1] + 2) continue;
        const I = (1 - hitA / .95) * 1.05;
        const a = at(tipRel[0] + dx, tipRel[1] + dz), b = at(tipRel[0] + dx * .88, tipRel[1] + dz * .88 + hitA * 14);
        p.line(a, b, .05, H, I, { w1: .015, i1: I * .4 });
      }
    }
    // rising motes while the sword is held / shining
    const mVis = holdEnv + pop * .6;
    if (nM && mVis > .03) for (let k = 0; k < nM; k++) {
      const u = (t * .55 + p.r(k, 11)) % 1, ang = p.r(k, 12) * TAU, rad = .18 + p.r(k, 13) * .85;
      const x = Math.cos(ang) * rad, y = Math.sin(ang) * rad * .9, z = .12 + p.easeOutCubic(u) * 2.1;
      p.dot(x, y, z, G, .95 * (1 - u) * Math.min(1, mVis), k % 4 ? 1 : 2);
    }
    // small flash where the sword appears / vanishes (both at the low ready pose)
    const low = poseAt(T_DRAW);
    for (const tm of [T_DRAW, T_LOW_END]) {
      const d = t - tm, f = Math.abs(d) < .13 ? Math.pow(1 - Math.abs(d) / .13, 2) : 0;
      if (f < .03) continue;
      const Q = at(fx(low.x), fz(low.z + lift));
      p.sparkle(Q[0], Q[1], Q[2], 3, H, f * 1.1);
      p.glow(Q[0], Q[1], Q[2], .16, G, .8 * f);
    }
  },
});
