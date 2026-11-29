// Tests for the About Us header that floats and shrinks into a centered frosted-glass pill while scrolled (js/navshrink.js). Run: node tests/navshrink.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';

let failed = 0;
async function check(name, fn) { try { await fn(); console.log('PASS ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n  ' + e.message); } }

// Minimal stand-ins for the browser, enough for initNavShrink.
const classes = initial => { const set = new Set(initial); return {add: c => set.add(c), remove: c => set.delete(c), contains: c => set.has(c), toggle(c, on) { on ? set.add(c) : set.delete(c); }}; };
const timers = [];
const frames = [];
globalThis.requestAnimationFrame = fn => { frames.push(fn); return frames.length; };   // like the browser: runs later, once per frame
const flush = () => { while (frames.length) frames.shift()(); };
const windowHandlers = {};
globalThis.addEventListener = (type, fn) => { windowHandlers[type] = fn; };
globalThis.setTimeout = fn => { timers.push(fn); return timers.length; };
globalThis.clearTimeout = () => {};
let observed = null;
globalThis.MutationObserver = class { constructor(cb) { this.cb = cb; } observe(el, opts) { observed = {cb: this.cb, el, opts}; } };
const {nextCompact, initNavShrink, ENTER_AT, LEAVE_AT, MIN_TRAVEL} = await import('../js/navshrink.js');

