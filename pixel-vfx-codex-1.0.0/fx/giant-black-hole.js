// Agujero Negro Gigante / Giant Black Hole — original take on Luminous Vortex Black Hole (#48): a colossal black hole that fills the scene, bending the whole map around it (ground, pillars, debris) with a full-frame gravitational lens, a huge glowing accretion disk, lensed arches and a starfield core; debris is torn off the ground and swallowed in flares until the hole collapses in a burst
PXFX.define({
  id: 'giant-black-hole',
  loop: 5.2,
  beats: [
    { t: .18, kind: 'cast', power: .8 },
    { t: 1.3, kind: 'pulse', power: .45 }, { t: 2.1, kind: 'pulse', power: .45 }, { t: 2.9, kind: 'pulse', power: .5 }, { t: 3.7, kind: 'pulse', power: .5 },
    { t: 4.62, kind: 'burst', power: .95 },
  ],
  tune: { hitstop: .12, shake: 3, flash: .7, snap: 1.9 },
  view: { r: 2.8, h: 2.8, z: 1.3 },
  stage: { ground: 'slate', tiles: true },
  palette: {
    disk: ['#4b3aa8', '#9a46a8', '#e0663a', '#ffab42', '#ffd98a', '#fff6e0'],
    void: ['#040308', '#08060e', '#0d0a16', '#141020'],
    stone: ['#5a5464', '#736c7c', '#8e8794', '#a8a1aa', '#c2bcc0'],
    rock: ['#4a4038', '#625448', '#7c6a58', '#96806a'],
  },
  timeline: [
    { t: [0, .18], zh: '預兆：半空出現一個黑色小點，一圈流光加速被吸進去', en: 'omen: a tiny black point appears in mid-air while streaks of light accelerate into it' },
    { t: [.18, .9], zh: '成形：黑芯猛然彈開（超出再回彈），巨大的吸積盤隨後由內向外彈出；整張地圖—地磚、石柱、碎石—被重力透鏡拉彎成漩渦，中心透出星空', en: 'form: the black core snaps open (overshoot), the huge accretion disk pops out after it; the whole map (tiles, pillars, debris) bends into a swirl under the gravitational lens while a starfield shows through the middle' },
    { t: [.9, 4.1], zh: '持續：吸積盤高速旋轉並不斷脈動，三條明亮的旋臂向內捲，透鏡把場景扭成漩渦並持續抖動；碎石被拔離地面、螺旋加速墜入黑洞，在 1.3、2.1、2.9、3.7 秒被吞沒時整片透鏡猛吞一下、吸積盤爆亮、一圈光環由盤緣衝出', en: 'sustain: the disk spins fast and keeps pulsing, three bright spiral arms wind inward and the lens twists the scene into a swirl that keeps wobbling; boulders are ripped off the ground and spiral into the hole faster and faster; each swallow (1.3, 2.1, 2.9, 3.7 s) makes the whole lens gulp, the disk flare and a ring shoot out from its rim' },
    { t: [4.1, 4.62], zh: '收縮：吸積盤與黑芯先微脹，再急速縮成一點（ease-in-back），越縮轉得越快，扭曲同步收回', en: 'collapse: the disk and core swell slightly, then shrink to a point fast (ease-in-back), spinning faster as they shrink while the distortion unwinds' },
    { t: [4.62, 5.2], zh: '結束：首幾幀最亮的白熱閃光與大星芒，一圈細環急衝外擴、越擴越細後消失', en: 'end: a white-hot flash and big star, brightest on the first frames, while one thin ring races outward, thinning until it vanishes' },
  ],
  layers: [
    { zh: '全畫面重力透鏡：以黑洞為中心、半徑 5.9 的整面透鏡（覆蓋到畫面四角），每個像素改取樣 θ − θE²/θ 的位置並加上越近中心越強的旋轉，整張地圖被彎成漩渦；空白處在半徑 3.05 內換成帶星點的深紫星空，越近中心越暗', en: 'full-frame gravitational lens: a 5.9 radius lens centred on the hole (reaching the frame corners); each pixel samples theta - thetaE^2/theta plus a swirl that grows towards the centre, bending the whole map into a swirl; empty areas inside radius 3.05 become deep violet space with stars, darker towards the core' },
    { zh: '事件視界：半徑 0.95 的純黑球，外圍一圈白色光子環，上下各有一道被透鏡折彎的亮弧（吸積盤的背面與正面），並隨吸積盤轉動', en: 'event horizon: a pure black sphere of radius 0.95 ringed by a white photon ring, with bright lensed arches above and below (the far and near side of the disk) turning with the disk' },
    { zh: '吸積盤：水平環 1.25–2.85，大量螺紋光帶向內旋轉並帶噪聲，內緣白熱、外緣轉紫藍，朝向鏡頭一側較亮；另有三條明亮的對數螺線旋臂與每次吞噬時衝出的細光環', en: 'accretion disk: horizontal annulus 1.25-2.85 with many noisy bands turning inward, white-hot inside and violet-blue outside, brighter on the side facing the camera; plus three bright log-spiral arms and the thin ring shot out on every swallow' },
    { zh: '流光：36 粒沿螺線內墜的光點，半徑按 u³ 收縮，越近越快，後半段拉成短線', en: 'infall motes: 36 motes on inward spirals whose radius shrinks as u^3, faster as they get closer, stretched into short streaks on the way in' },
    { zh: '碎石：10 塊岩石（每三塊一塊大石）從半徑 2.6–4 的地面被拔起，先跳一下、螺旋加速升起並縮小，最後被吞沒；拖著地面光', en: 'debris: 10 rocks (every third one a boulder) are torn off the ground at radius 2.6-4, hop, spiral up faster and faster while shrinking and are swallowed; the ground glows orange beneath' },
  ],
  params: {
    holeSize: { zh: '黑洞大小', en: 'hole size', min: .7, max: 1.3, step: .05, value: 1 },
    lens: { zh: '扭曲強度', en: 'lens distortion', min: 0, max: 2, step: .1, value: 1 },
    spin: { zh: '吸積盤轉速', en: 'disk spin', min: 0, max: 3, step: .1, value: 1 },
    debris: { zh: '岩石數量', en: 'debris count', min: 0, max: 20, step: 1, value: 10 },
    motes: { zh: '流光粒子數量', en: 'infall motes', min: 0, max: 60, step: 1, value: 36 },
  },
  FLARES: [1.3, 2.1, 2.9, 3.7],
  RL: 5.9,          // lens radius in world units (covers the whole 160x100 frame, corners included)

  draw(p, t) {
    const D = this.palette.disk, V = this.palette.void, ST = this.palette.stone;
    // scenery only for the codex preview (skipped in game exports): tall pillars around so the bending reads
    p.pillar(-1.7, -.9, .45, 2.4, ST);
    p.pillar(1.0, -1.6, .45, 2.7, ST);
    p.pillar(1.95, .35, .4, 1.7, ST);
    p.pillar(-.95, 1.55, .4, 1.3, ST);
    p.dummy(1.15, .95);
    const CX = 0, CY = 0, CZ = 1.7, hs = p.param('holeSize'), S = p.param('spin');
    const col = p.easeInBack(p.ph(t, 4.1, 4.55), 2.2);
    const grow = Math.max(0, p.easeOutBack(p.ph(t, .18, .65), 2.2) * (1 - col)), dgrow = Math.max(0, p.easeOutBack(p.ph(t, .25, .9), 1.8) * (1 - col));
    const spin = S * (2.4 * (t - .45 * (1 - Math.exp(-t / .45))) + 3 * Math.pow(p.ph(t, 4.1, 4.55), 3));
    let flare = 0;
    for (const tp of this.FLARES) { const d = t - tp; if (d >= 0 && d < .7) flare = Math.max(flare, Math.pow(1 - d / .7, 3)); }
    // lens "gulp": a quick swell of the distortion each time something is swallowed
    let gulp = 0;
    for (const tp of this.FLARES) { const d = t - tp; if (d >= -.06 && d < .5) gulp = Math.max(gulp, d < 0 ? (d + .06) / .06 : Math.pow(1 - d / .5, 2)); }

    // omen: a black pinpoint with streaks rushing in
    if (t < .24) {
      const u = p.ph(t, 0, .18);
      p.dot(CX, CY, CZ, V, 1, 2);
      p.glow(CX, CY, CZ, .22 + .1 * u, D, .5 + .3 * u, { pow: 2.4 });
      for (let k = 0; k < 10; k++) {
        const a = k / 10 * p.TAU + .4, rr = 1.9 * (1 - p.easeInCubic(u)) + .12;
        if (u < 1) p.line([CX + Math.cos(a) * (rr + .25 + .5 * u), CY + Math.sin(a) * (rr + .25 + .5 * u), CZ], [CX + Math.cos(a) * rr, CY + Math.sin(a) * rr, CZ], .04, D, .5 + .5 * u, { i1: 0 });
      }
    }

    // debris: torn off the ground at radius 2.6-4, hop, spiral up and into the hole (drawn before the lens so they bend too)
    const nP = Math.round(p.param('debris') * p.density);
    for (let k = 0; k < nP; k++) {
      const end = 1.2 + ((k * .37) % 2.9), u = p.ph(t, end - 1.9, end);
      if (u <= 0 || u >= 1 || grow < .2) continue;
      const a0 = p.r(k, 1) * p.TAU, r0 = 2.6 + p.r(k, 2) * 1.4, rr = r0 * (1 - p.easeInCubic(u)), a = a0 + u * u * u * 7.5;
      const hop = .32 * Math.sin(Math.PI * Math.min(1, u / .28)) * (1 - u);
      const big = k % 3 === 0, size = (big ? .2 : .11) * (.8 + .4 * p.r(k, 6)) * (1 - .65 * u);
      const x = CX + Math.cos(a) * rr, y = CY + Math.sin(a) * rr, z = .07 + (CZ - .07) * p.easeInCubic(u) + hop + size * .5;
      p.rock(x, y, z, size, this.palette.rock, k * 7 + 3, { shadow: u > .25 && rr < 2.4 });
    }
    p.light(CX, CY, 0, 3.3 * hs, D, (.72 + .3 * flare) * Math.min(1, dgrow));

    if (grow > .01) {
      // ---------- full-frame lens: bends the whole map, turns empty page into starry space, dims towards the core ----------
      const L = p.param('lens') * (1 + .12 * gulp + .15 * flare), tE = .43 * Math.sqrt(Math.max(.05, grow)) * L, sw = 2.5 * grow * L;
      const wob = .03 * gulp * Math.sin(t * 40);
      this.lens(p, CX, CY, CZ, this.RL, 3.05 * dgrow * hs, Math.min(1, grow), (dx, dy, rho) => {
        const edge = 1 - p.smooth(.56, 1, rho);
        if (edge <= 0) return null;
        const r = Math.max(rho, .03), a = sw * (1 - rho) * (1 - rho) + wob, c = Math.cos(a), s = Math.sin(a);
        const k = -tE * tE / r * edge;
        return [(dx * c - dy * s - dx) + dx / r * k, (dx * s + dy * c - dy) + dy / r * k];
      });

      // ---------- event horizon ----------
      const HR = .95 * grow * hs;
      p.ball(CX, CY, CZ, HR, V, { shadow: false, flat: true });
      // photon ring + lensed arches of the disk above and below the shadow
      p.card(CX, CY, CZ, HR * 3.4, HR * 3.6, (u, v) => {
        const rho = Math.hypot(u, v) * 1.7, ang = Math.atan2(v, u);
        const ring = p.band(rho, 1.05, .085);
        const turn = .45 + .55 * Math.pow(Math.abs(Math.sin(ang * 3 - spin * 2)), 1.6);
        const top = v > 0 ? p.band(rho, 1.36, .2) * turn * Math.min(1, v * 4.5) : 0;
        const bot = v < 0 ? p.band(rho, 1.27, .14) * (.35 + .45 * Math.abs(Math.sin(ang * 3 - spin * 2 + 1))) * Math.min(1, -v * 5) * .75 : 0;
        const val = Math.max(ring, Math.max(top, bot) * .9);
        return val < .15 ? 0 : val;
      }, D, 1.15 * Math.min(1, grow) * (1 + .5 * flare));

      // ---------- accretion disk ----------
      if (dgrow > .02) {
        const R0 = 1.25 * dgrow * hs, R1 = 2.85 * dgrow * hs;
        p.decal(CX, CY, CZ, R1 * 1.03, (x, y, rho, ang) => {
          const r = rho / R1;
          if (rho < R0 * .88) return 0;
          const env = p.smooth(R0 * .88, R0 * 1.16, rho) * (1 - p.smooth(.8, 1.02, r));
          if (env <= 0) return 0;
          const adv = ang + Math.log(r + .12) * 2.6 + spin;
          const n = p.noise(Math.cos(adv) * 3.2 + 5, Math.sin(adv) * 3.2 + r * 5);
          const bands = Math.pow(.5 + .5 * Math.sin(adv * 4 + (n - .5) * 3.2), 2.3);
          const beam = 1 + .3 * Math.cos(ang + 2.4);
          const val = env * (.2 + .8 * bands) * (1.3 - .72 * r) * beam;
          return val < .16 ? 0 : val;
        }, D, Math.min(1, dgrow) * (1 + .55 * flare));
        // three bright log-spiral arms winding inward
        for (let b = 0; b < 3; b++) {
          const Lp = [], Rp = [], N = 18;
          for (let s = 0; s <= N; s++) {
            const q = s / N, rr = R1 * (1 - q * .84), a = b * p.TAU / 3 + spin * 1.05 + Math.log(rr / R0 + .25) * 2.1 + q * 1.2, da = .12 * (1 - .35 * q);
            const ca = Math.cos(a), sa = Math.sin(a);
            Lp.push([CX + Math.cos(a - da) * rr, CY + Math.sin(a - da) * rr, CZ + .03]);
            Rp.push([CX + Math.cos(a + da) * rr, CY + Math.sin(a + da) * rr, CZ + .03]);
          }
          p.ribbon(Lp, Rp, (u, v) => Math.pow(Math.sin(v * Math.PI), 1.2) * p.smooth(0, .12, u) * (1 - .35 * u) * (.75 + .25 * Math.sin(u * 22 - t * 9 + b * 2)), D, .85 * Math.min(1, dgrow));
        }
        // a thin ring shoots out from the rim on each flare
        for (const tp of this.FLARES) {
          const u = (t - tp) / .62;
          if (u <= 0 || u >= 1) continue;
          p.ring(CX, CY, CZ, R1 * (1 + p.easeOutExpo(u) * .95), .14 * Math.pow(1 - u, 2) + .02, D, .95 * Math.pow(1 - u, 2));
        }
      }

      // ---------- infall motes: fast as they get closer, streaked on the way in ----------
      const nM = Math.round(p.param('motes') * p.density);
      for (let k = 0; k < nM; k++) {
        const per = 1.5 + p.r(k, 3), u = ((t + p.r(k, 4) * per) / per) % 1, u3 = u * u * u;
        const rr = (.85 + 2.7 * (1 - u3)) * dgrow * hs, a = p.r(k, 5) * p.TAU + spin + u3 * 8;
        const z = CZ + Math.sin(a * 2 + k) * .06, x = CX + Math.cos(a) * rr, y = CY + Math.sin(a) * rr;
        p.dot(x, y, z, D, (.55 + .45 * u) * Math.min(1, dgrow), u > .8 ? 2 : 1);
        if (u > .4) {
          const back = .1 + .5 * u3, rb = rr + .4 * u3 * hs;
          p.line([x, y, z], [CX + Math.cos(a - back) * rb, CY + Math.sin(a - back) * rb, z], .045, D, .8 * Math.min(1, dgrow), { i1: .1 });
        }
      }
    }

    // ---------- final burst ----------
    const f = p.ph(t, 4.62, 5.16);
    if (f > 0 && f < 1) {
      const fl = Math.pow(1 - f, 3);
      p.glow(CX, CY, CZ, (.95 * fl + .15) * hs, D, 1.45 * fl, { pow: 1.4 });
      p.orb(CX, CY, CZ, .42 * fl * hs, D, 1);
      p.sparkle(CX, CY, CZ, Math.round(22 * fl + 2), D, Math.pow(1 - f, 1.5));
      p.ring(CX, CY, CZ, (.4 + p.easeOutExpo(f) * 3.6) * hs, .16 * Math.pow(1 - f, 2) + .02, D, .95 * Math.pow(1 - f, 1.5), { axis: [0, .35, 1] });
      p.light(CX, CY, 0, 3.2 * hs, D, .9 * Math.pow(1 - f, 2));
    }
  },

  // full-frame lens: warps everything drawn so far inside the lens radius; sampled empty pixels inside radius VR become starry deep-violet space, and the image dims towards the core
  lens(p, x, y, z, R, VR, grow, fn) {
    p.post(({ pix, W, H, kind, P, bayer }) => {
      const c = P(x, y, z); if (!c) return;
      const rp = R * c[3], cx = c[0], cy = c[1], vr = VR / R;
      if (!this._buf || this._buf.length !== pix.length) { this._buf = new Uint32Array(pix.length); this._kind = new Uint8Array(pix.length); }
      const src = this._buf, sk = this._kind;
      src.set(pix); sk.set(kind);
      const y0 = Math.max(0, Math.floor(cy - rp)), y1 = Math.min(H - 1, Math.ceil(cy + rp));
      const x0 = Math.max(0, Math.floor(cx - rp)), x1 = Math.min(W - 1, Math.ceil(cx + rp));
      for (let iy = y0; iy <= y1; iy++) for (let ix = x0; ix <= x1; ix++) {
        const dx = (ix + .5 - cx) / rp, dy = (iy + .5 - cy) / rp, rho = Math.sqrt(dx * dx + dy * dy);
        if (rho >= 1) continue;
        const o = fn(dx, dy, rho);
        if (!o) continue;
        const sx = Math.min(W - 1, Math.max(0, Math.round(ix + o[0] * rp))), sy = Math.min(H - 1, Math.max(0, Math.round(iy + o[1] * rp)));
        const j = sy * W + sx, dim = 1 - .5 * grow * Math.pow(Math.max(0, 1 - rho / .62), 1.5);
        let col = src[j], r = col & 255, g = col >> 8 & 255, b = col >> 16 & 255;
        if (!sk[j]) {
          if (rho < vr - .07 || (rho < vr && bayer(ix, iy) < (vr - rho) / .07)) {
            // deep-space core with stars, swirling with the lens
            const h = p.r(sx * 7 + sy * 131, 3);
            if (h > .955) { r = 255; g = 236; b = 206; } else if (h > .9) { r = 168; g = 132; b = 228; } else { r = 30; g = 22; b = 52; }
          } else { pix[iy * W + ix] = col; continue; }
        }
        pix[iy * W + ix] = (0xff000000 | (b * dim | 0) << 16 | (g * dim | 0) << 8 | (r * dim | 0)) >>> 0;
      }
    });
  },
});
