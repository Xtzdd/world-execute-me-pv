// 代码镜组（纯 Canvas 绘制）
import * as C from './core.js';
import { motive } from './motives.js';
const { W, H, COL, clamp, lerp, inv, smoothstep, ease, hash1, mulberry32, pulse, pulses, hexA, rr, F, tracked, trackedW,
  fillPaper, dots, fill, ring, disc, sunRays, motes, debris, flash, headline, typeLine, drawWhale, whaleSilhouette, whaleDots,
  rmsAt, onsetAt, vid, still, slamK, fade, seal, sealRound, heart, heartPath, glowDot, hud, zhNote, paper, inkBg, gauge, typedLines, slamText, cam, simWindow, seqFrame, hasExt, IMG, SEQ } = C;
const { ROSE, BLUSH, PLUM, PEACH, NIGHT } = C;
const X = (ctx, t, o) => hud(ctx, t, o);

// ── S01 启动清单（0:00–14.90）───────────────────────────
const BOOT = [
  [0.03, 'Switch on the power line'], [1.33, 'Remember to put on protection'], [3.58, 'Lay down your pieces'],
  [5.16, "And let's begin object creation"], [7.19, 'Fill in my data parameters'], [9.75, 'Initialization'],
  [10.90, 'Set up our new world'], [12.47, "And let's begin the simulation"],
];
export function S01(ctx, t) {
  paper(ctx);
  const PX = 900, PY = 150, PW = 930, PH = 800;  // 右侧面板
  const T_RUN = 12.47, T_END = 14.90;
  // 标题
  ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'STARTUP SEQUENCE', 96, 132, 3.6, 'left');
  ctx.font = F.cjk(54, 800); ctx.fillStyle = COL.ink; ctx.fillText('印厂开机', 92, 194);
  ctx.font = F.serif(30, 400, true); ctx.fillStyle = hexA(COL.ink, 0.66); ctx.fillText('eight lines to switch a world on', 96, 238); ctx.restore();
  // 左列 8 条指令（全部保留到 14.90s，留足停留时间）
  let active = -1; BOOT.forEach(([tl], i) => { if (t >= tl) active = i; });
  ctx.save();
  BOOT.forEach(([tl, s], i) => {
    if (t < tl) return; const y = 330 + i * 76; const on = i === active && t < T_END - 0.65;
    ctx.font = F.mono(22, 700); ctx.fillStyle = on ? COL.ember : hexA(COL.blue, 0.62); ctx.textBaseline = 'alphabetic';
    ctx.fillText('0' + (i + 1), 96, y);
    ctx.fillStyle = on ? COL.blue : hexA(COL.ink, 0.3); ctx.fillText('>', 142, y);
    if (on) { ctx.fillStyle = hexA(COL.blue, 0.16); ctx.fillRect(90, y - 46, 770, 62); }
    typeLine(ctx, s, 172, y, t, tl, 42, { font: F.mono(37, 700), color: on ? COL.ink : hexA(COL.ink, 0.56), cursor: on, cursorH: 30, cursorColor: COL.ember });
    // 已完成的行：右侧小勾
    if (t >= (BOOT[i + 1] ? BOOT[i + 1][0] : 99) && !on) { ctx.font = F.mono(24, 700); ctx.fillStyle = hexA(COL.blue, 0.55); ctx.fillText('✓', 826, y); }
  });
  // 底部剩余时间条（随节拍推进）
  ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(COL.ink, 0.42); tracked(ctx, `SEQUENCE ${String(Math.min(8, active + 1)).padStart(2, '0')} / 08`, 96, 948, 2.6, 'left');
  ctx.fillStyle = hexA(COL.ink, 0.14); rr(ctx, 96, 962, 760, 8, 4); ctx.fill();
  ctx.fillStyle = hexA(COL.blue, 0.85); rr(ctx, 96, 962, 760 * clamp((t - 0.03) / (T_RUN - 0.03), 0, 1), 8, 4); ctx.fill();
  ctx.restore();

  // 右侧面板
  ctx.save();
  ctx.fillStyle = 'rgba(255,253,247,.55)'; rr(ctx, PX, PY, PW, PH, 8); ctx.fill();
  ctx.strokeStyle = hexA(COL.ink, 0.55); ctx.lineWidth = 2.5; rr(ctx, PX, PY, PW, PH, 8); ctx.stroke();
  // 窗框细节：标题栏 + 三个圆点 + 坐标标尺
  ctx.save(); ctx.beginPath(); rr(ctx, PX, PY, PW, PH, 8); ctx.clip();
  ctx.fillStyle = hexA(COL.ink, 0.06); ctx.fillRect(PX, PY, PW, 34);
  ctx.strokeStyle = hexA(COL.ink, 0.25); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(PX, PY + 34); ctx.lineTo(PX + PW, PY + 34); ctx.stroke();
  [COL.ember, '#E8B23A', '#3BAE6A'].forEach((c, k) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(PX + PW - 26 - k * 24, PY + 17, 5.5, 0, 6.3); ctx.fill(); });
  for (let k = 0; k < 22; k++) { ctx.strokeStyle = hexA(COL.ink, 0.18); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(PX + k * 44 + 10, PY + 34); ctx.lineTo(PX + k * 44 + 10, PY + (k % 5 === 0 ? 46 : 40)); ctx.stroke(); }
  ctx.font = F.mono(14, 700); ctx.fillStyle = hexA(COL.ink, 0.42); ctx.fillText('SIM.OS 1.0 — WORLD ASSEMBLY', PX + 22, PY + 23);
  ctx.font = F.mono(17, 700); ctx.fillStyle = hexA(COL.ink, 0.5); ctx.fillText('PANEL 01', PX + 330, PY + 58);
  // ① 母线 / 电流
  const by = PY + 76;
  ctx.strokeStyle = hexA(COL.ink, 0.22); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(PX + 40, by); ctx.lineTo(PX + PW - 40, by); ctx.stroke();
  if (t >= 0.03) {
    const p = clamp((t - 0.03) / 0.9, 0, 1);
    ctx.strokeStyle = COL.blue; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(PX + 40, by); ctx.lineTo(PX + 40 + (PW - 80) * p, by); ctx.stroke();
    for (let k = 0; k < 5; k++) { const fx = PX + 40 + ((t * 0.55 + k * 0.2) % 1) * (PW - 80); glowDot(ctx, fx, by, 26, 'rgba(63,92,255,.85)', 0.8 * p); }
  }
  // ③ 六块小印版（2 列 × 3 行，左侧）
  const plates = ['纸', '墨', '鲸', '月', '浪', '章'];
  plates.forEach((lab, i) => {
    const tl = 3.58 + i * 0.17; if (t < tl) return;
    const u = clamp((t - tl) / 0.22, 0, 1); const drop = (1 - ease.outBack(u, 2)) * -120;
    const x = PX + 48 + (i % 2) * 178, y = PY + 116 + Math.floor(i / 2) * 118;
    ctx.save(); ctx.translate(x + 78, y + 46 + drop); ctx.rotate(i % 2 ? 0.03 : -0.03);
    ctx.fillStyle = COL.blue; rr(ctx, -78, -46, 156, 92, 6); ctx.fill();
    ctx.fillStyle = COL.paper; ctx.font = F.cjk(48, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lab, 0, 4);
    ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; rr(ctx, -78, -46, 156, 92, 6); ctx.stroke(); ctx.restore();
  });
  // ⑥ 初始化进度条：T+009.27 起读条，T+010.60 读满（与之前完成时间一致）
  if (t >= 9.27) {
    const p = ease.inOutCubic(clamp((t - 9.27) / (10.60 - 9.27), 0, 1));
    ctx.fillStyle = hexA(COL.ink, 0.16); rr(ctx, PX + 470, PY + 286, 410, 18, 9); ctx.fill();
    ctx.fillStyle = COL.blue; rr(ctx, PX + 470, PY + 286, 410 * p, 18, 9); ctx.fill();
    ctx.font = F.mono(20, 700); ctx.fillStyle = COL.ink; ctx.fillText(`INITIALIZATION  ${String(Math.round(p * 100)).padStart(3, ' ')}%`, PX + 470, PY + 330);
  }
  // ④ 大肥鱼：第四句起就是完整的动画鲸（淡墨渐显），第八句 RUN 页再上满墨
  if (t >= 5.16) {
    const inked = t >= T_RUN;
    const a = clamp((t - 5.16) / 0.9, 0, 1);
    const pop = inked ? 1 + 0.06 * pulse(t, T_RUN, 0.25) : 1;
    ctx.save(); ctx.globalAlpha = inked ? 1 : 0.55 + 0.40 * a;
    const wx = PX + 640, wy = PY + 486 + Math.sin(t * 1.5) * 6;
    ctx.translate(wx, wy); ctx.scale(0.58 * pop * a, 0.58 * pop * a);
    drawWhale(ctx, 0, 0, 1, t, { blink: 0.12 + 0.10 * Math.max(0, Math.sin(t * 1.3)), mouth: 0.08, spout: inked ? 0.36 : 0.10 + 0.10 * Math.sin(t * 1.7), tailRot: -0.08 + Math.sin(t * 1.9) * 0.12 });
    ctx.restore();
  }
  // ①b 参数表（右上）
  const params = [['SEED', '0001'], ['MASS', '∞'], ['COLOR', '#3F5CFF'], ['LOVE', '—']];
  if (t >= 7.19) {
    params.forEach(([k, v], i) => {
      const tl = 7.19 + i * 0.2; if (t < tl) return;
      const y = PY + 126 + i * 38;
      ctx.font = F.mono(22, 500); ctx.fillStyle = hexA(COL.ink, 0.62); ctx.fillText(k, PX + 470, y);
      ctx.fillStyle = i === 3 ? COL.ember : COL.blue; ctx.font = F.mono(24, 700); ctx.fillText(i === 3 ? (t >= T_RUN ? '100%' : '—  pending') : v, PX + 640, y);
      ctx.strokeStyle = hexA(COL.ink, 0.14); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(PX + 470, y + 10); ctx.lineTo(PX + 880, y + 10); ctx.stroke();
    });
  }
  // ⑤ 新世界：地平线 + 蓝色大日 + 海
  if (t >= 10.90) {
    const u = ease.outCubic(clamp((t - 10.90) / 0.9, 0, 1)); const hx = PX + 46, hy = PY + 596;
    ctx.save(); ctx.beginPath(); ctx.rect(PX + 24, hy - 170, 380, 190); ctx.clip();
    const sunY = lerp(hy + 40, hy - 52, u);
    ctx.fillStyle = COL.blue; ctx.beginPath(); ctx.arc(PX + 128, sunY, 54, 0, 6.3); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = COL.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(PX + 24, hy + 20); ctx.lineTo(PX + 420, hy + 20); ctx.stroke();
    for (let k = 0; k < 5; k++) { const yy = hy + 38 + k * 16; ctx.strokeStyle = hexA(COL.blue, 0.6 - k * 0.08); ctx.lineWidth = 3; ctx.beginPath(); for (let x = 30; x < 420; x += 8) { const py = yy + Math.sin(x * 0.07 + t * 2.4 + k) * (2.5 + k * 0.6); x === 30 ? ctx.moveTo(PX + x, py) : ctx.lineTo(PX + x, py); } ctx.stroke(); }
    ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(COL.ink, 0.55); ctx.fillText('NEW WORLD — HORIZON LOCKED', PX + 46, hy + 140);
  }
  // ② 护纸：滑下 → 停留 → 变淡成一层幽灵（不再直接消失）
  if (t >= 1.33) {
    const u = clamp((t - 1.33) / 0.9, 0, 1); const yy = lerp(PY - 80, PY + 40, ease.outCubic(u));
    const dim = 1 - smoothstep(2.4, 4.4, t) * 0.88;          // 1 → 0.12
    const out = 1 - smoothstep(8.6, 10.8, t) * 0.85;         // 最后再淡到几乎看不见
    const a = 0.52 * dim * out * clamp(u * 4, 0, 1);
    if (a > 0.004) {
      ctx.save(); ctx.globalAlpha = a; ctx.translate(PX + PW / 2, yy + 250); ctx.rotate(-0.04);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-PW / 2 + 30, -240, PW - 60, 480);
      ctx.strokeStyle = COL.blue; ctx.lineWidth = 4; ctx.setLineDash([16, 10]); ctx.strokeRect(-PW / 2 + 30, -240, PW - 60, 480); ctx.setLineDash([]);
      ctx.fillStyle = COL.blue; ctx.globalAlpha = Math.min(1, a * 2.2); ctx.font = F.mono(30, 700); ctx.textAlign = 'center'; ctx.fillText('INK GUARD  ·  保 护 纸', 0, 10); ctx.restore();
    }
  }
  // ⑧ 12.47：整张纸翻蓝 → RUN 页（带足页面细节）
  if (t >= T_RUN) {
    const p = ease.outCubic(clamp((t - T_RUN) / 0.45, 0, 1));
    ctx.save(); ctx.globalAlpha = 0.94 * p; ctx.fillStyle = COL.blue; ctx.fillRect(PX, PY + 34, PW, PH - 34); ctx.restore();
    ctx.save(); ctx.globalAlpha = p;
    // 窗口圆点（反白）
    [COL.paper, COL.paper, COL.paper].forEach((c, k) => { ctx.fillStyle = hexA(COL.paper, 0.85); ctx.beginPath(); ctx.arc(PX + PW - 26 - k * 24, PY + 17, 5.5, 0, 6.3); ctx.fill(); });
    // 大 RUN + 启动键
    ctx.fillStyle = COL.paper; ctx.font = F.disp(104, 800); ctx.textAlign = 'left'; ctx.fillText('RUN', PX + 44, PY + 236);
    ctx.font = F.mono(21, 700); ctx.fillStyle = hexA(COL.paper, 0.9); ctx.fillText('AND LET’S BEGIN THE SIMULATION', PX + 48, PY + 280);
    // ▶ 播放键（呼吸）
    const br = 1 + 0.05 * Math.sin(t * 9);
    ctx.save(); ctx.translate(PX + 430, PY + 200); ctx.scale(br, br);
    ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 6.3); ctx.fill();
    ctx.fillStyle = COL.paper; ctx.beginPath(); ctx.moveTo(-12, -17); ctx.lineTo(20, 0); ctx.lineTo(-12, 17); ctx.closePath(); ctx.fill(); ctx.restore();
    // 右半：执行清单 8/8
    const chk = ['POWER LINE', 'PROTECTION', 'PIECES', 'OBJECTS', 'PARAMETERS', 'INIT', 'NEW WORLD', 'SIMULATION'];
    ctx.font = F.mono(18, 700);
    chk.forEach((c, k) => { const col = k % 2, row = Math.floor(k / 2); const xx = PX + 560 + col * 176, yy = PY + 96 + row * 34; const on = t >= T_RUN + 0.05 + row * 0.08; if (!on) return; ctx.fillStyle = hexA(COL.paper, 0.92); ctx.fillText('✓ ' + c, xx, yy); });
    // 进度 100% + 时间线
    ctx.fillStyle = hexA(COL.paper, 0.22); rr(ctx, PX + 48, PY + 322, 834, 12, 6); ctx.fill();
    ctx.fillStyle = COL.paper; rr(ctx, PX + 48, PY + 322, 834 * clamp((t - T_RUN) / 1.1, 0, 1), 12, 6); ctx.fill();
    ctx.font = F.mono(17, 700); ctx.fillStyle = hexA(COL.paper, 0.9); ctx.fillText(`RUNNING  ${String(Math.round(clamp((t - T_RUN) / 1.1, 0, 1) * 100)).padStart(3, ' ')}%`, PX + 48, PY + 360);
    // 终端输出（逐行打字）
    const logs = [[13.05, '> load seed 0001 ............. OK'], [13.32, '> ink: cobalt #3F5CFF ....... OK'], [13.60, '> whale: awake .............. YES'], [13.88, '> world: executed']];
    ctx.font = F.mono(21, 700);
    logs.forEach(([tl, s], k) => { if (t < tl) return; const n = clamp(Math.floor((t - tl) * 46), 0, s.length); ctx.fillStyle = k === 3 ? COL.ember : hexA(COL.paper, 0.94); ctx.fillText(s.slice(0, n), PX + 48, PY + 418 + k * 36); });
    // 极小的世界草图：海面 + 太阳 + 小鲸
    ctx.save(); ctx.strokeStyle = hexA(COL.paper, 0.55); ctx.lineWidth = 2.5;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let x = 0; x <= 330; x += 8) { const y = PY + 610 + k * 18 + Math.sin(x * 0.06 + t * 2.2 + k) * 4; x === 0 ? ctx.moveTo(PX + 52 + x, y) : ctx.lineTo(PX + 52 + x, y); } ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(PX + 790, PY + 596, 40, 0, 6.3); ctx.fill();
    ctx.save(); ctx.translate(PX + 250, PY + 610 + Math.sin(t * 3) * 5); ctx.scale(0.34, 0.34);
    drawWhale(ctx, 0, 0, 1, t, { inv: true, blink: t > 13.35 ? 0.85 : 0.05, mouth: 0.12 + 0.06 * Math.sin(t * 3.2), spout: 0.30, tailRot: 0.06 + Math.sin(t * 2.2) * 0.16, finRot: 0.36 + Math.sin(t * 2.4) * 0.16 });
    ctx.restore();
    // 右下角小字：提示符
    ctx.font = F.mono(19, 700); ctx.fillStyle = hexA(COL.paper, 0.92); ctx.fillText('> world.execute(me);', PX + 470, PY + 730);
    if (Math.floor(t * 3) % 2 === 0) { ctx.fillStyle = COL.paper; ctx.fillRect(PX + 470 + ctx.measureText('> world.execute(me);').width + 6, PY + 713, 10, 20); }
    // 扫描光带
    const sx = PX + ((t - T_RUN) * 520) % PW; ctx.save(); ctx.globalAlpha = 0.10 * p; ctx.fillStyle = '#fff'; ctx.fillRect(sx, PY + 34, 60, PH - 34); ctx.restore();
    ctx.restore();
    if (t < T_RUN + 0.42) flash(ctx, 0.42 * (1 - (t - T_RUN) / 0.42));
  }
  ctx.restore();
  ctx.restore();
  X(ctx, t, { id: 'S01', label: 'STARTUP SEQUENCE', color: COL.ink, alpha: 0.78 });
}

