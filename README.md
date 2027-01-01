# world.execute(me); — 大肥鱼 PV（非官方同人 · 代码逐帧渲染）

> 一支对 Mili《world.execute(me);》原 PV（Bilibili `BV1ecywzxEMm`）的**非官方同人重制**：
> 44 个镜头全部由 **Canvas 2D 确定性逐帧绘制**（每一帧只由歌曲时间 `t` 决定），
> 配合 AI 生成的静帧与图生视频素材合成，1080p60、全长 3:53.85（含片头光敏警示与片尾声明页）。
> **非商业 · 原曲不随仓库分发 · AI 主策划与生成，人类创作者提供意见。**

<p>
  <img src="preview/stills/07_climax_print_proof.jpg" width="49%" alt="EXECUTION, EXECUTION — 印张海报">
  <img src="preview/stills/08_climax_blueprint.jpg" width="49%" alt="蓝图工程图">
</p>
<p>
  <img src="preview/stills/06_love_cardioid.jpg" width="49%" alt="LOVE = lim (1+1/t)^t 心形线">
  <img src="preview/stills/03_contact_sheet.jpg" width="49%" alt="联系印样十二格">
</p>

---

## 1. 这是什么

- **片名**：`world.execute(me); — PROOF EDITION`（v6.3）
- **成片规格**：1920×1080 · 60 fps · H.264 + AAC · **3:53.85**
  - `0:00–0:03.4` 片头：光敏性癫痫警告（橙色进度条走满后进正片）
  - `0:03.4–3:35.35` 正片 44 镜（原曲 3:31.95，画面 HUD 时间 `T+` = 播放器时间 − 3.40s）
  - `3:35.35–3:53.85` 片尾：制作与生成声明 + 其他声明与致谢
- **概念**：把每一句 “Execution, execution” 当成一次“印刷 / 执行”——同一只“大肥鱼”在同一套
  奶油纸 + 钴蓝 + 橙红印刷设计系统里，被换几十种“印法”反复印出来，最后收束成一封情书。
- **技术路线**：`renderFrame(t)` 纯函数 → 无头 Edge/Chrome（Playwright）逐帧截 JPEG → `ffmpeg` 管道编码；
  没有任何剪辑软件工程、没有关键帧曲线。改一句配色、一个字号、一个切点，整片可重新算出来。
- **本仓库内容**：全部渲染源代码、44 镜分镜与时间表、AI 素材（静帧图 + 视频 + 提示词任务书）、
  修订记录与示例静帧。**不包含**原曲音频与任何含原曲的成片（见 §2）。

### 版本演进（详见 [docs/REVIEW_v6.md](docs/REVIEW_v6.md)）

| 版本 | 主要变化 |
|---|---|
| v1–v2 | 720p30 原型 → 1080p60 全片 44 镜；AI 静帧/视频素材接入 |
| v3–v4 | 15 条 + 16 条审片意见；追加素材 IM-19–23 / V13–V14 |
| v5 | 小鲸形象统一为 W-01A 设定（`src/film/render/src/whale2.js`），全片与高潮段共用 |
| v6 | 16 条修订：切点/节拍/ASCII 双页遮罩/神性鲸图版/高潮段延长；接入 V15–V17 与 IM-31a–d |
| v6.2 | 6 条细节：S01 小鲸下移、S05 延长、S07 球提前入画、S18 三图、高潮到 162.70、S41 自由镜重做 |
| v6.3 | S41 折纸小鲸按真实折纸鲸结构重画（`origamiWhale()`）；片头警示进度条 + 片尾两页声明接入 |

---

## 2. 版权与重要声明（请先读）

- **原曲不在本仓库**：《world.execute(me);》的词曲与录音版权归 **Mili** 及其权利方所有。
  本仓库已**删除** `song.mp3` 及所有音频派生文件（`*.mp3 / *.wav / *.pcm / *.m4a / *.flac` 均在 `.gitignore` 中），
  **也不包含任何带原曲的成片、预览或试看片段**。
