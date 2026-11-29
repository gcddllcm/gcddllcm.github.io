// Canvas Extractor : Export as PNG. Everything here is plain logic (no DOM, no canvas), so Node can test it (tests/pngcore.test.mjs).
// js/png-export.js draws what this file lays out.
//
//   buildSource(result, rowLevel, groupLevel) -> [{id,title,rows:[{id,title,seconds}]}]   what can be shown
//   visibleModel(groups, settings)             -> [{title,total,rows:[{title,seconds,num}]}] what the person kept (ticked, in their order)
//   paginate(model, settings)                  -> [[group...]]                              one entry per image
//   layoutPage(...)                            -> positions in a 1080 px wide page          (needs a text measuring function)
import {toSeconds, fmtTime} from './lccore.js?v=3.8.0';

export const PAGE_WIDTH = 1080;
export const MAX_CANVAS_HEIGHT = 16000;      // px, after scaling: stay under what every desktop browser can draw
export const MAX_CANVAS_AREA = 100e6;        // px²

export const DEFAULTS = Object.freeze({
  title: 'ตารางระยะเวลาเรียน',
  totalLabel: 'ระยะเวลารวม',
  colNo: 'ลำดับ',
  colTitle: 'หัวข้อ',
  colTime: 'ระยะเวลา',
  colUnit: 'ชม. : นาที : วินาที',
  groupTotalLabel: 'รวม',
  showHeader: true,
  showCode: true,
  showTotal: true,
  showGroupTotals: true,
  showNumbers: true,
  restartNumbers: true,
  rowLevel: 'section',
  groupLevel: 'part',
  split: 'single',          // 'single' | 'split'
  rowsPerImage: 25,
  scale: 3,                 // 2 = 2160 px wide, 3 = 3240 px wide (extra sharp)
  preset: 'blue',
  headerColor: '#08224f',
  accentColor: '#2a7de1',
});

// ---------- colours ----------
export const PRESETS = Object.freeze([
  {id: 'blue', name: 'Ocean Blue', header: '#08224f', accent: '#2a7de1'},
  {id: 'red', name: 'Cherry Red', header: '#7a0c14', accent: '#e5484d'},
  {id: 'yellow', name: 'Sunshine Yellow', header: '#c98e00', accent: '#d99a00'},
  {id: 'green', name: 'Forest Green', header: '#0b3f24', accent: '#2faa62'},
  {id: 'burgundy', name: 'Burgundy', header: '#480715', accent: '#c2334a'},
  {id: 'pink', name: 'Rose Pink', header: '#931240', accent: '#f06595'},
  {id: 'purple', name: 'Royal Purple', header: '#351258', accent: '#9b5de5'},
]);

