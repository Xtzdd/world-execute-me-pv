// 所有时间点（绝对歌曲时间，秒）。来源：SRT/LRC 歌词时间 + 音频起音包络人工对齐。
export const T = {
  clipStart: 147.45,
  clipEnd: 162.70,          // 15.25s（v6.2：大爆炸多给 0.47s，到 162.70 整帧处切走）

  r1: 147.53,               // RUN 01 纸 (Execution, execution #1)
  r2: 148.91,               // RUN 02 夜海 (鲸跃)
  r3: 151.21,               // RUN 03 蓝图
  r4: 153.05,               // RUN 04 热成像
  r5: 154.89,               // RUN 05 撕裂
  r6: 156.74,               // RUN 06 洪流
  count0: 158.79,           // Ein, dos
  nums: [158.79, 159.24, 159.66, 160.08, 160.45, 160.87], // 1..6
  countEnd: 161.28,         // 切到瞳孔
  hold: 161.31,             // Execution（蓄压）
  blast: 161.92,            // 切到核爆
  hit: 162.26,              // 大重音
  coda: 162.96,             // 泛白到纸面 + 收束
  end: 162.70,

  // 每个 Execution 歌词的实际发声点（LRC）；镜头按 r1..r6 切，字幕等歌词出口再出
  lyric: { r1: 147.48, r2: 149.14, r2b: 149.62, r3: 151.19, r4: 152.94, r5: 154.84, r6: 156.69 },

  // 重音（用于抖动/闪白）：前三拍为歌词重复点，后两拍为计数与爆点
  accents: [147.53, 148.91, 151.21, 153.05, 154.89, 156.74, 158.79, 159.66, 160.45, 161.31, 161.92, 162.26],
};

export const RUNS = [
  { id: 1, t0: T.r1, t1: T.r2, label: 'PROOF' },
  { id: 2, t0: T.r2, t1: T.r3, label: 'NIGHT SEA' },
  { id: 3, t0: T.r3, t1: T.r4, label: 'BLUEPRINT' },
  { id: 4, t0: T.r4, t1: T.r5, label: 'THERMAL' },
  { id: 5, t0: T.r5, t1: T.r6, label: 'TEAR' },
  { id: 6, t0: T.r6, t1: T.count0, label: 'FLOOD' },
];

export function stageAt(t) {
  if (t < T.r2) return 'r1';
  if (t < T.r3) return 'r2';
  if (t < T.r4) return 'r3';
  if (t < T.r5) return 'r4';
  if (t < T.r6) return 'r5';
  if (t < T.count0) return 'r6';
  if (t < T.hold) return 'count';
  if (t < T.blast) return 'hold';
  if (t < T.coda) return 'blast';
  return 'coda';
}