- 如需构建含音乐的版本：请自行准备你**依法有权使用**的音频，放到仓库根 `song.mp3`，或设置环境变量
  `SONG=/path/to/song.mp3`；仓库脚本会自动混入（该文件被 git 忽略，请勿提交）。
- 本项目为**非官方、非商业同人二创**：不开放收益、商单、付费分发；请勿冒充官方或断章取义。
  原曲按官方同人指引仅限个人非商业使用。
- **角色**：「大肥鱼」是 DeepSeek 蓝鲸形象的二创，**非官方**，与 DeepSeek 无关、不暗示背书。
- **原 PV**：致敬式重制自 Bilibili `BV1ecywzxEMm`，与原 PV 作者无关联、未获委托。
- **AI 生成**：画面含 AI 生成图像与视频（详见 §6 与片尾声明页）。创作主体是 AI：
  分镜、剧本、提示词、程序动画与合成都由 AI 完成；人类创作者负责整合资源、拆分任务以控制额度、
  回传生成素材，并在多轮审片中提出修改意见。
- **光敏警示**：片中（尤其高潮段）含快速闪烁与高对比画面；片头已内置 3.4s 警示页。
- 完整许可见 [`LICENSE`](LICENSE)（代码 MIT）与 [`LICENSE-ASSETS.md`](LICENSE-ASSETS.md)（素材/文档 CC BY-NC 4.0 + 第三方声明）。

---

## 3. 项目结构

```
world-execute-me-pv/
├── README.md · LICENSE · LICENSE-ASSETS.md · package.json
├── docs/                          # 文档（剧本分镜、修订记录、成片说明、任务书原文）
│   ├── SCRIPT.md                  #   全片 44 镜剧本与分镜（时间码 / 歌词 / 画面 / 素材引用）
│   ├── PRODUCTION.md              #   制作说明：管线、性能、美术规格、AI 模型
│   ├── REVIEW_v6.md               #   逐条修订记录（v6 / v6.2 / v6.3 / 声明页 / 成片拼接）
│   ├── RELEASE_final.md           #   成片结构、时间码、校验与复现
│   ├── WHALE_STYLE.md             #   小鲸符号系统：W-01A 设定与代码形态统一
│   ├── PROMPTS_climax.md          #   高潮段 5 张底图 + 4 段视频提示词
│   └── taskbooks/                 #   生图/生视频任务书（TASKBOOK*.md，提示词原文）
├── assets/                        # ⬇ 所有「图 + 视频」合并在这里（约 350 MB，占仓库 95%）
│   ├── images/                    #   静帧
│   │   ├── stills/                #     IM-01…IM-18 选定主图（18 张，2720×1530）
│   │   ├── add/                   #     追加静帧：IM-13b–d / 14b–d / 15b–d / 16b–d / 19–23 / 31a–d（21 张）
│   │   ├── climax/                #     高潮段底图 plate_*.jpg（5 张）
│   │   ├── refs/                  #     风格参考图 ref_*.jpg（12 张）
│   │   └── whale/                 #     角色设定 W-01…W-06（6 张）
│   ├── videos/                    #   视频（全部 24 fps、1920×1080，自带动图模型原生音轨，成片未用）
│   │   ├── V01_ink_bloom … V12_final_poster/     # 正片 12 段（各含 mp4 + first_frame.jpg + TASK.md）
│   │   ├── V13_serve_tea … V17_love_petals/      # 追加 5 段（V15/V16/V17 为 v6 新生成）
│   │   └── climax/                #     高潮段原始视频 whale_moon / wave / eye / nuke
│   ├── seq/                       #   [git 忽略] 由 tools/prep_seq.mjs 从视频拆出的 24fps 帧序列
│   ├── images/README.md · videos/README.md       # 素材索引与来源
├── src/                           # 源代码（MIT）
│   ├── audio_env.js               #   [固定数据] 原曲能量/起音包络（30fps，仅数值数组，非音频）
│   ├── film/                      #   正片（44 镜）渲染工程
│   │   ├── data.mjs               #     单一数据源：色彩、幕、镜头、素材、提示词
│   │   ├── manifest.json          #     机器可读清单
│   │   └── render/
│   │       ├── render.mjs         #     逐帧渲染器（静态服务 → 无头浏览器 → ffmpeg）
│   │       ├── render_all.sh      #     正片 4 段并行渲染 + 拼接（可合原曲）
│   │       ├── index.html         #     正片入口页
│   │       ├── pages.html         #     片头警示 + 片尾声明页入口页（独立时间轴 0–21.9s）
│   │       ├── whale_test.html / whale_forms.html / v15_first.html / v16_first.html / v17_first.html …
│   │       └── src/
│   │           ├── core.js        #     公共件：素材加载、纸张/颗粒、印章、HUD、打字机、裁片…
│   │           ├── main.js        #     44 镜时间表 SHOTS、切点闪白表、renderFrame(t) 总路由
│   │           ├── shots_code.js  #     纯代码镜头
│   │           ├── shots_media.js #     以图片/视频为主体的镜头（含折纸鲸 origamiWhale）
│   │           ├── motives.js     #     点阵鲸、玻璃球鲸、茄子鲸等母题
│   │           ├── whale2.js      #     W-01A 小鲸角色绘制（全片统一）
│   │           └── pages.js       #     警示页（含进度条）+ 片尾两页声明
│   └── climax/                    #   高潮段 S32（147.45–162.70）渲染工程
│       ├── render.mjs · render_all.sh · index.html · whale_test.html
│       └── src/                   #     lib / textures / kit / data / poster / shots_a / shots_b / whale / audio / assets
├── tools/                         # 工具（MIT）
│   ├── prep_seq.mjs               #   把 assets/videos 的 mp4 拆成 24fps 帧序列 → assets/seq/
│   ├── build_final.sh             #   片头警示 + 正片 + 片尾声明 → out/final/film_final_1080p60.mp4
│   └── upscale/
│       ├── upscale4k.sh           #   1080p → 4K（Real-ESRGAN ncnn-vulkan 分块超分）
│       └── README.md              #   安装（二进制需自行下载）、实测数据、用法
└── preview/                       # 示例静帧 / 分镜总览 / 校验图（16 MB，无原曲）
    ├── storyboard_film.jpg · storyboard_climax.jpg
    ├── stills/ · climax_keyframes/ · pages/ · qa/
```

