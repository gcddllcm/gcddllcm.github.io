// Tests for Canvas Extractor : Export as PNG (js/pngcore.js, no browser needed). Run: node tests/pngcore.test.mjs
import {
  DEFAULTS, PRESETS, makeTheme, contrast, luminance, isHex, mix, parseHex, normalizeLevels, buildSource, visibleModel, modelTotal, modelRowCount,
  paginate, fitScale, wrapText, graphemes, layoutPage, pageFileName, fileBase, MAX_CANVAS_HEIGHT, PAGE_WIDTH,
  dragPlan, viewScale, maxZoom, zoomStep, clampZoomRel, clampPanRel, viewOrigin, VIEW_PAD,
} from '../js/pngcore.js';
import {fmtTime} from '../js/lccore.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';

let failed = 0;
async function check(name, fn) { try { await fn(); console.log('PASS ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n  ' + e.message); } }

const node = (level, title, duration, children = []) => ({level, title, duration, children, assets: []});
const traditional = {
  levels: ['part', 'section', 'subsection'],
  tree: [
    node('part', 'Part 1', '03:00:00', [node('section', 'Sets', '01:00:00', [node('subsection', 'a', '01:00:00')]), node('section', 'Logic', '02:00:00', [node('subsection', 'b', '02:00:00')])]),
    node('part', 'Part 2', '00:30:00', [node('section', 'Exam 1', '00:30:00')]),
    node('part', 'Empty part', null, []),
  ],
};
const eggspace = {
  levels: ['part', 'section', 'mission', 'subsection'],
  tree: [node('part', 'P', '00:10:00', [node('section', 'S', '00:10:00', [node('mission', 'M1', '00:04:00', [node('subsection', 'x', '00:04:00')]), node('mission', 'M2', '00:06:00', [node('subsection', 'y', '00:06:00')])])])],
};
const ticked = groups => groups.map(g => ({...g, rows: g.rows.map(r => ({...r, checked: true}))}));
// A fake ruler: every character is size/2 wide, Thai combining marks take no space.
const ruler = (text, font) => [...text].reduce((w, ch) => w + (/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch) ? 0 : font.size / 2), 0);

