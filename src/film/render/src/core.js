// film 渲染核心：复用 climax 的 lib/textures/kit/whale/audio，增加 12 段视频序列、18 张静帧、印章/图注/HUD/心形等通用件
import { W, H, COL, clamp, lerp, inv, smoothstep, ease, hash1, mulberry32, pulse, pulses, hexA, rr, F, tracked, trackedW } from '../../../climax/src/lib.js';
import { mkCanvas, paperTile, fillPaper, grainTile, drawGrain, vignette, drawVignette, dots, halftoneDisc } from '../../../climax/src/textures.js';
import { cover as _kitCover, fill, ring, disc, sunRays, speedStreaks, motes, debris, cropMarks, registerMark, flash, scanlines, viewfinder, headline, typeLine } from '../../../climax/src/kit.js';
import { drawWhale, whaleSilhouette } from './whale2.js';
import { aud, rmsAt, onsetAt } from '../../../climax/src/audio.js';

export { W, H, COL, clamp, lerp, inv, smoothstep, ease, hash1, mulberry32, pulse, pulses, hexA, rr, F, tracked, trackedW };
export { mkCanvas, paperTile, fillPaper, drawGrain, drawVignette, dots, halftoneDisc, fill, ring, disc, sunRays, speedStreaks, motes, debris, cropMarks, registerMark, flash, scanlines, viewfinder, headline, typeLine, drawWhale, whaleSilhouette, aud, rmsAt, onsetAt };

// 满屏 cover：夹住焦点，必要时自动放大，保证任何 fx/fy/zoom 都铺满 1920×1080（不再露底）
export function cover(ctx, img, o = {}) {
  const iw = img.width || img.videoWidth || 2048, ih = img.height || img.videoHeight || 1152;
  const zoom = o.zoom ?? 1, fx = clamp(o.fx ?? 0.5, 0.02, 0.98), fy = clamp(o.fy ?? 0.5, 0.02, 0.98);
  const s0 = Math.max(W / iw / (2 * Math.min(fx, 1 - fx)), H / ih / (2 * Math.min(fy, 1 - fy)));
  const s = Math.max(W / iw, H / ih, s0) * zoom;
  ctx.save();
  ctx.translate(W / 2 + (o.ox || 0), H / 2 + (o.oy || 0));
  if (o.rot) ctx.rotate(o.rot);
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.comp) ctx.globalCompositeOperation = o.comp;
  ctx.drawImage(img, -fx * iw * s, -fy * ih * s, iw * s, ih * s);
  ctx.restore();
  return s;
}
export const ROSE = '#FF7FA3', BLUSH = '#FFC2D1', PLUM = '#3A1030', PEACH = '#FFB38A', NIGHT = '#0E1A4A';

// ── 静帧 ────────────────────────────────────────────────
export const STILL = {
  'IM-01': 'IM-01_ink_bloom_title.jpg', 'IM-02': 'IM-02_press_room.jpg', 'IM-03': 'IM-03_two_inks.jpg',
  'IM-04': 'IM-04_whale_in_sim.jpg', 'IM-05': 'IM-05_paper_sheets.jpg', 'IM-06': 'IM-06_erased_whale.jpg',
  'IM-07': 'IM-07_press_overload.jpg', 'IM-08': 'IM-08_scorched_print.jpg', 'IM-09': 'IM-09_paper_loop.jpg',
  'IM-10': 'IM-10_pink_ink.jpg', 'IM-11': 'IM-11_pink_ocean.jpg', 'IM-12': 'IM-12_final_poster.jpg',
  'IM-13': 'IM-13_eggplant_plate.jpg', 'IM-14': 'IM-14_tomato_plate.jpg', 'IM-15': 'IM-15_tabby_plate.jpg',
  'IM-16': 'IM-16_god_plate.jpg', 'IM-17': 'IM-17_portrait_fm.jpg', 'IM-18': 'IM-18_registered_whale.jpg',
};
export const IMG = {};
const IM_BASE = new URL('../../../../assets/images/stills/', import.meta.url);

