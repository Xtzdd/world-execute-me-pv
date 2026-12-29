# 文档索引

| 文件 | 内容 |
|---|---|
| [SCRIPT.md](SCRIPT.md) | **全片剧本与分镜**：11 幕 / 44 镜，逐镜时间码、歌词、画面与动效、素材引用、色义/字体/版式规则 |
| [PRODUCTION.md](PRODUCTION.md) | **制作说明**：管线、节拍网格、渲染性能、美术规格、AI 素材与任务书流程、4K 超分、版本沿革 |
| [REVIEW_v6.md](REVIEW_v6.md) | **修订总记录**：v6 16 条 / v6.2 6 条 / v6.3 折纸鲸 / 片头警示与片尾声明页 / FINAL 成片拼接，全部逐条可查 |
| [RELEASE_final.md](RELEASE_final.md) | **成片说明**：交付文件、时间结构、音频排布、校验结果、复现命令 |
| [WHALE_STYLE.md](WHALE_STYLE.md) | **小鲸符号系统**：W-01A 角色设定与全片代码形态统一（含 12 形态一览） |
| [PROMPTS_climax.md](PROMPTS_climax.md) | 高潮段 5 张 MiniMax H3 Image 底图 + 4 段 Kling 视频的提示词与参数 |
| [taskbooks/](taskbooks/) | 生图任务书原文：`TASKBOOK.md`（18 张基础图）· `TASKBOOK_ADD.md`（追加 17 张）· `TASKBOOK_WHALE.md`（小鲸设定）· `TASKBOOK_STARRY.md`（IM-31 神性鲸） |

## 历史路径对照

这些文档写于项目整理之前，其中的路径与现在的仓库结构对应如下：

| 文档里的旧路径（工作目录 `pv/` 下） | 整理后的仓库路径 |
|---|---|
| `film/images/out/IM-*.jpg` | `assets/images/stills/` |
| `film/images/out/add/IM-*.jpg` | `assets/images/add/` |
| `film/images/refs/` | `assets/images/refs/` |
| `film/images/whale_refs/new/picked/` | `assets/images/whale/` |
| `climax/assets/raw/plate_*.jpg` | `assets/images/climax/` |
| `climax/assets/raw/*.mp4` | `assets/videos/climax/` |
| `film/videos/Vxx_*/out/Vxx_*.mp4` | `assets/videos/Vxx_*/Vxx_*.mp4` |
| `film/videos_add/Vxx_*/out/Vxx_*.mp4` | `assets/videos/Vxx_*/Vxx_*.mp4` |
| `film/assets/seq/`、`climax/assets/seq/` | `assets/seq/film/`、`assets/seq/climax/`（由 `node tools/prep_seq.mjs` 生成，不入库） |
| `film/render/`、`film/data.mjs`、`film/manifest.json` | `src/film/`、`src/film/render/` |
| `climax/`（源码） | `src/climax/` |
| `pv/src/audio_env.js` | `src/audio_env.js` |
| `upscale/` | `tools/upscale/` |
| `pv/film/out/*`、`pv/climax/out/*` | `out/`（不入库） |
| `pv/song.mp3`、`pv/bed.wav`、`pv/out/song_mono.pcm` | **已移除**（版权音频及其派生文件，不入库） |

> 注：修订记录中的 `pv/film/...`、`out/...` 等是当时工作目录的相对路径，不影响理解；
> 需要复现时以仓库根目录的 README 为准。
