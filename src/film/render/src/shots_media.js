// 影像镜组：AI 视频/静帧为主体的镜头
import * as C from './core.js';
import { motive } from './motives.js';
const { W, H, COL, clamp, lerp, inv, smoothstep, ease, hash1, mulberry32, pulse, hexA, rr, F, tracked, trackedW,
  fillPaper, drawGrain, cover, fill, ring, disc, sunRays, motes, cropMarks, flash, headline, typeLine, drawWhale, whaleSilhouette,
  rmsAt, onsetAt, vid, still, slamK, fade, seal, sealRound, heart, heartPath, glowDot, hud, zhNote, paper, inkBg, gauge, typedLines, slamText, cam, simWindow, seqFrame, hasExt } = C;
const { ROSE, BLUSH, PLUM, PEACH } = C;
const X = (ctx, t, o) => hud(ctx, t, o);

// ── S02 片名 · 墨（14.90–18.13；V-01 变速：前半快、后半慢，像墨滴落进水里）──
let _v01map = null;
function v01Frame(u) {
  if (!_v01map) { _v01map = [0]; let acc = 0; for (let i = 0; i < 800; i++) { const uu = (i + 0.5) / 800 * 4; const v = 2.0 - 1.75 * smoothstep(0.45, 1.55, uu); acc += v / 800 * 4; _v01map.push(acc); } }
  const x = clamp(u, 0, 3.999) / 4 * 800; const i = Math.floor(x), f = x - i; const sec = _v01map[i] + (_v01map[i + 1] - _v01map[i]) * f;
  return sec * 24;
}
export function S02(ctx, t) {
  const t0 = 14.90, dur = 3.23; const u = clamp(t - t0, 0, dur);
  const fi = Math.floor(v01Frame(u) + 0.0001);
  const im = C.seqFrame('V01', fi);
  if (im) cover(ctx, im, { zoom: 1.004 + 0.006 * Math.sin(u * 1.3) });
  else paper(ctx);
  // 极轻的“滴落”后涟漪：慢段从墨心扩散的同心圆
  const slow = smoothstep(1.2, 1.9, u);
  if (slow > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; for (let k = 0; k < 3; k++) { const ph = ((u - 1.2) * 0.55 + k / 3) % 1; ctx.globalAlpha = (1 - ph) * 0.10 * slow; ctx.strokeStyle = COL.blue; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(1220, 560, 60 + ph * 520, 0, 6.3); ctx.stroke(); } ctx.restore(); }
  // 顶部小标
  if (t >= t0 + 0.02) {
    ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = hexA(COL.ink, 0.72); ctx.textBaseline = 'alphabetic';
    tracked(ctx, 'A PRINT PROOF IN 6 RUNS  ·  FAN-MADE EDITION', 104, 150, 3.2, 'left'); ctx.restore();
  }
  // 标题在 14.90 的重音上砸下：world. / execute(me);
  slamText(ctx, 'world.', 96, 436, 214, t, t0, { fill: COL.ink, shadow: hexA(COL.blue, 0.95), sdx: 9, sdy: 9, dur: 0.13 });
  const k2 = slamK(t, t0 + 0.24, 0.13, 1.45);
  if (k2 !== null) {
    const emberOn = t >= t0 + 2.0;                      // 16.90 起 execute 变橙
    const pp = emberOn ? 1 + 0.06 * pulse(t, t0 + 2.0, 0.22) : 1;
    const cExec = emberOn ? COL.ember : COL.ink;
    ctx.save(); ctx.translate(96, 664); ctx.scale(k2 * pp, k2 * pp);
    ctx.font = F.disp(186, 800); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    const wExec = ctx.measureText('execute').width;
    ctx.fillStyle = hexA(COL.blue, 0.95); ctx.fillText('execute', 9, 9); ctx.fillText('(me);', wExec + 9, 9);
    ctx.fillStyle = COL.ink; ctx.fillText('(me);', wExec, 0);
    ctx.fillStyle = cExec; ctx.fillText('execute', 0, 0);
    ctx.restore();
  }
  // 副标题
  const sa = fade(t, t0 + 0.85, t0 + 1.2);
  if (sa > 0) {
    ctx.save(); ctx.globalAlpha = sa;
    ctx.font = F.disp(42, 700); ctx.fillStyle = hexA(COL.ink, 0.9); ctx.fillText('Mili — world.execute(me);', 108, 778);
    ctx.font = F.cjk(27, 500); ctx.fillStyle = hexA(COL.ink, 0.72); ctx.fillText('非官方同人 PV  ·  fan-made proof edition', 108, 824);
    ctx.restore();
  }
  // 试印章（落在 17.20 的拍点）
  const ks = slamK(t, 17.20, 0.16, 1.6);
  if (ks !== null) {
    ctx.save(); ctx.translate(632, 930); ctx.rotate(-0.055); ctx.scale(ks, ks);
    seal(ctx, 0, 0, 280, 120, 0, COL.ember, [
      { t: 'PROOF · 01', px: 46, font: 'disp', w: 800, y: -4 },
      { t: '试 印 样 张', px: 26, font: 'cjk', w: 700, y: 38, sp: 4 },
    ], { lw: 6 });
    ctx.restore();
  }
  X(ctx, t, { id: 'S02', label: 'TITLE — INK', color: COL.ink, alpha: 0.8 });
}

// ── S03 片名 · 印厂 ───────────────────────────────────────
export function S03(ctx, t) {
  const t0 = 18.20, k = (t - t0) / 4.2;
  vid(ctx, 'V02', t, t0, { zoom: 1.0 + 0.03 * ease.inOutCubic(k), fx: 0.55 });
  // 左侧暗部
  let g = ctx.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(5,7,12,.88)'); g.addColorStop(0.62, 'rgba(5,7,12,.45)'); g.addColorStop(1, 'rgba(5,7,12,0)');
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, 900, H); ctx.restore();
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(22, 700); ctx.fillStyle = 'rgba(242,237,225,.72)'; tracked(ctx, 'A PRINT RUN OF THE WORLD', 96, 250, 3.4, 'left');
  ctx.font = F.cjk(104, 800); ctx.fillStyle = COL.paper; ctx.fillText('夜间印厂', 92, 392);
  ctx.font = F.cjk(40, 500); ctx.fillStyle = hexA(COL.paper, 0.9); ctx.fillText('六次执行 · 六种印法', 96, 462);
  ctx.font = F.mono(26, 700); ctx.fillStyle = hexA(COL.blue, 0.95); tracked(ctx, '3:31.93  ·  1080p60  ·  STEREO', 96, 512, 2.4, 'left');
  ctx.restore();
  // 暖灯呼吸
  glowDot(ctx, 500, 470, 260, 'rgba(255,180,110,.10)', 0.6 + 0.4 * pulse(t, Math.floor(t * 2) / 2, 0.22));
  // 右侧竖排跑马灯
  ctx.save(); ctx.translate(1842, 540); ctx.rotate(Math.PI / 2);
  ctx.font = F.disp(44, 800); ctx.fillStyle = hexA(COL.paper, 0.75); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 10;
  const seg = 'EXECUTION, EXECUTION, EXECUTION, ';
  const sw = trackedW(ctx, seg, 6);
  const off = ((t - t0) * 90) % sw;
  ctx.beginPath(); ctx.rect(-540, -46, 700, 70); ctx.clip();
  for (let x = -560 - off; x < 260; x += sw) tracked(ctx, seg, x, 0, 6, 'left');
  ctx.restore();
  // 蓝墨进度条
  const pb = rmsAt(t) * 0.6 + 0.25;
  ctx.save(); ctx.fillStyle = 'rgba(242,237,225,.18)'; rr(ctx, 1560, 96, 280, 10, 5); ctx.fill();
  ctx.fillStyle = COL.blue; rr(ctx, 1560, 96, 280 * clamp(pb, 0.05, 1), 10, 5); ctx.fill();
  ctx.font = F.mono(17, 700); ctx.fillStyle = hexA(COL.paper, 0.7); ctx.fillText('INK FLOW', 1560, 82); ctx.restore();
  zhNote(ctx, '第二印：夜里只有一台机器在转', { color: COL.paper, tag: '02 / 06 — PRESS' });
  X(ctx, t, { id: 'S03', label: 'TITLE — PRESS', color: COL.paper, alpha: 0.8 });
}