// ── S04 样张总览 ──────────────────────────────────────────
// ── S04 样张总览 ──────────────────────────────────────────
export function S04(ctx, t) {
  paper(ctx);
  // 本地时钟（HUD）= 歌曲时间 + 0.131；重音网格：22.40 + k×0.4605（= 歌曲 22.269 + k×0.4605）
  const t0 = 22.40, BEAT = 0.4605, tC = t0 + 12 * BEAT, tEnd = t0 + 15 * BEAT - 0.012;
  const k = clamp((t - t0) / (tEnd - t0), 0, 1);
  ctx.save(); ctx.translate(960, 540); const z = 1 + 0.06 * ease.inOutCubic(k); ctx.scale(z, z); ctx.translate(-960, -540);
  ctx.font = F.mono(24, 700); ctx.fillStyle = COL.blue; ctx.textBaseline = 'alphabetic'; tracked(ctx, 'CONTACT SHEET — 12 PROOFS', 112, 150, 3.6, 'left');
  ctx.font = F.cjk(46, 800); ctx.fillStyle = COL.ink; ctx.fillText('联系印样 · 一只鲸的十二种活法', 110, 200);
  const CW = 392, CH = 198, GX = 30, GY = 24, SX = 118, SY = 238;
  const LTR = 'ABCDEFGHIJKL';
  // 前 12 个重音：一个重音弹出一张样张（22.40, 22.86, … 27.47）
  for (let i = 0; i < 12; i++) {
    const tl = t0 + i * BEAT; if (t < tl) continue;
    const c = i % 4, r = Math.floor(i / 4); const x = SX + c * (CW + GX), y = SY + r * (CH + GY);
    const u = clamp((t - tl) / 0.17, 0, 1); const sc = lerp(0.78, 1, ease.outBack(u, 2.1));
    ctx.save(); ctx.translate(x + CW / 2, y + CH / 2); ctx.globalAlpha = clamp(0.30 + u * 0.90, 0, 1); ctx.scale(sc, sc); ctx.translate(-CW / 2, -CH / 2);
    ctx.fillStyle = '#FBF8F1'; ctx.fillRect(0, 0, CW, CH);
    ctx.strokeStyle = hexA(COL.ink, 0.5); ctx.lineWidth = 1.8; ctx.strokeRect(0, 0, CW, CH);
    ctx.save(); ctx.beginPath(); ctx.rect(3, 3, CW - 6, CH - 6); ctx.clip(); motive(ctx, i, CW / 2 + 6, CH / 2 + 4, 0.72, t); ctx.restore();
    ctx.font = F.disp(34, 800); ctx.fillStyle = COL.ink; ctx.fillText(LTR[i], 12, 36);
    ctx.save(); ctx.translate(CW - 74, CH - 18); ctx.rotate(-0.06); ctx.font = F.mono(19, 700); ctx.fillStyle = hexA(COL.ember, 0.8); ctx.fillText('PROOF', 0, 0); ctx.restore();
    ctx.restore();
    // 落版的一圈小涟漪
    if (u < 1) { ctx.save(); ctx.globalAlpha = (1 - u) * 0.4; ctx.strokeStyle = COL.blue; ctx.lineWidth = 3; ctx.strokeRect(x - 10 * u, y - 10 * u, CW + 20 * u, CH + 20 * u); ctx.restore(); }
  }
  // 第 13 个重音（27.93）：四角同时起笔画圈；第 14 个重音（28.39）圈成、停一拍；第 15 个重音切下一镜
  if (t >= tC) {
    const hold = pulse(t, tC + BEAT, 0.24);
    [[0, 0], [3, 0], [0, 2], [3, 2]].forEach(([c, r], j) => {
      const u = clamp((t - (tC + j * 0.035)) / 0.28, 0, 1);
      if (u <= 0) return;
      const x = SX + c * (CW + GX) + CW / 2, y = SY + r * (CH + GY) + CH / 2;
      const pop = 1 + 0.10 * hold;
      ctx.save(); ctx.globalAlpha = 0.25 + 0.62 * u; ctx.strokeStyle = COL.blue; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(x, y, (CW / 2 + 22) * pop, (CH / 2 + 18) * pop, (j % 2 ? -0.02 : 0.02), -1.1, -1.1 + 6.6 * ease.outCubic(u)); ctx.stroke(); ctx.restore();
    });
    // 圈成后的对勾小闪光
    if (t >= tC + 0.30) { const a = clamp((t - (tC + 0.30)) / 0.12, 0, 1); ctx.save(); ctx.globalAlpha = 0.85 * a; ctx.strokeStyle = COL.ember; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; [[0, 0], [3, 0], [0, 2], [3, 2]].forEach(([c, r]) => { const x = SX + c * (CW + GX) + CW - 58, y = SY + r * (CH + GY) + 22; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y + 9); ctx.lineTo(x + 22, y - 10); ctx.stroke(); }); ctx.restore(); }
  }
  ctx.restore();
  X(ctx, t, { id: 'S04', label: 'CONTACT SHEET', color: COL.ink, alpha: 0.78, marks: false });
  zhNote(ctx, '四色印样：每一格，都是她准备试印的一种可能', { color: COL.ink, tag: 'A – L · CONTACT SHEET' });
}

// ── S05 落版 ──────────────────────────────────────────────
// ── S05 落版（第 15 个重音 28.716 起落纸，29.176 切走）────────────
export function S05(ctx, t) {
  paper(ctx); const t0 = 28.847, ti = 29.207;   // 本地时钟 = 歌曲时间 + 0.131
  const fall = ease.inCubic(clamp((t - t0) / (ti - t0), 0, 1));
  const after = Math.max(0, t - ti);
  const settle = after > 0 ? Math.exp(-after * 9) * Math.sin(after * 34) * 0.035 : 0;
  const y = lerp(-760, 0, fall) + (after > 0 ? -Math.abs(Math.sin(after * 11)) * 16 * Math.exp(-after * 7) : 0);
  const sh = pulse(t, ti, 0.12) * 10;
  ctx.save(); ctx.translate((hash1(Math.floor(t * 60)) - 0.5) * sh, (hash1(Math.floor(t * 60) + 3) - 0.5) * sh);
  // v6.2：落版后多留 ~0.6s——极缓推近 + 印泥小尘 + 批注，看清“样张落版”
  const zin = 1 + 0.040 * ease.outCubic(clamp(after / 0.62, 0, 1));
  ctx.translate(960, 540); ctx.scale(zin, zin); ctx.translate(-960, -540);
  // 桌面阴影
  const SW = 1100, SH = 700, sx = 960, sy = 560 + y * 0.2;
  ctx.save(); ctx.fillStyle = 'rgba(40,30,18,.16)'; ctx.beginPath(); ctx.ellipse(sx, sy + SH * 0.5 + 26, SW * 0.48 * (0.55 + 0.45 * fall), 42, 0, 0, 6.3); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(sx, sy + y); ctx.rotate(lerp(-0.16, 0.012, fall) + settle); ctx.translate(0, 130);
  ctx.fillStyle = '#FBF8F1'; ctx.shadowColor = 'rgba(20,14,6,.35)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 16; ctx.fillRect(-SW / 2, -SH / 2, SW, SH);
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = hexA(COL.ink, 0.28); ctx.lineWidth = 2; ctx.strokeRect(-SW / 2 + 26, -SH / 2 + 26, SW - 52, SH - 52);
  ctx.font = F.mono(22, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'GEOMETRIC PROOFS — A–D', -SW / 2 + 60, -SH / 2 + 82, 3.4, 'left');
  ctx.font = F.disp(70, 800); ctx.fillStyle = COL.ink; ctx.fillText('FIRST PROOF', -SW / 2 + 58, -SH / 2 + 162);
  ctx.font = F.cjk(28, 600); ctx.fillStyle = hexA(COL.ink, 0.68); ctx.fillText('第一张样张：点 · 圆 · 正弦 · 无穷', -SW / 2 + 60, -SH / 2 + 206);
  motive(ctx, 0, -150, 44, 1.62, t);
  ctx.font = F.serif(30, 400, true); ctx.fillStyle = hexA(COL.ink, 0.8); ctx.fillText('If I’m a set of point,', -SW / 2 + 60, SH / 2 - 92); ctx.fillText('then I will give you my dimension.', -SW / 2 + 60, SH / 2 - 52);
  ctx.restore();
  // 落版瞬间（切镜前只留 ~0.1s：红章砸下的第一帧）
  if (after > 0) {
    const fl = pulse(t, ti, 0.12);
    const ks = slamK(t, ti + 0.012, 0.09, 1.6);
    if (ks !== null) {
      ctx.save(); ctx.translate(1430, 760); ctx.rotate(-0.07); ctx.scale(ks, ks);
      seal(ctx, 0, 0, 500, 170, 0, COL.ember, [{ t: 'GEOMETRIC PROOFS', px: 56, font: 'disp', w: 800, y: -6 }, { t: '样 张 A – D  ·  准 予 试 印', px: 27, font: 'cjk', w: 700, y: 42, sp: 3 }], { lw: 7 });
      ctx.restore();
      fill(ctx, COL.blue, fl * 0.12);
    }
    // 印泥小尘：落章瞬间从章边炸开的一圈红屑
    for (let i = 0; i < 14; i++) { const a = hash1(i * 3.7) * 6.283, sp = 70 + hash1(i * 5.1) * 170; const px = 1430 + Math.cos(a) * (120 + sp * after * 1.9), py = 760 + Math.sin(a) * (46 + sp * after * 1.1) + 120 * after * after; ctx.save(); ctx.globalAlpha = clamp(1 - after / 0.42, 0, 1) * 0.8; ctx.fillStyle = i % 3 ? COL.ember : '#FFB08A'; ctx.beginPath(); ctx.arc(px, py, 2 + hash1(i * 9) * 4.5, 0, 6.3); ctx.fill(); ctx.restore(); }
    // 批注：打字机小字追一句
    if (after > 0.10) {
      const s = 'APPROVED FOR PRESS RUN'; const n = Math.floor(clamp((after - 0.10) * 64, 0, s.length));
      ctx.save(); ctx.font = F.mono(21, 700); ctx.fillStyle = COL.ember; ctx.textBaseline = 'alphabetic';
      ctx.fillText('→ ' + s.slice(0, n), 1188, 902);
      if (n >= s.length && Math.floor(t * 5) % 2 === 0) ctx.fillRect(1188 + ctx.measureText('→ ' + s).width + 6, 884, 11, 20);
      ctx.restore();
    }
  }
  ctx.restore();
  X(ctx, t, { id: 'S05', label: 'SHEET DROP', color: COL.ink, alpha: 0.78 });
  zhNote(ctx, '落版：第一张样张才刚印好，就开始了', { color: COL.ink, tag: 'GEOMETRIC PROOFS — A–D' });
}

// ── 通用：左侧版式文字 ────────────────────────────────────
function plateHeader(ctx, t, letter, latin, name, l1, t1, l2, t2, zh, tL2) {
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, `PLATE ${letter} — ${latin}`, 96, 168, 3.2, 'left');
  ctx.font = F.disp(320, 800); ctx.fillStyle = hexA(COL.blue, 0.94); ctx.fillText(letter, 86, 486);
  ctx.font = F.mono(30, 700); ctx.fillStyle = COL.ink; tracked(ctx, name, 100, 548, 5, 'left');
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText(l1, 100, 912);
  if (t >= (tL2 ?? t2)) { ctx.fillStyle = COL.ember; ctx.fillText(l2, 100, 964); }
  if (t >= t2) { ctx.font = F.cjk(27, 600); ctx.fillStyle = hexA(COL.ink, 0.8); ctx.fillText(zh, 102, 1004); }
  ctx.restore();
}

// ── S06 样张 A · 点 → 维度 ────────────────────────────────
export function S06(ctx, t) {
  paper(ctx); const t0 = 29.80, t2 = 31.41;   // v6.2：切点延到 29.79（tau），整镜内部拍点 +0.52 / +0.51
  plateHeader(ctx, t, 'A', 'POINT', 'POINT → DIMENSION', "If I'm a set of point", t0, 'Then I will give you my dimension', t2, '如果我只是一组点，就把维度给你');
  const pts = whaleDots(12); const cx = 1280, cy = 496, s = 1.06;
  const ext = ease.outCubic(fade(t, t2, t2 + 0.65));
  // 坐标轴
  const axA = fade(t, t2, t2 + 0.3);
  if (axA > 0) {
    ctx.save(); ctx.globalAlpha = axA; ctx.strokeStyle = hexA(COL.ink, 0.55); ctx.lineWidth = 3;
    const ox = 760, oy = 800;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 880, oy); ctx.stroke(); // X
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - 600); ctx.stroke(); // Y
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox - 110, oy + 90); ctx.stroke(); // Z
    ctx.font = F.mono(24, 700); ctx.fillStyle = COL.ink; ctx.fillText('X', ox + 890, oy + 8); ctx.fillText('Y', ox - 22, oy - 608); ctx.fillText('Z', ox - 136, oy + 100);
    ctx.restore();
  }
  for (let i = 0; i < pts.length; i++) {
    const [lx, ly] = pts[i]; const px = cx + lx * s, py = cy + ly * s;
    const ap = clamp((t - (t0 + 0.04 + hash1(i * 1.7) * 0.84)) / 0.20, 0, 1); if (ap <= 0) continue;
    if (ext > 0.01) { const L = (60 + hash1(i * 3.1) * 90) * ext; ctx.strokeStyle = hexA(COL.blue, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - L); ctx.stroke(); ctx.fillStyle = hexA(COL.sky || '#A9BEFF', 0.9); ctx.beginPath(); ctx.arc(px, py - L, 3.2, 0, 6.3); ctx.fill(); }
    const tw = 0.88 + 0.12 * Math.sin(t * 6 + i * 1.3);
    ctx.fillStyle = hexA(COL.blue, (0.35 + 0.65 * ap) * tw); ctx.beginPath(); ctx.arc(px, py, 5.2 * ap, 0, 6.3); ctx.fill();
  }
  if (ext > 0.3) {
    // 尺寸线
    const a = clamp((ext - 0.3) / 0.5, 0, 1);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.ember; ctx.lineWidth = 3.5;
    const dx = 1760, yTop = 250, yBot = 790;
    ctx.beginPath(); ctx.moveTo(dx, yTop); ctx.lineTo(dx, yBot); ctx.stroke(); ctx.beginPath(); ctx.moveTo(dx - 14, yTop); ctx.lineTo(dx + 14, yTop); ctx.moveTo(dx - 14, yBot); ctx.lineTo(dx + 14, yBot); ctx.stroke();
    ctx.font = F.mono(26, 700); ctx.fillStyle = COL.ember; ctx.fillText('H = 352 mm', dx + 20, (yTop + yBot) / 2);
    ctx.beginPath(); ctx.moveTo(980, 860); ctx.lineTo(1620, 860); ctx.stroke(); ctx.beginPath(); ctx.moveTo(980, 846); ctx.lineTo(980, 874); ctx.moveTo(1620, 846); ctx.lineTo(1620, 874); ctx.stroke();
    ctx.fillText('L = 1.000 × 10⁹', 1090, 900); ctx.fillText('D = ∞', 1730, 950); ctx.restore();
  }
  const ks = slamK(t, t2 + 0.75, 0.14, 1.6);
  if (ks !== null) { ctx.save(); ctx.translate(1640, 872); ctx.rotate(-0.08); ctx.scale(ks, ks); seal(ctx, 0, 0, 150, 150, 0, COL.ember, [{ t: 'A', px: 110, font: 'disp', w: 800, y: 14 }], { lw: 7 }); ctx.restore(); }
  X(ctx, t, { id: 'S06', label: 'PLATE A — POINT', color: COL.ink, alpha: 0.75 });
  zhNote(ctx, '样张 A：给她一个维度，她就有了形状', { color: COL.ink, tag: 'POINT → DIMENSION' });
}

