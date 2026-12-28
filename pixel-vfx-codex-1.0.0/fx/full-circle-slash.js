// Tajo Circular / Full-Circle Slash — original warrior Q: a complete red slash that sweeps a full circle around the caster (no weapon drawn)
PXFX.define({
  id: 'full-circle-slash',
  loop: 1.6,
  beats: [{ t: .44, kind: 'hit', power: 1 }],
  view: { r: 2.3, h: 1.8, z: .62 },
  stage: { ground: 'stone', tiles: true },
  palette: {
    blade: ['#6d3603', '#a13b0e', '#d5482f', '#ed797a', '#ffc0da', '#fff5fb'],
  },
  timeline: [
    { t: [.05, .44], zh: '完整橫掃：刀光前端以 ease-in-back 蓄一下力，然後在約 0.12 秒內掃過整整一圈（360°），形成一個大而完整的紅色圓弧', en: 'full sweep: the slash head winds back (ease-in-back), then tears through a whole circle (360 degrees) in about 0.12 s, drawing a big, complete red ring' },
    { t: [.44, .58], zh: '命中：整圈外緣白閃、刀面微微加寬，圓弧內兩條細亮線沿弧流動，刀頭星芒最大，約 8 粒紅光點沿切線甩出，地面亮起一圈紅光', en: 'contact: the whole rim flashes white, the face widens slightly, two thin bright lines flow along the ring, the head sparkle peaks, about 8 red motes are flung off along the tangent and a ring of red light glows on the ground' },
    { t: [.54, .9], zh: '收尾：尾端以 ease-in 追上前端，圓弧由尾到頭急速收攏並熄滅；甩出的光點先快後慢（阻力）再受重力下墜', en: 'close: the tail chases the head (ease-in), so the ring collapses from tail to tip and goes out; the flung motes slow down (drag) and fall under gravity' },
    { t: [.9, 1.6], zh: '空（只等下一次技能）', en: 'empty (waiting for the next cast)' },
  ],
  layers: [
    { zh: '刀面：腰部高度的完整水平圓環，預設外半徑 1.5、寬 0.42、360 度（弧形參數可調小），兩端以 sin 曲線收尖；內側半透明紅、越近外緣越亮', en: 'blade face: a complete horizontal ring at waist height, default outer radius 1.5, width 0.42, 360 degrees (the arc parameter can shorten it), both ends pinched by a sine taper; translucent red inside, brighter towards the rim' },
    { zh: '亮刃與流線：外緣 1 像素白色細線＋外側淡紅光暈；環內兩條細亮線沿弧流動，命中時白閃並微微加寬', en: 'edge and streaks: a 1 px white outer line with a faint red halo outside; two thin bright lines flowing along the ring; both flash and widen slightly on contact' },
    { zh: '刀頭與光點：刀光前端一顆四角星閃光，命中瞬間最大；命中時 8 粒紅光點沿切線甩出，先快後慢（阻力）並受重力下墜，帶短拖影', en: 'head and motes: a four-point sparkle on the leading tip, biggest at contact; on contact 8 red motes fly off along the tangent, fast then slow (drag), falling under gravity with short streaks' },
    { zh: '地面光：刀頭下方一片紅光，命中瞬間最亮', en: 'ground light: a pool of red light under the slash head, brightest at contact' },
  ],
  params: {
    arc: { zh: '揮斬角度（度）', en: 'arc angle (deg)', min: 180, max: 360, step: 5, value: 360 },
    reach: { zh: '刀光半徑', en: 'slash radius', min: .9, max: 1.9, step: .05, value: 1.5 },
    width: { zh: '刀面寬度', en: 'blade face width', min: .25, max: .7, step: .05, value: .42 },
    motes: { zh: '甩出光點數量', en: 'flung motes', min: 0, max: 20, step: 1, value: 8 },
  },

  draw(p, t) {
    const B = this.palette.blade;
    const W0 = .05, HIT = .44, CONTACT = .94, Z = .58, A0 = -2.35;
    const R = p.param('reach'), SPAN = p.param('arc') * Math.PI / 180, WID = Math.min(p.param('width'), R - .2);
    const a = t - HIT;
    if (t < W0) return;
    // head: winds back (ease-in-back), then snaps through most of the circle into the contact
    let head;
    if (t < HIT) head = Math.min(1, CONTACT * p.easeInBack(p.ph(t, W0, HIT), 1.35));
    else head = CONTACT + (1 - CONTACT) * p.easeOutCubic(p.ph(a, 0, .3));
    const tail = a > 0 ? head * p.easeInCubic(p.ph(a, .1, .44)) : 0;
    const span = head - tail;

    // glint at the start of the arc while winding up
    const g = p.env(t, .14, .22, .26, .38);
    if (g > 0) p.sparkle(Math.cos(A0) * (R - .1), Math.sin(A0) * (R - .1), Z, 2.5 * g, B, g);

    // flung motes: released along the ring at contact, fast then slow (drag), falling
    const nM = Math.round(p.param('motes') * p.density);
    for (let k = 0; k < nM; k++) {
      const age = a - p.r(k, 1) * .05, life = .32 + p.r(k, 2) * .28;
      if (age <= 0 || age >= life) continue;
      const am = A0 + SPAN * CONTACT * (.15 + .8 * p.r(k, 3)), c = Math.cos(am), s = Math.sin(am);
      const v0 = 2.4 + p.r(k, 4) * 2.4, out = (p.r(k, 5) - .3) * .5;
      const at = q => { const d = p.drag(v0, 7, q); return [c * (R + .04) + (-s + c * out) * d, s * (R + .04) + (c + s * out) * d, Z + (p.r(k, 6) - .5) * .2 - 2.2 * q * q]; };
      const P = at(age), Q = at(Math.max(0, age - .035)), u = age / life;
      if (P[2] < .02) continue;
      p.line(P, Q, .06, B, 1 - u * u * .8, { w1: .028, i1: .33 });
      if (k % 3 === 0) p.dot(P[0], P[1], P[2], B, 1 - u, 2);
    }

    if (span < .015 || a > .62) return;
    const fl = a >= 0 ? Math.pow(1 - p.ph(a, 0, .15), 2) : 0;              // contact flash
    const closing = 1 - p.easeInCubic(p.ph(a, .1, .44));
    const N = 72, outer = [], inner = [], halo = [], short = Math.min(1, span * SPAN * R * .55);
    for (let k = 0; k <= N; k++) {
      const x = k / N, along = p.lerp(tail, head, x), an = A0 + along * SPAN, c = Math.cos(an), s = Math.sin(an);
      const tap = Math.pow(Math.max(0, Math.sin(x * Math.PI)), .45) * short * (1 + .2 * fl);
      outer.push([c * R, s * R, Z]);
      inner.push([c * (R - WID * tap), s * (R - WID * tap), Z + Math.sin(x * Math.PI) * .04]);
      halo.push([c * (R + (.12 + .1 * fl) * tap), s * (R + (.12 + .1 * fl) * tap), Z]);
    }
    const flow = t * 3.8;
    p.ribbon(outer, inner, (u, v) => {
      const ends = p.smooth(0, .04, u) * (1 - p.smooth(.96, 1, u));
      if (v < .11 + .09 * fl) return ends * (1 + .4 * fl);
      const stream = p.smooth(.15, .35, u) * (1 - p.smooth(.75, .95, u));
      const lines = (p.hard(v, .36, .03) + p.hard(v, .62, .028)) * stream;
      const grain = Math.sin(v * 36 + u * 10 - flow) > .93 ? .1 : 0;
      return ends * (Math.max(.08 + .44 * Math.pow(1 - v, 1.35) + .2 * fl, lines * .6) + grain) * (1 - p.smooth(.82, 1, v) * .55);
    }, B, Math.min(1, closing * 3 + .1));
    p.ribbon(halo, outer, (u, v) => (.26 + .38 * fl) * v * p.smooth(0, .06, u) * (1 - p.smooth(.94, 1, u)), B, Math.min(1, closing * 3 + .1));
    // head sparkle and ground light, strongest at contact
    const ha = A0 + head * SPAN, hc = Math.cos(ha), hs = Math.sin(ha);
    if (a < .3) p.sparkle(hc * R, hs * R, Z, 2.5 + 3 * fl, B, Math.min(1, closing * 2.5 + .15) * (.75 + .5 * fl));
    p.light(hc * R, hs * R, Z, 1.2 + .5 * fl, B, (.42 + .42 * fl) * Math.min(1, closing * 2.5 + .1));
  },
});
