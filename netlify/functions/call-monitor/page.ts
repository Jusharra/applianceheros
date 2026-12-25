// The dashboard page. Everything from CallFire is added with textContent, never as HTML.
const css = `
:root { --bg:#f8fafc; --card:#fff; --ink:#0f172a; --muted:#526077; --line:#e2e8f0; --brand:#1B3A6B; --good:#166534; --bad:#b91c1c; }
* { box-sizing:border-box; }
[hidden] { display:none !important; }
body { margin:0; background:var(--bg); color:var(--ink); font:15px/1.5 Inter,system-ui,sans-serif; }
header { background:var(--brand); color:#fff; }
.wrap { max-width:1120px; margin:0 auto; padding:16px; }
header .wrap { display:flex; flex-wrap:wrap; gap:4px 16px; align-items:baseline; justify-content:space-between; }
h1 { font-size:20px; margin:0; }
h2 { font-size:17px; margin:28px 0 10px; }
.filters { display:flex; flex-wrap:wrap; gap:12px; align-items:end; }
label { display:grid; gap:4px; font-size:13px; font-weight:600; color:var(--muted); min-width:0; }
select, button { font:inherit; min-height:44px; max-width:100%; padding:8px 12px; border:1px solid #94a3b8; border-radius:8px; background:#fff; color:var(--ink); }
button { cursor:pointer; font-weight:600; }
button:disabled { opacity:.6; cursor:default; }
:focus-visible { outline:3px solid #F97316; outline-offset:2px; }
.tiles { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; margin:20px 0 0; }
.tile { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:14px 16px; }
.tile dt { font-size:13px; color:var(--muted); }
.tile dd { margin:0; font-size:28px; font-weight:700; }
.table { overflow-x:auto; background:var(--card); border:1px solid var(--line); border-radius:12px; }
table { width:100%; border-collapse:collapse; }
th, td { text-align:left; padding:10px 14px; border-bottom:1px solid var(--line); vertical-align:top; }
tbody tr:last-child td { border-bottom:0; }
th { font-size:13px; color:var(--muted); white-space:nowrap; }
.num { text-align:right; font-variant-numeric:tabular-nums; }
.sub { display:block; font-size:13px; color:var(--muted); }
.nowrap { white-space:nowrap; }
.connected, .answered { color:var(--good); font-weight:600; }
.missed { color:var(--bad); font-weight:600; }
td a { color:var(--brand); }
audio { height:36px; width:240px; }
.note { padding:12px 16px; border-radius:10px; background:#fff7ed; border:1px solid #fdba74; margin:16px 0 0; }
.empty { padding:24px 16px; color:var(--muted); margin:0; }
@media (max-width:700px) {
  thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
  table, tbody, tr, td { display:block; }
  tr { padding:10px 14px; border-bottom:1px solid var(--line); }
  tbody tr:last-child { border-bottom:0; }
  td, .num { border:0; padding:3px 0; text-align:left; display:flex; justify-content:space-between; gap:16px; }
  td::before { content:attr(data-label); color:var(--muted); font-size:13px; flex:none; }
  td > div { text-align:right; min-width:0; }
  td:empty { display:none; }
  audio { width:200px; }
}
`