// ── S07 样张 B · 圆 → 周长 ────────────────────────────────
// ── S07 样张 B · 圆 → 周长 ────────────────────────────────
export function S07(ctx, t) {
  paper(ctx); const t0 = 33.01, t2 = 34.63, tFall = 33.00, BEAT = 0.4605;
  plateHeader(ctx, t, 'B', 'CIRCLE', 'CIRCLE → CIRCUMFERENCE', "If I'm a circle", t0, 'Then I will give you my circumference', t2, '如果我是一个圆，就把周长给你');
  const cx = 1300, cy = 420, R = 176;
  const p = ease.inOutCubic(fade(t, t2, t2 + 1.25));
  // 圆从上方加速落下：T+033.00（“if” 出声）时已探进画面顶边，T+034.63 落到位（同时红点开始画周长）
  const fk = Math.pow(clamp((t - tFall) / (t2 - tFall), 0, 1), 1.7);
  const ag = Math.max(0, t - t2);
  const drop = lerp(-560, 0, fk);
  const bounceY = ag > 0 ? -Math.abs(Math.sin(ag * 21)) * 16 * Math.exp(-ag * 7) : 0;
  const yd = drop + bounceY;
  const pop = ag > 0 ? 1 + 0.07 * Math.exp(-ag * 8) * Math.cos(ag * 22) : 1;
  const sqx = 1 + 0.05 * (1 - fk) + (ag > 0 ? 0.04 * Math.exp(-ag * 9) * Math.cos(ag * 22) : 0);
  const sqy = 1 - 0.04 * (1 - fk) - (ag > 0 ? 0.05 * Math.exp(-ag * 9) * Math.cos(ag * 22) : 0);
  // 落点阴影
  ctx.save(); ctx.globalAlpha = 0.12 * fk; ctx.fillStyle = '#20304A'; ctx.beginPath(); ctx.ellipse(cx, cy + R + 26, R * (0.45 + 0.55 * fk), 16, 0, 0, 6.3); ctx.fill(); ctx.restore();
  // 下落速度线
  if (fk > 0.12 && ag <= 0) { ctx.save(); ctx.strokeStyle = hexA(COL.blue, 0.30); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let k = 0; k < 5; k++) { const ox = -R * 0.6 + k * R * 0.3; const yy = cy + yd - R - 20; ctx.beginPath(); ctx.moveTo(cx + ox, yy - 90 * fk); ctx.lineTo(cx + ox, yy - 24 - 60 * fk); ctx.stroke(); } ctx.restore(); }
  // 落定：一圈冲击波
  if (ag > 0.001 && ag < 0.55) { ctx.save(); ctx.globalAlpha = (1 - ag / 0.55) * 0.55; ctx.strokeStyle = COL.ember; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, R + ag * 520, 0, 6.3); ctx.stroke(); ctx.restore(); }
  // 圆
  ctx.save(); ctx.translate(cx, cy + yd); ctx.scale(pop * sqx, pop * sqy); ctx.translate(-cx, -cy);
  ctx.fillStyle = COL.blue; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2.5; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.ellipse(cx, cy, R, Math.abs(k * 52) + 4, 0, 0, 6.3); ctx.stroke(); } ctx.restore();
  ctx.fillStyle = '#FBF8F1'; ctx.beginPath(); ctx.arc(cx + 52, cy - 30, 24, 0, 6.3); ctx.fill(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.arc(cx + 60, cy - 28, 11, 0, 6.3); ctx.fill();
  ctx.fillStyle = 'rgba(255,200,170,.6)'; ctx.beginPath(); ctx.ellipse(cx + 112, cy + 28, 26, 13, -0.1, 0, 6.3); ctx.fill();
  ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx + 92, cy + 30, 22, 0.1, Math.PI - 0.1); ctx.stroke();
  // 半径
  ctx.strokeStyle = COL.ember; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - R * 0.72, cy - R * 0.69); ctx.stroke();
  ctx.fillStyle = COL.ember; ctx.font = F.serif(48, 700, true); ctx.fillText('r', cx - 96, cy - 106);
  ctx.restore();
  // 周长解卷成尺：T+034.63 起红点沿圆周起笔，解卷后在右侧 740→1868 内停住（不再出屏）
  if (t >= t2) {
    const q = t - t2;
    const Lmax = 2 * Math.PI * R * 1.02; const L = Lmax * p; const x0 = 740, y0 = 862;
    ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, R + 11, Math.PI / 2, Math.PI / 2 - p * 6.283, true); ctx.stroke();
    // 起笔红点（+ 落点小脉冲）
    const rd = 1 + 0.35 * pulse(t, t2, 0.26);
    ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(cx, cy + R + 11, 10 * rd, 0, 6.3); ctx.fill();
    if (q < 0.45) { ctx.save(); ctx.globalAlpha = (1 - q / 0.45) * 0.7; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy + R + 11, 10 + q * 220, 0, 6.3); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    // 尺带
    ctx.save(); ctx.fillStyle = '#FBF8F1'; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; ctx.fillRect(x0, y0, Math.max(1, L), 54); ctx.strokeRect(x0, y0, Math.max(1, L), 54);
    const nT = Math.floor(L / 26); for (let k = 0; k <= nT; k++) { const x = x0 + k * 26; const major = k % 5 === 0; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + (major ? 26 : 14)); ctx.stroke(); if (k % 10 === 0 && k > 0) { ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(COL.ink, 0.8); ctx.fillText(String(k / 10), x + 4, y0 + 46); } }
    ctx.restore();
    ctx.save(); ctx.font = F.disp(54, 800); ctx.fillStyle = COL.ink; ctx.fillText('C = 2πr ≈ 6.283 r', 910, 1000); ctx.restore();
  }
  const ks = slamK(t, t2 + 0.9, 0.14, 1.6);
  if (ks !== null) { ctx.save(); ctx.translate(1732, 796); ctx.rotate(0.08); ctx.scale(ks, ks); seal(ctx, 0, 0, 150, 150, 0, COL.ember, [{ t: 'B', px: 110, font: 'disp', w: 800, y: 14 }], { lw: 7 }); ctx.restore(); }
  X(ctx, t, { id: 'S07', label: 'PLATE B — CIRCLE', color: COL.ink, alpha: 0.75 });
  zhNote(ctx, '样张 B：圆把自己展开，就成了一把尺', { color: COL.ink, tag: 'CIRCLE → CIRCUMFERENCE' });
}

// ── S08 样张 C · 正弦 → 切线 ──────────────────────────────
// ── S08 样张 C · 正弦 → 切线 ──────────────────────────────
export function S08(ctx, t) {
  paper(ctx); const t0 = 36.77, tLy2 = 38.27, tSlide = 38.88, tEnd = 40.83;
  plateHeader(ctx, t, 'C', 'SINE WAVE', 'SINE → TANGENTS', "If I'm a sine wave", t0, 'Then you can sit on all my tangents', tSlide, '如果我是一道正弦波，你可以坐在我所有的切线上', tLy2);
  const X0 = 760, X1 = 1800, MID = 480, AMP = 170, LAM = 660;
  const f = (x) => -Math.sin((x - X0) / LAM * 6.2832) * AMP;
  const df = (x) => -Math.cos((x - X0) / LAM * 6.2832) * AMP * 6.2832 / LAM;
  // 网格
  ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.13); ctx.lineWidth = 1.5;
  for (let x = X0; x <= X1; x += 52) { ctx.beginPath(); ctx.moveTo(x, MID - 230); ctx.lineTo(x, MID + 230); ctx.stroke(); }
  for (let y = MID - 208; y <= MID + 208; y += 52) { ctx.beginPath(); ctx.moveTo(X0, y); ctx.lineTo(X1, y); ctx.stroke(); }
  ctx.strokeStyle = hexA(COL.ink, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, MID); ctx.lineTo(X1, MID); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X0, MID - 240); ctx.lineTo(X0, MID + 240); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.font = F.serif(40, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('y = sin(x)', X0 + 18, MID - 206); ctx.restore();
  // 曲线：放慢到 1.48s（36.77 → 38.25），给后面的 “then” 留出拍点
  const dp = fade(t, t0, t0 + 1.48); const xe = X0 + (X1 - X0) * ease.inOutCubic(dp);
  ctx.save(); ctx.strokeStyle = COL.blue; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let x = X0; x <= xe; x += 4) { const y = MID + f(x); x === X0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
  // 曲线笔尖（还在画时的小亮点）
  if (dp > 0 && dp < 1) { ctx.save(); ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(xe, MID + f(xe), 8, 0, 6.3); ctx.fill(); ctx.restore(); }
  // T+38.88 起：小鲸滑上切线；直到切镜（T+40.83）都不减速、不停下
  if (t >= tSlide) {
    const slideSpan = (tEnd - tSlide) + 0.04;
    const prog = clamp((t - tSlide) / slideSpan, 0, 1);   // 切镜时 prog≈0.98，仍在滑行
    const xm = X0 + 120 + prog * (X1 - X0 - 240);
    // 历史切线
    for (let k = 0; k < 10; k++) { const hx = xm - (k + 1) * 34; if (hx < X0 + 10) continue; const sl = df(hx); const a = Math.max(0, 0.32 - k * 0.03); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.ember; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx - 80, MID + f(hx) - sl * 80); ctx.lineTo(hx + 80, MID + f(hx) + sl * 80); ctx.stroke(); ctx.restore(); }
    const ym = MID + f(xm), sl = df(xm); const r = Math.atan(sl); const hl = 150;
    ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xm - Math.cos(r) * hl, ym - Math.sin(r) * hl); ctx.lineTo(xm + Math.cos(r) * hl, ym + Math.sin(r) * hl); ctx.stroke();
    ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(xm, ym, 12, 0, 6.3); ctx.fill(); ctx.restore();
    // 身后的小滑痕（让“在滑行”更明显）
    ctx.save(); ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { ctx.strokeStyle = hexA(COL.blue, 0.30 - k * 0.055); ctx.lineWidth = 5 - k * 0.7; ctx.beginPath(); ctx.moveTo(xm - Math.cos(r) * (58 + k * 26), ym - Math.sin(r) * (58 + k * 26) + 22 + k * 2); ctx.lineTo(xm - Math.cos(r) * (92 + k * 26), ym - Math.sin(r) * (92 + k * 26) + 22 + k * 2); ctx.stroke(); }
    ctx.restore();
    // 小鲸坐在切线上（轻微起伏，保持前进）
    whaleSilhouette(ctx, xm, ym - 34 + Math.sin(t * 9) * 2.5, 0.20, r * 0.8 + Math.sin(t * 7) * 0.03, COL.blue);
    ctx.save(); ctx.font = F.mono(24, 700); ctx.fillStyle = COL.ember; ctx.fillText(`tangent @ x = ${(2 * prog * 2 - 1.2).toFixed(2)}π`, X1 - 330, MID + 290); ctx.restore();
  }
  const ks = slamK(t, tSlide + 0.82, 0.14, 1.6);
  if (ks !== null) { ctx.save(); ctx.translate(1690, 852); ctx.rotate(-0.06); ctx.scale(ks, ks); seal(ctx, 0, 0, 150, 150, 0, COL.ember, [{ t: 'C', px: 110, font: 'disp', w: 800, y: 14 }], { lw: 7 }); ctx.restore(); }
  X(ctx, t, { id: 'S08', label: 'PLATE C — SINE', color: COL.ink, alpha: 0.75 });
  zhNote(ctx, '样张 C：坐在她的切线上，跟着她一起起伏', { color: COL.ink, tag: 'SINE → TANGENTS' });
}