> **整理说明**：旧工作目录里图片散落在 `film/images/out`、`film/images/refs`、`climax/assets/raw` 等多处，
> 视频散落在 `film/videos`、`film/videos_add`、`climax/assets/raw`、`film/assets/seq` 等多处；
> 现已**全部合并到 `assets/images` 与 `assets/videos`**，代码中的路径常量同步改为相对仓库根。
> 原始任务书 / 修订记录里的旧路径（如 `images/out/`、`videos/Vxx/out/`）对照见 [docs/README.md](docs/README.md)。

---

## 4. 快速开始

环境：**Node.js ≥ 18**、**Windows 10/11**（或装有 Edge/Chrome 的系统，需改 `render.mjs` 里浏览器路径）、
Git Bash（或任意 bash）、约 4 GB 空闲磁盘（拆帧序列约 0.4 GB、最终成片约 2 GB）。首次需联网 `npm install`
下载 `playwright-core` 与 `ffmpeg-static`（自带 ffmpeg 可执行文件）。

```bash
npm install                          # 安装 ffmpeg-static + playwright-core
node tools/prep_seq.mjs              # ① 从 assets/videos/*.mp4 拆 24fps 帧序列到 assets/seq/（约 1–2 分钟）

# ②（可选）原曲：仓库不含音乐。要用自己的音频构建带歌版本，放到 ./song.mp3 或设置 SONG：
# export SONG="/path/to/your-copy-of-song.mp3"

bash src/climax/render_all.sh        # ③ 高潮段 S32：3 段并行，约 1.5 分钟 → out/climax/climax_1080p60.mp4
bash src/film/render/render_all.sh   # ④ 正片：4 段并行 + 拼接重编码，约 15–30 分钟 → out/film/film_v6_1080p60.mp4
bash tools/build_final.sh --share    # ⑤ 页面渲染 + 最终拼接（+ crf23 分享版），约 10–20 分钟 → out/final/film_final_1080p60.mp4 / film_final_share.mp4
#   本机实测（2026-12-29，12 线程 / 32GB，机器偏忙）：prep_seq 33s · climax 1m30s · 正片 28m31s（4 段 9–13 分钟 + 编码约 15 分钟）· build_final 13m07s（页面 2m03s + 编码约 10 分钟）
```

