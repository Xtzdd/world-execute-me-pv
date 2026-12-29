// 大肥鱼（DeepSeek 蓝鲸）· climax 适配层（12-26）
// 全片统一角色：直接复用 film/render/src/whale2.js（按 W-01A 重画的 v3 新鲸），
// 这里只把 climax 旧调用里的 mode 参数翻译过去：
//   mode 'print' | 'blue' → 标准彩绘新鲸（蓝图那一镜的冷色调由 r3 场景自己负责）；'sil' → 单色剪影。
import { drawWhale as _draw, whaleSilhouette as _sil } from '../../film/render/src/whale2.js';

export function whaleSilhouette(ctx, x, y, s, rot, color) { _sil(ctx, x, y, s, rot, color); }

export function drawWhale(ctx, x, y, s, t, o = {}) {
  const opt = { ...o };
  if (opt.mode === 'sil') { _sil(ctx, x, y, s, opt.rot || 0, opt.color || '#0A0C12'); return; }
  delete opt.mode;
  // 旧版专有参数：辅鳍摆动（改为并入 finRot）
  if (opt.finKick) { opt.finRot = (opt.finRot ?? 0.02) + opt.finKick; delete opt.finKick; }
  delete opt.lw;
  _draw(ctx, x, y, s, t, opt);
}