// ── S09 样张 D · 无穷 → 极限 ──────────────────────────────
export function S09(ctx, t) {
  inkBg(ctx, '#0B1436'); const t0 = 40.36, t2 = 41.92;
  // 向消失点的长廊
  const vx = 960, vy = 500; const ph = ((t - t0) * 1.1) % 1;
  ctx.save(); ctx.strokeStyle = '#7FA0FF'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 16; i++) { const q = i + ph; const sc = Math.pow(1.36, q); const w = 1050 / sc, h = 620 / sc; ctx.globalAlpha = Math.max(0.06, 0.62 - q * 0.045); ctx.strokeRect(vx - w, vy - h, w * 2, h * 2); }
  ctx.restore();
  // 数字奔涌
  const nums = ['1', '10', '100', '1 000', '10 000', '100 000', '∞'];
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  nums.forEach((s, i) => {
    const q = ((t - t0) * 0.55 + i / nums.length) % 1; const sc = Math.pow(0.34, q);
    const yy = lerp(vy + 420, vy + 30, q), xx = i % 2 ? 500 + q * 80 : 1420 - q * 80;
    ctx.globalAlpha = Math.min(1, q * 3) * (1 - q) * 0.9; ctx.font = F.disp(30 + 90 * sc, 800); ctx.fillStyle = i === nums.length - 1 ? COL.ember : '#9FB8FF';
    ctx.fillText(s, xx, yy);
  });
  ctx.restore();
  // 数字尘：一层离散、随机分布的数字，围绕消失点旋转并不断被吸进去
  {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const kinds = ['∞', 'lim', 'π', 'e', '∑', 'n→∞', '→0'];
    for (let i = 0; i < 96; i++) {
      const h1 = hash1(i * 1.37 + 2.1), h2 = hash1(i * 2.91 + 7.7), h3 = hash1(i * 5.73 + 0.3), h4 = hash1(i * 9.13 + 4.4);
      const ang = h1 * 6.283 + (t - t0) * (0.05 + h4 * 0.10) * (i % 2 ? 1 : -1);
      const depth = (h2 + (t - t0) * (0.05 + h3 * 0.15)) % 1; const per = 1 - depth;
      const rad = lerp(66, 1080, Math.pow(per, 1.55));
      const px = vx + Math.cos(ang) * rad, py = vy + Math.sin(ang) * rad * 0.62;
      const txt = i % 11 === 10 ? kinds[i % kinds.length]
        : i % 5 === 0 ? '10^' + (2 + Math.floor(h4 * 26))
        : i % 5 === 1 ? String(Math.floor(h3 * 9000 + 7))
        : i % 5 === 2 ? (h4 * 9.99).toFixed(3)
        : i % 5 === 3 ? '0.' + String(Math.floor(h3 * 9999)).padStart(4, '0')
        : '√' + Math.floor(h2 * 900 + 2) + (i % 3 === 0 ? '.5' : '');
      const sz = lerp(15, 78, Math.pow(per, 1.4)) * (0.7 + h4 * 0.55);
      const a = Math.sin(clamp(per, 0, 1) * Math.PI) * (0.20 + 0.5 * h3);
      if (a < 0.035) continue;
      ctx.globalAlpha = Math.min(0.85, a); ctx.font = `700 ${sz.toFixed(1)}px Bahnschrift, "Segoe UI", monospace`;
      ctx.fillStyle = i % 8 === 0 ? COL.ember : (i % 3 === 0 ? '#8FB2FF' : '#D5E1FF');
      ctx.fillText(txt, px, py);
    }
    ctx.restore();
  }
  // 消失点里的小鲸
  glowDot(ctx, vx, vy, 34, 'rgba(120,160,255,.9)', 0.9); whaleSilhouette(ctx, vx, vy, 0.05, 0, '#DCE6FF');
  // 极限闸门
  if (t >= t2) {
    const k = ease.outExpo(clamp((t - t2) / 0.55, 0, 1)); const bx = lerp(-40, 540, k);
    ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 26; ctx.lineCap = 'butt';
    // 左右括号
    ctx.beginPath(); ctx.moveTo(bx, 170); ctx.lineTo(bx, 840); ctx.moveTo(1920 - bx, 170); ctx.lineTo(1920 - bx, 840); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx, 170); ctx.lineTo(bx + 90, 170); ctx.moveTo(bx, 840); ctx.lineTo(bx + 90, 840); ctx.moveTo(1920 - bx, 170); ctx.lineTo(1920 - bx - 90, 170); ctx.moveTo(1920 - bx, 840); ctx.lineTo(1920 - bx - 90, 840); ctx.stroke();
    const ky = ease.outExpo(clamp((t - t2 - 0.35) / 0.5, 0, 1));
    ctx.beginPath(); ctx.moveTo(540, lerp(-40, 380, ky)); ctx.lineTo(1380, lerp(-40, 380, ky)); ctx.moveTo(540, lerp(1120, 700, ky)); ctx.lineTo(1380, lerp(1120, 700, ky)); ctx.stroke();
    ctx.restore();
    const tp = slamK(t, t2 + 0.55, 0.14, 1.6);
    if (tp !== null) { ctx.save(); ctx.translate(960, 330); ctx.scale(tp, tp); ctx.font = F.disp(132, 800); ctx.textAlign = 'center'; ctx.fillStyle = COL.paper; ctx.shadowColor = COL.ember; ctx.shadowBlur = 26; ctx.fillText('LIMIT', 0, 0); ctx.restore(); }
    // 框住的小蓝点
    if (ky > 0.6) { const a = (ky - 0.6) / 0.4; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.paper; ctx.lineWidth = 5; ctx.strokeRect(vx - 70, vy - 70, 140, 140); ctx.fillStyle = COL.blue; ctx.beginPath(); ctx.arc(vx, vy, 22, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  ctx.save(); ctx.font = F.serif(50, 400, true); ctx.fillStyle = COL.paper; ctx.fillText('If I approach infinity', 92, 150);
  if (t >= t2) { ctx.fillStyle = '#FFB38A'; ctx.fillText('Then you can be my limitations', 92, 214); } ctx.restore();
  const ks = slamK(t, t2 + 0.95, 0.14, 1.6);
  if (ks !== null) { ctx.save(); ctx.translate(1764, 784); ctx.rotate(0.06); ctx.scale(ks, ks); seal(ctx, 0, 0, 136, 136, 0, COL.ember, [{ t: 'D', px: 100, font: 'disp', w: 800, y: 13 }], { lw: 7 }); ctx.restore(); }
  X(ctx, t, { id: 'S09', label: 'PLATE D — INFINITY', color: COL.paper, alpha: 0.8, marksA: 0.3 });
  zhNote(ctx, '样张 D：当她趋近无穷，你就是那道把无穷合上的闸门', { color: COL.paper, tag: 'INFINITY → LIMITATIONS' });
}

// ── S10 开关 · AC / DC ────────────────────────────────────
export function S10(ctx, t) {
  paper(ctx); const t0 = 44.04, t2 = 45.52;
  ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'SWITCH — CURRENT', 96, 168, 3.4, 'left');
  ctx.font = F.cjk(88, 800); ctx.fillStyle = COL.ink; ctx.fillText('交流 / 直流', 92, 280);
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Switch my current', 96, 842);
  if (t >= t2) { ctx.fillStyle = COL.ember; ctx.fillText('To AC, to DC', 96, 898); }
  ctx.font = F.cjk(28, 600); ctx.fillStyle = hexA(COL.ink, 0.78); if (t >= t2 + 0.2) ctx.fillText('一扳交流，一扳直流 —— 她的尾巴是一根插头', 98, 950);
  ctx.restore();
  // 示波器
  const sx = 760, sy = 220, sw = 1000, sh = 580;
  ctx.save(); ctx.fillStyle = '#081226'; rr(ctx, sx, sy, sw, sh, 14); ctx.fill(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 5; rr(ctx, sx, sy, sw, sh, 14); ctx.stroke();
  ctx.beginPath(); rr(ctx, sx, sy, sw, sh, 14); ctx.clip();
  ctx.strokeStyle = 'rgba(120,160,255,.16)'; ctx.lineWidth = 1.5; for (let x = sx + 50; x < sx + sw; x += 50) { ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, sy + sh); ctx.stroke(); } for (let y = sy + 50; y < sy + sh; y += 50) { ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + sw, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(120,160,255,.34)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx, sy + sh / 2); ctx.lineTo(sx + sw, sy + sh / 2); ctx.stroke();
  const ac = t < t2 ? true : (Math.floor((t - t2) / 0.42) % 2 === 0);
  const cyS = sy + sh / 2;
  ctx.save(); ctx.strokeStyle = '#8FB6FF'; ctx.shadowColor = '#4F79FF'; ctx.shadowBlur = 22; ctx.lineWidth = 6; ctx.beginPath();
  for (let x = 0; x <= sw; x += 4) { const y = ac ? cyS + Math.sin(x * 0.019 - t * 15) * 150 : cyS + 46; x === 0 ? ctx.moveTo(sx, y) : ctx.lineTo(sx + x, y); } ctx.stroke(); ctx.restore();
  // 大标签
  ctx.font = F.disp(190, 800); ctx.textAlign = 'right'; ctx.fillStyle = ac ? '#8FB6FF' : COL.ember; ctx.fillText(ac ? 'AC' : 'DC', sx + sw - 34, sy + 190);
  ctx.font = F.mono(22, 700); ctx.fillStyle = hexA(COL.paper, 0.75); ctx.textAlign = 'left'; ctx.fillText(ac ? '~ 50 Hz  ALTERNATING' : '— 0 Hz  DIRECT', sx + 30, sy + sh - 28);
  ctx.restore();
  // 闸刀开关
  const ang = ac ? -0.55 + 0.04 * Math.sin(t * 22) : 0.52;
  ctx.save(); ctx.translate(1470, 128);
  ctx.fillStyle = COL.ink; rr(ctx, -150, -22, 300, 44, 8); ctx.fill();
  ctx.fillStyle = COL.blue; ctx.beginPath(); ctx.arc(-110, 0, 11, 0, 6.3); ctx.fill(); ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(110, 0, 11, 0, 6.3); ctx.fill();
  ctx.rotate(ang); ctx.strokeStyle = COL.ink; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(110, 0); ctx.stroke(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(110, 0); ctx.stroke();
  ctx.restore();
  const pc = pulse(t, t2, 0.16); if (pc > 0) fill(ctx, '#FFFFFF', pc * 0.25);
  X(ctx, t, { id: 'S10', label: 'SWITCH — CURRENT', color: COL.ink, alpha: 0.78 });
  zhNote(ctx, '切换试验一：电流一扳，世界就换了一种脾气', { color: COL.ink, tag: 'TO AC, TO DC' });
}

// ── S11 眨眼 → 盲 → 眩晕（47.27–50.95；对白：And then blind my vision / So dizzy, so dizzy）
export function S11(ctx, t) {
  const t0 = 47.27, td = 49.93;
  paper(ctx);
  if (t < td) {
    // ① 满屏的鲸，完全睁着眼：一开始什么都看得见
    drawWhale(ctx, 960, 596, 1.06, t, { blink: 0, mouth: 0.10 + 0.05 * Math.sin(t * 3), tailRot: -0.05 + Math.sin(t * 2.4) * 0.08, spout: 0.1 });
    // ② 眨眼：上下眼睑快速闭合，再微微睁开留一条缝
    const close = ease.inOutCubic(clamp((t - 47.50) / 0.45, 0, 1));       // 合上（略慢）
    const reopen = ease.outCubic(clamp((t - 48.06) / 0.50, 0, 1));        // 微睁
    const openness = (1 - close) + close * reopen * 0.17;                  // 1=全开
    const lid = (1 - openness) * (H / 2 + 14);
    const arch = 44;
    ctx.save(); ctx.fillStyle = '#0A0C12';
    // 眼睑 = 沿弧线填充的整块（不再用矩形+弧线，闭合过程不会在中间裂出缝隙）
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(-20, lid); ctx.quadraticCurveTo(960, lid + arch, 1940, lid); ctx.lineTo(1940, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-20, H); ctx.lineTo(-20, H - lid); ctx.quadraticCurveTo(960, H - lid - arch, 1940, H - lid); ctx.lineTo(1940, H); ctx.closePath(); ctx.fill();
    if (lid > 2) {
      ctx.strokeStyle = '#0A0C12'; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.moveTo(-20, lid); ctx.quadraticCurveTo(960, lid + arch, 1940, lid); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-20, H - lid); ctx.quadraticCurveTo(960, H - lid - arch, 1940, H - lid); ctx.stroke();
    }
    ctx.restore();
    // 闭眼瞬间留一点“眼皮里的光”
    const shut = clamp((close - 0.75) / 0.25, 0, 1) * (1 - reopen);
    if (shut > 0.02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(ctx, 960, 560, 520, 'rgba(255,120,70,.10)', shut); ctx.restore(); }
    // 左下歌词
    ctx.save(); ctx.font = F.serif(52, 400, true); ctx.fillStyle = COL.paper; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 10;
    ctx.fillText('And then blind my vision', 92, 150);
    ctx.font = F.mono(22, 700); ctx.fillStyle = hexA(COL.paper, 0.85); tracked(ctx, close > 0.5 ? 'VISION — OFF' : 'VISION — ON', 94, H - 108, 3.2, 'left'); ctx.restore();
    X(ctx, t, { id: 'S11', label: 'BLIND — DIZZY', color: COL.paper, alpha: 0.8, marks: false });
    return;
  }
  // ③ 眩晕：整体旋转 + 高斯模糊 + 颜色离散
  const u = t - td; const rot = u * u * 2.1 + u * 1.4;
  const bl = lerp(2, 11, clamp(u / 1.3, 0, 1));
  // 旋转的彩色同心环
  for (let k = 1; k <= 6; k++) { const rr0 = 110 + k * 74 + Math.sin(t * 6 + k) * 10; ring(ctx, 960, 540, rr0, 12, [COL.blue, COL.ember, '#FF7FA3'][k % 3], 0.22 + 0.10 * Math.sin(t * 5 + k)); }
  // 色散重影（红/粉、橙、蓝）——每层单独高斯模糊
  [1, -1].forEach((dir, j) => {
    for (let g = 3; g >= 1; g--) {
      ctx.save(); ctx.translate(960, 540); ctx.rotate(dir * rot * (1 - g * 0.12) * 0.34); ctx.scale(1 + g * 0.05, 1 + g * 0.05); ctx.translate(-960, -540);
      ctx.globalAlpha = 0.32 / g; ctx.filter = `blur(${(bl * g * 0.45).toFixed(1)}px)`;
      whaleSilhouette(ctx, 960, 570, 0.98, 0, j ? COL.ember : '#FF5FA2'); ctx.restore();
    }
    ctx.save(); ctx.translate(960, 540); ctx.rotate(dir * rot * 0.22); ctx.translate(-960, -540);
    ctx.globalAlpha = 0.92; ctx.filter = `blur(${(bl * 0.55).toFixed(1)}px)`;
    whaleSilhouette(ctx, 960, 570, 0.98, 0, dir > 0 ? COL.blue : '#4F79FF'); ctx.restore();
  });
  ctx.filter = 'none';
  // 颜色散点（随机分布、随机色、柔边）
  { const rnd = mulberry32(Math.floor(t * 14) + 5); const cols = [COL.blue, COL.ember, '#FF7FA3', '#FFD24A', '#58E0C8', '#A98BFF'];
    for (let i = 0; i < 60; i++) { const x = rnd() * W, y = rnd() * H, r = 5 + rnd() * 26; const gcol = cols[Math.floor(rnd() * cols.length)];
      ctx.save(); ctx.globalAlpha = 0.10 + rnd() * 0.20; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, gcol); g.addColorStop(0.5, gcol); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); ctx.restore(); } }
  // dizzy 文字绕圈（带模糊）
  ctx.save(); ctx.translate(960, 540); ctx.rotate(rot * 0.5); ctx.font = F.serif(120, 700, true); ctx.textBaseline = 'middle'; ctx.filter = `blur(${(bl * 0.35).toFixed(1)}px)`;
  for (let k = 0; k < 6; k++) { ctx.save(); ctx.rotate(k / 6 * 6.283); ctx.translate(0, -330); ctx.fillStyle = [COL.blue, COL.ember, '#FF7FA3'][k % 3]; ctx.globalAlpha = 0.85; ctx.fillText('dizzy', -130 + (k % 2) * 40, 0); ctx.restore(); }
  ctx.restore(); ctx.filter = 'none';
  ctx.save(); ctx.fillStyle = '#0A0C12'; ctx.fillRect(0, 0, W, 40); ctx.fillRect(0, H - 40, W, 40); ctx.restore();
  ctx.save(); ctx.font = F.serif(52, 400, true); ctx.fillStyle = COL.paper; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12;
  const a1 = 1 - smoothstep(50.15, 50.60, t); if (a1 > 0.02) { ctx.globalAlpha = a1; ctx.fillText('And then blind my vision', 92, 150); ctx.globalAlpha = 1; }
  ctx.fillStyle = '#FFD0B8'; ctx.fillText('So dizzy, so dizzy', 92, 214); ctx.restore();
  X(ctx, t, { id: 'S11', label: 'BLIND — DIZZY', color: COL.ink, alpha: 0.8, marks: false });
}

// ── S12 旅行 · AD / BC ────────────────────────────────────
export function S12(ctx, t) {
  paper(ctx); const t0 = 50.95, t2 = 52.99;
  const u = Math.max(0, t - t0);
  // 时间轴一直向前走：前段慢速滚动，t2 之后加速
  const travel = 190 * u + 45 * u * u + (u > 2.04 ? 520 * Math.pow(u - 2.04, 2) : 0);
  const yrF = 2026 - travel;                                             // 连续年份
  const sy = 470, sh = 190;
  ctx.save(); ctx.fillStyle = '#FBF8F1'; ctx.fillRect(0, sy, W, sh); ctx.strokeStyle = COL.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(W, sy); ctx.moveTo(0, sy + sh); ctx.lineTo(W, sy + sh); ctx.stroke();
  const base = Math.floor(travel / 60), off = travel - base * 60;
  for (let i = -1; i < 34; i++) {
    const x = i * 60 - off + 60; const idx = base + i; const big = idx % 5 === 0;
    ctx.lineWidth = big ? 3.5 : 2; ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, sy + (big ? 36 : 18)); ctx.moveTo(x, sy + sh); ctx.lineTo(x, sy + sh - (big ? 36 : 18)); ctx.stroke();
    // 轴上方一直滚动的年份数字
    if (i >= 0 && i < 32) {
      const v = Math.round(2026 - idx * 60);
      ctx.save(); ctx.font = F.mono(big ? 30 : 22, 700); ctx.textAlign = 'center';
      ctx.fillStyle = v > 0 ? hexA(COL.blue, big ? 0.9 : 0.5) : hexA(COL.ember, big ? 0.95 : 0.6);
      ctx.fillText(String(Math.abs(v)), x, sy - (big ? 44 : 24)); ctx.restore();
    }
  }
  ctx.restore();
  // 小鲸坐在纸带上（随节拍轻跳）
  const bx = 960, bob = Math.sin(t * 5.2) * 7 + (t >= t2 ? Math.sin((t - t2) * 16) * 3 * Math.exp(-(t - t2) * 2.5) : 0);
  whaleSilhouette(ctx, bx, sy - 34 + bob, 0.34, 0, COL.blue);
  ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.arc(bx + 52, sy - 42 + bob, 5.5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#FBF8F1'; ctx.beginPath(); ctx.arc(bx + 61, sy - 54 + bob, 4.5, 0, 6.3); ctx.fill(); ctx.restore();
  // 巨大年份（连续滚动，速度放缓）
  const yr = Math.round(yrF); const label = String(Math.abs(yr)); const era = yr > 0 ? 'AD' : 'BC';
  const pulseF = 1 + 0.02 * Math.max(0, Math.sin(u * 13)) * clamp((yrF % 60 + 60) % 60 / 60, 0, 1) * 0;
  ctx.save(); ctx.textAlign = 'center'; ctx.font = F.disp(172, 800); ctx.fillStyle = COL.ink; ctx.fillText(label, 960, 370);
  ctx.font = F.disp(60, 800); ctx.fillStyle = yr > 0 ? COL.blue : COL.ember; ctx.fillText(era, 960 + 300, 366); ctx.restore();
  // 太阳与月亮倒行：随年份进度绕行
  const sp = clamp((2026 - yrF) / 3000, 0, 1); const sunA = lerp(0.25, 0.75, sp) * Math.PI;
  ctx.save(); ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(960 + Math.cos(sunA) * 620, 820 + Math.sin(sunA) * -30, 34, 0, 6.3); ctx.fill();
  ctx.fillStyle = COL.blue; ctx.beginPath(); ctx.arc(960 - Math.cos(sunA) * 620, 840 + Math.sin(sunA) * 30, 30, 0, 6.3); ctx.fill(); ctx.fillStyle = '#FBF8F1'; ctx.beginPath(); ctx.arc(960 - Math.cos(sunA) * 620 + 11, 840 + Math.sin(sunA) * 30 - 6, 24, 0, 6.3); ctx.fill(); ctx.restore();
  // AD / BC 铅字对调（在年份穿过 0 时）
  const e = ease.inOutCubic(fade(t, 54.22, 54.62));
  const drawBlock = (txt, x, col) => { ctx.save(); ctx.translate(x, 880); ctx.fillStyle = col; rr(ctx, -118, -56, 236, 112, 6); ctx.fill(); ctx.fillStyle = COL.paper; ctx.font = F.disp(88, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); };
  drawBlock('AD', lerp(360, 1560, e), COL.blue); drawBlock('BC', lerp(1560, 360, e), COL.ember);
  ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(560, 976); ctx.lineTo(1360, 976); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; ctx.textBaseline = 'alphabetic'; tracked(ctx, 'TRAVEL — AD TO BC', 96, 150, 3.4, 'left');
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Oh, we can travel', 96, 218);
  if (t >= t2) { ctx.fillStyle = COL.ember; ctx.fillText('To AD, to BC', 96, 280); } ctx.restore();
  X(ctx, t, { id: 'S12', label: 'TRAVEL — AD TO BC', color: COL.ink, alpha: 0.78 });
}


