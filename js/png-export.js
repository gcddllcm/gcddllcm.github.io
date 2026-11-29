// Canvas Extractor : Export as PNG (dialog + drawing). The logic lives in pngcore.js so Node can test it.
// Rows are ticked and dragged in a list on the left, the picture updates live on the right.
import {t} from './i18n.js?v=3.8.0';
import {track, msg} from './util.js?v=3.8.0';
import {download} from './nbtool.js?v=3.8.0';
import {zipSync} from './vendor/fflate.js?v=3.8.0';
import {fontAssetUrl} from './assets.js?v=3.8.0';
import {fmtTime} from './lccore.js?v=3.8.0';
import {
  DEFAULTS, PRESETS, PAGE_WIDTH, FONTS, fontCss, makeTheme, isHex, normalizeLevels, buildSource, visibleModel,
  modelTotal, modelRowCount, paginate, layoutPage, fitScale, pageFileName, fileBase,
  dragPlan, viewScale, zoomStep, clampZoomRel, clampPanRel, viewOrigin,
} from './pngcore.js?v=3.8.0';

const STORE_KEY = 'pl.pngExport.v2';   // v2: new default colors, label and sharpness, so an older saved look is not carried over
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LEVEL_KEY = {part: 'learncraft.lv.part', section: 'learncraft.lv.section', mission: 'learncraft.lv.mission', subsection: 'learncraft.lv.subsection'};
const lvName = l => LEVEL_KEY[l] ? t(LEVEL_KEY[l]) : l;