- **没有 `song.mp3` 时**：③④⑤ 全部可跑，输出**无声版**（`build_final.sh` 会补一条静音 AAC 音轨，时长结构不变）。
- **只想看某些镜头**（不必整片渲染）：

```bash
# 正片静帧 → out/qa/f<TAG>_<t>.jpg（t 为成片内时间，T+；例：127.70 是 S30 神鲸图版）
node src/film/render/render.mjs --stills 12.50,60.00,127.70,163.40,188.50 --tag test --q 90
# 高潮段静帧 → out/climax/xxx.jpg
node src/climax/render.mjs --still 148.60 --q 92 --out check_148.6.jpg
# 页面静帧（0–3.4s 警示页 / 3.4–13.4s 声明 01 / 13.4–21.9s 声明 02）
node src/film/render/render.mjs --page src/film/render/pages.html --stills 2.0,6.6,17.2 --tag pg --q 92
# 任意片段（例：S41 折纸鲸 187.9–189.4s）
node src/film/render/render.mjs --from 187.9 --to 189.4 --fps 60 --q 92 --out demo_s41.mp4
```

- 渲染依赖 `assets/seq/` 帧序列（git 忽略），必须先跑 `node tools/prep_seq.mjs`；修改了某个视频素材后用
  `--force` 重拆。`tools/prep_seq.mjs` 只做 24fps 拆帧，不改动 `assets/videos/` 原始文件。
- 成片/分享版在 `out/`（git 忽略）。`out/` 下的任何文件都不会被提交。

### 渲染器参数（`src/film/render/render.mjs`）

| 参数 | 说明 |
|---|---|
| `--stills t1,t2,… [--tag x] [--q 90]` | 输出静帧 JPEG 到 `out/qa/f<tag>_<t>.jpg` |
| `--page <html>` | 换入口页（默认 `src/film/render/index.html`；页面用 `src/film/render/pages.html`） |
| `--from S --to T --fps N --out name.mp4` | 渲染区间 `[S,T)` → `out/<name>`（可带子目录） |
| `--q 90` | JPEG 质量（静帧/逐帧截图）；`--w/--h` 可改视口（默认 1920×1080） |

`src/climax/render.mjs` 同理，另有 `--noaudio`（且输出目录固定 `out/climax/`）。

---

## 5. 片子是怎么做出来的

1. **单一数据源**：`src/film/data.mjs` 定义色板、11 幕、44 镜时间码、歌词行、素材（IM/V）与提示词；
   `src/film/render/src/main.js` 的 `SHOTS` 表把每镜映射到 `shots_code.js`（纯代码）或 `shots_media.js`（图片/视频为主体）。
2. **逐帧渲染**：`render.mjs` 启动本地静态服务 → 无头浏览器打开入口页 → 对 `t = from + i/fps` 调
   `window.renderFrame(t)` 并截图 JPEG → 管道喂给 ffmpeg（'veryfast', crf16）出段。
   所有随机数用固定种子（`hash1`），同一帧永远同一结果，可单帧调试。