// ── 视频序列（24fps）────────────────────────────────────
export const SEQ = {
  V01: { dir: 'V01_ink_bloom', n: 121 }, V02: { dir: 'V02_press_room', n: 121 }, V03: { dir: 'V03_two_inks', n: 97 },
  V04: { dir: 'V04_whale_in_sim', n: 97 }, V05: { dir: 'V05_paper_sheets', n: 97 }, V06: { dir: 'V06_erased_whale', n: 121 },
  V07: { dir: 'V07_press_overload', n: 121 }, V08: { dir: 'V08_scorched_print', n: 73 }, V09: { dir: 'V09_paper_loop', n: 97 },
  V10: { dir: 'V10_pink_ink', n: 145 }, V11: { dir: 'V11_pink_ocean', n: 121 }, V12: { dir: 'V12_final_poster', n: 145 },
  V13: { dir: 'V13_serve_tea', n: 97 }, V14: { dir: 'V14_trance', n: 97 },
  // v6 追加（用户生成）：V15 小鲸→红章铺满→旋涡→大章（S33+S34 底片）；V16 压杆抬走+红章砸下（S36）；V17 粉墨花瓣动态底（S39/S40）
  V15: { dir: 'V15_whale_to_stamps', n: 193 }, V16: { dir: 'V16_execution_slam', n: 97 }, V17: { dir: 'V17_love_petals', n: 193 },
};
// 每个视频在成片里出现的时间窗（prepare 预取用）
export const VWIN = [
  ['V01', 14.80, 18.36], ['V02', 18.00, 22.40], ['V03', 54.80, 58.80], ['V04', 58.55, 67.00],
  ['V05', 111.80, 115.85], ['V06', 119.70, 125.50], ['V07', 137.60, 147.70], ['V08', 169.50, 172.05],
  ['V09', 173.10, 177.15], ['V10', 177.05, 183.45], ['V11', 189.15, 193.75], ['V12', 193.30, 199.60],
  ['V13', 66.60, 70.50], ['V14', 98.90, 103.20],
  ['V15', 162.00, 169.90], ['V16', 171.80, 173.50], ['V17', 180.30, 188.30],
];
const seqBase = new URL('../../../../assets/seq/film/', import.meta.url);
function loadImg(url) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('img fail: ' + url)); im.src = url; }); }
// 追加素材（位于 assets/images/add/，没有就跳过，画面用代码版代替）
export const EXT = {
  'IM-19': 'IM-19_serve_tea.jpg', 'IM-20': 'IM-20_serve_umbrella.jpg', 'IM-21': 'IM-21_serve_breakfast.jpg', 'IM-22': 'IM-22_serve_lullaby.jpg',
  'IM-13b': 'IM-13b_eggplant_b.jpg', 'IM-13c': 'IM-13c_eggplant_c.jpg', 'IM-13d': 'IM-13d_eggplant_d.jpg',
  'IM-14b': 'IM-14b_tomato_b.jpg', 'IM-14c': 'IM-14c_tomato_c.jpg', 'IM-14d': 'IM-14d_tomato_d.jpg',
  'IM-15b': 'IM-15b_tabby_b.jpg', 'IM-15c': 'IM-15c_tabby_c.jpg', 'IM-15d': 'IM-15d_tabby_d.jpg',
  'IM-16b': 'IM-16b_god_b.jpg', 'IM-16c': 'IM-16c_god_c.jpg', 'IM-16d': 'IM-16d_god_d.jpg',
  'IM-23': 'IM-23_trance_spiral.jpg', 'IM-24': 'IM-24_stamp_sea.jpg',
  // v6.1 写实·神性版（对齐 IM-16 画风；S30 四张驳回样张）
  'IM-31a': 'IM-31a_celestial_whale_a.jpg', 'IM-31b': 'IM-31b_celestial_whale_b.jpg',
  'IM-31c': 'IM-31c_celestial_whale_c.jpg', 'IM-31d': 'IM-31d_celestial_whale_d.jpg',
};
const ADD_BASE = new URL('../../../../assets/images/add/', import.meta.url);
export async function loadExtras() {
  await Promise.all(Object.entries(EXT).map(async ([k, f]) => { try { IMG[k] = await loadImg(new URL(f, ADD_BASE).href); } catch (e) { /* optional */ } }));
}
export function hasExt(id) { return !!IMG[id]; }
export async function loadStills() {
  await loadExtras();
  await Promise.all(Object.entries(STILL).map(async ([k, f]) => { IMG[k] = await loadImg(new URL(f, IM_BASE).href); }));
}
export async function loadSeq(k) {
  const s = SEQ[k]; if (s.frames) return;
  const arr = new Array(s.n); let next = 0;
  const worker = async () => { while (next < s.n) { const i = next++; arr[i] = await loadImg(new URL(`${s.dir}/f_${String(i).padStart(4, '0')}.jpg`, seqBase).href); } };
  await Promise.all(Array.from({ length: 8 }, worker));
  s.frames = arr;
}
export async function prepare(t) {
  const need = VWIN.filter(([, a, b]) => t >= a && t <= b).map(([k]) => k);
  const pend = need.filter((k) => !SEQ[k].frames).map((k) => loadSeq(k));
  if (pend.length) await Promise.all(pend);
  for (const k of Object.keys(SEQ)) if (!need.includes(k) && SEQ[k].frames) SEQ[k].frames = null;
}