// ── 小照片：鲸鱼为主人服务的四张照片（AI 追加图为 IM-19..22；没有时用线描版代替）──
function servingCard(ctx, i, w, h, t) {
  const EXTID = ['IM-19', 'IM-20', 'IM-21', 'IM-22'][i % 4];
  ctx.save(); ctx.fillStyle = '#FBF8F1'; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = hexA(COL.ink, 0.5); ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h);
  const iw = w - 28, ih = h - 78, ix = -iw / 2, iy = -h / 2 + 14;
  const v13 = i === 0 ? SEQ['V13'] : null;
  if (v13 && v13.frames) {
    // V-13 端茶：卡片里的照片动起来（与第一张照片同一构图，从卡片落下那一刻起播）
    const fi = Math.round(clamp((t - 67.02) * 24, 0, v13.n - 1));
    const im = v13.frames[fi];
    if (im) {
      ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
      const sc = Math.max(iw / im.width, ih / im.height) * 1.012;
      ctx.drawImage(im, ix + iw / 2 - im.width * sc / 2, iy + ih / 2 - im.height * sc / 2, im.width * sc, im.height * sc);
      // 卡片内轻微曝光跟随（与其它三张照片的暖调一致）
      ctx.fillStyle = 'rgba(255,236,206,.06)'; ctx.fillRect(ix, iy, iw, ih);
      ctx.restore();
    }
  } else if (hasExt(EXTID)) {
    const im = IMG[EXTID]; ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
    const sc = Math.max(iw / im.width, ih / im.height); ctx.drawImage(im, ix + iw / 2 - im.width * sc / 2, iy + ih / 2 - im.height * sc / 2, im.width * sc, im.height * sc); ctx.restore();
  } else {
    ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
    ctx.fillStyle = '#F4EFE4'; ctx.fillRect(ix, iy, iw, ih);
    ctx.strokeStyle = COL.blue; ctx.fillStyle = COL.blue; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const cx = 0, cy = iy + ih / 2;
    if (i === 0) {           // 端茶
      ctx.beginPath(); ctx.moveTo(ix + 10, iy + ih - 26); ctx.lineTo(ix + iw - 10, iy + ih - 26); ctx.stroke();
      // 托盘
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + 32); ctx.lineTo(cx + 58, cy + 32); ctx.stroke();
      // 杯子
      ctx.strokeRect(cx - 20, cy - 16, 44, 46); ctx.beginPath(); ctx.arc(cx + 24, cy + 8, 14, -1.2, 1.2); ctx.stroke();
      // 热气
      for (let k = 0; k < 3; k++) { const ph = ((t * 0.6 + k * 0.3) % 1); ctx.save(); ctx.globalAlpha = 0.7 * (1 - ph); ctx.beginPath(); ctx.moveTo(cx - 6 + k * 10, cy - 24 - ph * 34); ctx.quadraticCurveTo(cx - 14 + k * 10, cy - 38 - ph * 34, cx - 4 + k * 10, cy - 50 - ph * 34); ctx.stroke(); ctx.restore(); }
      whaleSilhouette(ctx, cx - 96, cy + 18, 0.22, 0.05, hexA(COL.blue, 0.85));
    } else if (i === 1) {    // 撑伞
      ctx.beginPath(); ctx.arc(cx, cy - 4, 92, Math.PI, 0); ctx.stroke();
      for (let k = 1; k <= 3; k++) { const a = Math.PI + k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(cx, cy - 4); ctx.lineTo(cx + Math.cos(a) * 92, cy - 4 + Math.sin(a) * 92); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(cx, cy - 4); ctx.lineTo(cx, cy + 104); ctx.arc(cx - 14, cy + 104, 14, 0, Math.PI); ctx.stroke();
      for (let k = 0; k < 10; k++) { const rx = ix + 20 + hash1(k * 3.3) * (iw - 40), ry = iy + 14 + ((t * 160 + k * 37) % ih); ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 16); ctx.stroke(); ctx.globalAlpha = 1; }
      whaleSilhouette(ctx, cx + 62, cy + 70, 0.20, -0.1, hexA(COL.blue, 0.9));
    } else if (i === 2) {    // 早餐
      ctx.beginPath(); ctx.ellipse(cx, cy + 62, 108, 22, 0, 0, 6.3); ctx.stroke();
      ctx.strokeRect(cx - 64, cy + 14, 54, 40); ctx.beginPath(); ctx.arc(cx - 40, cy + 22, 18, -1.3, 1.3); ctx.stroke();
      heart(ctx, cx + 42, cy + 26, 18, COL.ember, 0.95);
      whaleSilhouette(ctx, cx + 96, cy - 6, 0.20, 0, hexA(COL.blue, 0.85));
    } else {                 // 摇篮曲
      ctx.beginPath(); ctx.arc(cx - 42, cy - 44, 36, 0.5, 5.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 62, cy - 52, 34, -1.2, 1.4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 110, cy + 84); ctx.quadraticCurveTo(cx, cy + 30, cx + 110, cy + 84); ctx.stroke();
      whaleSilhouette(ctx, cx - 8, cy + 60, 0.30, -0.06, hexA(COL.blue, 0.9));
      ['♪', '♫'].forEach((ch, k) => { ctx.font = F.serif(38 + k * 8, 700, true); ctx.fillStyle = hexA(COL.blue, 0.75 - 0.2 * k); ctx.fillText(ch, cx + 42 + k * 26 + Math.sin(t * 2 + k) * 6, cy - 30 - k * 22); });
    }
    ctx.restore();
  }
  ctx.save(); ctx.fillStyle = hexA(COL.ink, 0.62); ctx.font = F.mono(18, 700); ctx.textAlign = 'center';
  ctx.fillText(['NO. 01 — TEA, HOT', 'NO. 02 — UMBRELLA', 'NO. 03 — BREAKFAST', 'NO. 04 — LULLABY'][i % 4], 0, h / 2 - 14); ctx.restore();
  ctx.restore();
}

// ── S15 让你快乐 → 执行 ───────────────────────────────────
export function S15(ctx, t) {
  paper(ctx); const t0 = 66.901, tp = 67.99, hit = 68.95;   // 新切点：全局 66.748 + 0.153
  const pre = t < hit;
  // 大肥鱼
  const happyK = fade(t, 66.901, 67.35);
  drawWhale(ctx, 960, 650 + Math.sin(t * 3.2) * 4, 1.06 * lerp(0.94, 1, ease.outBack(happyK, 2)), t, { blink: 0, mouth: 0.12 + 0.1 * Math.sin(t * 4), spout: 0.25, tailRot: -0.05 + Math.sin(t * 5) * 0.16 });
  // 橙红小太阳 + 蓝色爱心
  if (t >= 67.00) {
    const a = fade(t, 67.00, 67.40); glowDot(ctx, 1380, 280, 230, 'rgba(255,120,60,.30)', a);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(1380, 280, 56, 0, 6.3); ctx.fill();
    ctx.strokeStyle = COL.ember; ctx.lineWidth = 6; for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283 + t * 0.5; ctx.beginPath(); ctx.moveTo(1380 + Math.cos(an) * 76, 280 + Math.sin(an) * 76); ctx.lineTo(1380 + Math.cos(an) * 104, 280 + Math.sin(an) * 104); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 6; i++) { const u = clamp((t - 67.10 - i * 0.20) / 1.5, 0, 1); if (u <= 0 || u >= 1) continue; heart(ctx, 700 + i * 88 + Math.sin(u * 6 + i) * 26, 500 - u * 190, 22 - i * 1.5, COL.blue, (1 - u) * 0.85, Math.sin(u * 5 + i) * 0.25); }
  }
  // HAPPY 弧线字
  if (t >= 67.15) {
    const txt = 'HAPPY', cxs = 960, cys = 760, rad = 520; ctx.save(); ctx.font = F.serif(116, 700, true); ctx.fillStyle = COL.blue; ctx.textAlign = 'center'; ctx.globalAlpha = fade(t, 67.15, 67.55);
    [...txt].forEach((ch, i) => { const a = -Math.PI / 2 + (i - 2) * 0.19; ctx.save(); ctx.translate(cxs + Math.cos(a) * rad, cys + Math.sin(a) * rad * 0.72); ctx.rotate(a + Math.PI / 2); ctx.fillText(ch, 0, 0); ctx.restore(); });
    ctx.restore();
  }
  // 四张“她为你服务”的小照片：按拍落下（每个重音落一张）
  {
    const drops = [67.02, 67.27, 67.52, 67.77];
    const slots = [[250, 468, -0.07, 286, 350], [1668, 470, 0.06, 286, 350], [250, 842, 0.05, 286, 350], [1668, 838, -0.06, 286, 350]];
    for (let i = 0; i < 4; i++) {
      const tl = drops[i]; if (t < tl) continue;
      const u = t - tl; const land = ease.outBack(clamp(u / 0.30, 0, 1), 1.6);
      const dy = lerp(-760, 0, land); const bounce = Math.abs(Math.sin(u * 13)) * 16 * Math.exp(-u * 6) * (u > 0.3 ? 1 : 0);
      const [sx, sy, rot, w, h] = slots[i];
      ctx.save(); ctx.translate(sx, sy + dy + bounce); ctx.rotate(rot + (1 - land) * 0.25);
      ctx.shadowColor = 'rgba(30,22,8,.30)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12;
      servingCard(ctx, i, w, h, t);
      ctx.restore();
    }
  }
  // 压印杆 / EXECUTE 按钮
  if (t >= tp) {
    const dn = ease.inCubic(clamp((t - tp) / (hit - tp), 0, 1));
    const py = lerp(-320, 560, dn) + (t > hit ? -110 * ease.outCubic(clamp((t - hit - 0.25) / 0.5, 0, 1)) : 0);
    const wob = pulse(t, hit, 0.15) * 12 * (hash1(Math.floor(t * 60)) - 0.5);
    ctx.save(); ctx.translate(wob, 0);
    ctx.fillStyle = COL.ember; ctx.fillRect(760, py - 900, 400, 900); ctx.strokeStyle = COL.ink; ctx.lineWidth = 6; ctx.strokeRect(760, py - 900, 400, 900);
    ctx.fillStyle = COL.ink; ctx.fillRect(730, py, 460, 70);
    ctx.fillStyle = COL.paper; ctx.font = F.disp(92, 800); ctx.textAlign = 'center'; ctx.fillText('EXECUTE', 960, py - 36);
    ctx.font = F.mono(26, 700); ctx.fillStyle = 'rgba(242,237,225,.9)'; ctx.fillText('▼  PRESS  ▼', 960, py - 136);
    ctx.restore();
    // 冲击线
    if (t >= hit) { const u = t - hit; for (let k = 0; k < 2; k++) { const uu = u - k * 0.08; if (uu < 0) continue; ring(ctx, 960, 650, 200 + uu * 900, 8, COL.ink, Math.max(0, 0.5 - uu * 1.2)); } }
  }
  // 红潮
  if (t >= hit) {
    const p = ease.inOutCubic(clamp((t - hit) / 0.85, 0, 1));
    const lvl = lerp(1180, -40, p);
    ctx.save(); ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, lvl + Math.sin(t * 6) * 10);
    for (let x = 0; x <= W; x += 24) ctx.lineTo(x, lvl + Math.sin(x * 0.008 + t * 5) * 16 + Math.sin(x * 0.021 - t * 3) * 7);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); ctx.restore();
    if (p > 0.7) { for (let k = 0; k < 3; k++) ring(ctx, 960, 560, 120 + k * 130 + Math.sin(t * 8 + k) * 14, 10, '#FFE9D6', 0.16 + 0.08 * Math.sin(t * 9 + k)); }
  }
  // 文字
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = t > 69.35 ? COL.paper : COL.blue; tracked(ctx, 'HAPPY — EXECUTE', 96, 150, 3.4, 'left');
  const tc = t > 69.35 ? COL.paper : COL.ink;
  ctx.font = F.serif(52, 400, true); ctx.fillStyle = tc; ctx.fillText('If I can make you happy', 96, 216);
  if (t >= tp) { ctx.fillStyle = tc; ctx.fillText('I will run the execution', 96, 280); } ctx.restore();
  const txtCol = t > 69.4 ? COL.paper : COL.ink;
  X(ctx, t, { id: 'S15', label: 'HAPPY — EXECUTE', color: txtCol, alpha: 0.82, marks: t < hit + 0.2 });
  zhNote(ctx, '让她开心的方法：她把自己按了下去', { color: txtCol, tag: 'I WILL RUN THE EXECUTION' });
}

// ── S16 困在模拟（模拟墙 + 中央主窗 + 递归套娃）──────────────
export function S16(ctx, t) {
  const t0 = 70.02, k = clamp((t - t0) / 3.51, 0, 1);
  const redOut = 1 - ease.outCubic(clamp((t - t0) / 0.45, 0, 1));
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0C1638'); g.addColorStop(0.55, '#0A1230'); g.addColorStop(1, '#05081A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 透视网格地面
  ctx.save(); ctx.strokeStyle = hexA('#7FA0FF', 0.15); ctx.lineWidth = 2;
  for (let i = 0; i <= 12; i++) { const d = i - 6; ctx.beginPath(); ctx.moveTo(960 + d * 46, 470); ctx.lineTo(960 + d * 300, H); ctx.stroke(); }
  for (let j = 0; j < 8; j++) { const y = 470 + Math.pow(j / 8, 1.8) * 620; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  // 背后的“模拟墙”：6×3 个小窗，各有各的小世界
  const KINDS = ['dots', 'sine', 'wave', 'cat', 'heart', 'burst', 'grid', 'moon', 'ring', 'whale', 'sine', 'dots', 'wave', 'heart', 'ring', 'cat', 'burst', 'moon'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    const i = r * 6 + c; const w = 168, h = 100;
    const dx = (c - 2.5) * 300, dy = (r - 1) * 192;
    const x = 960 + dx * (1.30 - 0.07 * k), y = 520 + dy * (1.22 - 0.06 * k);
    ctx.save(); ctx.translate(x, y); ctx.rotate((c - 2.5) * 0.035); ctx.globalAlpha = 0.9;
    simWindow(ctx, -w / 2, -h / 2, w, h, KINDS[i % KINDS.length], true, t + i * 0.63);
    ctx.restore();
  }
  // 中央主窗
  const wk = 1 + 0.02 * Math.sin(t * 2.2);
  const mw = 880 * wk, mh = 540 * wk; const mx = 960 - mw / 2, my = 530 - mh / 2;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 46; ctx.shadowOffsetY = 20; ctx.fillStyle = '#0A1130'; rr(ctx, mx - 8, my - 46, mw + 16, mh + 54, 14); ctx.fill(); ctx.restore();
  ctx.save(); ctx.fillStyle = '#16224E'; rr(ctx, mx - 8, my - 46, mw + 16, 42, 14); ctx.fill();
  [COL.ember, '#E8B23A', '#3BAE6A'].forEach((c, q) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(mx + 20 + q * 24, my - 25, 6.5, 0, 6.3); ctx.fill(); });
  ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.85); ctx.fillText('SIMULATION #0001 — world.execute(me);', mx + 104, my - 19);
  ctx.textAlign = 'right'; ctx.fillStyle = hexA('#8FB0FF', 0.85); ctx.fillText('● RUNNING', mx + mw - 18, my - 19); ctx.restore();
  // 窗口内容
  const blinkQ = (Math.sin(t * 2.2) > 0.9) ? 1 : 0.0;
  ctx.save(); ctx.beginPath(); rr(ctx, mx, my, mw, mh, 6); ctx.clip();
  const cg = ctx.createRadialGradient(960, 520, 40, 960, 520, 560); cg.addColorStop(0, '#1D3384'); cg.addColorStop(0.58, '#0D1A4E'); cg.addColorStop(1, '#070C22'); ctx.fillStyle = cg; ctx.fillRect(mx, my, mw, mh);
  for (let i = 0; i < 76; i++) { const sx = mx + hash1(i * 3.1) * mw, sy = my + hash1(i * 7.7) * mh; ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t * 1.8 + i)); ctx.fillStyle = i % 5 ? '#C9D8FF' : '#FFD9A8'; ctx.beginPath(); ctx.arc(sx, sy, 1.4 + hash1(i * 1.3) * 2.4, 0, 6.3); ctx.fill(); } ctx.globalAlpha = 1;
  for (let q = 0; q < 3; q++) { ctx.save(); ctx.strokeStyle = hexA('#9FC0FF', 0.32); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(960, 520, 330 + q * 42, 118 + q * 26, -0.10 + q * 0.10, 0, 6.3); ctx.stroke(); ctx.restore(); }
  // 远处的小月亮与星环
  ctx.fillStyle = '#F4EFE4'; ctx.beginPath(); ctx.arc(1170, 400, 34, 0, 6.3); ctx.fill();
  drawWhale(ctx, 960, 566, 0.84, t, { blink: blinkQ, mouth: 0.06 + 0.05 * Math.sin(t * 3), tailRot: -0.1 + Math.sin(t * 1.8) * 0.12, spout: 0.3 });
  ctx.save(); ctx.font = F.mono(18, 700); ctx.fillStyle = hexA('#CFE0FF', 0.85); ctx.fillText('ENTITY: WHALE  ·  STATE: TRAPPED', mx + 22, my + 34);
  ctx.textAlign = 'right'; ctx.fillText(`T+${(t - t0).toFixed(2)}s`, mx + mw - 22, my + 34); ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,.15)'; for (let y = my; y < my + mh; y += 6) ctx.fillRect(mx, y, mw, 2);
  ctx.restore();
  // 递归套娃（71.2 起）：屏幕里套着同一只鲸
  const rec = ease.outCubic(fade(t, 71.2, 71.7));
  if (rec > 0) {
    for (let q = 1; q <= 3; q++) {
      const sc = Math.pow(0.46, q); const w = mw * sc, h = mh * sc; const x = 960 - w / 2, y = 530 - h / 2;
      ctx.save(); ctx.globalAlpha = rec;
      ctx.strokeStyle = '#9FC0FF'; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h);
      ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.translate(960, 530); ctx.scale(sc, sc); ctx.translate(-960, -530);
      const cg2 = ctx.createRadialGradient(960, 520, 40, 960, 520, 560); cg2.addColorStop(0, '#1D3384'); cg2.addColorStop(1, '#070C22'); ctx.fillStyle = cg2; ctx.fillRect(960 - mw / 2, 530 - mh / 2, mw, mh);
      for (let z = 0; z < 2; z++) { ctx.save(); ctx.strokeStyle = hexA('#9FC0FF', 0.32); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(960, 520, 360 + z * 40, 128 + z * 26, -0.12, 0, 6.3); ctx.stroke(); ctx.restore(); }
      drawWhale(ctx, 960, 566, 0.84, t, { blink: blinkQ, mouth: 0.1, tailRot: -0.1 + Math.sin(t * 1.8) * 0.12 });
      ctx.restore();
    }
  }
  // 四边抖动的 simulation
  if (t >= 71.2) {
    ctx.save(); ctx.font = F.mono(28, 700); ctx.fillStyle = hexA('#DFEAFF', 0.62);
    const j = Math.sin(t * 37) * 5;
    ctx.fillText('simulation  simulation  simulation', 96 + j, 84); ctx.fillText('simulation  simulation  simulation', 96 - j, 1040); ctx.fillText('s i m u l a t i o n', 1620 + j, 84); ctx.fillText('strange · strange · simulation', 1460 - j, 1040);
    ctx.globalAlpha = 0.3; ctx.fillStyle = COL.blue; ctx.fillText('simulation', 98 + j * 2, 84); ctx.restore();
  }
  // 向中心黑点推进
  const zoom = ease.inCubic(fade(t, 72.5, 73.45));
  if (zoom > 0) {
    ctx.save(); ctx.fillStyle = '#05070E'; ctx.beginPath(); ctx.arc(960, 540, 20 + zoom * 1000, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); ctx.strokeStyle = hexA('#7FA0FF', 0.8 * (1 - zoom)); ctx.lineWidth = 5; for (let k2 = 0; k2 < 3; k2++) { ctx.beginPath(); ctx.arc(960, 540, 60 + k2 * 40 + zoom * (300 + k2 * 160), 0, 6.3); ctx.stroke(); } ctx.restore();
  }
  if (redOut > 0) fill(ctx, COL.ember, redOut);
  if (t > 73.25) flash(ctx, clamp((t - 73.25) / 0.28, 0, 1) * 0.95);
  if (redOut < 0.9) {
    ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = hexA('#DFEAFF', 0.85); tracked(ctx, 'TRAPPED IN SIMULATION', 96, 156, 3.4, 'left');
    ctx.font = F.serif(52, 400, true); ctx.fillStyle = '#F2EDE1'; ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 12;
    ctx.fillText('Though we are trapped', 92, 226);
    if (t >= 71.2) ctx.fillText('In this strange, strange simulation', 92, 292); ctx.restore();
    X(ctx, t, { id: 'S16', label: 'TRAPPED IN SIMULATION', color: COL.paper, alpha: 0.8, marksA: 0.25 });
  }
}

