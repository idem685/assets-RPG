// Tajo / Sword Slash — original sword basic attack: a quick, compact blue slash arc that sweeps across and fades out (no weapon drawn)
PXFX.define({
  id: 'sword-slash',
  loop: .9,
  beats: [{ t: .2, kind: 'hit', power: .8 }],
  tune: { hitstop: .2, flash: .6, snap: 1.7 },
  view: { r: 1.9, h: 1.6, z: .55 },
  stage: { ground: 'stone', tiles: true },
  palette: {
    // red slash: the blue blade ramp hue-rotated to red (default main colour #e32222)
    blade: ['#6d3603', '#a13b0e', '#d5482f', '#ed797a', '#ffc0da', '#fff5fb'],
  },
  timeline: [
    { t: [.05, .2], zh: '橫掃：刀光前端在約 0.15 秒內一下掃過整段弧線（中段最快），形成一個小而俐落的紅色弧面', en: 'sweep: the slash head shoots across the whole arc in about 0.15 s (fastest in the middle), forming a small, clean red arc' },
    { t: [.2, .26], zh: '命中：弧的外緣白閃一下、刀面微微加寬，刀尖的星芒變大，地面亮起一小片紅光', en: 'contact: the outer rim flashes white, the face widens slightly, the tip sparkle grows and a small pool of red light blooms on the ground' },
    { t: [.2, .44], zh: '收尾：尾端以 ease-in 追上刀頭，弧面由尾到頭急速縮短並消失', en: 'close: the tail catches up with the head (ease-in), so the arc shrinks rapidly from tail to tip and disappears' },
    { t: [.44, .9], zh: '空（只等下一次普通攻擊）', en: 'empty (waiting for the next basic attack)' },
  ],
  layers: [
    { zh: '刀面：腰部高度的水平弧帶，預設外半徑 1.2、寬 0.24、弧長 175 度，兩端以 sin 曲線收尖；內側半透明紅、越近外緣越亮', en: 'blade face: a horizontal arc band at waist height, default outer radius 1.2, width 0.24, 175 degree arc, both ends pinched by a sine taper; translucent red inside, brighter towards the rim' },
    { zh: '亮刃：外緣 1 像素白色細線，外側再加一圈淡紅光暈；命中時白閃並微微加寬', en: 'edge: a 1 px white line on the outer rim with a faint red halo outside; it flashes and widens slightly on contact' },
    { zh: '刀頭：刀光前端一顆小四角星閃光，命中瞬間最大，0.2 秒內熄滅', en: 'head: a small four-point sparkle on the leading tip, biggest at contact, gone within 0.2 s' },
    { zh: '地面光：刀頭下方一小片紅光，命中瞬間最亮', en: 'ground light: a small pool of red light under the slash head, brightest at contact' },
  ],
  params: {
    arc: { zh: '揮斬角度（度）', en: 'arc angle (deg)', min: 100, max: 220, step: 5, value: 175 },
    reach: { zh: '刀光半徑', en: 'slash radius', min: .7, max: 1.3, step: .05, value: 1.2 },
    width: { zh: '刀面寬度', en: 'blade face width', min: .18, max: .5, step: .02, value: .24 },
  },

  draw(p, t) {
    const B = this.palette.blade;
    const T0 = .05, HIT = .2, Z = .52, A0 = -2.45;
    const R = p.param('reach'), SPAN = p.param('arc') * Math.PI / 180, WID = Math.min(p.param('width'), R - .15);
    const a = t - HIT;
    if (t < T0) return;
    // head: one quick swing that eases into the contact
    const head = p.easeOutCubic(p.ph(t, T0, HIT));
    // tail: catches up with the head after contact, closing the arc from tail to tip
    const tail = a > 0 ? head * p.easeInCubic(p.ph(a, .02, .24)) : 0;
    const span = head - tail;
    if (span < .015) return;
    const fl = a >= 0 ? Math.pow(1 - p.ph(a, 0, .1), 2) : 0;                // contact flash
    const closing = 1 - p.easeInCubic(p.ph(a, .02, .24));
    const N = 34, outer = [], inner = [], halo = [], short = Math.min(1, span * SPAN * R * .8);
    for (let k = 0; k <= N; k++) {
      const x = k / N, along = p.lerp(tail, head, x), an = A0 + along * SPAN, c = Math.cos(an), s = Math.sin(an);
      const tap = Math.pow(Math.max(0, Math.sin(x * Math.PI)), .5) * short * (1 + .2 * fl);
      outer.push([c * R, s * R, Z]);
      inner.push([c * (R - WID * tap), s * (R - WID * tap), Z + Math.sin(x * Math.PI) * .03]);
      halo.push([c * (R + (.08 + .08 * fl) * tap), s * (R + (.08 + .08 * fl) * tap), Z]);
    }
    p.ribbon(outer, inner, (u, v) => {
      const ends = p.smooth(0, .06, u) * (1 - p.smooth(.94, 1, u));
      if (v < .16 + .1 * fl) return ends * (1 + .35 * fl);
      return ends * (.1 + .5 * Math.pow(1 - v, 1.35) + .22 * fl) * (1 - p.smooth(.8, 1, v) * .55);
    }, B, Math.min(1, closing * 2.5 + .15));
    p.ribbon(halo, outer, (u, v) => (.3 + .35 * fl) * v * p.smooth(0, .1, u) * (1 - p.smooth(.9, 1, u)), B, Math.min(1, closing * 2.5 + .15));
    // leading tip sparkle + small pool of light
    const ha = A0 + head * SPAN, hc = Math.cos(ha), hs = Math.sin(ha);
    const headVis = 1 - p.ph(a, .06, .22);
    if (headVis > .02) p.sparkle(hc * R, hs * R, Z, 1.5 + 2.5 * fl, B, headVis * (.75 + .5 * fl));
    p.light(hc * R, hs * R, Z, .8 + .4 * fl, B, (.3 + .35 * fl) * Math.max(0, closing));
  },
});
