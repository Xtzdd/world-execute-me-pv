// 整帧 = 歌曲时间 t 的纯函数；按 SHOTS 路由到各镜
// 切镜点全部吸附到节拍网格（0.165 + k×0.4605s，130.29 BPM），每镜带 dt 偏移以保留内部歌词时间轴
import { W, H, COL, clamp, ease, pulse, hexA, fill, flash, drawGrain, loadStills, prepare, drawVignette } from './core.js';
import * as M from './shots_media.js';
import * as K from './shots_code.js';

// t0/t1 = 实际切点（节拍）；dt = 歌词时钟 L − 切点（shot 内部按 τ = t + dt 计算）；S02/S26/S34 按新时钟重写，dt=0
const SHOTS = [
  { id: 'S01', t0: 0.00, t1: 14.90, dt: 0, fn: K.S01 },
  { id: 'S02', t0: 14.90, t1: 18.13, dt: 0, fn: M.S02 },
  { id: 'S03', t0: 18.13, t1: 22.27, dt: 0.075, fn: M.S03 },
  { id: 'S04', t0: 22.27, t1: 28.716, dt: 0.131, fn: K.S04 },
  { id: 'S05', t0: 28.716, t1: 29.687, dt: 0.131, fn: K.S05 },
  { id: 'S06', t0: 29.687, t1: 32.860, dt: 0.103, fn: K.S06 },
  { id: 'S07', t0: 32.860, t1: 36.54, dt: 0.149, fn: K.S07 },
  { id: 'S08', t0: 36.54, t1: 40.604, dt: 0.226, fn: K.S08 },
  { id: 'S09', t0: 40.604, t1: 44.59, dt: 0, fn: K.S09 },
  { id: 'S10', t0: 44.59, t1: 47.653, dt: 0.127, fn: K.S10 },
  { id: 'S11', t0: 47.653, t1: 51.366, dt: 0.134, fn: K.S11 },
  { id: 'S12', t0: 51.366, t1: 54.97, dt: 0.134, fn: K.S12 },
  { id: 'S13', t0: 54.97, t1: 58.65, dt: -0.225, fn: M.S13 },
  { id: 'S14', t0: 58.65, t1: 66.748, dt: 0.002, fn: M.S14 },
  { id: 'S15', t0: 66.748, t1: 70.16, dt: 0.153, fn: K.S15 },
  { id: 'S16', t0: 70.16, t1: 73.53, dt: -0.141, fn: K.S16 },
  { id: 'S17', t0: 73.53, t1: 77.68, dt: 0, fn: M.S17 },
  { id: 'S18', t0: 77.68, t1: 81.45, dt: 0, fn: M.S18 },
  { id: 'S19', t0: 81.45, t1: 85.07, dt: 0, fn: M.S19 },
  { id: 'S20', t0: 85.07, t1: 88.63, dt: 0, fn: M.S20 },
  { id: 'S21', t0: 88.63, t1: 92.12, dt: 0, fn: M.S21 },
  { id: 'S22', t0: 92.12, t1: 95.49, dt: 0, fn: K.S22 },
  { id: 'S23', t0: 95.49, t1: 99.10, dt: -0.209, fn: M.S23 },
  { id: 'S24', t0: 99.10, t1: 103.11, dt: -0.17, fn: K.S24 },
  { id: 'S25', t0: 103.11, t1: 106.97, dt: -0.18, fn: K.S25 },
  { id: 'S26', t0: 106.97, t1: 110.22, dt: 0, fn: M.S26 },
  { id: 'S27', t0: 110.22, t1: 117.59, dt: 0.075, fn: M.S27 },
  { id: 'S28', t0: 117.59, t1: 121.74, dt: -0.093, fn: M.S28 },
  { id: 'S29', t0: 121.74, t1: 125.42, dt: 0.063, fn: M.S29 },
  { id: 'S30', t0: 125.42, t1: 134.17, dt: -0.091, fn: M.S30 },
  { id: 'S31', t0: 134.17, t1: 147.45, dt: 0.209, fn: M.S31 },
  // S32 = 147.45–162.23 已有 climax 成片（在 “If I can” 162.23 处切走），由外部拼接
  { id: 'S33', t0: 162.70, t1: 164.10, dt: 0, fn: M.S33 },
  { id: 'S34', t0: 164.10, t1: 169.63, dt: 0, fn: K.S34 },
  { id: 'S35', t0: 169.63, t1: 171.93, dt: -0.019, fn: M.S35 },
  { id: 'S36', t0: 171.93, t1: 173.31, dt: -0.161, fn: K.S36 },
  { id: 'S37', t0: 173.31, t1: 177.00, dt: -0.203, fn: M.S37 },
  { id: 'S38', t0: 177.00, t1: 180.68, dt: -0.037, fn: M.S38 },
  { id: 'S39', t0: 180.68, t1: 184.37, dt: 0.099, fn: K.S39 },
  { id: 'S40', t0: 184.37, t1: 188.05, dt: -0.035, fn: K.S40 },
  { id: 'S41', t0: 188.05, t1: 193.57, dt: -0.079, fn: M.S41 },
  { id: 'S42', t0: 193.57, t1: 205.55, dt: -0.115, fn: M.S42 },
  { id: 'S43', t0: 205.55, t1: 206.01, dt: 0.012, fn: M.S43 },
  { id: 'S44', t0: 206.01, t1: 211.95, dt: -0.008, fn: K.S44 },
];
// 切点闪白：强度随该拍的起音强度（core 里的 onsetAt 30fps 近似由下方表给出）
const FLASHES = [
  { t: 14.90, a: 0.30, d: 0.14 }, { t: 18.13, a: 0.18, d: 0.10 }, { t: 22.27, a: 0.24, d: 0.10 }, { t: 28.716, a: 0.18, d: 0.10 },
  { t: 29.687, a: 0.22, d: 0.10 }, { t: 32.860, a: 0.16, d: 0.10 }, { t: 36.54, a: 0.32, d: 0.12 }, { t: 40.604, a: 0.22, d: 0.10 },
  { t: 44.59, a: 0.16, d: 0.10 }, { t: 47.653, a: 0.34, d: 0.12 }, { t: 49.796, a: 0.26, d: 0.10 }, { t: 51.366, a: 0.26, d: 0.12 },
  { t: 54.97, a: 0.26, d: 0.12 }, { t: 58.65, a: 0.14, d: 0.10 }, { t: 66.748, a: 0.18, d: 0.10 }, { t: 70.16, a: 0.24, d: 0.12 },
  { t: 73.53, a: 0.14, d: 0.10 }, { t: 77.68, a: 0.16, d: 0.10 }, { t: 81.45, a: 0.18, d: 0.10 }, { t: 85.07, a: 0.16, d: 0.10 },
  { t: 88.63, a: 0.18, d: 0.10 }, { t: 92.12, a: 0.18, d: 0.10 }, { t: 95.49, a: 0.26, d: 0.12 }, { t: 99.10, a: 0.26, d: 0.12 },
  { t: 103.11, a: 0.14, d: 0.10 }, { t: 106.97, a: 0.30, d: 0.12 }, { t: 110.22, a: 0.22, d: 0.10 }, { t: 117.59, a: 0.20, d: 0.10 },
  { t: 125.42, a: 0.20, d: 0.10 }, { t: 134.17, a: 0.20, d: 0.10 }, { t: 162.70, a: 0.16, d: 0.10 }, { t: 164.10, a: 0.22, d: 0.10 },
  { t: 169.63, a: 0.18, d: 0.10 }, { t: 171.93, a: 0.22, d: 0.10 }, { t: 173.31, a: 0.22, d: 0.10 }, { t: 177.00, a: 0.14, d: 0.10 },
  { t: 180.68, a: 0.14, d: 0.10 }, { t: 184.37, a: 0.18, d: 0.10 }, { t: 188.05, a: 0.22, d: 0.10 }, { t: 193.57, a: 0.28, d: 0.12 },
  { t: 205.55, a: 0.18, d: 0.10 }, { t: 206.01, a: 0.18, d: 0.10 },
];
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
function shotAt(t) {
  for (let i = SHOTS.length - 1; i >= 0; i--) { const s = SHOTS[i]; if (t >= s.t0 && t < s.t1) return s; }
  return SHOTS[0];
}
window.renderFrame = (t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.setLineDash([]);
  const sh = shotAt(t);
  const tau = t + (sh.dt || 0);
  // 清底：任何镜头没盖到的区域都不会留下上一帧残影
  ctx.fillStyle = '#05070b'; ctx.fillRect(0, 0, W, H);
  ctx.save();
  try { sh.fn(ctx, tau, sh); } catch (e) { ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#300'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#fff'; ctx.font = '28px Consolas'; ctx.fillText(sh.id + ' ERROR: ' + e.message, 40, 80); throw e; }
  ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.filter = 'none';
  drawGrain(ctx, Math.floor(t * 30) * 1.37 + 3, 0.5);
  for (const f of FLASHES) { const d = t - f.t; if (d >= 0 && d < f.d) flash(ctx, f.a * (1 - d / f.d)); }
  ctx.globalAlpha = 1;
};
async function init() {
  await loadStills();
  try { for (const f of ['800 100px Bahnschrift', '700 40px Consolas', 'italic 40px Georgia', '700 40px "Microsoft YaHei"']) await document.fonts.load(f); } catch (e) {}
  await document.fonts.ready;
  window.prepare = prepare;
  window.SHOTS = SHOTS;
  window.__ready = true;
  window.renderFrame(5);
}
init().catch((e) => { console.log('init error: ' + (e && e.stack || e)); document.title = 'ERR'; });