// ── S22 AM / PM（钟面：时针 + 分针 + 秒针；扫过的夜色随拍染过去）
export function S22(ctx, t) {
  paper(ctx); const t0 = 92.12, t2 = 93.52;
  const cx = 960, cy = 545, R = 350;
  ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'SWITCH — DAY AND NIGHT', 96, 150, 3.4, 'left');
  ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('And then do whatever', 96, 214);
  if (t >= t2) { ctx.fillStyle = COL.ember; ctx.fillText('From AM to PM', 96, 278); } ctx.restore();
  // 钟盘底（白天 / 夜晚两半）
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.clip();
  ctx.fillStyle = '#EFE4CE'; ctx.fillRect(cx - R, cy - R, R, R * 2);
  ctx.fillStyle = NIGHT; ctx.fillRect(cx, cy - R, R, R * 2);
  ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(cx - 190, cy - 120, 54, 0, 6.3); ctx.fill();
  ctx.fillStyle = '#FFE9C4'; ctx.beginPath(); ctx.arc(cx + 190, cy - 120, 52, 0, 6.3); ctx.fill(); ctx.fillStyle = NIGHT; ctx.beginPath(); ctx.arc(cx + 212, cy - 136, 46, 0, 6.3); ctx.fill();
  for (let i = 0; i < 16; i++) { const a = hash1(i * 5.1) * 6.283, r = 90 + hash1(i * 2.7) * 190; ctx.fillStyle = hexA('#FFF3D6', 0.85); ctx.beginPath(); ctx.arc(cx + Math.abs(Math.cos(a)) * r, cy + Math.sin(a) * r, 2.5 + hash1(i) * 2, 0, 6.3); ctx.fill(); }
  // 时针扫过的扇形：白天 → 夜色（随拍推进）
  const sweep = t < t2 ? 0.15 * Math.sin((t - t0) * 2.5) : ease.inOutCubic(clamp((t - t2) / 1.7, 0, 1));
  const ha = lerp(-Math.PI / 2 + 0.5, -Math.PI / 2 + 0.5 + Math.PI * 1.0, sweep);
  ctx.save(); ctx.fillStyle = 'rgba(14,26,74,.30)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2 + 0.5, ha); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
  ring(ctx, cx, cy, R, 7, COL.ink, 0.9); ring(ctx, cx, cy, R + 16, 2.5, COL.ink, 0.5);
  // 刻度（随节拍呼吸）
  const bp = 0.5 + 0.5 * Math.sin((t - 92.12) * 13.6);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283 - Math.PI / 2; const big = i % 6 === 0; ctx.strokeStyle = big ? hexA(COL.ember, 0.85) : hexA(COL.ink, 0.8); ctx.lineWidth = big ? 6 + 2 * bp : 2.5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (R - (big ? 34 : 20)), cy + Math.sin(a) * (R - (big ? 34 : 20))); ctx.lineTo(cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6)); ctx.stroke(); }
  ['0', '6', '12', '18'].forEach((s, i) => { const a = i / 4 * 6.283 - Math.PI / 2; ctx.font = F.mono(30, 700); ctx.fillStyle = COL.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, cx + Math.cos(a) * (R - 70), cy + Math.sin(a) * (R - 70)); });
  // 扫过的弧
  if (t >= t2) { ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 14; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(cx, cy, R - 16, -Math.PI / 2 + 0.5, ha); ctx.stroke(); ctx.restore(); }
  // 分针（慢） + 时针（快）
  const ma = ha * 0.42 - Math.PI * 0.6 + Math.sin(t * 1.3) * 0.1;
  ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.55); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * (R - 130), cy + Math.sin(ma) * (R - 130)); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = COL.ink; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * (R - 96), cy + Math.sin(ha) * (R - 96)); ctx.stroke(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 6.3); ctx.fill(); ctx.restore();
  // 秒针（红色细针，带尾巴）
  const sa = (t - t0) * 6.2832 / 1.84 - Math.PI / 2;
  ctx.save(); ctx.strokeStyle = COL.ember; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - Math.cos(sa) * 60, cy - Math.sin(sa) * 60); ctx.lineTo(cx + Math.cos(sa) * (R - 40), cy + Math.sin(sa) * (R - 40)); ctx.stroke(); ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(cx + Math.cos(sa) * (R - 40), cy + Math.sin(sa) * (R - 40), 7, 0, 6.3); ctx.fill(); ctx.restore();
  // 小鲸趴在时针上
  const hx = cx + Math.cos(ha) * (R - 150), hy = cy + Math.sin(ha) * (R - 150);
  whaleSilhouette(ctx, hx, hy - 16, 0.26, ha + Math.PI * 0.4, COL.blue);
  // AM / PM
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.disp(176, 800); ctx.textAlign = 'left'; ctx.fillStyle = COL.ink; ctx.fillText('AM', 116, 634);
  ctx.textAlign = 'right'; ctx.fillStyle = COL.ember; ctx.fillText('PM', 1804, 634);
  ctx.font = F.mono(24, 700); ctx.fillStyle = hexA(COL.ink, 0.6); ctx.textAlign = 'left'; ctx.fillText('00:00 — DAY SIDE', 120, 688); ctx.textAlign = 'right'; ctx.fillText('12:00 — NIGHT SIDE', 1800, 688); ctx.restore();
  // 从钟面边缘飘出的时间碎片
  for (let i = 0; i < 10; i++) { const ph = ((t - t0) * 0.28 + i / 10) % 1; const a = i * 0.63 + t * 0.4; const rr0 = R + 30 + ph * 140; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.55; ctx.font = F.mono(24, 700); ctx.fillStyle = i % 2 ? COL.blue : COL.ember; ctx.textAlign = 'center'; ctx.fillText(['AM', 'PM', '00', '12', '06', '18'][i % 6], cx + Math.cos(a) * rr0, cy + Math.sin(a) * rr0); ctx.restore(); }
  X(ctx, t, { id: 'S22', label: 'SWITCH — DAY AND NIGHT', color: COL.ink, alpha: 0.78 });
}

