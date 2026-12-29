// RUN 01 / RUN 05 共用的「纸面海报」：纸底 + 蓝色大日 + 海 + 大肥鱼 + 大字 + 印章
import { W, H, COL, clamp, lerp, ease, hash1, mulberry32, hexA, F, tracked, rr, pulse } from './lib.js';
import { fillPaper, mkCanvas, drawGrain } from './textures.js';
import { drawWhale } from './whale.js';
import { T } from './data.js';

export const HZ = 812;

export const PAL_POS = {
  name: 'pos', paper: COL.paper, ink: COL.ink, blue: COL.blue, blueHi: '#7E97FF',
  ember: COL.ember, sky: 'blue', dots: 'paper', discDots: 'paperDots',
};
export const PAL_NEG = {
  name: 'neg', paper: '#0A0C12', ink: '#F2EDE1', blue: '#5A76FF', blueHi: '#93A9FF',
  ember: '#FF6A3C', sky: 'sky', dots: 'ink', discDots: 'inkDots',
};

let SKY_B = null, SKY_S = null, DD_PAPER = null, DD_INK = null;
const SEA = [];
const REFL = [];

function makeSkyDots(rgb, h = 300) {
  const c = mkCanvas(W, h), x = c.getContext('2d');
  x.fillStyle = `rgb(${rgb})`;
  const step = 14;
  for (let gy = 0; gy < h + step; gy += step) {
    for (let gx = -step; gx < W + step; gx += step) {
      const ox = (Math.floor(gy / step) % 2) * step / 2;
      const k = gy / h;
      const m = Math.pow(k, 2.1) * 0.85;
      if (m < 0.02) continue;
      x.beginPath(); x.arc(gx + ox, gy, Math.sqrt(m) * step * 0.62, 0, Math.PI * 2); x.fill();
    }
  }
  return c;
}
function makeDiscDots(R, rgb, fn, step = 13) {
  const size = R * 2 + 8, c = mkCanvas(size, size), x = c.getContext('2d');
  x.fillStyle = `rgb(${rgb})`;
  const cx = size / 2, cy = size / 2, diag = size * 1.45;
  for (let gy = -diag / 2; gy < diag / 2; gy += step) {
    for (let gx = -diag / 2; gx < diag / 2; gx += step) {
      const u = cx + (gx + gy) * 0.7071, v = cy + (gx - gy) * 0.7071;
      const dx = (u - cx) / R, dy = (v - cy) / R;
      const r = Math.hypot(dx, dy);
      if (r > 1) continue;
      const m = fn(dx, dy, r);
      if (m <= 0.02) continue;
      x.beginPath(); x.arc(u, v, Math.min(step * 0.66, Math.sqrt(m) * step * 0.6), 0, Math.PI * 2); x.fill();
    }
  }
  return c;
}

export function initPoster() {
  SKY_B = makeSkyDots('63,92,255');
  SKY_S = makeSkyDots('169,190,255');
  DD_PAPER = makeDiscDots(352, '242,237,225', (dx, dy) => clamp(0.02 + dx * 0.5 + dy * 0.78, 0, 0.78));
  DD_INK = makeDiscDots(352, '10,12,18', (dx, dy) => clamp(-0.02 - dx * 0.5 - dy * 0.78, 0, 0.72) + clamp(0.25 * (dx * 0.8 + dy * 0.4), 0, 0.35));
  const rnd = mulberry32(11);
  for (let j = 0; j < 30; j++) {
    const k = j / 29;
    const y = HZ + 10 + Math.pow(k, 1.55) * 248;
    const cnt = 1 + Math.floor(rnd() * 2.2);
    for (let c = 0; c < cnt; c++) {
      SEA.push({
        y: y + (rnd() - 0.5) * 7, x: rnd() * W, len: 90 + rnd() * 420 * (0.35 + k),
        lw: 2 + k * 3 + rnd() * 1.6, a: 0.12 + rnd() * 0.30, ph: rnd() * 6.28,
        blue: rnd() < 0.84, sp: 0.45 + rnd() * 0.9,
      });
    }
  }
  for (let k = 0; k < 15; k++) REFL.push({ ph: rnd() * 6.28, sp: 0.6 + rnd() * 0.9 });
}

