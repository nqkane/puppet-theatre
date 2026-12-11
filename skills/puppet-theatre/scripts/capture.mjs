#!/usr/bin/env node
// Puppet Theatre (c) 2026 nqkane, https://github.com/nqkane. MIT License, see LICENSE.
// capture.mjs — look at a show without opening a browser: serves the project, drives headless Chrome over the
// DevTools protocol, and saves deterministic frames (fixed clock: the same command always gives the same image).
// No dependencies: Node 22+ (built-in WebSocket) and any Chrome / Chromium.
//
//   node capture.mjs <project-dir> [shots...] [--size 1080x1920] [--out <dir>] [--root <dir>] [--sheet] [--query a=b]
//
// shots:   title            the closed curtain with the title
//          end              the end card
//          beat=4           beat 4, 2.5 s in (settled)
//          beat=4@0.6       beat 4, 0.6 s in (mid-motion: check entrances, swings, strings)
//          all              every beat, settled                (default)
// --size   WxH or a name: reel 1080x1920, phone 780x1688, square 1080x1080, wide 1920x1080, tablet 1536x2048
// --sheet  also write sheet.jpg: every captured frame on one contact sheet (the fastest way to review a show)
// --query  extra URL parameters for the page, e.g. --query theme=frost
// --root   directory to serve (default: far enough above the project to cover its ../ imports)
//
// Prints one line per frame, every console error from the page, and exits 1 if the page threw.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, execSync } from 'node:child_process';

const SIZES = { reel: [1080, 1920], phone: [780, 1688], square: [1080, 1080], wide: [1920, 1080], tablet: [1536, 2048] };
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };

const args = process.argv.slice(2);
if (!args.length || args.includes('-h') || args.includes('--help')) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n')); process.exit(0); }
const opt = (name, def) => { const i = args.indexOf(name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const queryArg = opt('--query', ''), sizeArg = opt('--size', 'reel'), outArg = opt('--out', null), rootArg = opt('--root', null), portArg = opt('--port', '0'), sheet = flag('--sheet');
const project = path.resolve(args.shift());
const shots = args.length ? args : ['all'];
const [W, H] = SIZES[sizeArg] || sizeArg.split('x').map(Number);
if (!fs.existsSync(path.join(project, 'index.html'))) { console.error(`no index.html in ${project}`); process.exit(2); }

// serve far enough up to satisfy ../ imports
let root = rootArg ? path.resolve(rootArg) : project;
if (!rootArg) {
  let up = 0;
  for (const f of fs.readdirSync(project).filter((f) => /\.(html|js|css)$/.test(f))) for (const m of fs.readFileSync(path.join(project, f), 'utf8').matchAll(/['"(]((?:\.\.\/)+)/g)) up = Math.max(up, m[1].length / 3);
  for (let i = 0; i < up; i++) root = path.dirname(root);
}
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(Number(portArg), '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/${path.relative(root, project).split(path.sep).join('/')}${path.relative(root, project) ? '/' : ''}index.html`;

function findChrome() {
  if (process.env.CHROME && fs.existsSync(process.env.CHROME)) return process.env.CHROME;
  for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome']) { try { return execSync(`command -v ${n}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {} }
  for (const p of ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe']) if (fs.existsSync(p)) return p;
  const pw = path.join(os.homedir(), '.cache', 'ms-playwright');
  if (fs.existsSync(pw)) for (const d of fs.readdirSync(pw).filter((d) => d.startsWith('chromium-')).sort().reverse()) { const p = path.join(pw, d, 'chrome-linux64', 'chrome'), p2 = path.join(pw, d, 'chrome-linux', 'chrome'); if (fs.existsSync(p)) return p; if (fs.existsSync(p2)) return p2; }
  return null;
}
const chromePath = findChrome();
if (!chromePath) { console.error('no Chrome found: set CHROME=/path/to/chrome'); process.exit(2); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pt-chrome-'));
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--force-device-scale-factor=1', `--window-size=${W},${H}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const cleanup = () => { try { chrome.kill('SIGKILL'); } catch {} server.close(); try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} };
process.on('exit', cleanup); process.on('SIGINT', () => process.exit(130));
const wsUrl = await new Promise((res, rej) => { let buf = ''; const to = setTimeout(() => rej(new Error('Chrome did not start')), 20000); chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) { clearTimeout(to); res(m[1]); } }); chrome.on('exit', (c) => rej(new Error('Chrome exited ' + c + '\n' + buf))); });

const ws = new WebSocket(wsUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const waiting = new Map(), errors = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && waiting.has(m.id)) { const { res, rej } = waiting.get(m.id); waiting.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
  else if (m.method === 'Runtime.exceptionThrown') errors.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  else if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) errors.push(m.params.type + ': ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
  else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; waiting.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const cdp = (m, p) => send(m, p, sessionId);
await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Log.enable');
const evaluate = async (expr) => { const r = await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
const raf2 = 'new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))';

async function load(w, h, url) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.navigate', { url });
  const t0 = Date.now();
  for (;;) { await new Promise((r) => setTimeout(r, 150)); let ok = false; try { ok = await evaluate('!!(window.__show && window.__show.ready)'); } catch {} if (ok) break; if (Date.now() - t0 > 30000) throw new Error('the show never became ready (window.__show.ready)\n' + errors.join('\n')); }
}
const outDir = path.resolve(outArg || path.join(project, 'frames')); fs.mkdirSync(outDir, { recursive: true });
const snap = async (file, quality = 90) => { await evaluate(raf2); const { data } = await cdp('Page.captureScreenshot', { format: file.endsWith('.png') ? 'png' : 'jpeg', quality }); fs.writeFileSync(file, Buffer.from(data, 'base64')); };

try {
  await load(W, H, base + '?capture' + (queryArg ? '&' + queryArg : ''));
  const info = await evaluate('({ count: __show.count, beats: __show.beats })');
  const list = [];
  for (const s of shots) {
    if (s === 'all') { list.push({ name: 'title', js: '__show.title()' }); for (let i = 0; i < info.count; i++) list.push({ name: `beat-${String(i).padStart(2, '0')}`, js: `__show.goto(${i}, 2.5)`, label: info.beats[i].text }); }
    else if (s === 'title') list.push({ name: 'title', js: '__show.title()' });
    else if (s === 'end') list.push({ name: 'end', js: '__show.end()' });
    else if (/^curtain=[\d.]+$/.test(s)) { const o = Number(s.slice(8)); list.push({ name: 'curtain-' + o, js: `(__show.goto(0, 1), __show.curtain(${o}))` }); }
    else { const m = s.match(/^beat=(\d+)(?:@([\d.]+))?$/); if (!m) { console.error(`unknown shot "${s}"`); continue; } const t = m[2] != null ? Number(m[2]) : 2.5; list.push({ name: `beat-${m[1].padStart(2, '0')}${m[2] != null ? '-t' + m[2] : ''}`, js: `__show.goto(${m[1]}, ${t})`, label: info.beats[+m[1]]?.text }); }
  }
  const made = [];
  for (const sh of list) {
    const t0 = Date.now(); await evaluate(sh.js);
    const file = path.join(outDir, `${sh.name}-${W}x${H}.jpg`); await snap(file); made.push({ file, ...sh });
    console.log(`${path.relative(process.cwd(), file)}  (${Date.now() - t0} ms)${sh.label ? '  ' + sh.label.slice(0, 60) : ''}`);
  }
  if (sheet && made.length) {
    const cols = Math.min(made.length, W > H ? 3 : 6), tw = Math.round(Math.min(480, 2400 / cols)), th = Math.round((tw * H) / W);
    const html = `<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:6px;padding:6px;font:11px sans-serif;color:#ccc">${made.map((m) => `<div><img src="data:image/jpeg;base64,${fs.readFileSync(m.file).toString('base64')}" style="width:${tw}px;height:${th}px;display:block"><div style="padding:2px 0">${m.name}</div></div>`).join('')}</body>`;
    const rows = Math.ceil(made.length / cols), sw = cols * (tw + 6) + 6, shh = rows * (th + 24) + 12;
    const tmp = path.join(outDir, '_sheet.html'); fs.writeFileSync(tmp, html);
    await cdp('Emulation.setDeviceMetricsOverride', { width: sw, height: shh, deviceScaleFactor: 1, mobile: false });
    await cdp('Page.navigate', { url: 'file://' + tmp }); await new Promise((r) => setTimeout(r, 900));
    const { data } = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 84 }); fs.writeFileSync(path.join(outDir, 'sheet.jpg'), Buffer.from(data, 'base64')); fs.rmSync(tmp);
    console.log(path.relative(process.cwd(), path.join(outDir, 'sheet.jpg')));
  }
} catch (e) { console.error('capture failed: ' + e.message); errors.push(e.message); }
const real = errors.filter((e) => !/favicon|GPU stall|swiftshader|GroupMarkerNotSet|Automatic fallback to software/i.test(e));
if (real.length) { console.error('\npage problems:\n  ' + [...new Set(real)].join('\n  ')); process.exitCode = 1; } else console.log('page: no errors');
ws.close(); cleanup(); process.exit(process.exitCode || 0);