// 画视频帧（cover 满屏）：tStart 为该段视频在成片里的起点，t 为当前时间；o.zoom/fx/fy/ox/oy/alpha
export function vid(ctx, key, t, tStart, o = {}) {
  const s = SEQ[key]; if (!s.frames) return false;
  const fi = clamp(Math.floor((t - tStart) * 24 + (o.off || 0)), 0, s.n - 1);
  const im = s.frames[fi]; if (!im) return false;
  cover(ctx, im, { zoom: o.zoom ?? 1.0, fx: o.fx ?? 0.5, fy: o.fy ?? 0.5, ox: o.ox, oy: o.oy, alpha: o.alpha });
  return true;
}
// 画静帧（cover）：o.zoom/fx/fy/ox/oy/alpha；o.rect=[x,y,w,h] 时画进矩形（cover 裁切）
export function still(ctx, id, o = {}) {
  const im = IMG[id]; if (!im) return;
  if (o.rect) {
    const [x, y, w, h] = o.rect;
    const s = Math.max(w / im.width, h / im.height) * (o.zoom ?? 1);
    ctx.save();
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    if (o.r) { rr(ctx, x, y, w, h, o.r); ctx.clip(); }
    else { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); }
    ctx.drawImage(im, x + w / 2 - (o.fx ?? 0.5) * im.width * s, y + h / 2 - (o.fy ?? 0.5) * im.height * s, im.width * s, im.height * s);
    ctx.restore();
    return;
  }
  cover(ctx, im, { zoom: o.zoom ?? 1, fx: o.fx ?? 0.5, fy: o.fy ?? 0.5, ox: o.ox, oy: o.oy, alpha: o.alpha });
}

// ── 通用零件 ────────────────────────────────────────────
export function slamK(t, t0, dur = 0.14, from = 1.5) {
  const u = clamp((t - t0) / dur, 0, 1); if (t < t0) return null;
  return lerp(from, 1, ease.outExpo(u));
}
export function fade(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }

// 矩形印章：lines = [{ t:'ILLEGAL', px:96, font:'disp'|'mono'|'serif'|'cjk', w:800, y:0, sp:0 }]
export function seal(ctx, x, y, w, h, rot, color, lines, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.globalAlpha = (o.alpha ?? 1);
  ctx.strokeStyle = color; ctx.lineWidth = o.lw ?? 6;
  rr(ctx, -w / 2, -h / 2, w, h, 4); ctx.stroke();
  ctx.lineWidth = Math.max(1.5, (o.lw ?? 6) / 3);
  rr(ctx, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 3); ctx.stroke();
  ctx.fillStyle = color; ctx.textBaseline = 'alphabetic';
  for (const L of lines) {
    ctx.font = L.font === 'mono' ? F.mono(L.px, L.w ?? 700) : L.font === 'serif' ? F.serif(L.px, L.w ?? 400, true) : L.font === 'cjk' ? F.cjk(L.px, L.w ?? 700) : F.disp(L.px, L.w ?? 800);
    const yy = L.y ?? 0;
    if (L.sp) tracked(ctx, L.t, 0, yy, L.sp, L.align || 'center');
    else { ctx.textAlign = L.align || 'center'; ctx.fillText(L.t, 0, yy); }
  }
  ctx.restore();
}
// 圆章：外圈 + 上下弧字 + 中间大字
export function sealRound(ctx, x, y, r, rot, color, top, big, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = o.alpha ?? 1;
  ctx.strokeStyle = color; ctx.fillStyle = color;
  ctx.lineWidth = o.lw ?? 6; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r - 13, 0, Math.PI * 2); ctx.stroke();
  ctx.font = F.disp(o.bigPx ?? r * 0.42, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(big, 0, -r * 0.02);
  if (top) {
    ctx.font = F.mono(o.topPx ?? r * 0.16, 700); ctx.textBaseline = 'alphabetic';
    const chars = [...top], arc = r - 30, span = o.span ?? 1.9;
    chars.forEach((ch, i) => {
      const a = -span / 2 + span * (chars.length === 1 ? 0.5 : i / (chars.length - 1)) + (o.topRot ?? -Math.PI / 2 + Math.PI / 2);
      ctx.save(); ctx.rotate(a); ctx.translate(0, -arc + (o.topY ?? 0)); ctx.rotate(0); ctx.fillText(ch, 0, 0); ctx.restore();
    });
  }
  if (o.zh) { ctx.font = F.cjk(o.zhPx ?? r * 0.22, 700); ctx.textBaseline = 'middle'; ctx.fillText(o.zh, 0, r * 0.48); }
  ctx.restore();
}
// 心形路径（中心 cx,cy，半宽 s）
export function heartPath(ctx, cx, cy, s) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + s * 0.9);
  ctx.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.85, cy - s * 1.05, cx, cy - s * 0.35);
  ctx.bezierCurveTo(cx + s * 0.85, cy - s * 1.05, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9);
  ctx.closePath();
}
export function heart(ctx, cx, cy, s, color, alpha = 1, rot = 0) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.translate(cx, cy); ctx.rotate(rot); ctx.translate(-cx, -cy);
  heartPath(ctx, cx, cy, s); ctx.fill(); ctx.restore();
}
// 小图形：halftone 点阵鲸的取样点（缓存）
let _wpts = null;
export function whaleDots(step = 16) {
  if (_wpts && _wpts.step === step) return _wpts.pts;
  const S = 1000, c = mkCanvas(S, S), x = c.getContext('2d');
  x.translate(S / 2, S / 2); x.scale(1.45, 1.45); x.fillStyle = '#fff';
  whaleSilhouette(x, 0, 0, 1, 0, '#fff');
  const d = x.getImageData(0, 0, S, S).data, pts = [];
  for (let yy = 0; yy < S; yy += step) for (let xx = 0; xx < S; xx += step) {
    if (d[(yy * S + xx) * 4 + 3] > 128) pts.push([(xx - S / 2) / 1.45, (yy - S / 2) / 1.45]);
  }
  _wpts = { step, pts }; return pts;
}

