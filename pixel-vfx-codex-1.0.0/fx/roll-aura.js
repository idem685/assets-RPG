// Aura de Ruleta / Roll Aura — UI overlay (760x210 px, 2D) for the race roll: an arcane astral sigil spins over the roulette panel while "GIRANDO...", with a light sweep, twinkles and rising motes. Seamless loop.
// Drawn on one camera-facing light card: the 760x210 design fits any preview canvas and is pixel-exact in the 760x210 game export.
PXFX.define({
  id: 'roll-aura',
  loop: 1.6,
  beats: [],
  // 2D UI framing: centred origin at 20 px per unit in a 760x210 cell (export); other canvases just scale the card around the origin.
  view: { r: 8.5227, h: 0, z: 0 },
  stage: { ground: 'none' },
  palette: {
    astral: ['#3b2a72', '#5b3fb8', '#7d5ae6', '#a37dff', '#cfb6ff', '#ffffff'],
    cyan: ['#1f4f8c', '#2f78c8', '#4aa6f0', '#7fd0ff', '#c2ecff', '#ffffff'],
  },
  timeline: [
    { t: [0, 1.6], zh: '循環：法陣以中獎卡為中心，外圈 8 段虛線環與中圈 12 段虛線環反向旋轉，內圈細環與 8 角星緩慢轉動；兩道斜向光帶每 1.6 秒掃過整個面板一次；16 顆四角星閃爍、10 粒光點往上飄；面板內緣微微發光', en: 'loop: centred on the winning card, an outer 8-dash ring and a middle 12-dash ring turn in opposite directions while an inner thin ring and 8-point star turn slowly; two diagonal shimmer bands sweep across the whole panel once every 1.6 s; 16 four-point twinkles and 10 rising motes flicker over it, and the inner rim of the panel glows softly' },
  ],
  layers: [
    { zh: '面板框：760×210 的 UI 疊加層，貼在遊戲的 Roulette 面板上（法陣中心 380,93 對準中獎卡）；只有光線，其餘像素透明', en: 'panel frame: a 760x210 UI overlay laid over the game Roulette panel (sigil centre 380,93 on the winning card); only light is drawn, every other pixel is transparent' },
    { zh: '法陣：以中獎卡為圓心，外圈半徑 84 的 8 段虛線環＋8 顆菱形節點、半徑 67 的 12 段虛線環、半徑 46 的細環、16 道刻度與 8 角星，全部以整數對稱周期旋轉（每 1.6 秒正好回到原位）', en: 'sigil: centred on the winning card, a radius 84 ring of 8 dashes with 8 diamond nodes, a radius 67 ring of 12 dashes, a radius 46 thin ring, 16 ticks and an 8-point star, all rotating on whole symmetry periods (back in place every 1.6 s)' },
    { zh: '光感：法陣後的柔和紫色光暈（每圈呼吸兩次）、面板內緣一圈淡紫光、兩道斜向掃光（每 1.6 秒一次）', en: 'light: a soft violet halo behind the sigil (two breaths per loop), a faint violet inner rim on the panel and two diagonal shimmer sweeps (one per 1.6 s)' },
    { zh: '星粒：16 顆四角星在不同位置按 1 或 2 圈周期閃爍，10 粒 1–2 像素的光點由下往上飄並左右搖擺', en: 'particles: 16 four-point twinkles blinking on 1- or 2-loop periods at scattered spots, and 10 one-to-two-pixel motes drifting upward with a slight sway' },
  ],
  params: {
    size: { zh: '法陣大小', en: 'sigil size', min: .7, max: 1.3, step: .05, value: 1 },
    spin: { zh: '旋轉速度', en: 'spin speed', min: 0, max: 2, step: .1, value: 1 },
    glow: { zh: '亮度', en: 'brightness', min: .5, max: 1.6, step: .1, value: 1 },
  },

  draw(p, t) {
    const TA = this.palette.astral, CY = this.palette.cyan, TAU = p.TAU, T = this.loop, ph = t / T;
    const SZ = p.param('size'), SP = p.param('spin'), GL = p.param('glow');
    // design box 760x210 fitted into the current canvas: K = canvas px per design px, TH keeps hairlines visible in small previews (TH = 1 in the game export)
    const pr = p.project(0, 0, 0), ps = pr ? pr[3] : 20, K = Math.min(p.W / 760, p.H / 210), TH = Math.max(1, .95 / K);
    // game roulette geometry (px inside the 760x210 panel): winning card centre = ticker centre
    const CX = 380, CYp = 93, R0 = 84 * SZ;
    const a1 = -TAU * ph / 8 * SP, a2 = TAU * ph / 12 * SP, a3 = -TAU * ph / 8 * SP;
    const pulse = .5 + .5 * Math.sin(TAU * 2 * ph);

    // twinkles: 16 scattered over the panel; 1- or 2-loop periods
    const TW = [];
    for (let i = 0; i < 16; i++) {
      const per = p.r(i, 3) < .45 ? 1 : 2, uu = (ph * per + p.r(i, 4)) % 1, k = Math.sin(Math.PI * uu);
      if (k < .1) continue;
      TW.push({ x: 44 + p.r(i, 1) * 672, y: 14 + p.r(i, 2) * 182, arm: ((2.2 + p.r(i, 5) * 2.8) * k + .7) * TH, k });
    }
    // rising motes
    const MO = [];
    for (let i = 0; i < 10; i++) {
      const uu = (ph + p.r(i, 12)) % 1, k = Math.sin(Math.PI * uu);
      if (k < .12) continue;
      MO.push({ x: 54 + p.r(i, 11) * 652 + (5 + p.r(i, 14) * 7) * Math.sin(TAU * (uu + p.r(i, 15))), y: 198 - uu * 176, h: (p.r(i, 13) < .4 ? 1.1 : .7) * TH, k });
    }

    // ---- card A (astral): halo, rim glow, rings, sweeps ----
    p.card(0, 0, 0, 760 * K / ps, 210 * K / ps, (u, v) => {
      const x = 380 + u * 380, y = 105 - v * 105, dx = x - CX, dy = y - CYp, rho = Math.hypot(dx, dy) || .001, ang = Math.atan2(dy, dx);
      let val = 0;
      // halo behind the sigil
      val = Math.max(val, (.13 + .04 * pulse) * Math.pow(Math.max(0, 1 - rho / (118 * SZ)), 1.7));
      // faint inner rim glow of the panel (rounded rect, corner radius 16)
      {
        const qx = Math.abs(x - 380) - (380 - 16), qy = Math.abs(y - 105) - (105 - 16);
        const sd = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - 16;
        if (sd < 0) val = Math.max(val, (.11 + .05 * pulse) * Math.exp(sd / 6));
      }
      // outer ring: 8 dashes on radius R0
      {
        const d = Math.abs(rho - R0), w = 2.4 * TH;
        if (d < w) {
          const f = ((ang - a1) / TAU * 8 % 1 + 1) % 1;
          if (f > .09 && f < .91) val = Math.max(val, .8 * (1 - (d / w) * .4));
        }
      }
      // middle ring: 12 short dashes turning the other way
      {
        const d = Math.abs(rho - R0 * .8);
        if (d < 1.5 * TH) {
          const f = ((ang - a2) / TAU * 12 % 1 + 1) % 1;
          if (f > .14 && f < .74) val = Math.max(val, .66);
        }
      }
      // inner thin ring
      if (Math.abs(rho - R0 * .55) < 1.2 * TH) val = Math.max(val, .58);
      // two diagonal shimmer sweeps crossing the panel once per loop
      for (let s = 0; s < 2; s++) {
        const sp = (ph + s * .5) % 1, sx = -150 + sp * 1060, dd = (x - sx) + (y - 105) * .5;
        if (Math.abs(dd) < 60) val = Math.max(val, .13 * Math.exp(-(dd * dd) / (2 * 19 * 19)) * (.8 + .2 * Math.sin(y * .12 + s * 2)));
      }
      return val * GL;
    }, TA, 1);

    // ---- card B (cyan): ticks, diamonds, star, twinkles, motes ----
    p.card(0, 0, 0, 760 * K / ps, 210 * K / ps, (u, v) => {
      const x = 380 + u * 380, y = 105 - v * 105, dx = x - CX, dy = y - CYp, rho = Math.hypot(dx, dy) || .001, ang = Math.atan2(dy, dx);
      let val = 0;
      // 8 diamond nodes riding the outer ring (between the dashes)
      {
        const g = (((ang - a1) / TAU * 8) + .5) % 1 - .5, arc = g * (TAU / 8) * rho, dd = Math.abs(arc) + Math.abs(rho - R0), sz = 4.4 * TH;
        if (dd < sz) val = Math.max(val, 1.1 - (dd / sz) * .2);
        if (dd < sz * 2.7) val = Math.max(val, .42 * Math.exp(-dd * dd / (sz * sz * 2.2)));
      }
      // 24 radial ticks between radius .62 and .74 of the sigil, turning with a2
      {
        const g = (((ang - a2) / TAU * 24) + .5) % 1 - .5, arc = g * (TAU / 24) * rho;
        if (rho > R0 * .62 && rho < R0 * .74 && Math.abs(arc) < .9 * TH) val = Math.max(val, .88);
      }
      // inner 8-point star + centre diamond
      {
        const g = (((ang - a3) / TAU * 8) + .5) % 1 - .5, arc = g * (TAU / 8) * rho;
        if (rho > 5 * TH && rho < R0 * .44 * (.82 + .18 * pulse) && Math.abs(arc) < .85 * TH) val = Math.max(val, .92);
        if (Math.abs(dx) + Math.abs(dy) < 4.2 * TH) val = Math.max(val, 1.2);
      }
      // twinkles
      for (let i = 0; i < TW.length; i++) {
        const s = TW[i], sx = Math.abs(x - s.x), sy = Math.abs(y - s.y), lim = s.arm + 1.5 * TH;
        if (sx > lim || sy > lim) continue;
        const half = 1.1 * TH, c = Math.max(0, 1 - Math.min(sx, sy) / half) * Math.max(0, 1 - Math.max(sx, sy) / s.arm);
        const core = Math.max(0, 1 - Math.hypot(sx, sy) / ((1.5 + 1.2 * s.k) * TH));
        val = Math.max(val, Math.max(c, core * 1.1) * 1.12);
      }
      // rising motes
      for (let i = 0; i < MO.length; i++) {
        const m = MO[i];
        if (Math.abs(x - m.x) < m.h && Math.abs(y - m.y) < m.h + .4 * TH) val = Math.max(val, m.k * 1.05);
      }
      return val * GL;
    }, CY, 1);
  },
});
