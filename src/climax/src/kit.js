// 画面共用零件：铺图、环、射线、粒子、纸屑、裁切标记、HUD
import { W, H, COL, clamp, lerp, hash1, hexA } from './lib.js';
import { F, tracked, trackedW } from './lib.js';

// 以 cover 方式铺图；返回缩放系数。
// fx,fy 为画面焦点（0..1），让它落在屏幕中心 + (ox,oy)；zoom=1 时刚好铺满。
export function cover(ctx, img, o = {}) {
  const iw = img.width || img.videoWidth || 2048, ih = img.height || img.videoHeight || 1152;
  const zoom = o.zoom ?? 1, fx = o.fx ?? 0.5, fy = o.fy ?? 0.5;
  const s = Math.max(W / iw, H / ih) * zoom;
  ctx.save();
  ctx.translate(W / 2 + (o.ox || 0), H / 2 + (o.oy || 0));
  if (o.rot) ctx.rotate(o.rot);
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.comp) ctx.globalCompositeOperation = o.comp;
  ctx.drawImage(img, -fx * iw * s, -fy * ih * s, iw * s, ih * s);
  ctx.restore();
  return s;
}

export function fill(ctx, color, a = 1) {
  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function ring(ctx, cx, cy, r, lw, color, alpha = 1, a0 = 0, a1 = Math.PI * 2, comp) {
  if (alpha <= 0 || r <= 0) return;
  ctx.save();
  if (comp) ctx.globalCompositeOperation = comp;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.arc(cx, cy, r, a0, a1);
  ctx.stroke();
  ctx.restore();
}

export function disc(ctx, cx, cy, r, color, alpha = 1, comp) {
  if (alpha <= 0 || r <= 0) return;
  ctx.save();
  if (comp) ctx.globalCompositeOperation = comp;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// 从一点向外发散的楔形光芒
export function sunRays(ctx, cx, cy, n, r0, r1, rot, color, alpha, widthFrac = 0.42, comp) {
  if (alpha <= 0) return;
  ctx.save();
  if (comp) ctx.globalCompositeOperation = comp;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  const step = Math.PI * 2 / n;
  for (let i = 0; i < n; i++) {
    const a = rot + i * step;
    const w0 = step * widthFrac * 0.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a - w0) * r0, cy + Math.sin(a - w0) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a + w0) * r0, cy + Math.sin(a + w0) * r0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// 汇聚速度线（向心的短线）
export function speedStreaks(ctx, cx, cy, t, n, rIn, rOut, color, alpha, seed = 1, lw = 3, speed = 0.9) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = hash1(i * 3.17 + seed) * Math.PI * 2;
    const ph = (hash1(i * 7.31 + seed * 2) + t * speed * (0.6 + hash1(i * 1.7) * 0.8)) % 1;
    const r0 = rIn + (rOut - rIn) * ph;
    const len = 30 + 140 * ph * hash1(i * 5.3);
    ctx.globalAlpha = alpha * Math.sin(Math.PI * ph);
    ctx.lineWidth = lw * (0.4 + ph);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len));
    ctx.stroke();
  }
  ctx.restore();
}

