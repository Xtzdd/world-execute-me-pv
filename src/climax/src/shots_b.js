// COUNT / HOLD / BLAST / CODA —— 高潮四段
import { W, H, COL, clamp, lerp, ease, smoothstep, inv, hexA, F, tracked, rr, pulse, hash1 } from './lib.js';
import { T } from './data.js';
import { IMG, seqFrame } from './assets.js';
import { cover, ring, disc, sunRays, speedStreaks, motes, debris, flash, scanlines, headline, typeLine, cropMarks, fill } from './kit.js';
import { drawWhale, whaleSilhouette } from './whale.js';
import { drawVignette, fillPaper } from './textures.js';

const CX = 960, CY = 512;

// ═════════════════════════════════════════════════════════════════
// COUNT — 1..6（Ein, dos / Trios, ne / Fem, liu）
// ═════════════════════════════════════════════════════════════════
const WORDS = ['EIN', 'DOS', 'TRIOS', 'NE', 'FEM', 'LIU'];

export function drawCount(ctx, t) {
  const u = t - T.count0, total = T.hold - T.count0, k = clamp(u / total, 0, 1);
  let kAct = 0;
  for (let i = 0; i < 6; i++) if (t >= T.nums[i]) kAct = i;
  const tStart = T.nums[kAct];
  const d = t - tStart;
  const pop = ease.outExpo(clamp(d / 0.13, 0, 1));
  const zp = ease.inCubic(clamp((t - (T.hold - 0.16)) / 0.16, 0, 1));

  ctx.save();
  ctx.translate(CX, CY); ctx.scale(1 + 0.16 * zp, 1 + 0.16 * zp); ctx.translate(-CX, -CY);

  // 底
  ctx.fillStyle = COL.ink; ctx.fillRect(-300, -300, W + 600, H + 600);

  // 旋转的蓝色放射扇（随计数加速）
  ctx.save();
  ctx.translate(CX, CY + 20);
  ctx.rotate(0.3 + u * 0.16 + 1.5 * u * u);
  const nR = 48, r1 = 1900;
  for (let i = 0; i < nR; i += 2) {
    const a0 = (i / nR) * Math.PI * 2, a1 = ((i + 1.6) / nR) * Math.PI * 2;
    ctx.fillStyle = i % 6 === 0 ? '#2438B8' : '#141E62';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * r1, Math.sin(a0) * r1); ctx.lineTo(Math.cos(a1) * r1, Math.sin(a1) * r1); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // 中心压暗，让数字跳出来
  const cg = ctx.createRadialGradient(CX, CY, 180, CX, CY, 1080);
  cg.addColorStop(0, 'rgba(10,12,18,0.94)');
  cg.addColorStop(0.5, 'rgba(10,12,18,0.72)');
  cg.addColorStop(1, 'rgba(10,12,18,0.18)');
  ctx.fillStyle = cg; ctx.fillRect(-300, -300, W + 600, H + 600);

  // 汇聚速度线
  speedStreaks(ctx, CX, CY, t, 54, 280, 1300, '#A9BEFF', 0.30 + 0.22 * k, 5, 3.6, 0.8 + 2.6 * k);

  // 每个数字的冲击环
  for (let i = 0; i <= kAct; i++) {
    const di = t - T.nums[i];
    if (di < 0 || di > 0.75) continue;
    const rr0 = 190 + 760 * (1 - Math.exp(-di / 0.17));
    const aa = Math.exp(-di / 0.22);
    ring(ctx, CX, CY + 30, rr0, 2 + 16 * aa, i === kAct ? COL.ember : '#A9BEFF', 0.85 * aa);
    ring(ctx, CX, CY + 30, rr0 * 0.72, 1.5 + 5 * aa, COL.paper, 0.4 * aa);
  }

  // ── 顶部计数条：1 2 3 4 5 6
  ctx.save();
  const ty = 160, gap = 92;
  ctx.font = F.disp(62, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  for (let i = 0; i < 6; i++) {
    const x = CX + (i - 2.5) * gap;
    if (i <= kAct) {
      const act = i === kAct;
      const sc = act ? 1 + 0.22 * (1 - pop) + 0.05 * pulse(t, T.nums[i], 0.2) : 1;
      ctx.save();
      ctx.translate(x, ty); ctx.scale(sc, sc);
      ctx.fillStyle = act ? COL.ember : hexA(COL.paper, 0.9);
      ctx.fillText(String(i + 1), 0, 0);
      ctx.restore();
    } else {
      ctx.fillStyle = hexA(COL.paper, 0.18);
      ctx.fillRect(x - 13, ty - 6, 26, 5);
    }
  }
  // 六格进度线
  const pw = 520, px0 = CX - pw / 2, py = ty + 24;
  ctx.fillStyle = hexA(COL.paper, 0.16); ctx.fillRect(px0, py, pw, 4);
  const seg = pw / 6;
  for (let i = 0; i < 6; i++) {
    const f = clamp((t - T.nums[i]) / Math.max(0.001, (T.nums[i + 1] || T.hold) - T.nums[i]), 0, 1);
    const w = seg * (i < kAct ? 1 : f) - 6;
    if (w > 0) { ctx.fillStyle = i === kAct ? COL.ember : COL.paper; ctx.fillRect(px0 + i * seg + 3, py, w, 4); }
  }
  ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.6);
  tracked(ctx, 'EXECUTION SEQUENCE — ARMING', CX, 78, 4.2, 'center');
  ctx.restore();

  // ── 当前数字
  ctx.save();
  const jx = (hash1(kAct * 3.1 + Math.floor(t * 60)) - 0.5) * 22 * pulse(t, tStart, 0.12);
  const jy = (hash1(kAct * 5.7 + Math.floor(t * 60) + 2) - 0.5) * 18 * pulse(t, tStart, 0.12);
  const sc = lerp(1.45, 1, pop) * (1 + 0.03 * pulse(t, tStart, 0.2));
  const rot = lerp((kAct % 2 ? 0.045 : -0.045), 0, pop);
  ctx.translate(CX + jx, 772 + jy); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = F.disp(705, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  // 错版叠色
  ctx.fillStyle = 'rgba(10,12,18,.6)'; ctx.fillText(String(kAct + 1), 14, 15);
  ctx.fillStyle = COL.blue; ctx.fillText(String(kAct + 1), -11, -9);
  ctx.fillStyle = COL.ember; ctx.fillText(String(kAct + 1), 15, 11);
  ctx.fillStyle = COL.paper; ctx.fillText(String(kAct + 1), 0, 0);
  ctx.restore();

  // ── 底部词条
  ctx.save();
  ctx.font = F.mono(30, 700); ctx.textBaseline = 'alphabetic';
  const wordCxs = [];
  {
    ctx.font = F.mono(30, 700);
    let tws = WORDS.map((w) => ctx.measureText(w).width + 34);
    let totalW = tws.reduce((a, b) => a + b, 0) + (WORDS.length - 1) * 44;
    let x = CX - totalW / 2;
    for (let i = 0; i < WORDS.length; i++) {
      const act = i === kAct;
      ctx.font = F.mono(30, 700);
      ctx.fillStyle = act ? COL.ember : hexA(COL.paper, 0.34 + 0.5 * clamp((t - T.nums[i]) / 0.1, 0, 1) * (i < kAct ? 1 : 0));
      ctx.textAlign = 'left';
      ctx.fillText(WORDS[i], x, 962);
      x += tws[i] + 44;
      if (i < WORDS.length - 1) { ctx.fillStyle = hexA(COL.paper, 0.3); ctx.fillRect(x - 36, 953, 12, 3); }
    }
  }
  ctx.restore();

  drawVignette(ctx, 0.9);
  scanlines(ctx, 0.12);
  ctx.restore();
}

// ═════════════════════════════════════════════════════════════════
// HOLD — 瞳孔（AI 视频）+ 蓄压
// ═════════════════════════════════════════════════════════════════
export function drawHold(ctx, t) {
  const u = t - T.hold, dur = T.blast - T.hold, k = clamp(u / dur, 0, 1);
  const img = seqFrame('eye', u * 0.96) || IMG.eye;
  const zoom = 1.06 + 0.26 * ease.inCubic(k);
  const fx = 0.513, fy = 0.497;
  cover(ctx, img, { zoom, fx, fy, ox: Math.sin(t * 40) * 2 * k, oy: Math.cos(t * 33) * 1.6 * k });
  // 冷蓝压色
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,172,255,.34)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  // 管状视野
  const vg = ctx.createRadialGradient(CX, 540, 90, CX, 540, 760);
  vg.addColorStop(0, 'rgba(4,6,12,0)');
  vg.addColorStop(0.42, 'rgba(4,6,12,0.18)');
  vg.addColorStop(1, 'rgba(4,6,12,0.9)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

  // 瞳孔里的光：加速膨胀
  const gk = Math.pow(k, 2.2);
  const px = CX, py = 540;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(px, py, 0, px, py, 40 + 320 * gk + 18 * Math.sin(t * 25));
  gr.addColorStop(0, `rgba(255,255,255,${0.55 + 0.45 * gk})`);
  gr.addColorStop(0.22, `rgba(206,224,255,${0.5 + 0.4 * gk})`);
  gr.addColorStop(0.55, `rgba(90,130,255,${0.22 + 0.3 * gk})`);
  gr.addColorStop(1, 'rgba(30,50,160,0)');
  ctx.fillStyle = gr;
  ctx.beginPath(); ctx.arc(px, py, 40 + 340 * gk, 0, Math.PI * 2); ctx.fill();
  // 光芒
  sunRays(ctx, px, py, 20, 26, 120 + 760 * gk, t * 0.5, '#DCE8FF', 0.08 + 0.26 * gk, 0.3, 'lighter');
  // 收缩的细环
  ring(ctx, px, py, 120 + 60 * Math.sin(t * 8), 2.5, '#DCE8FF', 0.32 + 0.3 * k);
  ring(ctx, px, py, 200 + 30 * Math.sin(t * 6 + 1), 1.6, '#8FA8FF', 0.25 + 0.3 * k);
  ctx.restore();

  // ── 文字
  ctx.save();
  ctx.font = F.mono(24, 700); ctx.textBaseline = 'alphabetic';
  // 倒计时
  const left = Math.max(0, dur - u);
  ctx.textAlign = 'left'; ctx.fillStyle = COL.paper;
  ctx.fillText(`T−${left.toFixed(2)}s`, 96, 132);
  if (Math.floor(t * 8) % 2 === 0) { ctx.fillStyle = COL.ember; ctx.fillRect(96 + 126, 112, 12, 22); }
  // 右上 ARMED
  ctx.textAlign = 'right'; ctx.fillStyle = hexA(COL.paper, 0.72);
  tracked(ctx, 'CORE CRITICAL — ARMED', W - 96, 132, 3, 'right');
  ctx.restore();
  // 巨字：在歌词 “Execution” 的 exe 发音瞬间（T.hold + 0.02）从瞳孔前弹出
  const po = t - (T.hold + 0.02);
  if (po >= 0) {
    const pk = clamp(po / 0.14, 0, 1);
    const sc = lerp(1.62, 1, ease.outExpo(pk)) * (1 + 0.014 * pulse(t, T.hold, 0.24));
    const jx = (hash1(Math.floor(t * 60) * 1.7) - 0.5) * 14 * pulse(t, T.hold, 0.14);
    const jy = (hash1(Math.floor(t * 60) * 2.9 + 4) - 0.5) * 10 * pulse(t, T.hold, 0.14);
    ctx.save(); ctx.translate(jx, jy); ctx.globalAlpha = clamp(po / 0.04, 0, 1);
    headline(ctx, 'EXECUTION', 960, 668, 300, {
      fill: COL.paper, weight: 800, track: 4, align: 'center', scale: sc,
      shadows: [
        { color: COL.ember, dx: 18, dy: 13, a: 0.95 },
        { color: COL.blue, dx: -12, dy: -9, a: 0.9 },
        { color: 'rgba(8,10,20,.62)', dx: 8, dy: 10, a: 0.8 },
      ],
    });
    ctx.restore();
  }

  // 蓄压条
  ctx.save();
  const bx = 470, bw = 980, by = 954, bh = 12;
  ctx.font = F.mono(24, 700); ctx.fillStyle = hexA(COL.paper, 0.88); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  tracked(ctx, `CORE PRESSURE — ${String(Math.round(Math.pow(k, 1.9) * 100)).padStart(3, '0')}%`, CX, by - 22, 3.2, 'center');
  ctx.strokeStyle = hexA(COL.paper, 0.72); ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, bw, bh);
  const fw = (bw - 8) * Math.pow(k, 1.9);
  ctx.fillStyle = COL.ember; ctx.fillRect(bx + 4, by + 4, fw, bh - 8);
  ctx.fillStyle = '#FFD9A8'; ctx.fillRect(bx + 4, by + 4, fw, 2.5);
  // 刻度
  ctx.fillStyle = hexA(COL.paper, 0.4);
  for (let i = 1; i < 10; i++) ctx.fillRect(bx + (bw / 10) * i, by + bh + 6, 2, 8);
  ctx.restore();

  // 回车键（快到底时“按下去”）
  ctx.save();
  const press = smoothstep(dur - 0.24, dur - 0.1, u);
  const kx = W - 96 - 250, ky = 846 + 6 * press, kw = 250, kh = 72;
  ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(COL.paper, 0.6); ctx.textAlign = 'left';
  tracked(ctx, 'PRESS', kx, ky - 16, 3, 'left');
  rr(ctx, kx, ky, kw, kh, 10);
  ctx.fillStyle = press > 0.05 ? `rgba(255,90,46,${0.25 + 0.75 * press})` : 'rgba(10,12,18,.4)';
  ctx.fill();
  ctx.strokeStyle = press > 0.5 ? COL.ember : hexA(COL.paper, 0.85); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = press > 0.5 ? COL.paper : COL.paper;
  ctx.font = F.mono(34, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  tracked(ctx, 'ENTER', kx + kw / 2, ky + kh / 2 + 2, 5, 'center');
  ctx.restore();

  // 中文小注
  ctx.save(); ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(COL.paper, 0.84); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  /* caption removed */
  ctx.restore();


  // 末尾：白光从瞳孔里漫出来
  const wk = clamp((u - (dur - 0.10)) / 0.10, 0, 1);
  if (wk > 0) {
    const r = 40 + 2600 * ease.inCubic(wk);
    const wg = ctx.createRadialGradient(px, py, Math.max(0, r - 380), px, py, r);
    wg.addColorStop(0, 'rgba(255,255,255,1)');
    wg.addColorStop(0.75, 'rgba(255,255,255,1)');
    wg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  }
}

// ═════════════════════════════════════════════════════════════════
// BLAST — 执行（AI 视频：海面核爆 + 巨字 + 冲击波）
// ═════════════════════════════════════════════════════════════════
export function drawBlast(ctx, t) {
  const u = t - T.blast, dur = T.coda - T.blast, k = clamp(u / dur, 0, 1);
  const dHit = t - T.hit;
  const img = seqFrame('nuke', Math.max(0, u + 0.06)) || IMG.nuke;
  const sh = pulse(t, T.blast, 0.26) * 30 + pulse(t, T.hit, 0.26) * 26;
  const ox = Math.sin(t * 91) * sh + Math.sin(t * 143 + 1) * sh * 0.45;
  const oy = Math.cos(t * 81) * sh * 0.8 + Math.cos(t * 127) * sh * 0.3;
  const zoom = lerp(1.46, 1.14, ease.outExpo(clamp(u / 0.5, 0, 1))) * (1 + 0.05 * pulse(t, T.hit, 0.2));
  cover(ctx, img, { zoom, ox, oy, fx: 0.5, fy: 0.5, rot: Math.sin(t * 59) * 0.0035 * (sh / 26) });
  // 冲击亮部（克制：避免把画面洗灰）
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  fillLight(ctx, 'rgba(170,200,255,' + (0.10 * pulse(t, T.blast, 0.22) + 0.07 * pulse(t, T.hit, 0.16)) + ')');
  ctx.restore();
  drawVignette(ctx, 1.0);
  scanlines(ctx, 0.1);

  // 炸点放射光
  const cy = 560;
  sunRays(ctx, 960, cy, 26, 90, 1700, 0.4 + t * 0.3, '#FFF1D6', 0.20 * pulse(t, T.blast, 0.26) + 0.24 * pulse(t, T.hit, 0.2), 0.26, 'lighter');
  sunRays(ctx, 960, cy, 20, 110, 1500, -t * 0.22 + 0.2, '#A9BEFF', 0.10 * pulse(t, T.blast, 0.3) + 0.12 * pulse(t, T.hit, 0.22), 0.22, 'lighter');

  // 冲击波环（T.hit 之后）
  if (dHit >= 0) {
    for (let i = 0; i < 3; i++) {
      const dd = dHit - i * 0.06;
      if (dd < 0) continue;
      const r = 150 + 1500 * ease.outCubic(clamp(dd / 0.46, 0, 1));
      const a = clamp(1 - dd / 0.56, 0, 1);
      ring(ctx, 960, cy, r, 2 + 20 * a, i === 0 ? COL.paper : '#A9BEFF', a * (i === 0 ? 0.8 : 0.42));
    }
  }

  // 粒子
  debris(ctx, t, T.blast + 0.02, { n: 26, cx: 960, cy: cy, v0: 1350, g: 240, w: 25, colors: [COL.paper, COL.blue, COL.ember, COL.paper], seed: 5, fade: 1.0 });
  debris(ctx, t, T.hit, { n: 34, cx: 960, cy: cy, v0: 2000, g: 300, w: 26, colors: [COL.paper, COL.ember, COL.blue, COL.paper], seed: 12, fade: 1.1 });
  motes(ctx, t, { n: 30, seed: 15, color: '#FFC69A', alpha: 0.8, size: 4.2, y0: 100, y1: H, speed: 3.2, trail: 26 });
  motes(ctx, t, { n: 24, seed: 16, color: '#BFD4FF', alpha: 0.7, size: 3.2, y0: 100, y1: H, speed: 2.4, trail: 18 });

  // 巨字：hold 阶段已弹出（对齐 “Execution”）；blast 期间继续留在画面中央，T.hit 时再砸一下
  {
    const k2 = clamp(dHit / 0.15, 0, 1);
    const sc = dHit >= 0 ? lerp(1.55, 1, ease.outExpo(k2)) * (1 + 0.02 * pulse(t, T.hit, 0.25)) : 1 + 0.022 * pulse(t, T.blast, 0.22);
    const jx = (hash1(Math.floor(t * 60) * 1.7) - 0.5) * 16 * (dHit >= 0 ? pulse(t, T.hit, 0.14) : pulse(t, T.blast, 0.14));
    const jy = (hash1(Math.floor(t * 60) * 2.9 + 4) - 0.5) * 12 * (dHit >= 0 ? pulse(t, T.hit, 0.14) : pulse(t, T.blast, 0.14));
    ctx.save(); ctx.translate(jx, jy);
    headline(ctx, 'EXECUTION', 960, 668, 300, {
      fill: COL.paper, weight: 800, track: 4, align: 'center', scale: sc,
      shadows: [
        { color: COL.ember, dx: 18, dy: 13, a: 0.95 },
        { color: COL.blue, dx: -12, dy: -9, a: 0.9 },
        { color: 'rgba(8,10,20,.62)', dx: 8, dy: 10, a: 0.8 },
      ],
    });
    ctx.restore();
  }

  // 大闪白
  const fl = pulse(t, T.blast, 0.085) * 0.8 + pulse(t, T.hit, 0.07) * 0.5;
  flash(ctx, fl);

  // 末尾泛白（过渡到纸面）
  const wk = clamp((u - (dur - 0.16)) / 0.16, 0, 1);
  if (wk > 0) {
    const r = 260 + 2800 * ease.inCubic(wk);
    const wg = ctx.createRadialGradient(960, 560, Math.max(0, r - 500), 960, 560, r);
    wg.addColorStop(0, 'rgba(255,255,255,1)');
    wg.addColorStop(0.8, 'rgba(255,255,255,1)');
    wg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(960, 560, r, 0, Math.PI * 2); ctx.fill();
  }
}

function fillLight(ctx, color) {
  if (color.endsWith(',0)')) return;
  ctx.save(); ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ═════════════════════════════════════════════════════════════════
// CODA — 回到纸面：一个提示符，一条小鲸鱼
// ═════════════════════════════════════════════════════════════════
export function drawCoda(ctx, t) {
  const u = t - T.coda;
  fillPaper(ctx);
  // 顶部小标
  ctx.save();
  ctx.font = F.mono(24, 700); ctx.fillStyle = hexA(COL.ink, 0.62); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  tracked(ctx, 'RUN 06 / 06 — COMPLETE', 960, 330, 5, 'center');
  // 命令行
  ctx.font = F.mono(60, 700); ctx.fillStyle = COL.ink; ctx.textAlign = 'center';
  const full = '> world.execute(me);';
  const n = clamp(Math.floor(u * 150), 0, full.length);
  const shown = full.slice(0, n);
  ctx.fillText(shown, 960, 520);
  const tw = ctx.measureText(shown).width;
  if (n < full.length || Math.floor(t * 6) % 2 === 0) {
    ctx.fillStyle = COL.blue; ctx.fillRect(960 + tw / 2 + 8, 520 - 46, 26, 56);
  }
  ctx.restore();
  // 小鲸鱼
  const wy = 704 + Math.sin(t * 2.4) * 4;
  whaleSilhouette(ctx, 960, wy, 0.33, 0, COL.blue);
  // 亮点 + 完成
  ctx.save();
  ctx.fillStyle = COL.ember;
  ctx.beginPath(); ctx.arc(960 + 108, wy - 46, 5, 0, Math.PI * 2); ctx.fill();
  ctx.font = F.cjk(30, 700); ctx.fillStyle = COL.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  tracked(ctx, '执 行 完 毕', 960, 830, 6, 'center');
  ctx.restore();

  cropMarks(ctx, COL.ink, 0.42, 42, 28, 2.2);
  // 第一帧从白里化开
  const w = 1 - clamp(u / 0.08, 0, 1);
  if (w > 0) flash(ctx, w);
}