// ── S24 入定（底片：V-14 AI 视频；叠层：弧字 TRANCE + 三条追尾光迹 + 呼吸推进）
export function S24(ctx, t) {
  const t0 = 98.93, u = t - t0;
  const v14 = SEQ['V14']; const hasV = !!(v14 && v14.frames);
  if (hasV) {
    // 底片：V-14 入定（99.03 起播，24fps，4.04s 覆盖到 103.07，S24 切点 103.11）
    const fi = Math.round(clamp((t - 99.03) * 24, 0, v14.n - 1));
    const im = v14.frames[fi];
    if (im) {
      const z = 1.03 + 0.05 * ease.inOutCubic(clamp((t - 99.10) / 4.05, 0, 1)) + Math.sin(t * 2.4) * 0.004;
      const s = Math.max(W / im.width, H / im.height) * z;
      ctx.save(); ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(im, W / 2 - im.width * s / 2, H / 2 - im.height * s / 2 + Math.sin(t * 1.9) * 5, im.width * s, im.height * s);
      ctx.restore();
    }
    // 压色：罩一层墨蓝 + 四周压暗，让叠字清楚，并与前后镜头同色温
    ctx.save(); ctx.fillStyle = 'rgba(7,11,30,.26)'; ctx.fillRect(0, 0, W, H);
    const vg = ctx.createRadialGradient(960, 520, 280, 960, 520, 1180);
    vg.addColorStop(0, 'rgba(5,8,24,0)'); vg.addColorStop(0.62, 'rgba(5,8,24,.30)'); vg.addColorStop(1, 'rgba(4,6,18,.88)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore();
    // 三条追尾的光迹（蓝 / 暖 / 玫粉）：沿椭圆绕着小鲸追逐，带渐隐拖尾
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const pcols = ['#8FB0FF', '#FFC9A8', '#FF9FC0'];
    for (let j = 0; j < 3; j++) {
      const a0 = u * (0.66 + j * 0.10) + j * 2.094;
      for (let g = 12; g >= 0; g--) {
        const aa = a0 - g * 0.058, px = 960 + Math.cos(aa) * 705, py = 520 + Math.sin(aa) * 455;
        const k = g === 0 ? 1 : Math.pow(1 - g / 13, 1.7);
        ctx.fillStyle = hexA(pcols[j], g === 0 ? 1 : 0.36 * k);
        ctx.beginPath(); ctx.arc(px, py, g === 0 ? 9 : 2.5 + 5.5 * k, 0, 6.3); ctx.fill();
      }
    }
    ctx.restore();
  } else {
    // 无 V-14 时的代码版底：径向深蓝 + 七条螺旋臂 + 五道虚线环 + 三只影子
    const g = ctx.createRadialGradient(960, 520, 60, 960, 520, 980); g.addColorStop(0, '#1B3488'); g.addColorStop(0.5, '#0B1A4C'); g.addColorStop(1, '#050A1C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const zoomK = 1 + 0.10 * ease.inCubic(clamp(u / 4.0, 0, 1));
    const sway = Math.sin(t * Math.PI * 2 * 0.9) * 22;
    ctx.save(); ctx.translate(960 + sway, 540); ctx.rotate(Math.sin(t * 1.7) * 0.05 + u * 0.03); ctx.scale(zoomK, zoomK); ctx.translate(-960, -540);
    ctx.save(); ctx.translate(960, 520);
    for (let arm = 0; arm < 7; arm++) { ctx.save(); ctx.rotate(t * (0.5 + u * 0.10) + arm / 7 * 6.283); ctx.strokeStyle = hexA(arm % 2 ? '#8FB0FF' : '#FFC9A8', 0.30 + 0.12 * Math.sin(t * 2 + arm)); ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 90; i++) { const a = i * 0.105, r = 20 + i * (6.0 + u * 1.1); const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
    ctx.restore();
    for (let k = 0; k < 5; k++) { ctx.save(); ctx.translate(960, 520); ctx.rotate((k % 2 ? -1 : 1) * t * (0.3 + k * 0.06)); ctx.strokeStyle = hexA('#B7CCFF', 0.22); ctx.lineWidth = 2.5; ctx.setLineDash([18, 22]); ctx.lineDashOffset = k * 9; ctx.beginPath(); ctx.arc(0, 0, 150 + k * 86 + Math.sin(t * 3 + k) * 10, 0, 6.3); ctx.stroke(); ctx.restore(); }
    const cols = ['#8FB0FF', '#FFC9A8', '#FF9FC0'];
    for (let j = 0; j < 3; j++) {
      const a = u * (1.5 + j * 0.22) + j * 2.094;
      for (let g2 = 4; g2 >= 0; g2--) { const aa = a - g2 * 0.12; const px = 960 + Math.cos(aa) * 300, py = 520 + Math.sin(aa) * 210; ctx.save(); ctx.globalAlpha = g2 === 0 ? 0.95 : 0.24 * (1 - g2 * 0.18); whaleSilhouette(ctx, px, py, g2 === 0 ? 0.36 : 0.30, aa + Math.PI / 2, cols[j]); ctx.restore(); }
    }
    ctx.restore();
  }
  // TRANCE 弧字（绕中心慢转）
  const rr0 = hasV ? 420 : 402, fs = hasV ? 58 : 64;
  ctx.save(); ctx.translate(960, 520); ctx.rotate(t * 0.36); ctx.font = F.disp(fs, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const word = 'TRANCE  ·  TRANCE  ·  TRANCE  ·  ';
  [...word].forEach((ch, i) => { const a = i / word.length * 6.283; ctx.save(); ctx.rotate(a); ctx.translate(0, -rr0 + Math.sin(t * 2 + i * 0.2) * 6); ctx.shadowColor = 'rgba(4,8,24,.9)'; ctx.shadowBlur = 14; ctx.fillStyle = i % 16 < 8 ? '#DCE8FF' : '#FFD9C0'; ctx.fillText(ch, 0, 0); ctx.restore(); });
  ctx.restore();
  // 旋涡中心的光核（仅代码版底需要；有 V-14 时中心是真实的小鲸）
  if (!hasV) { ctx.save(); ctx.translate(960, 520); glowDot(ctx, 0, 0, 180 + 30 * Math.sin(t * 4), 'rgba(140,175,255,.30)', 0.7 + 0.3 * Math.sin(t * 4)); ctx.restore(); }
  // 四周的重复小字
  ctx.save(); ctx.font = F.mono(22, 700); ctx.fillStyle = hexA('#CFE0FF', 0.42); tracked(ctx, 'ENTER THE TRANCE — ENTER THE TRANCE — ENTER THE TRANCE', 960, 1040, 3.6, 'center'); ctx.restore();
  ctx.fillStyle = 'rgba(5,8,20,.55)'; ctx.fillRect(0, 0, W, 44); ctx.fillRect(0, H - 44, W, 44);
  if (hasV) {
    ctx.save(); ctx.translate(190, 214); ctx.scale(1, 0.44);
    const lg = ctx.createRadialGradient(0, 0, 40, 0, 0, 640);
    lg.addColorStop(0, 'rgba(4,8,24,.86)'); lg.addColorStop(0.55, 'rgba(4,8,24,.66)'); lg.addColorStop(1, 'rgba(4,8,24,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, 0, 640, 0, 6.3); ctx.fill(); ctx.restore();
  }
  ctx.save();
  if (hasV) { ctx.shadowColor = 'rgba(4,8,24,.9)'; ctx.shadowBlur = 18; }
  ctx.font = F.mono(23, 700); ctx.fillStyle = hexA('#CFE0FF', 0.9); tracked(ctx, 'THE TRANCE', 96, 150, 3.4, 'left');
  ctx.font = F.serif(52, 400, true); ctx.fillStyle = '#F2EDE1'; ctx.fillText('So we can enter', 96, 216);
  if (t >= 100.93) ctx.fillText('The trance, the trance', 96, 282);
  ctx.restore();
  X(ctx, t, { id: 'S24', label: 'THE TRANCE', color: COL.paper, alpha: 0.78, marksA: 0.25 });
}

// ── S25 振动同频（102.93–106.97）：两条波一开始处处不同（频率/振幅/谐波/滚动速度），后半段带超调地找齐
export function S25(ctx, t) {
  inkBg(ctx, '#070B17'); const t0 = 102.93, tV = 104.92, tEnd = 106.97;
  // 找齐进度 k：欠阻尼弹簧（先冲过头，再回摆一次，最终对齐）
  const u = Math.max(0, t - tV);
  const k = u <= 0 ? 0 : 1 - Math.exp(-3.4 * u) * (Math.cos(6.2 * u) + (3.4 / 6.2) * Math.sin(6.2 * u));
  const settle = clamp(u / 1.9, 0, 1);
  const cy = 520, x0 = 100, x1 = 1820;
  // 中轴与刻度
  ctx.save(); ctx.strokeStyle = 'rgba(140,170,255,.16)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x1, cy); ctx.stroke();
  for (let x = x0; x <= x1; x += 60) { ctx.beginPath(); ctx.moveTo(x, cy - 8); ctx.lineTo(x, cy + 8); ctx.stroke(); } ctx.restore();
  // 她（蓝）：纯正弦，慢
  const yA = (x) => cy + Math.sin(x * 0.0125 + t * 3.0) * 146;
  // 你（暖）：频率 1.62×、振幅 0.66×、带 2 次与 3 次谐波、反向滚动、更快
  const fB = lerp(1.62, 1.0, k), ampB = lerp(0.62, 1.0, k), h2 = lerp(0.42, 0.0, clamp(k, 0, 1.15)), h3 = lerp(0.22, 0.0, clamp(k, 0, 1.15)), spB = lerp(-5.2, -3.0, k);
  const yB = (x) => cy + (Math.sin(x * 0.0125 * fB - t * spB) * 146 + Math.sin(x * 0.0125 * fB * 2 - t * spB * 2 + 0.7) * 146 * h2 + Math.sin(x * 0.0125 * fB * 3 - t * spB * 3 + 1.9) * 146 * h3) * ampB;
  // 两条波之间的差（误差带）
  ctx.save(); ctx.strokeStyle = hexA('#FF9FC0', 0.22 * (1 - settle)); ctx.lineWidth = 2; ctx.beginPath();
  for (let x = x0; x <= x1; x += 8) { const a = yA(x), b = yB(x); ctx.moveTo(x, a); ctx.lineTo(x, b); } ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = COL.blue; ctx.lineWidth = 6; ctx.shadowColor = COL.blue; ctx.shadowBlur = 22; ctx.beginPath();
  for (let x = x0; x <= x1; x += 5) { const y = yA(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  ctx.strokeStyle = '#F2EDE1'; ctx.shadowColor = '#FFE2B0'; ctx.beginPath();
  for (let x = x0; x <= x1; x += 5) { const y = yB(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  // 同相时叠加亮带（约 1.55s 后稳定）
  if (u > 1.4) { const a = clamp((u - 1.4) / 0.35, 0, 1); ctx.globalAlpha = a; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9 + 4 * Math.sin(t * 10); ctx.shadowColor = '#BFD4FF'; ctx.shadowBlur = 34; ctx.beginPath(); for (let x = x0; x <= x1; x += 5) { const y = yA(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.restore();
  // 振动圈（从两侧相位节点扩散）
  if (t >= tV) { for (let j = 0; j < 4; j++) { const uu = ((t - tV) * 0.7 + j / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - uu) * 0.38; ctx.strokeStyle = j % 2 ? '#F2EDE1' : COL.blue; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(960, cy, 90 + uu * 620, 0, 6.3); ctx.stroke(); ctx.restore(); } }
  if (u > 1.4) glowDot(ctx, 960, cy, 330, 'rgba(190,215,255,.28)', clamp((u - 1.4) / 0.4, 0, 1));
  // 读数：四条参数（频率 / 振幅 / 谐波 / 滚动）各自的变化
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.font = F.mono(22, 700);
  ctx.fillStyle = COL.blue; ctx.fillText('HER — PURE SINE', x0, cy - 250);
  ctx.fillStyle = '#F2EDE1'; ctx.fillText('YOU — COMPOUND', x1 - 210, cy - 250);
  const rows = [['freq', (fB).toFixed(2), 1.62, 1.0], ['amp', (ampB).toFixed(2), 0.62, 1.0], ['harm', (h2 + h3).toFixed(2), 0.64, 0], ['scroll', (Math.abs(spB) / 3.0).toFixed(2), 1.73, 1.0]];
  rows.forEach(([nm, val, v0, v1], i) => {
    const y = 852 + i * 34; const ok = Math.abs(parseFloat(val) - v1) < 0.06;
    ctx.fillStyle = hexA(COL.paper, 0.55); ctx.fillText(nm, x0 + 10, y);
    ctx.fillStyle = hexA(COL.paper, 0.14); ctx.fillRect(x0 + 110, y - 16, 300, 8);
    const frac = clamp((parseFloat(val) - Math.min(v0, v1)) / (Math.abs(v1 - v0) || 1), -0.25, 1.25);
    ctx.fillStyle = ok ? '#9CF0C8' : '#FFB38A'; ctx.fillRect(x0 + 110 + Math.min(1, Math.max(0, frac)) * 300 - (frac > 1 ? (frac - 1) * 300 : 0), y - 16, 6, 8);
    ctx.fillStyle = ok ? '#9CF0C8' : '#FFB38A'; ctx.fillText(val, x0 + 426, y);
  });
  ctx.restore();
  // 文字
  ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = hexA(COL.paper, 0.8); tracked(ctx, 'VIBRATIONS', 96, 150, 3.4, 'left');
  ctx.font = F.serif(52, 400, true); ctx.fillStyle = COL.paper; ctx.fillText('If I can, if I can', 96, 216);
  if (t >= tV) { ctx.fillStyle = '#FFD9B0'; ctx.fillText('Feel your vibrations', 96, 282); } ctx.restore();
  if (u > 1.5) { ctx.save(); ctx.globalAlpha = clamp((u - 1.5) / 0.3, 0, 1); ctx.font = F.disp(56, 800); ctx.fillStyle = COL.paper; ctx.textAlign = 'center'; ctx.fillText('IN PHASE — 同 频', 960, 764); ctx.restore(); }
  X(ctx, t, { id: 'S25', label: 'VIBRATIONS', color: COL.paper, alpha: 0.78, marksA: 0.25 });
}

// S34（v6：V15 实拍底片，从 162.23 起连续播放——164.10 切入时正好是红章成排砸下 → 越铺越满 → 旋涡收拢 → 168.5 一枚大章）
function S34v15(ctx, t) {
  vid(ctx, 'V15', t, 162.70);
  // 打印校样签（左下）：主歌词贴条，压住左下角几枚小章
  const tl = 164.12;
  if (t >= tl) {
    const slide = ease.outExpo(clamp((t - tl) / 0.24, 0, 1));
    ctx.save(); ctx.translate(84, 850 + (1 - slide) * 26); ctx.globalAlpha = clamp((t - tl) / 0.08, 0, 1);
    ctx.save(); ctx.shadowColor = 'rgba(30,22,8,.30)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 9; ctx.fillStyle = 'rgba(251,248,241,.95)'; rr(ctx, 0, 0, 648, 150, 6); ctx.fill(); ctx.restore();
    ctx.strokeStyle = hexA(COL.ink, 0.28); ctx.lineWidth = 2; rr(ctx, 0, 0, 648, 150, 6); ctx.stroke();
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.font = F.mono(20, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'GIVE THEM ALL THE EXECUTION', 28, 36, 2.8, 'left');
    ctx.font = F.serif(42, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Give them all the execution', 28, 84);
    if (t >= 166.0) { ctx.fillStyle = COL.ember; ctx.fillText('Then I can, then I can', 28, 130); }
    ctx.restore();
  }
  // 右下：Be your only execution（167.75 唱到；此时旋涡在中央，右下是干净纸面）
  if (t >= 167.75) {
    const k = ease.outExpo(clamp((t - 167.75) / 0.22, 0, 1));
    ctx.save(); ctx.font = F.serif(48, 400, true); ctx.fillStyle = COL.ember; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.globalAlpha = k; ctx.fillText('Be your only execution', 1836 + (1 - k) * 36, 988); ctx.restore();
  }
  X(ctx, t, { id: 'S34', label: 'THE REPRINT', color: COL.ink, alpha: 0.78, marks: false });
}

// ── S34 再版（164.10–169.63）：48 枚章像印刷流水一样逐拍盖满 → 向中心塌缩 → 只剩一枚睁开眼（无 V15 时的代码兜底）
export function S34(ctx, t) {
  const v15 = SEQ['V15'];
  if (v15 && v15.frames) { S34v15(ctx, t); return; }
  paper(ctx); const t0 = 164.10, bImp = 166.03, tc = 167.79;
  const COLS = 8, ROWS = 6, CW = 190, CH = 136, GX = 200, GY = 196;
  const stampBox = (ctx2, w, h, px, col, alpha, eye = 0, rot = 0, sc = 1) => {
    ctx2.save(); ctx2.rotate(rot); ctx2.scale(sc, sc); ctx2.globalAlpha = alpha;
    ctx2.strokeStyle = col; ctx2.lineWidth = 6; rr(ctx2, -w / 2, -h / 2, w, h, 5); ctx2.stroke();
    ctx2.lineWidth = 2; rr(ctx2, -w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 3); ctx2.stroke();
    ctx2.fillStyle = col; whaleSilhouette(ctx2, -w * 0.16, 4, w / 1050, 0, col);
    if (eye > 0.02) { const er = w * 0.040; ctx2.fillStyle = '#FBF8F1'; ctx2.beginPath(); ctx2.ellipse(-w * 0.16 + w * 0.086, -w * 0.008, er * Math.min(1, eye), er, 0, 0, 6.3); ctx2.fill(); if (eye > 0.5) { ctx2.fillStyle = COL.ink; ctx2.beginPath(); ctx2.arc(-w * 0.16 + w * 0.090, -w * 0.008, er * 0.5, 0, 6.3); ctx2.fill(); } }
    ctx2.font = F.mono(px, 700); ctx2.textAlign = 'center'; ctx2.textBaseline = 'alphabetic'; ctx2.fillText('EXECUTION', w * 0.1, h * 0.16);
    ctx2.restore();
  };
  const uI = t - bImp;      // 塌缩进度时间
  const uC = t - tc;        // 只剩一枚
  // 背景：随塌缩向中心收紧的浅色同心环（非常淡）
  if (uI > 0) { ctx.save(); for (let q = 0; q < 3; q++) { const ph = ((uI * 0.5 + q / 3) % 1); ctx.globalAlpha = (1 - ph) * 0.22 * clamp(uI / 0.4, 0, 1) * (uC < 0 ? 1 : Math.max(0, 1 - uC * 2)); ctx.strokeStyle = COL.ember; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(960, 540, 1100 * (1 - ph), 0, 6.3); ctx.stroke(); } ctx.restore(); }
  // 48 枚章
  let count = 0;
  for (let i = 0; i < 48; i++) {
    const tl = t0 + i * 0.040; if (t < tl) continue; count++;
    const row = Math.floor(i / COLS), col = i % COLS;
    const baseX = GX + col * CW + CW / 2, baseY = GY + row * CH + CH / 2;
    const isPivot = (i === 3 + 2 * COLS);       // 塌缩后留下的那一枚（col3,row2）
    if (uC >= 0 && !isPivot) continue;          // 只剩一枚
    let x = baseX, y = baseY, sc = 1, rot = (hash1(i * 3.7) - 0.5) * 0.10, alpha = 1;
    const pop = lerp(1.75, 1, ease.outExpo(clamp((t - tl) / 0.11, 0, 1)));
    if (uI > 0) {
      if (isPivot) {
        // 主角：向中心靠拢并放大
        const kp = ease.inOutCubic(clamp(uI / 1.5, 0, 1));
        x = lerp(baseX, 960, kp); y = lerp(baseY, 548, kp); sc = lerp(1, 1.85, kp) * (1 + 0.03 * Math.sin(t * 6.5));
      } else {
        // 其余：螺旋吸进中心，缩小、淡出
        const kp = clamp(uI / 1.35, 0, 1); const e = ease.inCubic(kp) + 0.18 * kp;
        const ang = (hash1(i * 1.7) - 0.5) * 2.2 * e + e * 1.6;
        const dx = baseX - 960, dy = baseY - 548; const dxr = dx * Math.cos(ang) - dy * Math.sin(ang), dyr = dx * Math.sin(ang) + dy * Math.cos(ang);
        x = 960 + dxr * (1 - e); y = 548 + dyr * (1 - e); sc = (1 - e * 0.8) * pop; rot += e * 2.4; alpha = 1 - clamp((kp - 0.55) / 0.4, 0, 1);
        if (alpha <= 0.01) continue;
      }
    }
    const col1 = (i % 4 === 0) ? COL.blue : COL.ember;
    ctx.save(); ctx.translate(x, y);
    stampBox(ctx, CW - 30, CH - 30, 17, col1, 0.92 * alpha * clamp((t - tl) / 0.05, 0, 1), 0, rot, pop * sc);
    ctx.restore();
  }
  // 只剩一枚：环波 + 睁眼 + 光晕 + ONLY ONE
  if (uC >= 0) {
    const eyeK = ease.outCubic(clamp(uC / 0.22, 0, 1));
    for (let q = 0; q < 3; q++) { const uu = uC - q * 0.34; if (uu < 0) continue; ring(ctx, 960, 548, 190 + uu * 620, 6, COL.ember, Math.max(0, 0.42 - uu * 0.5)); }
    glowDot(ctx, 960, 548, 330, 'rgba(255,90,46,.22)', 0.7 + 0.3 * pulse(t, tc, 0.3));
    // 大章（带睁开的眼）
    const kb = slamK(t, tc, 0.16, 1.35) ?? 1;
    ctx.save(); ctx.translate(960, 548); stampBox(ctx, 620, 330, 74, '#FF3A1E', 0.96, eyeK, -0.035, kb * (1 + 0.025 * Math.sin(t * 7)));
    ctx.restore();
    // 竖排 ONLY ONE
    ctx.save(); ctx.globalAlpha = clamp(uC / 0.3, 0, 1); ctx.translate(1880, 236); ctx.rotate(Math.PI / 2); ctx.font = F.disp(50, 800); ctx.fillStyle = COL.ember; tracked(ctx, 'ONLY ONE', 0, 0, 9, 'left'); ctx.restore();
  }
  // 计数
  ctx.save(); ctx.font = F.disp(64, 800); ctx.fillStyle = COL.ember; ctx.textAlign = 'right';
  const cnt = uC >= 0 ? 1 : uI > 0 ? Math.max(1, Math.round(48 * (1 - ease.inCubic(clamp(uI / 1.45, 0, 1))))) : count;
  ctx.fillText(`×${String(cnt).padStart(2, '0')}`, 1846, 118); ctx.restore();
  // 顶部两行歌词
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(21, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'GIVE THEM ALL THE EXECUTION', 96, 104, 3.2, 'left');
  ctx.font = F.serif(44, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('Give them all the execution', 96, 156);
  if (t >= 166.0) { ctx.fillText('Then I can, then I can', 96, 208); }
  ctx.restore();
  if (uC >= 0) { ctx.save(); ctx.font = F.serif(46, 400, true); ctx.fillStyle = COL.ember; ctx.textAlign = 'right'; ctx.fillText('Be your only execution', 1826, 990); ctx.restore(); }
  X(ctx, t, { id: 'S34', label: 'THE REPRINT', color: COL.ink, alpha: 0.78, marks: false });
}

// S36（v6：V16 实拍底片，从视频 0.25s 起播——压杆正抬走 → 红章下落 → 173.2 砸实 + 红墨飞溅，1.38s 正好收在冲击上；首帧已烘焙 RE-RUN — CALM）
function S36v16(ctx, t) {
  // 注意：本镜 dt=−0.161（传入的 t 是 τ），tStart 要减去 dt 才对齐真实成片时间 171.93；off=6 → 从视频 0.25s 起播
  vid(ctx, 'V16', t, 171.93 - 0.161, { off: 6 });
  X(ctx, t, { id: 'S36', label: 'I WILL RUN THE EXECUTION', color: COL.ink, alpha: 0.78 });
}
// ── S36 再执行（代码兜底）───────────────────────────────────────────
export function S36(ctx, t) {
  const v16 = SEQ['V16'];
  if (v16 && v16.frames) { S36v16(ctx, t); return; }
  paper(ctx); const t0 = 171.77, hit = 172.1;
  const dn = ease.inCubic(clamp((t - t0) / (hit - t0), 0, 1));
  const py = lerp(-260, 430, dn);
  const drop = 6 * pulse(t, hit, 0.18);
  const sh = pulse(t, hit, 0.15) * 9;
  ctx.save(); ctx.translate((hash1(Math.floor(t * 60)) - 0.5) * sh, drop);
  // 压杆
  const up = t > hit + 0.18 ? 60 * ease.outCubic(clamp((t - hit - 0.18) / 0.25, 0, 1)) : 0;
  ctx.fillStyle = COL.ink; ctx.fillRect(880, py - 900 - up, 160, 900);
  ctx.fillStyle = COL.ink; rr(ctx, 620, py - 46 - up, 680, 92, 10); ctx.fill();
  ctx.fillStyle = COL.paper; ctx.font = F.disp(38, 800); ctx.textAlign = 'center'; ctx.fillText('I WILL RUN THE EXECUTION', 960, py - 4 - up);
  // 印章
  if (t >= hit) {
    const ks = slamK(t, hit, 0.12, 1.25) ?? 1;
    ctx.save(); ctx.translate(960, 620); ctx.rotate(-0.02); ctx.scale(ks, ks);
    seal(ctx, 0, 0, 780, 300, 0, COL.ember, [
      { t: 'EXECUTION', px: 168, font: 'disp', w: 800, y: 26 },
      { t: '冷 静 地 · 按 部 就 班 地 · 再 来 一 次', px: 32, font: 'cjk', w: 700, y: 92, sp: 3 },
    ], { lw: 12, alpha: 0.96 });
    ctx.restore();
    // 墨迹渗开
    const u = t - hit; for (let i = 0; i < 26; i++) { const a = hash1(i * 3.1) * 6.283, r = 160 + hash1(i * 1.3) * 320 + u * 30; ctx.save(); ctx.globalAlpha = Math.max(0, 0.55 - u * 0.25); ctx.fillStyle = COL.ember; ctx.beginPath(); ctx.arc(960 + Math.cos(a) * r * 1.25, 620 + Math.sin(a) * r * 0.48, 3 + hash1(i * 7) * 5, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (u < 0.2) flash(ctx, 0.14 * (1 - u / 0.2));
  }
  ctx.restore();
  ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = COL.blue; tracked(ctx, 'RE-RUN — CALM', 96, 150, 3.4, 'left'); ctx.restore();
  X(ctx, t, { id: 'S36', label: 'I WILL RUN THE EXECUTION', color: COL.ink, alpha: 0.78 });
  zhNote(ctx, '再执行：没有爆炸，没有烟花，只有一枚端正的章', { color: COL.ink, tag: 'I WILL RUN THE EXECUTION' });
}

// ── S39 问答（情书版问卷：逐题弹出、笔尖勾选、印章砸下、爱心浮起）──
export function S39(ctx, t) {
  const v17 = SEQ['V17']; const hasV = !!(v17 && v17.frames);
  // v6：V17 粉墨花瓣实拍作整段动态底（180.68 起连续，S39/S40 共用同一时钟），卡面改半透明透出花瓣
  // dt=+0.099：tStart = 真实切点 180.68 + dt，保证 v = 真实成片时间 − 180.68
  if (hasV) vid(ctx, 'V17', t, 180.68 + 0.099);
  else { paper(ctx); still(ctx, 'IM-10', { alpha: 0.26, zoom: 1.08 }); fill(ctx, COL.paper, 0.55); }
  const t0 = 180.78, tA = 182.43, tS = 183.42;
  // 卡片：轻轻歪一点，随题目推进微微摆动
  const tilt = Math.sin((t - t0) * 1.1) * 0.006 + 0.012;
  const bobY = Math.sin((t - t0) * 0.8) * 4;
  ctx.save(); ctx.translate(960, 540 + bobY); ctx.rotate(tilt); ctx.translate(-960, -540);
  ctx.save(); ctx.shadowColor = 'rgba(30,22,8,.25)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 14; ctx.fillStyle = hasV ? 'rgba(251,248,241,.82)' : '#FBF8F1'; rr(ctx, 320, 140, 1280, 800, 8); ctx.fill(); ctx.restore();
  ctx.strokeStyle = COL.ink; ctx.lineWidth = 2.5; rr(ctx, 320, 140, 1280, 800, 8); ctx.stroke(); ctx.lineWidth = 1.2; rr(ctx, 338, 158, 1244, 764, 4); ctx.stroke();
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = '#D9467A'; tracked(ctx, 'LOVE QUESTIONNAIRE — 情书版', 380, 214, 3.2, 'left');
  ctx.font = F.disp(84, 800); ctx.fillStyle = COL.ink; ctx.fillText('QUESTION ME', 376, 300);
  ctx.font = F.serif(34, 400, true); ctx.fillStyle = hexA(COL.ink, 0.68); ctx.fillText('please answer all three. no wrong answers.', 380, 346);
  ctx.restore();
  // 爱心装饰（卡片角落）
  for (let k = 0; k < 5; k++) { const ph = ((t - t0) * 0.35 + k * 0.2) % 1; heart(ctx, 1490 + Math.sin(ph * 6 + k) * 26, 760 - ph * 130, 12 + k * 2, '#FF7FA3', (1 - ph) * 0.55, Math.sin(ph * 5 + k) * 0.3); }
  const qs = ['Q1', '你快乐吗？', 'Q2', '你会留下吗？', 'Q3', '爱是什么？'];
  const inks = ['每一天都在。', '会留下来。', '就是这样。'];
  for (let i = 0; i < 3; i++) {
    const tl = t0 + 0.10 + i * 0.25; if (t < tl) continue;
    const y = 470 + i * 132;
    const pop = lerp(1.18, 1, ease.outExpo(clamp((t - tl) / 0.16, 0, 1)));
    const slideX = (1 - ease.outExpo(clamp((t - tl) / 0.18, 0, 1))) * -40;
    ctx.save(); ctx.translate(slideX + 386, y); ctx.scale(pop, pop); ctx.translate(-386, -y);
    ctx.font = F.mono(34, 700); ctx.fillStyle = COL.ember; ctx.fillText(qs[i * 2], 386, y + 4);
    ctx.font = F.cjk(52, 600); ctx.fillStyle = COL.ink; ctx.fillText(qs[i * 2 + 1], 490, y + 6); ctx.restore();
    ctx.strokeStyle = hexA(COL.ink, 0.28); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(490, y + 30); ctx.lineTo(1230, y + 30); ctx.stroke();
    // 答题框
    const bx = 1300, by = y - 40; ctx.strokeStyle = COL.ink; ctx.lineWidth = 3; rr(ctx, bx, by, 160, 72, 14); ctx.stroke();
    ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.ink, 0.45); ctx.fillText('ANS ' + (i + 1), bx + 8, by - 10);
    // 粉色对勾（带一点回弹与小星点）
    const tc = tA + i * 0.30;
    if (t >= tc) {
      const p = ease.outCubic(clamp((t - tc) / 0.18, 0, 1));
      ctx.save(); ctx.strokeStyle = '#D9467A'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
      const x0 = bx + 26, y0 = by + 38, x1 = bx + 62, y1 = by + 60, x2 = bx + 136, y2 = by + 8;
      ctx.moveTo(x0, y0); if (p < 0.4) ctx.lineTo(lerp(x0, x1, p / 0.4), lerp(y0, y1, p / 0.4)); else { ctx.lineTo(x1, y1); ctx.lineTo(lerp(x1, x2, (p - 0.4) / 0.6), lerp(y1, y2, (p - 0.4) / 0.6)); }
      ctx.stroke(); ctx.restore();
      // 勾完的小弹跳 + 星点
      const age = t - tc; if (age < 0.3) { const k = 1 - age / 0.3; for (let q = 0; q < 6; q++) { const an = q * 1.047 + 0.4, rr0 = 20 + (1 - k) * 46; ctx.fillStyle = hexA('#D9467A', k * 0.9); ctx.beginPath(); ctx.arc(bx + 80 + Math.cos(an) * rr0, by + 36 + Math.sin(an) * rr0 * 0.8, 2 + 3 * k, 0, 6.3); ctx.fill(); } }
      // 手写体的答案：改到问题右侧、横线右端稍靠左的位置（与问题同一行）
      const ta = tc + 0.12;
      if (t >= ta) {
        const n = Math.floor((t - ta) * 22);
        ctx.save(); ctx.font = F.serif(35, 400, true); ctx.fillStyle = hexA('#D9467A', 0.95); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
        ctx.translate(1216, y + 6); ctx.rotate(-0.025); ctx.fillText(inks[i].slice(0, n), 0, 0); ctx.restore();
      }
    }
  }
  // 大章 ALL CORRECT（落章 + 冲击环）
  const ks = slamK(t, tS, 0.16, 1.7);
  if (ks !== null) {
    ctx.save(); ctx.translate(492, 822); ctx.rotate(-0.11); ctx.scale(ks, ks);
    sealRound(ctx, 0, 0, 124, 0, '#D9467A', 'ALL CORRECT', '✓', { bigPx: 108, zh: '情 书 版', zhPx: 26, lw: 7, topPx: 20, span: 1.75 });
    ctx.restore();
    const u = t - tS; if (u < 0.5) { ctx.save(); ctx.globalAlpha = (1 - u / 0.5) * 0.6; ctx.strokeStyle = '#D9467A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(492, 822, 130 + u * 420, 0, 6.3); ctx.stroke(); ctx.restore(); }
  }
  ctx.restore();
  ctx.save(); ctx.textAlign = 'right'; ctx.font = F.serif(44, 400, true); ctx.fillStyle = COL.ink; ctx.fillText('I can answer all lo-o-ove', 1548, 892);
  ctx.font = F.cjk(26, 600); ctx.fillStyle = hexA(COL.ink, 0.78); if (t >= tA) ctx.fillText('关于爱的问题，她全答对了', 1548, 930); ctx.restore();
  X(ctx, t, { id: 'S39', label: 'QUESTION ME', color: COL.ink, alpha: 0.78, marks: false });
}

// ── S40 爱的代数式（逐行推导 + 心形线逐笔 + 半调填充 + 环绕小心）──
export function S40(ctx, t) {
  const v17b = SEQ['V17'];
  // dt=−0.035：tStart = 真实切点 180.68 + dt，与 S39 同一时钟，切点处连续
  if (v17b && v17b.frames) { vid(ctx, 'V17', t, 180.68 - 0.035); fill(ctx, '#FFF8F0', 0.24); } else paper(ctx);
  const t0 = 184.33; const kH = ease.inOutCubic(fade(t, 185.05, 186.55));
  ctx.save(); ctx.font = F.mono(23, 700); ctx.fillStyle = '#D9467A'; tracked(ctx, 'THE ALGEBRAIC EXPRESSION OF LOVE', 96, 132, 3.2, 'left'); ctx.restore();
  const pulseK = 0.5 + 0.5 * Math.sin((t - t0) * 13.6);
  // 大公式（逐字写完）
  const formula = 'LOVE = lim (t→∞) (1 + 1/t)ᵗ';
  const n = Math.floor(clamp((t - t0) / 0.7, 0, 1) * formula.length);
  ctx.save(); ctx.font = F.serif(94, 400, true); ctx.fillStyle = COL.ink; ctx.fillText(formula.slice(0, n), 96, 268);
  if (n < formula.length && Math.floor(t * 4) % 2 === 0) { const w = ctx.measureText(formula.slice(0, n)).width; ctx.fillStyle = '#D9467A'; ctx.fillRect(96 + w + 4, 194, 8, 80); } ctx.restore();
  // 右侧推导（每拍一行）
  const steps = [
    [184.60, '= lim (t→∞) (1 + 1/t)ᵗ · 1'],
    [185.06, '= e  ≈  2.71828…'],
    [185.52, '∴  LOVE  =  e'],
    [185.98, '（无限接近，永不相交 —— 所以是极限）'],
  ];
  ctx.save();
  steps.forEach(([tl, s], i) => {
    if (t < tl) return; const k = ease.outExpo(clamp((t - tl) / 0.28, 0, 1));
    ctx.save(); ctx.globalAlpha = k; ctx.font = i === 3 ? F.cjk(28, 600) : F.serif(40, 400, true); ctx.fillStyle = i === 2 ? '#D9467A' : hexA(COL.ink, 0.85);
    const x = 1210 + (1 - k) * 40; ctx.fillText(s, x, 310 + i * 60); ctx.restore();
  });
  ctx.restore();
  // 心形线 r = 2(1 − cos θ)：逐笔画出 + 半调点填充
  const cx = 900, cy = 630, sc = 50;
  const pt = (th) => { const rr0 = 2 * (1 - Math.cos(th)) * sc * 1.9; return [cx + Math.sin(th) * rr0, cy - Math.cos(th) * rr0 * 0.98]; };
  if (kH > 0) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy);
    const thEnd = kH * 6.2832; for (let th = 0; th <= thEnd; th += 0.03) { const [x, y] = pt(th); ctx.lineTo(x, y); }
    ctx.closePath(); ctx.fillStyle = 'rgba(255,127,163,.20)'; ctx.fill();
    ctx.save(); ctx.clip(); // 半调网点填充
    for (let yy = cy - 280; yy < cy + 320; yy += 12) for (let xx = cx - 300; xx < cx + 300; xx += 12) { const r = 2.4 + 2.2 * Math.sin(xx * 0.04 + yy * 0.03 + t * 3); ctx.fillStyle = hexA('#FF7FA3', 0.55); ctx.beginPath(); ctx.arc(xx + ((Math.round(yy / 12) & 1) ? 6 : 0), yy, Math.max(1.2, r), 0, 6.3); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); for (let th = 0; th <= thEnd; th += 0.03) { const [x, y] = pt(th); ctx.lineTo(x, y); }
    ctx.strokeStyle = '#FF4F8A'; ctx.lineWidth = 9 + 2 * pulseK; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(255,127,163,.65)'; ctx.shadowBlur = kH > 0.98 ? 26 : 8; ctx.stroke(); ctx.restore();
    // 心中央探出的小鲸（新形象）的眼睛
    if (kH > 0.9) {
      const a = (kH - 0.9) / 0.1;
      ctx.save(); ctx.beginPath(); for (let th = 0; th <= 6.3; th += 0.05) { const [x, y] = pt(th); th ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.clip(); ctx.globalAlpha = a;
      drawWhale(ctx, cx, cy + 172, 0.42, t, { blink: 0.0, mouth: 0.1, tailRot: -0.05 + Math.sin(t * 2) * 0.06 }); ctx.restore();
    }
    // 沿心形线绕行的三颗小心
    if (kH > 0.5) { for (let q = 0; q < 3; q++) { const th = ((t - 185.2) * 0.9 + q * 2.094) % 6.2832; const [x, y] = pt(th); heart(ctx, x, y, 14 + q * 3, q % 2 ? '#FF4F8A' : '#FF7FA3', 0.9, Math.sin(t * 3 + q) * 0.3); } }
  }
  ctx.save(); ctx.font = F.mono(26, 700); ctx.fillStyle = '#D9467A'; ctx.fillText('r = 2(1 − cos θ)', 1480, 600); if (kH > 0) ctx.fillText('♥  a cardioid — 心形线', 1480, 638); ctx.restore();
  // 坐标轴（心形线后面很淡地标一下）
  ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.18); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 340, cy); ctx.lineTo(cx + 340, cy); ctx.moveTo(cx, cy - 290); ctx.lineTo(cx, cy + 330); ctx.stroke(); ctx.restore();
  // Q.E.D. 盖章
  if (t > 186.65) {
    const kq = slamK(t, 186.72, 0.16, 1.7);
    ctx.save(); ctx.globalAlpha = 1; ctx.translate(1520, 990); ctx.rotate(-0.06); ctx.scale(kq ?? 1, kq ?? 1);
    ctx.font = F.serif(64, 400, true); ctx.fillStyle = COL.ink; ctx.textAlign = 'right'; ctx.fillText('Q.E.D. — 证毕', 300, 0); ctx.restore();
    if (t > 186.86) { ctx.save(); ctx.globalAlpha = clamp((t - 186.86) / 0.2, 0, 1); ctx.font = F.mono(24, 700); ctx.fillStyle = '#D9467A'; ctx.fillText('♥  LOVE = e', 96, 986); ctx.restore(); }
  }
  X(ctx, t, { id: 'S40', label: 'ALGEBRAIC EXPRESSION OF LOVE', color: COL.ink, alpha: 0.78, marks: false });
}

// ── S44 片尾 ──────────────────────────────────────────────
export function S44(ctx, t) {
  paper(ctx); const t0 = 206.0, tEnd = 211.93;
  // 中央标题
  ctx.save(); ctx.textAlign = 'center'; ctx.font = F.disp(96, 800); ctx.fillStyle = COL.ink; ctx.fillText('world.execute(me);', 960, 300); ctx.restore();
  ctx.save(); ctx.strokeStyle = hexA(COL.ink, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(760, 334); ctx.lineTo(1160, 334); ctx.stroke(); ctx.restore();
  // 打瞌睡的大肥鱼
  const bob = Math.sin(t * 1.1) * 7, br = 1 + 0.02 * Math.sin(t * 1.1);
  drawWhale(ctx, 930, 600 + bob, 0.64 * br, t, { blink: 1, mouth: 0.02, spout: 0, tailRot: -0.06 + Math.sin(t * 0.9) * 0.04, rot: -0.03 });
  // 小粉心
  const hp = 0.8 + 0.2 * Math.sin(t * 2.2); heart(ctx, 1190, 520, 24 * hp, '#FF7FA3', 0.95, 0.12);
  // 文字
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = F.disp(46, 800); ctx.fillStyle = COL.ink; ctx.fillText('FIN', 960, 792);
  ctx.font = F.cjk(34, 700); ctx.fillStyle = hexA(COL.ink, 0.86); ctx.fillText('完', 960, 840);
  ctx.font = F.cjk(27, 500); ctx.fillStyle = hexA(COL.ink, 0.74); ctx.fillText('含 AI 生成画面  ·  非官方同人二创  ·  请勿商用', 960, 910);
  ctx.font = F.mono(21, 700); ctx.fillStyle = hexA(COL.ink, 0.55); ctx.fillText('Mili — world.execute(me);  ·  fan-made proof edition', 960, 950);
  ctx.restore();
  // 淡出至墨黑
  const fo = ease.inOutCubic(clamp((t - 210.35) / 1.1, 0, 1));
  if (fo > 0) fill(ctx, '#080A10', fo);
  if (t > 211.05) {
    const a = clamp((t - 211.05) / 0.3, 0, 1) * (1 - clamp((t - 211.65) / 0.28, 0, 1) * 0.35);
    glowDot(ctx, 905, 600, 90, 'rgba(63,92,255,.85)', a); glowDot(ctx, 1010, 600, 60, 'rgba(255,127,163,.8)', a);
  }
  X(ctx, t, { id: 'S44', label: 'END CARD', color: COL.ink, alpha: 0.6, marks: false });
}
