# v6 准备 · 代码蓝鲸全量统一（12-26 15:40，仅静帧，未合成视频）

> **归档说明**：文中 `render/src/whale2.js` 现为 `src/film/render/src/whale2.js`，`climax/src/whale.js` 现为 `src/climax/src/whale.js`，小鲸设定图在 `assets/images/whale/`。

> 背景：v5 成片里仍有不少「代码产生」的蓝鲸不是 W-01A 新角色——最明显的是高潮段（climax）整套旧鲸（平涂、单眼带背鳍、旧尾巴），
> 以及联系印样/S05/S31 里的旧点阵鲸、玻璃球鲸、茄子旁小鲸。
> 本轮把所有代码绘制的鲸统一到 `film/render/src/whale2.js`（v3，W-01A 版），并渲染静帧供审阅；**不跑整片渲染**，等全部缺陷清单到齐后再一次压制。
> 未改动任何 AI 素材（IM-xx / V-xx 视频与图片，含 climax r2 夜海、r4 热成像的素材帧）与任何时间点。

## 1. 统一后的唯一来源
`pv/film/render/src/whale2.js`
- `drawWhale(ctx, x, y, s, t, { blink, mouth, spout, tailRot, finRot, rot, sqx, sqy, inv, brow, wink, bob })`
- `whaleSilhouette(ctx, x, y, s, rot, color)`
- 新增包围盒居中常量 `XOFF=47, YOFF=4`：整只鲸（含尾）的几何中心对到 `x`，所有按旧鲸居中的构图在新的鲸下仍然居中（S15/S16/S27/S44 等位置无需改）。
- 形态：3/4 朝右汤圆体、五段蓝渐变、双眼大高光+白月牙眼白、细眉、腮红、4 道奶白肚皮褶、大胸鳍+远侧小胸鳍、上扬月牙双叶尾鳍（并集描边）、细深蓝轮廓。
- 变体：`inv`（奶白反白，RUN 蓝页）、`blink≥0.7`（闭眼弧）、`wink:1/2`（单眼眨）、`mouth≥0.3`（张嘴唱）、`spout`（喷水）、`mode:'sil'` / `whaleSilhouette`（单色剪影）。

## 2. 本轮改动的文件
| 文件 | 改动 |
|---|---|
| `film/render/src/whale2.js` | 增加 `XOFF/YOFF` 居中平移（`drawWhale` 与 `whaleSilhouette` 内部 `ctx.translate(XOFF, YOFF)`），其余绘制未变 |
| `climax/src/whale.js` | **整文件重写为适配层**：从 `../../film/render/src/whale2.js` 复用新鲸；旧 `mode:'print'/'blue'` → 标准新鲸，`mode:'sil'` → 新剪影；忽略旧 `lw/finKick` |
| `climax/src/shots_a.js`（r3 蓝图） | `s: 1.04 → 1.0`；外接框 `bw` 由旧鲸 `[-330,-176,320,160]*s` 改为新鲸 `[-292.3,-182,292.3,182]*s`；尺寸线/H 标注随之贴合 |
| `climax/src/shots_b.js`（coda） | 剪影 `0.30 → 0.33`；橙色小圆点 `960+104 → 960+108` |
| `film/render/src/motives.js` | `dotWhale` 重写为「新鲸剪影采样点阵」（`whaleSilhouette` → 离屏取点，step 10，带哈希抖动）；k=0 的墨点/橙点移到新鲸脸侧；k=5 玻璃球内的旧椭圆鲸 → 新剪影鲸+墨点眼；k=6 茄子旁小鲸 → 新剪影鲸+墨点眼 |
| `film/render/whale_forms.html` | 新增：角色一致性总览板（12 格） |
| `film/render/whale_test.html` | 新增：单角色测试页（大图/蓝底反白/眨眼/唱歌/张嘴/剪影） |
| `film/render/whale_forms.html` 等生成物 | `out/v6_whale_forms.jpg` |

未改：climax `poster.js`（仍调 `drawWhale`，经适配层自动变新鲸）、`shots_b.js` 其他舞台、film 各镜 `drawWhale/whaleSilhouette/whaleDots` 调用（本就指向 whale2）、所有时间点与音频。

## 3. 现在覆盖到的「代码蓝鲸」清单
- 完整彩绘（`drawWhale`）：S01 文档小鲸/第 4 句大鲸、S11 眨眼、S15 大鲸、S16 模拟窗、S27 隔离、S28 擦除、S33 余波、S40 心形里、S44 FIN、climax r1 印张海报、climax r5 套印偏移、climax r3 蓝图。
- 反白（`inv`）：S01 RUN 蓝页。
- 单色剪影（`whaleSilhouette`）：S06 点阵、S08 正弦滑行、S09/S10 小标、S11 眩晕、S12 时间轴、S16 窗口墙、S24 追影、S40 环绕小鲸、climax coda。
- 点阵：S06 大点阵鲸、S04 联系印样 A 格、S05 大点阵印张、S31 闪回页（motives 轮换）。
- 其他小形态：S04/S05/S31 玻璃球里的鲸、茄子旁的小鲸、神鲸光环里的鲸（k=8，原即剪影）、S40 徽章式小鲸。

## 4. 静帧产物（未合成任何视频）
- `out/v6_whale_forms.jpg` — **角色一致性总览**：一只鲸，十二种活法（标准 3/4 / 闭眼睡 / 张嘴唱 / 单眼眨 / 反白 / 单色剪影 / 点阵 / 蓝图 / 印张海报 / 玻璃球 / 心形里 / 徽章）。
- `out/v6_film_whales_1.jpg` — 片中抽帧（成片时间）：5.60 S01 文档小鲸；8.30 S01 文档满墨；12.90 S01 RUN 反白；26.40 S04 联系印样；28.50 S05 点阵印张；31.10 S06 点阵鲸；38.60 S08 正弦滑行；48.40 S11 眨眼缝；49.60 S11 眩晕剪影。
- `out/v6_film_whales_2.jpg` — 52.30 S12 时间轴；68.60 S15 大鲸；71.20 S16 模拟窗；116.00 S27 隔离睡着；119.60 S28 擦除中；144.70 S31 闪回蓝页；163.60 S33 余波；186.40 S40 心形线；208.50 S44 FIN。
- `out/v6_climax_whales.jpg` — 高潮段 2×2：148.60 r1 印张海报；152.40 r3 蓝图工程图；155.80 r5 套印偏移；163.15 coda 余韵剪影。
- `out/v6_stills/` — 以上 22 张的 1920×1080 全尺寸单帧（命名 `F01…F19_镜号_内容_时间.jpg`、`C1…C4_…`）。

## 5. 待办
- 等用户看完静帧并给出其余缺陷清单 → 一起改完 → 一次性重渲 **v6**（母版 + 分享版 + 分镜总览）。
- 已知可再优化（待确认）：S44 FIN 鲸与标题的居中（XOFF 后已居中）；S31 闪回页点阵/玻璃球在小尺寸下的观感；climax r2/r4 仍用 AI 素材鲸（非代码）。