const js = `
const OUTCOMES = {
  connected: ['✓', 'Connected'],
  answered: ['✓', 'Answered'],
  voicemail: ['✉', 'Voicemail'],
  missed: ['✕', 'Missed'],
  in_progress: ['…', 'In progress'],
  other: ['–', 'Other'],
};
const $ = (id) => document.getElementById(id);
let data = null;
let loading = false;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function phone(number) {
  const m = /^\\+?1?(\\d{3})(\\d{3})(\\d{4})$/.exec(number || '');
  return m ? '(' + m[1] + ') ' + m[2] + '-' + m[3] : number || 'Unknown';
}
function length(seconds) {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  return h ? h + 'h ' + m + 'm' : m ? m + 'm ' + (s % 60) + 's' : s + 's';
}
function cell(row, label, content, className) {
  const td = el('td', undefined, className);
  td.dataset.label = label;
  const box = el('div');
  for (const part of [].concat(content)) box.append(part);
  td.append(box);
  row.append(td);
}
const count = (calls, outcome) => calls.filter((c) => c.outcome === outcome).length;

function render() {
  const names = new Map(data.numbers.map((n) => [n.number, n]));
  const wantedNumber = $('number').value;
  const wantedOutcome = $('outcome').value;
  const onNumber = data.calls.filter((c) => !wantedNumber || c.to === wantedNumber);
  const calls = onNumber.filter((c) => !wantedOutcome || c.outcome === wantedOutcome);

  $('t-calls').textContent = onNumber.length;
  $('t-connected').textContent = count(onNumber, 'connected') + count(onNumber, 'answered');
  $('t-missed').textContent = count(onNumber, 'missed');
  $('t-voicemail').textContent = count(onNumber, 'voicemail');
  $('t-callers').textContent = new Set(onNumber.map((c) => c.from)).size;

  const callRows = calls.map((c) => {
    const row = el('tr');
    const when = c.time ? new Date(c.time) : null;
    cell(row, 'When', when ? when.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Unknown', 'nowrap');
    let from = el('span', phone(c.from));
    if (/^\\+?\\d{10,15}$/.test(c.from)) {
      from = el('a', phone(c.from));
      from.href = 'tel:+' + c.from.replace('+', '');
    }
    cell(row, 'Caller', c.callerName ? [from, el('span', c.callerName, 'sub')] : from, 'nowrap');
    const name = names.get(c.to) && names.get(c.to).name;
    cell(row, 'Number called', name ? [name, el('span', phone(c.to), 'sub')] : phone(c.to));
    const [icon, text] = OUTCOMES[c.outcome];
    const outcome = el('span', icon + ' ' + text, c.outcome);
    outcome.title = 'CallFire result: ' + (c.result || 'none');
    cell(row, 'Outcome', c.outcome === 'other' && c.result ? [outcome, el('span', c.result, 'sub')] : outcome, 'nowrap');
    cell(row, 'Length', length(c.seconds), 'num nowrap');
    const players = c.recordings.map((r) => {
      const audio = el('audio');
      audio.controls = true;
      audio.preload = 'none';
      audio.src = '/call-monitor/recordings/' + r.id;
      audio.setAttribute('aria-label', 'Recording of call from ' + phone(c.from));
      return audio;
    });
    if (players.length) cell(row, 'Recording', players); else row.append(el('td'));
    return row;
  });
  $('calls').replaceChildren(...callRows);
  $('calls-table').hidden = !calls.length;
  $('calls-empty').hidden = !!calls.length;

  $('numbers').replaceChildren(...data.numbers.map((n) => {
    const own = data.calls.filter((c) => c.to === n.number);
    const row = el('tr');
    cell(row, 'Number', n.name ? [n.name, el('span', phone(n.number), 'sub')] : phone(n.number));
    cell(row, 'Forwards to', n.forwardsTo.length ? n.forwardsTo.map(phone).join(', ') : 'Not set');
    cell(row, 'Recording', n.recorded ? 'On' : 'Off');
    cell(row, 'Calls', String(own.length), 'num');
    cell(row, 'Connected', String(count(own, 'connected') + count(own, 'answered')), 'num');
    cell(row, 'Missed', String(count(own, 'missed')), 'num');
    cell(row, 'Total call time', length(own.reduce((sum, c) => sum + c.seconds, 0)), 'num nowrap');
    return row;
  }));
  $('numbers-table').hidden = !data.numbers.length;
  $('numbers-empty').hidden = !!data.numbers.length;
}

function fillNumbers() {
  const select = $('number');
  const current = select.value;
  const known = new Map(data.numbers.map((n) => [n.number, n.name]));
  for (const c of data.calls) if (c.to && !known.has(c.to)) known.set(c.to, '');
  select.replaceChildren(new Option('All numbers', ''), ...[...known].map(([number, name]) =>
    new Option(name ? name + ' · ' + phone(number) : phone(number), number)));
  if (known.has(current)) select.value = current;
}

async function load() {
  if (loading) return;
  loading = true;
  $('refresh').disabled = true;
  $('status').textContent = 'Loading…';
  const days = $('days').value;
  try {
    const res = await fetch('/call-monitor/data?days=' + days);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'The calls could not be loaded (' + res.status + ').');
    data = body;
    $('note').hidden = !body.truncated;
    $('note').textContent = 'There were more calls than this page can load. Pick a shorter period to see totals that cover every call.';
    fillNumbers();
    render();
    $('content').hidden = false;
    $('status').textContent = 'Updated ' + new Date(body.updatedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch (error) {
    $('note').hidden = false;
    $('note').textContent = error.message;
    $('status').textContent = data ? 'Not updated' : '';
  } finally {
    loading = false;
    $('refresh').disabled = false;
  }
  if ($('days').value !== days) load();
}

$('days').addEventListener('change', load);
$('refresh').addEventListener('click', load);
$('number').addEventListener('change', render);
$('outcome').addEventListener('change', render);
// Keep an open tab current, but never cut off a recording that is playing.
setInterval(() => {
  const playing = [...document.querySelectorAll('audio')].some((a) => !a.paused);
  if (!document.hidden && !playing) load();
}, 120000);
load();
`

