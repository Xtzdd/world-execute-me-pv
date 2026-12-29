# 制作说明（PRODUCTION）

> 配合 [SCRIPT.md](SCRIPT.md)（分镜）与 [REVIEW_v6.md](REVIEW_v6.md)（修订记录）阅读。

## 1. 成片规格与时间轴

| 项 | 值 |
|---|---|
| 发布版 | `out/final/film_final_1080p60.mp4` · 1920×1080 · 60 fps · H.264 High L4.2（crf17 medium）· AAC 256k · **3:53.85** = 14,031 帧 |
| 片头警示 | 0.00–3.40s（204 帧）光敏性癫痫警告页，橙色进度条走满后淡出；页内静态稳帧，不闪 |
| 正片 | 3.40–215.35s（12,717 帧 = 211.95s）44 镜 v6.3；画面 HUD `T+` = 播放器时间 − 3.40s |
| 片尾声明 01 | 215.35–225.35s（600 帧）制作与生成声明：01 创作来源 / 02 AI 基座 / 03 制作方式 |
| 片尾声明 02 | 225.35–233.85s（510 帧）其他声明与致谢：04 内容与安全 / 05 版本·工具·传播 / 致谢带 |
| 音频 | 仓库版不含原曲：`build_final.sh` 输出静音 AAC 轨（时长不变）；本地放入 `song.mp3` 后为「3.40s 静音 + 原曲 211.93s + 尾静音」，与原片对齐 |
| 分享版 | crf23（约 200 MB）；4K 版由 `tools/upscale/upscale4k.sh` 另出（不随仓库分发） |

**节拍网格**：130.29 BPM，拍长 `T = 0.4605s`，首拍偏置 `p0 = 0.165s`。镜头切点、敲章、闪白、卡片翻面均对拍或对歌词重音；
关键于 `src/film/render/src/main.js` 的 `SHOTS` 表与 `FLASHES` 表，逐镜详情见 `SCRIPT.md`。

## 2. 渲染管线

```
data.mjs（分镜/素材/提示词单一数据源）
        │
main.js  SHOTS[44]  ──►  shots_code.js（纯 Canvas 2D 镜头）
        │               shots_media.js（图片/视频为主体的镜头）
        │               motives.js（点阵鲸/玻璃球鲸/茄子鲸等母题）· whale2.js（W-01A 鲸）
        ▼
render.mjs ─ 本地静态服务（仓库根） ─ 无头 Edge/Chrome（Playwright，1920×1080）
        │        每帧调用 window.renderFrame(t)，截图 JPEG（q90~95）
        ▼
ffmpeg（image2pipe，libx264 veryfast crf16）
        ▼
out/film/parts/c1..c4.mp4  ──(+ src/climax 渲染的 S32 高潮段 15.25s)──►  concat 重编码（crf17 medium）
        ▼
out/film/film_v6_1080p60.mp4（正片 3:31.95）
        ▼  tools/build_final.sh（+ 片头警示 204 帧 + 片尾声明 1110 帧 + 可选原曲）
out/final/film_final_1080p60.mp4（3:53.85）
```

- **确定性**：所有随机均用固定种子哈希（`hash1` / `mulberry32`），同一 `t` 永远得到同一帧；没有时间轴软件与关键帧曲线。
- **逐帧渲染器**：`src/film/render/render.mjs`（正片/页面）与 `src/climax/render.mjs`（高潮段）。公共逻辑：
  1. 起一个本地 HTTP 服务，静态根 = 仓库根（页面可 `import` `src/`、`assets/`）；
  2. 启动无头浏览器 → 打开入口 HTML → 等 `window.__ready === true`；
  3. 逐帧 `await prepare(t)`（按时间窗预取/释放 24fps 帧序列，控制内存）→ `renderFrame(t)` → `page.screenshot(jpeg)`；
  4. 把 JPEG 字节流通过管道喂给 `ffmpeg-static` 的 libx264 编码器。
- **帧序列**：视频素材由 `tools/prep_seq.mjs` 用 ffmpeg 拆为 24fps JPEG（`-q:v 2`，`f_0000.jpg` 起）：
  正片 V01–V17 → `assets/seq/film/<dir>/`；高潮段 4 段 → `assets/seq/climax/<name>/`（均 git 忽略）。
- **素材加载**：`src/film/render/src/core.js` 的 `IMG/STILL/EXT/SEQ/VWIN`：正片 18 张静帧常驻内存；
  追加图按需加载（缺失则该镜头用代码版兜底）；视频序列在进入时间窗 `VWIN` 时并行预取 8 并发，离开即释放。

### 渲染性能（参考：12 线程 CPU / 32 GB RAM / 无独显需求）