// 旋转的矩形印章（套印风格）
function stamp(ctx, cx, cy, rot, scale, pal, variant) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  const w = 452, h = 172, col = pal.ember;
  ctx.strokeStyle = col;
  ctx.lineWidth = 6;
  rr(ctx, -w / 2, -h / 2, w, h, 6); ctx.stroke();
  ctx.lineWidth = 2;
  rr(ctx, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 4); ctx.stroke();
  ctx.fillStyle = col;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(20, 700);
  tracked(ctx, variant === 'bad' ? 'PRINT ERROR · 05 / 06' : 'PRINT PROOF · 01 / 06', 0, -40, 2.6, 'center');
  ctx.beginPath(); ctx.moveTo(-w / 2 + 24, -25); ctx.lineTo(w / 2 - 24, -25); ctx.stroke();
  ctx.font = F.disp(variant === 'bad' ? 44 : 62, 800);
  ctx.fillText(variant === 'bad' ? 'MISREGISTERED' : 'APPROVED', 0, 38);
  ctx.font = F.cjk(30, 700);
  ctx.fillText(variant === 'bad' ? '套 印 偏 移' : '准 予 执 行', 0, 76);
  // 印泥磨损：随机掉墨的小块
  for (let i = 0; i < 26; i++) {
    const px = (hash1(i * 3.7 + (variant === 'bad' ? 9 : 1)) - 0.5) * w;
    const py = (hash1(i * 7.9 + 2) - 0.5) * h;
    const s = 2 + hash1(i * 1.3) * 7;
    ctx.fillStyle = pal.paper;
    ctx.globalAlpha = 0.75;
    ctx.fillRect(px, py, s, s * (0.5 + hash1(i * 5.1)));
  }
  ctx.restore();
}

function extraLogos(ctx, t, pal) {
  // 右侧竖排重复小字
  const ink = pal.ink, blue = pal.blue;
  ctx.save();
  ctx.translate(W - 48, 1004);
  ctx.rotate(-Math.PI / 2);
  ctx.font = F.mono(17, 700);
  ctx.fillStyle = hexA(ink, 0.5);
  tracked(ctx, 'EXECUTION, EXECUTION, EXECUTION, EXECUTION, EXECUTION, EXECUTION', 0, 0, 3.2, 'left');
  ctx.restore();
}