// 漂浮的光点（循环上升，带闪烁、拖尾）
export function motes(ctx, t, o = {}) {
  const n = o.n ?? 36, seed = o.seed ?? 1;
  const x0 = o.x0 ?? 0, x1 = o.x1 ?? W, y0 = o.y0 ?? 0, y1 = o.y1 ?? H;
  const color = o.color || COL.sky;
  const comp = o.comp || 'lighter';
  ctx.save();
  ctx.globalCompositeOperation = comp;
  for (let i = 0; i < n; i++) {
    const sp = 0.02 + hash1(i * 2.3 + seed) * 0.05;
    const ph = (hash1(i * 5.9 + seed) + t * sp * (o.speed ?? 1)) % 1;
    const px = lerp(x0, x1, hash1(i * 3.3 + seed * 3)) + Math.sin(t * (0.5 + hash1(i)) + i) * (o.wobble ?? 26);
    const py = lerp(y1, y0, ph);
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.1 + hash1(i * 1.9) * 1.6) + i * 2.1));
    const r = (o.size ?? 3.2) * (0.4 + hash1(i * 9.1) * 1.2);
    const a = (o.alpha ?? 0.55) * tw * Math.sin(Math.PI * ph);
    const g = ctx.createRadialGradient(px, py, 0, px, py, r * 4.5);
    g.addColorStop(0, hexA(color, clamp(a, 0, 1)));
    g.addColorStop(0.4, hexA(color, clamp(a * 0.35, 0, 1)));
    g.addColorStop(1, hexA(color, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(px, py, r * 4.5, 0, Math.PI * 2); ctx.fill();
    // 拖尾
    if (o.trail) {
      ctx.strokeStyle = hexA(color, clamp(a * 0.5, 0, 1));
      ctx.lineWidth = r * 0.5;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + o.trail * (0.5 + hash1(i * 4.1))); ctx.stroke();
    }
  }
  ctx.restore();
}

// 爆炸纸屑 / 碎块：从炸点向外抛，带旋转、空气阻力、重力
export function debris(ctx, t, t0, o = {}) {
  const d = t - t0;
  if (d < 0) return;
  const n = o.n ?? 26, cx = o.cx ?? W / 2, cy = o.cy ?? H / 2;
  const seed = o.seed ?? 1;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const a = (o.a0 ?? 0) + hash1(i * 3.1 + seed) * (o.spread ?? Math.PI * 2);
    const v = (o.v0 ?? 500) * (0.35 + hash1(i * 5.7 + seed) * 1.15);
    const k = 2.6, drag = (1 - Math.exp(-k * d)) / k;
    const x = cx + Math.cos(a) * v * drag + Math.sin(d * 3 + i) * 10;
    const y = cy + Math.sin(a) * v * drag + (o.g ?? 160) * d * d * 0.5 + Math.cos(d * 2.4 + i * 2) * 8;
    const rot = hash1(i * 7.7 + seed) * 6.28 + d * (hash1(i * 2.9 + seed) - 0.5) * 9;
    const w = (o.w ?? 26) * (0.5 + hash1(i * 1.3 + seed) * 1.2);
    const h = w * (o.aspect ?? 0.72) * (0.6 + hash1(i * 4.7) * 0.8);
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot);
    ctx.globalAlpha = clamp(1 - d * (o.fade ?? 0.55), 0, 1) * (o.alpha ?? 1);
    ctx.fillStyle = (o.colors || [COL.paper, COL.blue, COL.ember, COL.ink])[i % (o.colors || [0, 1, 2, 3]).length];
    ctx.fillRect(-w / 2, -h / 2, w, h);
    if (o.dots !== false && i % 3 === 0) {
      ctx.fillStyle = 'rgba(10,12,18,.35)';
      ctx.beginPath(); ctx.arc(0, 0, w * 0.16, 0, 6.28); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

// 四角裁切标记
export function cropMarks(ctx, color = COL.ink, alpha = 0.55, inset = 46, len = 30, lw = 2.5) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  const L = inset, R = W - inset, T = inset, B = H - inset;
  const seg = (x, y, dx, dy) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y); ctx.moveTo(x, y); ctx.lineTo(x, y + dy); ctx.stroke(); };
  seg(L, T, len, len); seg(R, T, -len, len); seg(L, B, len, -len); seg(R, B, -len, -len);
  ctx.restore();
}

// 套准十字（印刷用）
export function registerMark(ctx, x, y, r, color = COL.ink, alpha = 0.6, lw = 2) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - r * 1.8, y); ctx.lineTo(x + r * 1.8, y);
  ctx.moveTo(x, y - r * 1.8); ctx.lineTo(x, y + r * 1.8);
  ctx.stroke();
  ctx.restore();
}

