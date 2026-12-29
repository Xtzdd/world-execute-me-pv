// 原曲能量包络（30fps）→ 任意时刻插值
import { RMS, ONSET } from '../../audio_env.js';
import { clamp } from './lib.js';

export function aud(t) {
  const f = clamp(t * 30, 0, RMS.length - 1.001);
  const i = Math.floor(f), k = f - i;
  const rms = RMS[i] * (1 - k) + RMS[i + 1] * k;
  const onset = ONSET[i] * (1 - k) + ONSET[i + 1] * k;
  return { rms, onset };
}

// 最近邻采样（避免包络被拉平）
export function rmsAt(t) {
  const i = clamp(Math.round(t * 30), 0, RMS.length - 1);
  return RMS[i] || 0;
}
export function onsetAt(t) {
  const i = clamp(Math.round(t * 30), 0, ONSET.length - 1);
  return ONSET[i] || 0;
}