// pal: PAL_POS | PAL_NEG；o: { typed(0..1), slam1T, slam2T, stampT, stampVariant, pulse, showType:true }
export function drawPoster(ctx, t, pal, o = {}) {
  const paper = pal.paper, ink = pal.ink, blue = pal.blue, ember = pal.ember;
  const showType = o.showType !== false;
  const p = o.pulse || 0;

  // 1. 底
  if (pal.name === 'pos') fillPaper(ctx);
  else { ctx.fillStyle = paper; ctx.fillRect(0, 0, W, H); }

  // 2. 天空网点
  if (pal.sky === 'blue') ctx.drawImage(SKY_B, 0, HZ - 300);
  else ctx.drawImage(SKY_S, 0, HZ - 300);

  // 3. 蓝色大日 + 印刷网点
  const R = 352 * (1 + 0.012 * p + 0.004 * Math.sin(t * 1.4));
  ctx.fillStyle = blue;
  ctx.beginPath(); ctx.arc(960, 762, R, 0, Math.PI * 2); ctx.fill();
  const dd = pal.discDots === 'paperDots' ? DD_PAPER : DD_INK;
  const dsz = dd.width * (R / 352);
  ctx.drawImage(dd, 960 - dsz / 2, 762 - dsz / 2, dsz, dsz);

  // 4. 海面盖住日轮下半
  if (pal.name === 'pos') fillPaper(ctx, 0, HZ, W, H - HZ);
  else { ctx.fillStyle = paper; ctx.fillRect(0, HZ, W, H - HZ); }

  // 5. 海平线
  ctx.fillStyle = blue;
  ctx.fillRect(0, HZ - 2, W, 5);

  // 6. 海面波纹
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < SEA.length; i++) {
    const s = SEA[i];
    const tw = 0.72 + 0.28 * Math.sin(t * 1.25 * s.sp + s.ph);
    ctx.globalAlpha = s.a * tw;
    ctx.strokeStyle = s.blue ? blue : ink;
    ctx.lineWidth = s.lw;
    const x0 = s.x + Math.sin(t * 0.5 * s.sp + s.ph) * 20 - s.len / 2;
    ctx.beginPath(); ctx.moveTo(x0, s.y); ctx.lineTo(x0 + s.len, s.y); ctx.stroke();
  }
  ctx.restore();

  // 7. 日轮倒影（一叠横条）
  ctx.save();
  ctx.fillStyle = blue;
  for (let k = 0; k < REFL.length; k++) {
    const r = REFL[k];
    const y = HZ + 16 + k * 15.5;
    const w = (300 - k * 12.5) * (1 + 0.16 * Math.sin(t * 1.8 * r.sp + r.ph)) + 18;
    ctx.globalAlpha = 0.62 * (1 - k / 17.5);
    rr(ctx, 960 - w / 2, y, w, 7.5, 3.7); ctx.fill();
  }
  ctx.restore();

  // 8. 大肥鱼
  const whaleInk = pal.name === 'pos' ? 'print' : 'print';
  const spout = 0.36 + 0.85 * pulse(t, T.r1, 0.34) + 0.55 * pulse(t, T.r1 + 0.88, 0.3);
  const blink = (() => {
    const d = t - (T.r1 + 0.66);
    if (d < 0 || d > 0.16) return 0;
    return Math.sin((d / 0.16) * Math.PI);
  })();
  const squash = 1 + 0.035 * pulse(t, T.r1, 0.16) + 0.03 * pulse(t, T.r1 + 0.88, 0.16);
  drawWhale(ctx, 960, HZ - 60, 0.95, t, {
    mode: whaleInk, spout, blink, mouth: 0.0, sqy: 1 / Math.sqrt(squash), sqx: squatSqrt(squash),
    rot: Math.sin(t * 0.9) * 0.006,
  });

  // 9. 前景水线（把鲸鱼下半身“切”进水里）
  const cut = (y, w, a = 1) => {
    ctx.save();
    ctx.fillStyle = paper;
    rr(ctx, 960 - w / 2, y, w, 10, 5); ctx.fill();
    ctx.strokeStyle = hexA(blue, 0.85 * a);
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(960 - w / 2 + 8, y + 11); ctx.lineTo(960 + w / 2 - 8, y + 11); ctx.stroke();
    ctx.restore();
  };
  const wob = Math.sin(t * 1.5) * 8;
  cut(HZ + 36, 690 + wob);
  cut(HZ + 55, 592 - wob);
  cut(HZ + 74, 468 + wob * 0.6);
  // 涟漪
  ctx.save();
  ctx.strokeStyle = hexA(blue, 0.42); ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.ellipse(960, HZ + 40, 420 + Math.sin(t * 1.5) * 10, 44, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = hexA(blue, 0.2);
  ctx.beginPath(); ctx.ellipse(960, HZ + 44, 492 + Math.sin(t * 1.5 + 1) * 12, 56, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  if (!showType) return;

  // 10. 命令行（打字机）
  const cmd = '> world.execute(me);';
  const tp = o.typed ?? 1;
  const shown = cmd.slice(0, Math.floor(clamp(tp, 0, 1) * cmd.length + 0.001));
  ctx.save();
  ctx.font = F.mono(34, 700);
  ctx.fillStyle = blue; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(shown, 118, 116);
  const cw = ctx.measureText(shown).width;
  if (Math.floor(t * 3) % 2 === 0 || tp < 1) {
    ctx.fillStyle = blue;
    ctx.fillRect(118 + cw + 6, 86, 17, 34);
  }
  ctx.restore();

  // 11. 两行巨字：EXECUTION, / EXECUTION
  drawBigLines(ctx, t, pal, o);
  if (o.logos !== false) extraLogos(ctx, t, pal);
  if (false) {
    ctx.save();
    ctx.font = F.cjk(26, 500); ctx.fillStyle = hexA(pal.ink, 0.84); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(o.captionText || '第一次执行：她坐在世界的正中央', W - 104, H - 70);
    ctx.restore();
  }
}

// R5 的「套印偏移」印章
export function stampBad(ctx, t, pal) {
  const sd = t - (T.r5 + 0.02);
  if (sd < 0) return;
  const k = ease.outBack(clamp(sd / 0.16, 0, 1), 2.2);
  const bump = 1 + 0.035 * pulse(t, T.r5 + 0.43, 0.14) + 0.03 * pulse(t, T.r5 + 1.5, 0.14);
  ctx.save();
  ctx.translate(1648, 178);
  ctx.rotate(-0.085 + 0.012 * Math.sin(t * 9));
  stamp(ctx, 0, 0, 0, lerp(1.6, 1, k) * bump, pal, 'bad');
  ctx.restore();
}

function squatSqrt(v) { return Math.sqrt(v); }

export function drawBigLines(ctx, t, pal, o = {}) {
  const ink = pal.ink, blue = pal.blue;
  const s1 = o.slam1T ?? T.r1, s2 = o.slam2T ?? (T.r1 + 0.88);
  const line = (text, x, base, size, fill, strokeCol, t0, rot0, from, o2 = {}) => {
    const d = t - t0;
    if (d < -0.001) return;
    const k = ease.outExpo(clamp(d / 0.24, 0, 1));
    const sc = lerp(from, 1, k);
    const sh = (o.shadow ?? 7);
    ctx.save();
    ctx.translate(x, base);
    ctx.rotate(lerp(rot0, 0, k));
    ctx.scale(sc, sc);
    ctx.font = F.disp(size, 800);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // 蓝色错版投影（印刷错位感）
    ctx.fillStyle = blue;
    ctx.fillText(text, sh, sh * 0.8);
    if (strokeCol) {
      ctx.fillStyle = fill;
      ctx.fillText(text, 0, 0);
      ctx.lineWidth = 5; ctx.strokeStyle = ink; ctx.lineJoin = 'round';
      ctx.strokeText(text, 0, 0);
    } else {
      ctx.fillStyle = fill;
      ctx.fillText(text, 0, 0);
    }
    // 套印抖动：每帧极轻微偏移
    ctx.restore();
  };
  line('EXECUTION,', 112, 318, 184, ink, false, s1, -0.03, 1.15);
  line('EXECUTION', 112, 498, 184, blue, true, s2, 0.022, 1.15, { shadow: 8 });

}

// 单帧：RUN 01
export function drawR1(ctx, t) {
  const u = t - T.r1;
  const z = 1 + 0.024 * ease.outCubic(clamp((t - T.clipStart) / 1.66, 0, 1));
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  drawPoster(ctx, t, PAL_POS, {
    typed: clamp((t - T.clipStart) / 0.42, 0, 1),
    slam1T: T.r1, slam2T: T.r1 + 0.88,
    pulse: pulse(t, T.r1, 0.2),
  });
  // 印章
  const sd = t - T.r1;
  if (sd >= 0) {
    const k = ease.outBack(clamp(sd / 0.16, 0, 1), 2.2);
    ctx.save();
    ctx.translate(1648, 178);
    ctx.rotate(-0.115);
    const sc = lerp(1.65, 1, k) * (1 + 0.02 * pulse(t, T.r1 + 0.88, 0.15));
    stamp(ctx, 0, 0, 0, sc, PAL_POS, 'ok');
    ctx.restore();
  }
  ctx.restore();
}
