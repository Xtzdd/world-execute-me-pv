// 预生成纹理：纸底、颗粒、暗角、半调网点
import { W, H, COL, clamp, mulberry32, hash1 } from './lib.js';

export function mkCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

let _paper = null, _grain = null, _vig = null, _dotsDark = null, _dotsLight = null, _dotsBlue = null;

export function paperTile() {
  if (_paper) return _paper;
  const S = 512, c = mkCanvas(S, S), x = c.getContext('2d');
  x.fillStyle = COL.paper; x.fillRect(0, 0, S, S);
  const rnd = mulberry32(20261222);
  // 低频斑块（纸张不匀）· 九宫格平铺保证无缝
  for (let i = 0; i < 60; i++) {
    const px = rnd() * S, py = rnd() * S, r = 40 + rnd() * 80;
    const dark = rnd() < 0.55;
    const a0 = dark ? 0.035 : 0.05;
    for (let ox = -S; ox <= S; ox += S) for (let oy = -S; oy <= S; oy += S) {
      const cx = px + ox, cy = py + oy;
      if (cx + r < 0 || cx - r > S || cy + r < 0 || cy - r > S) continue;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, dark ? `rgba(126,108,80,${a0})` : `rgba(255,253,246,${a0 + 0.01})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  }
  // 细颗粒
  const id = x.getImageData(0, 0, S, S), d = id.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 22;
    d[i] = clamp(d[i] + n, 0, 255);
    d[i + 1] = clamp(d[i + 1] + n, 0, 255);
    d[i + 2] = clamp(d[i + 2] + n * 0.88, 0, 255);
  }
  x.putImageData(id, 0, 0);
  // 纤维
  for (let i = 0; i < 300; i++) {
    const px = rnd() * S, py = rnd() * S, len = 4 + rnd() * 16, a = rnd() * Math.PI;
    const dark = rnd() < 0.5;
    x.strokeStyle = dark ? `rgba(96,82,58,${0.03 + rnd() * 0.05})` : `rgba(255,252,244,${0.05 + rnd() * 0.07})`;
    x.lineWidth = 0.8;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * len, py + Math.sin(a) * len); x.stroke();
  }
  _paper = c;
  return c;
}

export function fillPaper(ctx, x = 0, y = 0, w = W, h = H) {
  const p = ctx.createPattern(paperTile(), 'repeat');
  ctx.save();
  ctx.fillStyle = p;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

export function grainTile() {
  if (_grain) return _grain;
  const S = 256, c = mkCanvas(S, S), x = c.getContext('2d');
  const id = x.createImageData(S, S), d = id.data, rnd = mulberry32(99);
  for (let i = 0; i < d.length; i += 4) {
    const v = rnd();
    if (v < 0.5) { d[i] = d[i + 1] = d[i + 2] = 0; d[i + 3] = rnd() * 26; }
    else { d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = rnd() * 22; }
  }
  x.putImageData(id, 0, 0);
  _grain = c;
  return c;
}

// 全屏颗粒（每帧按 seed 平移，避免“死纹理”）
export function drawGrain(ctx, seed = 0, alpha = 1) {
  const p = ctx.createPattern(grainTile(), 'repeat');
  const dx = Math.floor(hash1(seed * 3.1) * 256), dy = Math.floor(hash1(seed * 7.7 + 5) * 256);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(dx, dy);
  ctx.fillStyle = p;
  ctx.fillRect(-dx, -dy, W + 256, H + 256);
  ctx.restore();
}

export function vignette() {
  if (_vig) return _vig;
  const c = mkCanvas(W, H), x = c.getContext('2d');
  const g = x.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, H * 1.02);
  g.addColorStop(0, 'rgba(6,8,14,0)');
  g.addColorStop(0.62, 'rgba(6,8,14,0.16)');
  g.addColorStop(1, 'rgba(6,8,14,0.62)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  _vig = c;
  return c;
}

export function drawVignette(ctx, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(vignette(), 0, 0);
  ctx.restore();
}

// 半调网点 tile：给画面蒙一层印刷网点
function dotTile(color, a, step = 12, r = 2.4, gap = 26) {
  const c = mkCanvas(gap, gap), x = c.getContext('2d');
  x.fillStyle = color;
  x.globalAlpha = a;
  for (let yy = 0; yy < gap; yy += step) {
    for (let xx = 0; xx < gap; xx += step) {
      const ox = (Math.floor(yy / step) % 2) * step / 2;
      x.beginPath(); x.arc(xx + ox, yy, r, 0, Math.PI * 2); x.fill();
    }
  }
  return c;
}
export function dots(ctx, kind = 'dark', alpha = 1, seedDx = 0, seedDy = 0) {
  if (kind === 'dark' && !_dotsDark) _dotsDark = dotTile('#0A0C12', 0.55, 12, 2.4, 24);
  if (kind === 'light' && !_dotsLight) _dotsLight = dotTile('#F2EDE1', 0.6, 12, 2.4, 24);
  if (kind === 'blue' && !_dotsBlue) _dotsBlue = dotTile('#3F5CFF', 0.6, 12, 2.4, 24);
  const tile = kind === 'dark' ? _dotsDark : kind === 'light' ? _dotsLight : _dotsBlue;
  const p = ctx.createPattern(tile, 'repeat');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(seedDx, seedDy);
  ctx.fillStyle = p;
  ctx.fillRect(-seedDx, -seedDy, W + 24, H + 24);
  ctx.restore();
}

// 预生成一张「点阵渐变圆盘」：fn(rx, ry) 返回 0..1 的墨量（1=最密）
// color 为 RGB 字符串 'r,g,b'；用于大蓝日的印刷质感
export function halftoneDisc(size, color, fn, step = 13) {
  const c = mkCanvas(size, size), x = c.getContext('2d');
  const R = size / 2;
  x.fillStyle = `rgb(${color})`;
  const diag = size * 1.42;
  for (let gy = -diag / 2; gy < diag / 2; gy += step) {
    for (let gx = -diag / 2; gx < diag / 2; gx += step) {
      // 45° 旋转网点
      const u = (gx + gy) * 0.7071 + R, v = (gx - gy) * 0.7071 + R;
      const m = fn(u / size, v / size);
      if (m <= 0.01) continue;
      const r = Math.sqrt(m) * step * 0.62;
      x.beginPath(); x.arc(u, v, r, 0, Math.PI * 2); x.fill();
    }
  }
  return c;
}
