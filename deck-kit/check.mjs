// Deck kit check. Headless Chrome over CDP, no dependencies (Node 22 global WebSocket).
//
//   node deck-kit/check.mjs <deck.html> [--shots <dir>]
//
// Serves the repo root on a free port, opens the deck, and fails on anything in
// presentation.md §13.9 item 1: structure (kinds, movements in order, Arrive first
// and Ask last, five room slides or fewer, four beats or fewer, statement length),
// the independence sentence wherever the lockup appears, type under the floors,
// content outside the stage or into the rail band, token drift from tokens.css,
// and console errors. Then it walks the deck with real key presses in five modes:
// motion, reduced motion, GSAP blocked, no script, and a 390px phone.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, relative, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const args = process.argv.slice(2);
const deckArg = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--shots');
if (!deckArg) { console.error('usage: node deck-kit/check.mjs <deck.html> [--shots <dir>]'); process.exit(2); }
const DECK = resolve(deckArg);
const SHOTS = args.includes('--shots') ? resolve(args[args.indexOf('--shots') + 1]) : null;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SENTENCE = 'GDG on Campus Riverside City College is an independent group; our activities and the opinions expressed here should in no way be linked to Google, the corporation.';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const fails = [], passes = [];
const fail = (m) => { fails.push(m); console.log('  FAIL ' + m); };
const pass = (m) => { passes.push(m); console.log('  ok   ' + m); };
const check = (cond, m) => (cond ? pass(m) : fail(m));