export const renderPage = (nonce: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Call monitor | Appliance Hero's</title>
<link rel="icon" type="image/jpeg" href="/main-logo.jpg">
<style nonce="${nonce}">${css}</style>
</head>
<body>
<header><div class="wrap"><h1>Call monitor</h1><span id="status" role="status"></span></div></header>
<main class="wrap">
  <div class="filters">
    <label>Period <select id="days">
      <option value="1">Last 24 hours</option>
      <option value="7" selected>Last 7 days</option>
      <option value="30">Last 30 days</option>
      <option value="90">Last 90 days</option>
    </select></label>
    <label>Number called <select id="number"><option value="">All numbers</option></select></label>
    <label>Outcome <select id="outcome">
      <option value="">All outcomes</option>
      <option value="connected">Connected</option>
      <option value="answered">Answered</option>
      <option value="missed">Missed</option>
      <option value="voicemail">Voicemail</option>
    </select></label>
    <button id="refresh" type="button">Refresh</button>
  </div>
  <p id="note" class="note" role="alert" hidden></p>
  <div id="content" hidden>
    <dl class="tiles">
      <div class="tile"><dt>Calls</dt><dd id="t-calls"></dd></div>
      <div class="tile"><dt>Connected or answered</dt><dd id="t-connected"></dd></div>
      <div class="tile"><dt>Missed</dt><dd id="t-missed"></dd></div>
      <div class="tile"><dt>Voicemail</dt><dd id="t-voicemail"></dd></div>
      <div class="tile"><dt>Different callers</dt><dd id="t-callers"></dd></div>
    </dl>
    <h2>Calls</h2>
    <div class="table">
      <table id="calls-table"><thead><tr><th>When</th><th>Caller</th><th>Number called</th><th>Outcome</th><th class="num">Length</th><th>Recording</th></tr></thead><tbody id="calls"></tbody></table>
      <p id="calls-empty" class="empty">No calls match these filters.</p>
    </div>
    <h2>Your CallFire numbers</h2>
    <div class="table">
      <table id="numbers-table"><thead><tr><th>Number</th><th>Forwards to</th><th>Recording</th><th class="num">Calls</th><th class="num">Connected</th><th class="num">Missed</th><th class="num">Total call time</th></tr></thead><tbody id="numbers"></tbody></table>
      <p id="numbers-empty" class="empty">This CallFire account has no numbers yet.</p>
    </div>
  </div>
</main>
<script nonce="${nonce}">${js}</script>
</body>
</html>`
