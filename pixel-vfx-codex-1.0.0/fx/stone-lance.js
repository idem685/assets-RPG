// Lanza de Piedra / Stone Lance — original earth basic attack: a jagged rock spear forms in mid-air and is hurled horizontally into the target
PXFX.define({
  id: 'stone-lance',
  loop: 3.2,
  beats: [{ t: .3, kind: 'cast', power: .6 }, { t: 1.5, kind: 'hit', power: 1 }],
  view: { r: 3.1, h: 2.4 },
  stage: { ground: 'dirt', tiles: true },
  palette: {
    rock: ['#2b1b1c', '#4d2e26', '#744634', '#9c6444', '#c48f64', '#ead0a8'],
    dust: ['#96897a', '#b3a593', '#d0c3ac', '#ece1cc'],
    shine: ['#8a5a1e', '#c98a2a', '#f2b84a', '#ffd97a', '#ffeeb5', '#fffdf0'],
  },
  timeline: [
    { t: [0, .3], zh: '成形：岩矛在起點由一點彈出成形（超出約 15% 再回彈），尾部的岩塊一塊塊收攏，沙塵與碎石被捲入，矛身向後拉 0.25 蓄力，矛尖閃一下琥珀光', en: 'form: the rock spear pops out of a point with ~15% overshoot, the trailing chunks tuck in one by one, dust and grit spiral into it, the body draws back 0.25 and the tip glints amber' },
    { t: [.3, 1.5], zh: '發射：起步一下急衝，之後以 ease-in 越飛越快撞向木人；飛得越快翻滾越快、塵尾越長，沿路掉下塵點與碎石', en: 'launch: a quick kick, then ease-in acceleration into the dummy; it rolls faster and its dust streak lengthens with speed, shedding dust motes and falling pebbles along the way' },
    { t: [1.5, 1.68], zh: '命中：煙塵與琥珀閃光、白色星芒（0.16 秒內收縮）；面向飛行方向的塵環 ease-out-expo 急衝後減速，地面一圈塵環與一圈細琥珀環彈開', en: 'hit: dust-and-amber flash with a white sparkle collapsing within 0.16 s; a dust ring facing the flight shoots out with ease-out-expo; a ground dust ring and a thin amber ring pop out' },
    { t: [1.5, 3.0], zh: '碎裂：長矛炸成 3 大塊與 12 小片岩片（阻力減速、重力下墜、落地彈一下滑行停住、翻滾變慢、最後 0.35 秒急縮消失），8 團塵霧向外滾動擴散', en: 'shatter: the spear bursts into 3 big chunks and 12 small shards (drag, gravity, one bounce, slide to rest, slower tumbling, then shrinking away in 0.35 s), and 8 dust puffs roll outward' },
    { t: [2.4, 3.2], zh: '收尾：塵埃落定', en: 'settle: the dust clears' },
  ],
  layers: [
    { zh: '矛身：實心低多邊形岩錐（長 1.5、寬 0.52、5 面，尖端朝 +x，尾長 0.58）＋尾部 2 塊傾斜的岩片與 1 顆小岩塊，形成像參考圖那樣層疊鋸齒的輪廓；6 階暖棕色岩階，邊緣自動壓暗', en: 'body: solid low-poly rock bipyramid (1.5 long, 0.52 wide, 5 sides, tip towards +x, tail 0.58) plus 2 tilted chunks and 1 small rock at the tail for a layered jagged silhouette; 6-step warm brown rock ramp with darkened edges' },
    { zh: '矛尖：一個 2 像素臂長的琥珀四角星閃光，飛行中持續發亮', en: 'tip: an amber four-point sparkle with 2 px arms that keeps glowing in flight' },
    { zh: '尾跡：沿路一條逐漸變淡變窄的塵線（隨速度拉長到 1.6）、20 粒帶阻力下墜的塵點與 6 顆受重力翻滾的小碎石', en: 'trail: a dust streak along the path that thins and fades (stretching up to 1.6 with speed), 20 dust motes drifting and sinking, and 6 gravity-tumbled pebbles' },
    { zh: '命中：琥珀閃光＋白色星芒、一面朝向飛行方向的塵環、地面塵環＋細琥珀環、8 團擴散的塵霧', en: 'hit: amber flash plus white sparkle, a dust ring facing the flight, a ground dust ring and a thin amber ring, and 8 expanding dust puffs' },
    { zh: '碎岩：3 大塊＋12 小片（可調）岩片以阻力與重力翻滾彈跳後急縮消失；撞擊不在地面留下痕跡', en: 'debris: 3 big chunks + 12 small shards (adjustable) tumbling with drag and gravity, bouncing, then shrinking away; the impact leaves no mark on the ground' },
  ],
  params: {
    size: { zh: '長矛大小', en: 'lance size', min: .7, max: 1.4, step: .05, value: 1 },
    shards: { zh: '碎石數量', en: 'shard count', min: 4, max: 24, step: 1, value: 12 },
    spin: { zh: '自轉速度', en: 'roll speed', min: 0, max: 3, step: .1, value: 1 },
    dust: { zh: '塵土量', en: 'dust amount', min: 0, max: 2, step: .1, value: 1 },
  },

  draw(p, t) {
    const P = this.palette, RK = P.rock, DU = P.dust, SH = P.shine, TAU = p.TAU;
    const CAST = .3, HIT = 1.5, hx = 2.1, hz = 1.0, X0 = -2.45, XB = X0 - .25, XE = hx - .55;
    const SC = 1.12 * p.param('size'), spinK = p.param('spin'), dustK = p.param('dust'), flat = p.mode === '2d';
    p.dummy(2.45, 0);
    // launch kick, then accelerate into the target
    const travel = f => .12 * p.easeOutCubic(f / .16) + .88 * Math.pow(p.clamp(f, 0, 1), 2.5);
    const xAt = tau => (tau < CAST ? p.lerp(X0, XB, p.easeOutCubic(tau / CAST)) : p.lerp(XB, XE, travel(p.ph(tau, CAST, HIT))));

    // the spear: main rock bipyramid pointing +x plus two trailing chunks; tuck 0..1 pulls the chunks in while forming
    const body = (x, z, sc, roll, tuck) => {
      if (sc < .05) return;
      p.shadow(x, 0, 0, .3 * sc, .5);
      p.shard(x, 0, z, 1.5 * sc, .52 * sc, [1, 0, 0], RK, { back: .58, spin: roll, sides: 5, shadow: false });
      for (let j = 0; j < 2; j++) {
        const s = j ? -1 : 1;
        const ox = -.26 - j * .16 - tuck * .35, oy = s * (.11 + tuck * .4), oz = (j ? -.1 : .1) + s * tuck * .28;
        p.shard(x + ox * sc, oy * sc, z + oz * sc, (.7 - j * .1) * sc, (.32 - j * .04) * sc,
          [1, -s * .3, -s * .22], RK, { back: .46, spin: roll * .8 + j * 1.3, sides: 4, shadow: false });
      }
      p.rock(x - .48 * sc, .1 * sc, z - .07 * sc, .17 * sc, RK, 5, { shadow: false });
    };

    if (t < HIT) {
      const f = p.ph(t, CAST, HIT), x = xAt(t), z = hz + Math.sin(t * 5.5) * .03;
      if (t < CAST) {
        // form: pop out with overshoot, trailing chunks tuck in, dust and grit spiral in, draw back
        const sc = p.easeOutBack(p.ph(t, 0, .2), 2.2) * SC, tuck = 1 - p.easeOutBack(p.ph(t, .06, CAST), 2.2);
        const nIn = Math.round(12 * dustK * p.density);
        for (let e = 0; e < nIn; e++) {
          const u = (t / CAST * 1.4 + p.r(e, 41)) % 1, ang = p.r(e, 42) * TAU + u * 2.2, rad = .85 * (1 - p.easeInCubic(u));
          p.dot(x + .1 + Math.cos(ang) * rad * .5, Math.cos(ang) * rad, z + Math.sin(ang) * rad * .8, e % 3 ? DU : SH, .45 + .6 * u, e % 4 ? 1 : 2);
        }
        body(x, z, sc, spinK * 2 * t, tuck);
        p.sparkle(x + .76 * sc, 0, z, 2, SH, sc * .9);
        p.light(x, 0, z, 1.0, SH, .2 * sc);
        return;
      }
      // flight
      const v = (x - xAt(t - .03)) / .03, sp = Math.min(1.3, v / 8);
      const roll = spinK * (2 * t + 7 * travel(f));
      // dust streak behind the lance, longer when fast
      p.line([x - .66 * SC, 0, z], [Math.max(-3.05, x - .66 * SC - 1.6 * (.45 + .85 * sp)), 0, z - .03], .14 * SC, DU, (.3 + .2 * sp) * (.55 + .45 * dustK), { i1: 0, w1: .04 });
      // dust motes dropped along the path: drift with drag, sink
      const nM = Math.round(20 * dustK * p.density);
      for (let e = 0; e < nM; e++) {
        const per = .7, age = ((t - CAST) / per + p.r(e, 1)) % 1, tb = t - age * per, a2 = age * per;
        if (tb < CAST) continue;
        const ang = p.r(e, 2) * TAU, d = p.drag(.9, 3.5, a2);
        p.dot(xAt(tb) - .5 - d * .6, Math.cos(ang) * (.12 + d * .5), z + Math.sin(ang) * (.1 + d * .3) - .7 * a2 * a2, DU, .85 * (1 - age), e % 3 ? 1 : 2);
      }
      // pebbles falling behind, tumbling under gravity
      const nC = Math.round(6 * p.density * Math.max(.4, dustK));
      for (let c = 0; c < nC; c++) {
        const per = .9, age = ((t - CAST) / per + p.r(c, 4)) % 1, tb = t - age * per, a2 = age * per;
        if (tb < CAST) continue;
        const cz = z + (p.r(c, 6) - .5) * .3 - 2.2 * a2 * a2;
        if (cz < .06) continue;
        p.rock(xAt(tb) - .55 - p.drag(1, 3, a2) * .5, (p.r(c, 5) - .5) * .5 * (.3 + age), cz, .07 * (1 - age * .4) * (.7 + .3 * SC), RK, c + 11, { shadow: false });
      }
      body(x, z, SC, roll, 0);
      p.sparkle(x + .76 * SC, 0, z, 2, SH, .85);
      p.light(x, 0, z, 1.1, SH, .22);
      return;
    }

    // ---------- impact ----------
    const a = t - HIT, ix = hx - .35;                       // crater centre on the ground
    const fl = Math.pow(1 - p.ph(a, 0, .16), 3);
    if (fl > 0) {
      p.glow(hx - .1, 0, hz, .35 + .5 * fl, DU, 1.2 * fl, { pow: 1.7 });
      p.sparkle(hx - .05, 0, hz, 8, SH, fl * 1.15);
    }
    // rings: one facing the flight, then a dust ring and a thin amber ring on the ground
    const rk = p.ph(a, 0, .5);
    if (rk > 0 && rk < 1) p.ring(hx - .2, 0, hz, .2 + p.easeOutExpo(rk) * .8, .08 * Math.pow(1 - rk, 1.5) + .02, DU, 1.05 * (1 - rk), { axis: [1, 0, 0], fn: ang => .55 + .45 * Math.abs(Math.cos(ang * 3)) });
    for (let i = 0; i < 2; i++) {
      const ra = a - i * .06;
      if (ra > 0 && ra < .6) {
        const k = ra / .58, rr = .28 + p.easeOutExpo(k) * (1.1 + i * .22);
        p.ring(ix, 0, .04, rr, .15 * Math.pow(1 - k, 1.5) + .02, i ? SH : DU, (1 - k * .85) * (i ? .5 : 1));
      }
    }
    // dust cloud
    const ND = 8;
    for (let k = 0; k < ND; k++) {
      const u = p.ph(a, k * .015, .85 + k * .035);
      if (u <= 0 || u >= 1) continue;
      const ang = k / ND * TAU + .4, out = p.easeOutExpo(u);
      const dx = ix + Math.cos(ang) * (.1 + out * .7), dy = Math.sin(ang) * (.1 + out * .7);
      const dz = .14 + u * .55, sz = (.2 + u * .46) * (.6 + .4 * dustK);
      if (flat) { for (let j = 0; j < 7; j++) p.dot(dx + (p.r(k * 7 + j, 80) - .5) * sz * 2.2, dy + (p.r(k * 7 + j, 81) - .5) * sz * 1.1, dz + (p.r(k * 7 + j, 82) - .3) * .35, DU, 1.05 * (1 - u), j % 2 ? 1 : 2); }
      else p.ball(dx, dy, dz, sz, DU, { alpha: .78 * (1 - u * u) * Math.min(1, .5 + .5 * dustK), rough: .6, shadow: false, seed: k + 20 });
    }
    // shards: 3 big chunks + small shards; burst out, drag on the horizontal, gravity, one bounce, slide, shrink away
    const G = 8, nS = Math.round(p.param('shards') * p.density);
    for (let s = 0; s < nS; s++) {
      const big = s < 3;
      const spd = (big ? 1.8 : 2.4) + p.r(s, 11) * (big ? 1.4 : 2.8), dir = (p.r(s, 12) - .5) * 2.6;
      const vx = -Math.cos(dir) * spd, vy = Math.sin(dir) * spd, vz = .8 + p.r(s, 13) * (big ? 1.6 : 2.4);
      const z0 = hz + (p.r(s, 14) - .5) * .4, land = (vz + Math.sqrt(vz * vz + 2 * G * (z0 - .04))) / G;
      const tt = Math.min(a, land), b = Math.max(0, a - land);
      const d = p.drag(1, 2.5, tt) + Math.exp(-2.5 * land) * p.drag(.5, 8, b);
      let z = z0 + vz * tt - G * tt * tt * .5;
      if (b > 0) { const vb = (G * land - vz) * .22; z = .04 + Math.max(0, vb * b - G * b * b * .5); }
      const shrink = 1 - p.easeInCubic(p.ph(a, .95 + p.r(s, 15) * .3, 1.3 + p.r(s, 15) * .3));
      if (shrink <= 0) continue;
      const rot = p.drag(1, 1.6, a), th = p.r(s, 16) * TAU + rot * (10 + p.r(s, 17) * 8), ph = p.r(s, 18) * 3 + rot * 6;
      const rest = b > .25;
      const dirv = rest ? [Math.cos(th), Math.sin(th), .12] : [Math.cos(th) * Math.cos(ph), Math.sin(th) * Math.cos(ph), Math.sin(ph)];
      const px0 = hx - .1 + vx * d, py0 = vy * d, pz0 = Math.max(.04, z) + (rest ? .03 : 0);
      if (big) p.shard(px0, py0, pz0, (.62 + s * .08) * SC * shrink, (.3 + s * .04) * SC * shrink, dirv, RK, { spin: th, sides: 4 + s, back: .5 });
      else p.shard(px0, py0, pz0, (.3 + p.r(s, 19) * .26) * SC * shrink, (.14 + p.r(s, 20) * .08) * SC * shrink, dirv, RK, { spin: th, sides: s % 2 ? 3 : 4 });
    }
    p.light(hx - .3, 0, .3, 1.7, SH, .8 * fl + .18 * (1 - p.ph(a, 0, 1.0)));
  },
});