3. **镜头**：
   - 纯代码镜头：纸张/网点/套印错版/字形、点阵鲸、UI 窗口、时间轴、眨眼、ASCII 双页遮罩、心形线推导、折纸小鲸等；
   - 媒体镜头：AI 静帧（`still()`，cover 裁切 + 缩放/平移/切换）与 24fps 视频序列（`vid()`，按 `tStart` 取样）；
   - 高潮段 S32 由 `src/climax/` 单独渲染成 15.25s 片段（6 次执行 · 热成像 · 套印偏移 · 光浪 · 计数 · 瞳孔 · 核爆），
     再由正片脚本在 147.45s 处直接拼入。
4. **页面**：`pages.js` 是独立时间轴 0–21.9s（警示 3.4s + 声明 10s + 声明 8.5s）；`build_final.sh` 取前 204 帧放片头、
   后 1110 帧放片尾，中间插入整条正片，合成 14,031 帧 / 3:53.85 的发布版。
5. **小鲸**：`whale2.js` 以 W-01A 设定（`assets/images/whale/`）重画全部代码鲸；`src/climax/src/whale.js` 是适配层，
   高潮段、母题、点阵鲸、折纸鲸同一角色体系；详见 [docs/WHALE_STYLE.md](docs/WHALE_STYLE.md)。

更细的管线说明、字体/色板规格、逐版修订见 [docs/PRODUCTION.md](docs/PRODUCTION.md)、[docs/SCRIPT.md](docs/SCRIPT.md)、
[docs/REVIEW_v6.md](docs/REVIEW_v6.md)。

---

## 6. 素材与 AI 模型

| 资产 | 数量 | 生成模型 | 位置 |
|---|---|---|---|
| 基础静帧 IM-01…IM-18 | 18 张 · 2720×1530 | Nano Banana 3 | `assets/images/stills/` |
| 追加静帧 IM-13b–d / 14b–d / 15b–d / 16b–d / 19–22 / 23 / 31a–d | 21 张 | Nano Banana 3 | `assets/images/add/` |
| 高潮段底图 plate_* | 5 张 | MiniMax H3 Image（2K 16:9） | `assets/images/climax/` |
| 正片视频 V01…V12 | 12 段（3–6s） | Kling 4.5 Preview `kling-video-v4.5-preview` 1080P 图生视频 | `assets/videos/V01…V12/` |
| 追加视频 V13…V17 | 5 段（4–8s） | 同上 | `assets/videos/V13…V17/` |
| 高潮段视频 whale_moon / wave / eye / nuke | 4 段（6–8s） | 同上 | `assets/videos/climax/` |
| 角色设定 W-01…W-06 · 参考图 ref_* | 6 + 12 张 | Nano Banana 3 | `assets/images/whale/` · `refs/` |
| 原曲 | — | **Mili《world.execute(me);》（不随仓库分发）** | — |
| 主策划 / 剧本 / 程序动画 / 合成 | — | **DeepSeek-V4.1-Flash-1214** | — |

- 所有提示词（正向描述、无负向词）见 `docs/taskbooks/`、`docs/PROMPTS_climax.md` 与 `src/film/data.mjs`；
  每个视频任务文件夹内保留了 `TASK.md` 与 `first_frame.jpg`（部分视频的 `first_frame.jpg` 即对应 IM 选中图）。
- 未收录：生图候选落选版、v1 原型（720p30 早期管线）、按歌词能量驱动的早期场景代码。
- 素材尺寸：仓库约 370 MB（`assets/` 占 350 MB；代码与文档 < 2 MB）。克隆时如网络较慢可加 `--depth 1`。

---

## 7. 4K 超分（可选）

`tools/upscale/upscale4k.sh` 用 **Real-ESRGAN ncnn-vulkan**（`realesr-animevideov3`，2×）把 1080p60 母版分块超到
3840×2160，再 x264 编码回封；不消耗任何平台积分，纯本地 GPU。原 Real-ESRGAN 二进制（51 MB）**未随仓库分发**，
请从官方 Release 下载 `realesrgan-ncnn-vulkan-*.zip` 解压到 `tools/upscale/realesrgan/`，详见
[`tools/upscale/README.md`](tools/upscale/README.md)。