await check('rows: sections grouped under their part, empty parts dropped, ids are tree positions', () => {
  const g = buildSource(traditional, 'section', 'part');
  assert.deepEqual(g.map(x => [x.id, x.title, x.rows.map(r => [r.id, r.title, r.seconds])]), [
    ['g0', 'Part 1', [['0.0', 'Sets', 3600], ['0.1', 'Logic', 7200]]],
    ['g1', 'Part 2', [['1.0', 'Exam 1', 1800]]],
  ]);
});
await check('rows: no grouping gives one untitled group; parts can be the rows; a level the course lacks falls back', () => {
  const none = buildSource(traditional, 'section', 'none');
  assert.equal(none.length, 1); assert.equal(none[0].title, null); assert.equal(none[0].rows.length, 3);
  assert.deepEqual(buildSource(traditional, 'part', 'part').map(g => g.rows.length), [3]);   // parts as rows have nothing above them, so no groups
  assert.deepEqual(normalizeLevels(traditional.levels, 'mission', 'part').row, 'section');
  assert.deepEqual(normalizeLevels(eggspace.levels, 'subsection', 'mission').groupChoices, ['part', 'section', 'mission', 'none']);
  assert.equal(normalizeLevels(traditional.levels, 'section', 'subsection').group, 'part');
});
await check('rows: Eggspace missions can be rows grouped by section', () => {
  const g = buildSource(eggspace, 'mission', 'section');
  assert.deepEqual(g.map(x => [x.title, x.rows.map(r => r.title)]), [['S', ['M1', 'M2']]]);
});
await check('model: only ticked rows, numbers restart per group or run on, totals follow the ticks', () => {
  const g = ticked(buildSource(traditional, 'section', 'part'));
  g[0].rows[0].checked = false;
  const restart = visibleModel(g, {restartNumbers: true});
  assert.deepEqual(restart.map(x => x.rows.map(r => r.num)), [[1], [1]]);
  assert.deepEqual(visibleModel(g, {restartNumbers: false}).map(x => x.rows.map(r => r.num)), [[1], [2]]);
  assert.equal(restart[0].total, 7200);
  assert.equal(modelTotal(restart), 7200 + 1800);
  g[1].rows[0].checked = false;
  assert.equal(visibleModel(g).length, 1);   // a group with nothing ticked disappears
});
await check('model: dragging changes order and the numbers follow; a row without a time adds nothing', () => {
  const g = ticked(buildSource(traditional, 'section', 'part'));
  g[0].rows.reverse(); g.reverse();
  g[1].rows[0].seconds = null;
  const m = visibleModel(g);
  assert.deepEqual(m.map(x => x.title), ['Part 2', 'Part 1']);
  assert.deepEqual(m[1].rows.map(r => [r.title, r.num]), [['Logic', 1], ['Sets', 2]]);
  assert.equal(m[1].total, 3600 * 1);
  assert.equal(modelRowCount(m), 3);
});
await check('reference picture: the two parts add up to 66:58:06', () => {
  const rows = [[1, 14, 4], [2, 2, 39]];   // not the real values; the real check is on seconds below
  const part1 = ['01:14:04', '01:02:50', '02:49:01', '03:49:23', '02:40:32', '02:59:58', '03:31:46', '03:33:52', '03:22:37', '04:25:58', '04:15:43', '03:56:16', '03:44:49', '04:49:37'];
  const part2 = ['04:43:04', '04:02:39', '04:31:02', '03:37:15', '03:47:40'];
  const secs = s => s.split(':').reduce((a, v) => a * 60 + Number(v), 0);
  const result = {levels: ['part', 'section', 'subsection'], tree: [node('part', 'Part 1', null, part1.map((d, i) => node('section', 'S' + i, d))), node('part', 'Part 2', null, part2.map((d, i) => node('section', 'T' + i, d)))]};
  const m = visibleModel(ticked(buildSource(result, 'section', 'part')));
  assert.equal(fmtTime(m[0].total), '46:16:26');
  assert.equal(fmtTime(m[1].total), '20:41:40');
  assert.equal(fmtTime(modelTotal(m)), '66:58:06');
  assert.equal(secs('00:00:01'), 1); assert.ok(rows);
});
await check('images: single keeps everything; split moves whole groups and cuts only a group that is longer than one image', () => {
  const mk = (title, n) => ({title, total: n, rows: Array.from({length: n}, (_, i) => ({title: 'r' + i, seconds: 1, num: i + 1}))});
  const model = [mk('A', 6), mk('B', 6), mk('C', 30)];
  assert.equal(paginate(model, {split: 'single'}).length, 1);
  const pages = paginate(model, {split: 'split', rowsPerImage: 10});
  assert.deepEqual(pages.map(p => p.map(g => [g.title, g.rows.length, g.continued])), [
    [['A', 6, false]], [['B', 6, false], ['C', 4, false]], [['C', 10, true]], [['C', 10, true]], [['C', 6, true]],
  ]);
  assert.deepEqual(paginate([mk('A', 4), mk('B', 4)], {split: 'split', rowsPerImage: 10}).length, 1);
  assert.deepEqual(paginate([], {split: 'split'}), [[]]);
  const rows = pages.flat().reduce((n, g) => n + g.rows.length, 0);
  assert.equal(rows, 42);
});
await check('colors: every preset and many custom colors keep readable text', () => {
  const pairs = PRESETS.map(p => [p.header, p.accent]).concat([['#ffffff', '#ffff00'], ['#000000', '#000000'], ['#ff0000', '#00ff00'], ['#f5f5dc', '#ffd700'], ['#123', '#fff'], ['#ffffff', '#ffffff']]);
  for (const [h, a] of pairs) {
    const th = makeTheme(h, a);
    assert.ok(contrast(th.headerText, th.headerBg) >= 4.5, `header text ${h}`);
    assert.ok(contrast(th.headerAccent, th.headerBg) >= 4.5, `header code ${h}/${a}`);
    assert.ok(contrast(th.bandText, th.bandBg) >= 4.5, `band text ${a}`);
    assert.ok(contrast(th.rowText, th.cardBg) >= 7, `row text ${h}`);
    assert.ok(contrast(th.rowText, th.rowAlt) >= 7, `row text on alternate row ${h}`);
    assert.ok(contrast(th.numText, th.rowAlt) >= 4, `number on alternate row ${h}`);
    for (const k of Object.keys(th)) assert.ok(isHex(th[k]), k);
  }
  assert.equal(makeTheme('nope', 'bad').headerBg, '#14365d');
  assert.deepEqual(parseHex('#abc'), [170, 187, 204]);
  assert.equal(mix('#000000', '#ffffff', 0.5), '#808080');
  assert.equal(PRESETS[0].id, DEFAULTS.preset); assert.equal(PRESETS[0].header, DEFAULTS.headerColor);
});
await check('text: wraps inside the width, never starts a line with a vowel or tone mark, long words are cut between letters', () => {
  const font = {size: 30, weight: 400}, max = 15 * 15;   // 15 letters
  const lines = wrapText('สถิติและความน่าจะเป็นเบื้องต้นสำหรับการสอบเข้ามหาวิทยาลัยชั้นนำของประเทศไทยรอบที่หนึ่ง', max, ruler, font);
  assert.ok(lines.length >= 3);
  for (const l of lines) { assert.ok(ruler(l, font) <= max, l); assert.ok(!/^[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(l), 'combining mark starts a line: ' + l); assert.ok(!/[\u0E40-\u0E44]$/.test(l), 'leading vowel ends a line: ' + l); }
  assert.equal(lines.join('').replace(/\s/g, ''), 'สถิติและความน่าจะเป็นเบื้องต้นสำหรับการสอบเข้ามหาวิทยาลัยชั้นนำของประเทศไทยรอบที่หนึ่ง');
  assert.deepEqual(wrapText('', 100, ruler, font), ['']);
  assert.deepEqual(wrapText('  a   b  ', 1000, ruler, font), ['a b']);
  assert.deepEqual(wrapText('Expo & log', 400, ruler, font), ['Expo & log']);
  assert.ok(wrapText('Supercalifragilisticexpialidocious', 100, ruler, font).every(l => ruler(l, font) <= 100));
  assert.deepEqual(graphemes('เก็บ'), ['เก็', 'บ']);
});
await check('size: the scale shrinks for a very tall image and never grows', () => {
  assert.equal(fitScale(1080, 2000, 2), 2);
  assert.ok(fitScale(1080, MAX_CANVAS_HEIGHT, 2) <= 1.0001);
  assert.ok(fitScale(1080, 40000, 3) < 0.5);
  assert.equal(fitScale(1080, 1000, 3), 3);
});
await check('layout: header, band and rows are stacked without overlap and everything fits the page', () => {
  const model = visibleModel(ticked(buildSource(traditional, 'section', 'part')));
  const L = layoutPage(paginate(model)[0], {code: '8309-V14', total: modelTotal(model), pageNo: 1, pageCount: 1}, DEFAULTS, ruler);
  assert.equal(L.width, PAGE_WIDTH);
  assert.equal(L.header.totalText, '03:30:00');
  assert.equal(L.items.filter(i => i.kind === 'band').length, 2);
  assert.equal(L.items.filter(i => i.kind === 'row').length, 3);
  let y = L.table.y + L.table.head.h;
  for (const it of L.items) { assert.equal(it.y, y); y += it.h; }
  assert.ok(L.table.y > L.header.y + L.header.h);
  assert.ok(L.height > y);
  assert.equal(L.footer, null);
  assert.deepEqual(L.items.filter(i => i.kind === 'row').map(i => i.alt), [false, true, false]);
  assert.equal(L.items.find(i => i.kind === 'band').totalText, '03:00:00');
});
await check('layout: switches remove the header, numbers, group totals and bands', () => {
  const model = visibleModel(ticked(buildSource(traditional, 'section', 'part')));
  const page = paginate(model)[0], info = {code: 'X', total: 1, pageNo: 2, pageCount: 3};
  const L = layoutPage(page, info, {...DEFAULTS, showHeader: false, showNumbers: false, showGroupTotals: false}, ruler);
  assert.equal(L.header, null);
  assert.equal(L.table.numW, 0);
  assert.equal(L.items.find(i => i.kind === 'band').totalText, '');
  assert.equal(L.items.find(i => i.kind === 'row').numText, '');
  assert.equal(L.footer.text, '2 / 3');
  const bare = layoutPage(visibleModel(ticked(buildSource(traditional, 'section', 'none'))).map(g => ({...g, continued: false})), {code: '', total: 0, pageNo: 1, pageCount: 1}, DEFAULTS, ruler);
  assert.equal(bare.items.filter(i => i.kind === 'band').length, 0);
  const noCode = layoutPage(page, {code: 'ABC', total: 5, pageNo: 1, pageCount: 1}, {...DEFAULTS, showCode: false, showTotal: false}, ruler);
  assert.equal(noCode.header.codeText, ''); assert.equal(noCode.header.totalText, '');
});
await check('layout: a long title makes its row taller and a continued group says so', () => {
  const model = [{title: 'Part 1', total: 10, rows: [{title: 'ก'.repeat(120), seconds: 10, num: 1}, {title: 'short', seconds: null, num: 2}]}];
  const L = layoutPage(paginate(model, {split: 'split', rowsPerImage: 5})[0].map(g => ({...g, continued: true})), {code: 'X', total: 10, pageNo: 1, pageCount: 1}, DEFAULTS, ruler);
  const rows = L.items.filter(i => i.kind === 'row');
  assert.ok(rows[0].lines.length > 1 && rows[0].h > rows[1].h);
  assert.equal(rows[1].timeText, '–');
  assert.match(L.items[0].lines.join(' '), /ต่อ/);
});
await check('files: ASCII names, one file per image', () => {
  assert.equal(fileBase('8309-V14'), '8309-V14-schedule');
  assert.equal(fileBase('คอร์ส/ไทย'), 'course-schedule');
  assert.equal(pageFileName('8309-V14', 1, 1), '8309-V14-schedule.png');
  assert.equal(pageFileName('8309-V14', 2, 12), '8309-V14-schedule-02of12.png');
});
await check('wiring: the Export PNG button, bundled fonts and their license are in place', () => {
  const lc = fs.readFileSync(new URL('../js/learncraft.js', import.meta.url), 'utf8');
  assert.match(lc, /import \{openPngExport\} from '\.\/png-export\.js\?v=\d+\.\d+\.\d+'/);
  assert.match(lc, /data-q="export-png"/);
  assert.match(lc, /\[data-q=export-png\]'\)\.onclick=e=>openPngExport\(r,e\.currentTarget\)/);
  const exp = fs.readFileSync(new URL('../js/png-export.js', import.meta.url), 'utf8');
  assert.match(exp, /noto-sans-thai-thai-\$\{w\}-normal\.woff2/);
  assert.match(exp, /noto-sans-thai-latin-\$\{w\}-normal\.woff2/);
  for (const w of [400, 600, 700]) for (const s of ['thai', 'latin']) {
    assert.ok(fs.statSync(new URL(`../assets/fonts/noto-sans-thai-${s}-${w}-normal.woff2`, import.meta.url)).size > 1000, `${s} ${w}`);
  }
  assert.ok(fs.existsSync(new URL('../assets/fonts/OFL-Noto-Sans-Thai.txt', import.meta.url)));
  assert.doesNotMatch(exp, /https?:\/\//, 'the picture must not load anything from the internet');
  assert.doesNotMatch(exp, /localStorage\.setItem\([^)]*(title|duration|tree)/i);
});
await check('defaults: label "ระยะเวลารวม", Extra sharp, and seven colors in the requested order', () => {
  assert.equal(DEFAULTS.totalLabel, 'ระยะเวลารวม');
  assert.equal(DEFAULTS.scale, 3);
  assert.deepEqual(PRESETS.map(p => p.id), ['blue', 'red', 'yellow', 'green', 'burgundy', 'pink', 'purple']);
  assert.equal(new Set(PRESETS.map(p => p.name)).size, 7);
  assert.equal(DEFAULTS.preset, 'blue');
  const yellow = makeTheme(PRESETS[2].header, PRESETS[2].accent);
  assert.equal(yellow.headerText, '#000000');   // the gold header is the one light enough to take dark text
  for (const p of PRESETS.filter(p => p.id !== 'yellow')) assert.equal(makeTheme(p.header, p.accent).headerText, '#ffffff', p.id);
  assert.equal(makeTheme('#ffffff', '#ffff00').headerText, '#000000');   // a custom light header still gets dark text
  for (const p of PRESETS) assert.ok(luminance(p.header) < (p.id === 'yellow' ? 0.4 : 0.1), p.id + ' header is deep and solid');
  assert.ok(luminance(PRESETS[2].header) > luminance(PRESETS[0].header), 'yellow still reads as a warm gold, lighter than the blue')
  assert.equal(makeTheme(PRESETS[0].header, PRESETS[0].accent).headerText, '#ffffff');
  const exp = fs.readFileSync(new URL('../js/png-export.js', import.meta.url), 'utf8');
  assert.match(exp, /STORE_KEY = 'pl\.pngExport\.v2'/);   // an older saved look must not override the new defaults
});
await check('drag: items make room, the dragged item settles in the right slot', () => {
  const items = Array.from({length: 5}, (_, i) => ({top: i * 40, height: 32}));   // 8 px gaps
  let r = dragPlan(items, 1, 0);
  assert.equal(r.to, 1); assert.deepEqual(r.shifts, [0, 0, 0, 0, 0]); assert.equal(r.settle, 0);
  r = dragPlan(items, 1, 15);                                  // not yet past the middle of the next item
  assert.equal(r.to, 1);
  r = dragPlan(items, 1, 45);                                  // its centre (101) is now past item 2's centre (96)
  assert.equal(r.to, 2); assert.deepEqual(r.shifts, [0, 0, -40, 0, 0]); assert.equal(r.settle, 40);
  r = dragPlan(items, 1, 125);                                 // down to the end
  assert.equal(r.to, 4); assert.deepEqual(r.shifts, [0, 0, -40, -40, -40]); assert.equal(r.settle, 120);
  r = dragPlan(items, 3, -125);                                // up to the top
  assert.equal(r.to, 0); assert.deepEqual(r.shifts, [40, 40, 40, 0, 0]); assert.equal(r.settle, -120);
  r = dragPlan(items, 4, -50);
  assert.equal(r.to, 3); assert.deepEqual(r.shifts, [0, 0, 0, 40, 0]); assert.equal(r.settle, -40);
  r = dragPlan(items, 3, 40);                                  // dragged as far as it can go: exactly on the last item's centre
  assert.equal(r.to, 4); assert.equal(r.settle, 40);
  r = dragPlan(items, 1, -40);                                 // ... and as far up as it can go
  assert.equal(r.to, 0); assert.equal(r.settle, -40);
  assert.deepEqual(dragPlan([{top: 0, height: 30}], 0, 25), {to: 0, shifts: [0], settle: 0});
  // different heights (a group next to a taller group): the others always slide by the dragged item's own size
  const mixed = [{top: 0, height: 30}, {top: 38, height: 90}, {top: 136, height: 30}];
  r = dragPlan(mixed, 0, 100);
  assert.equal(r.to, 1); assert.deepEqual(r.shifts, [0, -38, 0]); assert.equal(r.settle, 98);
});
await check('view: Fit shows the whole image and zoom is relative to Fit, like File Creator', () => {
  const W = 1080, H = 3000, vw = 700, vh = 600;
  const fit = viewScale(vw, vh, W, H);
  assert.ok(fit * H + 2 * VIEW_PAD <= vh + 0.001 && fit * W + 2 * VIEW_PAD <= vw + 0.001, 'the whole image is inside the box');
  assert.equal(viewScale(4000, 4000, 1080, 400), 1.25);                       // a short image is not blown up
  assert.ok(viewScale(10, 10, 1080, 400) > 0);                                // a tiny box never gives zero
  assert.equal(clampZoomRel(0.3, 0.5), 1);                                    // Fit is the smallest
  assert.equal(clampZoomRel(99, 0.5), maxZoom(0.5));
  assert.equal(maxZoom(0.5), 4);                                              // 4x Fit, as in File Creator
  assert.ok(maxZoom(0.05) * 0.05 >= 1.5 - 1e-9, 'a very tall image can still be zoomed to a readable size');
  assert.ok(maxZoom(1.25) * 1.25 <= 3 + 1e-9, 'a short image is not zoomed into blur');
  assert.equal(zoomStep(0.25, 0.5), 0.25);                                    // normal images: the same steps as File Creator
  assert.equal(zoomStep(0.2, 0.5), 0.2);
  assert.ok(zoomStep(0.25, 0.05) > 0.25, 'tall images step faster so the range is reachable');
});
await check('view: pan only exists while zoomed, and the picture can never leave the box', () => {
  const W = 1080, H = 3000, vw = 700, vh = 600, fit = viewScale(vw, vh, W, H);
  let c = clampPanRel(vw, vh, W, H, fit, 500, 500);                           // at Fit nothing can move
  assert.deepEqual(c, {px: 0, py: 0});
  assert.equal(clampZoomRel(6, fit), 6);
  const s = fit * 6;                                                         // 6x Fit: wider and taller than the box
  c = clampPanRel(vw, vh, W, H, s, 99999, 99999);
  const o = viewOrigin(vw, vh, W, H, s, c.px, c.py);
  assert.ok(Math.abs(o.x - VIEW_PAD) < 1e-9 && Math.abs(o.y - VIEW_PAD) < 1e-9, 'top-left reachable, no gap');
  c = clampPanRel(vw, vh, W, H, s, -99999, -99999);
  const e = viewOrigin(vw, vh, W, H, s, c.px, c.py);
  assert.ok(Math.abs(e.x + W * s - (vw - VIEW_PAD)) < 1e-9 && Math.abs(e.y + H * s - (vh - VIEW_PAD)) < 1e-9, 'bottom-right reachable, no gap');
  // an axis where the picture is smaller than the box stays centred
  c = clampPanRel(2000, 600, 1080, 3000, 0.1, 400, 0);
  assert.equal(c.px, 0);
  const mid = viewOrigin(vw, vh, W, H, fit, 0, 0);
  assert.ok(Math.abs(mid.x - (vw - W * fit) / 2) < 1e-9 && Math.abs(mid.y - (vh - H * fit) / 2) < 1e-9);
});
await check('looks: the site-wide input and label styles are neutralised inside the export panel', () => {
  const css = fs.readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const rule = sel => { const i = css.indexOf(sel + '{'); assert.ok(i >= 0, sel); return css.slice(i, css.indexOf('}', i)); };
  assert.match(rule('.pe-input'), /text-align:left/);
  assert.match(rule('.pe-rename'), /text-align:left/);
  assert.match(rule('.pe-rename'), /margin:0 -4px/);          // the text stays exactly where it was while editing ...
  assert.match(rule('.pe-rename'), /width:calc\(100% \+ 8px\)/);   // ... and the box fills exactly the name's space, never past the row
  assert.match(rule('.pe-name'), /margin:0 -4px/);
  assert.match(rule('.pe-name'), /overflow:hidden/);
  assert.match(rule('.pe-check input,.pe-tick input'), /margin:0/);
  assert.match(rule('.pe-check input,.pe-tick input'), /width:16px/);
  assert.match(rule('.pe-check'), /letter-spacing:0/);
  assert.match(css, /\.pe-panel \[hidden\],\.pe-dialog \[hidden\]\{display:none!important\}/);
  assert.match(rule('.pe-canvas'), /transform-origin:0 0/);
  assert.match(rule('.pe-zoombar'), /position:absolute/);          // the zoom buttons float over the preview
  const exp = fs.readFileSync(new URL('../js/png-export.js', import.meta.url), 'utf8');
  assert.ok(exp.indexOf('class="pe-zoombar"') > exp.indexOf('class="pe-view"') && exp.indexOf('class="pe-zoombar"') < exp.indexOf('class="pe-notice'), 'the zoom bar sits inside the preview');
});
await check('preview: over the preview the wheel zooms the image and never scrolls the page', () => {
  const exp = fs.readFileSync(new URL('../js/png-export.js', import.meta.url), 'utf8');
  const i = exp.indexOf("stageEl.closest('.pe-main').addEventListener('wheel'");
  assert.ok(i >= 0, 'the wheel listener sits on the whole preview column (controls included)');
  const body = exp.slice(i, exp.indexOf('{passive: false}', i));
  assert.match(body, /\{\s*e\.preventDefault\(\);/);
  assert.ok(body.indexOf('e.preventDefault()') < body.indexOf('return'), 'preventDefault comes before every return');
  assert.equal((body.match(/preventDefault/g) || []).length, 1, 'no conditional preventDefault is left');
  assert.match(body, /setZoom\(/);
});
await check('looks: the panel has no outer shadow (its scrolling parent cuts it into a square edge at the corners) and matches the other cards', () => {
  const css = fs.readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const i = css.indexOf('.pe-panel{'), rule = css.slice(i, css.indexOf('}', i));
  assert.doesNotMatch(rule, /box-shadow/);
  assert.match(rule, /border-radius:var\(--radius-panel/);
  assert.match(rule, /overflow:hidden/);
  assert.match(rule, /background:linear-gradient\(145deg,var\(--kbg12\),var\(--kbg13\)\)/);
});
process.exit(failed ? 1 : 0);