await check('rule: shrinks after the enter distance and grows back only near the top (no flicker in between)', () => {
  assert.equal(nextCompact(false, 0, 2000), false);
  assert.equal(nextCompact(false, ENTER_AT, 2000), false);          // exactly at the line: not yet
  assert.equal(nextCompact(false, ENTER_AT + 1, 2000), true);
  assert.equal(nextCompact(true, ENTER_AT - 10, 2000), true);       // in the gap it keeps whatever it was
  assert.equal(nextCompact(false, ENTER_AT - 10, 2000), false);
  assert.equal(nextCompact(true, LEAVE_AT, 2000), true);
  assert.equal(nextCompact(true, LEAVE_AT - 1, 2000), false);
  assert.equal(nextCompact(true, 0, 2000), false);
  assert.ok(LEAVE_AT < ENTER_AT);
});
await check('rule: a page that barely scrolls is left alone, and a compact header is not flipped back by the extra height it just gained', () => {
  assert.equal(nextCompact(false, 100, MIN_TRAVEL - 1), false);
  assert.equal(nextCompact(false, 100, MIN_TRAVEL), true);
  // after shrinking, the page gained ~40-60px of height, so its travel dropped; it must stay compact
  assert.equal(nextCompact(true, 100, MIN_TRAVEL - 60), true);
  assert.equal(nextCompact(true, 100, MIN_TRAVEL - 81), false);
  assert.equal(nextCompact(false, 5000, 0), false);
});
await check('wiring: only the About page shrinks the header, and it grows back when the page is left or scrolled to the top', () => {
  const header = {classList: classes([]), offsetHeight: 79};
  const props = {};
  const page = {classList: classes(['page', 'on']), style: {setProperty: (k, v) => { props[k] = v; }}};
  const handlers = {};
  const scroller = {scrollTop: 0, scrollHeight: 3000, clientHeight: 800, addEventListener: (type, fn) => { handlers[type] = fn; }};
  const nav = initNavShrink({header, scroller, page});
  flush();
  assert.equal(nav.compact, false);
  assert.equal(props['--nav-open-h'], '79px');
  scroller.scrollTop = 20; handlers.scroll(); flush(); assert.equal(header.classList.contains('nav-compact'), false);
  scroller.scrollTop = 200; handlers.scroll(); flush();
  assert.equal(header.classList.contains('nav-compact'), true);
  assert.equal(header.classList.contains('nav-resizing'), true);    // the tab indicator follows the tabs while this is set
  timers.splice(0).forEach(fn => fn());
  assert.equal(header.classList.contains('nav-resizing'), false);
  scroller.scrollTop = 20; handlers.scroll(); flush();                       // between the two lines: stays compact
  assert.equal(header.classList.contains('nav-compact'), true);
  scroller.scrollTop = 0; handlers.scroll(); flush();
  assert.equal(header.classList.contains('nav-compact'), false);
  // leaving the page grows the header even though #main is still scrolled
  scroller.scrollTop = 600; handlers.scroll(); flush(); assert.equal(header.classList.contains('nav-compact'), true);
  page.classList.remove('on'); observed.cb(); flush();
  assert.equal(header.classList.contains('nav-compact'), false);
  scroller.scrollTop = 900; handlers.scroll(); flush();
  assert.equal(header.classList.contains('nav-compact'), false, 'other pages never shrink the header');
  assert.deepEqual(observed.opts, {attributes: true, attributeFilter: ['class']});
  assert.equal(observed.el, page);
});
await check('wiring: opening About Us while already scrolled shrinks the header at once', () => {
  const header = {classList: classes([]), offsetHeight: 79};
  const page = {classList: classes(['page'])};
  const scroller = {scrollTop: 700, scrollHeight: 3000, clientHeight: 800, addEventListener() {}};
  const nav = initNavShrink({header, scroller, page});
  flush();
  assert.equal(nav.compact, false);
  page.classList.add('on'); observed.cb(); flush();
  assert.equal(nav.compact, true);
});
await check('wiring: the page keeps the header\'s OPEN height even when the window is resized while the header is compact', () => {
  const header = {classList: classes([]), style: {vars: {}, setProperty(k, v) { this.vars[k] = v; }}};
  Object.defineProperty(header, 'offsetHeight', {get: () => (header.classList.contains('nav-compact') ? 48 : header.height)});
  header.height = 80;
  const props = {};
  const page = {classList: classes(['page', 'on']), style: {setProperty: (k, v) => { props[k] = v; }}};
  const handlers = {};
  const scroller = {scrollTop: 0, scrollHeight: 3000, clientHeight: 800, offsetWidth: 1440, clientWidth: 1425, addEventListener: (type, fn) => { handlers[type] = fn; }};
  initNavShrink({header, scroller, page});
  flush();
  assert.equal(props['--nav-open-h'], '80px');
  scroller.scrollTop = 300; handlers.scroll(); flush();
  assert.equal(header.classList.contains('nav-compact'), true);
  timers.splice(0).forEach(fn => fn());                                  // the shrink animation has settled
  header.height = 148;                                                   // the window becomes a phone while compact
  windowHandlers.resize();
  assert.equal(props['--nav-open-h'], '148px', 'measured as if open, not at the compact height');
  assert.equal(header.classList.contains('nav-compact'), true, 'and put straight back');
  assert.equal(header.classList.contains('nav-measuring'), true, 'transitions stay off until the next frame');
  flush();
  assert.equal(header.classList.contains('nav-measuring'), false);
  assert.equal(header.classList.contains('nav-compact'), true);
});
await check('wiring: a resize in the middle of the shrink animation is measured once it has settled', () => {
  const header = {classList: classes([]), style: {vars: {}, setProperty(k, v) { this.vars[k] = v; }}, offsetHeight: 80};
  const props = {};
  const page = {classList: classes(['page', 'on']), style: {setProperty: (k, v) => { props[k] = v; }}};
  const handlers = {};
  const scroller = {scrollTop: 0, scrollHeight: 3000, clientHeight: 800, offsetWidth: 1440, clientWidth: 1440, addEventListener: (type, fn) => { handlers[type] = fn; }};
  initNavShrink({header, scroller, page});
  flush();
  scroller.scrollTop = 300; handlers.scroll(); flush();                   // shrinking: nav-resizing is on
  props['--nav-open-h'] = 'stale';
  windowHandlers.resize();
  assert.equal(props['--nav-open-h'], 'stale', 'mid-animation heights are not trusted');
  timers.splice(0).forEach(fn => fn());
  assert.equal(props['--nav-open-h'], '80px', 'measured as soon as it settles');
});
await check('wiring: the tab indicator is re-placed every frame while the header changes size, then left alone', () => {
  const header = {classList: classes([]), offsetHeight: 80};
  const page = {classList: classes(['page', 'on']), style: {setProperty() {}}};
  const handlers = {};
  const scroller = {scrollTop: 0, scrollHeight: 3000, clientHeight: 800, addEventListener: (type, fn) => { handlers[type] = fn; }};
  let calls = 0;
  initNavShrink({header, scroller, page, onFrame: () => { calls++; }, settleMs: 160});
  flush();
  assert.equal(calls, 0, 'nothing moves at rest');
  scroller.scrollTop = 300; handlers.scroll(); flush();
  assert.equal(calls, 10, 'one call per frame for the whole animation (160ms at 16ms a frame)');
  const before = calls; flush();
  assert.equal(calls, before, 'and it stops by itself');
});
await check('looks: floating frosted-glass pill styles, About-only scoping, scrollbar room, indicator follow, reduced motion and the app wiring are in place', () => {
  const css = fs.readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const about = 'body#pl-body\\.pl-floating';
  assert.match(css, new RegExp(about + ' #nav\\{position:fixed;top:0;left:50%;transform:translateX\\(-50%\\)'));
  assert.match(css, new RegExp(about + ' #nav\\{[^}]*width:min\\(1240px,100%\\);max-width:none'));   // the header spans the page width
  assert.match(css, new RegExp(about + ' #nav\\.nav-compact\\{[^}]*border-radius:999px'));
  assert.match(css, new RegExp(about + ' #nav\\.nav-compact\\{[^}]*backdrop-filter:blur'));
  assert.match(css, new RegExp(about + ' #nav\\.nav-compact\\{[^}]*box-shadow:'));
  assert.match(css, new RegExp(about + ' #nav\\.nav-compact \\.brand-icon\\{width:34px;height:34px\\}'));
  assert.match(css, /#pl-body\.pl-about #main\{overflow-x:clip\}/);   // About can never scroll sideways
  assert.match(css, /#pl-body\.pl-floating #main\{scroll-padding-top:72px\}/);   // focus and jumps stop below the floating header
  assert.match(css, /#nav\.nav-resizing \.tab-indicator\{transition:none\}/);
  assert.match(css, /#nav\.nav-measuring,#nav\.nav-measuring \*\{transition:none!important\}/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{#nav,#nav \.brand[^}]*transition:none!important\}/);
  assert.match(css, new RegExp('@media\\(max-width:760px\\)\\{\\s*' + about + ' #nav\\.nav-compact\\{[^}]*padding:8px 16px'));   // phones: the two-row header shrinks too
  // Nothing about the pill or the floating header may apply on other pages: every such rule is inside the About scope.
  const unscoped = css.split(/\r?\n/).map(l => l.trim()).filter(l => /^#nav\.nav-compact|^html\[data-theme="light"\] #nav\.nav-compact|^#nav\{[^}]*position:fixed|^:where\(body:has/.test(l));
  assert.deepEqual(unscoped, [], 'pill and fixed-header rules must be scoped to the About page');
  assert.match(css, /#nav\{position:relative;z-index:5\}/);   // everywhere else the header stays in the page flow
  assert.match(app, /import \{initNavShrink\} from '\.\/navshrink\.js\?v=\d+\.\d+\.\d+'/);
  assert.match(app, /initNavShrink\(\{header:document\.getElementById\('nav'\),scroller:pageScroller,pages:\[document\.getElementById\('updates-page'\),document\.getElementById\('about-page'\)\],onFrame:syncTabIndicator\}\)/);
  assert.match(app, /new ResizeObserver\(syncTabIndicator\)\.observe\(document\.querySelector\('\.tabs'\)\)/);
});
process.exit(failed ? 1 : 0);