```bash
bash tools/upscale/upscale4k.sh -i out/final/film_final_1080p60.mp4 -o out/final/film_final_4k.mp4 --chunk 450
```

本机参考（RTX 2080 Max-Q 8GB 实测）：`--chunk 300 --preset medium` 每批约 3.7–4.2 分钟（含抽帧与编码），14,031 帧 47 批合计约 **3 小时 05 分**（分多次 `--resume` 跑完亦同）；产出 3840×2160@60fps、3:53.85、998 MB（H.264 ≈33.9 Mbps + AAC 235k），全片解码 0 错误。超分是“增强/重建”，极小字与细网点会比原生 4K 更“硬”。

---

## 8. 已知限制与未包含内容

- **不包含**：原曲与任何含原曲的成片 / 预览 / 试看文件；生成的 `out/`；`assets/seq/` 帧序列；Real-ESRGAN 可执行文件；
  早期 v1 原型与落选素材。想看成片请用本地素材按 §4 自行渲染，或向作者索取（仅限非商业试用）。
- `render.mjs` 默认在 Windows 上找 Edge/Chrome（`C:/Program Files…`），其它系统请改文件顶部的 `EDGE` 路径数组。
- 画面字体为 Windows 自带（Bahnschrift / Consolas / Georgia / 微软雅黑），其它系统字形可能回退。
- `src/audio_env.js` 是原曲的能量/起音数值包络（供 `rmsAt/onsetAt` 做几处脉冲），不含任何音频采样。
- `docs/` 里的历史记录写于整理之前，提到的原始路径请按 [docs/README.md](docs/README.md) 对照。
- 片中会出现 AI 生成的文字伪影与个别镜头细节瑕疵（如 S18/S33 的少量 UI 小字），属生成式素材固有现象。

---

## 9. 许可

- **代码**（`src/`、`tools/` 下的程序与脚本）：[MIT](LICENSE)
- **文档、任务书、渲染画面、AI 素材**：[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)（署名 · 非商业），
  并受 [LICENSE-ASSETS.md](LICENSE-ASSETS.md) 中第三方（Mili 原曲/歌词、DeepSeek 形象、原 PV、各生成平台）声明约束。
- 二次传播请保留片头警示页与片尾声明页，注明“非官方同人 · 非商业”。

## 10. 致谢 / Credits

- **Mili** — 《world.execute(me);》的词曲与演唱，本片全部情感与节拍的来源。
- **原 PV 作者与所有二创同好** — Bilibili `BV1ecywzxEMm` 的视觉结构给了这次 1:1 致敬的骨架。
- **AI 基座** — DeepSeek-V4.1-Flash-1214（主策划 / 剧本 / 分镜 / 提示词 / 程序动画 / 合成）·
  Nano Banana 3 · MiniMax H3 Image · Kling 4.5 Preview（图像与视频素材）。
- **人类创作者** — 资源整合、任务拆分与额度控制、素材回传、多轮审片与所有“吹毛求疵”的修改意见。
- **开源工具** — Node.js、Playwright、FFmpeg、Real-ESRGAN、Bahnschrift/Consolas/Georgia 等。

---

### English summary

A fan-made, non-commercial remake of the music video for Mili's *world.execute(me);* — every frame is drawn
deterministically in Canvas 2D from the song time `t` (no NLE, no keyframes), combined with AI-generated stills and
image-to-video clips. The repository contains all source code, storyboard/shot tables, AI assets and revision logs.
**The copyrighted song is NOT included** (no audio or music-bearing renders; `song.mp3` is git-ignored — supply your
own licensed copy locally to build with music). Code is MIT-licensed; docs and assets are CC BY-NC 4.0 with the
third-party notices in [`LICENSE-ASSETS.md`](LICENSE-ASSETS.md). Unofficial fan work; not affiliated with or endorsed by
Mili, DeepSeek, Google, MiniMax or Kuaishou. Please keep the photosensitivity warning and the colophon pages intact
when sharing.