| 阶段 | 耗时 | 备注 |
|---|---|---|
| `tools/prep_seq.mjs` | 约 33 秒 | 21 条 mp4 → 2,757 帧 JPEG（正片 2,033 + 高潮段 724） |
| `src/climax/render_all.sh` | 1 分 30 秒（实测 12-29） | 3 段并行；915 帧 @60fps |
| `src/film/render/render_all.sh` | 28 分 31 秒（实测 12-29，机器偏忙） | c1 554s / c2 752s / c3 626s / c4 583s 并行渲染（2950 / 2950 / 2947 / 2955 帧）+ 拼接重编码约 15 分钟；机器空闲时约 15–20 分钟 |
| 页面渲染（`build_final.sh` 内） | 2 分 03 秒（实测 12-29） | 1314 帧，约 10.7 fps |
| `build_final.sh` 总计 | 13 分 07 秒（实测 12-29，静音模式） | 页面 2 分钟 + 14,031 帧 crf17 medium 编码约 10 分钟；机器负载高时可能明显更久 |
| `film_final_share.mp4`（`--share`） | 约 6–10 分钟 | crf23 medium |

> 以上为 2026-12-29 本机（12 线程 CPU / 32 GB RAM）实测；机器繁忙/休眠时会明显更久（12-28 一次最终重编码曾用 59 分钟）。4 段并行渲染合计约 20 fps（单段约 5–8 fps）。

## 3. 美术规格

- **色板**：纸 `#F2EDE1` · 墨 `#0A0C12` · 钴蓝 `#3F5CFF`（她 / DeepSeek 蓝） · 橙红 `#FF5A2E`（执行 / 错误 / 印章） ·
  玫粉 `#FF7FA3`（仅 176.96s 之后的情书版） · 深靛 `#0E1A4A` · 桃 `#FFB38A`。
- **字体（系统自带，不随仓库分发）**：Bahnschrift（标题/大字） · Consolas（命令、HUD、小字） · Georgia Italic（衬线点缀） ·
  微软雅黑（中文小注） · Impact（备用）。
- **印刷质感**：纸底为程序生成的 512 无缝纸纹（纤维 + 颗粒 + 低频斑块）；蓝日里埋 45° 网点；天空网点渐变；
  全片叠 256 颗粒噪声与暗角；套印错位时蓝/橙各差 8–18px。
- **通用件**（`core.js`）：`paper()` 纸底 · `slamText/slamK` 砸字 · `seal/sealRound` 红章 · `hud()` 左下 `T+` 时间码 ·
  `zhNote()` 中文小注 · `heart/heartPath` 心形 · `still()/vid()/seqFrame()` 素材取样 · `cam()` 推拉抖动 · `simWindow()` 模拟器窗口。
- **HUD**：左上 `RUN Sxx / 44 — 标签` · 右上 `world.execute(me);` · 左下 `T+xx.xxs`（= 正片时间 + 镜头 dt）· 四角裁切标记。

## 4. 小鲸体系（W-01A）

- 设定图：`assets/images/whale/W-01_hero_main.jpg` 等 6 张（`docs/taskbooks/TASKBOOK_WHALE.md` 生成）。
- `src/film/render/src/whale2.js`：`drawWhale(ctx,x,y,s,t,{blink,mouth,spout,tailRot,finRot,rot,sqx,sqy,inv,brow,wink,bob})`、
  `whaleSilhouette(...)`；尾鳍+尾柄先粗描边再填充成联合剪影（修掉“尾巴断开”）；含两只眼（闭眼月牙/高光）、眉、
  腮红、腹沟 4 条、喷水；`inv` 为蓝底反白配色。
- `src/climax/src/whale.js` 是适配层（print / blue / sil 三种模式）→ 高潮段与正片同一只鲸；
- `motives.js` 的点阵鲸/玻璃球鲸/茄子鲸、`shots_media.js` 的折纸鲸（`origamiWhale()`，按真实折纸鲸结构：
  背脊折棱、V 形双叶尾鳍、喉腹沟风琴褶、长胸鳍、背鳍、贴纸眼）全部按同一角色重画。
- 一览图：`preview/qa/origami_whale_v63_folds.jpg`（折法标注）、`origami_whale_v63_motion.jpg`（14 帧全过程）。

## 5. AI 素材与任务书流程

