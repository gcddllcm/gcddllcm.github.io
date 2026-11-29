// Long-form pages: the header floats over the page and shrinks into a centered frosted-glass pill once scrolled,
// and expands back to the wide top bar at the top.
// The decision is plain logic (nextCompact) so Node can test it; initNavShrink wires it to the real elements.
export const ENTER_AT = 40;     // px scrolled before the header shrinks into the floating pill
export const LEAVE_AT = 8;      // px from the top where it grows back (lower than ENTER_AT, so it never flickers at the edge)
export const MIN_TRAVEL = 160;  // a page that scrolls less than this stays as it is: shrinking would make it fit and lose its scroll

// prev: is the header compact now. top: scrollTop. travel: scrollHeight - clientHeight (how far the page can scroll).
export function nextCompact(prev, top, travel, {enter = ENTER_AT, leave = LEAVE_AT, minTravel = MIN_TRAVEL} = {}) {
  // Shrinking the header gives the page more height, so its travel gets smaller. Judge a compact header with a lower bar,
  // otherwise a page right on the limit would shrink, then grow, then shrink again.
  if (travel < (prev ? minTravel - 80 : minTravel)) return false;
  if (top > enter) return true;
  if (top < leave) return false;
  return !!prev;
}

// header: the #nav element. scroller: the element that scrolls the page (#main). pages: pages that use the floating header.
// onFrame: called every frame while the header is changing size, so things positioned from it (the tab indicator) stay glued to it.
export function initNavShrink({header, scroller, page, pages = page ? [page] : [], onFrame, settleMs = 360}) {
  const isActive = () => pages.some(item => item.classList.contains('on'));
  let compact = false, frame = 0, settle = 0, track = 0, framesLeft = 0, measureLater = false, unlock = 0;
  const trackFrames = Math.ceil(settleMs / 16);

  // The page leaves room for the header: its OPEN height and the scrollbar's width. The header is smaller while compact,
  // so measure it as if open and put it straight back inside one task (the browser never paints the open state, and nav-measuring stops any transition).
  const measure = () => {
    if (header.classList.contains('nav-resizing')) { measureLater = true; return; }   // mid-animation sizes are not the real ones
    // Padding and gap animate when the window crosses a breakpoint, so measure with transitions off (they snap to their final size).
    header.classList.add('nav-measuring');
    const flip = compact;
    if (flip) header.classList.remove('nav-compact');
    const open = header.offsetHeight;
    if (flip) header.classList.add('nav-compact');
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(unlock);
    unlock = requestAnimationFrame(() => header.classList.remove('nav-measuring'));   // one frame later the final look is in place, so nothing animates
    if (open) for (const item of pages) item.style?.setProperty?.('--nav-open-h', `${open}px`);
  };

  // While the header changes size the tab indicator is re-placed every frame, so it never trails the tabs.
  const follow = () => {
    track = 0;
    onFrame();
    if (--framesLeft > 0) track = requestAnimationFrame(follow);
  };
  const startFollowing = () => {
    if (typeof onFrame !== 'function') return;
    framesLeft = trackFrames;
    if (!track) track = requestAnimationFrame(follow);
  };

  const update = () => {
    frame = 0;
    const next = isActive() && nextCompact(compact, scroller.scrollTop, scroller.scrollHeight - scroller.clientHeight);
    if (next === compact) return;
    compact = next;
    header.classList.toggle('nav-compact', compact);
    header.classList.add('nav-resizing');            // the tab indicator follows the tabs frame by frame while this is set
    startFollowing();
    clearTimeout(settle);
    settle = setTimeout(() => {
      header.classList.remove('nav-resizing');
      if (measureLater) { measureLater = false; measure(); }
    }, settleMs);
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const remeasure = () => { if (isActive() || !compact) measure(); schedule(); };
  scroller.addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', remeasure, {passive: true});
  if (typeof MutationObserver === 'function') {
    const observer = new MutationObserver(remeasure);
    for (const item of pages) observer.observe(item, {attributes: true, attributeFilter: ['class']});
  }
  if (typeof document !== 'undefined' && document.fonts?.ready) document.fonts.ready.then(remeasure);   // late web fonts can change the header's height
  remeasure();
  return {get compact() { return compact; }, update, measure};
}
