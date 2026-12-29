// 整帧 = 歌曲时间 t 的函数。10 个舞台：r1..r6 / count / hold / blast / coda
import { W, H, COL, clamp, hexA, F, tracked } from './lib.js';
import { cropMarks, flash } from './kit.js';
import { T, stageAt } from './data.js';
import { loadStills, prepare, buildThermal, IMG } from './assets.js';
import { initPoster, drawR1 } from './poster.js';
import { drawR2, drawR3, drawR4, drawR5, drawR6 } from './shots_a.js';
import { drawCount, drawHold, drawBlast, drawCoda } from './shots_b.js';
import { drawGrain } from './textures.js';

const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

const DRAW = {
  r1: drawR1, r2: drawR2, r3: drawR3, r4: drawR4, r5: drawR5, r6: drawR6,
  count: drawCount, hold: drawHold, blast: drawBlast, coda: drawCoda,
};

// 舞台 HUD 规格
const HUD = {
  r1: { n: '01', label: 'PRINT PROOF', color: COL.ink, marks: COL.ink, marksA: 0.55 },
  r2: { n: '02', label: 'NIGHT SEA', color: COL.paper, marks: COL.paper, marksA: 0.42 },
  r3: { n: '03', label: 'BLUEPRINT', color: '#14245C', marks: '#14245C', marksA: 0.55 },
  r4: { n: '04', label: 'THERMOGRAPH', color: COL.paper, marks: COL.paper, marksA: 0.4 },
  r5: { n: '05', label: 'MISREGISTER', color: COL.ink, marks: COL.ink, marksA: 0.55 },
  r6: { n: '06', label: 'THE FLOOD', color: COL.paper, marks: COL.paper, marksA: 0.42 },
  count: { noHud: true, marks: COL.paper, marksA: 0.3 },
  hold: { noHud: true, marks: COL.paper, marksA: 0.45 },
  blast: { noHud: true, noMarks: true },
  coda: { noHud: true, noMarks: true },
};

// 段落切点的闪白（歌里每一下重音）
const FLASHES = [
  { t: T.r2, a: 0.30, d: 0.09 },
  { t: T.r3, a: 0.20, d: 0.07 },
  { t: T.r4, a: 0.30, d: 0.08 },
  { t: T.r5, a: 0.16, d: 0.07 },
  { t: T.r6, a: 0.44, d: 0.11 },
  { t: T.count0, a: 0.22, d: 0.09 },
  { t: T.hold, a: 0.70, d: 0.09 },
  { t: T.blast, a: 1.0, d: 0.17 },
];
const GRAIN = { r1: 0.85, r2: 0.95, r3: 0.5, r4: 0.9, r5: 0.9, r6: 0.9, count: 0.8, hold: 0.65, blast: 0.75, coda: 0.8 };

function drawHUD(stage, t) {
  const h = HUD[stage];
  if (!h) return;
  if (!h.noMarks) cropMarks(ctx, h.marks, h.marksA ?? 0.5, 42, 28, 2.2);
  if (h.noHud) return;
  const col = h.color;
  ctx.save();
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  if (col === COL.paper) { ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 7; }
  ctx.font = F.mono(19, 700);
  ctx.fillStyle = hexA(col, 0.72);
  tracked(ctx, `RUN ${h.n} / 06 — ${h.label}`, 78, 64, 2.2, 'left');
  ctx.font = F.mono(18, 400);
  ctx.fillStyle = hexA(col, 0.56);
  tracked(ctx, 'world.execute(me);', W - 78, 64, 1.6, 'right');
  ctx.font = F.mono(18, 700);
  ctx.fillStyle = hexA(col, 0.68);
  tracked(ctx, `T+${t.toFixed(2).padStart(6, '0')}s`, 78, H - 54, 1.6, 'left');
  ctx.restore();
}

window.renderFrame = (t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
  const st = stageAt(t);
  ctx.save();
  DRAW[st](ctx, t);
  ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // 统一：颗粒 + HUD + 切点闪白
  drawGrain(ctx, Math.floor(t * 60) * 1.37 + 3, GRAIN[st] ?? 0.8);
  drawHUD(st, t);
  for (const f of FLASHES) {
    const d = t - f.t;
    if (d >= 0 && d < f.d) flash(ctx, f.a * (1 - d / f.d));
  }
};

async function init() {
  await loadStills();
  initPoster();
  buildThermal(IMG.whale, { fx: 0.5, fy: 0.5, zoom: 1.06 });
  try { await document.fonts.load('800 100px Bahnschrift'); await document.fonts.load('700 40px Consolas'); await document.fonts.load('700 40px "Microsoft YaHei"'); } catch (e) {}
  await document.fonts.ready;
  window.prepare = prepare;
  window.__ready = true;
  window.renderFrame(T.clipStart + 0.9);
}
init().catch((e) => { console.log('init error: ' + (e && e.stack || e)); });
