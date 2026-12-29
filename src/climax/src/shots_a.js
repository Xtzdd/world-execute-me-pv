// RUN 02 – 06：夜海（AI视频）、蓝图、热成像、撕裂、洪流（AI视频）
import { W, H, COL, clamp, lerp, ease, smoothstep, inv, hexA, F, tracked, rr, pulse, hash1, mulberry32 } from './lib.js';
import { T } from './data.js';
const L = T.lyric;
import { IMG, THERM, seqFrame } from './assets.js';
import { cover, fill, ring, disc, sunRays, speedStreaks, motes, debris, flash, scanlines, headline, typeLine } from './kit.js';
import { drawWhale } from './whale.js';
import { PAL_POS, PAL_NEG, drawPoster, stampBad } from './poster.js';
import { drawVignette, mkCanvas, dots, fillPaper, drawGrain } from './textures.js';

// ═════════════════════════════════════════════════════════════════
// RUN 02 — NIGHT SEA · 鲸跃（AI 视频）
// ═════════════════════════════════════════════════════════════════
export function drawR2(ctx, t) {
  const u = t - T.r2, dur = T.r3 - T.r2, k = clamp(u / dur, 0, 1);
  const img = seqFrame('whale', u + 0.2) || IMG.whale;
  const a1 = pulse(t, T.r2, 0.26), a2 = pulse(t, 150.70, 0.26) + 0.8 * pulse(t, 149.14, 0.2);
  const acc = clamp(a1 + a2, 0, 1.4);
  const zoom = 1.028 + 0.078 * ease.inOutCubic(k) + 0.016 * acc;
  cover(ctx, img, {
    zoom,
    ox: lerp(-10, 12, k) + Math.sin(t * 61) * 5 * acc,
    oy: lerp(8, -6, k) + Math.cos(t * 47) * 4 * acc,
  });
  drawVignette(ctx, 0.95);
  motes(ctx, t, { n: 36, seed: 4, color: '#9FC0FF', alpha: 0.55, size: 3.2, y0: 220, y1: H + 20 });
  motes(ctx, t, { n: 10, seed: 9, color: '#FFB07A', alpha: 0.45, size: 2.4, y0: 300, y1: H, speed: 0.6 });

  // 顶部小标 + 歌词
  ctx.save();
  ctx.font = F.mono(20, 700);
  ctx.fillStyle = hexA(COL.paper, 0.62);
  tracked(ctx, 'NIGHT SEA — THE SECOND RUN', 100, 126, 3, 'left');
  ctx.restore();
  // 字幕跟歌词发声对齐：镜头仍在 T.r2(148.91) 切，但 “Execution,” 等 149.14 才出，第二个词 149.62 再出
  const capT = Math.max(T.r2, L.r2);
  ctx.save();
  ctx.font = F.mono(42, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = hexA(COL.paper, 0.96);
  const w1 = ctx.measureText('Execution, ').width;
  const p1 = ease.outExpo(clamp((t - capT) / 0.24, 0, 1));
  if (t >= capT) { ctx.save(); ctx.globalAlpha = clamp((t - capT) / 0.06, 0, 1); ctx.translate(100 + (1 - p1) * 26, 176); ctx.fillText('Execution, ', 0, 0); ctx.restore(); }
  const p2 = ease.outExpo(clamp((t - L.r2b) / 0.16, 0, 1));
  if (t >= L.r2b) { ctx.save(); ctx.globalAlpha = clamp((t - L.r2b) / 0.06, 0, 1); ctx.fillStyle = '#9DB6FF'; ctx.translate(100 + w1 + (1 - p2) * 22, 176); ctx.fillText('execution', 0, 0); ctx.restore(); }
  ctx.restore();

  // 左下巨字（自下升起 + 蓝色错版）：也在歌词出口 capT 才起，不再跟着切点提前 0.23s
  const rv = ease.outExpo(clamp((t - capT) / 0.32, 0, 1));
  const sp = pulse(t, capT, 0.2);
  ctx.save();
  ctx.beginPath(); ctx.rect(60, 800, 1300, 210); ctx.clip();
  headline(ctx, 'EXECUTION', 94, 966 + (1 - rv) * 150, 192, {
    fill: COL.paper, weight: 800, track: 1,
    shadows: [{ color: COL.blue, dx: 9, dy: 8, a: 0.95 }, { color: 'rgba(6,10,24,.55)', dx: 3, dy: 4, a: 0.8 }],
    scale: 1 + 0.022 * sp,
  });
  ctx.restore();
  // 右下描边 02
  headline(ctx, '02', W - 104, 886 + (1 - rv) * 70, 268, {
    fill: null, stroke: 4, strokeColor: hexA(COL.paper, 0.32), align: 'right', weight: 700,
  });
  // 中文小注
  ctx.save();
  ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(COL.paper, 0.8); ctx.textAlign = 'right';
  /* caption removed */
  ctx.restore();
}

// ═════════════════════════════════════════════════════════════════
// RUN 03 — BLUEPRINT · 工程蓝图（纯代码）
// ═════════════════════════════════════════════════════════════════
const R3LINES = [
  ['UNIT', 'EXECUTION-01'],
  ['SPECIES', '大肥鱼 · DeepSeek whale'],
  ['LENGTH', '1 simulation'],
  ['MASS', '2.4 × 10³ kg'],
  ['DEPTH', '−10,900 m'],
  ['LOVE', '∞  (no upper bound)'],
  ['STATUS', 'READY TO RUN'],
];

export function drawR3(ctx, t) {
  const u = t - T.r3, dur = T.r4 - T.r3, k = clamp(u / dur, 0, 1);
  const BL = '#14245C', BLU = '#3F5CFF', PAPER = '#F4F7FF';
  // 蓝图底色
  ctx.fillStyle = '#D8E2F7'; ctx.fillRect(0, 0, W, H);
  // 轻微大色块：中心亮、四角深（晒图纸）
  const vg = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1150);
  vg.addColorStop(0, 'rgba(255,255,255,0.22)');
  vg.addColorStop(1, 'rgba(18,36,92,0.20)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

  const push = ease.inCubic(clamp((t - (T.r4 - 0.17)) / 0.17, 0, 1));
  const z = (1.0 + 0.04 * ease.inOutCubic(k)) * (1 + 0.22 * push);
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.rotate(lerp(-0.006, 0.006, k)); ctx.translate(-W / 2, -H / 2);

  // 网格
  ctx.save();
  ctx.strokeStyle = 'rgba(63,92,255,.13)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let x = 0; x <= W; x += 48) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
  for (let y = 0; y <= H; y += 48) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(63,92,255,.22)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= W; x += 240) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y <= H; y += 240) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();
  ctx.restore();

  // ── 左上：图号
  ctx.save();
  ctx.font = F.mono(22, 700); ctx.fillStyle = hexA(BL, 0.72);
  tracked(ctx, 'FIG. 03 — EXECUTION UNIT / SIDE ELEVATION', 100, 108, 2.4, 'left');
  ctx.restore();
  headline(ctx, '03', 92, 376, 318, { fill: BLU, weight: 800 });
  // 图号下的横线与小标题
  const r3 = ease.outCubic(clamp(u / 0.5, 0, 1));
  ctx.save();
  ctx.strokeStyle = BL; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(100, 404); ctx.lineTo(100 + 470 * r3, 404); ctx.stroke();
  ctx.font = F.mono(23, 700); ctx.fillStyle = BL;
  tracked(ctx, 'EXECUTION UNIT — WHAT IS INSIDE', 100, 440, 2.2, 'left');
  ctx.restore();

  // ── 左列：参数表（逐行打字）
  ctx.save();
  ctx.font = F.mono(23, 700); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  for (let i = 0; i < R3LINES.length; i++) {
    const t0 = T.r3 + 0.10 + i * 0.115;
    const [key, val] = R3LINES[i];
    const y = 494 + i * 47;
    if (t < t0) continue;
    const line = `${key} ${'.'.repeat(Math.max(3, 12 - key.length))} ${val}`;
    ctx.fillStyle = BL;
    typeLine(ctx, line, 100, y, t, t0, 46, { font: F.mono(23, 700), color: BL });
  }
  ctx.restore();

  // ── 鲸鱼几何参数
  const cx = 1140, cy = 540, s = 1.0;
  // 新鲸（W-01A 版）包围盒：半宽 292.3 / 半高 182（已按几何中心对齐）
  const bw = [-292.3 * s, -182 * s, 292.3 * s, 182 * s]; // 外接框相对中心
  const bx0 = cx + bw[0], by0 = cy + bw[1], bx1 = cx + bw[2], by1 = cy + bw[3];

  // 旋转构造圆
  ctx.save();
  ctx.strokeStyle = hexA(BLU, 0.75); ctx.lineWidth = 2.4; ctx.setLineDash([12, 14]);
  ctx.lineDashOffset = -t * 46;
  ctx.beginPath(); ctx.arc(cx, cy, 300, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = hexA(BL, 0.4); ctx.lineWidth = 2; ctx.setLineDash([4, 10]);
  ctx.lineDashOffset = t * 34;
  ctx.beginPath(); ctx.arc(cx, cy, 418, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([2, 12]); ctx.lineDashOffset = -t * 20;
  ctx.beginPath(); ctx.arc(cx, cy, 358, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  // 中心线
  ctx.save();
  ctx.strokeStyle = hexA(BLU, 0.55); ctx.lineWidth = 2;
  ctx.setLineDash([26, 9, 5, 9]); ctx.lineDashOffset = -t * 40;
  ctx.beginPath(); ctx.moveTo(690, cy + 0.5); ctx.lineTo(1590, cy + 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 0.5, 300); ctx.lineTo(cx + 0.5, 800); ctx.stroke();
  ctx.restore();

  // 地面剖面线
  ctx.save();
  ctx.strokeStyle = hexA(BL, 0.75); ctx.lineWidth = 2.2;
  for (let i = 0; i < 46; i++) {
    const x = 800 + i * 16;
    ctx.beginPath(); ctx.moveTo(x, 764); ctx.lineTo(x + 14, 742); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(780, 764); ctx.lineTo(1500, 764); ctx.stroke();
  ctx.restore();

  // 外接虚线框
  ctx.save();
  ctx.strokeStyle = hexA(BL, 0.78); ctx.lineWidth = 2.4; ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 26;
  ctx.strokeRect(bx0, by0, bx1 - bx0, by1 - by0);
  ctx.restore();

  // 鲸鱼
  const bob = Math.sin(t * 1.5) * 4 * pulse(t, T.r3, 0.3);
  drawWhale(ctx, cx, cy + bob, s, t, { mode: 'blue', spout: 0.5 + 0.6 * pulse(t, T.r3, 0.35), blink: 0, rot: Math.sin(t * 0.8) * 0.008 });

  // 尺寸线（下方：长度）
  const d1 = ease.outCubic(clamp((t - (T.r3 + 0.22)) / 0.45, 0, 1));
  if (d1 > 0) {
    const ym = 866;
    ctx.save();
    ctx.strokeStyle = BL; ctx.fillStyle = BL; ctx.lineWidth = 2.4;
    // 引出线
    ctx.beginPath(); ctx.moveTo(bx0, by1 + 6); ctx.lineTo(bx0, ym + 14); ctx.moveTo(bx1, by1 + 6); ctx.lineTo(bx1, ym + 14); ctx.stroke();
    // 尺寸主线（从中心向两边展开）
    const mid = (bx0 + bx1) / 2;
    ctx.beginPath(); ctx.moveTo(mid - (mid - bx0) * d1, ym); ctx.lineTo(mid + (bx1 - mid) * d1, ym); ctx.stroke();
    // 箭头
    const arrow = (x, dir) => { ctx.beginPath(); ctx.moveTo(x, ym); ctx.lineTo(x - dir * 18, ym - 8); ctx.lineTo(x - dir * 18, ym + 8); ctx.closePath(); ctx.fill(); };
    if (d1 > 0.98) { arrow(bx0, -1); arrow(bx1, 1); }
    ctx.restore();
    if (d1 > 0.35) {
      const txt = 'L = 1.000 × 10⁰  simulation';
      ctx.save();
      ctx.font = F.mono(25, 700);
      const tw = ctx.measureText(txt).width;
      ctx.fillStyle = '#D8E2F7'; ctx.fillRect(mid - tw / 2 - 18, ym - 22, tw + 36, 42);
      ctx.strokeStyle = BL; ctx.lineWidth = 2; ctx.strokeRect(mid - tw / 2 - 18, ym - 22, tw + 36, 42);
      ctx.fillStyle = BL; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(txt, mid, ym);
      ctx.restore();
    }
  }
  // 尺寸线（左侧：高度）
  if (d1 > 0.2) {
    const xm = 726;
    const midY = (by0 + by1) / 2;
    ctx.save();
    ctx.strokeStyle = BL; ctx.fillStyle = BL; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx0 - 6, by0); ctx.lineTo(xm - 14, by0);
    ctx.moveTo(bx0 - 6, by1); ctx.lineTo(xm - 14, by1);
    ctx.moveTo(xm, midY - (midY - by0) * d1); ctx.lineTo(xm, midY + (by1 - midY) * d1);
    ctx.stroke();
    if (d1 > 0.98) {
      ctx.beginPath(); ctx.moveTo(xm, by0); ctx.lineTo(xm - 8, by0 + 18); ctx.lineTo(xm + 8, by0 + 18); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(xm, by1); ctx.lineTo(xm - 8, by1 - 18); ctx.lineTo(xm + 8, by1 - 18); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    if (d1 > 0.5) {
      ctx.save();
      ctx.translate(xm - 24, midY); ctx.rotate(-Math.PI / 2);
      ctx.font = F.mono(22, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText('H = 352 mm').width;
      ctx.fillStyle = '#D8E2F7'; ctx.fillRect(-tw / 2 - 14, -17, tw + 28, 34);
      ctx.fillStyle = BL; ctx.fillText('H = 352 mm', 0, 0);
      ctx.restore();
    }
  }

  // 眼睛详图（DETAIL A）
  const cp = ease.outBack(clamp((t - (T.r3 + 0.62)) / 0.3, 0, 1), 1.8);
  if (cp > 0.01) {
    const ex = cx + 190 * s, ey = cy - 42 * s;
    const dx = 1650, dy = 292;
    ctx.save();
    ctx.strokeStyle = BL; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(ex + 22, ey - 12); ctx.lineTo(dx - 96, dy + 62); ctx.lineTo(dx - 96, dy); ctx.stroke();
    ctx.beginPath(); ctx.arc(ex, ey, 34, 0, Math.PI * 2); ctx.setLineDash([6, 6]); ctx.stroke();
    ctx.setLineDash([]);
    ctx.translate(dx, dy); ctx.scale(cp, cp);
    // 圆盘
    ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.fillStyle = PAPER; ctx.fill();
    ctx.strokeStyle = BLU; ctx.lineWidth = 5; ctx.stroke();
    ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = hexA(BL, 0.6); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 112, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    // 眼睛符号
    ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.fillStyle = BLU; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fillStyle = BL; ctx.fill();
    ctx.beginPath(); ctx.arc(-14, -15, 13, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.beginPath(); ctx.arc(16, 14, 6, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.font = F.mono(20, 700); ctx.fillStyle = BL; ctx.textAlign = 'center';
    tracked(ctx, 'DETAIL A — OPTIC', dx, dy - 152, 2.4, 'center');
    ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(BL, 0.8);
    tracked(ctx, 'ALWAYS LOOKING AT YOU', dx, dy + 156, 1.8, 'center');
    ctx.restore();
  }

  // 右侧竖排巨字
  ctx.save();
  ctx.translate(1876, 976); ctx.rotate(-Math.PI / 2);
  ctx.font = F.disp(94, 800); ctx.fillStyle = hexA(BLU, 0.95);
  ctx.textBaseline = 'alphabetic';
  tracked(ctx, 'EXECUTION', 0, 0, 10, 'left');
  ctx.restore();

  // 扫描线（自上而下），读数固定在右下
  {
    const sk = clamp(u / dur, 0, 1);
    const sy = 96 + 880 * ease.inOutCubic(sk);
    ctx.save();
    ctx.globalAlpha = 0.85;
    const lg = ctx.createLinearGradient(0, sy - 58, 0, sy);
    lg.addColorStop(0, 'rgba(63,92,255,0)'); lg.addColorStop(1, 'rgba(63,92,255,.14)');
    ctx.fillStyle = lg; ctx.fillRect(72, sy - 58, W - 144, 58);
    ctx.fillStyle = BLU; ctx.fillRect(72, sy, W - 144, 2.5);
    ctx.restore();
    ctx.save();
    ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(BLU, 0.9); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(`SCAN ${String(Math.round(sk * 100)).padStart(3, '0')}%`, W - 152, H - 106);
    ctx.restore();
  }
  // 底部注脚
  ctx.save();
  ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(BL, 0.86); ctx.textAlign = 'right';
  /* caption removed */
  ctx.restore();
  ctx.restore(); // 相机

  // 蓝图纸颗粒
  drawGrain(ctx, 33, 0.55);
}

// ═════════════════════════════════════════════════════════════════
// RUN 04 — THERMAL · 热成像（由鲸跃画面亮度映射）
// ═════════════════════════════════════════════════════════════════
function tickerBand(ctx, y, h, text, font, color, bg, t, speed, dir, border) {
  ctx.save();
  ctx.beginPath(); ctx.rect(0, y, W, h); ctx.clip();
  ctx.fillStyle = bg; ctx.fillRect(0, y, W, h);
  ctx.font = font; ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width;
  let off = (t * speed) % w; if (off < 0) off += w;
  ctx.fillStyle = color;
  let x = -off;
  if (dir > 0) x = -w + off;
  for (let i = 0; i < 4; i++) { ctx.fillText(text, x + i * w, y + h / 2 + 2); }
  ctx.restore();
  if (border) {
    ctx.save(); ctx.fillStyle = border;
    ctx.fillRect(0, y, W, 4); ctx.fillRect(0, y + h - 4, W, 4);
    ctx.restore();
  }
}

export function drawR4(ctx, t) {
  const u = t - T.r4, dur = T.r5 - T.r4, k = clamp(u / dur, 0, 1);
  const therm = THERM.canvas || IMG.whale;
  const acc = clamp(
    pulse(t, T.r4, 0.22) + 0.8 * pulse(t, 153.50, 0.22) + 0.7 * pulse(t, 153.77, 0.2) + 0.9 * pulse(t, 154.47, 0.28),
    0, 1.3);
  const zoom = 1.055 + 0.095 * ease.inOutCubic(k) + 0.018 * acc;
  const ox = Math.sin(t * 59) * 4.5 * acc + lerp(-6, 8, k);
  const oy = Math.cos(t * 43) * 3.5 * acc + lerp(4, -6, k);

  // 热浪：横向条带错位
  const bands = 40, bh = 1080 / bands;
  const s = Math.max(W / 1920, H / 1080) * zoom;
  const dw = 1920 * s, dh = 1080 * s;
  ctx.save();
  ctx.translate(W / 2 + ox, H / 2 + oy);
  for (let i = 0; i < bands; i++) {
    const sy = i * bh;
    const dx = Math.sin(t * 7.2 + i * 0.85) * (3 + 6.5 * acc) * (0.35 + 0.65 * hash1(i * 3.3 + Math.floor(t * 9)));
    ctx.drawImage(therm, 0, Math.min(1079, sy), 1920, bh + 1, -dw / 2 + dx, -dh / 2 + sy * s, dw, bh * s + 1.5);
  }
  ctx.restore();

  // 热核辉光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gx = 1130 + ox, gy = 470 + oy;
  const gr = ctx.createRadialGradient(gx, gy, 20, gx, gy, 560);
  gr.addColorStop(0, `rgba(255,120,50,${0.16 + 0.16 * acc})`);
  gr.addColorStop(0.5, `rgba(255,70,30,${0.07 + 0.05 * acc})`);
  gr.addColorStop(1, 'rgba(255,60,20,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  scanlines(ctx, 0.16);
  drawVignette(ctx, 1.0);

  // 偶尔的横向干扰条
  for (let i = 0; i < 2; i++) {
    const seed = Math.floor(t * 12) + i * 7;
    if (hash1(seed) > 0.62) {
      const gy2 = 200 + hash1(seed * 1.7) * 720;
      const gh = 6 + hash1(seed * 3.1) * 22;
      const dx = (hash1(seed * 5.3) - 0.5) * 90 * (0.4 + acc);
      ctx.save(); ctx.globalAlpha = 0.55;
      ctx.drawImage(therm, 0, gy2 * 1080 / 1080, 1920, gh, dx - dw / 2 + 960 - 960, gy2, W, gh);
      ctx.restore();
    }
  }

  // ── 上下滚动字幕带
  const txtA = '  EXECUTION, EXECUTION  ✕  THERMAL RUN 04 / 06  ✕  CORE TEMPERATURE RISING  ✕  ';
  tickerBand(ctx, 104, 70, txtA, F.disp(46, 700), COL.ember, hexA(COL.ink, 0.94), t, 320, -1, COL.ember);
  const txtB = '  EXECUTION, EXECUTION  ·  36.6 °C  ·  HOTSPOT LOCKED  ·  HOLD STILL  ·  ';
  tickerBand(ctx, 1000, 68, txtB, F.disp(44, 700), COL.ink, hexA(COL.paper, 0.96), t, 240, 1, null);

  // ── 巨大标题 ×2：下组贴底，上组在它正上方（第四个 Execution 歌词卡点时，同样从下方升起）
  const cap4 = Math.max(T.r4, L.r4);
  const sp = pulse(t, cap4, 0.24);
  const rv = ease.outExpo(clamp((t - cap4) / 0.3, 0, 1));
  const rv2 = ease.outExpo(clamp((t - cap4 - 0.07) / 0.3, 0, 1));
  // 上组（紧贴在下组上方，像套印重影）
  ctx.save();
  ctx.beginPath(); ctx.rect(60, 498, 1420, 228); ctx.clip();
  headline(ctx, 'EXECUTION', 96, 706 + (1 - rv2) * 170, 196, {
    fill: '#FFE9C8', weight: 800, track: 2,
    shadows: [
      { color: COL.ember, dx: 8, dy: 7, a: 1 },
      { color: '#B3200F', dx: 14, dy: 12, a: 0.8 },
      { color: 'rgba(8,4,6,.72)', dx: 4, dy: 5, a: 0.8 },
    ],
    scale: 1 + 0.018 * sp,
  });
  ctx.restore();
  // 下组
  ctx.save();
  ctx.beginPath(); ctx.rect(60, 650, 1400, 330); ctx.clip();
  headline(ctx, 'EXECUTION', 86, 914 + (1 - rv) * 120, 236, {
    fill: '#FFD9A8', weight: 800, track: 2,
    shadows: [
      { color: COL.ember, dx: 10, dy: 9, a: 1 },
      { color: '#B3200F', dx: 17, dy: 15, a: 0.85 },
      { color: 'rgba(8,4,6,.7)', dx: 5, dy: 6, a: 0.8 },
    ],
    scale: 1 + 0.02 * sp,
  });
  ctx.restore();

  // ── 热点准星（跟着鲸鱼的心）
  const hx = 1128 + ox * 0.6, hy = 462 + oy * 0.6;
  const pr = 84 + 6 * Math.sin(t * 7);
  ctx.save();
  ctx.strokeStyle = '#FFE3BC'; ctx.lineWidth = 3;
  ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 58;
  ctx.beginPath(); ctx.arc(hx, hy, pr, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(hx - pr - 24, hy); ctx.lineTo(hx - pr + 16, hy);
  ctx.moveTo(hx + pr - 16, hy); ctx.lineTo(hx + pr + 24, hy);
  ctx.moveTo(hx, hy - pr - 24); ctx.lineTo(hx, hy - pr + 16);
  ctx.moveTo(hx, hy + pr - 16); ctx.lineTo(hx, hy + pr + 24);
  ctx.stroke();
  ctx.fillStyle = '#FFE3BC'; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();
  ctx.font = F.mono(22, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const lx = hx + pr + 34, ly = hy - 10;
  ctx.fillStyle = 'rgba(10,8,10,.55)'; ctx.fillRect(lx - 8, ly - 28, 248, 74);
  ctx.fillStyle = '#FFD9A8'; ctx.fillText('HOTSPOT  ·  HEART', lx, ly);
  ctx.fillStyle = COL.ember;
  const temp = (35.8 + 0.8 * clamp(u / dur, 0, 1) + 0.25 * Math.sin(t * 5)).toFixed(1);
  ctx.font = F.disp(42, 700); ctx.fillText(`${temp} °C`, lx, ly + 40);
  ctx.restore();

  // 中文小注（压在底部条上方）
  ctx.save();
  ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(COL.paper, 0.88); ctx.textAlign = 'right';
  /* caption removed */
  ctx.restore();
}

// ═════════════════════════════════════════════════════════════════
// RUN 05 — TEAR · 套印错位（海报切片 + 反相）
// ═════════════════════════════════════════════════════════════════
const CV_A = mkCanvas(W, H), CV_B = mkCanvas(W, H);
const XA = CV_A.getContext('2d'), XB = CV_B.getContext('2d');
const STRIPS = (() => {
  const n = 15, arr = [], rnd = mulberry32(77);
  let sum = 0; const ws = [];
  for (let i = 0; i < n; i++) { const w = 0.62 + rnd() * 0.76; ws.push(w); sum += w; }
  let y = 0;
  for (let i = 0; i < n; i++) { const h = (ws[i] / sum) * H; arr.push({ i, y, h }); y += h; }
  return arr;
})();

export function drawR5(ctx, t) {
  const u = t - T.r5, dur = T.r6 - T.r5;
  const p1 = pulse(t, T.r5 + 0.04, 0.15);   // 154.84
  const p2 = pulse(t, T.r5 + 0.43, 0.34);   // 155.23 大撕口
  const p3 = pulse(t, T.r5 + 1.50, 0.16);   // 156.30
  const col = smoothstep(T.r6 - 0.11, T.r6, t);

  // 正 / 反 两张海报离屏渲染
  const o = { typed: 1, slam1T: T.r1, slam2T: T.r1 + 0.88, pulse: Math.max(p1, p3), caption: false };
  drawPoster(XA, t, PAL_POS, o);
  stampBad(XA, t, PAL_POS);
  drawPoster(XB, t, PAL_NEG, o);

  // 相机抖动
  ctx.save();
  const rot = (hash1(Math.floor(t * 60) * 1.3) - 0.5) * 0.014 * p2 + (hash1(Math.floor(t * 60) + 9) - 0.5) * 0.005 * (p1 + p3);
  ctx.translate(W / 2, H / 2); ctx.rotate(rot); const zs = 1 + 0.018 * p2; ctx.scale(zs, zs); ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(CV_B, 0, 0);

  // 逐条切片绘制正片
  for (const s of STRIPS) {
    const i = s.i;
    const b = (hash1(i * 7.13 + 3) - 0.5) * 2;
    const b2 = (hash1(i * 5.37 + 11) - 0.5) * 2;
    let dx = b * (p1 * 150 + p2 * 470 + p3 * 190) + Math.sin(t * 29 + i * 2.1) * (p2 * 14 + p1 * 7 + p3 * 6);
    // 固定撕口：中间几条永久错位
    const tear = 44 * smoothstep(T.r5 + 0.43, T.r5 + 0.72, t);
    if (i === 6) dx += tear + p2 * 240;
    if (i === 7) dx -= tear * 0.8 + p2 * 210;
    if (i === 8) dx += tear * 0.5 - p2 * 130;
    // 收束：全部向中线压扁
    const cy = s.y + s.h / 2;
    const destY = lerp(s.y, 540 - s.h * 0.06, col) + (540 - cy) * col * 0.94;
    const destH = s.h * (1 - col * 0.93) + 1;
    ctx.drawImage(CV_A, 0, s.y, W, s.h + 1, dx, destY, W, destH);
    // 切口处描一道细蓝线，强调“切片”
    if ((p2 + p1 + p3) > 0.06 && Math.abs(dx) > 4) {
      ctx.save(); ctx.globalAlpha = clamp((p2 + p1 * 0.6 + p3 * 0.6) * 0.9, 0, 0.9);
      ctx.fillStyle = COL.blue; ctx.fillRect(dx, destY, W, 3);
      ctx.fillStyle = COL.ember; ctx.fillRect(dx, destY + destH - 3, W, 3);
      ctx.restore();
    }
  }
  // 撕口处飞出的纸屑
  debris(ctx, t, T.r5 + 0.04, { n: 16, cx: W * 0.5, cy: H * 0.5, v0: 620, g: 40, w: 24, colors: [COL.paper, COL.blue, COL.ember, COL.ink], seed: 3, fade: 0.7 });
  debris(ctx, t, T.r5 + 0.43, { n: 22, cx: W * 0.5, cy: H * 0.5, v0: 980, g: 30, w: 28, colors: [COL.paper, COL.blue, COL.ember], seed: 8, fade: 0.75 });
  ctx.restore();

  // 错误提示（左下，打字；垫一块墨底保证可读）
  if (t >= T.r5 + 0.06) {
    ctx.save();
    ctx.textBaseline = 'alphabetic';
    const blink = Math.floor(t * 9) % 2 === 0;
    const msg = 'ERR 05 — PLATE MISREGISTERED +4.2 mm';
    const n = clamp(Math.floor((t - (T.r5 + 0.06)) * 70), 0, msg.length);
    ctx.font = F.mono(24, 700);
    const tw = ctx.measureText(msg).width;
    ctx.fillStyle = 'rgba(10,12,18,.88)'; ctx.fillRect(88, 886, tw + 46, 48);
    ctx.fillStyle = COL.ember; ctx.fillRect(88, 886, 5, 48);
    typeLine(ctx, msg, 110, 920, t, T.r5 + 0.06, 70, { font: F.mono(24, 700), color: COL.ember, align: 'left' });
    if (blink) { ctx.fillStyle = COL.ember; ctx.fillRect(110 + ctx.measureText(msg.slice(0, n)).width + 6, 896, 12, 26); }
    ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(COL.ink, 0.9);
    ctx.textAlign = 'right';
    /* caption removed */
    ctx.restore();
  }
}

// ═════════════════════════════════════════════════════════════════
// RUN 06 — THE FLOOD · 光浪（AI 视频）
// ═════════════════════════════════════════════════════════════════
export function drawR6(ctx, t) {
  const u = t - T.r6, dur = T.count0 - T.r6, k = clamp(u / dur, 0, 1);
  const img = seqFrame('wave', u) || IMG.wave;
  const exRaw = smoothstep(dur - 0.27, dur - 0.015, u);
  const ex = exRaw * exRaw * exRaw;
  const acc = clamp(pulse(t, T.r6, 0.24) + 0.8 * pulse(t, 157.20, 0.22) + 0.8 * pulse(t, 158.13, 0.26), 0, 1.3);
  const zoom = (1.028 + 0.082 * ease.inOutCubic(k) + 0.015 * acc) * (1 + 0.5 * ease.inCubic(exRaw));
  cover(ctx, img, { zoom, ox: lerp(-8, 10, k), oy: lerp(4, -4, k), fx: 0.5, fy: 0.5 });
  drawVignette(ctx, 0.92);

  // 小鲸鱼周围的水纹（plate 里小鲸鱼约在 51%, 85.8%）
  const wx = W * 0.505, wy = H * 0.852;
  const eb = Math.min(1, zoom / 1.08);
  for (let i = 0; i < 2; i++) {
    const ph = ((u * 0.85 + i * 0.5) % 1);
    ctx.save();
    ctx.strokeStyle = hexA(COL.paper, 0.55 * (1 - ph) * (1 - ex));
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(W / 2 + (wx - W / 2) * eb, H / 2 + (wy - H / 2) * eb + 6, 44 + ph * 150, 11 + ph * 38, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  motes(ctx, t, { n: 28, seed: 6, color: '#BFE0FF', alpha: 0.5, size: 3.1 });
  motes(ctx, t, { n: 8, seed: 12, color: '#FFC08A', alpha: 0.45, size: 2.4, speed: 0.5 });

  // 右上小标
  ctx.save(); ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.66);
  tracked(ctx, 'THE FLOOD — SIXTH RUN', W - 96, 126, 3, 'right');
  ctx.restore();

  // 巨字（自左揭示 + 蓝色错版）
  const rv = ease.outExpo(clamp((t - T.r6 - 0.02) / 0.36, 0, 1));
  const sp = pulse(t, T.r6, 0.22);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 130, 1780 * rv + 80, 460); ctx.clip();
  headline(ctx, 'EXECUTION', 86 - (1 - rv) * 140, 420, 294, {
    fill: COL.paper, weight: 800, track: 2,
    shadows: [{ color: COL.blue, dx: 12, dy: 10, a: 0.95 }, { color: 'rgba(4,8,22,.6)', dx: 4, dy: 5, a: 0.8 }],
    scale: 1 + 0.02 * sp,
  });
  ctx.restore();

  // 左侧竖排歌词
  ctx.save();
  ctx.translate(70, H - 96); ctx.rotate(-Math.PI / 2);
  ctx.font = F.mono(30, 700); ctx.fillStyle = hexA(COL.paper, 0.9);
  const lit = t > T.r6 + 0.82;
  ctx.fillText('Execution, ', 0, 0);
  const w1 = ctx.measureText('Execution, ').width;
  ctx.fillStyle = lit ? '#A9BEFF' : hexA(COL.paper, 0.9);
  ctx.fillText('execution', w1, 0);
  ctx.restore();

  // 中文小注
  ctx.save(); ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(COL.paper, 0.82); ctx.textAlign = 'right';
  /* caption removed */
  ctx.restore();

  // 末段压黑（吸入下一段）
  if (ex > 0.005) {
    ctx.save(); ctx.globalAlpha = clamp(ex, 0, 0.985); ctx.fillStyle = COL.ink; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
}