// ---------- Token drift: every custom property deck.css shares with tokens.css must match.
function props(css, selector) {
  const out = {};
  const re = new RegExp(selector.replace(/[[\]().*+?^$|\\]/g, '\\$&') + '\\s*\\{([^}]*)\\}', 'g');
  let m;
  while ((m = re.exec(css))) for (const d of m[1].matchAll(/(--rcc-[\w-]+)\s*:\s*([^;]+);/g)) out[d[1]] = d[2].trim().replace(/\s+/g, ' ');
  return out;
}
console.log('tokens');
{
  const kit = readFileSync(join(HERE, 'deck.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const src = readFileSync(join(ROOT, 'docs/04-brand/design-system/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const sel of [':root', ':root[data-theme="dark"]']) {
    const a = props(kit, sel), b = props(src, sel);
    const shared = Object.keys(a).filter((k) => k in b);
    const drift = shared.filter((k) => a[k] !== b[k]);
    check(shared.length > 10 && !drift.length, `${sel}: ${shared.length} shared tokens, ${drift.length} drifted${drift.length ? ' (' + drift.map((k) => `${k} ${a[k]} vs ${b[k]}`).join(', ') + ')' : ''}`);
  }
}

// ---------- A static server over the repo root.
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp4': 'video/mp4', '.json': 'application/json' };
const server = createServer((req, res) => {
  const p = resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(ROOT) || !existsSync(p) || statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${server.address().port}/${relative(ROOT, DECK).split('\\').join('/')}`;

// ---------- Chrome.
const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, ['--headless=new', '--use-mock-keychain', '--password-store=basic', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'deck-cdp-'))}`,
  '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch { await sleep(200); }
}
if (!target) { console.error('Chrome did not start'); process.exit(2); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0; const pending = new Map(); const events = [];
ws.addEventListener('message', (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); } else events.push(msg);
});
const send = (method, params = {}) => new Promise((ok, no) => {
  const n = ++seq; pending.set(n, (msg) => (msg.error ? no(new Error(method + ': ' + msg.error.message)) : ok(msg.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const evaluate = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || JSON.stringify(r.exceptionDetails));
  return r.result.value;
};
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
// Headless Chrome marks a page hidden after a real key event unless it is the
// front tab, and a hidden page gets no animation frames. Without these two
// lines every tween freezes and the next press fast-forwards it, so a walk can
// pass with no animation having run at all (found 2026-09-21).
await send('Page.bringToFront');
await send('Emulation.setFocusEmulationEnabled', { enabled: true });

async function load({ w = 1920, h = 1080, reduce = false, js = true, block = [] } = {}) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
  await send('Emulation.setScriptExecutionDisabled', { value: !js });
  await send('Network.setBlockedURLs', { urls: block });
  events.length = 0;
  await send('Page.navigate', { url: URL0 + '?fresh=' + Date.now() });
  for (let i = 0; i < 80; i++) { await sleep(100); try { if ((await evaluate('document.readyState')) === 'complete') break; } catch {} }
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(js ? 2600 : 400);          // the cover entrance runs about two seconds
}
function errors() {
  return events.filter((e) => (e.method === 'Runtime.exceptionThrown') || (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error'))
    .map((e) => e.params.exceptionDetails?.exception?.description || e.params.args?.map((a) => a.value).join(' ') || 'error');
}
// A typed key is one keyDown carrying its text, then keyUp. No nativeVirtualKeyCode: those are platform
// codes (macOS Space is 49, not 32), and a wrong one can leave a native key held down, repeating.
async function key(k, code, vk) {
  const base = { key: k, code, windowsVirtualKeyCode: vk };
  await send('Input.dispatchKeyEvent', k.length === 1 ? { type: 'keyDown', text: k, unmodifiedText: k, ...base } : { type: 'rawKeyDown', ...base });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}
const KEYS = { right: ['ArrowRight', 'ArrowRight', 39], left: ['ArrowLeft', 'ArrowLeft', 37], home: ['Home', 'Home', 36], end: ['End', 'End', 35], five: ['5', 'Digit5', 53], t: ['t', 'KeyT', 84], c: ['c', 'KeyC', 67], a: ['a', 'KeyA', 65], escape: ['Escape', 'Escape', 27] };
const press = (name) => key(...KEYS[name]);
async function settle() { for (let i = 0; i < 60; i++) { if (!(await evaluate('window.__deck && window.__deck.state().busy'))) return; await sleep(50); } }
async function shot(name) {
  if (!SHOTS) return;
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64'));
}

// ---------- Scaffold: a deck made by new-deck.sh keeps its fill markers until a person decides.
console.log('scaffold');
{
  const src = readFileSync(DECK, 'utf8');
  const fills = src.match(/<!--\s*fill:[^>]*-->/g) || [];
  const tokens = src.match(/@@[A-Z_]+@@/g) || [];
  check(!fills.length, `no fill markers left (${fills.length})${fills.length ? ': first is ' + fills[0].slice(0, 70) : ''}`);
  check(!tokens.length, `no template tokens left (${tokens.length})${tokens.length ? ': ' + tokens.slice(0, 3).join(' ') : ''}`);
  const tbd = (src.match(/\[TBD[^\]]*\]/g) || []).length;
  if (tbd) console.log(`  note ${tbd} [TBD] marker(s), informational`);
}

// ---------- Structure, read from the live deck.
console.log('structure');
await load();
const info = await evaluate(`(() => {
  const S = ${JSON.stringify(SENTENCE)};
  const slides = [...document.querySelectorAll('.deck > .slide')];
  return slides.map((s, i) => ({
    i, kind: s.getAttribute('data-kind'), move: s.getAttribute('data-move'), room: s.hasAttribute('data-room'),
    beats: s.querySelectorAll('.beats > li').length,
    // Every press a slide takes, on any archetype: what the presenter view counts.
    presses: s.querySelectorAll('[data-beat]').length,
    words: s.getAttribute('data-kind') === 'statement' ? (s.querySelector('h2')?.textContent.trim().split(/\\s+/).length || 0) : 0,
    versions: s.querySelectorAll('.compress-src > li').length,
    timer: +s.getAttribute('data-timer') || 0,
    lockup: !!s.querySelector('img[src*="gdg-on-campus"]'),
    sentence: [...s.querySelectorAll('.notice')].some((n) => n.textContent.replace(/\\s+/g, ' ').trim() === S),
    // A photo the club took (figure data-source="club") credits the club in words;
    // anything fetched credits its author with a link to the source.
    demos: [...s.querySelectorAll('.device iframe')].map((f) => ({
      src: f.getAttribute('src') || '', title: (f.getAttribute('title') || '').trim(),
      open: !!s.querySelector('.demo__open[href="' + (f.getAttribute('src') || '') + '"]'),
    })),
    imgs: [...s.querySelectorAll('.photo img, .photo video, .grid img, .grid video')].map((im) => {
      const fig = im.closest('.photo') || s, own = !!im.closest('[data-source]'), v = im.tagName === 'VIDEO';
      return { src: im.getAttribute('src'), video: v, alt: (v ? im.getAttribute('aria-label') : im.getAttribute('alt')) || '', wh: im.hasAttribute('width') && im.hasAttribute('height'),
        quiet: !v || (im.hasAttribute('muted') && im.hasAttribute('loop') && im.hasAttribute('playsinline') && !im.hasAttribute('autoplay') && !!im.getAttribute('poster')),
        credit: own ? !!(fig.querySelector('.credit') && fig.querySelector('.credit').textContent.trim()) : !!fig.querySelector('.credit a[href^="http"]') };
    }),
  }));
})()`);
const KINDS = ['cover', 'statement', 'contrast', 'beats', 'card', 'compress', 'figure', 'clock', 'rail', 'photo', 'grid', 'demo', 'scene', 'ask', 'frame'];
const MOVES = ['arrive', 'tension', 'work', 'turn', 'ask'];
check(info.every((s) => KINDS.includes(s.kind)), `every slide has a known data-kind (${info.length} slides)`);
check(info.every((s) => MOVES.includes(s.move)), 'every slide has a known data-move');
check(info.every((s, i) => i === 0 || MOVES.indexOf(s.move) >= MOVES.indexOf(info[i - 1].move)), 'movements never go backwards');
check(info[0].move === 'arrive' && info[info.length - 1].move === 'ask', 'opens in arrive and ends in ask');
const rooms = info.filter((s) => s.room).length;
check(rooms <= 5, `room mode has ${rooms} slides (five or fewer, Law 2)`);
check(info.every((s) => s.kind !== 'beats' || s.beats <= 4), 'every beats slide has four items or fewer');
check(info.every((s) => s.kind !== 'statement' || s.words <= 14), 'every statement is fourteen words or fewer');
check(info.every((s) => s.kind !== 'compress' || (s.versions >= 2 && s.versions <= 4)), 'every compress has two to four versions');
check(info.every((s) => s.kind !== 'clock' || s.timer > 0), 'every clock slide has a data-timer');
check(!(info[0].kind === 'cover' && info[1] && info[1].kind === 'rail'), 'the slide after the cover is not a rail slide (the Step lies down onto the chrome rail, which that slide hides)');
const first = info[0], last = info[info.length - 1];
check(!first.lockup || first.sentence, 'cover: the lockup carries the independence sentence, verbatim');
check(!last.lockup || last.sentence, 'last slide: the lockup carries the independence sentence, verbatim');
check(first.sentence && last.sentence, 'the independence sentence is on the first and last slide');
const demos = info.flatMap((s) => s.demos.map((d) => ({ ...d, i: s.i + 1, kind: s.kind })));
if (info.some((s) => s.kind === 'demo')) {
  check(info.every((s) => s.kind !== 'demo' || s.demos.length === 1), 'every demo slide holds exactly one phone');
  check(demos.every((d) => d.kind === 'demo'), 'phones appear only on demo slides');
  check(demos.every((d) => /^https:\/\//.test(d.src) && d.title && !/\[TBD/.test(d.title)), 'every phone loads an https URL and has a real title');
  check(demos.every((d) => d.open), 'every phone has a .demo__open link to the same URL, for the stack and for a dead embed');
}
const imgs = info.flatMap((s) => s.imgs.map((m) => ({ ...m, i: s.i + 1 })));
if (imgs.length) {
  check(imgs.every((m) => m.alt.trim() && !/\[TBD/.test(m.alt)), `every photo has real alt text${imgs.filter((m) => !m.alt.trim() || /\[TBD/.test(m.alt)).map((m) => ' (slide ' + m.i + ')').join('')}`);
  check(imgs.every((m) => m.wh), 'every photo has width and height');
  check(imgs.every((m) => m.credit), `every photo shows a linked credit on its slide${imgs.filter((m) => !m.credit).map((m) => ' (slide ' + m.i + ' ' + m.src + ')').join('')}`);
  const sizes = await Promise.all(imgs.map((m) => fetch(new URL(m.src, URL0)).then((r) => r.arrayBuffer()).then((b) => b.byteLength).catch(() => 0)));
  check(sizes.every((b, k) => b > 0 && b < (imgs[k].video ? 1000 : 700) * 1024), `every photo loads and is under 700 KB, every clip under 1000 KB (largest ${Math.round(Math.max(...sizes) / 1024)} KB)`);
  if (imgs.some((m) => m.video)) check(imgs.every((m) => m.quiet), 'every clip is muted, loops, plays inline, has a poster, and has no autoplay attribute (the engine plays it on its slide)');
}

// ---------- Floors and overflow, on every slide with every beat showing.
console.log('floors and overflow (1920 x 1080, every beat revealed)');
const layout = await evaluate(`(() => {
  const deck = document.querySelector('.deck'), u = deck.clientWidth / 1920, dr = deck.getBoundingClientRect();
  const slides = [...deck.querySelectorAll(':scope > .slide')], out = [];
  // A frame slide (library/README.md) has its own mono labels; they keep the ledger floor.
  const LEDGER = '.eyebrow, .label, .ledger, .counter, .compress__unit, .rung__label small, .rung__here, .credit, .hl-key, '
    + '.slide[data-kind="frame"] :is(.ed-kicker, .ed-byline, .ed-num, .ed-toc__d, .po-label, .po-gantt__head, .po-key, .po-bar, .po-stripes i, .st-card__d, .st-sticker, .st-stamp, figcaption, .ed-table th)';
  slides.forEach((s, i) => {
    slides.forEach((o) => o.classList.toggle('is-current', o === s));
    s.querySelectorAll('[data-beat]').forEach((b) => b.classList.remove('is-pending'));
    const low = [], outside = [], band = [], over = [];
    // What is visible: a tour's picture is clipped by its frame (a document-mode
    // window shows part of a tall page), so measure the frame, not the whole picture.
    const seen = (el) => { const r = el.getBoundingClientRect(), f = el.closest('.tour'); if (!f) return r; const c = f.getBoundingClientRect();
      const x0 = Math.max(r.left, c.left), y0 = Math.max(r.top, c.top), x1 = Math.min(r.right, c.right), y1 = Math.min(r.bottom, c.bottom);
      return { left: x0, top: y0, right: x1, bottom: y1, width: Math.max(0, x1 - x0), height: Math.max(0, y1 - y0) }; };
    const photos = [...s.querySelectorAll('.photo img, .photo video, .grid img, .grid video')].map(seen);
    for (const el of s.querySelectorAll('*')) {
      // SVG is skipped except inside the semester diagram, whose labels are real content.
      const inSvg = !!el.closest('svg');
      // A demo phone's screen is the app at phone scale, drawn like a picture; its frame is still measured.
      if (el.closest('.notes, .visually-hidden, .compress-src, .rung-src, .device__screen') || (inSvg && !el.closest('.rung')) || getComputedStyle(el).visibility === 'hidden') continue;
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
      if (own) {
        // SVG text is already in stage units; HTML text is in CSS pixels. Labels inside
        // the semester diagram may use the 32px ledger floor (presentation.md §13.3).
        const fs = parseFloat(getComputedStyle(el).fontSize) / (inSvg ? 1 : u);
        const min = el.closest('h1, h2') ? 72 : el.closest(LEDGER) || el.closest('.rung') ? 32 : 40;
        const cut = el.closest('.compress__line');   // tokens being cut are shrinking on purpose
        if (!cut && fs < min - 0.5) low.push((el.getAttribute('class') || el.tagName) + ' ' + fs.toFixed(0) + ' < ' + min);
      }
      if (own && photos.length) {
        const tr = el.getBoundingClientRect();
        if (photos.some((p) => tr.left < p.right && tr.right > p.left && tr.top < p.bottom && tr.bottom > p.top)) over.push(el.getAttribute('class') || el.tagName);
      }
      // Boxes (tiles, panels, rows, ledger cards) are measured too: a card's fill can
      // run into the rail band while every word inside it clears it.
      if (!own && !el.matches('img, video, .card, .qr__tile, .clock__rail, .compress__bar, .cover__step, .device, .box, .ledger-rows')) continue;
      // A bleeding photo runs off the stage edge on purpose (decision log, 2026-09-24).
      if (el.matches('.slide[data-kind="photo"]:not([data-layout^="framed"]) .photo :is(img, video)')) continue;
      const r = seen(el);
      if (!r.width || !r.height) continue;
      const y1 = (r.bottom - dr.top) / u, x1 = (r.right - dr.left) / u, y0 = (r.top - dr.top) / u, x0 = (r.left - dr.left) / u;
      if (x0 < 95 || x1 > 1825 || y0 < 40 || y1 > 1040) outside.push((el.getAttribute('class') || el.tagName) + ' [' + x0.toFixed(0) + ',' + y0.toFixed(0) + ' ' + x1.toFixed(0) + ',' + y1.toFixed(0) + ']');
      // The rail steps aside on a rail slide, so that slide may use the band.
      if (s.dataset.kind !== 'cover' && s.dataset.kind !== 'rail' && y1 > 960) band.push((el.getAttribute('class') || el.tagName) + ' bottom ' + y1.toFixed(0));
    }
    out.push({ i, kind: s.dataset.kind, low, outside, band, over });
  });
  return out;
})()`);
layout.forEach((s) => {
  check(!s.low.length, `slide ${s.i + 1} (${s.kind}): type at or above the floors${s.low.length ? ': ' + s.low.slice(0, 3).join('; ') : ''}`);
  check(!s.outside.length, `slide ${s.i + 1} (${s.kind}): inside the stage margins${s.outside.length ? ': ' + s.outside.slice(0, 3).join('; ') : ''}`);
  check(!s.band.length, `slide ${s.i + 1} (${s.kind}): clear of the rail band${s.band.length ? ': ' + s.band.slice(0, 3).join('; ') : ''}`);
  if (s.over.length) fail(`slide ${s.i + 1} (${s.kind}): no text over a photo: ${s.over.slice(0, 3).join('; ')}`);
});

// ---------- Walk the deck with real key presses, in each mode.
async function walk(label, opts, expect) {
  console.log(label);
  await load(opts);
  if (!opts.js && opts.js !== undefined) {
    const n = await evaluate('[...document.querySelectorAll(".deck > .slide")].filter((s) => s.getBoundingClientRect().height > 0).length');
    check(n === info.length, `no script: all ${info.length} slides render as a readable stack (${n})`);
    await shot(label.replace(/\W+/g, '-') + '-stack');
    check(!errors().length, 'no console errors');
    return;
  }
  const st0 = await evaluate('__deck.state()');
  check(st0.presenting === expect.presenting, `presenting: ${st0.presenting}`);
  if (!expect.presenting) {
    const hidden = await evaluate('[...document.querySelectorAll("[data-beat]")].filter((b) => getComputedStyle(b).visibility === "hidden").length');
    check(hidden === 0, 'stacked: every beat is showing');
    await shot(label.replace(/\W+/g, '-') + '-stack');
    check(!errors().length, `no console errors${errors().length ? ': ' + errors()[0] : ''}`);
    return;
  }
  check(st0.gsap === expect.gsap, `GSAP loaded: ${st0.gsap}`);
  await shot(label.replace(/\W+/g, '-') + '-00');
  if (expect.midflight && info[0].kind === 'cover') {
    // Sample the opening move mid-flight: the Step must be caught lying down, not jumping.
    await press('right'); await sleep(380);
    const mid = await evaluate('__deck.state()');
    check(mid.busy && mid.rail.t > 0.05 && mid.rail.t < 0.98, `the Step lies down over time (t = ${mid.rail.t.toFixed(2)} at 380 ms)`);
    await shot(label.replace(/\W+/g, '-') + '-open-mid');
    await settle();
    await press('left'); await settle();
  }
  const seen = [], total = (await evaluate('__deck.slides')).reduce((a, s) => a + 1 + s.beats, 0);
  for (let k = 0; k < total + 2; k++) {
    await press('right'); await settle();
    const st = await evaluate('__deck.state()');
    seen.push(st.last);
    if (SHOTS && expect.shots) await shot(label.replace(/\W+/g, '-') + '-' + String(k + 1).padStart(2, '0'));
  }
  const end = await evaluate('__deck.state()');
  check(end.i === info.length - 1 && end.pos === end.count - 1, `ArrowRight x${total + 2} reaches the last slide (${end.i + 1}/${info.length})`);
  check(Math.abs(end.rail.frac - 1) < 1e-6 && end.rail.t === 1, 'the rail closes on the last slide');
  if (expect.kinds) {
    for (const k of expect.kinds) check(seen.some((s) => s.startsWith(k)), `derived a ${k} transition`);
  }
  if (expect.onlyCut) check(seen.every((s) => s.startsWith('cut')), `every transition was a cut (${[...new Set(seen)].join(', ')})`);
  // Back to the start with real presses: every step lands, nothing sticks.
  for (let k = 0; k < total + 2; k++) { await press('left'); await settle(); }
  const back = await evaluate('__deck.state()');
  check(back.i === 0 && back.b === 0, 'ArrowLeft all the way back lands on slide 1, beat 0');
  if (expect.presenting && info[0].kind === 'cover') check(back.rail.t === 0 && back.rail.draw === 1, 'back on the cover, the rail is folded back into the Step');
  // A burst of presses faster than any transition: every press has to count.
  const plan = await evaluate('__deck.slides');
  let ei = 0, eb = 0;
  for (let k = 0; k < 6; k++) { if (eb < plan[ei].beats) eb++; else if (ei + 1 < plan.length) { ei++; eb = 0; } }
  for (let k = 0; k < 6; k++) await press('right');
  await settle();
  const burst = await evaluate('__deck.state()');
  check(!burst.busy && burst.i === ei && burst.b === eb, `six presses in a burst land exactly six steps on (slide ${burst.i + 1} beat ${burst.b}, expected slide ${ei + 1} beat ${eb})`);
  // Room mode.
  await press('home'); await settle(); await press('five'); await settle();
  const room = await evaluate('__deck.state()');
  check(room.room && room.count === rooms, `room mode shows ${rooms} slides (${room.count})`);
  for (let k = 0; k < 8; k++) { await press('right'); await settle(); }
  const rs = await evaluate('__deck.state()');
  check(rs.last.startsWith('cut'), 'room mode transitions are cuts');
  await press('five'); await settle();
  // Enter on a focused QR link belongs to the link, not the deck. Every slide
  // with a QR gets the test (the cover may carry one as well as the ask).
  if (expect.presenting) {
    const qrSlides = await evaluate(`[...document.querySelectorAll('.deck > .slide')].map((s, i) => s.querySelector('a.qr') ? i : -1).filter((i) => i >= 0)`);
    for (const qi of qrSlides) {
      // Go to the slide that holds the link: a hidden slide's link cannot take focus.
      // The hash can already read the target while the deck sits elsewhere (it is
      // written with replaceState), so clear it first, then wait until the deck lands.
      for (let tries = 0; tries < 3 && (await evaluate('__deck.state().i')) !== qi; tries++) {
        await evaluate(`location.hash = '#0'`); await sleep(120);
        await evaluate(`location.hash = '#${qi + 1}'`);
        for (let w = 0; w < 60 && (await evaluate('__deck.state().i')) !== qi; w++) await sleep(50);
      }
      await sleep(250); await settle();
      const before = (await evaluate('__deck.state()')).i;
      if (before !== qi) fail(`slide ${qi + 1}: the deck never reached the QR slide (on ${before + 1})`);
      await evaluate(`(() => { window.__qrClicked = false; const a = document.querySelectorAll('.deck > .slide')[${qi}].querySelector('a.qr'); a.addEventListener('click', (e) => { e.preventDefault(); window.__qrClicked = true; }, { once: true }); a.focus(); })()`);
      const focused = await evaluate(`document.activeElement === document.querySelectorAll('.deck > .slide')[${qi}].querySelector('a.qr')`);
      await key('Enter', 'Enter', 13); await settle();
      const after = await evaluate('({ i: __deck.state().i, clicked: !!window.__qrClicked })');
      check(focused && after.clicked && after.i === before, `slide ${qi + 1}: Enter on the focused QR link follows the link and does not move the deck (focused ${focused}, clicked ${after.clicked}${focused ? '' : ', focus on ' + (await evaluate('document.activeElement ? document.activeElement.tagName : "none"')) + ', on slide ' + (before + 1) + ', hash ' + (await evaluate('location.hash')) + ', link visibility ' + (await evaluate(`getComputedStyle(document.querySelectorAll('.deck > .slide')[${qi}].querySelector('a.qr')).visibility`))})`);
    }
  }
  check(!errors().length, `no console errors${errors().length ? ': ' + errors()[0] : ''}`);
}

await walk('motion (GSAP, 1920 x 1080)', { w: 1920, h: 1080 }, { presenting: true, gsap: true, kinds: ['unfold', 'ascend', 'turn', 'hold'], shots: true, midflight: true });
await walk('reduced motion', { w: 1440, h: 900, reduce: true }, { presenting: true, gsap: true, onlyCut: true });
await walk('GSAP blocked (offline fallback)', { w: 1280, h: 800, block: ['*cdnjs.cloudflare.com*'] }, { presenting: true, gsap: false });
await walk('no script', { w: 1280, h: 800, js: false }, {});
await walk('phone 390', { w: 390, h: 844 }, { presenting: false });

// ---------- Surfaces, layouts, and stage transitions (presentation.md §13.11, motion.md §5.9).
console.log('surfaces and stage transitions');
await load();
{
  const SURFACES = ['', 'paper', 'mint', 'sand', 'sun', 'forest', 'ink'], LAYOUTS = ['', 'poster', 'tiles', 'panel', 'bleed-right', 'bleed-left', 'framed', 'framed-left', 'ledger', 'flow'];
  const STYLES = ['', 'rise', 'step', 'sweep', 'rotate', 'deal', 'carry'];
  const attrs = await evaluate(`[...document.querySelectorAll('.deck > .slide')].map((s) => ({ surface: s.dataset.surface || '', layout: s.dataset.layout || '', transition: s.dataset.transition || '', kind: s.dataset.kind }))`);
  check(attrs.every((a) => SURFACES.includes(a.surface)), 'every data-surface is known');
  check(attrs.every((a) => LAYOUTS.includes(a.layout)), 'every data-layout is known');
  check(attrs.every((a) => STYLES.includes(a.transition)), 'every data-transition is known');
  // The expressive layer is opt-in (motion.md §5.13): its pieces need the deck to turn it on.
  const xp = await evaluate(`({ on: document.querySelector('.deck').hasAttribute('data-expressive'),
    uses: document.querySelectorAll('[data-scene], .slide[data-transition="carry"], .slide[data-step], .kw').length,
    css: [...document.styleSheets].some((s) => /expressive\\.css/.test(s.href || '')) })`);
  if (xp.uses || xp.on) check(xp.on && xp.css, `expressive pieces (${xp.uses}) sit on a deck with data-expressive and expressive.css loaded`);
  // Visit every slide, come back to the first, and look for anything from another slide
  // still showing: an inline visibility: visible escapes its hidden slide.
  const leaks = await evaluate(`(async () => {
    const slides = [...document.querySelectorAll('.deck > .slide')], wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 1; i <= slides.length; i++) { location.hash = '#' + i; await wait(160); }
    location.hash = '#1'; await wait(400);
    const out = [];
    slides.forEach((s, i) => { if (s.classList.contains('is-current')) return;
      for (const el of s.querySelectorAll('*')) { const r = el.getBoundingClientRect();
        if (r.width && r.height && getComputedStyle(el).visibility === 'visible' && getComputedStyle(el).display !== 'none') { out.push('slide ' + (i + 1) + ' ' + (el.className.baseVal ?? el.className)); break; } } });
    return out;
  })()`);
  check(!leaks.length, `after visiting every slide, nothing from another slide shows on the first${leaks.length ? ': ' + leaks.join('; ') : ''}`);
  check(attrs.every((a) => !['cover', 'ask'].includes(a.kind) || ['', 'paper'].includes(a.surface)), 'cover and ask stay on paper (the lockup is raster, black wordmark)');
  // Contrast: every text node against the nearest opaque background under it.
  const low = await evaluate(`(() => {
    const rgb = (c) => { const m = c.match(/[\\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const L = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const out = [];
    document.querySelectorAll('.deck > .slide').forEach((s, i) => {
      for (const el of s.querySelectorAll('*')) {
        if (el.closest('svg, .notes, .visually-hidden, .compress-src, .rung-src, .qr')) continue;
        if (![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) continue;
        let bg = null;
        for (let a = el; a; a = a.parentElement) { const c = rgb(getComputedStyle(a).backgroundColor); if (c.length < 4 || c[3] > 0.99) { bg = c; break; } if (a === s) break; }
        if (!bg) {                                    // presenting, slides are transparent: the ground is the surface
          const t = document.createElement('i'); t.style.color = getComputedStyle(s).getPropertyValue('--rcc-surface'); s.appendChild(t);
          bg = rgb(getComputedStyle(t).color); t.remove();
        }
        const r = ratio(rgb(getComputedStyle(el).color), bg), big = !!el.closest('h1, h2');
        if (r < (big ? 3 : 4.5)) out.push('slide ' + (i + 1) + ' ' + (el.getAttribute('class') || el.tagName) + ' ' + r.toFixed(2));
      }
    });
    return out;
  })()`);
  check(!low.length, `every text pair on every surface meets 4.5:1 (3:1 for headings)${low.length ? ': ' + low.slice(0, 4).join('; ') : ''}`);

  const clean = `(() => {
    const slides = [...document.querySelectorAll('.deck > .slide')];
    const dirty = slides.filter((s) => s.style.transform || s.style.clipPath || s.style.filter || s.classList.contains('is-leaving')).length;
    const shown = slides.filter((s) => getComputedStyle(s).visibility === 'visible').length;
    const d = document.querySelector('.deck');
    const boxes = [...document.querySelectorAll('.box, .beats > li')].filter((b) => b.style.clipPath || b.style.transform || b.style.getPropertyValue('--pop')).length;
    return { dirty, shown, boxes, staged: d.classList.contains('is-3d') || d.classList.contains('is-staging'), fx: document.querySelector('.stage-fx path').getAttribute('d') };
  })()`;
  const plan = await evaluate('__deck.slides');
  const seenStyles = new Set(), bad = [];
  for (let k = 1; k < plan.length; k++) {
    await evaluate(`location.hash = '#${k}'`); await sleep(200); await settle();
    for (let b = 0; b < plan[k - 1].beats; b++) { await press('right'); await settle(); }
    await press('right'); await sleep(480);
    const mid = await evaluate('__deck.state()');
    if (mid.style !== 'rise' && mid.style !== 'cut') {
      seenStyles.add(mid.style);
      if (!mid.busy) bad.push(`slide ${k + 1} ${mid.style} was not in flight at 480 ms`);
      if (SHOTS) await shot(`stage-${String(k + 1).padStart(2, '0')}-${mid.style}-mid`);
    }
    await settle();
    let c = await evaluate(clean);
    if (c.dirty || c.boxes || c.shown !== 1 || c.staged || c.fx) bad.push(`slide ${k + 1} forward left ${JSON.stringify(c)}`);
    await press('left'); await sleep(250); await settle();
    c = await evaluate(clean);
    if (c.dirty || c.boxes || c.shown !== 1 || c.staged || c.fx) bad.push(`slide ${k + 1} back left ${JSON.stringify(c)}`);
  }
  // A box revealed on a press wipes up over time: caught part-way, not popped in.
  const boxAt = await evaluate(`[...document.querySelectorAll('.deck > .slide')].findIndex((s) => s.querySelector('.box[data-beat]'))`);
  if (boxAt >= 0) {
    await evaluate(`location.hash = '#${boxAt + 1}'`); await sleep(250); await settle();
    await press('right'); await sleep(170);
    const clip = await evaluate(`document.querySelectorAll('.deck > .slide')[${boxAt}].querySelector('.box[data-beat]').style.clipPath`);
    const top = parseFloat((/inset\(([\d.]+)%/.exec(clip) || [])[1]);
    check(top > 1 && top < 99, `a box wipes up on its beat (clip top ${isNaN(top) ? 'none' : top.toFixed(0) + '%'} at 170 ms)`);
    if (SHOTS) await shot('box-mid');
    await settle();
  }
  // A tour's picture is never cropped: its marks are placed in percent of the whole
  // picture, so the rendered box must keep the picture's own shape (2026-09-29: a
  // framed max-height with object-fit: cover cut a resume page to its middle).
  const crop = await evaluate(`[...document.querySelectorAll('.tour__stage :is(img, video)')].map((m) => {
    const r = m.getBoundingClientRect(), nat = m.tagName === 'VIDEO' ? m.videoWidth / m.videoHeight : m.naturalWidth / m.naturalHeight;
    const attr = (+m.getAttribute('width')) / (+m.getAttribute('height'));
    return { src: (m.getAttribute('src') || '').split('/').pop().slice(0, 40), box: r.width / r.height, nat, attr };
  }).filter((x) => Math.abs(x.box - x.nat) / x.nat > 0.01 || Math.abs(x.attr - x.nat) / x.nat > 0.01)`);
  check(!crop.length, `every tour picture renders whole, at its own shape and its width/height attributes${crop.length ? ': ' + crop.map((x) => x.src + ' box ' + x.box.toFixed(3) + ' vs ' + x.nat.toFixed(3)).join('; ') : ''}`);
  // A tour moves its picture to the current mark on a press, and lights that mark.
  const tourAt = await evaluate(`[...document.querySelectorAll('.deck > .slide')].findIndex((s) => s.querySelector('.tour__mark'))`);
  if (tourAt >= 0) {
    await evaluate(`location.hash = '#0'`); await sleep(50);
    await evaluate(`location.hash = '#${tourAt + 1}'`); await sleep(400); await settle();
    const q = `document.querySelectorAll('.deck > .slide')[${tourAt}]`;
    const before = await evaluate(`({ t: ${q}.querySelector('.tour__stage').style.transform, on: ${q}.querySelectorAll('.tour__mark.is-on').length })`);
    await press('right'); await settle(); await sleep(300);
    const after = await evaluate(`(() => { const m = ${q}.querySelector('.tour__mark.is-on'); return { t: ${q}.querySelector('.tour__stage').style.transform, on: ${q}.querySelectorAll('.tour__mark.is-on').length, big: m ? parseFloat(m.style.getPropertyValue('--w')) > 72 : false }; })()`);
    // A mark wider than the frame's comfortable zoom gets the spotlight without a move.
    check(after.on === 1 && (after.t !== before.t || after.big), `a tour lights its mark on a press and moves to it unless the mark already fills the frame (marks lit ${before.on} -> ${after.on}, ${after.t || (after.big ? 'spotlight only' : 'no transform')})`);
  }
  // A clip plays while its slide is up, and stops when the deck moves on.
  const vidAt = await evaluate(`[...document.querySelectorAll('.deck > .slide')].findIndex((s) => s.querySelector('.photo video'))`);
  if (vidAt >= 0) {
    const v = `document.querySelectorAll('.deck > .slide')[${vidAt}].querySelector('video')`;
    await evaluate(`location.hash = '#${vidAt + 1}'`); await sleep(400); await settle();
    const t0 = await evaluate(`${v}.currentTime`); await sleep(700);
    const on = await evaluate(`({ paused: ${v}.paused, t: ${v}.currentTime })`);
    check(!on.paused && on.t > t0, `a clip plays on its slide (t ${t0.toFixed(2)} -> ${on.t.toFixed(2)})`);
    await press('right'); await settle(); await sleep(200);
    check(await evaluate(`${v}.paused`), 'a clip stops when its slide is left');
  }
  // A cut between two surfaces crossfades the ground (effects track), so it runs
  // even with reduced motion: caught part-way, it is neither color.
  await load({ reduce: true });
  const fadeAt = attrs.findIndex((a, k) => k + 1 < attrs.length && a.surface !== attrs[k + 1].surface && plan[k].beats === 0 && a.kind !== 'rail' && attrs[k + 1].kind !== 'rail');
  if (fadeAt >= 0) {
    await evaluate(`location.hash = '#${fadeAt + 1}'`); await sleep(900);
    const bgNow = 'getComputedStyle(document.querySelector(".deck")).backgroundColor';
    const a = await evaluate(bgNow); await press('right'); await sleep(200);
    const m = await evaluate(bgNow); await sleep(1000);
    const z = await evaluate(bgNow);
    check(a !== z && m !== a && m !== z, `a cut between surfaces crossfades the ground (${a} -> ${m} -> ${z})`);
  }
  const used = new Set(attrs.map((a) => a.transition).filter((t) => t && t !== 'rise'));
  check([...used].every((t) => seenStyles.has(t)), `every named stage style ran mid-flight (${[...seenStyles].join(', ') || 'none'})`);
  check(!bad.length, `every stage transition lands clean, forward and back${bad.length ? ': ' + bad.slice(0, 3).join('; ') : ''}`);
  check(!errors().length, `no console errors${errors().length ? ': ' + errors()[0] : ''}`);
}

// ---------- Timer: T starts it, a transition during a run is a cut.
console.log('clock');
await load();
const clockAt = info.findIndex((s) => s.timer > 0);
if (clockAt >= 0) {
  await evaluate(`location.hash = '#${clockAt + 1}'`); await sleep(300);
  await press('t'); await sleep(1300);
  const txt = await evaluate(`document.querySelectorAll('.deck > .slide')[${clockAt}].querySelector('.clock__digits').textContent`);
  const state = await evaluate(`document.querySelectorAll('.deck > .slide')[${clockAt}].querySelector('.clock').dataset.state`);
  check(state === 'running' && txt !== fmt(info[clockAt].timer), `T starts the clock (${state}, ${txt})`);
  await press('right'); await settle();
  check((await evaluate('__deck.state()')).last.startsWith('cut'), 'leaving a slide with a running clock is a cut');
}
function fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

// ---------- Presenter view, run sheet, bridge lines (presentation.md §13.13).
// The phone remote needs the ntfy.sh relay and a second device, so it is checked
// by hand (deck-kit/README.md); everything it draws comes from the same cue() the
// presenter view uses, which is checked here.
console.log('presenter view and run sheet');
const bridges = await evaluate(`[...document.querySelectorAll('.deck > .slide')].filter((s) => s.querySelector('.notes .bridge')).length`);
pass(`bridge lines on ${bridges} of ${info.length} slides (informational)`);
await load();
await evaluate(`location.hash = '#1'`); await sleep(400);
// The presenter, framed full-window inside the deck: the deck is its parent, the
// same role window.opener plays when S opens it as a pop-up.
await evaluate(`(() => { const f = document.createElement('iframe'); f.id = 'pv-test'; f.src = location.pathname + '?view=presenter';
  f.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:99;background:#fff'; document.body.appendChild(f); })()`);
const pvRead = `(() => { const d = document.getElementById('pv-test').contentDocument; return d && d.querySelector('.pv__where') ? d.querySelector('.pv__where').textContent : ''; })()`;
let where = '';
for (let i = 0; i < 60 && !/^Slide 1 /.test(where); i++) { await sleep(150); where = await evaluate(pvRead); }
check(/^Slide 1 of/.test(where), `the presenter view reports the deck's slide (${where || 'nothing'})`);
// The first slide that takes presses, on any archetype (a card can reveal its lines too).
const pvAt = info.findIndex((s) => s.presses > 0);
if (pvAt < 0) {
  pass('no slide takes presses, so the press-by-press presenter test is skipped (informational)');
} else {
  await evaluate(`location.hash = '#${pvAt + 1}'`); await sleep(600);
  for (let k = 0; k < info[pvAt].presses; k++) { await press('right'); await settle(); }
  await sleep(400);
  const due = await evaluate(`(() => { const d = document.getElementById('pv-test').contentDocument; return { where: d.querySelector('.pv__where').textContent, next: d.querySelector('.pv__upnext').textContent, due: d.querySelector('.pv-bridge').classList.contains('is-due'), bridge: !!d.querySelector('.pv-bridge__text') }; })()`);
  check(due.where.startsWith(`Slide ${pvAt + 1} of`) && due.where.includes(`press ${info[pvAt].presses} of ${info[pvAt].presses}`), `presses in the deck move the presenter view (${due.where})`);
  check(/^Next slide: /.test(due.next), `on the last press, the presenter shows the next slide (${due.next})`);
  check(!due.bridge || due.due, 'on the last press, the bridge line is lit');
}
// A clicker plugged into the laptop types into whichever window has focus: a
// press with the presenter focused must move the deck.
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 960, y: 1060, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 960, y: 1060, button: 'left', clickCount: 1 });
await sleep(200);
const before = (await evaluate('__deck.state()')).i;
// The deck's own key handler would also move it, so first prove the key goes to the presenter.
const focused = await evaluate(`document.activeElement && document.activeElement.id`);
await press('right'); await sleep(900); await settle();
check(focused === 'pv-test' && (await evaluate('__deck.state()')).i === before + 1, `a press in the presenter window moves the deck (focus: ${focused || 'deck'})`);
check(!errors().length, 'no console errors with the presenter open' + (errors().length ? ': ' + errors()[0] : ''));
// Open review notes on the current slide show in the presenter view (stand-in notes; the relay is not needed).
const rvn = await evaluate(`(async () => { const w = document.getElementById('pv-test').contentWindow, i = __deck.state().i, real = w.__review;
  w.__review = Object.assign({}, real || {}, { ownerOf: () => '', chip: (n) => '<span class="rvw-who">' + n + '</span>',
    threadsOf: (k) => k === i ? [{ author: { name: 'Check', via: 'agent' }, target: { text: 'these words' }, body: 'Tighten this line', suggestion: 'x' }] : [] });
  w.dispatchEvent(new w.CustomEvent('deck-review')); await new Promise((r) => setTimeout(r, 600));
  const box = w.document.querySelector('.pv-review'), text = box ? box.textContent : '', r = box ? box.getBoundingClientRect() : null;
  const hit = r && r.height ? w.document.elementFromPoint(r.left + 10, r.top + 10) : null;
  w.__realReview = real;
  return { text, seen: !!(hit && box.contains(hit)) }; })()`);
if (SHOTS) await shot('presenter-review-notes');
rvn.after = await evaluate(`(async () => { const w = document.getElementById('pv-test').contentWindow, real = w.__realReview;
  if (real) w.__review = real; else delete w.__review; delete w.__realReview;
  w.dispatchEvent(new w.CustomEvent('deck-review')); await new Promise((r) => setTimeout(r, 400));
  return w.document.querySelector('.pv-review').textContent; })()`);
check(/Open review notes · 1/.test(rvn.text) && /Check’s agent/.test(rvn.text) && /these words/.test(rvn.text) && /Tighten this line/.test(rvn.text) && rvn.seen,
  `the presenter view lists the slide's open review notes, on screen (${rvn.text.slice(0, 80) || 'nothing'})`);
check(rvn.after === '', 'and drops them when there are none');
// The run sheet: one row per slide, the stage hidden.
events.length = 0;
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: URL0 + '?view=runsheet' });
for (let i = 0; i < 60; i++) { await sleep(100); try { if ((await evaluate('document.readyState')) === 'complete') break; } catch {} }
await sleep(800);
const rs = await evaluate(`({ rows: document.querySelectorAll('.rs__table tbody tr').length, deck: getComputedStyle(document.querySelector('.deck')).display })`);
check(rs.rows === info.length && rs.deck === 'none', `the run sheet lists every slide (${rs.rows} of ${info.length}) without the stage`);
check(!errors().length, 'no console errors on the run sheet' + (errors().length ? ': ' + errors()[0] : ''));
if (SHOTS) await shot('runsheet');

// ---------- Review (review.js): it loads the relay's annotation client. A, sign-in, and the ?view=review
// board, as far as they go without signing in. Needs the network; offline, this part is skipped.
if (await evaluate(`!!document.querySelector('script[src$="review.js"]')`)) {
  console.log('review');
  await load();
  const src = await evaluate(`(document.querySelector('script[src*="/client/v1/annotate.js"]') || {}).src || ''`);
  check(/^https:\/\/deck-relay-[\w.-]+\/client\/v1\/annotate\.js$/.test(src), `review.js loads the relay's annotation client (${src || 'no script'})`);
  let v = 0;
  for (let i = 0; i < 50 && !v; i++) { v = await evaluate('(window.__review && window.__review.v) || 0'); if (!v) await sleep(200); }
  if (!v) pass('review client did not load (offline?); review checks skipped (informational)');
  else {
    await evaluate(`location.hash = '#2'`); await sleep(500); await settle();
    const at = (await evaluate('__deck.state()')).i;
    await press('a'); await sleep(500);
    // The bar lives in an open shadow root; hit-test inside it, as a real click would land.
    const bar = await evaluate(`(() => { const h = document.querySelector('.rvw2-host'), sr = h && h.shadowRoot, b = sr && sr.querySelector('.bar');
      if (!b || b.hidden) return null; const btn = b.querySelector('[data-a="signin"]'); if (!btn) return { signin: false };
      const r = btn.getBoundingClientRect(), hit = sr.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { signin: true, reach: !!(hit && btn.contains(hit)), y: Math.round(r.top) }; })()`);
    check(bar && bar.signin && bar.reach, `A opens the review bar and asks a first visitor to sign in, button reachable (${bar ? JSON.stringify(bar) : 'no bar'})`);
    check((await evaluate('__deck.state()')).i === at, 'A does not move the deck');
    await press('escape'); await sleep(400);
    const gone = await evaluate(`(() => { const b = document.querySelector('.rvw2-host').shadowRoot.querySelector('.bar'); return !b || b.hidden; })()`);
    check(gone, 'Esc closes the review bar');
    const s0 = await evaluate('JSON.stringify(__deck.state())');
    await press('right'); await sleep(900); await settle();
    const s1 = await evaluate('JSON.stringify(__deck.state())');
    check(s1 !== s0, `the deck keys work again after it closes (${s0} to ${s1})`);
    check(!errors().length, 'no console errors with the review client' + (errors().length ? ': ' + errors()[0] : ''));
    if (SHOTS) { await press('a'); await sleep(500); await shot('review-bar'); await press('escape'); }
    events.length = 0;
    await send('Page.navigate', { url: URL0 + '?view=review' });
    let bd = null;
    for (let i = 0; i < 50 && !(bd && bd.signin); i++) {
      await sleep(200);
      try { bd = await evaluate(`(() => { const h = document.querySelector('.rvw2-host'), sr = h && h.shadowRoot; return { signin: !!(sr && sr.querySelector('[data-signin]')), deck: getComputedStyle(document.querySelector('.deck')).display }; })()`); } catch {}
    }
    check(bd && bd.signin && bd.deck === 'none', 'the ?view=review board asks for sign-in, with the stage hidden');
    check(!errors().length, 'no console errors on the review board' + (errors().length ? ': ' + errors()[0] : ''));
    if (SHOTS) await shot('review-board');
  }
}

ws.close(); chrome.kill(); server.close();
console.log(`\n${passes.length} passed, ${fails.length} failed${SHOTS ? '. Screenshots in ' + SHOTS : ''}`);
process.exit(fails.length ? 1 : 0);