// ── S13 双墨相融 · 越沉越深 ──────────────────────────────
export function S13(ctx, t) {
  const t0 = 54.74, tV = 54.86;
  if (t < tV) still(ctx, 'IM-03', { zoom: 1.0 + 0.02 * (t - t0) });
  else vid(ctx, 'V03', t, tV, { zoom: 1.0 + 0.03 * (t - tV) / 3.8 });
  // 随 “so deeply, so deeply” 一步步沉下去：背景逐层加深成深蓝，四周压暗
  const deep = smoothstep(56.70, 58.60, t);
  const inkC = deep < 0.5 ? COL.ink : COL.paper;
  if (deep > 0) {
    ctx.save();
    const g = ctx.createRadialGradient(960, 500, 100, 960, 540, 1150);
    g.addColorStop(0, `rgba(8,14,48,${0.06 * deep})`); g.addColorStop(0.6, `rgba(6,10,40,${0.42 * deep})`); g.addColorStop(1, `rgba(3,6,26,${0.80 * deep})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  // 两个套印圆：蓝（她）+ 橙（世界）逐渐合并
  const m = ease.inOutCubic(fade(t, 55.4, 57.6));
  const sep = lerp(230, 0, m), cy = 520, r = 190;
  ring(ctx, 960 - sep, cy, r, 7, COL.blue, 0.9 - 0.3 * m + 0.35 * deep, 0, Math.PI * 2);
  ring(ctx, 960 + sep, cy, r, 7, COL.ember, 0.9 - 0.3 * m + 0.35 * deep, 0, Math.PI * 2);
  if (m > 0.5) { const a = (m - 0.5) * 2; ring(ctx, 960, cy, r * (1 + 0.08 * a), 24, deep > 0.4 ? '#9FC0FF' : COL.blue, 0.26 * a + 0.1 * deep); ring(ctx, 960, cy, r * 0.86, 3, deep > 0.4 ? hexA(COL.paper, 0.7) : COL.ink, 0.5 * a); }
  // 下沉气泡（deep 段从底往上冒）
  if (deep > 0.05) {
    ctx.save();
    for (let k = 0; k < 18; k++) {
      const sp = 0.18 + hash1(k * 3.1) * 0.22; const ph = ((t - 56.7) * sp + hash1(k * 7.7)) % 1;
      const bx = 170 + hash1(k * 1.9) * 1580 + Math.sin(t * 2 + k) * 22, by = H - ph * (H + 80);
      const br = 3 + hash1(k * 5.3) * 7;
      ctx.globalAlpha = (1 - ph) * 0.55 * deep; ctx.strokeStyle = '#BFD4FF'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, 6.3); ctx.stroke();
      ctx.beginPath(); ctx.arc(bx - br * 0.3, by - br * 0.3, br * 0.25, 0, 6.3); ctx.stroke();
    }
    ctx.restore();
  }
  // 左侧深度标尺
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(20, 700); ctx.fillStyle = deep > 0.4 ? COL.paper : COL.ink; tracked(ctx, 'DEPTH', 96, 250, 4, 'left');
  const dk = fade(t, 56.79, 57.9);
  for (let i = 0; i < 7; i++) {
    const on = clamp((dk * 7 - i), 0, 1);
    ctx.globalAlpha = 0.25 + 0.65 * on;
    ctx.fillStyle = i % 2 ? inkC : (deep > 0.4 ? '#8FB0FF' : COL.blue); ctx.font = F.mono(22, 700);
    ctx.fillText('−' + ['8', '16', '32', '64', '128', '256', '∞'][i] + (i < 6 ? ' m' : ''), 96, 300 + i * 36);
    ctx.fillRect(190, 292 + i * 36, 150 * on, 6);
  }
  ctx.restore();
  // 左下歌词
  ctx.save(); ctx.font = F.serif(58, 400, true); ctx.fillStyle = deep > 0.5 ? COL.paper : COL.ink;
  if (deep > 0.5) { ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 12; }
  ctx.fillText('And we can unite', 96, 876);
  if (t >= 56.79) { ctx.font = F.cjk(32, 600); ctx.fillStyle = deep > 0.5 ? hexA(COL.paper, 0.88) : hexA(COL.ink, 0.78); ctx.fillText('如此深地，如此深地 —— 两色终于叠成一色', 98, 930); }
  ctx.restore();
  X(ctx, t, { id: 'S13', label: 'UNITE — SO DEEPLY', color: deep > 0.5 ? COL.paper : COL.ink, alpha: 0.78, marksA: 0.3 });
}

// ── S14 玻璃球里的世界（字符蒙版版：底色 = V-04 首帧，双页错位字符做蒙版，随机显现，收尾无缝化入实拍）──
const SIM_WINS = ['dots', 'sine', 'wave', 'cat', 'heart', 'burst', 'grid', 'moon', 'cat', 'ring', 'wave', 'dots'];
let _ascV04;
function v04Ascii() {
  if (_ascV04 !== undefined) return _ascV04;
  const im = seqFrame('V04', 0); if (!im) { _ascV04 = null; return null; }
  const COLS = 220, ROWS = 124, cw = W / COLS, chh = H / ROWS, fs = chh * 1.26;   // 字符尺寸与上一版一致
  // 底图：与下一镜 V-04 完全相同的取景（zoom 1.02 / fx .5 / fy .5）
  const baseC = C.mkCanvas(W, H), bx = baseC.getContext('2d');
  bx.imageSmoothingQuality = 'high';
  cover(bx, im, { zoom: 1.02, fx: 0.5, fy: 0.5 });
  // base64 家族字符池 + 符号（大小写字母、数字、+ / = 与标点）
  const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/={}[]<>#$%&@*!?;:^~|_-';
  const cells = [];
  // 第 1 页：字符中心在格心；第 2 页：中心在第 1 页格子的四角（横纵各错开半格）
  for (let page = 0; page < 2; page++) {
    const nq = page === 0 ? COLS : COLS + 1, nr = page === 0 ? ROWS : ROWS + 1;
    for (let r = 0; r < nr; r++) for (let q = 0; q < nq; q++) {
      const x = page === 0 ? (q + 0.5) * cw : q * cw;
      const y = page === 0 ? (r + 0.5) * chh : r * chh;
      if (x < 0 || x > W || y < 0 || y > H) continue;
      const id = page * 100000 + r * 1000 + q;
      const h1 = hash1(id * 1.317 + 0.73), h2 = hash1(id * 2.713 + 4.19);
      const ch = POOL[Math.floor(h1 * POOL.length) % POOL.length];
      cells.push({ x, y, ch, key: clamp(h2, 0, 1) });
    }
  }
  // 随机顺序（“随机删除”的倒放 = 字符随机出现）
  cells.sort((p1, p2) => p1.key - p2.key);
  const maskC = C.mkCanvas(W, H), tmpC = C.mkCanvas(W, H);
  _ascV04 = { baseC, maskC, tmpC, cells, fs };
  return _ascV04;
}
export function S14(ctx, t) {
  const tV = 62.72, tA0 = 58.78, tA1 = 61.95;
  if (t < tV) {
    paper(ctx);
    const A = v04Ascii();
    if (!A) return;
    const { baseC, maskC, tmpC, cells, fs } = A;
    const prog = clamp((t - tA0) / (tA1 - tA0), 0, 1);
    if (prog > 0) {
      const mx = maskC.getContext('2d');
      mx.setTransform(1, 0, 0, 1, 0, 0); mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, W, H);
      mx.fillStyle = '#FFFFFF'; mx.font = `700 ${fs.toFixed(2)}px Consolas, "Cascadia Mono", monospace`; mx.textAlign = 'center'; mx.textBaseline = 'middle';
      const n = Math.min(cells.length, Math.ceil(cells.length * ease.outCubic(prog)));
      for (let k = 0; k < n; k++) { const c = cells[k]; mx.fillText(c.ch, c.x, c.y + 0.4); }
      const tx = tmpC.getContext('2d');
      tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, W, H);
      tx.drawImage(baseC, 0, 0);
      tx.globalCompositeOperation = 'destination-in'; tx.drawImage(maskC, 0, 0); tx.globalCompositeOperation = 'source-over';
      ctx.drawImage(tmpC, 0, 0);
    }
    // 收尾：同一取景的真首帧化入（62.05 → 62.60），62.60 后就是纯首帧，62.72 无缝接入 V-04
    const blend = smoothstep(62.05, 62.60, t);
    if (blend > 0) cover(ctx, seqFrame('V04', 0), { zoom: 1.02, fx: 0.5, fy: 0.5, alpha: blend });
    // 文字：在字符之上；化入实拍时淡出
    const la = 1 - smoothstep(61.95, 62.30, t);
    if (la > 0.01) {
      ctx.save(); ctx.globalAlpha = la;
      ctx.font = F.mono(22, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'SIMULATION EDITION — 12 MINI WORLDS', 92, 92, 3.4, 'left');
      ctx.font = F.serif(42, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('If I can, if I can', 94, 986);
      ctx.restore();
    }
    X(ctx, t, { id: 'S14', label: 'SIMULATION EDITION', color: COL.ink, alpha: 0.78 });
    return;
  }
  // 62.72 起：V-04 全屏（97 帧 × 24fps = 4.04s，恰好覆盖到 66.75 切点）
  const k = clamp((t - tV) / (66.748 - tV), 0, 1);
  vid(ctx, 'V04', t, tV, { zoom: 1.02 + 0.03 * ease.inOutCubic(k), fx: 0.5, fy: 0.5 });
  // 满意保证章
  const ks = slamK(t, 64.29, 0.16, 1.55);
  if (ks !== null) {
    const sh = pulse(t, 64.29, 0.16) * 6;
    ctx.save(); ctx.translate(1500 + (hash1(Math.floor(t * 60)) - 0.5) * sh, 852); ctx.rotate(-0.055); ctx.scale(ks, ks);
    seal(ctx, 0, 0, 590, 168, 0, COL.ember, [
      { t: 'SATISFACTION GUARANTEED', px: 46, font: 'disp', w: 800, y: -8 },
      { t: '满 意 保 证  ·  仅 此 一 份  ·  100%', px: 27, font: 'cjk', w: 700, y: 40, sp: 2 },
    ], { lw: 7 });
    ctx.restore();
  }
  ctx.save(); ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Then I can, then I can', 92, 900);
  if (t >= 64.29) { ctx.font = F.cjk(29, 600); ctx.fillStyle = hexA(COL.ink, 0.8); ctx.fillText('做你唯一的满足', 94, 946); } ctx.restore();
  X(ctx, t, { id: 'S14', label: 'SIMULATION EDITION', color: COL.ink, alpha: 0.78, marks: false });
}

// ── S17–S20 复古图版模板 ──────────────────────────────────
const FOC = {
  'IM-13': [0.50, 0.52], 'IM-13b': [0.50, 0.53], 'IM-13c': [0.49, 0.49], 'IM-13d': [0.51, 0.55],
  'IM-14': [0.48, 0.53], 'IM-14b': [0.51, 0.53], 'IM-14c': [0.50, 0.58], 'IM-14d': [0.49, 0.53],
  'IM-15': [0.50, 0.50], 'IM-15b': [0.51, 0.52], 'IM-15c': [0.62, 0.52], 'IM-15d': [0.50, 0.64],
  'IM-16': [0.50, 0.50], 'IM-16b': [0.50, 0.50], 'IM-16c': [0.50, 0.56], 'IM-16d': [0.50, 0.56],
};
function plateBase(ctx, t, o) {
  const k = clamp((t - o.t0) / o.dur, 0, 1);
  // 多版本图版：主图 + 追加图（assets/images/add）；每个拍点换一张/换一种取景，形成“套印版本”的节奏
  const pool = [o.img]; (o.extraImgs || []).forEach((id) => { if (hasExt(id)) pool.push(id); });
  const swaps = o.swaps || [o.t0 + 0.46, o.t0 + 0.92, o.t0 + 1.38];
  let si = 0; swaps.forEach((b) => { if (t >= b) si++; });
  // 每张图按主体位置取景：主体放到画面中心附近，变体只做小幅推近（不再把图放得过大/偏出中心）
  const f0 = FOC[o.img] || [0.5, 0.5];
  const VAR = [
    { zoom: 1.000, fx: f0[0], fy: f0[1] },
    { zoom: 1.035, fx: clamp(f0[0] + 0.012, 0.08, 0.92), fy: clamp(f0[1] - 0.010, 0.08, 0.92) },
    { zoom: 1.060, fx: clamp(f0[0] - 0.012, 0.08, 0.92), fy: clamp(f0[1] + 0.012, 0.08, 0.92) },
    { zoom: 1.085, fx: clamp(f0[0] + 0.004, 0.08, 0.92), fy: clamp(f0[1] - 0.012, 0.08, 0.92) },
  ];
  const v = VAR[si % VAR.length];
  const imgId = pool[Math.min(si, pool.length - 1)];
  const nVar = o.swaps ? Math.min(pool.length, o.swaps.length + 1) : Math.max(4, pool.length);
  const lastS = si === 0 ? o.t0 : swaps[si - 1]; const age = t - lastS;
  const pop = 1 + 0.05 * Math.exp(-age * 9) * Math.cos(age * 20);
  // 换版时旧版向左推出、新版滑入
  const slide = si === 0 ? 0 : (1 - ease.outExpo(clamp(age / 0.22, 0, 1))) * 70;
  const z = (v.zoom - (v.zoom - 1.0) * (1 - ease.outCubic(k))) * pop;
  ctx.save(); ctx.translate(-slide, 0);
  still(ctx, imgId, { zoom: z, fx: v.fx, fy: v.fy });
  ctx.restore();
  if (age >= 0 && age < 0.14) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; fill(ctx, '#FFF3E0', 0.26 * (1 - age / 0.14)); ctx.restore(); }
  // 右上版本号 + 节拍点（套印试样标记）
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'right';
  ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.ink, 0.6);
  for (let q = 0; q < nVar; q++) { ctx.fillStyle = q <= si ? COL.ember : hexA(COL.ink, 0.22); ctx.beginPath(); ctx.arc(1606 + q * 22, 86, 5.5, 0, 6.3); ctx.fill(); }
  ctx.fillText(`VAR. 0${si + 1} / 0${nVar}`, 1856, 92);
  ctx.restore();
  // 左侧纸带
  const g = ctx.createLinearGradient(0, 0, 560, 0);
  g.addColorStop(0, 'rgba(242,237,225,.97)'); g.addColorStop(0.74, 'rgba(242,237,225,.95)'); g.addColorStop(1, 'rgba(242,237,225,0)');
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, 560, H);
  ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, `PLATE ${o.letter} — ${o.latin}`, 72, 150, 3.0, 'left');
  ctx.font = F.disp(300, 800); ctx.fillStyle = hexA(COL.blue, 0.92); ctx.fillText(o.letter, 60, 444);
  // 按行折行，保证字不出纸带、不压到图版上的菜/猫/鲸
  const wrap = (str, maxW) => {
    const out = []; let cur = '';
    if (!/\s/.test(str)) { for (const ch of str) { if (ctx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch; } else cur += ch; } }
    else { for (const w of str.split(' ')) { const test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width > maxW && cur) { out.push(cur); cur = w; } else cur = test; } }
    if (cur) out.push(cur); return out;
  };
  ctx.font = F.serif(40, 400, true); ctx.fillStyle = COL.ink; ctx.fillText(o.l1, 74, 532);
  let yy = 578;
  if (t >= o.t2) {
    ctx.font = F.serif(34, 400, true); ctx.fillStyle = COL.ember;
    for (const line of wrap(o.l2, 392)) { ctx.fillText(line, 74, yy); yy += 42; }
  }
  if (t >= o.t2 + 0.25) {
    ctx.font = F.cjk(27, 600); ctx.fillStyle = hexA(COL.ink, 0.82);
    yy += 4;
    // 中文优先在逗号处折成两行，避免孤字
    let zl = [o.zh];
    if (ctx.measureText(o.zh).width > 400 && o.zh.includes('，')) { const k = o.zh.indexOf('，') + 1; zl = [o.zh.slice(0, k), o.zh.slice(k)]; }
    else zl = wrap(o.zh, 400);
    for (const line of zl) { ctx.fillText(line, 76, yy); yy += 36; }
  }
  ctx.restore();
  // 右下纸卡
  ctx.save(); ctx.fillStyle = 'rgba(242,237,225,.93)'; rr(ctx, 1420, 230, 440, 560, 6); ctx.fill();
  ctx.strokeStyle = hexA(COL.ink, 0.55); ctx.lineWidth = 2; rr(ctx, 1420, 230, 440, 560, 6); ctx.stroke(); ctx.restore();
  o.extra(ctx, t);
  // 左下印章
  const ks = slamK(t, o.t0 + 0.55, 0.16, 1.6);
  if (ks !== null) {
    ctx.save(); ctx.translate(250, 926); ctx.rotate(-0.1); ctx.scale(ks, ks);
    seal(ctx, 0, 0, 150, 150, 0, COL.ember, [{ t: o.letter, px: 112, font: 'disp', w: 800, y: 14 }], { lw: 7 });
    ctx.restore();
  }
  zhNote(ctx, o.cap, { color: COL.ink, tag: `PLATE ${o.letter} — ${o.latin}` });
  X(ctx, t, { id: o.id, label: `PLATE ${o.letter} — ${o.head}`, color: COL.ink, alpha: 0.82, marks: false });
}
function cardText(ctx, s, x, y, f, c, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.font = f; ctx.fillStyle = c; ctx.textBaseline = 'alphabetic'; ctx.fillText(s, x, y); ctx.restore(); }

export function S17(ctx, t) {
  plateBase(ctx, t, { id: 'S17', t0: 73.53, dur: 4.15, img: 'IM-13', letter: 'E', latin: 'SOLANUM', head: 'EGGPLANT', l1: "If I'm an eggplant", l2: 'Then I will give u my nutrients', zh: '如果我是茄子，就把营养都给你', t2: 75.29, extraImgs: ['IM-13b', 'IM-13c', 'IM-13d'], cap: '样张 E：如果我是茄子，就把营养全给你',
    extra(ctx, tt) {
      cardText(ctx, 'NUTRITION — PER SERVING', 1452, 286, F.mono(21, 700), COL.blue);
      ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.3); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(1452, 304); ctx.lineTo(1828, 304); ctx.stroke(); ctx.restore();
      const rows = [['Potassium', '421 mg'], ['Fiber', '4.2 g'], ['LOVE', '100% DV']];
      rows.forEach((r, i) => {
        const tl = 75.29 + i * 0.36; if (tt < tl) return;
        const k = slamK(tt, tl, 0.14, 1.25) ?? 1;
        ctx.save(); ctx.translate(1450, 372 + i * 92); ctx.scale(k, k);
        ctx.strokeStyle = COL.ember; ctx.lineWidth = 4; ctx.strokeRect(0, -26, 24, 24);
        ctx.font = F.mono(28, 700); ctx.fillStyle = i === 2 ? COL.ember : COL.ink; ctx.fillText(r[0], 36, 0);
        ctx.textAlign = 'right'; ctx.fillText(r[1], 382, 0); ctx.textAlign = 'left';
        ctx.strokeStyle = hexA(COL.ink, 0.25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(382, 22); ctx.stroke(); ctx.restore();
      });
      // 飘落的紫色网点
      for (let i = 0; i < 14; i++) { const ph = ((tt * 0.35 + i * 0.137) % 1); const px = 1000 + hash1(i * 7.3) * 380 + Math.sin(tt + i) * 20; const py = 720 + ph * 320; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.5; ctx.fillStyle = '#7A3FA8'; ctx.beginPath(); ctx.arc(px, py, 3 + hash1(i) * 3, 0, 6.3); ctx.fill(); ctx.restore(); }
    } });
}

export function S18(ctx, t) {
  plateBase(ctx, t, { id: 'S18', t0: 77.68, dur: 3.77, img: 'IM-14', letter: 'F', latin: 'TOMATO', head: 'TOMATO', l1: "If I'm a tomato", l2: 'Then I will give you antioxidants', zh: '如果我是番茄，就把抗氧化物给你', t2: 78.93, extraImgs: ['IM-14b', 'IM-14c'], swaps: [78.22, 78.65], cap: '样张 F：如果我是番茄，就把抗氧化物给你',
    extra(ctx, tt) {
      cardText(ctx, 'ANTIOXIDANT — MOLECULE', 1452, 286, F.mono(21, 700), COL.blue);
      if (tt < 78.9) return;
      const cx = 1640, cy = 560, R = 105, rot = (tt - 78.9) * 0.9;
      const nodes = [['LyC', COL.blue, 0], ['O₂', COL.ember, 2.094], ['•OH', COL.blue, 4.188]];
      const P = nodes.map(([lab, col, a]) => ({ lab, col, x: cx + Math.cos(a + rot) * R, y: cy + Math.sin(a + rot) * R * 0.82 }));
      ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.75); ctx.lineWidth = 5;
      P.forEach((p, i) => { const q = P[(i + 1) % 3]; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); });
      // 中心小环
      ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 6.3); ctx.stroke();
      P.forEach((p, i) => {
        const br = 1 + 0.05 * Math.sin(tt * 5 + i);
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 34 * br, 0, 6.3); ctx.fill();
        ctx.fillStyle = COL.paper; ctx.font = F.mono(22, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.lab, p.x, p.y + 1);
      });
      ctx.restore();
      cardText(ctx, 'RED, RIPE, FULL OF ELECTRONS', 1452, 742, F.mono(18, 700), hexA(COL.ink, 0.62));
    } });
}

export function S19(ctx, t) {
  plateBase(ctx, t, { id: 'S19', t0: 81.45, dur: 3.62, img: 'IM-15', letter: 'G', latin: 'TABBY CAT', head: 'TABBY CAT', l1: "If I'm a tabby cat", l2: 'Then I will purr for your enjoyment', zh: '如果我是虎斑猫，就为你打呼噜', t2: 82.56, extraImgs: ['IM-15b', 'IM-15c', 'IM-15d'], cap: '样张 G：如果我是虎斑猫，就为你打呼噜',
    extra(ctx, tt) {
      cardText(ctx, 'PURR — LIVE WAVEFORM', 1452, 286, F.mono(21, 700), COL.blue);
      const r = rmsAt(tt);
      // 呼噜波形
      ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 3.5; ctx.beginPath();
      for (let i = 0; i <= 110; i++) { const x = 1452 + i * 3.38; const env = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.11 - tt * 6)); const y = 470 + Math.sin(i * 0.62 - tt * 26) * env * (14 + 34 * r); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
      cardText(ctx, '40–60 Hz  ·  CALM', 1452, 540, F.mono(20, 700), hexA(COL.ink, 0.66));
      // 声波弧
      if (tt >= 82.56) {
        for (let k = 0; k < 3; k++) { const ph = ((tt - 82.56) * 0.85 + k / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.7; ctx.strokeStyle = COL.ember; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(1560, 690, 40 + ph * 130, -2.4, -0.7); ctx.stroke(); ctx.restore(); }
      }
    } });
  // PURR 拟声词
  if (t >= 82.56) {
    for (let k = 0; k < 2; k++) {
      const tl = 82.56 + k * 0.72; if (t < tl) continue; const u = t - tl; const bounce = Math.abs(Math.sin(u * 7)) * 16 * Math.exp(-u * 1.6);
      ctx.save(); ctx.translate(1000 + k * 150, 996 - bounce - k * 34); ctx.rotate(-0.06 + k * 0.1); ctx.font = F.serif(86, 700, true); ctx.fillStyle = k ? COL.blue : COL.ember; ctx.globalAlpha = 1 - clamp((u - 0.55) / 0.2, 0, 1); ctx.fillText('purr' + (k ? 'r' : ''), 0, 0); ctx.restore();
    }
  }
}

export function S20(ctx, t) {
  plateBase(ctx, t, { id: 'S20', t0: 85.07, dur: 3.56, img: 'IM-16', letter: 'H', latin: 'DEUS', head: 'GOD', l1: "If I'm the only God", l2: "Then you're the proof of my existence", zh: '如果我是唯一的神，你就是我存在的证明', t2: 86.21, extraImgs: ['IM-16b', 'IM-16c', 'IM-16d'], cap: '样张 H：如果我是唯一神，你就是我存在的证明',
    extra(ctx, tt) {
      // 旋转的曼陀罗细环
      ctx.save(); ctx.translate(960, 470); ctx.strokeStyle = hexA('#FFE9C8', 0.5); ctx.lineWidth = 2.5; ctx.setLineDash([26, 18]); ctx.lineDashOffset = -tt * 40;
      ctx.beginPath(); ctx.arc(0, 0, 392, 0, 6.3); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = 0.5; ctx.rotate(tt * 0.12); for (let i = 0; i < 24; i++) { ctx.rotate(6.283 / 24); ctx.beginPath(); ctx.moveTo(408, 0); ctx.lineTo(432, 0); ctx.stroke(); }
      ctx.restore();
      if (tt >= 86.21) {
        const k = ease.outCubic(clamp((tt - 86.21) / 0.5, 0, 1));
        // 见证者光点 + 细线
        const wx = 960, wy = 960; const br = 0.75 + 0.25 * Math.sin(tt * 5);
        ctx.save(); ctx.strokeStyle = hexA('#FFE2B0', 0.7 * k); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(wx, wy - 20); ctx.lineTo(lerp(wx, 950, k), lerp(wy - 20, 590, k)); ctx.stroke(); ctx.restore();
        glowDot(ctx, wx, wy, 70 * br, 'rgba(255,214,150,.9)', k); disc(ctx, wx, wy, 11, '#FFF4DE', k);
      }
      // 底部压暗（只压底，不碰右侧卡片）
      const g = ctx.createLinearGradient(0, 800, 0, H); g.addColorStop(0, 'rgba(6,8,18,0)'); g.addColorStop(1, 'rgba(6,8,18,.72)'); ctx.fillStyle = g; ctx.fillRect(500, 800, W - 500, H - 800);

      // ── 右侧方框内：神之证明卡（标题 / 鲸徽 / 三行属性 / 鲜明红章）
      ctx.save();
      ctx.fillStyle = 'rgba(250,246,236,.90)'; rr(ctx, 1424, 234, 432, 552, 3); ctx.fill();
      ctx.strokeStyle = hexA(COL.ink, 0.28); ctx.lineWidth = 1.5; rr(ctx, 1434, 244, 412, 532, 2); ctx.stroke();
      ctx.textBaseline = 'alphabetic';
      ctx.font = F.mono(19, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'DEUS — PROOF OF EXISTENCE', 1450, 280, 2.2, 'left');
      ctx.strokeStyle = hexA(COL.ink, 0.30); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(1450, 296); ctx.lineTo(1828, 296); ctx.stroke();
      // 鲸徽：放射光环 + 钴蓝剪影（同一只鲸的神格）
      const ex = 1640, ey = 404;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(tt * 0.22);
      for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; const r0 = 62 + (i % 2 ? 3 : 0), r1 = 72 + (i % 2 ? 8 : 0) + 2.2 * Math.sin(tt * 5 + i); ctx.strokeStyle = hexA(i % 2 ? COL.ember : '#E8A22E', 0.9); ctx.lineWidth = i % 2 ? 3 : 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke(); }
      ctx.restore();
      ring(ctx, ex, ey, 58, 2.5, hexA(COL.ink, 0.55), 0.8); ring(ctx, ex, ey, 48, 1.5, hexA(COL.ember, 0.8), 0.7);
      whaleSilhouette(ctx, ex, ey + 2, 0.135, 0, COL.blue);
      ctx.fillStyle = COL.paper; ctx.beginPath(); ctx.arc(ex + 23, ey - 6, 4, 0, 6.3); ctx.fill();
      ctx.font = F.mono(16, 700); ctx.fillStyle = hexA(COL.ink, 0.62); ctx.textAlign = 'center'; ctx.fillText('THE ONLY GOD  ·  THE ONLY WHALE', ex, 502); ctx.textAlign = 'left';
      // 三行属性
      const rows = [['OMNIPOTENCE', '∞'], ['OMNISCIENCE', '∞'], ['LOVE', '100% DV']];
      rows.forEach(([k, v], i) => {
        const y = 542 + i * 35;
        ctx.font = F.mono(20, 700); ctx.fillStyle = i === 2 ? COL.ember : COL.ink; ctx.fillText(k, 1450, y);
        ctx.textAlign = 'right'; ctx.fillStyle = i === 2 ? COL.ember : COL.blue; ctx.fillText(v, 1828, y); ctx.textAlign = 'left';
        ctx.strokeStyle = hexA(COL.ink, 0.16); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(1450, y + 10); ctx.lineTo(1828, y + 10); ctx.stroke();
      });
      ctx.restore();

      // 鲜明红章：砸在方框内下方（原来在框外且被底部压暗洗成浅金）
      if (tt >= 86.45) {
        const ks = slamK(tt, 86.45, 0.16, 1.5);
        if (ks !== null) {
          const shp = pulse(tt, 86.45, 0.15) * 5;
          ctx.save(); ctx.translate(1640 + (hash1(Math.floor(tt * 60)) - 0.5) * shp, 692); ctx.rotate(-0.035); ctx.scale(ks, ks);
          // 印章外的小星点
          for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.3, rr0 = 214 + 8 * Math.sin(tt * 6 + i); ctx.fillStyle = hexA(COL.ember, 0.75); ctx.beginPath(); ctx.arc(Math.cos(a) * rr0, Math.sin(a) * rr0 * 0.34, 3.2, 0, 6.3); ctx.fill(); }
          seal(ctx, 0, 0, 400, 112, 0, '#FF5A1E', [
            { t: 'PROOF OF EXISTENCE', px: 33, font: 'disp', w: 800, y: -2 },
            { t: 'WITNESS: YOU · 见 证 者 ： 你', px: 20, font: 'cjk', w: 700, y: 36, sp: 1.2 },
          ], { lw: 6 });
          ctx.restore();
        }
      }
    } });
}

// ── S21 F / M ─────────────────────────────────────────────
function imgHalf(ctx, img, half, cx, cy, rx, ry, opt = {}) {
  const iw = img.width, ih = img.height;
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(opt.sx ?? 1, opt.sy ?? 1);
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.clip();
  const s = Math.max((rx * 2) / (iw / 2), (ry * 2) / ih) * (opt.zoom ?? 1.08);
  const srcX = half === 'L' ? 0 : iw / 2, w2 = iw / 2;
  ctx.drawImage(img, srcX + w2 / 2 - (rx) / s * (opt.zoom ?? 1.08) * 1.0, ih / 2 - (ry) / s, (rx * 2) / s, (ry * 2) / s, -rx, -ry, rx * 2, ry * 2);
  ctx.restore();
}
export function S21(ctx, t) {
  paper(ctx);
  const t0 = 88.63, tf = 89.91;
  const sw = t >= tf ? clamp((t - tf) / 0.14, 0, 1) : 0;
  // 背景：两条斜向滚动的 F / M 字带（很淡，制造“可切换”的场）
  ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.16);
  ctx.font = F.disp(150, 800);
  for (let r = -2; r <= 2; r++) { const dir = r % 2 ? 1 : -1; const off = ((t - t0) * (60 + Math.abs(r) * 26)) % 240; ctx.fillStyle = hexA(r % 2 ? COL.ember : COL.blue, 0.055); for (let x = -1200 - off * dir; x < 1200; x += 240) ctx.fillText(r % 2 ? 'M' : 'F', x, r * 196); }
  ctx.restore();
  ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'SWITCH — GENDER  ·  PLATE I', 96, 132, 3.2, 'left');
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Switch my gender', 96, 200);
  if (t >= tf) { ctx.font = F.cjk(28, 600); ctx.fillStyle = hexA(COL.ink, 0.8); ctx.fillText('把性别也做成一枚可以换的版', 98, 242); } ctx.restore();
  // 拨动开关
  ctx.save(); ctx.translate(960, 560);
  ctx.fillStyle = COL.ink; rr(ctx, -16, -120, 32, 240, 16); ctx.fill();
  ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(0, lerp(-90, 90, ease.outBack(sw, 2)), 34, 0, 6.3); ctx.fill();
  ctx.strokeStyle = hexA(COL.ink, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke();
  // 扳动时的小火花
  const sp = pulse(t, tf, 0.22);
  if (sp > 0.02) { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + 0.3, r = 40 + (1 - sp) * 80; ctx.fillStyle = hexA(k % 2 ? COL.blue : COL.ember, sp); ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 4 + 4 * sp, 0, 6.3); ctx.fill(); } }
  ctx.restore();
  // 两枚勋章（IM-17 左右半张）：切换瞬间像翻牌一样横向压扁再弹回
  const img = C.IMG['IM-17'];
  const fk = t >= tf ? Math.abs(Math.cos((t - tf) * 7.5)) * Math.exp(-(t - tf) * 1.5) : 0;
  const sxv = 1 - 0.30 * fk;
  const dx = 8 * (1 - smoothstep(88.9, 90.3, t));
  const drawMedal = (cx, cy, half, col) => {
    ctx.save(); ctx.translate(cx - dx * (half === 'L' ? 1 : -1), cy); ctx.scale(sxv, 1); ctx.translate(-cx, -cy);
    // 外圈光晕环
    ring(ctx, cx, cy, 292, 5, col, 0.9); ring(ctx, cx, cy, 300, 2, COL.ink, 0.6);
    imgHalf(ctx, img, half, cx, cy, 284, 328, {});
    ctx.restore();
  };
  drawMedal(540, 592, 'L', COL.blue); drawMedal(1380, 592, 'R', COL.ember);
  // 翻牌时在勋章边缘扫过的高光
  if (fk > 0.05) { [540, 1380].forEach((cx) => { ctx.save(); ctx.globalAlpha = fk * 0.5; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(cx, 592, 292 * sxv, 328, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }); }
  // 大字母 F / M（带落版回弹）
  const kF = slamK(t, tf, 0.14, 1.6), kM = slamK(t, tf + 0.30, 0.14, 1.6);
  if (kF !== null) { ctx.save(); ctx.translate(268, 986); ctx.rotate(-0.04); ctx.scale(kF, kF); ctx.font = F.disp(230, 800); ctx.fillStyle = COL.blue; ctx.fillText('F', -40, 0); ctx.restore(); }
  if (kM !== null) { ctx.save(); ctx.translate(1650, 986); ctx.rotate(0.04); ctx.scale(kM, kM); ctx.font = F.disp(230, 800); ctx.fillStyle = COL.ember; ctx.fillText('M', -70, 0); ctx.restore(); }
  // 切换之后：从上方落下的 F / M 小纸片
  if (t >= tf) {
    for (let i = 0; i < 22; i++) {
      const u = t - tf - i * 0.045; if (u < 0) continue;
      const px = 720 + hash1(i * 3.7) * 1100 + Math.sin(u * 2 + i) * 26, py = -40 + u * (420 + hash1(i * 1.9) * 260);
      if (py > H + 40) continue;
      ctx.save(); ctx.translate(px, py); ctx.rotate(u * (1.4 + hash1(i) * 2) * (i % 2 ? 1 : -1)); ctx.globalAlpha = 0.88;
      ctx.fillStyle = i % 2 ? COL.blue : COL.ember; rr(ctx, -26, -26, 52, 52, 7); ctx.fill();
      ctx.fillStyle = COL.paper; ctx.font = F.disp(38, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(i % 2 ? 'M' : 'F', 0, 3); ctx.restore();
    }
  }
  X(ctx, t, { id: 'S21', label: 'SWITCH — GENDER', color: COL.ink, alpha: 0.8 });
}

// ── S23 S / M ─────────────────────────────────────────────
export function S23(ctx, t) {
  paper(ctx);
  const t0 = 95.28;
  ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'SWITCH — ROLE', 96, 150, 3.2, 'left');
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Oh, my switch role', 96, 222); ctx.restore();
  const img = C.IMG['IM-17'];
  const sw = ease.inOutCubic(fade(t, 96.95, 97.32));   // 两框交换位置
  const mrg = ease.inOutCubic(fade(t, 97.25, 97.7));    // 合并成齿轮环
  const lx = lerp(560, 1380, sw), rx = lerp(1360, 560, sw);
  const W0 = 440, H0 = 520;
  const cxL = lerp(lx, 960 + 80, mrg), cxR = lerp(rx, 960 - 80, mrg);
  const drawCard = (cx, half, col, label, rot) => {
    const ca = 1 - smoothstep(0.15, 0.8, mrg); if (ca <= 0.01) return;
    // 交错之前：两张卡片各自绕自身纵向中线翻转一整圈（96.10–96.72 / 96.32–96.94），填补前半段空拍
    const fu = clamp((t - (half === 'L' ? 96.10 : 96.32)) / 0.62, 0, 1);
    const fa = (fu > 0 && fu < 1) ? fu * 6.2832 : 0;
    const sx = Math.cos(fa);
    if (Math.abs(sx) < 0.04) return;
    ctx.save(); ctx.globalAlpha = ca; ctx.translate(cx, 560); ctx.rotate(rot); ctx.scale(sx, 1);
    ctx.fillStyle = '#FBF8F1'; rr(ctx, -W0 / 2, -H0 / 2, W0, H0, 6); ctx.fill();
    ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; rr(ctx, -W0 / 2, -H0 / 2, W0, H0, 6); ctx.stroke();
    if (mrg < 0.98) { ctx.save(); ctx.globalAlpha = (1 - mrg) * (sx < 0 ? 0.55 : 1); ctx.beginPath(); ctx.ellipse(0, -6, 168, 196, 0, 0, 6.3); ctx.clip(); imgHalf(ctx, img, half, 0, -6, 168, 196, {}); ctx.restore(); }
    if (sx < 0) { ctx.save(); ctx.fillStyle = 'rgba(10,12,18,.10)'; rr(ctx, -W0 / 2, -H0 / 2, W0, H0, 6); ctx.fill(); ctx.restore(); }
    ctx.font = F.mono(64, 700); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.fillText(label, 0, H0 / 2 + 76);
    ctx.restore();
  };
  // 卡片先画（否则合并后被白卡盖住中心的 S/M 与内环）
  drawCard(cxL, 'L', COL.blue, 'S.', -0.03 + 0.03 * sw);
  drawCard(cxR, 'R', COL.ember, 'M.', 0.03 - 0.03 * sw);
  // 合并后：双色齿轮环
  if (mrg > 0.02) {
    ctx.save(); ctx.translate(960, 540); ctx.rotate((t - 97.3) * 0.35);
    ctx.globalAlpha = mrg;
    for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283; const r1 = 238, r2 = 262; ctx.strokeStyle = i % 2 ? COL.blue : COL.ember; ctx.lineWidth = i % 2 ? 14 : 14; ctx.beginPath(); ctx.arc(0, 0, r1, a, a + 0.12); ctx.stroke(); }
    ring(ctx, 0, 0, 210, 10, COL.blue, 0.9, 0.2, Math.PI - 0.2); ring(ctx, 0, 0, 174, 10, COL.ember, 0.92, Math.PI + 0.2, 2 * Math.PI - 0.2);
    ring(ctx, 0, 0, 120, 4, COL.ink, 0.5, 0, 6.283);
    ctx.font = F.disp(92, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = COL.blue; ctx.fillText('S', 0, -14); ctx.fillStyle = COL.ember; ctx.fillText('M', 0, 62);
    ctx.restore();
  }
  // 背景螺旋
  if (t >= 97.3) { ctx.save(); ctx.translate(960, 540); ctx.strokeStyle = hexA(COL.blue, 0.14); ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i < 90; i++) { const a = i * 0.14 + t * 0.6 + k * 2.09; const r = 280 + i * 3.4; const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } ctx.restore(); }
  X(ctx, t, { id: 'S23', label: 'SWITCH — ROLE', color: COL.ink, alpha: 0.8 });
  zhNote(ctx, '再换一次：谁主谁从，也只是两枚咬合的齿轮', { color: COL.ink, tag: 'TO S, TO M' });
}

// ── S26 对焦（106.97–110.22）：尺寸 → 倾斜 → 模糊 → 取景框 / 轻闪 / 落片 ──
export function S26(ctx, t) {
  paper(ctx);
  const t0 = 106.97, B = [106.97, 107.43, 107.89, 108.35, 108.81];
  const b1 = B[1], b2 = B[2], b3 = B[3], b4 = B[4];
  const s1 = ease.outExpo(clamp((t - b1) / 0.26, 0, 1));
  const s2 = ease.outExpo(clamp((t - b2) / 0.28, 0, 1));
  const s3 = ease.outCubic(clamp((t - b3) / 0.32, 0, 1));
  const u4 = t - b4;
  const land = u4 >= 0 ? 1 : 0;
  // 初始：过大、倾斜、模糊；四次重音各修正一项
  const zoom = lerp(1.52, 1.0, s1);
  const rot = lerp(-0.155, -0.012, s2);
  const blur = lerp(17, 0, s3);
  const dropY = u4 >= 0 ? -78 * (1 - ease.outBack(clamp(u4 / 0.24, 0, 1), 1.7)) - Math.abs(Math.sin(u4 * 15)) * 10 * Math.exp(-u4 * 9) : -10;
  const bump = u4 >= 0 ? 1 + 0.025 * Math.exp(-u4 * 8) * Math.cos(u4 * 18) : 1;
  const PW0 = 1180, PH0 = 664;
  const img = C.IMG['IM-18'];
  // 照片（带白边、投影）
  ctx.save();
  ctx.translate(960, 545 + dropY); ctx.rotate(rot); ctx.scale(zoom * bump, zoom * bump);
  ctx.save(); ctx.shadowColor = 'rgba(30,22,8,.32)'; ctx.shadowBlur = 34 / zoom; ctx.shadowOffsetY = 14; ctx.fillStyle = '#FBF8F1'; ctx.fillRect(-PW0 / 2 - 16, -PH0 / 2 - 16, PW0 + 32, PH0 + 32); ctx.restore();
  if (blur > 0.05) ctx.filter = `blur(${blur.toFixed(2)}px)`;
  ctx.drawImage(img, -PW0 / 2, -PH0 / 2, PW0, PH0);
  ctx.filter = 'none';
  ctx.restore();
  // 对焦读数（相机的界面语言，不是准星）
  const rd = [
    ['FRAME', t < b1 ? '150%' : '100%', t >= b1], ['TILT', t < b2 ? '−8.9°' : '−0.7°', t >= b2], ['FOCUS', t < b3 ? '0.18' : '1.00', t >= b3], ['AF', t < b4 ? '…' : 'LOCK', t >= b4],
  ];
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.font = F.mono(24, 700);
  rd.forEach(([k, v, ok], i) => {
    const x = 470 + i * 250, y = 940; ctx.fillStyle = hexA(COL.ink, 0.55); ctx.fillText(k, x, y);
    ctx.fillStyle = ok ? (i === 3 ? COL.ember : COL.blue) : hexA(COL.ink, 0.5); ctx.fillText(v, x + 104, y);
    ctx.fillStyle = ok ? COL.ember : hexA(COL.ink, 0.2); ctx.beginPath(); ctx.arc(x + 86, y - 8, 6, 0, 6.3); ctx.fill();
  });
  ctx.restore();
  // 第 4 拍：四角取景框 + 轻闪 + 照片落下
  const kb = slamK(t, b4, 0.16, 1.9);
  if (kb !== null) {
    const pad = 30, x0 = 960 - PW0 / 2 - pad, y0 = 545 - PH0 / 2 - pad, x1 = 960 + PW0 / 2 + pad, y1 = 545 + PH0 / 2 + pad, L = 62;
    ctx.save(); ctx.translate(960, 545); ctx.scale(kb, kb); ctx.translate(-960, -545);
    ctx.strokeStyle = COL.ink; ctx.lineWidth = 9; ctx.lineCap = 'square'; ctx.lineJoin = 'miter';
    ctx.beginPath();
    ctx.moveTo(x0, y0 + L); ctx.lineTo(x0, y0); ctx.lineTo(x0 + L, y0);
    ctx.moveTo(x1 - L, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + L);
    ctx.moveTo(x1, y1 - L); ctx.lineTo(x1, y1); ctx.lineTo(x1 - L, y1);
    ctx.moveTo(x0 + L, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - L);
    ctx.stroke();
    ctx.fillStyle = COL.ember; ctx.fillRect(x1 - 96, y0 - 30, 92, 6); ctx.font = F.mono(20, 700); ctx.fillStyle = COL.ember; ctx.fillText('AF', x1 - 86, y0 - 42);
    ctx.restore();
    // 轻轻的快门闪：只提亮一点，不刺眼
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; fill(ctx, '#FFF8EC', 0.34 * pulse(t, b4, 0.09)); ctx.restore();
  }
  if (u4 >= 0.14) {
    const ks = slamK(t, b4 + 0.14, 0.16, 1.5);
    if (ks !== null) {
      ctx.save(); ctx.translate(1650, 946); ctx.rotate(-0.05); ctx.scale(ks * 0.92, ks * 0.92);
      seal(ctx, 0, 0, 470, 132, 0, COL.ember, [
        { t: 'REGISTERED ✓', px: 70, font: 'disp', w: 800, y: 8 },
        { t: '套 准 完 成 · 终 于 完 整', px: 25, font: 'cjk', w: 700, y: 46, sp: 2 },
      ], { lw: 7 });
      ctx.restore();
    }
  }
  ctx.save(); ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Finally be completion', 92, 130);
  ctx.font = F.mono(21, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'TWO PLATES · ONE WHALE · 0.0 px', 94, 170, 2.4, 'left'); ctx.restore();
  X(ctx, t, { id: 'S26', label: 'REGISTERED', color: COL.ink, alpha: 0.8, marks: false });
}
function cover0(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.width, h / img.height);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.drawImage(img, x + w / 2 - img.width * s / 2, y + h / 2 - img.height * s * 0.48, img.width * s, img.height * s); ctx.restore();
}

// ── S27 离版 / 留白 ───────────────────────────────────────
export function S27(ctx, t) {
  const t0 = 110.30;
  if (t < 112.0) {
    paper(ctx); const k = clamp((t - t0) / 1.7, 0, 1);
    ctx.save(); ctx.translate(960, 460); ctx.scale(1.0 + 0.03 * k, 1.0 + 0.03 * k); ctx.translate(-960, -460);
    ctx.fillStyle = '#FBF8F1'; ctx.fillRect(466, 176, 988, 556); ctx.save(); ctx.beginPath(); ctx.rect(480, 190, 960, 540); ctx.clip(); cover0(ctx, C.IMG['IM-18'], 480, 190, 960, 540); ctx.restore(); ctx.restore();
    // 冷下来：暖光被抽走
    fill(ctx, '#0E1A4A', k * 0.38);
    // 暖光小太阳落下
    if (k < 0.72) { const a = 1 - k / 0.72; glowDot(ctx, 1560, 230 + k * 220, 150, 'rgba(255,214,150,.55)', a); disc(ctx, 1560, 230 + k * 220, 30, '#FFE9C4', a); }
    ctx.save(); ctx.font = F.serif(62, 400, true); ctx.fillStyle = COL.paper; ctx.fillText('Though you have left', 92, 918);
    ctx.font = F.cjk(30, 600); ctx.fillStyle = hexA(COL.paper, 0.82); ctx.fillText('光暗下去了，印张开始变冷', 94, 972); ctx.restore();
    X(ctx, t, { id: 'S27', label: 'YOU HAVE LEFT', color: COL.paper, alpha: 0.8, marks: false });
    zhNote(ctx, '离版之一：暖光先走，她被留在纸上', { color: COL.paper, tag: 'THOUGH YOU HAVE LEFT' });
    return;
  }
  if (t < 115.60) {
    vid(ctx, 'V05', t, 112.0, { zoom: 1.03 + 0.03 * (t - 112.0) / 3.6, ox: -30 });
    let g = ctx.createLinearGradient(0, 0, 1040, 0); g.addColorStop(0, 'rgba(30,20,10,.82)'); g.addColorStop(0.6, 'rgba(30,20,10,.42)'); g.addColorStop(1, 'rgba(30,20,10,0)');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, 1040, H); ctx.restore();
    const tl = [111.98, 112.89, 113.75, 114.65, 115.60];
    let cur = -1; tl.forEach((x, i) => { if (t >= x) cur = i; });
    tl.forEach((x, i) => {
      if (t < x) return; const age = t - x; const isCur = i === cur;
      const k = lerp(1.25, 1, ease.outExpo(clamp(age / 0.16, 0, 1)));
      ctx.save(); ctx.globalAlpha = isCur ? 1 : Math.max(0.22, 0.5 - (cur - i) * 0.12);
      ctx.translate(92, 440 + i * 112); ctx.scale(k, k);
      ctx.font = F.serif(104, 400, true); ctx.fillStyle = isCur ? COL.paper : hexA(COL.paper, 0.75);
      ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 14; ctx.fillText('You have left', 0, 0);
      ctx.shadowBlur = 0; ctx.font = F.mono(22, 700); ctx.fillStyle = hexA(COL.ember, 0.95); ctx.fillText(`0${i + 1} / 05`, 6, 34);
      ctx.restore();
    });
    X(ctx, t, { id: 'S27', label: 'YOU HAVE LEFT', color: COL.paper, alpha: 0.8, marks: false });
    zhNote(ctx, '离版之二：每一声「你走了」，就有一张纸被风掀走', { color: COL.paper, tag: 'YOU HAVE LEFT ×5' });
    return;
  }
  // ── 115.60–116.60 孤立·上：留白里只剩她；虚线「你」在重音上被震散，字与纸片被风卷走
  if (t < 116.60) {
    paper(ctx); const k = clamp((t - 115.60) / 1.0, 0, 1);
    const beat = Math.pow(Math.max(0, Math.sin((t - 115.60) * Math.PI / 0.4605)), 6);
    const z = 1.10 - 0.09 * ease.outCubic(k) + 0.012 * beat;
    ctx.save(); ctx.translate(960, 560); ctx.scale(z, z); ctx.translate(-960, -560);
    // 冷白光斑与极淡的透视线（比 v5 多一层空间）
    ctx.save(); const sg = ctx.createRadialGradient(1160, 520, 60, 1160, 520, 760); sg.addColorStop(0, 'rgba(63,92,255,.08)'); sg.addColorStop(1, 'rgba(63,92,255,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.055); ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(960, 560); ctx.lineTo(960 + Math.cos(i * 0.785) * 1400, 560 + Math.sin(i * 0.785) * 900); ctx.stroke(); } ctx.restore();
    // 纸片横飞（从右往左被抽走，速度越来越快）
    for (let i = 0; i < 14; i++) {
      const h1 = hash1(i * 3.7 + 1.3), h2 = hash1(i * 7.1 + 2.9), h3 = hash1(i * 1.9 + 5.2);
      const u = clamp((t - 115.60 - h1 * 0.22) / (0.55 + h2 * 0.25), 0, 1); if (u <= 0 || u >= 1) continue;
      const px = lerp(1880, 980 - h3 * 240, ease.inCubic(u)), py = 200 + h2 * 680 + Math.sin(u * 6 + i) * 34;
      ctx.save(); ctx.translate(px, py); ctx.rotate(u * (2.6 + h3 * 2.2) * (i % 2 ? 1 : -1)); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.75;
      ctx.fillStyle = i % 3 === 0 ? COL.ember : (i % 3 === 1 ? '#FBF8F1' : COL.blue); rr(ctx, -42, -14, 84, 28, 3); ctx.fill();
      if (i % 3 === 1) { ctx.strokeStyle = hexA(COL.ink, 0.35); ctx.lineWidth = 1.5; ctx.stroke(); }
      ctx.restore();
    }
    // 虚线「你」：36 段虚线在重音上依次被震散，向外旋飞
    for (let i = 0; i < 36; i++) {
      const a0 = i / 36 * 6.2832 + 0.08, h = hash1(i * 5.17 + 0.4), h2 = hash1(i * 2.31 + 6.1);
      const sh = clamp((k - 0.08 - h * 0.22) / 0.56, 0, 1);
      const rad = 156 + ease.inCubic(sh) * (260 + h2 * 300);
      const ang = a0 + ease.inCubic(sh) * (1.5 + h * 2.4) * (i % 2 ? 1 : -1);
      const px = 1300 + Math.cos(ang) * rad, py = 500 + Math.sin(ang) * rad;
      const a = (1 - sh) * (0.55 + 0.20 * Math.sin(t * 2.2 + i));
      if (a <= 0.02) continue;
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.ember; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      const px2 = px + Math.cos(ang + 0.11) * 24, py2 = py + Math.sin(ang + 0.11) * 24;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px2, py2); ctx.stroke(); ctx.restore();
    }
    // 虚线圆的淡影（只剩原位）
    ctx.save(); ctx.setLineDash([6, 14]); ctx.strokeStyle = hexA(COL.ember, 0.14 * (1 - k * 0.6)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(1300, 500, 156, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    // 「你」字被抽离：上浮、旋转、褪色
    const lu = ease.inCubic(clamp((k - 0.10) / 0.72, 0, 1));
    ctx.save(); ctx.translate(1300 + lu * 70, 500 - lu * 130); ctx.rotate(lu * 0.85); ctx.globalAlpha = (1 - lu * 0.92);
    ctx.font = F.cjk(52, 700); ctx.fillStyle = COL.ember; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('你', 0, 0); ctx.restore();
    // 她的影子（被拉长）+ 小鲸抬头看着
    ctx.save(); ctx.fillStyle = 'rgba(40,30,18,.11)'; ctx.beginPath(); ctx.ellipse(790, 706, 250, 25, 0, 0, 6.3); ctx.fill(); ctx.restore();
    drawWhale(ctx, 790, 566 + Math.sin(t * 2.2) * 4, 0.54, t, { blink: t > 116.08 ? 0.95 : 0.0, mouth: 0.02, spout: 0, tailRot: -0.05 + Math.sin(t * 3.6) * 0.10 });
    // 飘尘（加速上浮）
    for (let i = 0; i < 34; i++) { const ph = ((t * (0.10 + hash1(i * 3.3) * 0.10) + hash1(i * 7.1)) % 1); const px = 120 + hash1(i * 1.7) * 1680, py = 960 - ph * 820; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.38; ctx.fillStyle = i % 3 ? COL.blue : COL.ember; ctx.beginPath(); ctx.arc(px + Math.sin(t + i) * 12, py, 2 + hash1(i * 9) * 2.8, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.restore();
    ctx.save(); ctx.font = F.serif(58, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('You have left me in isolation', 92, 150);
    ctx.font = F.cjk(28, 600); ctx.fillStyle = '#4E7A70'; ctx.fillText('你把我一个人留在这里', 94, 196);
    ctx.font = F.mono(21, 700); ctx.fillStyle = COL.ember; tracked(ctx, 'ISOLATION — 1 WHALE, 0 YOU', 94, 1000, 2.8, 'left'); ctx.restore();
    X(ctx, t, { id: 'S27', label: 'YOU HAVE LEFT', color: COL.ink, alpha: 0.8 });
    return;
  }
  // ── 116.60–117.67 孤立·下：深蓝反转镜头 —— 巨字 ISOLATION + 收拢的虚线环 + 失重碎屑（与上一段明显不同的一镜）
  {
    const u = clamp((t - 116.60) / (117.665 - 116.60), 0, 1);
    const burst = 1 + 0.10 * ease.inCubic(clamp((u - 0.72) / 0.28, 0, 1));
    const shake = 14 * Math.pow(clamp((u - 0.55) / 0.45, 0, 1), 2) + 7 * pulse(t, 116.60, 0.18);
    ctx.save();
    ctx.translate(960, 560); ctx.scale(burst, burst); ctx.translate(-960, -560);
    ctx.translate((hash1(Math.floor(t * 60)) - 0.5) * shake, (hash1(Math.floor(t * 60) + 5) - 0.5) * shake * 0.7);
    // 深蓝底
    const bg = ctx.createRadialGradient(960, 520, 60, 960, 540, 1150); bg.addColorStop(0, '#1C3A9E'); bg.addColorStop(0.42, '#0B1A52'); bg.addColorStop(1, '#040818');
    ctx.fillStyle = bg; ctx.fillRect(-80, -80, W + 160, H + 160);
    // 旋转光芒（蓝 + 橙）
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    sunRays(ctx, 960, 540, 22, 34, 1300, t * 0.55, '#7FA2FF', 0.10 + 0.10 * u, 0.28, 'lighter');
    sunRays(ctx, 960, 540, 18, 46, 1100, -t * 0.38 + 0.2, '#FF7A3A', 0.07 + 0.09 * u, 0.24, 'lighter');
    ctx.restore();
    // 逆向飞出的星屑/纸屑
    for (let i = 0; i < 80; i++) {
      const h1 = hash1(i * 2.7 + 1.1), h2 = hash1(i * 5.1 + 3.3), h3 = hash1(i * 1.3 + 7.7);
      const ang = h1 * 6.283 + u * (0.4 + h2 * 0.8) * (i % 2 ? 1 : -1);
      const rr0 = 90 + ((h2 + u * (0.5 + h3 * 0.8)) % 1) * 1050;
      const px = 960 + Math.cos(ang) * rr0, py = 540 + Math.sin(ang) * rr0 * 0.78;
      ctx.save(); ctx.globalAlpha = (0.25 + 0.5 * h3) * (0.35 + 0.65 * u); ctx.fillStyle = i % 4 === 0 ? COL.ember : (i % 4 === 1 ? '#DCE8FF' : '#7FA2FF');
      if (i % 5 === 0) { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - Math.cos(ang) * 70, py - Math.sin(ang) * 70); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(px, py, 1.6 + h3 * 3.4, 0, 6.3); ctx.fill(); }
      ctx.restore();
    }
    // 收拢的虚线环（橙）+ 反向蓝环
    const rr1 = lerp(520, 178, ease.inCubic(u)), rr2 = lerp(640, 250, ease.inCubic(u));
    ctx.save(); ctx.translate(960, 552); ctx.rotate(t * 1.1); ctx.setLineDash([40, 26]); ctx.lineDashOffset = -t * 260;
    ctx.strokeStyle = hexA(COL.ember, 0.88); ctx.lineWidth = 13; ctx.beginPath(); ctx.arc(0, 0, rr1, 0, 6.283); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(960, 552); ctx.rotate(-t * 0.8); ctx.setLineDash([16, 24]); ctx.lineDashOffset = t * 160;
    ctx.strokeStyle = hexA('#9FC0FF', 0.6); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, rr2, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    // 小鲸（带两片错位重影，像被镜头拉扯）
    ctx.save(); ctx.globalAlpha = 0.35; ctx.translate(-14, 0); whaleSilhouette(ctx, 960, 612, 0.62, 0, '#FF5A2E'); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.35; ctx.translate(14, 0); whaleSilhouette(ctx, 960, 612, 0.62, 0, '#4F79FF'); ctx.restore();
    drawWhale(ctx, 960, 606 + Math.sin(t * 7) * 3, 0.64, t, { blink: 0.0, mouth: 0.24, spout: 0.3, tailRot: -0.10 + Math.sin(t * 11) * 0.20, finRot: 0.35 + Math.sin(t * 9) * 0.25 });
    // 巨字
    const kS = ease.outExpo(clamp(u / 0.38, 0, 1));
    const sc = lerp(1.55, 1, kS) * (1 + 0.022 * pulse(t, 117.13, 0.2));
    const jx = (hash1(Math.floor(t * 60) * 1.7) - 0.5) * 10 * (0.4 + 0.6 * u);
    ctx.save(); ctx.translate(jx, 0);
    headline(ctx, 'ISOLATION', 960, 686, 226, {
      fill: '#F4F1E8', weight: 800, track: 4, align: 'center', scale: sc,
      shadows: [{ color: COL.ember, dx: 16, dy: 12, a: 0.95 }, { color: COL.blue, dx: -12, dy: -9, a: 0.95 }, { color: 'rgba(3,6,20,.7)', dx: 6, dy: 8, a: 0.85 }],
    });
    ctx.restore();
    // 上弧字 / 中文
    ctx.save(); ctx.textAlign = 'center'; ctx.font = F.mono(32, 700); ctx.fillStyle = hexA('#DCE8FF', 0.92);
    tracked(ctx, 'YOU HAVE LEFT ME IN', 960, 300, 9, 'center');
    ctx.font = F.cjk(34, 600); ctx.fillStyle = hexA('#F4F1E8', 0.92); tracked(ctx, '你把我一个人留在这里', 960, 760, 6, 'center'); ctx.restore();
    // 顶部/底部细线 + 计数
    ctx.save(); ctx.strokeStyle = hexA('#9FC0FF', 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(96, 118); ctx.lineTo(1824, 118); ctx.moveTo(96, 990); ctx.lineTo(1824, 990); ctx.stroke();
    ctx.font = F.mono(22, 700); ctx.fillStyle = hexA('#DCE8FF', 0.8); tracked(ctx, 'ISOLATION — 1 WHALE · 0 EXIT', 336, 1024, 3, 'left');
    ctx.textAlign = 'right'; ctx.fillStyle = hexA(COL.ember, 0.95); tracked(ctx, `LEFT × 0${Math.min(5, 1 + Math.floor(u * 5))} / 05`, 1824, 1024, 3, 'right'); ctx.restore();
    // 横向故障条
    for (let i = 0; i < 3; i++) { const seed = Math.floor(t * 24) + i * 13; if (hash1(seed * 3.7) > 0.62) { const gy = 150 + hash1(seed * 1.7) * 800, gh = 4 + hash1(seed * 5.1) * 16; ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = i % 2 ? 'rgba(220,232,255,.5)' : 'rgba(255,90,46,.55)'; ctx.fillRect(0, gy, W, gh); ctx.restore(); } }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9; fill(ctx, '#FFF4E6', smoothstep(0.92, 1.0, u) * 0.55); ctx.restore();
    X(ctx, t, { id: 'S27', label: 'YOU HAVE LEFT', color: COL.paper, alpha: 0.82, marks: false });
  }
}

// ── S28 擦除（碎片场 + 橡皮推过 → V-06）────────────────────
export function S28(ctx, t) {
  const t0 = 117.50, tV = 119.85;
  if (t < tV) {
    paper(ctx); const k = clamp((t - t0) / 2.35, 0, 1);
    const erX = lerp(1760, 240, clamp((t - 118.15) / 1.55, 0, 1));
    ctx.save(); ctx.translate(960, 560); ctx.scale(1.0 + 0.03 * ease.outCubic(k), 1.0 + 0.03 * ease.outCubic(k)); ctx.translate(-960, -560);
    drawWhale(ctx, 700, 576, 0.74, t, { blink: t > 119.2 ? 0.8 : 0, mouth: 0.04, spd: 1, tailRot: -0.05 + Math.sin(t * 1.5) * 0.07 });
    // 碎片群：被她吐出来的字词/数字，等在右边
    const FR = ['fragment', 'x = 0.041', 'no. 05', 'useless?', 'if (false)', 'ε = 0.001', 'unused', 'NaN', 'null', '0x5F', 'leftover', 'void', 'tmp', 'idea.id', 'TODO', '0.000', 'n = 117', 'maybe', 'again', 'why', 'if', 'or', 'then'];
    for (let i = 0; i < 36; i++) {
      const bx = 300 + hash1(i * 3.9 + 1) * 1340, by = 240 + hash1(i * 7.3 + 2) * 660;
      const x = bx + Math.sin(t * 1.3 + i) * 14;
      if (x < erX) {
        const dx = erX - x; const a2 = clamp(1 - dx / 150, 0, 1);
        if (a2 > 0) { ctx.save(); ctx.globalAlpha = a2 * 0.5; ctx.fillStyle = COL.ink; for (let q = 0; q < 5; q++) { ctx.beginPath(); ctx.arc(x + (hash1(i * 5 + q) - 0.5) * 50 * (1 + dx / 60), by + (hash1(i * 9 + q) - 0.5) * 40 * (1 + dx / 60), 1.6 + hash1(q + i) * 2.4, 0, 6.3); ctx.fill(); } ctx.restore(); }
        continue;
      }
      ctx.save(); ctx.translate(x, by + Math.sin(t * 2 + i * 1.7) * 6); ctx.rotate((hash1(i * 5.1) - 0.5) * 0.24);
      ctx.globalAlpha = 0.42 + 0.22 * Math.sin(t * 2 + i); ctx.font = F.mono(i % 3 === 0 ? 28 : 22, 700); ctx.fillStyle = i % 4 === 0 ? COL.ember : COL.blue; ctx.fillText(FR[i % FR.length], 0, 0); ctx.restore();
    }
    // 橡皮：从右往左推的滚筒
    if (t >= 118.1) {
      const ex = erX;
      ctx.save();
      ctx.fillStyle = '#FBF8F1'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 4; rr(ctx, ex, 140, 96, 820, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FF8A6B'; rr(ctx, ex + 12, 140, 30, 820, 10); ctx.fill();
      ctx.fillStyle = COL.ink; ctx.font = F.mono(19, 700); ctx.save(); ctx.translate(ex + 66, 172); ctx.rotate(Math.PI / 2); ctx.fillText('ERASER  ·  pointless fragments', 0, 0); ctx.restore();
      for (let q = 0; q < 14; q++) { const ph = ((t * 1.3 + q * 0.21) % 1); ctx.globalAlpha = (1 - ph) * 0.6; ctx.fillStyle = q % 2 ? '#E6C9A8' : COL.ink; ctx.beginPath(); ctx.arc(ex + 8 + hash1(q * 3.1) * 20 - ph * 30, 190 + hash1(q * 5.7) * 700 + ph * 60, 2 + hash1(q) * 3, 0, 6.3); ctx.fill(); }
      ctx.restore();
      ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = COL.ember; ctx.textAlign = 'right';
      const p = clamp((t - 118.15) / 1.55, 0, 1);
      ctx.fillText(`ERASE ${String(Math.round(p * 100)).padStart(3, '0')}%`, 1850, 96); ctx.restore();
    }
    ctx.restore();
    ctx.save(); ctx.font = F.serif(58, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('If I can, if I can', 92, 150);
    if (t >= 119.45) { ctx.fillStyle = COL.ember; ctx.fillText('Erase all the pointless fragments', 92, 214); }
    ctx.restore();
    X(ctx, t, { id: 'S28', label: 'ERASE THE FRAGMENTS', color: COL.ink, alpha: 0.8 });
    return;
  }
  // 用全局成片时钟取 V06：与 S29 的起始帧号/缩放逐帧连续（S28 的 tau = 全局 − 0.093）
  const tg = t + 0.093;
  vid(ctx, 'V06', tg, tV, { zoom: 1.028 + 0.022 * (tg - tV) / 4.8 });
  drawGrain(ctx, Math.floor(t * 30) * 1.7, 0.35);
  // 擦除进度 HUD（左上，小字；歌词让到下面）
  const p = clamp((tg - tV) / 4.4, 0, 1);
  ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = COL.ink; tracked(ctx, 'ERASING', 84, 132, 4, 'left');
  ctx.fillStyle = hexA(COL.ink, 0.22); rr(ctx, 84, 146, 380, 9, 4.5); ctx.fill(); ctx.fillStyle = COL.ember; rr(ctx, 84, 146, 380 * p, 9, 4.5); ctx.fill();
  ctx.font = F.mono(21, 700); ctx.fillStyle = COL.ember; ctx.fillText(String(Math.round(p * 100)).padStart(3, '0') + '%  pointless fragments', 84, 188);
  ctx.restore();
  ctx.save(); ctx.font = F.serif(52, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('If I can, if I can', 92, 962);
  ctx.fillStyle = COL.ember; ctx.fillText('Erase all the pointless fragments', 92, 1020); ctx.restore();
  X(ctx, t, { id: 'S28', label: 'ERASE THE FRAGMENTS', color: COL.ink, alpha: 0.82, marks: false });
}

// ── S29 残影与裂心（高潮释放版：残影倒卷成涡 → 巨型心裂开）──────
export function S29(ctx, t) {
  const tg = t - 0.063;            // 全局时钟：V06 帧号/缩放与 S28 结尾完全连续
  const t0 = 121.80, tH = 123.16, tSplit = 124.15;
  // ── 底：V-06 余像（与 S28 同帧同缩放）→ 纸色吞没
  const wash = smoothstep(122.05, 123.10, t);
  if (t < 123.25) {
    vid(ctx, 'V06', tg, 119.85, { zoom: 1.028 + 0.022 * (tg - 119.85) / 4.8 + 0.016 * ease.inOutCubic(clamp((tg - 121.74) / 3, 0, 1)) });
    fill(ctx, '#F2EDE1', wash * 0.94);
    drawGrain(ctx, Math.floor(t * 30) * 1.3, 0.3);
  } else { paper(ctx); }

  if (t < tH) {
    // ══ 第一段：碎片倒卷成涡（121.80 → 123.16）
    const v = clamp((t - 121.80) / 1.36, 0, 1);
    // 中心靶环
    const rrRing = 60 + 260 * ease.outCubic(v);
    ctx.save(); ctx.globalAlpha = (1 - v * 0.6) * 0.8; ctx.strokeStyle = COL.blue; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(960, 550, rrRing, 0, 6.283); ctx.stroke(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(960, 550, rrRing + 16 + 8 * Math.sin(t * 18), 0, 6.283); ctx.stroke(); ctx.restore();
    // 背景巨字（空心）
    ctx.save(); ctx.translate(960, 600); ctx.rotate(-0.05); ctx.textAlign = 'center'; ctx.font = F.disp(300, 800); ctx.lineWidth = 4; ctx.strokeStyle = hexA(COL.blue, 0.10 + 0.08 * v); ctx.strokeText('MAYBE', 0, 0); ctx.restore();
    // 被擦掉的碎片（字、纸屑、色块）从四周旋入中心
    const WORDS = ['maybe', 'again', 'if', 'why', 'stay', 'no', 'you', 'us', '0x00', 'null', 'void', 'left', '?', '∞', 'x', '≠'];
    const rnd = mulberry32(771);
    for (let i = 0; i < 170; i++) {
      const h1 = rnd(), h2 = rnd(), h3 = rnd(), h4 = rnd(), h5 = rnd();
      const delay = h1 * 0.34;
      const uu = clamp((t - (122.02 + delay)) / 0.72, 0, 1); if (uu <= 0) continue;
      const e = ease.inOutCubic(uu);
      const dir = i % 2 ? 1 : -1;
      const ang = h2 * 6.283 + dir * (0.5 + e * (2.4 + h3 * 2.2));
      const rad = lerp(1020 + h4 * 420, 40 + h5 * 150, e);
      const px = 960 + Math.cos(ang) * rad * 1.16, py = 555 + Math.sin(ang) * rad * 0.62;
      const alpha = Math.pow(Math.sin(uu * Math.PI), 0.55) * (0.55 + 0.4 * h5);
      if (alpha <= 0.02) continue;
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang + e * 4 * dir); ctx.globalAlpha = Math.min(0.95, alpha);
      if (i % 4 === 0) {
        ctx.fillStyle = i % 8 === 0 ? COL.ember : (i % 8 === 4 ? COL.blue : '#FF7FA3'); rr(ctx, -16 - h3 * 12, -8 - h4 * 5, 32 + h3 * 24, 16 + h4 * 10, 2); ctx.fill();
      } else if (i % 4 === 1) {
        ctx.strokeStyle = i % 8 === 1 ? COL.ember : COL.blue; ctx.lineWidth = 4; ctx.lineCap = 'round';
        for (let s = 0; s < 3; s++) { ctx.beginPath(); ctx.moveTo(-30 - s * 10, -8 + s * 8); ctx.lineTo(-80 - s * 14, -8 + s * 8); ctx.stroke(); }
      } else {
        ctx.font = i % 3 === 0 ? F.serif(26 + h5 * 20, 400, true) : F.mono(22 + h5 * 10, 700);
        ctx.fillStyle = i % 5 === 0 ? COL.ember : (i % 5 === 1 ? COL.blue : hexA(COL.ink, 0.72));
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(WORDS[Math.floor(h3 * WORDS.length) % WORDS.length], 0, 0);
      }
      ctx.restore();
    }
    // 底部计数（碎片 000 → 255，被吸走）
    ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = hexA(COL.ink, 0.55); tracked(ctx, `FRAGMENTS — ${String(255 - Math.round(ease.inCubic(v) * 255)).padStart(3, '0')} / 255`, 94, 1002, 2.6, 'left');
    ctx.textAlign = 'right'; ctx.fillStyle = COL.ember; tracked(ctx, 'THEN MAYBE — REWIND', 1826, 1002, 2.6, 'right'); ctx.restore();
    // 左下歌词
    ctx.save(); ctx.font = F.serif(54, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Then maybe, then maybe', 92, 150);
    ctx.font = F.mono(22, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'REWIND THE FRAGMENTS — MAYBE', 94, 190, 2.8, 'left'); ctx.restore();
    // 临近切换：白闪
    ctx.save(); ctx.globalAlpha = 0.75; fill(ctx, '#FFF4E6', smoothstep(0.90, 1.0, v)); ctx.restore();
    X(ctx, t, { id: 'S29', label: 'MAYBE — DISHEARTENED', color: COL.ink, alpha: 0.8 });
    return;
  }

  // ══ 第二段：裂心（123.16 → 125.48）—— 大心、心跳、光刃、爆裂
  const u = t - tH;
  const beat = Math.pow(Math.abs(Math.sin((t - tH) * Math.PI / 0.4605)), 8);
  const split = ease.inOutCubic(fade(t, tSplit, tSplit + 0.55));
  const grow = ease.outBack(clamp(u / 0.36, 0, 1), 1.55);
  const cx = 960, cy = 546, S = 236 * grow * (1 + 0.045 * beat + 0.085 * split);
  const endZoom = 1 + 0.06 * ease.inCubic(clamp((t - 125.02) / 0.46, 0, 1));
  ctx.save(); ctx.translate(960, 546); ctx.scale(endZoom, endZoom); ctx.translate(-960, -546);

  // 背景：旋转光芒 + 大号淡字
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  sunRays(ctx, cx, cy, 26, 30, 1300, t * 0.45, '#FF7FA3', 0.09 + 0.14 * split, 0.30, 'lighter');
  sunRays(ctx, cx, cy, 22, 40, 1200, -t * 0.35 + 0.3, '#6F8FFF', 0.06 + 0.10 * split, 0.26, 'lighter');
  ctx.restore();
  ctx.save(); ctx.translate(cx, cy + 8); ctx.textAlign = 'center'; ctx.font = F.disp(420, 800); ctx.lineWidth = 5; ctx.strokeStyle = hexA(COL.ember, 0.055 + 0.05 * split); ctx.strokeText('LOVE', 0, 0); ctx.restore();

  // 心裂开后的光刃（从裂缝往上、下喷出的光）
  if (split > 0.02) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const beam = ctx.createLinearGradient(0, cy - 30, 0, cy - 620);
    beam.addColorStop(0, `rgba(255,150,90,${0.55 * split})`); beam.addColorStop(0.5, `rgba(255,110,70,${0.20 * split})`); beam.addColorStop(1, 'rgba(255,90,46,0)');
    ctx.fillStyle = beam; ctx.beginPath(); ctx.moveTo(cx - 42 * split, cy - 20); ctx.lineTo(cx - 230 * split, cy - 620); ctx.lineTo(cx + 230 * split, cy - 620); ctx.lineTo(cx + 42 * split, cy - 20); ctx.closePath(); ctx.fill();
    sunRays(ctx, cx, cy - 30, 16, 28, 760, t * 1.2, '#FFD0A8', 0.22 * split, 0.22, 'lighter');
    ctx.restore();
  }

  // 裂心两半
  const drawHalf = (side) => {
    const off = split * (side < 0 ? -152 : 152), r0 = side * split * 0.19;
    ctx.save(); ctx.translate(cx + off, cy + split * 24); ctx.rotate(r0);
    ctx.save(); ctx.beginPath(); ctx.rect(side < 0 ? -S * 2 : 0, -S * 2.2, S * 2, S * 4.4); ctx.clip();
    heartPath(ctx, 0, -14, S); ctx.clip();
    const gr = ctx.createLinearGradient(-S, -S, S, S); gr.addColorStop(0, '#A8C6FF'); gr.addColorStop(0.36, '#4F79FF'); gr.addColorStop(0.72, '#FF5A8A'); gr.addColorStop(1, '#FFA0BC');
    ctx.fillStyle = gr; ctx.fillRect(-S * 2, -S * 2, S * 4, S * 4);
    // 半调网点
    ctx.fillStyle = 'rgba(255,255,255,.20)';
    for (let yy = -S * 1.1; yy < S * 1.2; yy += 13) for (let xx = -S * 1.5; xx < S * 1.5; xx += 13) { ctx.beginPath(); ctx.arc(xx + ((Math.round(yy / 13) & 1) ? 6.5 : 0), yy, 2.6, 0, 6.3); ctx.fill(); }
    // 高光
    ctx.save(); ctx.translate(-S * 0.42, -S * 0.30); ctx.rotate(-0.5); ctx.fillStyle = 'rgba(255,255,255,.30)'; ctx.beginPath(); ctx.ellipse(0, 0, S * 0.36, S * 0.12, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.restore();
    // 轮廓
    ctx.save(); ctx.beginPath(); ctx.rect(side < 0 ? -S * 2 : 0, -S * 2.2, S * 2, S * 4.4); ctx.clip();
    ctx.beginPath(); heartPath(ctx, 0, -14, S); ctx.strokeStyle = '#FF3F7E'; ctx.lineWidth = 11 + 5 * beat + 6 * split; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(255,110,150,.85)'; ctx.shadowBlur = 30 + 30 * split; ctx.stroke(); ctx.restore();
    ctx.restore();
  };
  if (grow > 0.02) { drawHalf(-1); drawHalf(1); }

  // 中央裂痕（橙色锯齿，随 split 向下撕开）
  if (split > 0.012 && grow > 0.5) {
    ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 11 + 8 * split; ctx.lineJoin = 'miter'; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(255,90,46,.95)'; ctx.shadowBlur = 26 + 24 * split;
    const n = 12; const yTop = cy - 14 - S * 0.35, yBot = cy - 14 + S * 0.92;
    const pts = []; for (let k = 0; k <= n; k++) { const f = k / n; const env = Math.sin(f * Math.PI); pts.push([cx + (hash1(k * 1.9 + 3.7) - 0.5) * 34 * env + split * (hash1(k * 5.3) - 0.5) * 10, lerp(yTop, yBot, f)]); }
    const last = Math.max(1, Math.ceil(ease.outCubic(clamp(split / 0.8, 0, 1)) * n));
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k <= last; k++) ctx.lineTo(pts[k][0], pts[k][1]); ctx.stroke(); ctx.restore();
  }

  // 爆裂碎片（T+124.15 起）
  if (t >= tSplit) {
    const dt = t - tSplit;
    for (let i = 0; i < 96; i++) {
      const h1 = hash1(i * 3.17 + 1.1), h2 = hash1(i * 7.31 + 2.3), h3 = hash1(i * 1.73 + 5.7);
      const ang = h1 * 6.283, sp = 260 + h2 * 900;
      const px = cx + Math.cos(ang) * (sp * dt + 40), py = cy + Math.sin(ang) * (sp * dt * 0.72 + 20) + 190 * dt * dt;
      const a = clamp(1 - dt / 1.15, 0, 1) * (0.55 + 0.4 * h3); if (a <= 0.02) continue;
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang + dt * (2 + h3 * 5)); ctx.globalAlpha = a;
      if (i % 5 === 0) heart(ctx, 0, 0, 11 + h3 * 12, i % 2 ? '#FF5A8A' : COL.ember, 1);
      else if (i % 5 === 1) { ctx.fillStyle = i % 2 ? '#FF7FA3' : COL.ember; rr(ctx, -13, -6, 26, 12, 2); ctx.fill(); }
      else { ctx.fillStyle = i % 3 === 0 ? COL.blue : (i % 3 === 1 ? COL.ember : '#FF7FA3'); ctx.beginPath(); ctx.arc(0, 0, 3 + h3 * 5, 0, 6.3); ctx.fill(); }
      ctx.restore();
    }
  }

  // 环绕的小字与小心（两圈反向旋转）
  if (grow > 0.3) {
    const aK = clamp((grow - 0.3) / 0.7, 0, 1);
    ctx.save(); ctx.globalAlpha = aK;
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 6.283 + (t - tH) * 0.9; const rx = 470 + Math.sin(t * 2 + i) * 14, ry = 322 + Math.cos(t * 1.7 + i) * 10;
      const px = cx + Math.cos(a) * rx, py = cy + 8 + Math.sin(a) * ry;
      if (i % 3 === 0) heart(ctx, px, py, 12 + (i % 2) * 4, i % 2 ? '#FF5A8A' : COL.blue, 0.9, Math.sin(t * 3 + i) * 0.3);
      else { ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2); ctx.font = F.mono(20 + (i % 4) * 2, 700); ctx.fillStyle = i % 4 === 0 ? COL.ember : hexA(COL.blue, 0.85); ctx.textAlign = 'center'; ctx.fillText(['maybe', 'stay', 'if', 'again', 'why', 'no'][i % 6], 0, 0); ctx.restore(); }
    }
    ctx.restore();
  }

  // 爱心从裂口升起
  if (t >= 124.22) { const h = clamp((t - 124.22) / 0.5, 0, 1); for (let i = 0; i < 9; i++) { const ph = ((t - 124.22) * (0.55 + i * 0.03) + i * 0.13) % 1; const px = cx + Math.sin(i * 2.1 + t * 1.4) * (60 + i * 18), py = cy - 80 - ph * 420; if (py < -40) continue; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.85 * h; ctx.font = F.serif(30 + (i % 3) * 10, 700, true); ctx.fillStyle = i % 2 ? '#FF5A8A' : COL.ember; ctx.fillText(i % 2 ? '♥' : '♡', px, py); ctx.restore(); } }

  // 冲击环
  if (t >= tSplit) { const dt2 = t - tSplit; ctx.save(); ctx.globalAlpha = clamp(1 - dt2 / 0.65, 0, 1) * 0.7; ctx.strokeStyle = '#FF7FA3'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, 140 + ease.outCubic(clamp(dt2 / 0.65, 0, 1)) * 840, 0, 6.283); ctx.stroke(); ctx.restore(); }

  ctx.restore(); // endZoom

  // 歌词
  ctx.save(); ctx.textAlign = 'left';
  ctx.font = F.serif(54, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Then maybe, then maybe', 92, 150);
  if (t >= 123.55) {
    const k = slamK(t, 123.55, 0.2, 1.35) ?? 1;
    ctx.save(); ctx.translate(92, 214); ctx.scale(k, k); ctx.font = F.serif(54, 400, true); ctx.fillStyle = COL.ember; ctx.fillText("You won't leave me so disheartened", 0, 0); ctx.restore();
  }
  ctx.font = F.cjk(28, 600); ctx.fillStyle = hexA(COL.ink, 0.8); ctx.fillText('也许，也许 —— 心从中间裂开，烫痕里全是没说完的话', 94, 262); ctx.restore();
  // 收尾纸色泛白
  ctx.save(); ctx.globalAlpha = 0.8; fill(ctx, '#FFF4E6', smoothstep(125.18, 125.46, t) * 0.55); ctx.restore();
  X(ctx, t, { id: 'S29', label: 'MAYBE — DISHEARTENED', color: COL.ink, alpha: 0.8 });
}

// ── S30 非法论证（v6：星空鲸图 × 4 层叠落下，全部打叉 REJECTED；顶部压「✗ ILLEGAL ARGUMENT」章）
// v6.1：T+125 改用「写实·神性」画风的鲸（对齐 S20 的神鲸图版 IM-16，不再用 Q 版小鲸）。
// 左上是 S20 的神鲸本尊（被当作论据一并驳回），其余三张是 IM-31a–c（同画风新图）；缺图时先用 IM-16 变换裁切兜底。
const STAR_SLOTS = [
  ['IM-16'],                       // 左上·后：神鲸原图
  ['IM-31a', 'IM-31d', 'IM-16'],   // 左上·前
  ['IM-31b', 'IM-31d', 'IM-16'],   // 右下·后
  ['IM-31c', 'IM-31d', 'IM-16'],   // 右下·前
];
function pickStarImg(slot) {
  for (const id of STAR_SLOTS[slot] || []) if (C.IMG[id]) return id;
  return 'IM-16';
}
// 兜底星空鲸（未生图时也能看清构图；同 whale2.js 的新鲸）
function starryWhaleArt(ctx, w, h, seed, t) {
  const g = ctx.createLinearGradient(0, 0, w * 0.3, h); g.addColorStop(0, '#0A1440'); g.addColorStop(0.45, '#12286E'); g.addColorStop(0.78, '#1B2A7A'); g.addColorStop(1, '#090F2E');
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
  // 星云
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const cols = ['63,92,255', '255,127,163', '120,92,255', '255,150,90'];
  for (let i = 0; i < 4; i++) { const hx = (hash1(seed * 3.1 + i * 7.7) - 0.5) * w * 0.9, hy = (hash1(seed * 5.3 + i * 2.9) - 0.5) * h * 0.85, rr0 = w * (0.22 + 0.16 * hash1(i + seed)); const ng = ctx.createRadialGradient(hx, hy, 0, hx, hy, rr0); ng.addColorStop(0, `rgba(${cols[i]},.42)`); ng.addColorStop(0.5, `rgba(${cols[i]},.14)`); ng.addColorStop(1, `rgba(${cols[i]},0)`); ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(hx, hy, rr0, 0, 6.3); ctx.fill(); }
  ctx.restore();
  // 星点与星座线
  const pts = [];
  for (let i = 0; i < 92; i++) { const px = (hash1(seed * 7.1 + i * 1.37) - 0.5) * w, py = (hash1(seed * 2.7 + i * 3.11) - 0.5) * h; const rr0 = 1 + hash1(i * 4.3 + seed) * 2.8; ctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(t * 1.8 + i)); ctx.fillStyle = i % 7 ? '#E6EEFF' : '#FFD9A8'; ctx.beginPath(); ctx.arc(px, py, rr0, 0, 6.3); ctx.fill(); if (i < 20) pts.push([px, py]); }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(160,190,255,.28)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 1; i < 12; i++) { if (i % 4 === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]); } ctx.stroke();
  // 月牙
  ctx.fillStyle = '#FFF2D2'; ctx.beginPath(); ctx.arc(w * 0.33, -h * 0.28, h * 0.10, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0D1B50'; ctx.beginPath(); ctx.arc(w * 0.33 + h * 0.045, -h * 0.28 - h * 0.025, h * 0.094, 0, 6.3); ctx.fill();
  // 大鲸
  ctx.save(); ctx.shadowColor = 'rgba(120,160,255,.75)'; ctx.shadowBlur = 28;
  drawWhale(ctx, 0, h * 0.24 + Math.sin(t * 2.2 + seed) * 4, w / 1150, t, { blink: 0.0, mouth: 0.10, spout: 0.25, tailRot: -0.05 + Math.sin(t * 2.4 + seed) * 0.10 });
  ctx.restore();
  // 漂浮星尘
  for (let i = 0; i < 14; i++) { const ph = ((t * 0.12 + i * 0.137 + seed * 0.11) % 1); ctx.globalAlpha = (1 - ph) * 0.7; ctx.fillStyle = i % 3 ? '#BFD4FF' : '#FFC69A'; ctx.beginPath(); ctx.arc((hash1(i * 3.3 + seed) - 0.5) * w, h * 0.45 - ph * h, 1.8 + hash1(i) * 2.4, 0, 6.3); ctx.fill(); }
  ctx.globalAlpha = 1; ctx.restore();
}
// 一张被否掉的星空鲸样张（带奶油相框、红叉、REJECTED 手写标）
function rejectedStarCard(ctx, imgId, slot, cx, cy, w, h, rot, age, t) {
  if (age < 0) return;
  const DROP = 0.36;
  const fall = clamp(age / DROP, 0, 1);
  const after = Math.max(0, age - DROP);
  const yoff = lerp(-1060, 0, ease.inCubic(fall)) - (after > 0 ? Math.abs(Math.sin(after * 17)) * 20 * Math.exp(-after * 7) : 0);
  const wob = (1 - fall) * 0.20;
  const settle = after > 0 ? Math.exp(-after * 7) * Math.sin(after * 22) * 0.018 : 0;
  const bw = w + 34, bh = h + 34;   // 奶油边框
  ctx.save(); ctx.translate(cx, cy + yoff); ctx.rotate(rot + wob + settle);
  if (fall < 1) { // 下落速度线
    ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.10); ctx.lineWidth = 4; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * bw * 0.22, -bh / 2 - 50 - 140 * fall); ctx.lineTo(k * bw * 0.22, -bh / 2 - 20 - 50 * fall); ctx.stroke(); } ctx.restore();
  }
  // 投影
  ctx.save(); ctx.fillStyle = 'rgba(26,18,8,.26)'; ctx.shadowColor = 'rgba(20,14,6,.38)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); ctx.restore();
  // 相框
  ctx.fillStyle = '#FBF8F1'; ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
  ctx.strokeStyle = hexA(COL.ink, 0.35); ctx.lineWidth = 2; ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
  // 图
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
  if (imgId) {
    const im = C.IMG[imgId];
    // 同一张神鲸图用作多格兜底时，按格位换裁切/镜像，避免四张一模一样
    const dup = imgId === 'IM-16' && slot > 0;
    const z = dup ? [1.0, 1.28, 1.34, 1.12][slot] : 1.0;
    const sc = Math.max(w / im.width, h / im.height) * z;
    const sw = w / sc, sh = h / sc;
    const sx = (im.width - sw) * (dup ? [0.5, 0.36, 0.64, 0.44][slot] : 0.5), sy = (im.height - sh) * (dup ? [0.5, 0.47, 0.52, 0.5][slot] : 0.5);
    if (dup && slot === 2) { ctx.save(); ctx.scale(-1, 1); ctx.drawImage(im, sx, sy, sw, sh, -w / 2, -h / 2, w, h); ctx.restore(); }
    else ctx.drawImage(im, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
  }
  else starryWhaleArt(ctx, w, h, slot + 1, t);
  // 冷调压暗，让红叉更醒目
  ctx.fillStyle = 'rgba(6,10,30,.10)'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.restore();
  // 手写大叉（两笔）
  const p1 = ease.outCubic(fade(age, DROP + 0.14, DROP + 0.34)), p2 = ease.outCubic(fade(age, DROP + 0.28, DROP + 0.48));
  ctx.save(); ctx.strokeStyle = '#E8321E'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(210,30,10,.35)'; ctx.shadowBlur = 8;
  const x0 = -w * 0.40, x1 = w * 0.40, y0 = -h * 0.38, y1 = h * 0.38;
  const stroke = (ax, ay, bx, by, pr) => { if (pr <= 0.01) return; ctx.lineWidth = 30; ctx.strokeStyle = 'rgba(255,248,240,.80)'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, pr), lerp(ay, by, pr)); ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#E8321E'; ctx.beginPath(); ctx.moveTo(ax, ay); const mx = (ax + bx) / 2 + 10, my = (ay + by) / 2 - 8; const qx = lerp(ax, mx, Math.min(1, pr * 2)), qy = lerp(ay, my, Math.min(1, pr * 2)); const ex = lerp(ax, bx, pr), ey = lerp(ay, by, pr); ctx.quadraticCurveTo(qx, qy, ex, ey); ctx.stroke(); };
  stroke(x0, y0, x1, y1, p1); stroke(x1, y0 - 4, x0, y1, p2);
  ctx.restore();
  // REJECTED 标
  if (age >= DROP + 0.40) {
    const k = slamK(age, DROP + 0.40, 0.12, 1.5) ?? 1;
    const a = clamp((age - (DROP + 0.40)) / 0.10, 0, 1);
    ctx.save(); ctx.translate(w * 0.20, h * 0.275); ctx.rotate(-0.065); ctx.scale(k, k); ctx.globalAlpha = a;
    ctx.fillStyle = '#FBF8F1'; rr(ctx, -176, -40, 352, 72, 6); ctx.fill();
    ctx.strokeStyle = '#E8321E'; ctx.lineWidth = 5; rr(ctx, -176, -40, 352, 72, 6); ctx.stroke();
    ctx.font = F.disp(46, 800); ctx.fillStyle = '#E8321E'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✗ REJECTED', 0, 0);
    ctx.restore();
  }
  // 编号
  ctx.save(); ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(COL.ink, 0.55); ctx.textAlign = 'left'; ctx.fillText(`PLATE 0${slot + 1} — CELESTIAL WHALE`, -w / 2, h / 2 + 29); ctx.restore();
  ctx.restore();
}
export function S30(ctx, t) {
  paper(ctx);
  const t0 = 125.33;
  // 极淡的底纹：斜向的红色“驳回”网格线
  ctx.save(); ctx.strokeStyle = hexA('#E8321E', 0.055); ctx.lineWidth = 2; for (let i = -2; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 200, 1080); ctx.lineTo(300 + i * 200, 0); ctx.stroke(); } ctx.restore();
  // 四张星空鲸样张：左上两张、右下两张，从上方依次层叠落下
  const W0 = 680, H0 = 382;
  const cards = [
    { cx: 470, cy: 352, rot: -0.055, tDrop: 125.55, slot: 0 },   // 左上·后
    { cx: 560, cy: 450, rot: 0.034, tDrop: 126.10, slot: 1 },    // 左上·前
    { cx: 1346, cy: 700, rot: 0.048, tDrop: 126.85, slot: 2 },   // 右下·后
    { cx: 1430, cy: 792, rot: -0.030, tDrop: 127.45, slot: 3 },  // 右下·前
  ];
  // 落纸时轻震
  const shake = 5 * pulse(t, 126.46, 0.14) + 5 * pulse(t, 126.81, 0.14) + 5 * pulse(t, 127.21, 0.14) + 6 * pulse(t, 127.81, 0.14);
  ctx.save(); ctx.translate((hash1(Math.floor(t * 60)) - 0.5) * shake, (hash1(Math.floor(t * 60) + 3) - 0.5) * shake * 0.7);
  cards.forEach((c) => { const age = t - c.tDrop; if (age >= 0) rejectedStarCard(ctx, pickStarImg(c.slot), c.slot, c.cx, c.cy, W0, H0, c.rot, age, t); });
  ctx.restore();
  // 右上角标题（章会压在它上面）
  ctx.save(); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(22, 700); ctx.fillStyle = COL.ember; tracked(ctx, 'CHALLENGING YOUR GOD', 1856, 92, 3.2, 'right');
  ctx.font = F.disp(44, 800); ctx.fillStyle = COL.ink; ctx.fillText('ARGUMENTS — REV. 02', 1856, 144);
  ctx.strokeStyle = hexA(COL.ink, 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1320, 160); ctx.lineTo(1856, 160); ctx.stroke(); ctx.restore();
  // 红章逐行砸下：1–3、5 压在样张上；第 4 枚（✗ ILLEGAL ARGUMENT）挪到右上角标题上
  const stamps = [
    [130.74, 'ILLEGAL', 566, 432, -0.09, 350, 104, 52],
    [131.14, 'ILLEGAL', 426, 326, 0.075, 300, 94, 46],
    [131.54, 'REJECTED', 1296, 690, -0.055, 340, 104, 48],
    [131.98, '✗ ILLEGAL ARGUMENT', 1608, 204, -0.055, 596, 120, 44],
    [132.50, 'ILLEGAL', 1218, 920, 0.055, 300, 92, 44],
  ];
  stamps.forEach(([tl, txt, sx, sy, rot, w, h, px]) => {
    const k = slamK(t, tl, 0.13, 1.55); if (k === null) return;
    const sh = pulse(t, tl, 0.14) * 7;
    for (let i = 0; i < 9; i++) { const a = hash1(i * 3.1 + tl) * 6.28, r = 60 + hash1(i + tl * 2) * 150 + pulse(t, tl, 0.3) * 40; ctx.save(); ctx.globalAlpha = Math.max(0, 0.6 - (t - tl) * 0.5); ctx.fillStyle = '#E8321E'; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * (w * 0.42 + r * 0.34), sy + Math.sin(a) * (h * 0.30 + r * 0.20), 3 + hash1(i * 9) * 5, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.translate(sx + (hash1(Math.floor(t * 60)) - 0.5) * sh, sy); ctx.rotate(rot); ctx.scale(k, k);
    // 给红章加一层奶白底，压住底下图片/文字仍清晰
    ctx.fillStyle = 'rgba(251,248,241,.86)'; rr(ctx, -w / 2, -h / 2, w, h, 4); ctx.fill();
    seal(ctx, 0, 0, w, h, 0, '#E8321E', [{ t: txt, px, font: 'disp', w: 800, y: px * 0.34 }], { lw: 7, alpha: 0.96 });
    ctx.restore();
  });
  // 左下歌词
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.font = F.serif(52, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('You have made some', 92, 920);
  if (t >= 130.74) { ctx.fillStyle = '#E8321E'; ctx.fillText('illegal arguments', 92, 978); } ctx.restore();
  X(ctx, t, { id: 'S30', label: 'ILLEGAL ARGUMENTS', color: COL.ink, alpha: 0.8, marks: t > 128.2 });
  zhNote(ctx, '非法论证：她拿爱当论据，被整张退回', { color: t >= 130.9 ? '#E8321E' : COL.ink, tag: 'CHALLENGING YOUR GOD' });
}

// ── S31 过载 BUILD（深蓝底、克制闪白、放大闪回图标）──────────
const ERRS = ['ERR 05  MISREGISTER +4.2mm', 'ERR 12  ILLEGAL ARGUMENT', 'WARN  OVERLOAD 91%', 'ERR 03  PAPER JAM', 'ERR 07  INK PRESSURE LOW', 'ERR 44  WHALE NOT FOUND', 'ERR 09  RECURSION LIMIT', 'WARN  MOTOR TEMP 88°C', 'ERR 21  PROOF REJECTED', 'ERR 05  MISREGISTER +8.0mm'];
export function S31(ctx, t) {
  const t0 = 134.38, tEnd = 147.45, p = clamp((t - t0) / (tEnd - t0), 0, 1);
  const NAVY = '#0C1430';
  // 深蓝底（不再是纯黑）
  let bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0E1838'); bg.addColorStop(0.6, '#0B1226'); bg.addColorStop(1, '#070C1C');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const inV = t >= 138.0;
  if (inV) {
    const desat = t > 143 ? clamp((t - 143) / 1.2, 0, 1) : 0;
    vid(ctx, 'V07', t, 138.0, { zoom: 1.02 + 0.05 * p + (t > 143 ? 0.02 * (t - 143) : 0), fy: 0.5 });
    fill(ctx, '#101A3A', 0.20 + 0.46 * desat);
  }
  // 警示斜纹
  ctx.save(); ctx.globalAlpha = 0.07 + 0.04 * Math.sin(t * 14) + 0.05 * p; ctx.fillStyle = COL.ember;
  const off = (t * (90 + 200 * p)) % 160;
  for (let i = -2; i < 15; i++) { const x = i * 160 + off; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 54, 0); ctx.lineTo(x - 46, H); ctx.lineTo(x - 100, H); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // 左侧错误日志
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(24, 700); ctx.fillStyle = COL.ember; tracked(ctx, 'OVERLOAD — BUILD', 64, 132, 3.4, 'left');
  const speed = 5 + 26 * p * p, rows = 15;
  const sc = (t - t0) * speed;
  for (let r = 0; r < rows; r++) {
    const idx = Math.floor(sc) + r; const frac = sc - Math.floor(sc);
    const y = 176 + (r - frac) * 30; if (y < 160) continue;
    const txt = `${String(Math.floor(t0 * 10 + idx * 0.37) % 9000 + 1000)}  ${ERRS[((idx % ERRS.length) + ERRS.length) % ERRS.length]}`;
    const a = (0.35 + 0.55 * (r / rows)) * (1 - r / (rows + 4));
    ctx.font = F.mono(21, r === 0 ? 700 : 500); ctx.fillStyle = /ERR/.test(txt) ? hexA(COL.ember, Math.min(1, a + 0.25)) : hexA(COL.paper, a);
    ctx.fillText(txt, 64, y);
  }
  ctx.restore();
  // 计数器 01 → 99
  const cnt = 1 + Math.floor(98 * Math.pow(p, 1.9));
  const cx = 150, cy = 962;
  ctx.save(); ctx.font = F.disp(210, 800); ctx.fillStyle = hexA(COL.ember, 0.95); ctx.fillText(String(cnt).padStart(2, '0'), cx + 7, cy + 7);
  ctx.fillStyle = COL.paper; ctx.fillText(String(cnt).padStart(2, '0'), cx, cy); ctx.restore();
  ctx.save(); ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.74); tracked(ctx, 'EXECUTION COUNT', cx + 4, cy + 36, 2.6, 'left'); ctx.restore();
  // 压力表
  ctx.save();
  gauge(ctx, 1750, 250, 112, 0.3 + 0.82 * p, { color: COL.ember, track: 'rgba(242,237,225,.18)', lw: 13 });
  ctx.textAlign = 'center'; ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.8); ctx.fillText('PRESSURE', 1750, 300 + 92);
  ctx.font = F.disp(34, 800); ctx.fillStyle = p > 0.82 ? COL.ember : COL.paper; ctx.fillText((0.3 + 0.85 * p).toFixed(2), 1750, 300 + 52);
  ctx.restore();
  // 闪回样张：整屏蓝色页面（像之前的蓝色 RUN 页）快速翻页，把已经停下的 V-07 底片完全盖住
  if (t >= 143.05) {
    const step = 0.30, idx = Math.floor((t - 143.05) / step), age = (t - 143.05) - idx * step;
    const blues = ['#3F5CFF', '#2F49E0', '#1E3596', '#4A66F2'];
    const kk = idx % 14;
    ctx.save();
    // ① 整屏蓝页底
    ctx.fillStyle = blues[idx % blues.length]; ctx.fillRect(0, 0, W, H);
    const rg = ctx.createRadialGradient(960, 480, 60, 960, 520, 1220);
    rg.addColorStop(0, 'rgba(255,255,255,.17)'); rg.addColorStop(0.52, 'rgba(255,255,255,0)'); rg.addColorStop(1, 'rgba(2,6,30,.46)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    // 半调网点底纹（缓慢下移）
    ctx.save(); ctx.fillStyle = 'rgba(242,237,225,.10)';
    const oy = (age * 60 + idx * 11) % 26;
    for (let yy = -26 + oy; yy < H + 26; yy += 26) { const row = Math.round((yy - oy) / 26); for (let xx = 20 + ((row & 1) ? 13 : 0); xx < W + 26; xx += 26) { ctx.beginPath(); ctx.arc(xx, yy, 2.3, 0, 6.3); ctx.fill(); } }
    ctx.restore();
    // ② 页内容（三种蓝色版面轮流，每 0.30s 翻一页）
    const pop = lerp(1.07, 1, ease.outExpo(clamp(age / 0.10, 0, 1)));
    const slam = lerp(1.6, 1, ease.outExpo(clamp(age / 0.09, 0, 1)));
    ctx.save(); ctx.translate(960, 540); ctx.scale(pop, pop); ctx.translate(-960, -540);
    if (idx % 3 === 0) {
      ctx.save(); ctx.shadowColor = 'rgba(2,6,26,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
      motive(ctx, kk % 12, 1360, 500, 2.9, t);
      ctx.textAlign = 'left'; ctx.font = F.disp(176, 800); ctx.fillStyle = COL.paper; ctx.fillText('EXECUTE', 96, 548);
      ctx.font = F.mono(30, 700); ctx.fillStyle = hexA(COL.paper, 0.86); tracked(ctx, `PROOF ${String(kk + 1).padStart(2, '0')} / 14 — OVERLOAD`, 102, 628, 4, 'left');
      ctx.restore();
      ctx.save(); ctx.translate(1420, 850); ctx.rotate(-0.09); ctx.scale(slam, slam);
      seal(ctx, 0, 0, 470, 176, 0, COL.ember, [{ t: 'EXECUTE', px: 86, font: 'disp', w: 800, y: 30 }], { lw: 11, alpha: 0.96 });
      ctx.restore();
    } else if (idx % 3 === 1) {
      ctx.save(); ctx.shadowColor = 'rgba(2,6,26,.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10;
      motive(ctx, kk % 12, 960, 568, 4.3, t);
      ctx.textAlign = 'center'; ctx.font = F.disp(148, 800); ctx.fillStyle = hexA(COL.paper, 0.95); ctx.fillText('EXECUTION', 960, 172);
      ctx.font = F.mono(28, 700); ctx.fillStyle = hexA(COL.paper, 0.86); tracked(ctx, `ILLEGAL PROOF — REJECTED — ${String(kk + 1).padStart(2, '0')} / 14`, 960, 986, 4, 'center');
      ctx.restore();
    } else {
      ctx.save(); ctx.translate(960, 540); ctx.rotate(-0.06); ctx.textAlign = 'left'; ctx.font = F.disp(206, 800);
      ctx.fillStyle = hexA(COL.paper, 0.94); for (let q = -2; q <= 1; q++) ctx.fillText('EXECUTE  ·  EXECUTE  ·  EXECUTE', -1080 + ((t * 520 + idx * 173) % 420), q * 250 + 20);
      ctx.restore();
      ctx.save(); ctx.translate(1600, 290); ctx.rotate(0.06); ctx.scale(lerp(1.3, 1, ease.outExpo(clamp(age / 0.09, 0, 1))), lerp(1.3, 1, ease.outExpo(clamp(age / 0.09, 0, 1))));
      ctx.fillStyle = '#FBF8F1'; rr(ctx, -170, -170, 340, 340, 16); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; rr(ctx, -170, -170, 340, 340, 16); ctx.stroke();
      ctx.save(); ctx.beginPath(); rr(ctx, -160, -160, 320, 320, 12); ctx.clip(); motive(ctx, kk % 12, 0, 0, 1.5, t); ctx.restore(); ctx.restore();
    }
    ctx.restore();
    // ③ 页间整屏闪白（极短，只做翻页闪）
    if (age < 0.045) { ctx.fillStyle = `rgba(255,244,226,${(0.26 * (1 - age / 0.045)).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
  }
  // 收束成白色（保留，稍微柔和）
  if (t > 146.7) {
    const k = ease.inCubic(clamp((t - 146.7) / 0.72, 0, 1));
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + 0.2; const r1 = lerp(1200, 40, k), r2 = lerp(1600, 0, k); ctx.strokeStyle = `rgba(255,240,220,${0.28 * k})`; ctx.lineWidth = 3 + 6 * k; ctx.beginPath(); ctx.moveTo(960 + Math.cos(a) * r1, 500 + Math.sin(a) * r1); ctx.lineTo(960 + Math.cos(a) * r2, 500 + Math.sin(a) * r2); ctx.stroke(); }
    ctx.restore();
    glowDot(ctx, 960, 500, 80 + 500 * k, 'rgba(255,238,214,.95)', k);
  }
  ctx.save(); ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.62); ctx.textAlign = 'right';
  ctx.fillText(t < 138 ? 'STANDBY — WARMING UP' : t < 143 ? 'RUNNING — DO NOT APPROACH' : 'CRITICAL — CONVERGENCE', 1856, 132); ctx.restore();
  X(ctx, t, { id: 'S31', label: 'OVERLOAD — BUILD', color: COL.paper, alpha: 0.8, marks: t < 143.05 });
}

// ── S33 余波（v6：改用 V15 实拍底片前 1.87s——余烬散、小鲸眨眼、第一批红章入画；无 V15 时退回代码版）──
export function S33(ctx, t) {
  const v15 = C.SEQ['V15'];
  if (v15 && v15.frames) {
    const t0 = 162.70, k = clamp((t - t0) / 0.9, 0, 1);
    vid(ctx, 'V15', t, t0);
    // 起手一层暖橙余温（接高潮爆炸），0.9s 内褪尽
    if (k < 1) glowDot(ctx, 960, 620, 640, 'rgba(255,150,90,.30)', 0.85 * (1 - k));
    ctx.save(); ctx.textBaseline = 'alphabetic';
    ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'AFTERMATH — EXECUTION 07', 96, 128, 3.2, 'left');
    ctx.font = F.serif(56, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('If I can, if I can', 92, 982);
    ctx.restore();
    X(ctx, t, { id: 'S33', label: 'AFTERMATH — IF I CAN', color: COL.ink, alpha: 0.8 });
    return;
  }
  s33Fallback(ctx, t);
}
function s33Fallback(ctx, t) {
  const t0 = 162.70, k = clamp((t - t0) / 1.0, 0, 1);
  paper(ctx);
  // 余烬烟尘从顶部退去
  ctx.save(); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(34,26,22,${0.50 * (1 - k)})`); g.addColorStop(0.42, `rgba(34,26,22,${0.22 * (1 - k)})`); g.addColorStop(1, 'rgba(34,26,22,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  // 中心暖光（爆炸余温）
  glowDot(ctx, 960, 640, 520, 'rgba(255,150,90,.22)', 0.75 * (1 - k * 0.55) + 0.12);
  // 余烬
  for (let i = 0; i < 34; i++) { const h1 = hash1(i * 3.3 + 1.1), h2 = hash1(i * 5.7 + 2.3), h3 = hash1(i * 7.1 + 4.9); const ph = ((t - t0) * (0.35 + h3 * 0.45) + h1) % 1; const px = 420 + h2 * 1080 + Math.sin(t * 2 + i) * 24, py = 760 - ph * 560; const a = (1 - ph) * (0.55 + 0.35 * h3) * (0.4 + 0.6 * (1 - k * 0.5)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = i % 3 ? 'rgba(255,120,60,.9)' : '#FFD0A0'; ctx.beginPath(); ctx.arc(px, py, 2.2 + h3 * 4.2, 0, 6.3); ctx.fill(); ctx.restore(); }
  // 小鲸从中央冒出来（0.45s 弹出，带一点回弹）
  const pop = clamp((t - t0) / 0.5, 0, 1);
  const eb = ease.outBack(pop, 1.7);
  const wy = 618 + (1 - eb) * 80 + Math.sin(t * 3.4) * 5;
  // 落点阴影 + 光环
  ctx.save(); ctx.fillStyle = 'rgba(40,30,18,.12)'; ctx.beginPath(); ctx.ellipse(960, 792, 250 * eb, 26 * eb, 0, 0, 6.3); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.35 * (1 - k * 0.4); ctx.strokeStyle = COL.ember; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(960, 770, 330 + 20 * Math.sin(t * 5), 58, 0, 0, 6.3); ctx.stroke(); ctx.restore();
  drawWhale(ctx, 960, wy, 0.76 * lerp(0.72, 1, eb), t, { blink: 0.0, mouth: 0.12 + 0.05 * Math.sin(t * 4), spout: 0.22, tailRot: -0.06 + Math.sin(t * 3.6) * 0.12, finRot: 0.35 + Math.sin(t * 4.2) * 0.14 });
  // 冷却中的 EXECUTION 章（在右侧错开）
  const st = t - (t0 + 0.42);
  if (st > 0) {
    const ks = slamK(t, t0 + 0.42, 0.14, 1.5) ?? 1;
    ctx.save(); ctx.translate(1470, 628); ctx.rotate(-0.045); ctx.scale(ks, ks);
    const cool = lerp(1, 0.25, ease.outCubic(k));
    seal(ctx, 0, 0, 450, 166, 0, '#D84522', [{ t: 'EXECUTION', px: 84, font: 'disp', w: 800, y: 20 }, { t: '第 七 次 印 · 刚 落 下', px: 22, font: 'cjk', w: 700, y: 58, sp: 3 }], { lw: 9, alpha: 0.52 + 0.40 * cool });
    ctx.restore();
  }
  // 纸面浮字
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'AFTERMATH — EXECUTION 07', 96, 128, 3.2, 'left');
  ctx.font = F.serif(56, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('If I can, if I can', 92, 982);
  ctx.font = F.cjk(27, 600); ctx.fillStyle = hexA(COL.ink, 0.78); ctx.fillText('余波：烟散了，她又从纸中央坐了起来', 94, 1022);
  ctx.restore();
  X(ctx, t, { id: 'S33', label: 'AFTERMATH — IF I CAN', color: COL.ink, alpha: 0.8 });
}

// ── S35 焦痕回魂 ──────────────────────────────────────────
export function S35(ctx, t) {
  const t0 = 169.61, k = clamp((t - t0) / 2.16, 0, 1);
  vid(ctx, 'V08', t, t0, { zoom: 1.02 + 0.04 * ease.inOutCubic(k) });
  // 缺口透出的暖光
  glowDot(ctx, 1010, 880, 300 + 40 * Math.sin(t * 3), 'rgba(255,186,110,.34)', 0.75 + 0.25 * pulse(t, t0, 0.6));
  // 热浪
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const yy = 700 + i * 70 + Math.sin(t * 2 + i) * 12; const g = ctx.createLinearGradient(0, yy - 24, 0, yy + 24); g.addColorStop(0, 'rgba(255,180,110,0)'); g.addColorStop(0.5, 'rgba(255,180,110,.06)'); g.addColorStop(1, 'rgba(255,180,110,0)'); ctx.fillStyle = g; ctx.fillRect(300, yy - 24, 1300, 48); } ctx.restore();
  ctx.save(); ctx.font = F.serif(60, 400, true); ctx.fillStyle = COL.paper; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12; ctx.fillText('If I can have you back', 92, 150);
  ctx.font = F.cjk(29, 600); ctx.fillStyle = hexA(COL.paper, 0.9); ctx.fillText('如果我能把你换回来 —— 缺口里还亮着暖光', 94, 200); ctx.restore();
  X(ctx, t, { id: 'S35', label: 'IF I CAN HAVE YOU BACK', color: COL.paper, alpha: 0.8, marks: false });
  zhNote(ctx, '焦痕回魂：鲸还完好，烧掉的恰好是「你」的形状', { color: COL.paper, tag: 'IF I CAN HAVE YOU BACK' });
}

// ── S37 困在环里 ──────────────────────────────────────────
export function S37(ctx, t) {
  const t0 = 173.11, k = clamp((t - t0) / 3.85, 0, 1);
  vid(ctx, 'V09', t, t0, { zoom: 1.03 + 0.05 * ease.inOutCubic(k) });
  // 环上绕圈的小鲸
  const cx = 960, cy = 470, R = 330;
  for (let j = 0; j < 3; j++) {
    const a = (t - t0) * 1.9 - j * 0.5;
    whaleSilhouette(ctx, cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.86, 0.17, a + Math.PI / 2, hexA('#9FC0FF', 0.85 - j * 0.28));
  }
  // 沿环旋转的字
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((t - t0) * 0.35);
  ctx.font = F.mono(28, 700); ctx.fillStyle = hexA(COL.paper, 0.62); ctx.textBaseline = 'middle';
  const word = 'trapped · trapped · trapped · trapped · ';
  const chars = [...word], n = chars.length, rr0 = 372;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283; ctx.save(); ctx.rotate(a); ctx.translate(0, -rr0); ctx.fillText(chars[i], 0, 0); ctx.restore(); }
  ctx.restore();
  // 结尾转暖
  const wm = smoothstep(176.35, 176.96, t);
  if (wm > 0) { fill(ctx, PEACH, wm * 0.32); fill(ctx, '#FFF2E2', wm * 0.12); }
  ctx.save(); ctx.font = F.serif(60, 400, true); ctx.fillStyle = COL.paper; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 12;
  ctx.fillText('Though we are trapped', 92, 146); if (t >= 174.80) { ctx.fillStyle = hexA(PEACH, 0.95); ctx.fillText('We are trapped, ah', 92, 212); } ctx.restore();
  X(ctx, t, { id: 'S37', label: 'TRAPPED IN THE LOOP', color: COL.paper, alpha: 0.8, marks: false });
  zhNote(ctx, '困在环里：她追着自己的尾巴，一圈又一圈', { color: COL.paper, tag: 'WE ARE TRAPPED, AH' });
}

// ── S38 情书版 · 研习 ─────────────────────────────────────
export function S38(ctx, t) {
  const t0 = 176.96, tV = 177.20;
  if (t < tV) still(ctx, 'IM-10', {}); else vid(ctx, 'V10', t, tV, { zoom: 1.0 + 0.03 * clamp((t - tV) / 6, 0, 1) });
  // 左侧奶油渐隐，托住文字
  let g = ctx.createLinearGradient(0, 0, 980, 0); g.addColorStop(0, 'rgba(242,237,225,.86)'); g.addColorStop(0.62, 'rgba(242,237,225,.52)'); g.addColorStop(1, 'rgba(242,237,225,0)');
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, 980, H); ctx.restore();
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(22, 700); ctx.fillStyle = '#D9467A'; tracked(ctx, 'EDITION 07 — ROSE INK  ·  STUDY NOTES', 92, 156, 3.0, 'left');
  ctx.font = F.disp(74, 800); ctx.fillStyle = COL.ink; ctx.fillText('STUDY NOTES', 88, 250);
  ctx.font = F.serif(34, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('on properly lo-o-ove', 94, 300);
  ctx.strokeStyle = hexA(COL.ink, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(94, 326); ctx.lineTo(800, 326); ctx.stroke();
  const notes = [
    [177.25, 'i.', 'love begins as a stain that will not dry.'],
    [177.95, 'ii.', 'love is a loop with no exit.'],
    [178.55, 'iii.', 'love is a proof that requires two.'],
  ];
  notes.forEach(([tl, no, s], i) => { if (t < tl) return; const n = Math.floor((t - tl) * 40); const y = 412 + i * 74; ctx.font = F.serif(42, 400, true); ctx.fillStyle = COL.ink; ctx.fillText(no, 94, y); ctx.fillText(s.slice(0, n), 156, y); });
  if (t >= 178.2) { ctx.font = F.mono(21, 700); ctx.fillStyle = '#D9467A'; ctx.fillText('① she re-reads line ii every night.', 100, 700); if (t >= 178.45) ctx.fillText('② proof of existence: pending — see p. 148', 100, 732); }
  ctx.restore();
  // lo-o-ove 拉宽
  const k = slamK(t, 178.79, 0.3, 1.25);
  if (k !== null) {
    ctx.save(); ctx.translate(92, 930); ctx.scale(k, k); ctx.font = F.serif(128, 700, true); ctx.fillStyle = '#E0447A';
    ctx.shadowColor = 'rgba(255,127,163,.5)'; ctx.shadowBlur = 22;
    tracked(ctx, 'lo-o-ove', 0, 0, lerp(4, 26, ease.outCubic(clamp((t - 178.79) / 0.5, 0, 1))), 'left'); ctx.restore();
  }
  X(ctx, t, { id: 'S38', label: 'STUDY NOTES ON LOVE', color: COL.ink, alpha: 0.78, marks: false });
  zhNote(ctx, '情书版：她第一次为自己研习爱', { color: PLUM, tag: 'ROSE INK — FIRST ENTRY', alpha: 0.85 });
}

// ── S41 自由与困在爱里 ────────────────────────────────────
// S41 前半（tau 187.97–189.26 “Though you are free”）：v6.2 重做——
// 奶油纸上开着一扇拱窗，窗里是清晨的光；一只折纸小鲸从字行下抬起头、穿过被光推开的窗棂飞走，
// 标题里的 “free” 四个字母也松开、跟着飞出画框；纸片、小纸鸟与金尘一起被风带走，尾迹洒下的玫粉墨点落成下一镜的粉海。
// ── 折纸小鲸（v6.3）：一张双面纸（外蓝、内米白）折出的座头鲸 ─────────────
// 真实折法结构（侧视）：鱼基础型沿背脊双层对折 → 背脊成折棱；尾端内翻成 V 形双叶尾鳍（中缝折棱，可开合扑动）；
// 吻端回折成方钝头，下颌折出嘴缝；喉腹沟压成手风琴褶带；体侧下缘斜压出长胸鳍；背脊后段压折小背鳍；贴纸圆眼。
function origamiWhale(ctx, px, py, sc, rot, al, tt, lift, u) {
  const LN = '#1E2B84';
  const path = (a) => { ctx.beginPath(); a.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
  const pline = (a, col, w, k2 = 1) => { ctx.save(); ctx.globalAlpha = al * k2; ctx.beginPath(); a.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
  const rotP = (p, c, a) => { const dx = p[0] - c[0], dy = p[1] - c[1], cs = Math.cos(a), sn = Math.sin(a); return [c[0] + dx * cs - dy * sn, c[1] + dx * sn + dy * cs]; };
  const lg = (x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };

  const fl = Math.sin(tt * 18) * (0.035 + 0.13 * lift);
  const finA = Math.sin(tt * 18 + 0.85) * (0.03 + 0.09 * lift);
  const dorA = Math.sin(tt * 18 + 1.7) * (0.02 + 0.055 * lift);

  const nose = [160, 20], sTop = [150, -6], fore = [116, -34], apex = [38, -58], bMid = [-30, -48], sT = [-102, -16], sM = [-102, -4], sB = [-100, 10];
  const bRear = [-26, 44], bLow = [12, 60], chest = [62, 62], throat = [118, 52], chin = [142, 42], jawH = [66, 33];
  const TU = [-188, -62], NV = [-148, -6], TL = [-176, 48];
  const tu = rotP(TU, sT, fl), tl = rotP(TL, sB, -fl * 0.85);
  const n1 = rotP(NV, sT, fl * 0.55), n2 = rotP(NV, sB, -fl * 0.45), nv = [(n1[0] + n2[0]) / 2, (n1[1] + n2[1]) / 2];

  ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = al; ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  // 纸面上的落影（离纸越远越淡）
  ctx.save(); ctx.globalAlpha = al * 0.14 * (1 - clamp(u, 0, 1)); ctx.fillStyle = '#2A2140';
  ctx.beginPath(); ctx.ellipse(-4, 120, 150, 12, 0, 0, 6.3); ctx.fill(); ctx.restore();

  const body = [nose, sTop, fore, apex, bMid, sT, tu, nv, tl, sB, bRear, bLow, chest, throat, chin];
  path(body); ctx.fillStyle = LN; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 3.2; ctx.stroke();

  // ── 折面（全部裁在鲸形剪影内）──
  ctx.save(); path(body); ctx.clip();
  // 体侧主面：窗光自右上，向尾部渐暗
  ctx.fillStyle = lg(150, -44, -34, 66, [[0, '#D9E4FF'], [0.24, '#B3C8FF'], [0.52, '#8CA6FB'], [0.78, '#708CF4'], [1, '#5E7AEA']]);
  ctx.fillRect(-210, -110, 400, 230);
  // 尾鳍上叶（受光）
  path([sT, tu, nv, sM]); ctx.fillStyle = lg(sT[0], sT[1], tu[0], nv[1], [[0, '#C8D8FF'], [0.5, '#98B1FB'], [1, '#7B96F5']]); ctx.fill();
  // 尾鳍下叶（背光）
  path([sM, nv, tl, sB]); ctx.fillStyle = lg(sM[0], sM[1], tl[0], tl[1], [[0, '#6280EE'], [0.5, '#4D68DE'], [1, '#3B54CB']]); ctx.fill();
  // 下颌折面（折向下，略暗）
  path([nose, jawH, chest, throat, chin]); ctx.fillStyle = lg(150, 26, 78, 62, [[0, '#92ABFA'], [0.5, '#718DF3'], [1, '#5E7AEA']]); ctx.fill();
  // 喉腹沟褶带（风琴褶：岭亮谷暗）
  const PB = [[140, 43], throat, chest, bLow, bRear];
  const PT = [[134, 30], [112, 39], [60, 47], [10, 45], [-22, 31]];
  const pat = (q, i) => [PB[i][0] + (PT[i][0] - PB[i][0]) * q, PB[i][1] + (PT[i][1] - PB[i][1]) * q];
  path([...PB, ...PT.slice().reverse()]); ctx.fillStyle = lg(128, 40, -20, 54, [[0, '#829DF8'], [0.55, '#6D89F2'], [1, '#5D79E9']]); ctx.fill();
  for (let s2 = 1; s2 <= 4; s2++) {
    const q = s2 / 5;
    pline([0, 1, 2, 3, 4].map((i) => pat(q, i)), 'rgba(28,40,126,.52)', 2.1);
    pline([0, 1, 2, 3, 4].map((i) => pat(Math.max(0.02, q - 0.10), i)), 'rgba(238,244,255,.66)', 1.4);
  }
  pline(PT, 'rgba(28,40,126,.38)', 1.7);
  // 体中线大折痕：嘴角 → 尾根
  pline([[60, 34], [-102, -3]], 'rgba(28,40,126,.24)', 2.0);
  ctx.restore();

  // ── 折棱与纸边（外层）──
  pline([sTop, fore, apex, bMid, sT].map((p) => [p[0], p[1] + 2.8]), 'rgba(244,248,255,.62)', 2.2);   // 背脊双层折棱（亮）
  pline([sM, nv], 'rgba(255,255,255,.55)', 1.6);                                                        // 尾鳍中缝折棱
  pline([[sM[0], sM[1] + 2.6], [nv[0], nv[1] + 2.6]], 'rgba(22,32,104,.42)', 1.6);
  pline([tu, nv, tl], 'rgba(255,246,232,.72)', 1.5);                                                    // 尾鳍后缘纸边
  pline([chin, throat, chest, bLow, bRear], 'rgba(255,246,232,.72)', 1.4);                              // 腹缘纸边（露出纸芯）
  pline([sB, bRear], 'rgba(255,246,232,.5)', 1.2);

  // ── 背鳍：背脊后段压折起的小三角 ──
  { const dc = [-34, -46], d1 = rotP([-16, -52], dc, dorA), d2 = rotP([-52, -41], dc, dorA), dt = rotP([-44, -84], dc, dorA);
    ctx.save(); ctx.shadowColor = 'rgba(16,24,72,.42)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = -3; ctx.shadowOffsetY = 5;
    path([d1, dt, d2]); ctx.fillStyle = lg(-40, -84, -34, -42, [[0, '#DFE9FF'], [0.5, '#ADC3FF'], [1, '#8AA6FA']]); ctx.fill(); ctx.restore();
    path([d1, dt, d2]); ctx.strokeStyle = LN; ctx.lineWidth = 2.4; ctx.stroke();
    pline([[d1[0] - 2, d1[1] - 2], [dt[0] + 3, dt[1] + 4]], 'rgba(255,255,255,.5)', 1.6); }

  // ── 胸鳍：体侧下缘斜压出的长鳍，随拍微摆 ──
  { const fc = [60, 40], r1 = rotP([96, 24], fc, finA), r2 = rotP([32, 52], fc, finA), rt = rotP([-4, 118], fc, finA);
    ctx.save(); ctx.shadowColor = 'rgba(16,24,72,.5)'; ctx.shadowBlur = 9; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 7;
    path([r1, r2, rt]); ctx.fillStyle = lg(92, 22, -4, 116, [[0, '#D3E0FF'], [0.4, '#A6BEFC'], [1, '#748FF6']]); ctx.fill(); ctx.restore();
    path([r1, r2, rt]); ctx.strokeStyle = LN; ctx.lineWidth = 2.6; ctx.stroke();
    pline([r2, rt], 'rgba(255,246,232,.8)', 1.5);                                                       // 鳍后缘纸边
    pline([[lerp(r2[0], r1[0], 0.1) + 1, lerp(r2[1], r1[1], 0.1) + 2.4], [lerp(r2[0], r1[0], 0.92) + 1, lerp(r2[1], r1[1], 0.92) + 2.4]], 'rgba(24,34,112,.5)', 1.8); // 鳍根折痕
    pline([r1, rt], 'rgba(255,255,255,.45)', 1.5); }

  // ── 嘴缝与喷气孔 ──
  ctx.save(); ctx.beginPath(); ctx.moveTo(nose[0] - 2, nose[1] + 1); ctx.quadraticCurveTo(110, 23, jawH[0], jawH[1]);
  ctx.strokeStyle = 'rgba(20,30,100,.8)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(nose[0] - 5, nose[1] + 6); ctx.quadraticCurveTo(106, 30, jawH[0] + 3, jawH[1] + 5);
  ctx.strokeStyle = 'rgba(255,246,232,.5)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
  pline([[125, -22], [130, -23]], 'rgba(22,32,104,.55)', 2.2);
  pline([[133, -22], [136, -23]], 'rgba(22,32,104,.4)', 2.0);

  // ── 贴纸眼（米白圆贴 + 墨点 + 高光），手作感 ──
  ctx.save(); ctx.shadowColor = 'rgba(16,24,72,.4)'; ctx.shadowBlur = 4; ctx.shadowOffsetX = 1.5; ctx.shadowOffsetY = 2;
  ctx.beginPath(); ctx.arc(100, 7, 7.4, 0, 6.3); ctx.fillStyle = '#FFF6E6'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.arc(100, 7, 7.4, 0, 6.3); ctx.strokeStyle = LN; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.beginPath(); ctx.arc(101.2, 7.6, 3.5, 0, 6.3); ctx.fillStyle = '#18214F'; ctx.fill();
  ctx.beginPath(); ctx.arc(102.4, 6.2, 1.4, 0, 6.3); ctx.fillStyle = '#FFFFFF'; ctx.fill();

  ctx.restore();
}

function s41Free(ctx, t) {
  const t0 = 187.97, t1 = 189.26;
  const k = clamp((t - t0) / (t1 - t0), 0, 1), tt = t - t0;
  paper(ctx);
  // 从 S40 接过来的余温：纸中央残着一点粉晕，随着“放飞”渐渐化成霞光
  ctx.save(); const rg = ctx.createRadialGradient(880, 650, 20, 880, 650, 760);
  rg.addColorStop(0, `rgba(255,127,163,${0.15 * (1 - k * 0.55)})`); rg.addColorStop(0.6, `rgba(255,170,190,${0.07 * (1 - k * 0.4)})`); rg.addColorStop(1, 'rgba(255,170,190,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); ctx.restore();

  // 镜头：轻推近，并随鲸向窗（右上）带一点
  ctx.save(); ctx.translate(960, 540); const zc = 1 + 0.05 * ease.inOutCubic(k); ctx.scale(zc, zc); ctx.translate(-960 - 16 * k, -540 - 9 * k);

  // ── 拱窗 ──
  const wx = 1576, wTop = 212, wBot = 880, wHalf = 178;
  const winPath = (c, inset = 0) => { const r = wHalf - inset; c.beginPath(); c.moveTo(wx - r, wBot - inset); c.lineTo(wx - r, wTop + 190); c.arc(wx, wTop + 190, r, Math.PI, 0); c.lineTo(wx + r, wBot - inset); c.closePath(); };
  // 窗内：清晨的天光
  ctx.save(); winPath(ctx, 16); ctx.clip();
  const sky = ctx.createLinearGradient(0, wTop, 0, wBot);
  sky.addColorStop(0, '#FFF9E8'); sky.addColorStop(0.42, '#FFE4B6'); sky.addColorStop(0.76, '#FFC6D0'); sky.addColorStop(1, '#FF9FBA');
  ctx.fillStyle = sky; ctx.fillRect(wx - wHalf, wTop, wHalf * 2, wBot - wTop);
  const sunY = 474 + 42 * (1 - ease.outCubic(clamp(k / 0.9, 0, 1)));
  glowDot(ctx, wx - 4, sunY, 250, 'rgba(255,246,214,.95)', 0.85);
  disc(ctx, wx - 4, sunY, 68, '#FFFDF2', 0.96);
  // 薄云
  for (let i = 0; i < 4; i++) {
    const cx = wx - 118 + i * 68 + Math.sin(tt * 0.8 + i) * 16, cy = 306 + i * 46;
    ctx.save(); ctx.globalAlpha = 0.34; ctx.fillStyle = '#FFFDF6';
    ctx.beginPath(); ctx.ellipse(cx, cy, 72 - i * 6, 15, 0.05, 0, 6.3); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 34, cy - 9, 44, 12, -0.04, 0, 6.3); ctx.fill(); ctx.restore();
  }
  // 窗光里的金尘
  for (let i = 0; i < 18; i++) {
    const ph = (tt * 0.55 + i * 0.193) % 1; const px = wx - 130 + hash1(i * 3.7) * 260 + Math.sin(tt * 2 + i) * 10, py = 640 - ph * 420;
    ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85; ctx.fillStyle = i % 3 ? '#FFF6D8' : '#FFD0DC';
    ctx.beginPath(); ctx.arc(px, py, 1.8 + hash1(i) * 2.4, 0, 6.3); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  // 窗框（奶油木框 + 墨线）
  ctx.save(); winPath(ctx, 0); ctx.strokeStyle = '#EFE2CC'; ctx.lineWidth = 30; ctx.stroke(); ctx.strokeStyle = hexA(COL.ink, 0.62); ctx.lineWidth = 3.2; ctx.stroke(); winPath(ctx, 17); ctx.strokeStyle = hexA(COL.ink, 0.30); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  // 窗棂：四根竖栏（+ 一道横档），鲸飞近时从中间断开、被光吸走
  const midY = 646;
  [-96, -32, 32, 96].map((d) => wx + d).forEach((bx, i) => {
    const jo = clamp((k - (0.42 + i * 0.03)) / 0.24, 0, 1), e = ease.inCubic(jo);
    if (jo < 1) {
      ctx.save(); ctx.strokeStyle = `rgba(26,24,22,${0.80 * (1 - jo * jo)})`; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.save(); ctx.translate(bx, midY); ctx.rotate((i % 2 ? 1 : -1) * 0.38 * e); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, lerp(wTop + 190 - midY + 4, -40, e)); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(bx, midY); ctx.rotate((i % 2 ? -1 : 1) * 0.32 * e); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, lerp(wBot - midY, 70, e)); ctx.stroke(); ctx.restore();
      ctx.restore();
    }
    if (jo > 0.02 && jo < 0.98) { const a = Math.sin(jo * Math.PI); for (let q = 0; q < 5; q++) { const ang = i * 1.7 + q * 1.257; glowDot(ctx, bx + Math.cos(ang) * (18 + 70 * jo), midY + Math.sin(ang) * (26 + 80 * jo), 13, 'rgba(255,214,150,.9)', a * 0.75); } }
  });
  // 光从窗口漫到纸面
  const okLight = ease.outCubic(k);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; sunRays(ctx, wx, 500, 20, 96, 1100, 0.2 + tt * 0.25, '#FFE9C2', 0.075 + 0.11 * okLight, 0.25, 'lighter'); ctx.restore();
  const spill = ctx.createRadialGradient(wx - 130, 520, 60, wx - 130, 520, 920);
  spill.addColorStop(0, `rgba(255,224,170,${0.30 * okLight})`); spill.addColorStop(0.55, `rgba(255,200,170,${0.12 * okLight})`); spill.addColorStop(1, 'rgba(255,200,170,0)');
  ctx.save(); ctx.fillStyle = spill; ctx.fillRect(0, 0, W, H); ctx.restore();
  // 窗下纸面的光斑
  ctx.save(); ctx.globalAlpha = 0.20 * okLight; ctx.fillStyle = '#FFE3B0'; ctx.beginPath(); ctx.ellipse(wx - 20, 930, 190, 26, 0, 0, 6.3); ctx.fill(); ctx.restore();

  // ── 折纸小鲸：从字行下抬头 → 起飞 → 穿过窗棂 ──
  const u = ease.inOutCubic(clamp((k - 0.16) / 0.66, 0, 1));
  const P0 = [846, 706], P1 = [1012, 372], P2 = [1706, 388];
  const pathAt = (uu) => [ (1 - uu) * (1 - uu) * P0[0] + 2 * (1 - uu) * uu * P1[0] + uu * uu * P2[0], (1 - uu) * (1 - uu) * P0[1] + 2 * (1 - uu) * uu * P1[1] + uu * uu * P2[1] ];
  const [bx, by] = pathAt(u);
  const lift = ease.outCubic(clamp((k - 0.16) / 0.14, 0, 1));
  const wSc = lerp(1.0, 0.52, u) * (0.86 + 0.14 * lift);
  const wRot = lerp(0.02, -0.52, u) + Math.sin(tt * 23) * 0.05 * lift * (1 - u * 0.5) - 0.10 * lift * (1 - u);
  // 尾迹：玫粉墨点 + 小爱心（按历史轨迹取样，像一条拖在后面的霞带）
  if (k > 0.17) {
    for (let j = 1; j <= 20; j++) {
      const kj = k - j * 0.018; if (kj < 0.16) break;
      const uj = ease.inOutCubic(clamp((kj - 0.16) / 0.66, 0, 1)); const [jx0, jy0] = pathAt(uj);
      const jx = jx0 + Math.sin(j * 2.4) * 10, jy = jy0 + Math.cos(j * 1.9) * 8 + j * j * 0.34;
      const a = (1 - j / 21) * 0.85, rad = lerp(11, 2.4, j / 20);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = j % 3 === 0 ? '#FF5F97' : j % 3 === 1 ? '#FFA9C4' : '#FFE1EA';
      ctx.beginPath(); ctx.arc(jx, jy, rad, 0, 6.3); ctx.fill();
      if (j % 5 === 2) heart(ctx, jx + 14, jy - 6, 9 + (j % 3) * 2, '#FF7FA8', a * 0.9, Math.sin(j) * 0.35);
      ctx.restore();
    }
  }
  const wAl = 1 - smoothstep(0.90, 1.0, u);
  // 起跳时脚下一小圈纸尘
  if (k > 0.14 && k < 0.36) { const q = (k - 0.14) / 0.22; for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3; ctx.save(); ctx.globalAlpha = (1 - q) * 0.62; ctx.fillStyle = i % 2 ? '#FFE7C8' : '#DCE4FF'; ctx.beginPath(); ctx.arc(846 + Math.cos(a) * (42 + 78 * q), 772 + Math.sin(a) * (10 + 20 * q), 3 + (i % 3), 0, 6.3); ctx.fill(); ctx.restore(); } }
  if (wAl > 0.01) origamiWhale(ctx, bx, by, wSc, wRot, wAl, tt, lift, u);
  // 抵达窗口的星爆
  if (u > 0.84) { const q = (u - 0.84) / 0.16; for (let i = 0; i < 12; i++) { const a = i * 0.5236 + 0.2, r = 44 + 130 * q; glowDot(ctx, 1706 + Math.cos(a) * r, 388 + Math.sin(a) * r * 0.85, 17, 'rgba(255,240,206,.95)', (1 - q) * 0.9); } }

  // ── 被风带走的纸片 / 小纸鸟 ──
  for (let i = 0; i < 28; i++) {
    const ks = 0.17 + hash1(i * 3.1 + 1.2) * 0.38; if (k < ks) continue;
    const p = clamp((k - ks) / 0.56, 0, 1); if (p >= 1) continue; const e = ease.inCubic(p);
    const sx0 = 480 + hash1(i * 1.7) * 820, sy0 = 640 + hash1(i * 2.9) * 190;
    const dx = lerp(sx0, 1660 + (hash1(i * 5.3) - 0.5) * 480, e), dy = lerp(sy0, 320 + (hash1(i * 7.7) - 0.5) * 300, e) - Math.sin(p * Math.PI) * (50 + hash1(i) * 90);
    const rot = hash1(i * 4.1) * 6.3 + p * (5 + hash1(i * 9.0) * 6), sz = 9 + hash1(i * 6.7) * 13;
    ctx.save(); ctx.translate(dx, dy); ctx.rotate(rot); ctx.globalAlpha = Math.sin(Math.min(1, p * 1.1) * Math.PI * 0.5 + 0.0) * (1 - p * p) * 0.95;
    if (i % 3 === 0) { ctx.strokeStyle = i % 2 ? '#55617E' : '#D9467A'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-sz, -sz * 0.4); ctx.lineTo(0, 0); ctx.lineTo(sz, -sz * 0.5); ctx.stroke(); }
    else { ctx.fillStyle = i % 4 === 0 ? '#FFE1EA' : i % 4 === 1 ? '#FFF4DC' : i % 4 === 2 ? '#DFE6FF' : '#FFC9CE'; ctx.beginPath(); ctx.moveTo(-sz, -sz * 0.5); ctx.lineTo(sz, 0); ctx.lineTo(-sz * 0.4, sz * 0.6); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }

  // ── 左下标题：Though you are free（“free” 的四个字母会松开飞出画框）──
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.font = F.mono(22, 700); ctx.fillStyle = '#D9467A'; tracked(ctx, 'ROSE INK · EDITION 07', 92, 152, 3.0, 'left');
  ctx.font = F.serif(98, 400, true); ctx.fillStyle = COL.ink;
  const head = 'Though you are ';
  ctx.fillText(head, 92, 472);
  const hw = ctx.measureText(head).width;
  const word = 'free'; const fxs = []; { let cx0 = 92 + hw + 4; for (const ch of word) { const w0 = ctx.measureText(ch).width; fxs.push([cx0, w0]); cx0 += w0 + 6; } }
  [...word].forEach((ch, i) => {
    const kL = 0.30 + i * 0.05; const p = clamp((k - kL) / 0.52, 0, 1), e = ease.inCubic(p);
    const ex = fxs[i][0] + fxs[i][1] / 2, ey = 472 - 34;
    const tx = 1702 + i * 26, ty = 372 - i * 8 + Math.sin(tt * 9 + i) * 16;
    const px = lerp(ex, tx, e), py = lerp(ey, ty, e) - Math.sin(p * Math.PI) * (36 + i * 12);
    const sc = lerp(1, 0.44, e), rot = e * (0.5 + i * 0.18) * (i % 2 ? 1 : -0.6);
    ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = 1 - smoothstep(0.86, 1, p);
    ctx.fillStyle = i % 2 ? '#D9467A' : COL.ink; ctx.textAlign = 'center';
    if (p > 0.02) { ctx.shadowColor = 'rgba(255,180,205,.85)'; ctx.shadowBlur = 20 * p; }
    ctx.fillText(ch, 0, 0); ctx.restore();
  });
  // 原位留下的一截虚线（像排版时撤掉了一个词）
  const gone = clamp((k - 0.34) / 0.2, 0, 1) * 0.55;
  if (gone > 0) { ctx.save(); ctx.setLineDash([3, 9]); ctx.strokeStyle = hexA('#D9467A', gone); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(92 + hw + 6, 500); ctx.lineTo(92 + hw + 236, 500); ctx.stroke(); ctx.restore(); }
  ctx.restore();

  // 副题与注脚
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.font = F.cjk(32, 600); ctx.fillStyle = hexA(COL.ink, 0.84); ctx.fillText('你是自由的 —— 那就飞吧', 96, 548);
  ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(COL.ink, 0.58); ctx.fillText('门开着；爱从来不是笼子。', 96, 598);
  // 手绘虚线风：从注脚一路弯向窗口
  const da = ease.outCubic(clamp((k - 0.06) / 0.62, 0, 1));
  if (da > 0.01) {
    ctx.save(); ctx.strokeStyle = hexA('#D9467A', 0.55); ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.setLineDash([2, 12]);
    ctx.beginPath(); const N = Math.max(2, Math.floor(70 * da)); for (let q = 0; q <= N; q++) { const s2 = q / 70; const ax = 556 + s2 * 860, ay = 596 + Math.sin(s2 * Math.PI) * 16 - s2 * 58; q === 0 ? ctx.moveTo(ax, ay) : ctx.lineTo(ax, ay); } ctx.stroke(); ctx.restore();
  }
  ctx.restore();

  // 纸面上被风带起的落瓣（霞色）
  for (let i = 0; i < 9; i++) {
    const ph = (tt * 0.30 + i * 0.113) % 1; if (ph < 0.02) continue;
    const px = 190 + hash1(i * 3.3) * 1120 + Math.sin(tt * 2.2 + i) * 30, py = 250 + ph * 560;
    ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.55; ctx.fillStyle = i % 2 ? '#FFB3C8' : '#FFD9C2';
    ctx.beginPath(); ctx.ellipse(px, py, 9 + (i % 3) * 3, 4 + (i % 2) * 2, Math.sin(tt * 3 + i) * 1.2, 0, 6.3); ctx.fill(); ctx.restore();
  }

  // 末尾：霞粉柔光漫开，接下一镜的粉海
  const wk = smoothstep(0.88, 1.0, k);
  if (wk > 0) fill(ctx, '#FFE4EE', wk * 0.58);
  ctx.restore();

  X(ctx, t, { id: 'S41', label: 'TRAPPED IN LO-O-OVE', color: COL.ink, alpha: 0.78, marks: false });
}

export function S41(ctx, t) {
  const tV = 189.26;
  if (t < tV) { s41Free(ctx, t); return; }
  vid(ctx, 'V11', t, tV, { zoom: 1.01 + 0.05 * ease.inOutCubic(clamp((t - tV) / 4.2, 0, 1)), fy: 0.5 });
  // 心形涟漪
  if (t >= 190.24) {
    for (let k = 0; k < 3; k++) {
      const ph = ((t - 190.24) * 0.5 + k / 3) % 1;
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.62; ctx.strokeStyle = '#FFD3E0'; ctx.lineWidth = 5 * (1 - ph * 0.5);
      ctx.translate(930, 640); ctx.scale(1, 0.52);
      heartPath(ctx, 0, 0, 120 + ph * 300); ctx.stroke(); ctx.restore();
    }
  }
  // 右侧竖排字
  ctx.save(); ctx.translate(1846, 900); ctx.rotate(-Math.PI / 2); ctx.font = F.disp(46, 800); ctx.fillStyle = BLUSH; ctx.shadowColor = 'rgba(58,16,48,.6)'; ctx.shadowBlur = 12;
  tracked(ctx, 'TRAPPED IN LO-O-OVE', 0, 0, 8, 'left'); ctx.restore();
  ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = BLUSH; ctx.textBaseline = 'alphabetic'; tracked(ctx, 'EDITION 07 — ROSE INK', 92, 150, 3.2, 'left');
  ctx.font = F.serif(58, 400, true); ctx.fillStyle = '#FFF2F6'; ctx.shadowColor = 'rgba(58,16,48,.5)'; ctx.shadowBlur = 12; ctx.fillText('I am trapped', 92, 226);
  if (t >= 190.24) { ctx.fillText('Trapped in lo-o-ove', 92, 294); } ctx.restore();
  zhNote(ctx, '情书版：这一次，她被困在爱里，不想出来', { color: '#FFF2F6', tag: 'I AM TRAPPED', alpha: 0.9 });
  X(ctx, t, { id: 'S41', label: 'TRAPPED IN LO-O-OVE', color: '#FFF2F6', alpha: 0.78, marks: false });
}

// ── S42 版权页 ────────────────────────────────────────────
export function S42(ctx, t) {
  const t0 = 193.46, tS = 199.20;
  if (t < tS) {
    vid(ctx, 'V12', t, t0, { zoom: 1.0 + 0.03 * clamp((t - t0) / 5.74, 0, 1) });
    const ca = fade(t, 199.0, 199.5); if (ca > 0) still(ctx, 'IM-12', { alpha: ca, zoom: 1.02 });
  } else {
    still(ctx, 'IM-12', { zoom: 1.03 + 0.025 * clamp((t - tS) / 6.3, 0, 1) });
  }
  // 右侧版权信息
  const lines = [
    [198.92, 'world.execute(me);', F.disp(66, 800), COL.ink, 0],
    [199.40, '原曲　Mili', F.cjk(36, 600), COL.ink, 0],
    [199.82, '非官方同人 PV  ·  请勿商用', F.cjk(30, 500), hexA(COL.ink, 0.86), 0],
    [200.26, '大肥鱼 — DeepSeek 蓝鲸二创  ·  非官方', F.cjk(30, 500), hexA(COL.ink, 0.86), 0],
    [200.74, 'AI GENERATED IMAGERY', F.mono(26, 700), COL.blue, 0],
    [201.08, '本片含 AI 生成画面  ·  fan-made, non-commercial', F.cjk(26, 500), hexA(COL.ink, 0.8), 0],
    [201.52, '六次执行  ·  试印版  PROOF EDITION', F.disp(30, 700), COL.ember, 0],
  ];
  ctx.save(); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  lines.forEach(([tl, s, font, col], i) => {
    if (t < tl) return; const u = clamp((t - tl) / 0.45, 0, 1);
    ctx.save(); ctx.globalAlpha = ease.outCubic(u); ctx.translate(0, (1 - ease.outCubic(u)) * 14);
    ctx.font = font; ctx.fillStyle = col; ctx.fillText(s, 1790, 388 + i * 68); ctx.restore();
  });
  ctx.restore();
  if (t >= 203.6) fill(ctx, '#0A0C12', smoothstep(204.2, 205.56, t) * 0.30);
  X(ctx, t, { id: 'S42', label: 'COLOPHON', color: COL.ink, alpha: 0.72, marks: false, marksA: 0.25 });
  if (t >= 199.2 && t < 204.6) zhNote(ctx, '版权页：原来整片粉海，只是墙上的一张印刷品', { color: COL.ink, tag: 'COLOPHON', alpha: 0.75 });
}

// ── S43 最后一枚章 ────────────────────────────────────────
export function S43(ctx, t) {
  paper(ctx);
  // 最后余留的窗影
  ctx.save(); ctx.globalAlpha = 0.06; ctx.fillStyle = COL.ink; ctx.translate(1500, 300); ctx.rotate(0.32); ctx.fillRect(-90, -500, 170, 1100); ctx.fillRect(190, -500, 110, 1100); ctx.restore();
  const t0 = 205.56; const k = slamK(t, t0, 0.12, 1.75) ?? 1;
  const fl = pulse(t, t0, 0.16);
  glowDot(ctx, 1400, 610, 260, 'rgba(255,127,163,.32)', fl + 0.12);
  ctx.save(); ctx.translate(1400, 610); ctx.rotate(-0.1); ctx.scale(k, k);
  sealRound(ctx, 0, 0, 158, 0, '#D9467A', 'EXECUTED WITH LOVE', '♥', { bigPx: 104, zh: '以 爱 执 行', zhPx: 34, lw: 7, topPx: 21, span: 1.95 });
  ring(ctx, 0, 0, 158 + 26 * fl, 4, '#D9467A', fl * 0.7);
  ctx.restore();
  ctx.save(); ctx.font = F.mono(24, 700); ctx.fillStyle = hexA(COL.ink, 0.6); tracked(ctx, 'THE LAST STAMP — 205.56s', 92, 992, 3.2, 'left');
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Execution.', 92, 900); ctx.restore();
  X(ctx, t, { id: 'S43', label: 'THE LAST STAMP', color: COL.ink, alpha: 0.72, marks: false });
}
