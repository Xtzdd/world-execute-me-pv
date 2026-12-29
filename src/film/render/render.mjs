// 正片逐帧渲染器：仓库根静态服务 → 无头 Edge/Chrome 逐帧 JPEG → ffmpeg
// node src/film/render/render.mjs --stills 5,62,120 [--q 88]                多帧静帧到 out/qa/
// node src/film/render/render.mjs --from 0 --to 36.8667 --fps 30 --out a1.mp4
// node src/film/render/render.mjs --page src/film/render/pages.html --stills 2 --tag pg
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import ffmpegPath from 'ffmpeg-static';

const HERE = path.dirname(fileURLToPath(import.meta.url));   // 仓库/src/film/render
const ROOT = path.resolve(HERE, '../../..');                 // 仓库根（静态服务根）
const OUTROOT = path.join(ROOT, 'out');
const OUTQ = path.join(OUTROOT, 'qa');                       // 审片静帧 → out/qa/
const OUTV = OUTROOT;                                        // 片段 --out 相对 out/
fs.mkdirSync(OUTQ, { recursive: true });

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const has = (k) => argv.includes('--' + k);
const PAGE = arg('page', 'src/film/render/index.html');
const FPS = +arg('fps', 30);
const FROM = +arg('from', 0);
const TO = +arg('to', 10);
const OUTNAME = arg('out', 'clip.mp4');
const Q = +arg('q', 90);
const STILLS = arg('stills', null);
const TAG = arg('tag', '');
const WIDTH = +arg('w', 1920), HEIGHT = +arg('h', 1080);

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (!p.includes('favicon')) console.log('[404]', p); res.writeHead(404); res.end('404'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
if (!EDGE) throw new Error('no Edge/Chrome');
const browser = await chromium.launch({ executablePath: EDGE, headless: true, args: ['--force-color-profile=srgb', '--hide-scrollbars', '--mute-audio', '--disable-lcd-text', '--force-device-scale-factor=1', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', (e.message || '').slice(0, 400)));
await page.goto(`http://127.0.0.1:${port}/${PAGE}?_=${Date.now()}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const prep = async (t) => { await page.evaluate((tt) => window.prepare(tt), t); };

if (STILLS !== null) {
  const list = STILLS.split(',').map(Number);
  for (const t of list) {
    await prep(t);
    await page.evaluate((tt) => window.renderFrame(tt), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: Q });
    const f = path.join(OUTQ, `f${TAG}_${t.toFixed(2)}.jpg`);
    fs.writeFileSync(f, buf);
    console.log('still', f);
  }
  await browser.close(); server.close(); process.exit(0);
}

const vf = path.isAbsolute(OUTNAME) ? OUTNAME : path.join(OUTV, OUTNAME);
fs.mkdirSync(path.dirname(vf), { recursive: true });
const ff = spawn(ffmpegPath, ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', vf], { stdio: ['pipe', 'ignore', 'pipe'] });
ff.stderr.on('data', (d) => { const s = d.toString(); if (/error|Error|Invalid/.test(s)) process.stderr.write(s); });
const ffDone = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
const total = Math.round((TO - FROM) * FPS);
const t0 = Date.now(); let n = 0;
for (let i = 0; i < total; i++) {
  const t = FROM + i / FPS;
  await prep(t);
  await page.evaluate((tt) => window.renderFrame(tt), t);
  const buf = await page.screenshot({ type: 'jpeg', quality: Q });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  n++;
  if (n % 60 === 0 || n === total) { const fps = n / ((Date.now() - t0) / 1000); process.stdout.write(`\r  ${OUTNAME} ${n}/${total} · ${fps.toFixed(1)} fps · eta ${Math.round((total - n) / fps)}s   `); }
}
ff.stdin.end(); await ffDone;
console.log(`\nvideo → ${vf}  (${((Date.now() - t0) / 1000).toFixed(0)}s, ${total} frames)`);
await browser.close(); server.close();