// 标准 HUD：左上镜号+标题，右上 world.execute(me); 左下时间，裁切标记
export function hud(ctx, t, o) {
  const c = o.color || COL.ink, a = o.alpha ?? 0.8;
  if (o.marks !== false) cropMarks(ctx, c, (o.marksA ?? 0.35), 40, 26, 2.2);
  ctx.save(); ctx.textBaseline = 'alphabetic';
  if (c === COL.paper || c === '#F2EDE1') { ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 8; }
  ctx.font = F.mono(19, 700); ctx.fillStyle = hexA(c, a * 0.9);
  tracked(ctx, `RUN ${o.id} / 44 — ${o.label}`, 80, 64, 2.0, 'left');
  ctx.font = F.mono(17, 400); ctx.fillStyle = hexA(c, a * 0.62);
  tracked(ctx, 'world.execute(me);', W - 80, 64, 1.5, 'right');
  ctx.font = F.mono(17, 700); ctx.fillStyle = hexA(c, a * 0.72);
  tracked(ctx, `T+${t.toFixed(2).padStart(6, '0')}s`, 80, H - 52, 1.5, 'left');
  ctx.restore();
}
// 右下说明文字：v2 起全部去掉（设计意图不上屏）。保留空函数避免各镜调用报错。
export function zhNote() {}
// 纸面底
export function paper(ctx) { fillPaper(ctx, 0, 0, W, H); fill(ctx, '#F2EDE1', 0.52); }
// 暗底
export function inkBg(ctx, c = COL.ink) { fill(ctx, c); }
// 仪表（弧形刻度表）
export function gauge(ctx, cx, cy, r, v, o = {}) {
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  ctx.save();
  ctx.lineWidth = o.lw ?? 14; ctx.strokeStyle = o.track || 'rgba(242,237,225,.16)';
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
  // 红区
  ctx.strokeStyle = o.red || '#FF3B2E'; ctx.beginPath(); ctx.arc(cx, cy, r, lerp(a0, a1, 0.76), a1); ctx.stroke();
  // 值
  ctx.strokeStyle = o.color || COL.paper; ctx.beginPath(); ctx.arc(cx, cy, r, a0, lerp(a0, a1, clamp(v, 0, 1.06))); ctx.stroke();
  // 刻度
  ctx.strokeStyle = o.ink || 'rgba(242,237,225,.55)'; ctx.lineWidth = 2.5;
  for (let i = 0; i <= 12; i++) { const a = lerp(a0, a1, i / 12); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18)); ctx.lineTo(cx + Math.cos(a) * (r - 30), cy + Math.sin(a) * (r - 30)); ctx.stroke(); }
  // 指针
  const na = lerp(a0, a1, clamp(v, 0, 1.06));
  ctx.strokeStyle = o.needle || COL.paper; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(na) * (r - 40), cy + Math.sin(na) * (r - 40)); ctx.stroke();
  ctx.fillStyle = o.needle || COL.paper; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// 多行打字（按行时间表）：lines=[{t, s, px, font...}] 返回每行
