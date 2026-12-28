'use strict';
// Pixel VFX Codex: catalogue grid, shared renderer with a per-frame time budget, detail view with tuning,
// prompt copy and sprite-sheet export. Every effect plays through PXFX.timing (hit-stop, pacing, shake, flash).
(() => {
  const META = window.PXFX_META || [];
  const { View, MODES } = PXFX;
  const P = window.PXFX_PROMPT;
  const SIZE = P.SIZE;
  const CATS = { projectile: 'Proyectil', beam: 'Rayo', area: 'Área', burst: 'Estallido', vortex: 'Vórtice', smoke: 'Humo', shield: 'Escudo', buff: 'Mejora', portal: 'Portal', environment: 'Entorno', screen: 'Pantalla' };
  const SCHOOLS = { fire: 'Fuego', ice: 'Hielo', storm: 'Tormenta', arcane: 'Arcano', light: 'Luz', dark: 'Oscuridad', shadow: 'Sombra', wind: 'Viento', sand: 'Arena', earth: 'Tierra', water: 'Agua', nature: 'Naturaleza', poison: 'Veneno', astral: 'Astral' };
  // Spanish texts per effect (descriptions, timeline, layers, slider labels): data/i18n-es.js
  const ES = window.PXFX_ES || {};
  const esOf = id => ES[id] || {};
  const MODE_NAME = { '3d': '3D', '25d': '2.5D', '2d': '2D' };
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s);
  const store = (k, v) => {
    try {
      if (v === undefined) return localStorage.getItem('pxfx.' + k);
      if (v === null) localStorage.removeItem('pxfx.' + k); else localStorage.setItem('pxfx.' + k, v);
    } catch (e) { /* storage unavailable: settings just do not persist */ }
    return null;
  };
  const state = {
    mode: MODES[store('mode')] ? store('mode') : '25d',
    night: store('night') === '1',
    target: P.TARGETS[store('target')] ? store('target') : 'canvas',
    lang: ['es', 'en', 'zh'].includes(store('lang')) ? store('lang') : 'es',
    cat: 'all', school: 'all', q: '',
  };

  /* ---------- per-effect tweaks: { params, tune, color } kept in localStorage ---------- */
  const TUNE = P.TUNE;   // shared knob definitions (labels, ranges, defaults) live in prompt.js
  function loadTweaks(id) {
    try { const t = JSON.parse(store('tw.' + id) || 'null'); if (t && typeof t === 'object') return { params: t.params || {}, tune: t.tune || {}, color: t.color || null }; }
    catch (e) { /* ignore broken entries */ }
    return { params: {}, tune: {}, color: null };
  }
  const isTweaked = tw => !!(tw.color || Object.keys(tw.params).length || Object.keys(tw.tune).length);
  function saveTweaks(card) { store('tw.' + card.meta.id, isTweaked(card.tw) ? JSON.stringify(card.tw) : null); }
  // hue offset (degrees) that turns the effect's main colour into the picked one
  function yiqAngle(h) { const [r, g, b] = PXFX.hex(h); return Math.atan2(.211 * r - .523 * g + .312 * b, .596 * r - .274 * g - .322 * b) * 180 / Math.PI; }
  const hueOf = card => (card.tw.color ? Math.round(yiqAngle(card.tw.color) - yiqAngle(card.meta.color || '#ffffff')) : 0);
  function applyTweaks(v, card) {
    v.params = card.tw.params; v.tune = card.tw.tune; v.hue = hueOf(card);
  }
  // A/B: the detail view can switch the timing layer off (even pace, no hit-stop/shake/flash) for comparison
  const FLAT = { snap: 1, hitstop: 0, shake: 0, flash: 0 };
  function timingOf(card) {
    const flat = detail.compare && detail.card === card;
    const tune = flat ? Object.assign({}, card.tw.tune, FLAT) : card.tw.tune, key = JSON.stringify(tune);
    if (!card.timing || card.timingKey !== key) { card.timing = PXFX.timing(card.def, tune); card.timingKey = key; }
    return card.timing;
  }

  /* ---------- shared renderers: one per resolution, blitted into each card ---------- */
  const shared = {};
  function sharedView(mode) {
    const [w, h] = SIZE[mode], key = w + 'x' + h;
    if (!shared[key]) {
      const v = new View(null, w, h);
      v.image = new ImageData(new Uint8ClampedArray(v.pix.buffer), w, h);
      shared[key] = v;
    }
    return shared[key];
  }

  /* ---------- toast + clipboard ---------- */
  let toastTimer = 0;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall back below */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function promptFor(card, mode = state.mode, target = state.target, lang = state.lang) {
    return P.build(card.def, card.meta, { mode, target, lang, tw: { params: card.tw.params, tune: card.tw.tune, hue: hueOf(card) } });
  }
  async function copyPrompt(card, btn, mode, target, lang) {
    if (!card.def) return;
    const ok = await copyText(promptFor(card, mode, target, lang));
    const tweaked = isTweaked(card.tw) ? ' (con tus ajustes)' : '';
    toast(ok ? `Prompt de «${card.meta.zh} · ${card.meta.en}» (${MODE_NAME[mode || state.mode]} · ${P.TARGETS[target || state.target]}) copiado${tweaked}` : 'No se pudo copiar: seleccioná el texto a mano en la ventana de detalle');
    if (ok && btn) {
      const old = btn.textContent;
      btn.textContent = 'Copiado ✓'; btn.classList.add('done');
      setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1200);
    }
  }

  /* ---------- cards ---------- */
  const cards = META.map((meta, idx) => ({ meta, idx, def: null, el: null, canvas: null, ctx: null, visible: false, hover: false, last: -1e9, drawnKey: '', tw: loadTweaks(meta.id), timing: null, timingKey: '' }));
  const byId = new Map(cards.map(c => [c.meta.id, c]));

  function buildCard(card) {
    const m = card.meta, el = document.createElement('article');
    el.className = 'card';
    el.dataset.id = m.id;
    const schools = (m.schools || []).map(s => SCHOOLS[s] || s).join(' · ');
    el.innerHTML = `
      <div class="stage" role="button" tabindex="0" aria-label="Abrir el detalle de ${m.zh}"><canvas aria-hidden="true"></canvas><span class="wip">Cargando…</span><span class="tweaked" hidden>Ajustado</span></div>
      <div class="info">
        <div class="title"><span class="num">${String(m.n).padStart(2, '0')}</span><b>${m.zh}</b></div>
        <div class="en">${m.en}</div>
        <div class="tags"><span class="dot" style="background:${m.color}"></span>${CATS[m.category] || m.category}${schools ? ' · ' + schools : ''}<span class="loop"></span></div>
      </div>
      <div class="actions"><button type="button" class="btn primary copy" disabled>Copiar prompt</button><button type="button" class="btn open">Ajustar / Ver</button></div>`;
    card.el = el;
    card.canvas = el.querySelector('canvas');
    card.ctx = card.canvas.getContext('2d');
    const stage = el.querySelector('.stage');
    stage.addEventListener('click', () => openDetail(card));
    stage.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(card); } });
    el.querySelector('.open').addEventListener('click', () => openDetail(card));
    el.querySelector('.copy').addEventListener('click', e => copyPrompt(card, e.currentTarget));
    el.addEventListener('pointerenter', () => { card.hover = true; });
    el.addEventListener('pointerleave', () => { card.hover = false; });
    return el;
  }
  function markTweaked(card) { card.el.querySelector('.tweaked').hidden = !isTweaked(card.tw); }
  function sizeCanvas(canvas, box, w, h) {
    const dpr = window.devicePixelRatio || 1;
    const avail = Math.min(box.clientWidth, box.clientHeight * w / h) * dpr;
    const scale = Math.max(1, Math.floor(avail / w + .03)) / dpr;   // integer device pixels per pixel
    canvas.style.width = w * scale + 'px';
    canvas.style.height = h * scale + 'px';
  }
  function fitCard(card) {
    const [w, h] = SIZE[state.mode];
    if (card.canvas.width !== w) { card.canvas.width = w; card.canvas.height = h; card.drawnKey = ''; }
    sizeCanvas(card.canvas, card.el.querySelector('.stage'), w, h);
  }
  const clock = () => performance.now() / 1000;
  function yawFor(card, now) { return .5 + Math.sin(now * .35 + card.idx * 1.7) * .6; }
  function renderCard(card, now, still) {
    const v = sharedView(state.mode), tm = timingOf(card);
    v.mode = state.mode; v.night = state.night;
    applyTweaks(v, card);
    v.yaw = state.mode === '3d' ? (still ? .5 : yawFor(card, now)) : null;
    const tau = still ? tm.length * .45 : PXFX.frameTime((now + card.idx * .37) % tm.length, state.mode);
    v.renderAt(card.def, tau, tm, { noShake: still });
    if (card.canvas.width !== v.W) { card.canvas.width = v.W; card.canvas.height = v.H; }
    card.ctx.putImageData(v.image, 0, 0);
    card.last = now;
  }

  /* ---------- filters ---------- */
  function chip(label, count, pressed, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${label}<i>${count}</i>`;
    b.setAttribute('aria-pressed', String(pressed));
    b.addEventListener('click', onClick);
    return b;
  }
  function buildFilters() {
    const cats = $('#cats'), schools = $('#schools');
    cats.replaceChildren(); schools.replaceChildren();
    const catCount = {}, schCount = {};
    for (const c of cards) {
      catCount[c.meta.category] = (catCount[c.meta.category] || 0) + 1;
      for (const s of c.meta.schools || []) schCount[s] = (schCount[s] || 0) + 1;
    }
    cats.append(chip('Todos los tipos', cards.length, state.cat === 'all', () => { state.cat = 'all'; buildFilters(); applyFilters(); }));
    for (const k of Object.keys(CATS)) if (catCount[k]) cats.append(chip(CATS[k], catCount[k], state.cat === k, () => { state.cat = k; buildFilters(); applyFilters(); }));
    schools.append(chip('Todos los elementos', cards.length, state.school === 'all', () => { state.school = 'all'; buildFilters(); applyFilters(); }));
    for (const k of Object.keys(SCHOOLS)) if (schCount[k]) schools.append(chip(SCHOOLS[k], schCount[k], state.school === k, () => { state.school = k; buildFilters(); applyFilters(); }));
  }
  function applyFilters() {
    const q = state.q.trim().toLowerCase();
    let shown = 0;
    for (const c of cards) {
      const m = c.meta;
      const hay = [m.id, m.zh, m.en, m.descZh, m.descEn, esOf(m.id).desc || '', m.category, CATS[m.category], ...(m.schools || []).map(s => SCHOOLS[s] + ' ' + s), m.category].join(' ').toLowerCase();
      const ok = (state.cat === 'all' || m.category === state.cat) && (state.school === 'all' || (m.schools || []).includes(state.school)) && (!q || q.split(/\s+/).every(w => hay.includes(w)));
      c.el.hidden = !ok;
      if (ok) shown++;
    }
    $('#count').textContent = `Mostrando ${shown} / ${cards.length}`;
    let empty = $('#grid .empty');
    if (!shown && !empty) { empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'Ningún efecto coincide con el filtro.'; $('#grid').append(empty); }
    if (shown && empty) empty.remove();
  }

  /* ---------- global controls ---------- */
  function setSeg(root, attr, value) {
    for (const b of root.querySelectorAll('button')) b.setAttribute('aria-checked', String(b.dataset[attr] === value));
  }
  function setMode(mode) {
    state.mode = mode; store('mode', mode);
    setSeg($('#modes'), 'mode', mode);
    for (const c of cards) { if (c.el) fitCard(c); c.last = -1e9; }
    if (detail.card) { detail.mode = mode; syncDetail(true); }
  }
  function setNight(on) {
    state.night = on; store('night', on ? '1' : '0');
    document.body.classList.toggle('night', on);
    $('#night').setAttribute('aria-pressed', String(on));
    $('#night').textContent = on ? 'Día' : 'Noche';
    for (const c of cards) c.last = -1e9;
  }
  function fillTargets(sel, value) {
    sel.replaceChildren(...Object.entries(P.TARGETS).map(([k, label]) => { const o = document.createElement('option'); o.value = k; o.textContent = label; return o; }));
    sel.value = value;
  }

  /* ---------- detail dialog ---------- */
  const detail = { card: null, view: null, mode: state.mode, playing: !REDUCED, t: 0, speed: 1, yaw: .5, orbit: !REDUCED, drag: null, target: state.target, lang: state.lang, compare: false };
  const dlg = $('#detail');
  function openDetail(card) {
    if (!card.def) { toast('Este efecto todavía está en desarrollo'); return; }
    if (detail.card && detail.card !== card) { detail.card.timing = null; }
    detail.card = card; detail.t = 0; detail.mode = state.mode; detail.target = state.target; detail.lang = state.lang; detail.compare = false;
    const m = card.meta;
    $('#d-num').textContent = String(m.n).padStart(2, '0');
    $('#d-zh').textContent = m.zh;
    $('#d-en').textContent = m.en;
    const descEs = esOf(m.id).desc;
    $('#d-desc').replaceChildren(...(descEs ? [descEs] : [m.descEn]), Object.assign(document.createElement('span'), { className: 'en', textContent: m.descEn }));
    $('#d-credit').innerHTML = m.credit || `Diseño original: <a href="https://00gamedevs.com/zh-TW/effects/${m.id}/" target="_blank" rel="noopener">00GameDevs · ${m.en}</a> (MIT). Versión pixel art renderizada por PXFX con las reglas de pixel-plays (MIT).`;
    history.replaceState(null, '', '#' + m.id);
    if (!dlg.open) dlg.showModal();
    buildTune();
    syncDetail(true);
  }
  function closeDetail() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', () => { if (detail.card) detail.card.timing = null; detail.compare = false; detail.card = null; history.replaceState(null, '', location.pathname + location.search); for (const c of cards) c.last = -1e9; });
  dlg.addEventListener('click', e => { if (e.target === dlg) closeDetail(); });

  function buildPalette() {
    const card = detail.card, pal = $('#d-palette'), hue = hueOf(card);
    pal.replaceChildren();
    for (const [name, ramp] of Object.entries(card.def.palette || {})) {
      const row = document.createElement('div');
      row.className = 'row';
      row.append(Object.assign(document.createElement('span'), { textContent: name, title: name }));
      for (const hex of PXFX.shiftRamp(ramp, hue)) {
        const b = document.createElement('button');
        b.type = 'button'; b.style.background = hex; b.title = hex + ' (click para copiar)'; b.setAttribute('aria-label', 'Copiar código de color ' + hex);
        b.addEventListener('click', async () => toast((await copyText(hex)) ? 'Copiado ' + hex : 'No se pudo copiar'));
        row.append(b);
      }
      pal.append(row);
    }
  }

  // tuning panel: effect-specific params first, then the shared knobs
  function slider(label, value, min, max, step, fmt, onInput, isDefault) {
    const row = document.createElement('label');
    row.className = 'knob' + (isDefault ? '' : ' changed');
    const name = Object.assign(document.createElement('span'), { textContent: label });
    const input = Object.assign(document.createElement('input'), { type: 'range', min, max, step, value });
    const out = Object.assign(document.createElement('output'), { textContent: fmt(+value) });
    input.addEventListener('input', () => { out.textContent = fmt(+input.value); row.classList.add('changed'); onInput(+input.value); });
    row.append(name, input, out);
    return row;
  }
  const num = d => v => (Math.abs(v) >= 10 || Number.isInteger(v) && d === 0 ? String(Math.round(v)) : v.toFixed(d));
  function buildTune() {
    const card = detail.card, box = $('#d-tune'), tw = card.tw;
    box.replaceChildren();
    const group = (title, note) => {
      const g = document.createElement('fieldset');
      g.append(Object.assign(document.createElement('legend'), { textContent: title }));
      if (note) g.append(Object.assign(document.createElement('p'), { className: 'hint', textContent: note }));
      box.append(g);
      return g;
    };
    const changed = (retime) => {
      if (retime) { card.timing = null; detail.t = Math.min(detail.t, timingOf(card).length - 1e-3); }
      saveTweaks(card); markTweaked(card); card.last = -1e9;
      syncDetail(false);
    };
    const params = Object.entries(card.def.params || {});
    if (params.length) {
      const g = group('Parámetros del efecto');
      for (const [key, d] of params) {
        const val = tw.params[key] != null ? tw.params[key] : d.value;
        const step = d.step || (d.max - d.min) / 100, dec = step >= 1 ? 0 : step >= .1 ? 1 : 2;
        g.append(slider((esOf(card.meta.id).params || {})[key] || d.en || key, val, d.min, d.max, step, num(dec), v => { tw.params[key] = v; changed(false); }, tw.params[key] == null));
      }
    }
    const g1 = group('General');
    const color = document.createElement('label');
    color.className = 'knob' + (tw.color ? ' changed' : '');
    const ci = Object.assign(document.createElement('input'), { type: 'color', value: tw.color || card.meta.color || '#ffffff' });
    ci.addEventListener('input', () => { tw.color = ci.value.toLowerCase() === (card.meta.color || '').toLowerCase() ? null : ci.value; color.classList.toggle('changed', !!tw.color); buildPalette(); changed(false); });
    color.append(Object.assign(document.createElement('span'), { textContent: 'Color principal' }), ci, Object.assign(document.createElement('output'), { textContent: 'paleta completa', title: 'toda la paleta sigue este color' }));
    g1.append(color);
    const groups = { General: g1 };
    for (const k of TUNE) {
      const gname = P.GROUP_ES[k.group] || k.group;
      const g = groups[gname] || (groups[gname] = group(gname, k.groupEs || k.groupNote));
      if (k.key === 'outline') {
        const row = document.createElement('label');
        row.className = 'knob' + (tw.tune.outline == null ? '' : ' changed');
        const sel = document.createElement('select');
        for (const [v, t] of [['', 'Automático (activo en 2D)'], ['1', 'Activado'], ['0', 'Desactivado']]) sel.append(Object.assign(document.createElement('option'), { value: v, textContent: t }));
        sel.value = tw.tune.outline == null ? '' : tw.tune.outline ? '1' : '0';
        sel.addEventListener('change', () => { if (sel.value === '') delete tw.tune.outline; else tw.tune.outline = sel.value === '1'; row.classList.toggle('changed', sel.value !== ''); changed(false); });
        row.append(Object.assign(document.createElement('span'), { textContent: k.es }), sel, document.createElement('output'));
        g.append(row);
        continue;
      }
      const dflt = k.key === 'dither' ? MODES[detail.mode].dither : (card.def.tune && card.def.tune[k.key] != null ? card.def.tune[k.key] : k.def);
      const val = tw.tune[k.key] != null ? tw.tune[k.key] : dflt;
      g.append(slider(k.es, val, k.min, k.max, k.step, num(k.step >= 1 ? 0 : 2), v => { tw.tune[k.key] = v; changed(!!k.timing); }, tw.tune[k.key] == null));
    }
    const ab = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', textContent: detail.compare ? 'Impacto: desactivado (comparando)' : 'Impacto: activado' });
    ab.setAttribute('aria-pressed', String(!detail.compare));
    ab.title = 'Comparación A/B: vuelve temporalmente a ritmo parejo, sin hit-stop, sacudida ni destello (no se guarda)';
    ab.addEventListener('click', () => {
      detail.compare = !detail.compare; card.timing = null; detail.t = 0;
      ab.textContent = detail.compare ? 'Impacto: desactivado (comparando)' : 'Impacto: activado'; ab.setAttribute('aria-pressed', String(!detail.compare));
      syncDetail(false);
    });
    (groups[P.GROUP_ES.impact] || box).append(ab);
    const reset = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', textContent: 'Restablecer todo' });
    reset.addEventListener('click', () => { card.tw = { params: {}, tune: {}, color: null }; card.timing = null; saveTweaks(card); markTweaked(card); buildTune(); buildPalette(); syncDetail(true); toast('Valores restablecidos'); });
    box.append(reset);
  }
  function syncDetail(full) {
    const card = detail.card;
    if (!card) return;
    setSeg($('#d-modes'), 'mode', detail.mode);
    setSeg($('#d-langs'), 'lang', detail.lang);
    $('#d-target').value = detail.target;
    $('#d-langs').style.visibility = detail.target === 'image' ? 'hidden' : '';
    const res = card.tw.tune.res || 1;
    const w = Math.round(SIZE[detail.mode][0] * res), h = Math.round(SIZE[detail.mode][1] * res);
    if (!detail.view || detail.view.W !== w || detail.view.H !== h) detail.view = new View($('#d-canvas'), w, h);
    sizeCanvas($('#d-canvas'), $('#d-stage'), w, h);
    $('#d-stage').classList.toggle('orbit', detail.mode === '3d');
    $('#d-hint').textContent = detail.mode === '3d' ? 'Arrastrá la imagen para rotar la cámara' : detail.mode === '25d' ? 'Cámara isométrica fija de 30° (pixel-plays)' : 'Vista frontal oblicua · sin tramado · contorno de 1 px';
    $('#d-pp').textContent = detail.playing ? 'Pausar' : 'Reproducir';
    if (full) buildPalette();
    clearTimeout(syncDetail.timer);
    const fill = () => { if (detail.card === card) $('#d-prompt').value = promptFor(card, detail.mode, detail.target, detail.lang); };
    if (full) fill(); else syncDetail.timer = setTimeout(fill, 150);
    const tm = timingOf(card), fps = MODES[detail.mode].fps, n = Math.round(tm.length * fps);
    $('#x-info').textContent = `${n} cuadros · ${w}×${h} · ${fps} fps`;
    drawDetail();
  }
  function drawDetail() {
    const card = detail.card, v = detail.view;
    if (!card || !v) return;
    const tm = timingOf(card);
    v.mode = detail.mode; v.night = state.night;
    applyTweaks(v, card);
    v.yaw = detail.mode === '3d' ? detail.yaw : null;
    v.renderAt(card.def, PXFX.frameTime(detail.t, detail.mode), tm);
    $('#d-scrub').value = Math.round(detail.t / tm.length * 1000);
    $('#d-time').textContent = detail.t.toFixed(2) + 's';
  }
  function step(dir) {
    const vis = cards.filter(c => !c.el.hidden && c.def);
    const i = vis.indexOf(detail.card);
    if (i < 0 || !vis.length) return;
    openDetail(vis[(i + dir + vis.length) % vis.length]);
  }

  /* ---------- export ---------- */
  function exportSheet() {
    const card = detail.card;
    if (!card) return;
    const mode = detail.mode, res = card.tw.tune.res || 1;
    const w = Math.round(SIZE[mode][0] * res), h = Math.round(SIZE[mode][1] * res);
    const tm = timingOf(card), fps = MODES[mode].fps, n = Math.max(1, Math.round(tm.length * fps));
    const scale = +$('#x-scale').value, clear = $('#x-clear').checked, shake = $('#x-shake').checked;
    const cols = Math.min(n, 8), rows = Math.ceil(n / cols);
    const v = new View(null, w, h);
    v.mode = mode; v.night = state.night; v.transparent = clear; v.noProps = clear;
    applyTweaks(v, card);
    v.yaw = mode === '3d' ? detail.yaw : null;
    const out = document.createElement('canvas');
    out.width = cols * w * scale; out.height = rows * h * scale;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = false;
    const frame = document.createElement('canvas');
    frame.width = w; frame.height = h;
    const fctx = frame.getContext('2d'), img = new ImageData(new Uint8ClampedArray(v.pix.buffer), w, h);
    for (let k = 0; k < n; k++) {
      v.renderAt(card.def, k / fps, tm, { noShake: !shake });
      fctx.clearRect(0, 0, w, h);
      fctx.putImageData(img, 0, 0);
      octx.drawImage(frame, (k % cols) * w * scale, Math.floor(k / cols) * h * scale, w * scale, h * scale);
    }
    const filename = `${card.meta.id}_${mode}_${w}x${h}_${n}f_${fps}fps${clear ? '_clear' : ''}@${scale}x.png`;
    out.toBlob(async blob => {
      const done = `Hoja de sprites exportada: ${n} cuadros (${cols}×${rows})`;
      if (hostDownloads) {           // inside a claude.ai artifact: the frame cannot download by itself
        try { await hostDownloads.save({ filename, data: blob }); toast(done); }
        catch (e) { toast(e && e.code === 'declined' ? 'Descarga cancelada' : 'Este entorno no permite descargar archivos'); }
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast(done);
    }, 'image/png');
  }
  // claude.ai artifact host: use its downloads capability when the page runs there
  let hostDownloads = null;
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(d => { hostDownloads = d; }).catch(() => {});
  }

  /* ---------- the loop ---------- */
  const BUDGET_MS = 7;
  let prev = clock();
  function tick() {
    const now = clock(), dt = Math.min(.1, now - prev);
    prev = now;
    const start = performance.now();
    if (detail.card && dlg.open) {
      const len = timingOf(detail.card).length;
      if (detail.playing) detail.t = (detail.t + dt * detail.speed) % len;
      if (detail.mode === '3d' && detail.orbit && !detail.drag) detail.yaw += dt * .3;
      drawDetail();
    } else if (!document.hidden) {
      const list = cards.filter(c => c.visible && c.def && !c.el.hidden);
      list.sort((a, b) => (b.hover - a.hover) || (a.last - b.last));
      for (const c of list) {
        if (performance.now() - start > BUDGET_MS) break;
        if (REDUCED && !c.hover) {
          const key = state.mode + state.night + JSON.stringify(c.tw);
          if (c.drawnKey !== key) { renderCard(c, now, true); c.drawnKey = key; }
          continue;
        }
        const fps = c.hover ? MODES[state.mode].fps : Math.min(MODES[state.mode].fps, 15);
        if (now - c.last < 1 / fps - .004) continue;
        renderCard(c, now, false);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------- boot ---------- */
  function loadEffects() {
    return Promise.all(META.map(m => new Promise(resolve => {
      const s = document.createElement('script');
      s.src = `fx/${m.id}.js`;
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.body.append(s);
    })));
  }
  function boot() {
    setNight(state.night);
    $('#total').textContent = cards.length;
    const grid = $('#grid');
    for (const c of cards) grid.append(buildCard(c));
    buildFilters(); applyFilters();
    fillTargets($('#target'), state.target);
    fillTargets($('#d-target'), state.target);
    setSeg($('#modes'), 'mode', state.mode);
    setSeg($('#langs'), 'lang', state.lang);
    for (const c of cards) fitCard(c);

    $('#modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.mode); });
    $('#langs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; state.lang = b.dataset.lang; store('lang', state.lang); setSeg($('#langs'), 'lang', state.lang); });
    $('#target').addEventListener('change', e => { state.target = e.target.value; store('target', state.target); });
    $('#night').addEventListener('click', () => setNight(!state.night));
    $('#q').addEventListener('input', e => { state.q = e.target.value; applyFilters(); });

    $('#d-modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { detail.mode = b.dataset.mode; buildTune(); syncDetail(true); } });
    $('#d-langs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { detail.lang = b.dataset.lang; syncDetail(true); } });
    $('#d-target').addEventListener('change', e => { detail.target = e.target.value; syncDetail(true); });
    $('#d-copy').addEventListener('click', e => copyPrompt(detail.card, e.currentTarget, detail.mode, detail.target, detail.lang));
    $('#d-close').addEventListener('click', closeDetail);
    $('#d-prev').addEventListener('click', () => step(-1));
    $('#d-next').addEventListener('click', () => step(1));
    $('#d-pp').addEventListener('click', () => { detail.playing = !detail.playing; $('#d-pp').textContent = detail.playing ? 'Pausar' : 'Reproducir'; });
    $('#d-scrub').addEventListener('input', e => { if (detail.card) { detail.t = e.target.value / 1000 * timingOf(detail.card).length; drawDetail(); } });
    $('#d-speed').addEventListener('change', e => { detail.speed = +e.target.value; });
    $('#x-png').addEventListener('click', exportSheet);
    dlg.addEventListener('keydown', e => {
      if (e.target.closest('textarea, select, input')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === ' ') { e.preventDefault(); $('#d-pp').click(); }
    });
    const stage = $('#d-stage');
    stage.addEventListener('pointerdown', e => {
      if (detail.mode !== '3d') return;
      detail.drag = { x: e.clientX, yaw: detail.yaw };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => { if (detail.drag) detail.yaw = detail.drag.yaw - (e.clientX - detail.drag.x) * .01; });
    const endDrag = () => { detail.drag = null; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    const io = new IntersectionObserver(entries => {
      for (const en of entries) { const c = byId.get(en.target.dataset.id); if (c) c.visible = en.isIntersecting; }
    }, { rootMargin: '120px 0px' });
    for (const c of cards) io.observe(c.el);
    let rt = 0;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { for (const c of cards) fitCard(c); if (detail.card) syncDetail(false); }, 100);
    });

    loadEffects().then(() => {
      let ready = 0;
      for (const c of cards) {
        c.def = PXFX.get(c.meta.id) || null;
        const wip = c.el.querySelector('.wip');
        if (c.def) {
          ready++;
          wip.remove();
          c.el.querySelector('.copy').disabled = false;
          c.el.querySelector('.loop').textContent = ` · ${timingOf(c).length.toFixed(1)}s`;
          markTweaked(c);
        } else wip.textContent = 'En desarrollo';
      }
      if (ready < cards.length) $('#count').textContent += ` · ${cards.length - ready} en desarrollo`;
      const id = decodeURIComponent(location.hash.slice(1));
      if (byId.has(id)) openDetail(byId.get(id));
      addEventListener('hashchange', () => {
        const h = decodeURIComponent(location.hash.slice(1));
        if (byId.has(h)) { if (!detail.card || detail.card.meta.id !== h) openDetail(byId.get(h)); }
        else if (!h) closeDetail();
      });
      requestAnimationFrame(tick);
    });
  }
  boot();
})();
