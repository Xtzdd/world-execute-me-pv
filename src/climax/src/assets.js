// 素材加载：5 张 AI 原画 + 4 段 AI 视频的 24fps 帧序列（按需加载/释放）+ 热成像映射
import { W, H, clamp, mulberry32 } from './lib.js';
import { mkCanvas } from './textures.js';
import { T } from './data.js';

const BASE = new URL('../../../assets/', import.meta.url);   // 仓库根 assets/
const STILL_FILES = {
  nuke: 'images/climax/plate_nuke.jpg',
  whale: 'images/climax/plate_whale_moon.jpg',
  wave: 'images/climax/plate_light_wave.jpg',
  eye: 'images/climax/plate_eye.jpg',
  ink: 'images/climax/plate_ink.jpg',
};
export const IMG = {};
export const SEQ = {
  whale: { dir: 'whale_moon', n: 193, fps: 24, frames: null },
  wave: { dir: 'wave', n: 193, fps: 24, frames: null },
  eye: { dir: 'eye', n: 145, fps: 24, frames: null },
  nuke: { dir: 'nuke', n: 193, fps: 24, frames: null },
};

function loadImg(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('image failed: ' + url));
    im.src = url;
  });
}

export async function loadStills() {
  await Promise.all(Object.entries(STILL_FILES).map(async ([k, p]) => {
    IMG[k] = await loadImg(new URL(p, BASE).href);
  }));
}

export async function loadSeq(name) {
  const s = SEQ[name];
  if (s.frames && s.frames.length) return;
  const arr = new Array(s.n);
  let next = 0;
  const worker = async () => {
    while (next < s.n) {
      const k = next++;
      arr[k] = await loadImg(new URL(`seq/climax/${s.dir}/f_${String(k).padStart(4, '0')}.jpg`, BASE).href);
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  s.frames = arr;
}
export function unloadSeq(name) {
  const s = SEQ[name];
  s.frames = null;
}
export function seqFrame(name, srcT) {
  const s = SEQ[name];
  if (!s.frames) return null;
  const k = clamp(Math.floor(srcT * s.fps), 0, s.n - 1);
  return s.frames[k];
}
export function needSeqAt(t) {
  const need = [];
  if (t >= T.r2 - 0.2 && t < T.r3 + 0.12) need.push('whale');
  if (t >= T.r6 - 0.2 && t < T.count0 + 0.1) need.push('wave');
  if (t >= T.hold - 0.25 && t < T.blast + 0.1) need.push('eye');
  if (t >= T.blast - 0.25 && t < T.end + 0.2) need.push('nuke');
  return need;
}
// 渲染前按时间窗口预取/释放片段帧序列（占内存，一次只留当前用到的）
export async function prepare(t) {
  const need = needSeqAt(t);
  const pending = [];
  for (const k of need) if (!SEQ[k].frames) pending.push(loadSeq(k));
  if (pending.length) await Promise.all(pending);
  for (const k of Object.keys(SEQ)) if (!need.includes(k) && SEQ[k].frames) unloadSeq(k);
}

// ── 热成像：把鲸跃画面按亮度映射到黑→蓝→紫→红→橙→黄白 ──────────────
const THERM_STOPS = [
  [0.00, 4, 6, 18],
  [0.14, 12, 22, 92],
  [0.30, 58, 24, 142],
  [0.46, 168, 28, 86],
  [0.62, 255, 78, 34],
  [0.80, 255, 168, 66],
  [1.00, 255, 246, 214],
];
let _thermLUT = null;
function thermLUT() {
  if (_thermLUT) return _thermLUT;
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const v = i / 255;
    let a = THERM_STOPS[0], b = THERM_STOPS[THERM_STOPS.length - 1];
    for (let s = 0; s < THERM_STOPS.length - 1; s++) {
      if (v >= THERM_STOPS[s][0] && v <= THERM_STOPS[s + 1][0]) { a = THERM_STOPS[s]; b = THERM_STOPS[s + 1]; break; }
    }
    const k = clamp((v - a[0]) / Math.max(1e-6, b[0] - a[0]), 0, 1);
    lut[i * 3] = a[1] + (b[1] - a[1]) * k;
    lut[i * 3 + 1] = a[2] + (b[2] - a[2]) * k;
    lut[i * 3 + 2] = a[3] + (b[3] - a[3]) * k;
  }
  _thermLUT = lut;
  return lut;
}
export const THERM = { canvas: null };
export function buildThermal(srcImg, focus = { fx: 0.5, fy: 0.5, zoom: 1.0 }) {
  const c = mkCanvas(1920, 1080), x = c.getContext('2d');
  const iw = srcImg.width, ih = srcImg.height;
  const s = Math.max(1920 / iw, 1080 / ih) * focus.zoom;
  x.drawImage(srcImg, 960 - focus.fx * iw * s, 540 - focus.fy * ih * s, iw * s, ih * s);
  const id = x.getImageData(0, 0, 1920, 1080), d = id.data;
  const lut = thermLUT();
  for (let i = 0; i < d.length; i += 4) {
    // 感知亮度 + 轻微对比拉伸
    let L = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
    L = clamp((L - 0.03) * 1.22, 0, 1);
    L = Math.pow(L, 0.86);
    const v = (L * 255) | 0;
    d[i] = lut[v * 3]; d[i + 1] = lut[v * 3 + 1]; d[i + 2] = lut[v * 3 + 2];
  }
  x.putImageData(id, 0, 0);
  THERM.canvas = c;
  return c;
}
