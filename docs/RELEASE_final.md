# RELEASE_final — 成品发布版（片头警示 + 正片 v6.3 + 片尾声明）

> **归档说明**：下文文件位于整理前的工作目录（`pv/film/out/`）。整理后的仓库构建命令见根目录 [README.md](../README.md) §4 与 [PRODUCTION.md](PRODUCTION.md)；成片输出到 `out/final/`（git 忽略）。

> 2026-12-28 · 正片画面/音频与 v6.3 完全一致（未改动任何一帧），仅前置与后置声明页。

## 交付文件

| 文件 | 规格 |
|---|---|
| `out/film_final_share.mp4` | **200.6 MB** · 1920×1080 · 60fps · H.264 High (crf23) 6.6 Mbps · AAC 236k · **3:53.85** · 分享/发布用 |
| `out/film_final_1080p60.mp4` | 1.85 GB 母版（1,847,497,881 B）· crf17 medium ≈62.9 Mbps · AAC 236k · 3:53.85 · 4K 超分的输入 |
| `out/qa_final_boundaries.jpg` | 15 帧边界抽检（警示进度条 0.30/1.40/2.60/3.20/3.38 → 正片 3.42/3.47/3.55；片尾 215.28/215.36/215.50/216.60/226.80/233.30/233.75） |
| `out/page_front_warning.jpg`、`page_front_warning_progress.jpg` | 警示页（带进度条）静帧与 4 阶段示意图 |
| `out/page_colophon_01_origin_ai.jpg`、`page_colophon_02_disclosures.jpg`、`pages_preview_v63.jpg` | 片尾两页声明静帧与三页总览 |

## 时间结构（播放器时间；**T+ = 播放器时间 − 3.40s**）

| 段落 | 时间 | 内容 |
|---|---|---|
| 片头警示 | 0.00–3.40s（204 帧） | 光敏性癫痫警告；橙色进度条沿灰色分隔线从左长满（3.12s 满格）→ 淡出至黑 |
| 正片 | 3.40–215.35s（12,717 帧） | v6.3 正片 44 镜（3:31.95），原曲从 3.40s 起播 |
| 片尾 01 | 215.35–225.35s（600 帧） | 制作与生成声明（01 创作来源 / 02 AI 基座 / 03 制作方式） |
| 片尾 02 | 225.35–233.85s（510 帧） | 其他声明与致谢（04 内容与安全 / 05 版本·工具·传播 / 致谢带） |

总帧数 14,031；音频 = 3.40s 静音 + 原曲 211.93s + 18.5s 静音（`silencedetect`：静音 0–3.447 / 有声 3.45–213.45 / 静音 213.45–233.87，曲尾极弱音视为静音）。

## 复现

```bash
# 1) 渲染三页（60fps，1314 帧 = 21.90s）
node film/render/render.mjs --page film/render/pages.html --from 0 --to 21.9 --fps 60 --q 94 --out _pages_v63.mp4
# 2) 拼接（顺序：警示 204 帧 + 正片 + 声明页 1110 帧），见 REVIEW_v6.md §21 的 ffmpeg 命令；页面源码 render/src/pages.js
# 3) 分享版：ffmpeg -i film_final_1080p60.mp4 -c:v libx264 -preset medium -crf 23 -profile:v high -level 4.2 -g 120 -pix_fmt yuv420p -c:a copy -movflags +faststart film_final_share.mp4
# 4) 4K 超分：bash tools/upscale/upscale4k.sh -i out/final/film_final_1080p60.mp4 -o out/final/film_final_4k.mp4 --chunk 300 --preset medium --resume
```

## 校验

- 母版与分享版全片解码 0 错误；时长 3:53.85；60fps；音频 AAC 236k。
- 音画偏移：`silencedetect` 显示原曲起点 3.447s（延迟 3.40s + 曲首静音），总长 233.87s。
- 未消耗任何 AI 积分；正片母版 `film_v6_1080p60.mp4` 与纯正片分享版保留。

## 已知事项
- 片尾声明页为静音（无新增音效）；如需"纸张轻响/盖章"环境音可后续加。
- 声明页写定的图像模型口径：Nano Banana 3（主素材与追加图）+ MiniMax H3 Image（高潮段 5 张底图）；视频模型 Kling 4.5 Preview（21 段）；主策划 DeepSeek-V4.1-Flash-1214。
- 4K 超分已完成（2027-01-01，本机 RTX 2080 Max-Q 8GB）：3840×2160 @60fps、14,031 帧、3:53.85、998 MB（H.264 crf16 medium ≈33.9 Mbps + AAC 235k），全片解码 0 错误；47 批 × 300 帧，纯渲染合计约 3 小时 05 分（全程可 `--resume` 续跑）。成品不入库。
