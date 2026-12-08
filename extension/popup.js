const $status = document.querySelector('#status');
const $courses = document.querySelector('#courses');
const $run = document.querySelector('#run');
const $closeReady = document.querySelector('#close-ready');
const $refresh = document.querySelector('#refresh');
const CLOSE_READY_KEY = 'plLcCloseReady';
const LOG_PREVIEW = 4;
let requestNumber = 0, activeReqId = null, activeCode = '', running = false, stopping = false, runState = null;
let elapsedTimer = null;
let cachedRows = [];
const excludedVariants = new Map(), openVariantPickers = new Set();
let pendingRun = null;
const $runLive = document.querySelector('#run-live');
const $confirmDialog = document.querySelector('#confirm-dialog');
const $confirmTitle = document.querySelector('#confirm-title');
const $confirmText = document.querySelector('#confirm-text');
const $confirmStart = $confirmDialog.querySelector('[data-action="start"]');

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const formatElapsed = ms => {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return seconds >= 3600
    ? `${Math.floor(seconds / 3600)}:${String(Math.floor(seconds / 60) % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
    : `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
};
const ICON_PATHS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  'circle-check': '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.1"/>',
  dot: '<circle cx="12" cy="12" r="3"/>',
  loader: '<path d="M12 3a9 9 0 1 0 9 9"/>',
  copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>'
};
const icon = (name, extra = '') => `<svg class="ic${extra ? ` ${extra}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`;
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
function logStep(text, kind = 'done', code = '', clean = text) {
  runState.log.push(text);
  runState.logMeta.push({kind, code, text: clean, t: runState.replaying ? null : Date.now() - runState.startedAt});
}
function logRows() {
  const rows = [];
  runState.logMeta.forEach(entry => {
    const last = rows[rows.length - 1];
    if (last && last.kind === entry.kind && last.code === entry.code && last.text === entry.text) last.count += 1;
    else rows.push({...entry, count: 1});
  });
  return rows;
}
function logRowHtml(row) {
  const chip = row.code && row.code !== activeCode && row.code !== 'Master Canvas' ? `<span class="log-code">${escapeHtml(row.code)}</span>` : '';
  const cut = row.kind === 'wait' || row.kind === 'fail' ? row.text.indexOf('. ') : -1;
  const title = cut > 0 ? row.text.slice(0, cut) : row.text;
  const detail = cut > 0 ? row.text.slice(cut + 2) : '';
  const glyph = row.kind === 'done' ? 'circle-check' : row.kind === 'wait' ? 'clock' : row.kind === 'fail' ? 'alert' : 'dot';
  const count = row.count > 1 ? `<span class="log-count">×${row.count}</span>` : '';
  return `<li class="log-step log-${row.kind}"><span class="log-rail">${icon(glyph)}</span><span class="log-body"><span class="log-title">${chip}${escapeHtml(title)}${count}</span>${detail ? `<span class="log-detail">${escapeHtml(detail)}</span>` : ''}</span><span class="log-time">${row.t == null ? '' : formatElapsed(row.t)}</span></li>`;
}
const actionLabel = id => ({
  'submit-for-approval': 'Submit for Approval',
  approve: 'Approve the Master',
  'confirm-master-approval': 'Confirm Master approval',
  'tick-ignore-timestamp': 'Ignore assets without timestamps',
  'approve-master-after-ignore': 'Approve with timestamps ignored',
  'approve-after-ignore': 'Approve in the timestamp dialog',
  'submit-after-ignore': 'Submit in the timestamp dialog',
  'update-alert': 'Select Update',
  'confirm-update': 'Confirm the update',
  'submit-as-ready': 'Submit as Ready',
  'confirm-submit-ready': 'Confirm Submit as Ready',
  'update-green': 'Select the green Update'
}[id] || id.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' '));
function request(message) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, response => {
      const error = chrome.runtime.lastError;
      if (error) return reject(new Error(error.message));
      if (!response || !response.ok) return reject(new Error(response && response.error || 'The extension did not answer.'));
      resolve(response.data);
    });
  });
}
function problem(row) {
  if (row.discarded) return 'This tab is asleep. Open it once, then refresh.';
  if (row.status !== 'complete') return 'This tab is still loading.';
  if (row.probeError) return 'The extension could not inspect this tab.';
  if (row.probe && row.probe.loggedIn === false) return 'Sign in to LearnCraft in this tab.';
  if (!row.probe || !row.probe.hasCanvas) return 'Open the Master Canvas Overview page.';
  return '';
}
function renderCourses(rows) {
  cachedRows = rows;
  const masters = rows.filter(row => row.code && row.url && new URL(row.url).pathname.startsWith('/master-canvas/'));
  masters.sort((a, b) => {
    const aCanGoLive = !problem(a) && a.probe.courseStatus !== 'ready';
    const bCanGoLive = !problem(b) && b.probe.courseStatus !== 'ready';
    return Number(bCanGoLive) - Number(aCanGoLive);
  });
  $courses.innerHTML = masters.length ? masters.map(row => {
    const disabled = problem(row);
    const alreadyReady = row.probe && row.probe.courseStatus === 'ready';
    const canGoLive = !disabled && !alreadyReady;
    const stage = row.probe && row.probe.courseStatus || '';
    const variantCount = row.probe && Number.isInteger(row.probe.variantCount) ? row.probe.variantCount : null;
    const stageClass = stage === 'ready' ? ' course-stage-ready' : stage === 'alert' ? ' course-stage-alert' : '';
    const readyNote = alreadyReady ? '<span class="course-meta">No need to Go Live</span>' : '';
    const title = row.probe && row.probe.courseTitle || row.title || row.code;
    const stageLabel = stage ? `${stage[0].toUpperCase() + stage.slice(1)}${variantCount == null ? '' : `, ${variantCount} variant${variantCount > 1 ? 's' : ''}`}` : '';
    const variantCodes = row.probe && Array.isArray(row.probe.variantCodes) ? [...new Set(row.probe.variantCodes)] : [];
    let excluded = excludedVariants.get(row.tabId);
    if (!excluded) { excluded = new Set(); excludedVariants.set(row.tabId, excluded); }
    for (const code of excluded) if (!variantCodes.includes(code)) excluded.delete(code);
    const selectedVariants = variantCodes.filter(code => !excluded.has(code));
    const variantPicker = !alreadyReady && variantCodes.length ? `<button class="variant-toggle" type="button" data-action="toggle-variants" data-tab="${row.tabId}" aria-expanded="${openVariantPickers.has(row.tabId)}"${running || disabled ? ' disabled' : ''}><span>Choose variants</span><span class="variant-badge" data-selected-count="${row.tabId}">${selectedVariants.length}/${variantCodes.length}</span></button>` : '';
    const variantPanel = !alreadyReady && openVariantPickers.has(row.tabId) && variantCodes.length ? `<div class="variant-panel"><div class="variant-panel-head"><div><strong>Choose variants to update</strong><small>The Master is always taken to Ready.</small></div><div class="variant-bulk"><button type="button" data-action="select-all-variants" data-tab="${row.tabId}"${running || disabled ? ' disabled' : ''}>Select all</button><button type="button" data-action="clear-variants" data-tab="${row.tabId}"${running || disabled ? ' disabled' : ''}>Clear</button></div></div>
        <div class="variant-options">${variantCodes.map(code => `<label class="variant-option"><input type="checkbox" data-action="variant-choice" data-tab="${row.tabId}" value="${escapeHtml(code)}"${excluded.has(code) ? '' : ' checked'}${running || disabled ? ' disabled' : ''}><span>${escapeHtml(code)}</span></label>`).join('')}</div>
        <small class="variant-count" data-variant-count="${row.tabId}">${selectedVariants.length} of ${variantCodes.length} variants selected</small>
      </div>` : '';
    const codeSplit = /^\[([^\]]+)\]\s*([\s\S]+)$/.exec(title);
    const heading = codeSplit ? codeSplit[2] : title;
    const codeChip = codeSplit ? `<span class="course-code">${escapeHtml(codeSplit[1])}</span>` : '';
    return `<article class="course" aria-labelledby="course-title-${row.tabId}">
      <div class="course-heading">${codeChip || stage ? `<div class="course-top">${codeChip}<span class="course-status">${stage ? `<span class="course-meta course-stage${stageClass}">${escapeHtml(stageLabel)}</span>` : ''}</span></div>` : ''}<span class="course-title" id="course-title-${row.tabId}" role="heading" aria-level="2">${escapeHtml(heading)}</span>${disabled ? `<span class="course-meta course-error">${escapeHtml(disabled)}</span>` : ''}</div>
      <div class="course-actions">${readyNote}${canGoLive ? '<span class="course-meta course-ready-to-go-live">Ready to Go Live</span>' : ''}
        ${variantPicker}<button class="course-button primary" type="button" data-action="confirm" data-tab="${row.tabId}" data-code="${escapeHtml(row.code)}" aria-label="Go Live: ${escapeHtml(title)}" title="${alreadyReady ? 'Ready' : 'Go Live'}"${disabled || running || alreadyReady ? ' disabled' : ''}>Go Live</button></div>
      ${variantPanel}
    </article>`;
  }).join('') : '<p class="run-message">No Master Canvas tabs found. Open a course Master Canvas Overview page and refresh.</p>';
  $status.textContent = masters.length ? `${masters.length} Master Canvas tab${masters.length === 1 ? '' : 's'} found.` : '';
}
async function refresh(clearRun = false, force = false) {
  if (running && !force) return;
  $refresh.disabled = true;
  if (clearRun) {
    try { await request({ns: 'pl-lc-popup', action: 'clear-run'}); }
    catch (error) {
      $status.textContent = `Could not clear previous run status: ${error.message}`;
      $refresh.disabled = false;
      return;
    }
    runState = null;
    activeCode = '';
    activeReqId = null;
    $run.hidden = true;
    $run.replaceChildren();
    $runLive.textContent = '';
  }
  $status.textContent = 'Looking for Master Canvas tabs…';
  try { renderCourses(await request({ns: 'pl-lc-popup', action: 'list'})); }
  catch (error) { $status.textContent = `Could not list tabs: ${error.message}`; $courses.replaceChildren(); }
  finally {
    if (runState) $status.textContent = runState.statusText;
    $refresh.disabled = running;
  }
}
function showConfirmation(tabId, code, variantCodes) {
  $run.hidden = true;
  $confirmTitle.textContent = `Take ${code} to Ready?`;
  $confirmText.textContent = variantCodes.length
    ? `The tool will approve the Master, then update the ${variantCodes.length} selected variant${variantCodes.length === 1 ? '' : 's'} until each one is Ready. You can press Stop at any time.`
    : 'The tool will approve the Master only. No variants will be updated. You can press Stop at any time.';
  pendingRun = {tabId: Number(tabId), code, variantCodes};
  $confirmDialog.showModal();
}
function drawRun() {
  if (!runState) return;
  const hadLog = Boolean($run.querySelector('.run-log'));
  const runLogOpen = hadLog ? Boolean($run.querySelector('.run-log')?.open) : true;
  const total = runState.variants.length;
  const readyCount = runState.variants.filter(item => item.state === 'done').length;
  const failedCount = runState.variants.filter(item => item.state === 'failed').length;
  const completed = readyCount + failedCount;
  const progress = total ? `${completed} of ${total} variants done; ${total - completed} remaining.` : 'Working on the Master Canvas.';
  $runLive.textContent = running ? progress : '';
  const standard = /^Done\. All \d+ variants are ready\.\s*(.*?)\.?$/.exec(runState.message || '');
  const mode = running ? 'working' : runState.dryRun ? 'preview' : runState.ok && !failedCount ? 'done' : 'attention';
  const headline = mode === 'working' ? (total ? `${completed} of ${plural(total, 'variant')} done` : 'Working on the Master Canvas')
    : mode === 'preview' ? 'Preview only'
    : mode === 'done' ? (total > 1 ? `All ${total} variants are ready` : total === 1 ? 'The variant is ready' : 'The Master Canvas is ready')
    : failedCount ? `${failedCount} of ${plural(total, 'variant')} need${failedCount === 1 ? 's' : ''} attention` : 'Run stopped';
  const badge = mode === 'done' ? 'check' : mode === 'attention' ? 'alert' : mode === 'working' ? 'loader' : 'clock';
  const elapsed = `<span data-q="elapsed">${formatElapsed(Date.now() - runState.startedAt)}</span>`;
  const sub = `${escapeHtml(activeCode)} · ${mode === 'working' ? 'Running' : mode === 'preview' ? 'Preview' : mode === 'done' ? 'Finished in' : 'Stopped after'}${mode === 'working' || mode === 'preview' ? ' ·' : ''} ${elapsed}${standard && standard[1] ? ` · ${escapeHtml(standard[1])}` : ''}`;
  const notes = !standard && !running ? `${runState.message ? `<p class="run-message">${escapeHtml(runState.message)}</p>` : ''}${runState.summary ? `<p class="run-summary">${escapeHtml(runState.summary)}</p>` : ''}` : '';
  const result = `<div class="run-result"><span class="run-badge ${mode}">${icon(badge, mode === 'working' ? 'spin' : '')}</span><div class="run-result-copy"><strong class="run-headline">${escapeHtml(headline)}</strong><span class="run-sub">${sub}</span></div>${running ? `<button class="cancel-button" type="button" data-action="stop"${stopping ? ' disabled' : ''}>${stopping ? 'Stopping…' : 'Stop'}</button>` : ''}</div>${notes ? `<div class="run-notes">${notes}</div>` : ''}`;
  const stats = total && !runState.dryRun ? `<div class="run-stats"><div class="run-stat"><span>Ready</span><strong class="stat-ready">${readyCount}</strong></div><div class="run-stat"><span>Need attention</span><strong class="${failedCount ? 'stat-failed' : ''}">${failedCount}</strong></div></div>` : '';
  const variantRows = runState.variants.map(item => `<div class="run-variant ${item.state === 'failed' ? 'failed' : item.state === 'done' ? 'done' : item.state === 'working' ? 'working' : ''}"><span class="run-variant-code">${escapeHtml(item.code)}</span><span class="run-variant-state">${item.state === 'done' ? 'Ready' : item.state === 'failed' ? 'Needs attention' : item.state === 'working' ? 'Working' : 'Queued'}</span>${item.text ? `<small>${escapeHtml(item.text)}</small>` : ''}</div>`).join('');
  const masterState = runState.masterDone ? 'Ready' : runState.masterText ? 'Working' : 'Queued';
  const group = `<div class="run-group"><div class="run-group-head"><span>Master Canvas${total ? ` · ${total} variant${total === 1 ? '' : 's'} found` : ''}</span><span class="run-group-state${runState.masterDone ? ' done' : ''}">${masterState}</span></div>${runState.masterText ? `<small class="run-group-note">${escapeHtml(runState.masterText)}</small>` : ''}${total ? `<div class="run-variant-list">${variantRows}</div>` : ''}</div>`;
  const rows = logRows();
  const shown = runState.logAll ? rows : rows.slice(-LOG_PREVIEW);
  const more = rows.length > LOG_PREVIEW ? `<button class="log-more" type="button" data-action="toggle-log-all">${runState.logAll ? 'Show fewer steps' : `Show all ${runState.log.length} steps`}${icon('chevron', runState.logAll ? 'flip' : '')}</button>` : '';
  const log = runState.log.length ? `<div class="run-log-controls"><details class="run-log"${runLogOpen ? ' open' : ''}><summary>${icon('chevron', 'run-chev')}<span>Run log</span><span class="run-log-count">${runState.log.length} steps</span></summary><ol class="log-steps">${shown.map(logRowHtml).join('')}</ol>${more}</details><button class="copy-log-button" type="button" data-action="copy-log" aria-label="Copy log">${icon('copy')}<span>Copy</span></button></div>` : '';
  $run.innerHTML = `${result}${stats}<div class="run-section">${group}</div>${log}`;
  $run.hidden = false;
}
function applyProgress(progress) {
  if (!progress || !runState) return;
  if (progress.event === 'variants') {
    runState.masterDone = true;
    runState.variants = progress.codes.map(code => ({code, state: 'queued', text: ''}));
    const found = `${progress.codes.length} variant${progress.codes.length === 1 ? '' : 's'} found.`;
    logStep(found, 'info', '', found);
  } else if (progress.event === 'variant-done') {
    let variant = runState.variants.find(item => item.code === progress.code);
    if (!variant) { variant = {code: progress.code}; runState.variants.push(variant); }
    variant.state = progress.ok ? 'done' : 'failed';
    variant.text = progress.ok ? '' : progress.message || '';
    const outcome = progress.ok ? 'Ready' : `Needs attention${progress.message ? ` — ${progress.message}` : ''}`;
    logStep(`${progress.code}: ${outcome}`, progress.ok ? 'done' : 'fail', progress.code, outcome);
  } else if (progress.round) {
    const text = progress.did ? `Completed: ${actionLabel(progress.did)}` : progress.message || (progress.state === 'click-wait' ? 'Waiting for LearnCraft to respond' : '');
    if (text) logStep(`${progress.code || 'Master Canvas'}: ${text}`, progress.did ? 'done' : /wait/i.test(`${progress.state || ''} ${text}`) ? 'wait' : 'info', progress.code || '', text);
    if (progress.queue > 0) {
      let variant = runState.variants.find(item => item.code === progress.code);
      if (!variant) { variant = {code: progress.code, state: 'queued'}; runState.variants.push(variant); }
      if (variant.state !== 'done' && variant.state !== 'failed') { variant.state = 'working'; variant.text = text; }
    } else {
      runState.masterText = text;
    }
  }
  drawRun();
}
function startElapsedTimer() {
  clearInterval(elapsedTimer);
  elapsedTimer = setInterval(() => {
    const elapsed = $run.querySelector('[data-q=elapsed]');
    if (elapsed && runState) elapsed.textContent = formatElapsed(Date.now() - runState.startedAt);
  }, 1000);
}
function finishRun(result, dryRun) {
  if (!runState || runState.completed) return;
  runState.message = result.message || (result.ok ? 'Done.' : 'Stopped.');
  if (dryRun) {
    const planned = Array.isArray(result.planned) ? result.planned : result.planned ? [result.planned] : [];
    runState.masterDone = result.state === 'done';
    runState.masterText = planned.length ? `Would click: ${planned.map(actionLabel).join(' → ')}` : result.message || 'No click is planned.';
    runState.variants = (result.variants || []).map(variant => ({code: typeof variant === 'string' ? variant : variant.code, state: 'queued', text: 'Would be updated'}));
    runState.summary = `Preview only. Nothing was clicked.${runState.variants.length ? ` ${runState.variants.length} variant${runState.variants.length === 1 ? '' : 's'} would be updated.` : ''}`;
  } else {
    const outcomes = result.results || [];
    const ready = outcomes.filter(item => item.ok).length;
    const failed = outcomes.length - ready;
    runState.summary = result.ok
      ? `${ready} variant${ready === 1 ? '' : 's'} ready; ${failed} need attention.`
      : `Run stopped or did not finish. ${ready} variant${ready === 1 ? '' : 's'} ready; ${failed} need attention. Check the course by hand.`;
    if (runState.message) logStep(runState.message, result.ok ? 'done' : 'fail');
  }
  runState.ok = !!result.ok;
  runState.completed = true;
  runState.statusText = `${dryRun ? 'Preview' : 'Run'} ${result.ok ? 'finished' : 'stopped'}: ${result.message || result.state || ''}`;
  running = false;
  stopping = false;
  activeReqId = null;
  clearInterval(elapsedTimer);
  elapsedTimer = null;
  $closeReady.disabled = false;
  renderCourses(cachedRows);
  $status.textContent = runState.statusText;
  $refresh.disabled = false;
  drawRun();
}
function restoreRun(snapshot) {
  if (!snapshot) return;
  activeReqId = snapshot.reqId;
  activeCode = snapshot.code;
  running = !!snapshot.active;
  stopping = false;
  runState = {masterText: '', masterDone: false, variants: [], message: '', summary: '', log: [], logMeta: [], logAll: false, ok: false, replaying: true, startedAt: snapshot.startedAt, dryRun: snapshot.dryRun, completed: false, statusText: ''};
  for (const progress of snapshot.progress || []) applyProgress(progress);
  runState.replaying = false;
  if (snapshot.result) {
    finishRun(snapshot.result, snapshot.dryRun);
    return;
  }
  runState.statusText = `Working on ${activeCode}…`;
  $refresh.disabled = running;
  $closeReady.disabled = running;
  if (running) startElapsedTimer();
  renderCourses(cachedRows);
  $status.textContent = runState.statusText;
  drawRun();
}
async function run(tabId, code, dryRun, variantCodes) {
  if (running) return;
  running = true;
  activeCode = code;
  stopping = false;
  activeReqId = `popup-${Date.now()}-${++requestNumber}`;
  runState = {masterText: '', masterDone: false, variants: [], message: '', summary: '', log: [], logMeta: [], logAll: false, ok: false, replaying: false, startedAt: Date.now(), dryRun, completed: false};
  runState.statusText = dryRun ? `Previewing ${code}…` : `Working on ${code}…`;
  $status.textContent = runState.statusText;
  renderCourses(cachedRows);
  $closeReady.disabled = true;
  $refresh.disabled = true;
  drawRun();
  startElapsedTimer();
  try {
    const result = await request({ns: 'pl-lc-popup', action: 'golive', tabId: Number(tabId), code, reqId: activeReqId, dryRun, closeDone: $closeReady.checked, variantCodes});
    finishRun(result, dryRun);
  } catch (error) {
    runState.message = error.message;
    runState.summary = 'Run did not finish. Check the course by hand.';
    logStep(runState.message, 'fail');
    runState.statusText = `Could not complete the run: ${error.message}`;
    runState.completed = true;
    running = false;
    stopping = false;
    activeReqId = null;
    $closeReady.disabled = false;
    renderCourses(cachedRows);
    $status.textContent = runState.statusText;
    drawRun();
  } finally {
    clearInterval(elapsedTimer);
    elapsedTimer = null;
    $refresh.disabled = false;
  }
}
$courses.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const tabId = Number(button.dataset.tab);
  if (button.dataset.action === 'toggle-variants') {
    if (openVariantPickers.has(tabId)) openVariantPickers.delete(tabId);
    else openVariantPickers.add(tabId);
    renderCourses(cachedRows);
  }
  if (button.dataset.action === 'select-all-variants') {
    excludedVariants.delete(tabId);
    renderCourses(cachedRows);
  }
  if (button.dataset.action === 'clear-variants') {
    const row = cachedRows.find(item => item.tabId === tabId);
    excludedVariants.set(tabId, new Set(row && row.probe && row.probe.variantCodes || []));
    renderCourses(cachedRows);
  }
  if (button.dataset.action === 'confirm') {
    const row = cachedRows.find(item => item.tabId === tabId);
    const excluded = excludedVariants.get(tabId) || new Set();
    const variantCodes = (row && row.probe && row.probe.variantCodes || []).filter(code => !excluded.has(code));
    showConfirmation(tabId, button.dataset.code, variantCodes);
  }
});
$courses.addEventListener('change', event => {
  const input = event.target.closest('input[data-action="variant-choice"]');
  if (!input) return;
  const tabId = Number(input.dataset.tab), excluded = excludedVariants.get(tabId) || new Set();
  if (input.checked) excluded.delete(input.value);
  else excluded.add(input.value);
  excludedVariants.set(tabId, excluded);
  const row = cachedRows.find(item => item.tabId === tabId);
  const codes = row && row.probe && row.probe.variantCodes || [];
  const selectedCount = codes.filter(code => !excluded.has(code)).length;
  const count = $courses.querySelector(`[data-selected-count="${tabId}"]`);
  const summary = $courses.querySelector(`[data-variant-count="${tabId}"]`);
  if (count) count.textContent = `${selectedCount}/${codes.length}`;
  if (summary) summary.textContent = `${selectedCount} of ${codes.length} variants selected`;
});
$confirmDialog.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  if (button.dataset.action === 'cancel-confirm') {
    pendingRun = null;
    $confirmDialog.close();
  }
  if (button.dataset.action === 'start') {
    const selected = pendingRun;
    $confirmDialog.close();
    pendingRun = null;
    if (selected) run(selected.tabId, selected.code, false, selected.variantCodes);
  }
});
$run.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  if (button.dataset.action === 'copy-log') {
    try {
      await navigator.clipboard.writeText(runState.log.join('\n'));
      button.querySelector('span').textContent = 'Copied';
      $status.textContent = 'Run log copied to clipboard.';
    } catch (error) {
      button.querySelector('span').textContent = 'Copy failed';
      button.title = error.message;
      $status.textContent = `Could not copy run log: ${error.message}`;
    }
    return;
  }
  if (button.dataset.action === 'toggle-log-all') {
    runState.logAll = !runState.logAll;
    drawRun();
    return;
  }
  if (button.dataset.action !== 'stop' || !activeReqId) return;
  stopping = true;
  drawRun();
  request({ns: 'pl-lc-popup', action: 'cancel', reqId: activeReqId}).catch(error => {
    stopping = false;
    runState.message = `Could not stop the run: ${error.message}`;
    drawRun();
  });
});
chrome.runtime.onMessage.addListener(message => {
  if (message && message.ns === 'pl-lc-popup-progress' && message.id === activeReqId) applyProgress(message.progress);
  if (message && message.ns === 'pl-lc-popup-finished' && message.id === activeReqId) finishRun(message.result, !!(runState && runState.dryRun));
});
async function initialize() {
  let restoreError = '';
  $closeReady.disabled = true;
  try {
    const stored = await chrome.storage.local.get(CLOSE_READY_KEY);
    if (typeof stored[CLOSE_READY_KEY] === 'boolean') $closeReady.checked = stored[CLOSE_READY_KEY];
  } catch (error) {
    restoreError = `Could not restore this option: ${error.message}`;
  }
  try { restoreRun(await request({ns: 'pl-lc-popup', action: 'get-run'})); }
  catch (error) { restoreError = `${restoreError ? `${restoreError} ` : ''}Could not restore previous run status: ${error.message}`; }
  if (!running) $closeReady.disabled = false;
  await refresh(false, true);
  if (restoreError) $status.textContent = restoreError;
}
$refresh.addEventListener('click', () => refresh(true));
$closeReady.addEventListener('change', async () => {
  try { await chrome.storage.local.set({[CLOSE_READY_KEY]: $closeReady.checked}); }
  catch (error) { $status.textContent = `Could not save this option: ${error.message}`; }
});
initialize();
