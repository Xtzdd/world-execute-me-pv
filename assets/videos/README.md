# assets/videos — 全部视频素材（21 段 mp4，约 196 MB）

> 全部由 **Kling 4.5 Preview**（`kling-video-v4.5-preview`，1080P，16:9，图生视频；不传 `generate_audio`）生成，
> 24 fps、1920×1080、H.264，均为无可见水印原文件。mp4 内自带模型生成的原生环境音轨（与片中音乐无关，成片未使用）。
> 每个任务文件夹保留 `TASK.md`（提示词与参数）与 `first_frame.jpg`（给定首帧，即对应 IM 选定图）。
> 渲染前由 `node tools/prep_seq.mjs` 拆为 24fps 帧序列到 `assets/seq/`（git 忽略）。

## 正片 V01–V12（v2 生成，12 段）

| 文件夹 / 文件 | 时长 | 用途（正片时间窗，秒） | 内容 |
|---|---|---|---|
| `V01_ink_bloom/V01_ink_bloom.mp4` | 5.04s | 14.80–18.36 | 墨醒片名（IM-01 动起来） |
| `V02_press_room/V02_press_room.mp4` | 5.04s | 18.00–22.40 | 印刷工坊（IM-02） |
| `V03_two_inks/V03_two_inks.mp4` | 4.04s | 54.80–58.80 | 钴蓝与橙红两色墨相遇（IM-03） |
| `V04_whale_in_sim/V04_whale_in_sim.mp4` | 4.04s | 58.55–67.00 | 玻璃罩/模拟器里的鲸（IM-04；S14 以其首帧作 ASCII 底图） |
| `V05_paper_sheets/V05_paper_sheets.mp4` | 4.04s | 111.80–115.85 | 奶油纸页翻飞（IM-05） |
| `V06_erased_whale/V06_erased_whale.mp4` | 5.04s | 119.70–125.50 | 橡皮擦掉小鲸（IM-06；S28/S29 共用时钟） |
| `V07_press_overload/V07_press_overload.mp4` | 5.04s | 137.60–147.70 | 印刷机过载（IM-07） |
| `V08_scorched_print/V08_scorched_print.mp4` | 3.04s | 169.50–172.05 | 烧焦的印张（IM-08） |
| `V09_paper_loop/V09_paper_loop.mp4` | 4.04s | 173.10–177.15 | 纸带成环（IM-09） |
| `V10_pink_ink/V10_pink_ink.mp4` | 6.04s | 177.05–183.45 | 玫粉墨晕开（IM-10） |
| `V11_pink_ocean/V11_pink_ocean.mp4` | 5.04s | 189.15–193.75 | 粉海上的小鲸（IM-11） |
| `V12_final_poster/V12_final_poster.mp4` | 6.04s | 193.30–199.60 | 终版海报（IM-12） |

## 追加 V13–V17（v3 / v6 追加，5 段）

| 文件夹 / 文件 | 时长 | 用途 | 内容 |
|---|---|---|---|
| `V13_serve_tea/V13_serve_tea.mp4` | 4.04s | S15（66.60–70.50） | 端茶的小鲸（IM-19） |
| `V14_trance/V14_trance.mp4` | 4.04s | S24（98.90–103.20） | 恍惚漩涡（IM-23） |
| `V15_whale_to_stamps/V15_whale_to_stamps.mp4` | 8.04s | S33+S34（162.23→162.70 起共用时钟至 169.63） | 余烬小鲸 → 红章成排砸满（5×7）→ 离纸起旋成红色漩涡 → 收成大 `EXECUTION` 章 + 小鲸探头 |
| `V16_execution_slam/V16_execution_slam.mp4` | 4.04s | S36（171.93–173.31，取 0.25s 起） | 黑压杆抬走 → 红章下落 → 砸实 + 红墨飞溅（首帧已烘焙 `RE-RUN — CALM`） |
| `V17_love_petals/V17_love_petals.mp4` | 8.04s | S39+S40（180.68–188.05 共用时钟） | 奶油纸 + 粉墨 + 花瓣 + 金粉动态底 |

## climax/ — 高潮段原始视频（4 段，v1 生成）

| 文件 | 时长 | 用途 | 首帧 / 提示词 |
|---|---|---|---|
| `whale_moon.mp4` | 8.04s | RUN 02 鲸跃（用 0.20–2.25s） | `assets/images/climax/plate_whale_moon.jpg` |
| `wave.mp4` | 8.04s | RUN 06 光浪（用 0.00–2.10s） | `plate_light_wave.jpg` |
| `eye.mp4` | 6.04s | HOLD 瞳孔（用 0.00–0.85s） | `plate_eye.jpg` |
| `nuke.mp4` | 8.04s | BLAST 核爆（用 0.06–0.86s） | `plate_nuke.jpg` |

提示词全文见 `docs/PROMPTS_climax.md`。拆帧后：`assets/seq/climax/<name>/f_0000.jpg …`（24fps；whale_moon/wave/nuke 193 帧，eye 145 帧）。

## 说明

- **成片里每段视频只用其中一小段**（时间窗见 `src/film/render/src/core.js` 的 `VWIN`），`prep_seq.mjs` 会把整段拆帧但渲染器只加载时间窗内需要的序列。
- V01 的 `out/alt_hy35` 备选版、V15–V17 目录里的 `.workbuddy` / `NVIDIA Corporation` / `*.miora` 等运行残留未纳入仓库。
- 原曲音频与任何含原曲的预览/成片**不在仓库中**。
