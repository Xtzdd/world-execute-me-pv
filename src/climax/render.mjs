// 高潮段逐帧渲染器：仓库根静态服务 → 无头 Edge/Chrome 逐帧 JPEG 截图 → ffmpeg
// node src/climax/render.mjs --still 148.4                 单帧（PNG，输出 out/climax/）
// node src/climax/render.mjs --still 148.4 --q 92          单帧 JPEG
// node src/climax/render.mjs --from 147.45 --to 162.70 --out clip.mp4 [--fps 60|30] [--noaudio]
// node src/climax/render.mjs --page src/climax/whale_test.html --still 1 --out whale_test.png
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import ffmpegPath from 'ffmpeg-static';

const HERE = path.dirname(fileURLToPath(import.meta.url));   // 仓库/src/climax
const ROOT = path.resolve(HERE, '../..');                    // 仓库根（静态服务根）
const OUT = path.join(ROOT, 'out', 'climax');                // 输出 out/climax/
fs.mkdirSync(OUT, { recursive: true });

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const has = (k) => argv.includes('--' + k);

const PAGE = arg('page', 'src/climax/index.html');
const FPS = +arg('fps', 60);
const FROM = +arg('from', 147.45);
const TO = +arg('to', 163.30);
const STILL = arg('still', null);
const OUTNAME = arg('out', 'clip.mp4');
const Q = +arg('q', 95);
// 原曲有版权、仓库不附带：未设置 SONG 环境变量且仓库根没有 song.mp3 时输出无声视频
const AUDIO = process.env.SONG ? path.resolve(process.env.SONG) : path.join(ROOT, 'song.mp3');
const WIDTH = +arg('w', 1920), HEIGHT = +arg('h', 1080);

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon' };

const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (!p.includes('favicon')) console.log('[404]', p); res.writeHead(404); res.end('404'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const EDGE = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => fs.existsSync(p));
if (!EDGE) throw new Error('没有找到 Edge/Chrome');

const browser = await chromium.launch({
  executablePath: EDGE, headless: true,
  args: ['--force-color-profile=srgb', '--hide-scrollbars', '--mute-audio', '--disable-lcd-text', '--force-device-scale-factor=1', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
const URL = `http://127.0.0.1:${port}/${PAGE}${PAGE.includes('?') ? '&' : '?'}_=${Date.now()}`;
await page.goto(URL, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });

const prepare = async (t) => {
  const has = await page.evaluate(() => typeof window.prepare === 'function');
  if (has) await page.evaluate((tt) => window.prepare(tt), t);
};

if (STILL !== null) {
  const t = +STILL;
  await prepare(t);
  await page.evaluate((tt) => window.renderFrame(tt), t);
  const wantJpg = has('jpg') || /\.jpe?g$/i.test(OUTNAME);
  const buf = wantJpg ? await page.screenshot({ type: 'jpeg', quality: Q }) : await page.screenshot({ type: 'png' });
  const f = path.resolve(OUT, OUTNAME === 'clip.mp4' ? `still_${t.toFixed(2)}.${wantJpg ? 'jpg' : 'png'}` : OUTNAME);
  fs.writeFileSync(f, buf);
  console.log('still →', f);
  await browser.close(); server.close();
  process.exit(0);
}

const vf = path.resolve(OUT, OUTNAME);
fs.mkdirSync(path.dirname(vf), { recursive: true });
const ff = spawn(ffmpegPath, [
  '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', vf,
], { stdio: ['pipe', 'ignore', 'pipe'] });
ff.stderr.on('data', (d) => { const s = d.toString(); if (/error|Error|Invalid/.test(s)) process.stderr.write(s); });
const ffDone = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));

const total = Math.round((TO - FROM) * FPS);
const t0 = Date.now();
let n = 0;
for (let i = 0; i < total; i++) {
  const t = FROM + i / FPS;
  await prepare(t);
  await page.evaluate((tt) => window.renderFrame(tt), t);
  const buf = await page.screenshot({ type: 'jpeg', quality: Q });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  n++;
  if (n % 30 === 0 || n === total) {
    const fps = n / ((Date.now() - t0) / 1000);
    process.stdout.write(`\r  ${n}/${total} frames · ${fps.toFixed(1)} fps · eta ${Math.round((total - n) / fps)}s   `);
  }
}
ff.stdin.end();
await ffDone;
console.log(`\nvideo → ${vf}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);

if (!has('noaudio') && fs.existsSync(AUDIO)) {
  const dur = (TO - FROM);
  const final = vf.replace(/\.mp4$/, '_av.mp4');
  await new Promise((res, rej) => {
    const p = spawn(ffmpegPath, [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-i', vf,
      '-ss', String(FROM), '-t', String(dur), '-i', AUDIO,
      '-af', `afade=t=in:st=0:d=0.02,afade=t=out:st=${(dur - 0.05).toFixed(3)}:d=0.05`,
      '-map', '0:v:0', '-map', '1:a:0',
      '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', final,
    ], { stdio: ['ignore', 'inherit', 'inherit'] });
    p.on('close', (c) => (c === 0 ? res() : rej(new Error('mux failed ' + c))));
  });
  console.log('with audio →', final);
}

await browser.close();
server.close();