export function parseHex(hex) {
  let h = String(hex || '').trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.split('').map(c => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}
export const toHex = rgb => '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const isHex = s => parseHex(s) !== null;
export function mix(a, b, t) {   // t = 0 -> a, t = 1 -> b
  const x = parseHex(a), y = parseHex(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
}
export function luminance(hex) {
  const c = parseHex(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export function contrast(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
// Moves `fg` toward black (or toward white when `lighten`) until it reads on `bg` with at least `min` contrast.
export function ensureContrast(fg, bg, min, lighten = false) {
  let c = fg;
  for (let i = 0; i < 40 && contrast(c, bg) < min; i++) c = mix(c, lighten ? '#ffffff' : '#000000', 0.06);
  return c;
}

// Two colours in, a whole readable palette out. Text colours are always checked against what they sit on.
export function makeTheme(headerHex, accentHex) {
  const header = isHex(headerHex) ? toHex(parseHex(headerHex)) : '#14365d';
  const accent = isHex(accentHex) ? toHex(parseHex(accentHex)) : '#1fa37a';
  const white = '#ffffff';
  const headerText = contrast(white, header) >= contrast('#000000', header) ? white : '#000000';   // black or white: one of them always reaches 4.5:1
  const darkHeader = headerText === white;
  const headerAccent = darkHeader
    ? ensureContrast(mix(accent, white, 0.4), header, 4.5, true)
    : ensureContrast(accent, header, 4.5, false);
  const bandBg = mix(accent, white, 0.86);
  const rowText = ensureContrast(mix(header, '#000000', 0.5), white, 9);
  return {
    bg: mix(header, white, 0.91),
    headerBg: header,
    headerText,
    headerAccent,
    headerRule: darkHeader ? mix(header, white, 0.35) : mix(header, '#000000', 0.25),
    cardBg: white,
    cardRule: mix(header, white, 0.86),
    headText: rowText,
    bandBg,
    bandBar: accent,
    bandText: ensureContrast(accent, bandBg, 4.5),
    rowAlt: mix(header, white, 0.955),
    rowText,
    numText: ensureContrast(mix(rowText, white, 0.3), white, 4.5),
    mutedText: ensureContrast(mix(rowText, white, 0.45), white, 4.5),
  };
}

// ---------- which rows can be shown ----------
const ORDER = ['part', 'section', 'mission', 'subsection'];
export const levelsAbove = (levels, level) => levels.slice(0, Math.max(0, levels.indexOf(level)));

// Valid choices follow the course: Eggspace has missions, Traditional does not.
export function normalizeLevels(levels, rowLevel, groupLevel) {
  const lv = (levels && levels.length ? levels : ORDER).filter(l => ORDER.includes(l));
  const row = lv.includes(rowLevel) ? rowLevel : (lv.includes('section') ? 'section' : lv[0]);
  const above = levelsAbove(lv, row);
  const group = groupLevel === 'none' || above.includes(groupLevel) ? groupLevel : (above.includes('part') ? 'part' : 'none');
  return {row, group, rowChoices: lv, groupChoices: [...above, 'none']};
}

// Walks the extracted tree. Ids are tree positions ("0.2.1"), so they stay the same when the tool is opened again.
export function buildSource(result, rowLevel, groupLevel) {
  const levels = result.levels || ORDER;
  const {row, group} = normalizeLevels(levels, rowLevel, groupLevel);
  const groups = [], byId = new Map();
  const ensure = (id, title) => {
    if (!byId.has(id)) { const g = {id, title, rows: []}; byId.set(id, g); groups.push(g); }
    return byId.get(id);
  };
  const walk = (nodes, path, anc) => {
    nodes.forEach((n, i) => {
      const id = path ? path + '.' + i : String(i);
      const a = {...anc, [n.level]: {id, node: n}};
      if (n.level === row) {
        const g = group === 'none' ? ensure('all', null) : (a[group] ? ensure('g' + a[group].id, a[group].node.title) : ensure('all', null));
        g.rows.push({id, title: n.title || '', seconds: toSeconds(n.duration)});
        return;
      }
      walk(n.children || [], id, a);
    });
  };
  walk(result.tree || [], '', {});
  return groups.filter(g => g.rows.length);
}

// ---------- what the person kept ----------
export const rowSeconds = rows => rows.reduce((s, r) => s + (r.seconds || 0), 0);

// groups: [{id,title,checked?,rows:[{id,title,seconds,checked}]}] in the person's order.
export function visibleModel(groups, {restartNumbers = true} = {}) {
  const out = [];
  let n = 0;
  for (const g of groups) {
    const rows = g.rows.filter(r => r.checked !== false);
    if (!rows.length) continue;
    if (restartNumbers) n = 0;
    out.push({
      id: g.id, title: g.title, total: rowSeconds(rows),
      rows: rows.map(r => ({id: r.id, title: r.title, seconds: r.seconds, num: ++n})),
    });
  }
  return out;
}
export const modelTotal = model => model.reduce((s, g) => s + g.total, 0);
export const modelRowCount = model => model.reduce((s, g) => s + g.rows.length, 0);
export const pad2 = n => String(n).padStart(2, '0');

// ---------- images ----------
// 'single' = everything on one image. 'split' = at most `rowsPerImage` rows per image; a group moves to the next image
// when it fits there whole, and only a group longer than one image is cut (the next piece repeats its band, marked as continued).
export function paginate(model, {split = 'single', rowsPerImage = 25} = {}) {
  if (!model.length) return [[]];
  if (split !== 'split') return [model.map(g => ({...g, continued: false}))];
  const cap = Math.max(3, Math.floor(rowsPerImage) || 25);
  const pages = [[]];
  let used = 0;
  const startPage = () => { pages.push([]); used = 0; };
  for (const g of model) {
    if (used > 0 && used + g.rows.length > cap && g.rows.length <= cap) startPage();
    let rest = g.rows, continued = false;
    while (rest.length) {
      let room = cap - used;
      if (room <= 0) { startPage(); room = cap; }
      const take = rest.slice(0, room);
      pages[pages.length - 1].push({...g, rows: take, continued});
      used += take.length;
      rest = rest.slice(take.length);
      continued = true;
    }
  }
  return pages;
}

// Largest scale (<= wanted) the browser can draw for a page of this logical size.
export function fitScale(width, height, wanted) {
  return Math.min(wanted, MAX_CANVAS_HEIGHT / height, Math.sqrt(MAX_CANVAS_AREA / (width * height)));
}

// ---------- text ----------
// Thai has no spaces between words, so lines are broken at word boundaries (Intl.Segmenter) and, for a word that is
// too long, at character boundaries that never split a vowel or tone mark from its letter.
const COMBINING = /^[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0300-\u036F]/;
const LEADING = /[\u0E40-\u0E44]$/;
let seg = null;
const segmenter = g => {
  if (typeof Intl === 'undefined' || !Intl.Segmenter) return null;
  seg = seg || {};
  try { return seg[g] = seg[g] || new Intl.Segmenter('th', {granularity: g}); } catch { return null; }
};
export function graphemes(text) {
  const s = segmenter('grapheme');
  const parts = s ? [...s.segment(text)].map(x => x.segment) : [...text];
  const out = [];
  for (const ch of parts) {   // Thai leading vowels (เ แ โ ใ ไ) belong to the letter after them, and marks to the letter before
    if (out.length && (COMBINING.test(ch) || LEADING.test(out[out.length - 1]))) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
}
export function words(text) {
  const s = segmenter('word');
  if (s) return [...s.segment(text)].map(x => x.segment);
  return text.split(/(\s+)/).filter(Boolean);
}

// measure(text, font) -> width in px. Returns lines (never empty; a blank text gives one empty line).
export function wrapText(text, maxWidth, measure, font) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return [''];
  const lines = [];
  let line = '';
  const push = () => { lines.push(line.replace(/\s+$/, '')); line = ''; };
  for (const token of words(clean)) {
    if (!line && /^\s+$/.test(token)) continue;
    if (measure(line + token, font) <= maxWidth) { line += token; continue; }
    if (line) push();
    if (/^\s+$/.test(token)) continue;
    if (measure(token, font) <= maxWidth) { line = token; continue; }
    for (const g of graphemes(token)) {          // one word wider than the column: cut between characters
      if (line && measure(line + g, font) > maxWidth) push();
      line += g;
    }
  }
  if (line) push();
  return lines.length ? lines : [''];
}

// ---------- layout ----------
export const FONTS = Object.freeze({
  code: {size: 26, weight: 600},
  title: {size: 54, weight: 700},
  totalLabel: {size: 26, weight: 600},
  total: {size: 64, weight: 700},
  colHead: {size: 28, weight: 700},
  colUnit: {size: 20, weight: 600},
  band: {size: 38, weight: 700},
  bandLabel: {size: 26, weight: 600},
  bandTime: {size: 40, weight: 700},
  row: {size: 30, weight: 400},
  num: {size: 30, weight: 400},
  time: {size: 32, weight: 600},
  foot: {size: 22, weight: 600},
});
export const fontCss = f => `${f.weight} ${f.size}px "PLNotoLatin","PLNotoThai","Noto Sans Thai","Segoe UI",system-ui,sans-serif`;

const M = {margin: 36, radius: 34, headerPad: 30, rowMin: 66, rowPadY: 13, lineH: 42, bandMin: 78, headH: 92, cardPadBottom: 10};

// page: [{title,total,rows,continued}]  info: {code,total,pageNo,pageCount}  measure: (text, fontSpec) -> px
export function layoutPage(page, info, settings, measure) {
  const s = {...DEFAULTS, ...settings};
  const W = PAGE_WIDTH, x0 = M.margin, cardW = W - 2 * M.margin;
  let y = M.margin;

  // header card
  let header = null;
  if (s.showHeader) {
    const showTotal = s.showTotal;
    const leftW = showTotal ? Math.round(cardW * 0.6) : cardW - 2 * M.headerPad;
    const innerLeft = leftW - M.headerPad - (showTotal ? M.headerPad : 0);
    const titleLines = wrapText(s.title, innerLeft - 8, measure, FONTS.title).slice(0, 2);
    const codeText = s.showCode && info.code ? info.code : '';
    const h = M.headerPad + (codeText ? 40 : 0) + titleLines.length * 68 + M.headerPad - 6;
    header = {
      x: x0, y, w: cardW, h: Math.max(150, h), radius: M.radius, pad: M.headerPad,
      codeText, titleLines, dividerX: showTotal ? x0 + leftW : 0,
      totalLabel: showTotal ? s.totalLabel : '', totalText: showTotal ? fmtTime(info.total) : '',
    };
    y += header.h + 26;
  }

  // table card geometry
  const numW = s.showNumbers ? 136 : 0, timeW = 292;
  const table = {x: x0, y, w: cardW, radius: M.radius, numW, timeW};
  const titleX = x0 + numW + (s.showNumbers ? 26 : 34);
  const titleMaxW = cardW - numW - timeW - (s.showNumbers ? 26 : 34) - 22;
  const bandMaxW = cardW - 34 - 330;
  let ty = y;
  table.head = {y: ty, h: M.headH};
  ty += M.headH;
  const items = [];
  for (const g of page) {
    if (g.title != null) {
      const titleText = g.continued ? `${g.title} (ต่อ)` : g.title;
      const lines = wrapText(titleText, bandMaxW, measure, FONTS.band);
      const h = Math.max(M.bandMin, lines.length * 48 + 28);
      items.push({kind: 'band', y: ty, h, lines, totalText: s.showGroupTotals ? fmtTime(g.total) : ''});
      ty += h;
    }
    g.rows.forEach((r, i) => {
      const lines = wrapText(r.title, titleMaxW, measure, FONTS.row);
      const h = Math.max(M.rowMin, lines.length * M.lineH + 2 * M.rowPadY);
      items.push({kind: 'row', y: ty, h, lines, alt: i % 2 === 1, numText: s.showNumbers ? pad2(r.num) : '', timeText: r.seconds == null ? '–' : fmtTime(r.seconds), missing: r.seconds == null});
      ty += h;
    });
  }
  ty += M.cardPadBottom;
  table.h = ty - y;
  y = ty;

  let footer = null;
  if (info.pageCount > 1) { footer = {y: y + 14, text: `${info.pageNo} / ${info.pageCount}`}; y += 14 + 36; }
  const height = Math.ceil(y + M.margin);
  return {width: W, height, header, table, items, footer, titleX, M, bandMaxW, titleMaxW, labels: {no: s.colNo, title: s.colTitle, time: s.colTime, unit: s.colUnit, groupTotal: s.groupTotalLabel}};
}

// File names are ASCII so every system and chat app accepts them.
export function fileBase(code) {
  const part = String(code || '').trim().replace(/[^\w.-]+/g, '_').replace(/^[._]+|[._]+$/g, '');
  return (part || 'course') + '-schedule';
}
export const pageFileName = (code, pageNo, pageCount) =>
  `${fileBase(code)}${pageCount > 1 ? `-${pad2(pageNo)}of${pad2(pageCount)}` : ''}.png`;

// ---------- sorting by dragging ----------
// items: [{top, height}] of the list's items in one coordinate system; item `from` has been dragged `dy` px.
// Returns the index it would take (`to`), how far every other item must slide to make room (`shifts`),
// and how far the dragged item still has to travel from where it was to settle in its new slot (`settle`).
export function dragPlan(items, from, dy) {
  const d = items[from], n = items.length;
  const centre = d.top + d.height / 2 + dy;
  const lean = dy > 0 ? 0.5 : dy < 0 ? -0.5 : 0;   // sitting exactly on another item's centre counts as passing it in the direction of travel, so the first and last slots can be reached
  let to = 0;
  for (let j = 0; j < n; j++) if (j !== from && items[j].top + items[j].height / 2 < centre + lean) to++;
  const gap = n < 2 ? 0 : from < n - 1 ? items[from + 1].top - (d.top + d.height) : d.top - (items[from - 1].top + items[from - 1].height);
  const size = d.height + gap;
  const shifts = items.map((_, j) => j === from ? 0 : (to > from && j > from && j <= to) ? -size : (to < from && j >= to && j < from) ? size : 0);
  const finalTop = to > from ? items[to].top + items[to].height - d.height : to < from ? items[to].top : d.top;
  return {to, shifts, settle: finalTop - d.top};
}

// ---------- preview view (zoom and pan, the same feel as File Creator) ----------
// Zoom is relative to Fit: 1 = the whole image visible, buttons step by 0.25, a wheel notch by 0.2, up to 4x
// (more for a very tall image, so its text can still be read at full size). Pan only exists while zoomed.
export const VIEW_PAD = 18;
export function viewScale(vw, vh, w, h, pad = VIEW_PAD) {
  return Math.max(0.01, Math.min((vw - 2 * pad) / w, (vh - 2 * pad) / h, 1.25));
}
export const maxZoom = fit => Math.min(3 / fit, Math.max(4, 1.5 / fit));
export const zoomStep = (base, fit) => base * Math.max(1, maxZoom(fit) / 4);
export const clampZoomRel = (z, fit) => Math.min(maxZoom(fit), Math.max(1, z));
// The picture may not leave the box: on an axis where it is smaller than the box it stays centred.
export function clampPanRel(vw, vh, w, h, s, px, py, pad = VIEW_PAD) {
  const mx = Math.max(0, (w * s + 2 * pad - vw) / 2), my = Math.max(0, (h * s + 2 * pad - vh) / 2);
  return {px: Math.min(mx, Math.max(-mx, px)), py: Math.min(my, Math.max(-my, py))};
}
// Top-left corner of the scaled image inside the box.
export const viewOrigin = (vw, vh, w, h, s, px, py) => ({x: (vw - w * s) / 2 + px, y: (vh - h * s) / 2 + py});