export function typedLines(ctx, lines, t, x, y0, lh, o = {}) {
  ctx.save();
  ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic';
  lines.forEach((L, i) => {
    if (t < L.t) return;
    const n = Math.floor((t - L.t) * (o.cps ?? 40) * (L.cpsK ?? 1));
    const s = L.s.slice(0, Math.min(L.s.length, Math.max(0, n)));
    ctx.font = L.font || F.mono(L.px || 25, L.w || 500);
    ctx.fillStyle = L.color || o.color || COL.ink;
    ctx.globalAlpha = (o.alpha ?? 1) * (L.alpha ?? 1);
    ctx.fillText(s, x + (L.dx || 0), y0 + i * lh + (L.dy || 0));
  });
  ctx.restore();
}
// 文本按字符宽显示（标题砸下用）
export function slamText(ctx, text, x, base, px, t, t0, o = {}) {
  const k = slamK(t, t0, o.dur ?? 0.14, o.from ?? 1.5);
  if (k === null) return;
  const A = o.alpha ?? 1;
  ctx.save(); ctx.translate(x, base); if (o.rot) ctx.rotate(o.rot); ctx.scale(k, k);
  ctx.font = o.font || F.disp(px, o.w ?? 800); ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic';
  if (o.shadow) { ctx.fillStyle = o.shadow; ctx.fillText(text, o.sdx ?? 8, o.sdy ?? 8); }
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw ?? 6; ctx.strokeText(text, 0, 0); }
  ctx.fillStyle = o.fill || COL.ink; ctx.globalAlpha = A; ctx.fillText(text, 0, 0);
  ctx.restore();
}
export function glowDot(ctx, x, y, r, color, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(0.25, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// 视差/呼吸相机
export function cam(ctx, t, o = {}) {
  const z = 1 + (o.zoom ?? 0), px = (o.x ?? 0), py = (o.y ?? 0);
  ctx.translate(W / 2 + px, H / 2 + py); ctx.scale(z, z); ctx.translate(-W / 2 - (o.fx ?? 960), -H / 2 - (o.fy ?? 540));
}

// 取某段视频的原始帧（0..n-1）
export function seqFrame(key, idx) { const s = SEQ[key]; if (!s || !s.frames) return null; return s.frames[clamp(idx, 0, s.n - 1)]; }
export function seqCount(key) { return SEQ[key] ? SEQ[key].n : 0; }

// 迷你模拟窗口（S14 原用；v2 起 S16 也复用）
export function simWindow(ctx, x, y, w, h, kind, on, t) {
  ctx.save();
  ctx.fillStyle = COL.ink; rr(ctx, x - 5, y - 5, w + 10, h + 10, 7); ctx.fill();
  ctx.fillStyle = on ? '#101a44' : '#e6dfd0'; rr(ctx, x, y, w, h, 4); ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, 4); ctx.clip();
  if (on) {
    const cx = x + w / 2, cy = y + h / 2, c1 = COL.blue, c2 = COL.sky;
    ctx.strokeStyle = c1; ctx.fillStyle = c1; ctx.lineWidth = Math.max(3, w * 0.022);
    if (kind === 'dots') { for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(x + w * 0.12 + i * w * 0.115, y + h * 0.22 + j * h * 0.18, (2.2 + 1.4 * Math.sin(t * 3 + i + j)) * (w / 176), 0, 6.3); ctx.fill(); } }
    else if (kind === 'sine') { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const px = x + i * w / 40; const py = cy + Math.sin(i * 0.42 + t * 4) * h * 0.3; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    else if (kind === 'wave') { for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 30; i++) { const px = x + i * w / 30; const py = y + h * 0.26 + k * h * 0.2 + Math.sin(i * 0.5 + t * 3 + k) * h * 0.06; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } }
    else if (kind === 'cat') { ctx.beginPath(); ctx.arc(cx, cy + h * 0.08, w * 0.12, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.moveTo(cx - w * 0.12, cy - h * 0.04); ctx.lineTo(cx - w * 0.15, cy - h * 0.28); ctx.lineTo(cx - w * 0.03, cy - h * 0.15); ctx.closePath(); ctx.moveTo(cx + w * 0.12, cy - h * 0.04); ctx.lineTo(cx + w * 0.15, cy - h * 0.28); ctx.lineTo(cx + w * 0.03, cy - h * 0.15); ctx.closePath(); ctx.fill(); }
    else if (kind === 'heart') { heart(ctx, cx, cy + h * 0.02, w * 0.12, COL.ember); }
    else if (kind === 'burst') { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * w * 0.07, cy + Math.sin(a) * w * 0.07); ctx.lineTo(cx + Math.cos(a) * w * 0.19, cy + Math.sin(a) * w * 0.19); ctx.stroke(); } }
    else if (kind === 'grid') { for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 6, y); ctx.lineTo(x + i * w / 6, y + h); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x + w, cy); ctx.stroke(); }
    else if (kind === 'moon') { ctx.beginPath(); ctx.arc(cx, cy, w * 0.12, 0, 6.3); ctx.fillStyle = COL.paper; ctx.fill(); }
    else if (kind === 'ring') { ctx.beginPath(); ctx.arc(cx, cy, w * 0.15, 0, 6.3); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, w * 0.05, 0, 6.3); ctx.fill(); }
    else if (kind === 'whale') { whaleSilhouette(ctx, cx, cy, w * 0.0011, 0, c1); }
  } else { ctx.fillStyle = 'rgba(10,12,18,.22)'; ctx.font = F.mono(Math.max(11, w * 0.085), 700); ctx.fillText('SIM ' + String((kind.length + kind.charCodeAt(0)) % 90 + 10), x + w * 0.07, y + h * 0.25); }
  ctx.restore(); ctx.restore();
}