// ---------- fonts (bundled, so the picture looks the same on every computer) ----------
let fontsReady = null;
function loadFonts() {
  if (fontsReady) return fontsReady;
  const faces = [];
  for (const w of [400, 600, 700]) {
    faces.push(new FontFace('PLNotoThai', `url(${fontAssetUrl(`noto-sans-thai-thai-${w}-normal.woff2`)})`, {weight: String(w), unicodeRange: 'U+0E01-0E5B,U+200C-200D,U+25CC'}));
    faces.push(new FontFace('PLNotoLatin', `url(${fontAssetUrl(`noto-sans-thai-latin-${w}-normal.woff2`)})`, {weight: String(w), unicodeRange: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'}));
  }
  fontsReady = Promise.all(faces.map(f => f.load().then(x => { document.fonts.add(x); return true; }, () => false)))
    .then(r => r.every(Boolean));
  return fontsReady;
}

// ---------- settings that are kept between visits (colours, switches, labels; never course data) ----------
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    const s = {...DEFAULTS};
    for (const k of Object.keys(DEFAULTS)) if (typeof saved[k] === typeof DEFAULTS[k]) s[k] = saved[k];
    if (!isHex(s.headerColor)) s.headerColor = DEFAULTS.headerColor;
    if (!isHex(s.accentColor)) s.accentColor = DEFAULTS.accentColor;
    s.rowsPerImage = Math.min(200, Math.max(3, Math.round(s.rowsPerImage) || 25));
    if (![2, 3].includes(s.scale)) s.scale = 2;
    return s;
  } catch { return {...DEFAULTS}; }
}
function saveSettings(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch {} }

// ---------- drawing ----------
function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
const makeMeasure = ctx => (text, font) => { ctx.font = fontCss(font); return ctx.measureText(text).width; };

export function drawLayout(canvas, L, theme, scale) {
  canvas.width = Math.ceil(L.width * scale);
  canvas.height = Math.ceil(L.height * scale);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.imageSmoothingQuality = 'high';
  if ('fontKerning' in ctx) ctx.fontKerning = 'normal';
  if ('textRendering' in ctx) ctx.textRendering = 'optimizeLegibility';
  const text = (str, x, y, font, color, align = 'left') => {
    ctx.font = fontCss(font); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
    ctx.fillText(str, x, y);
  };
  // Thai letters are tall: the baseline sits a little below the middle so the digits look centred.
  const mid = (top, h, font, lines = 1, lh = 0) => top + (h - (lines - 1) * lh) / 2 + font.size * 0.36;
  ctx.fillStyle = theme.bg; ctx.fillRect(0, 0, L.width, L.height);

  const H = L.header;
  if (H) {
    ctx.fillStyle = theme.headerBg; roundRect(ctx, H.x, H.y, H.w, H.h, H.radius); ctx.fill();
    let ty = H.y + H.pad;
    if (H.codeText) {
      ctx.fillStyle = theme.headerAccent; roundRect(ctx, H.x + H.pad, ty + 4, 7, 28, 3.5); ctx.fill();
      text(H.codeText, H.x + H.pad + 20, ty + 30, FONTS.code, theme.headerAccent);
      ty += 40;
    }
    H.titleLines.forEach((line, i) => text(line, H.x + H.pad, ty + 52 + i * 68, FONTS.title, theme.headerText));
    if (H.totalText) {
      ctx.fillStyle = theme.headerRule; ctx.fillRect(H.dividerX, H.y + 28, 2, H.h - 56);
      const right = H.x + H.w - H.pad;
      text(H.totalLabel, right, H.y + H.h / 2 - 14, FONTS.totalLabel, theme.headerText, 'right');
      text(H.totalText, right, H.y + H.h / 2 + 50, FONTS.total, theme.headerText, 'right');
    }
  }

  const T = L.table;
  ctx.save();
  roundRect(ctx, T.x, T.y, T.w, T.h, T.radius); ctx.clip();
  ctx.fillStyle = theme.cardBg; ctx.fillRect(T.x, T.y, T.w, T.h);
  const numEdge = T.x + T.numW, timeEdge = T.x + T.w - T.timeW, right = T.x + T.w - 34;
  // column heads
  const hh = T.head;
  if (T.numW) text(L.labels.no, T.x + T.numW / 2, mid(hh.y, hh.h, FONTS.colHead), FONTS.colHead, theme.headText, 'center');
  text(L.labels.title, L.titleX, mid(hh.y, hh.h, FONTS.colHead), FONTS.colHead, theme.headText);
  if (L.labels.unit) {
    text(L.labels.time, right, hh.y + hh.h / 2 - 2, FONTS.colHead, theme.headText, 'right');
    text(L.labels.unit, right, hh.y + hh.h / 2 + 24, FONTS.colUnit, theme.mutedText, 'right');
  } else text(L.labels.time, right, mid(hh.y, hh.h, FONTS.colHead), FONTS.colHead, theme.headText, 'right');
  ctx.fillStyle = theme.cardRule; ctx.fillRect(T.x, hh.y + hh.h - 2, T.w, 2);
  if (T.numW) ctx.fillRect(numEdge - 1, hh.y + 14, 2, hh.h - 28);
  ctx.fillRect(timeEdge - 1, hh.y + 14, 2, hh.h - 28);
  for (const it of L.items) {
    if (it.kind === 'band') {
      ctx.fillStyle = theme.bandBg; ctx.fillRect(T.x, it.y, T.w, it.h);
      ctx.fillStyle = theme.bandBar; ctx.fillRect(T.x, it.y, 10, it.h);
      it.lines.forEach((line, i) => text(line, T.x + 34, mid(it.y, it.h, FONTS.band, it.lines.length, 48) + i * 48, FONTS.band, theme.bandText));
      if (it.totalText) {
        text(it.totalText, right, mid(it.y, it.h, FONTS.bandTime), FONTS.bandTime, theme.bandText, 'right');
        ctx.font = fontCss(FONTS.bandTime);
        const w = ctx.measureText(it.totalText).width;
        text(L.labels.groupTotal, right - w - 14, mid(it.y, it.h, FONTS.bandLabel), FONTS.bandLabel, theme.bandText, 'right');
      }
      continue;
    }
    if (it.alt) { ctx.fillStyle = theme.rowAlt; ctx.fillRect(T.x, it.y, T.w, it.h); }
    ctx.fillStyle = theme.cardRule;
    if (T.numW) ctx.fillRect(numEdge - 1, it.y, 2, it.h);
    ctx.fillRect(timeEdge - 1, it.y, 2, it.h);
    if (T.numW) text(it.numText, T.x + T.numW / 2, mid(it.y, it.h, FONTS.num), FONTS.num, theme.numText, 'center');
    it.lines.forEach((line, i) => text(line, L.titleX, mid(it.y, it.h, FONTS.row, it.lines.length, L.M.lineH) + i * L.M.lineH, FONTS.row, theme.rowText));
    text(it.timeText, right, mid(it.y, it.h, FONTS.time), FONTS.time, it.missing ? theme.mutedText : theme.rowText, 'right');
  }
  ctx.restore();
  if (L.footer) text(L.footer.text, L.width / 2, L.footer.y + 24, FONTS.foot, theme.mutedText, 'center');
  return canvas;
}

const canvasToBlob = (canvas, type = 'image/png') => new Promise((res, rej) => canvas.toBlob(b => b ? res(b) : rej(new Error('The browser could not create the image.')), type));

// ---------- sorting by dragging (pointer events, so it works with a mouse, a pen and a touch screen) ----------
// The item follows the pointer, the others slide out of the way, and on release it settles into its slot.
// The arithmetic is dragPlan() in pngcore.js. Arrow keys on a focused grip move an item too.
function sortable(list, itemSel, handleSel, {onStart, onEnd}) {
  const items = () => [...list.children].filter(el => el.matches(itemSel));
  const scroller = () => list.closest('.pe-scroll') || list;
  let drag = null;
  const place = () => {
    const d = drag, last = d.slots[d.slots.length - 1], me = d.slots[d.from];
    const dy = Math.min(last.top + last.height - (me.top + me.height), Math.max(d.slots[0].top - me.top, d.pointerY - d.startY));
    d.plan = dragPlan(d.slots, d.from, dy);
    d.item.style.transform = `translateY(${dy}px) scale(1.015)`;
    d.els.forEach((el, j) => { if (j !== d.from) el.style.transform = d.plan.shifts[j] ? `translateY(${d.plan.shifts[j]}px)` : ''; });
  };
  const onMove = e => {
    if (!drag) return;
    drag.clientY = e.clientY;
    drag.pointerY = e.clientY + scroller().scrollTop;
    place();
  };
  const tick = () => {
    if (!drag) return;
    const sc = scroller(), r = sc.getBoundingClientRect(), edge = 44;
    let v = 0;
    if (drag.clientY < r.top + edge) v = -Math.ceil((r.top + edge - drag.clientY) / 3);
    else if (drag.clientY > r.bottom - edge) v = Math.ceil((drag.clientY - (r.bottom - edge)) / 3);
    v = Math.max(-18, Math.min(18, v));
    if (v) { const before = sc.scrollTop; sc.scrollTop += v; if (sc.scrollTop !== before) { drag.pointerY = drag.clientY + sc.scrollTop; place(); } }
    drag.raf = requestAnimationFrame(tick);
  };
  const onKey = e => { if (e.key === 'Escape' && drag) { e.stopPropagation(); finish(true); } };
  const onUp = () => finish(false);
  const onCancel = () => finish(true);
  function finish(cancel) {
    const d = drag;
    if (!d) return;
    drag = null;
    cancelAnimationFrame(d.raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
    window.removeEventListener('keydown', onKey, true);
    const plan = cancel || !d.plan ? {to: d.from, shifts: d.slots.map(() => 0), settle: 0} : d.plan;
    list.classList.add('pe-settling');
    d.item.style.transform = `translateY(${plan.settle}px)`;
    d.els.forEach((el, j) => { if (j !== d.from) el.style.transform = plan.shifts[j] ? `translateY(${plan.shifts[j]}px)` : ''; });
    let done = false;
    const commit = () => {
      if (done) return;
      done = true;
      list.classList.remove('pe-settling', 'pe-sorting');
      d.els.forEach(el => { el.style.transform = ''; });
      d.item.classList.remove('pe-dragging');
      const others = d.els.filter((_, j) => j !== d.from);
      if (plan.to !== d.from) { const ref = others[plan.to]; if (ref) list.insertBefore(d.item, ref); else others[others.length - 1].after(d.item); }
      onEnd(plan.to !== d.from);
    };
    d.item.addEventListener('transitionend', commit, {once: true});
    setTimeout(commit, 240);
  }
  list.addEventListener('pointerdown', e => {
    const handle = e.target.closest(handleSel);
    if (drag || !handle || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const item = handle.closest(itemSel);
    if (!item || item.parentElement !== list) return;
    e.preventDefault();
    if (onStart) onStart();                       // a group drag folds the rows first, so the slots are measured as they will look
    const sc = scroller(), els = items();
    const slots = els.map(el => { const r = el.getBoundingClientRect(); return {top: r.top + sc.scrollTop, height: r.height}; });
    list.classList.add('pe-sorting');
    item.classList.add('pe-dragging');
    drag = {item, els, slots, from: els.indexOf(item), startY: e.clientY + sc.scrollTop, pointerY: e.clientY + sc.scrollTop, clientY: e.clientY, plan: null, raf: 0};
    place();
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    window.addEventListener('keydown', onKey, true);
    drag.raf = requestAnimationFrame(tick);
  });
  list.addEventListener('keydown', e => {
    const handle = e.target.closest(handleSel);
    if (!handle || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    const item = handle.closest(itemSel);
    if (!item || item.parentElement !== list) return;
    e.preventDefault();
    const target = e.key === 'ArrowUp' ? item.previousElementSibling : item.nextElementSibling;
    if (!target || !target.matches(itemSel)) return;
    e.key === 'ArrowUp' ? list.insertBefore(item, target) : target.after(item);
    handle.focus();
    onEnd(true);
  });
}

// ---------- the dialog / panel ----------
export function openPngExport(result, opener) {
  const root = opener?.closest('.lc') || document.querySelector('.lc');
  const resultCard = opener?.closest('.lc-result') || root?.querySelector('#lc-result');
  let panel = root?.querySelector('#lc-png-panel') || document.querySelector('#lc-png-panel');

  if (opener && opener.getAttribute('aria-pressed') === 'true') {
    if (panel?._pngCleanup) panel._pngCleanup();
    return;
  }

  if (panel?._pngCleanup) panel._pngCleanup();

  const meta = result.meta || {};
  const settings = loadSettings();
  const levels = result.levels || ['part', 'section', 'subsection'];
  const titleEdits = new Map(), unchecked = new Set();     // remembered by node id, so changing the level keeps your edits
  let groups = [], page = 0, lastPages = [], busy = false, renderToken = 0, previewTimer = 0;

  const norm = normalizeLevels(levels, settings.rowLevel, settings.groupLevel);
  settings.rowLevel = norm.row; settings.groupLevel = norm.group;

  const isDialog = !panel && !resultCard;
  if (isDialog) {
    panel = document.createElement('dialog');
    panel.className = 'pe-dialog';
    panel.setAttribute('aria-labelledby', 'pe-heading');
    document.body.append(panel);
  } else if (!panel && root) {
    panel = document.createElement('div');
    panel.className = 'pe-panel';
    panel.id = 'lc-png-panel';
    panel.dataset.q = 'png-view';
    root.append(panel);
  }

  if (opener) opener.setAttribute('aria-pressed', 'true');
  if (resultCard) resultCard.hidden = true;
  panel.hidden = false;

  const swatches = PRESETS.map(p => `<button type="button" class="pe-swatch" data-preset="${p.id}" title="${esc(p.name)}" aria-label="${esc(p.name)}" aria-pressed="false" style="--sw-a:${p.header};--sw-b:${p.accent}"></button>`).join('');
  const toggle = (key, label, wide = false) => `<label class="pe-check${wide ? ' pe-wide' : ''}"><input type="checkbox" data-set="${key}"><span>${esc(label)}</span></label>`;
  panel.innerHTML = `
    <div class="pe-head">
      <h2 id="pe-heading">${esc(t('pe.title'))}</h2>
      ${meta.code ? `<span class="pe-code">${esc(meta.code)}</span>` : ''}
      <button type="button" class="btn flow-button lc-export-png" data-q="panel-flow-toggle" aria-pressed="true" aria-label="${esc(t('learncraft.exportPng'))}">
        <span class="flow-arrow flow-arrow-left" aria-hidden="true">&#8594;</span>
        <span class="flow-label">${esc(t('learncraft.exportPng'))}</span>
        <span class="flow-circle" aria-hidden="true"></span>
        <span class="flow-arrow flow-arrow-right" aria-hidden="true">&#8594;</span>
      </button>
      <button type="button" class="pe-close" data-q="close" aria-label="${esc(t('pe.close'))}">×</button>
    </div>
    <div class="pe-body">
      <div class="pe-side">
        <div class="pe-scroll">
          <details class="pe-sec" open><summary>${esc(t('pe.secRows'))}</summary>
            <div class="pe-field"><span class="pe-lab">${esc(t('pe.rowLevel'))}</span><div class="pe-seg" data-q="row-level" role="group" aria-label="${esc(t('pe.rowLevel'))}"></div></div>
            <div class="pe-field"><span class="pe-lab">${esc(t('pe.groupLevel'))}</span><div class="pe-seg" data-q="group-level" role="group" aria-label="${esc(t('pe.groupLevel'))}"></div></div>
            <div class="pe-listbar"><span class="pe-hint">${esc(t('pe.dragHint'))}</span><button type="button" class="pe-link" data-q="all">${esc(t('pe.all'))}</button><button type="button" class="pe-link" data-q="none">${esc(t('pe.none'))}</button></div>
            <div class="pe-groups" data-q="groups"></div>
          </details>
          <details class="pe-sec"><summary>${esc(t('pe.secShow'))}</summary>
            <div class="pe-checks">${toggle('showHeader', t('pe.showHeader'))}${toggle('showCode', t('pe.showCode'))}${toggle('showTotal', t('pe.showTotal'))}${toggle('showGroupTotals', t('pe.showGroupTotals'))}${toggle('showNumbers', t('pe.showNumbers'))}${toggle('restartNumbers', t('pe.restartNumbers'), true)}</div>
            <label class="pe-field"><span class="pe-lab">${esc(t('pe.imgTitle'))}</span><input class="pe-input" data-set="title" type="text"></label>
            <label class="pe-field"><span class="pe-lab">${esc(t('pe.totalLabel'))}</span><input class="pe-input" data-set="totalLabel" type="text"></label>
            <div class="pe-two">
              <label class="pe-field"><span class="pe-lab">${esc(t('pe.colNo'))}</span><input class="pe-input" data-set="colNo" type="text"></label>
              <label class="pe-field"><span class="pe-lab">${esc(t('pe.colTitle'))}</span><input class="pe-input" data-set="colTitle" type="text"></label>
              <label class="pe-field"><span class="pe-lab">${esc(t('pe.colTime'))}</span><input class="pe-input" data-set="colTime" type="text"></label>
              <label class="pe-field"><span class="pe-lab">${esc(t('pe.colUnit'))}</span><input class="pe-input" data-set="colUnit" type="text"></label>
            </div>
            <label class="pe-field"><span class="pe-lab">${esc(t('pe.groupTotalLabel'))}</span><input class="pe-input" data-set="groupTotalLabel" type="text"></label>
          </details>
          <details class="pe-sec"><summary>${esc(t('pe.secColors'))}</summary>
            <div class="pe-swatches" role="group" aria-label="${esc(t('pe.secColors'))}">${swatches}</div>
            <div class="pe-presetname" data-q="preset-name" aria-live="polite"></div>
            <div class="pe-two">
              <label class="pe-field"><span class="pe-lab">${esc(t('pe.headerColor'))}</span><input class="pe-color" data-color="headerColor" type="color"></label>
              <label class="pe-field"><span class="pe-lab">${esc(t('pe.accentColor'))}</span><input class="pe-color" data-color="accentColor" type="color"></label>
            </div>
          </details>
          <details class="pe-sec"><summary>${esc(t('pe.secOutput'))}</summary>
            <div class="pe-field"><span class="pe-lab">${esc(t('pe.images'))}</span><div class="pe-seg" data-q="split" role="group"><button type="button" data-split="single">${esc(t('pe.single'))}</button><button type="button" data-split="split">${esc(t('pe.splitMany'))}</button></div></div>
            <label class="pe-field" data-q="per-wrap"><span class="pe-lab">${esc(t('pe.rowsPerImage'))}</span><input class="pe-input pe-num" data-set="rowsPerImage" type="number" min="3" max="200" step="1"></label>
            <div class="pe-field"><span class="pe-lab">${esc(t('pe.sharpness'))}</span><div class="pe-seg" data-q="scale" role="group"><button type="button" data-scale="2">${esc(t('pe.sharp2'))}</button><button type="button" data-scale="3">${esc(t('pe.sharp3'))}</button></div></div>
            <button type="button" class="pe-link" data-q="reset">${esc(t('pe.reset'))}</button>
          </details>
        </div>
      </div>
      <div class="pe-main">
        <div class="pe-tabs" data-q="tabs" hidden role="tablist"></div>
        <div class="pe-view">
          <div class="pe-stage" data-q="stage" tabindex="0" role="group" aria-label="${esc(t('pe.viewLabel'))}" title="${esc(t('pe.viewTip'))}"><div class="pe-loading" data-q="loading"><span class="lc-spin" aria-hidden="true"></span>${esc(t('pe.loadingFonts'))}</div><canvas class="pe-canvas" data-q="canvas" role="img" aria-label="${esc(t('pe.previewLabel'))}"></canvas></div>
          <div class="pe-zoombar" data-q="zoom-controls" role="toolbar" aria-label="${esc(t('pe.zoomBar'))}"><button type="button" data-q="pe-zoom-out" aria-label="${esc(t('pe.zoomOut'))}">−</button><span class="pe-zoomval" data-q="pe-zoom-label" aria-live="polite">${esc(t('pe.fit'))}</span><button type="button" data-q="pe-zoom-in" aria-label="${esc(t('pe.zoomIn'))}">+</button><span class="pe-zsep" aria-hidden="true"></span><button type="button" data-q="pe-zoom-fit" aria-pressed="true">${esc(t('pe.fit'))}</button></div>
        </div>
        <div class="pe-notice warn" data-q="notice" role="status" hidden></div>
      </div>
    </div>
    <div class="pe-foot"><span class="pe-info" data-q="info" role="status"></span><span class="pe-grow"></span><button type="button" class="btn" data-q="copy">${esc(t('pe.copy'))}</button><button type="button" class="btn primary" data-q="download">${esc(t('pe.download'))}</button></div>`;
  const q = name => panel.querySelector(`[data-q="${name}"]`);

  // ----- settings <-> controls -----
  const syncControls = () => {
    panel.querySelectorAll('[data-set]').forEach(el => {
      const k = el.dataset.set;
      if (el.type === 'checkbox') el.checked = !!settings[k]; else if (document.activeElement !== el) el.value = settings[k];
    });
    panel.querySelectorAll('[data-color]').forEach(el => { el.value = settings[el.dataset.color]; });
    panel.querySelectorAll('[data-preset]').forEach(b => {
      const p = PRESETS.find(x => x.id === b.dataset.preset);
      b.setAttribute('aria-pressed', String(settings.preset === p.id && settings.headerColor === p.header && settings.accentColor === p.accent));
    });
    const cur = PRESETS.find(x => x.id === settings.preset && settings.headerColor === x.header && settings.accentColor === x.accent);
    q('preset-name').textContent = cur ? cur.name : t('pe.custom');
    panel.querySelectorAll('[data-split]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.split === settings.split)));
    panel.querySelectorAll('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.scale) === settings.scale)));
    q('per-wrap').hidden = settings.split !== 'split';
    panel.querySelector('[data-set="restartNumbers"]').closest('.pe-check').classList.toggle('pe-off', !settings.showNumbers);
    const segButtons = (box, choices, current, attr, labelOf) => {
      box.innerHTML = choices.map(c => `<button type="button" ${attr}="${c}" aria-pressed="${c === current}">${esc(labelOf(c))}</button>`).join('');
    };
    const nl = normalizeLevels(levels, settings.rowLevel, settings.groupLevel);
    segButtons(q('row-level'), nl.rowChoices, nl.row, 'data-row', lvName);
    segButtons(q('group-level'), nl.groupChoices, nl.group, 'data-group', c => c === 'none' ? t('pe.noGroups') : lvName(c));
  };

  // ----- the row list -----
  const rowEls = {};
  function rebuildGroups() {
    const nl = normalizeLevels(levels, settings.rowLevel, settings.groupLevel);
    settings.rowLevel = nl.row; settings.groupLevel = nl.group;
    groups = buildSource(result, nl.row, nl.group).map(g => ({
      ...g, original: g.title, title: titleEdits.has(g.id) ? titleEdits.get(g.id) : g.title,
      rows: g.rows.map(r => ({...r, original: r.title, title: titleEdits.has(r.id) ? titleEdits.get(r.id) : r.title, checked: !unchecked.has(r.id)})),
    }));
    renderList();
  }
  const grip = label => `<button type="button" class="pe-grip" data-grip aria-label="${esc(label)}" title="${esc(t('pe.drag'))}"><svg aria-hidden="true" viewBox="0 0 12 18" width="12" height="18"><g fill="currentColor"><circle cx="3" cy="3" r="1.6"/><circle cx="9" cy="3" r="1.6"/><circle cx="3" cy="9" r="1.6"/><circle cx="9" cy="9" r="1.6"/><circle cx="3" cy="15" r="1.6"/><circle cx="9" cy="15" r="1.6"/></g></svg></button>`;
  const pencil = `<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M10.5 2.5l3 3L5 14H2v-3l8.5-8.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  const rowHtml = r => `<div class="pe-row${r.checked ? '' : ' pe-unchecked'}" data-id="${esc(r.id)}">${grip(t('pe.dragRow', r.title))}<label class="pe-tick"><input type="checkbox" data-rowcheck ${r.checked ? 'checked' : ''} aria-label="${esc(t('pe.includeRow', r.title))}"></label><span class="pe-name" data-edit="row" title="${esc(t('pe.editHint'))}">${esc(r.title)}</span><button type="button" class="pe-edit" data-editbtn aria-label="${esc(t('pe.editName', r.title))}">${pencil}</button><span class="pe-time${r.seconds == null ? ' pe-none' : ''}">${r.seconds == null ? '–' : fmtTime(r.seconds)}</span></div>`;
  const groupHtml = g => `<section class="pe-group" data-id="${esc(g.id)}"><div class="pe-ghead">${g.title == null ? '' : grip(t('pe.dragGroup', g.title))}<label class="pe-tick"><input type="checkbox" data-groupcheck aria-label="${esc(t('pe.includeGroup', g.title ?? ''))}"></label>${g.title == null ? `<span class="pe-gname pe-muted">${esc(t('pe.allRows'))}</span>` : `<span class="pe-name pe-gname" data-edit="group" title="${esc(t('pe.editHint'))}">${esc(g.title)}</span><button type="button" class="pe-edit" data-editbtn aria-label="${esc(t('pe.editName', g.title))}">${pencil}</button>`}<span class="pe-gtime" data-gtime></span><button type="button" class="pe-fold" data-fold aria-expanded="true" aria-label="${esc(t('pe.fold'))}"><svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12" fill="none"><path d="M3 4.5l3 3 3-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="pe-rows">${g.rows.map(rowHtml).join('')}</div></section>`;
  function renderList() {
    const box = q('groups');
    box.innerHTML = groups.map(groupHtml).join('');
    box.querySelectorAll('.pe-rows').forEach(rows => sortable(rows, '.pe-row', '[data-grip]', {onEnd: changed => { if (changed) readOrder(); }}));
    sortable(box, '.pe-group', '.pe-ghead>[data-grip]', {onStart: () => box.classList.add('pe-moving-groups'), onEnd: changed => { box.classList.remove('pe-moving-groups'); if (changed) readOrder(); }});
    groups.forEach(refreshGroup);
    queuePreview();
  }
  function readOrder() {   // the page order is the source of truth after a drag
    const gById = new Map(groups.map(g => [g.id, g]));
    const rById = new Map(groups.flatMap(g => g.rows.map(r => [r.id, r])));
    groups = [...q('groups').querySelectorAll(':scope>.pe-group')].map(el => {
      const g = gById.get(el.dataset.id);
      return {...g, rows: [...el.querySelectorAll('.pe-row')].map(r => rById.get(r.dataset.id))};
    });
    queuePreview();
  }
  function refreshGroup(g) {
    const el = q('groups').querySelector(`.pe-group[data-id="${CSS.escape(g.id)}"]`);
    if (!el) return;
    const on = g.rows.filter(r => r.checked);
    const box = el.querySelector('[data-groupcheck]');
    box.checked = on.length === g.rows.length; box.indeterminate = on.length > 0 && on.length < g.rows.length;
    el.querySelector('[data-gtime]').textContent = t('pe.groupCount', on.length, g.rows.length, fmtTime(on.reduce((s, r) => s + (r.seconds || 0), 0)));
  }
  const findRow = id => { for (const g of groups) { const r = g.rows.find(x => x.id === id); if (r) return {g, r}; } return null; };

  // renaming: click the name or the pencil; Enter or clicking away keeps it, Esc cancels, an empty name brings the original back
  function startEdit(nameEl) {
    if (nameEl.querySelector('input')) return;
    const holder = nameEl.closest('.pe-row,.pe-group');
    const isRow = holder.classList.contains('pe-row');
    const target = isRow ? findRow(holder.dataset.id)?.r : groups.find(g => g.id === holder.dataset.id);
    if (!target) return;
    const input = document.createElement('input');
    input.type = 'text'; input.className = 'pe-rename'; input.value = target.title; input.setAttribute('aria-label', t('pe.editName', target.title));
    nameEl.textContent = ''; nameEl.append(input); input.focus(); input.select();
    let done = false;
    const finish = keep => {
      if (done) return; done = true;
      if (keep) {
        const v = input.value.trim() || target.original;
        target.title = v;
        v === target.original ? titleEdits.delete(target.id) : titleEdits.set(target.id, v);
        queuePreview();
      }
      nameEl.textContent = target.title;
      nameEl.classList.toggle('pe-edited', titleEdits.has(target.id));
    };
    input.onkeydown = e => { if (e.key === 'Enter') finish(true); else if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); finish(false); } };
    input.onblur = () => finish(true);
  }
  q('groups').addEventListener('click', e => {
    const fold = e.target.closest('[data-fold]');
    if (fold) { const open = fold.getAttribute('aria-expanded') !== 'true'; fold.setAttribute('aria-expanded', String(open)); fold.closest('.pe-group').classList.toggle('pe-folded', !open); return; }
    const btn = e.target.closest('[data-editbtn]');
    if (btn) { startEdit(btn.previousElementSibling); return; }
    const name = e.target.closest('[data-edit]');
    if (name && !e.target.closest('input')) startEdit(name);
  });
  q('groups').addEventListener('change', e => {
    const rowBox = e.target.closest('[data-rowcheck]');
    if (rowBox) {
      const el = rowBox.closest('.pe-row'), f = findRow(el.dataset.id);
      f.r.checked = rowBox.checked;
      rowBox.checked ? unchecked.delete(f.r.id) : unchecked.add(f.r.id);
      el.classList.toggle('pe-unchecked', !rowBox.checked);
      refreshGroup(f.g); queuePreview(); return;
    }
    const groupBox = e.target.closest('[data-groupcheck]');
    if (groupBox) {
      const g = groups.find(x => x.id === groupBox.closest('.pe-group').dataset.id);
      g.rows.forEach(r => { r.checked = groupBox.checked; groupBox.checked ? unchecked.delete(r.id) : unchecked.add(r.id); });
      groupBox.closest('.pe-group').querySelectorAll('.pe-row').forEach(el => { el.classList.toggle('pe-unchecked', !groupBox.checked); el.querySelector('[data-rowcheck]').checked = groupBox.checked; });
      refreshGroup(g); queuePreview();
    }
  });
  const setAll = on => { groups.forEach(g => g.rows.forEach(r => { r.checked = on; on ? unchecked.delete(r.id) : unchecked.add(r.id); })); renderList(); };
  q('all').onclick = () => setAll(true);
  q('none').onclick = () => setAll(false);

  // ----- other controls -----
  panel.addEventListener('input', e => {
    const el = e.target.closest('[data-set]');
    if (el && el.type !== 'checkbox') {
      if (el.type === 'number') { const n = Math.round(Number(el.value)); if (n >= 3 && n <= 200) settings[el.dataset.set] = n; }
      else settings[el.dataset.set] = el.value;
      persistAndPreview();
    }
    const color = e.target.closest('[data-color]');
    if (color) { settings[color.dataset.color] = color.value; settings.preset = 'custom'; syncControls(); persistAndPreview(); }
  });
  panel.addEventListener('change', e => {
    const el = e.target.closest('[data-set]');
    if (el && el.type === 'checkbox') { settings[el.dataset.set] = el.checked; syncControls(); persistAndPreview(); }
  });
  panel.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.preset) { const p = PRESETS.find(x => x.id === b.dataset.preset); Object.assign(settings, {preset: p.id, headerColor: p.header, accentColor: p.accent}); syncControls(); persistAndPreview(); }
    else if (b.dataset.split) { settings.split = b.dataset.split; page = 0; syncControls(); persistAndPreview(); }
    else if (b.dataset.scale) { settings.scale = Number(b.dataset.scale); syncControls(); persistAndPreview(); }
    else if (b.dataset.row) { settings.rowLevel = b.dataset.row; page = 0; syncControls(); rebuildGroups(); saveSettings(settings); }
    else if (b.dataset.group) { settings.groupLevel = b.dataset.group; page = 0; syncControls(); rebuildGroups(); saveSettings(settings); }
    else if (b.dataset.page) { page = Number(b.dataset.page) - 1; queuePreview(); }
  });
  q('reset').onclick = () => {
    const keep = {rowLevel: settings.rowLevel, groupLevel: settings.groupLevel};
    Object.assign(settings, DEFAULTS, keep);
    titleEdits.clear(); unchecked.clear(); page = 0;
    syncControls(); rebuildGroups(); saveSettings(settings);
  };
  const persistAndPreview = () => { saveSettings(settings); queuePreview(); };

  // ----- preview -----
  // ----- preview view, the same feel as File Creator: Fit shows the whole image, the wheel and the +/- buttons zoom,
  // drag moves the image while it is zoomed, double-click goes back to Fit. -----
  const stageCanvas = q('canvas');
  const stageEl = q('stage');
  const view = {zoom: 1, px: 0, py: 0};
  let shown = {w: PAGE_WIDTH, h: 0}, shownPage = -1;
  const vp = () => ({w: stageEl.clientWidth, h: stageEl.clientHeight});
  const fitNow = () => { const v = vp(); return viewScale(v.w, v.h, shown.w, shown.h); };
  function applyView() {
    const v = vp();
    if (!shown.h || v.w <= 0 || v.h <= 0) return;
    const fit = viewScale(v.w, v.h, shown.w, shown.h);
    view.zoom = clampZoomRel(view.zoom, fit);
    const s = fit * view.zoom;
    if (view.zoom <= 1) { view.px = 0; view.py = 0; }
    else { const c = clampPanRel(v.w, v.h, shown.w, shown.h, s, view.px, view.py); view.px = c.px; view.py = c.py; }
    const o = viewOrigin(v.w, v.h, shown.w, shown.h, s, view.px, view.py);
    stageCanvas.style.width = shown.w + 'px';
    stageCanvas.style.height = shown.h + 'px';
    stageCanvas.style.transform = `translate(${o.x}px,${o.y}px) scale(${s})`;
    stageEl.classList.toggle('pe-pannable', view.zoom > 1);
    q('pe-zoom-label').textContent = view.zoom === 1 ? t('pe.fit') : `${Math.round(view.zoom * 100)}%`;
    q('pe-zoom-fit').setAttribute('aria-pressed', String(view.zoom === 1));
  }
  const setZoom = z => { view.zoom = z; applyView(); };
  q('pe-zoom-in').onclick = () => setZoom(view.zoom + zoomStep(0.25, fitNow()));
  q('pe-zoom-out').onclick = () => setZoom(view.zoom - zoomStep(0.25, fitNow()));
  q('pe-zoom-fit').onclick = () => setZoom(1);

  // While the pointer is over the preview the wheel zooms the image and the page never scrolls;
  // to scroll the page, move the pointer off the preview. A mouse notch is one step; a trackpad's small movements are smaller steps.
  stageEl.closest('.pe-main').addEventListener('wheel', e => {
    e.preventDefault();
    if (!shown.h) return;
    const lines = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 100 : 1;
    const units = Math.min(1, Math.abs(e.deltaY * lines) / 100);
    if (units) setZoom(view.zoom + (e.deltaY < 0 ? 1 : -1) * units * zoomStep(0.2, fitNow()));
  }, {passive: false});

  let drag = null;
  const endDrag = e => { if (!drag || e.pointerId !== drag.id) return; drag = null; stageEl.classList.remove('pe-panning'); };
  stageEl.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.altKey || view.zoom <= 1 || !shown.h) return;
    e.preventDefault();
    drag = {id: e.pointerId, x: e.clientX, y: e.clientY, px: view.px, py: view.py};
    try { stageEl.setPointerCapture(e.pointerId); } catch {}
    stageEl.classList.add('pe-panning');
    stageEl.focus({preventScroll: true});
  });
  stageEl.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    view.px = drag.px + e.clientX - drag.x; view.py = drag.py + e.clientY - drag.y;
    applyView();
  });
  stageEl.addEventListener('pointerup', endDrag);
  stageEl.addEventListener('pointercancel', endDrag);
  stageEl.addEventListener('lostpointercapture', endDrag);
  stageEl.addEventListener('dblclick', () => { if (view.zoom > 1) setZoom(1); });
  stageEl.addEventListener('keydown', e => {
    if (e.target !== stageEl || !shown.h) return;
    const step = 70, move = (dx, dy) => { if (view.zoom > 1) { view.px += dx; view.py += dy; applyView(); } };
    switch (e.key) {
      case '+': case '=': q('pe-zoom-in').click(); break;
      case '-': case '_': q('pe-zoom-out').click(); break;
      case '0': setZoom(1); break;
      case 'ArrowUp': move(0, step); break;
      case 'ArrowDown': move(0, -step); break;
      case 'ArrowLeft': move(step, 0); break;
      case 'ArrowRight': move(-step, 0); break;
      default: return;
    }
    e.preventDefault();
  });
  const resizeWatch = typeof ResizeObserver === 'function' ? new ResizeObserver(() => applyView()) : null;
  if (resizeWatch) resizeWatch.observe(stageEl);

  const infoOf = (pages, i, total) => ({code: meta.code || '', total, pageNo: i + 1, pageCount: pages.length});
  function plan() {
    const model = visibleModel(groups, settings);
    const theme = makeTheme(settings.headerColor, settings.accentColor);
    const total = modelTotal(model);
    const probe = document.createElement('canvas').getContext('2d');
    const measure = makeMeasure(probe);
    let pages = paginate(model, settings);
    let forced = false;
    if (settings.split !== 'split') {   // one image would be too tall for the browser: cut it anyway and say so
      const one = layoutPage(pages[0], infoOf(pages, 0, total), settings, measure);
      if (fitScale(one.width, one.height, 1) < 1) { pages = paginate(model, {split: 'split', rowsPerImage: 60}); forced = true; }
    }
    const layouts = pages.map((p, i) => layoutPage(p, infoOf(pages, i, total), settings, measure));
    const scales = layouts.map(L => Math.max(0.25, fitScale(L.width, L.height, settings.scale)));
    return {model, theme, total, pages, layouts, scales, forced};
  }
  function queuePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => requestAnimationFrame(renderPreview), 40);
  }
  async function renderPreview() {
    const token = ++renderToken;
    const ok = await loadFonts();
    if (token !== renderToken) return;
    q('loading').hidden = true;
    const p = plan();
    lastPages = p.pages;
    page = Math.min(page, p.pages.length - 1);
    const empty = !modelRowCount(p.model);
    const L = p.layouts[page];
    const previewScale = Math.max(0.5, Math.min(fitScale(L.width, L.height, 2), Math.sqrt(40e6 / (L.width * L.height))));
    drawLayout(stageCanvas, L, p.theme, previewScale);
    shown = {w: L.width, h: L.height};
    if (shownPage !== page) { shownPage = page; view.zoom = 1; view.px = view.py = 0; }   // a different image starts at Fit
    applyView();
    const tabs = q('tabs');
    tabs.hidden = p.pages.length < 2;
    tabs.innerHTML = p.pages.length < 2 ? '' : p.pages.map((_, i) => `<button type="button" role="tab" data-page="${i + 1}" aria-selected="${i === page}">${esc(t('pe.imageN', i + 1))}</button>`).join('');
    const L0 = p.layouts[0], px = i => `${Math.ceil(p.layouts[i].width * p.scales[i])} × ${Math.ceil(p.layouts[i].height * p.scales[i])}`;
    const bits = [empty ? t('pe.nothing') : t('pe.summary', modelRowCount(p.model), fmtTime(p.total)), p.pages.length > 1 ? t('pe.imagesCount', p.pages.length) : px(0) + ' px'];
    q('info').textContent = bits.join(' · ');
    const notes = [];
    if (!ok) notes.push(t('pe.fontFallback'));
    if (p.forced) notes.push(t('pe.tooTall'));
    else if (p.scales.some(s => s < settings.scale - 0.01)) notes.push(t('pe.scaleReduced', L0.height));
    else if (settings.split === 'single' && L0.height > 6000) notes.push(t('pe.longImage'));
    const notice = q('notice');
    notice.hidden = !notes.length; notice.textContent = notes.join(' ');
    q('download').textContent = p.pages.length > 1 ? t('pe.downloadZip', p.pages.length) : t('pe.download');
    q('download').disabled = q('copy').disabled = empty || busy;
  }

  // ----- output -----
  async function renderBlob(p, i) {
    const c = document.createElement('canvas');
    drawLayout(c, p.layouts[i], p.theme, p.scales[i]);
    return canvasToBlob(c);
  }
  q('download').onclick = async () => {
    if (busy) return;
    busy = true; q('download').disabled = q('copy').disabled = true;
    try {
      await loadFonts();
      const p = plan();
      if (!modelRowCount(p.model)) return;
      if (p.pages.length === 1) download(pageFileName(meta.code, 1, 1), new Uint8Array(await (await renderBlob(p, 0)).arrayBuffer()));
      else {
        const files = {};
        for (let i = 0; i < p.pages.length; i++) files[pageFileName(meta.code, i + 1, p.pages.length)] = new Uint8Array(await (await renderBlob(p, i)).arrayBuffer());
        download(fileBase(meta.code) + '.zip', zipSync(files, {level: 0}));   // PNG is already compressed
      }
      track('learncraft/png', 'LearnCraft PNG export');
    } catch (e) { await msg(t('pe.failTitle'), String(e.message || e), 'error'); }
    finally { busy = false; q('download').disabled = q('copy').disabled = false; }
  };
  q('copy').onclick = async () => {
    if (busy) return;
    const button = q('copy');
    busy = true; button.disabled = true;
    try {
      await loadFonts();
      const p = plan();
      const blob = await renderBlob(p, Math.min(page, p.pages.length - 1));
      await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]);
      button.textContent = t('pe.copied');
    } catch { button.textContent = t('pe.copyFail'); }
    setTimeout(() => { button.textContent = t('pe.copy'); }, 1600);
    busy = false; button.disabled = false;
  };

  // ----- open / close -----
  const close = () => {
    clearTimeout(previewTimer);
    renderToken++;
    if (resizeWatch) resizeWatch.disconnect();
    panel.removeEventListener('keydown', onKeyDown);
    delete panel._pngCleanup;
    if (isDialog) {
      panel.close();
      panel.remove();
    } else {
      panel.hidden = true;
      panel.replaceChildren();
      if (resultCard) {
        resultCard.hidden = false;
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          resultCard.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:200,easing:'cubic-bezier(.2,.75,.25,1)'});
        }
        resultCard.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
      }
    }
    if (opener) {
      opener.setAttribute('aria-pressed', 'false');
      if (opener.isConnected) opener.focus();
    }
  };
  panel._pngCleanup = close;
  const onKeyDown = e => {
    if (e.key === 'Escape') {
      if (panel.querySelector('.pe-rename')) return;
      e.preventDefault();
      close();
    }
  };
  panel.addEventListener('keydown', onKeyDown);
  q('close').onclick = close;
  const panelFlowBtn = q('panel-flow-toggle');
  if (panelFlowBtn) panelFlowBtn.onclick = close;
  if (isDialog) {
    panel.addEventListener('cancel', e => { if (panel.querySelector('.pe-rename')) e.preventDefault(); });
    panel.addEventListener('click', e => { if (e.target === panel) close(); });
    panel.addEventListener('close', close);
  }
  syncControls();
  rebuildGroups();
  if (isDialog) panel.showModal();
  loadFonts().then(queuePreview);
  if (!isDialog && panel) {
    panel.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
  }
}