| 项 | 说明 |
|---|---|
| 静帧生成 | **Nano Banana 3**（16:9，2720×1530，“banana Pro” 通道，无负向词；正向提示词末尾写 “Clean image, free of any lettering…”） |
| 高潮段底图 | **MiniMax H3 Image**（2K 16:9，2048×1152，5 张；提示词见 `PROMPTS_climax.md`） |
| 视频生成 | **Kling 4.5 Preview**（`kling-video-v4.5-preview`，1080P，16:9，图生视频；不传 `generate_audio`；单价 54.43 积分/秒） |
| 素材回收 | 图片按 `IM-xx_名称.jpg` 放 `assets/images/stills/` 或 `add/`；视频每个子任务一个文件夹（`TASK.md` + `first_frame.jpg`），回传 `out/<name>.mp4` 原样 |
| 追加素材 | v2 追加 IM-13b–d/14b–d/15b–d/16b–d/19–22/23（`TASKBOOK_ADD.md`）；v6 追加 IM-31a–d 神性鲸（`TASKBOOK_STARRY.md`）与 V15/V16/V17（`assets/videos/V1x/TASK.md`） |
| 任务书 | `docs/taskbooks/*.md`；每个视频文件夹里的 `TASK.md` 为自包含任务书（提示词 + 参数 + 验收） |
| 未使用 | `IM-24_stamp_sea.jpg`（代码里留了扩展位但未生成）；落选的 IM-30a–f 萌鲸（未入库）；生图候选落选版（未入库） |

素材共：静帧 44 张 + 视频 21 段；全部无可见水印（Kling 原生音轨未入片）。

## 6. 版本沿革（摘要）

| 版本 | 日期 | 要点 |
|---|---|---|
| v1 | 12-14 | 720p30 原型：能量驱动场景（已在仓库外留档） |
| v2 | 12-23/24 | 1080p60 44 镜全片；25 条审片后重做薄弱镜头；12 段视频 + 18 张静帧 |
| v3 | 12-24/25 | 15 条审片：小鲸形态、切点、眨眼、ASCII、图版、EXECUTION 初版；追加 IM-19–23 / V13–V14 |
| v4 | 12-25/26 | 小鲸重做与全片接入；v5 中间迭代 |
| v5 | 12-26 | 新鲸 W-01A 统一；v6 16 条修订代码化（切点、ASCII 双页遮罩、S27 拆分、S29 心碎、S30 神鲸、高潮续时、双 EXECUTION、绝对 HUD） |
| v6 | 12-26/27 | 接入 IM-31a–d、V15/V16/V17；整片 1.78 GB；折纸鲸前身 |
| v6.2 | 12-27 | 6 条细节：S01 小鲸下移、S05 延长到 29.79、S07 球随 “if” 入画、S18 三图 77.68/78.22/78.65、climax 延到 162.70、S41 自由镜重做 |
| v6.3 | 12-27 | S41 折纸鲸按真实折法重画（`origamiWhale()`） |
| FINAL | 12-28 | 片头警示页（进度条）+ 片尾两页声明页接入；母版 3:53.85 / 分享版 200.6 MB |

## 7. 4K 超分

`tools/upscale/upscale4k.sh`：ffmpeg 抽帧 PNG → Real-ESRGAN ncnn-vulkan（`realesr-animevideov3 -s 2`）→ 分块 x264（默认 crf16 slow）→ 拼接 → 从源视频合回音频（`-c:a aac`；源无音轨时自动跳过）。详见 `tools/upscale/README.md`。
本机参考（RTX 2080 Max-Q 8GB + Intel UHD 630）：必须 `-g 1` 指定 NVIDIA，纯超分 0.58 s/帧，端到端 0.87 s/帧；
14,031 帧约 3.3–3.5 小时；峰值磁盘约 8 GB（`--chunk 600`）/ 6 GB（`--chunk 450`）。

## 8. 片头警示 / 片尾声明（pages）

- 源码：`src/film/render/pages.js` + `pages.html`（独立时间轴 0–21.9s，60fps 渲染 1314 帧）。
- **警示页**（`T_WARN = 3.4s`）：深墨蓝底、静态稳帧，仅缓慢淡入淡出；橙色分隔线即进度条：
  灰轨 `x 92→1828 @ y=404`，橙条 6px 随 `prog = clamp(k/(3.4−0.28),0,1)` 长满（3.12s 满格，带奶白亮头），
  3.10–3.40s 淡出至黑 → 3.40s 切正片 S01。
- **声明 01**（10s）：01 创作来源 / 02 AI 基座（左标题·右橙色模型名）/ 03 制作方式（AI 主策划与生成，人类创作者提供意见）。
- **声明 02**（8.5s）：04 内容与安全 / 05 版本·工具·传播 / 致谢带。两页均为静音，接在正片黑场后。
- 版式细节与两次审图修订见 `REVIEW_v6.md` §20；接入与时间结构见 §21 与 `RELEASE_final.md`。

## 9. 发布前检查清单

- [ ] 标题/简介/置顶标注：**AI 生成画面**、非官方同人、非商业、原曲版权归 Mili。
- [ ] 片头警示页、片尾两页声明完整未裁切。
- [ ] 未使用原曲做任何商业用途、未开启收益/商单。
- [ ] 不冒充 DeepSeek 官方 / 原 PV 作者；角色二创标注来源。
- [ ] 若平台要求，附上光敏警示文字（与片头一致）。
