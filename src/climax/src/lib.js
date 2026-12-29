// climax 工程基础库：1920×1080、缓动、随机、颜色、字体、路径
export const W = 1920, H = 1080;

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const inv = (a, b, v) => clamp((v - a) / (b - a), 0, 1);
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export const ease = {
  outCubic: (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3),
  inCubic: (t) => Math.pow(clamp(t, 0, 1), 3),
  inOutCubic: (t) => {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  },
  outQuint: (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 5),
  outExpo: (t) => {
    t = clamp(t, 0, 1);
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  },
  inExpo: (t) => {
    t = clamp(t, 0, 1);
    return t <= 0 ? 0 : Math.pow(2, 10 * t - 10);
  },
  outBack: (t, s = 1.70158) => {
    t = clamp(t, 0, 1);
    return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
  },
  outQuad: (t) => 1 - (1 - clamp(t, 0, 1)) * (1 - clamp(t, 0, 1)),
  inQuad: (t) => Math.pow(clamp(t, 0, 1), 2),
};

export function hash1(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 起音后的脉冲衰减（t0 之前为 0）
export function pulse(t, t0, tau = 0.18) {
  const d = t - t0;
  return d < 0 ? 0 : Math.exp(-d / tau);
}
// 多拍脉冲叠加
export function pulses(t, list, tau = 0.18) {
  let m = 0;
  for (const t0 of list) { const d = t - t0; if (d >= 0) m = Math.max(m, Math.exp(-d / tau)); }
  return m;
}

export const COL = {
  paper: '#F2EDE1',       // 暖白纸
  paperDim: '#E3DCCB',
  ink: '#0A0C12',         // 近黑墨
  ink2: '#12172A',
  blue: '#3F5CFF',        // DeepSeek 蓝
  blueDeep: '#1B2C8F',
  blueNight: '#0E1A4A',
  sky: '#A9BEFF',
  ember: '#FF5A2E',       // 警示橙红
  hot: '#FFC08A',
  red: '#E8321E',
};

export function hexA(hex, a) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export function rr(ctx, x, y, w, h, r) {
  const q = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + q, y);
  ctx.arcTo(x + w, y, x + w, y + h, q);
  ctx.arcTo(x + w, y + h, x, y + h, q);
  ctx.arcTo(x, y + h, x, y, q);
  ctx.arcTo(x, y, x + w, y, q);
  ctx.closePath();
}

export const F = {
  disp: (px, w = 700) => `${w} ${px}px "Bahnschrift", "Arial Narrow", "Impact", sans-serif`,
  heavy: (px) => `400 ${px}px "Impact", "Bahnschrift", sans-serif`,
  mono: (px, w = 400) => `${w} ${px}px Consolas, "Cascadia Mono", "Courier New", monospace`,
  serif: (px, w = 400, it = true) => `${it ? 'italic ' : ''}${w} ${px}px Georgia, "Times New Roman", serif`,
  cjk: (px, w = 400) => `${w} ${px}px "Microsoft YaHei", "DengXian", sans-serif`,
};

// 字距可控的文字（逐字绘制），返回总宽；align: 'left'|'center'|'right'
export function tracked(ctx, text, x, y, spacing = 0, align = 'left') {
  const chars = [...text];
  const prevAlign = ctx.textAlign, prevBase = ctx.textBaseline;
  let total = 0;
  const ws = chars.map((ch) => { const w = ctx.measureText(ch).width; total += w + spacing; return w; });
  total -= spacing;
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const x0 = cx;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cx, y);
    cx += ws[i] + spacing;
  }
  ctx.textAlign = prevAlign; ctx.textBaseline = prevBase;
  return { width: total, x0 };
}

// 带字距的宽度测量
export function trackedW(ctx, text, spacing = 0) {
  const chars = [...text];
  let total = 0;
  for (const ch of chars) total += ctx.measureText(ch).width + spacing;
  return total - spacing;
}

// 画描边字（只描边）
export function strokeTracked(ctx, text, x, y, spacing, align = 'left', lw = 2) {
  ctx.save();
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';
  tracked(ctx, text, x, y, spacing, align);
  ctx.restore();
}