// 全屏闪白
export function flash(ctx, a, rgb = '255,255,255') {
  if (a <= 0.002) return;
  ctx.save();
  ctx.globalAlpha = clamp(a, 0, 1);
  ctx.fillStyle = `rgb(${rgb})`;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// 细扫描线（只在暗场用低透明度）
let _scanPat = null;
export function scanlines(ctx, alpha = 0.12, light = 'rgba(0,0,0,1)') {
  if (!_scanPat) {
    const c = document.createElement('canvas'); c.width = 4; c.height = 4;
    const x = c.getContext('2d'); x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(0, 0, 4, 1);
    _scanPat = c;
  }
  const p = ctx.createPattern(_scanPat, 'repeat');
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = p; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// 取景框 HUD（四角细线 + 角标），用于胶片感
export function viewfinder(ctx, color = COL.paper, alpha = 0.5, inset = 92) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color; ctx.lineWidth = 1.6;
  const L = inset, R = W - inset, T = inset, B = H - inset, l = 16;
  const seg = (x, y, dx, dy) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y); ctx.moveTo(x, y); ctx.lineTo(x, y + dy); ctx.stroke(); };
  seg(L, T, l, l); seg(R, T, -l, l); seg(L, B, l, -l); seg(R, B, -l, -l);
  ctx.restore();
}

// 大标题：支持错版叠色(shadows)、描边、字距、对齐、整体缩放旋转
export function headline(ctx, text, x, base, size, o = {}) {
  const font = o.font || F.disp(size, o.weight ?? 800);
  const align = o.align || 'left';
  const trackSp = o.track ?? 0;
  const A = o.alpha ?? 1;
  ctx.save();
  ctx.translate(x, base);
  if (o.rot) ctx.rotate(o.rot);
  if (o.scale && o.scale !== 1) ctx.scale(o.scale, o.scale);
  ctx.font = font;
  ctx.textBaseline = 'alphabetic';
  const put = (color, dx, dy, a, strokeW) => {
    ctx.save();
    ctx.globalAlpha = A * a;
    ctx.lineJoin = 'round';
    let cx = 0;
    if (trackSp) {
      const w = trackedW(ctx, text, trackSp);
      cx = align === 'center' ? -w / 2 : align === 'right' ? -w : 0;
    }
    if (strokeW) { ctx.strokeStyle = color; ctx.lineWidth = strokeW; } else ctx.fillStyle = color;
    if (trackSp) {
      for (const ch of text) {
        const cw = ctx.measureText(ch).width;
        if (strokeW) ctx.strokeText(ch, cx + dx, dy); else ctx.fillText(ch, cx + dx, dy);
        cx += cw + trackSp;
      }
    } else {
      ctx.textAlign = align;
      if (strokeW) ctx.strokeText(text, dx, dy); else ctx.fillText(text, dx, dy);
    }
    ctx.restore();
  };
  for (const s of (o.shadows || [])) put(s.color, s.dx || 0, s.dy || 0, s.a ?? 1);
  if (o.fill) put(o.fill, 0, 0, 1);
  if (o.stroke) put(o.strokeColor || o.fill || '#fff', 0, 0, 1, o.stroke);
  ctx.restore();
}

// 打字机：返回已显示宽度；光标可选
export function typeLine(ctx, text, x, y, t, t0, cps, o = {}) {
  const n = clamp(Math.floor((t - t0) * cps), 0, text.length);
  const shown = text.slice(0, n);
  ctx.save();
  ctx.font = o.font || F.mono(28, 700);
  ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = o.color || COL.paper;
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  ctx.fillText(shown, x, y);
  const w = ctx.measureText(shown).width;
  if (o.cursor && (n < text.length || Math.floor(t * 2.4) % 2 === 0) && t >= t0) {
    const cw = ctx.measureText('M').width * 0.62;
    const cx = (o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x) + w + 4;
    ctx.fillStyle = o.cursorColor || o.color || COL.paper;
    ctx.fillRect(cx, y - (o.cursorH || 26), cw, o.cursorH || 30);
  }
  ctx.restore();
  return w;
}
