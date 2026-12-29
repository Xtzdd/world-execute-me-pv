# 素材与文档许可 · NOTICE

本文件说明仓库内**非代码内容**的权利状态。**代码**（`src/`、`tools/` 下的程序与脚本）以
[`LICENSE`](./LICENSE)（MIT）授权。

## 1. 本项目原创的文档、任务书、渲染静帧

`docs/` 下的文档与任务书、`preview/` 下的分镜/静止画面、以及由本项目代码渲染输出的画面，
采用 **CC BY-NC 4.0（署名—非商业性使用 4.0 国际）** 授权：
<https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans>

- **署名**：转载、引用、二次分发时请注明出处（本仓库链接 / 作者名），并保留本声明与片中的声明页。
- **非商业**：不得用于商业广告、付费内容、商单、带货、付费二创分发等任何以营利为目的的用途。
- 二次传播请原样保留片头光敏性癫痫警示页与片尾声明页，请勿断章取义。

## 2. AI 生成素材（`assets/images/`、`assets/videos/`）

`assets/` 下的静帧与视频素材由以下生成式模型按本项目撰写的提示词生成，原文件保存在仓库中以便复现：

| 类别 | 模型 | 用途 |
|---|---|---|
| 静帧 | Nano Banana 3 | 18 张基础静帧 + 追加静帧（IM-13b–d / 14b–d / 15b–d / 16b–d / 19–22 / 23 / 31a–d） |
| 静帧 | MiniMax H3 Image | 高潮段 5 张底图（`assets/images/climax/plate_*.jpg`） |
| 视频 | Kling 4.5 Preview (`kling-video-v4.5-preview`, 1080P, 图生视频) | 正片 V01–V12、追加 V13–V17、高潮段 4 段（`assets/videos/climax/`） |

- 这些素材的生成、发布与再利用同时受相应生成平台服务条款约束；AI 生成内容在不同法域的版权状态
  尚不确定，本项目对其**不主张独占权利**，仅按 CC BY-NC 4.0 精神随项目一并开放（注明来源、非商业）。
- 视频素材自带模型生成的原生环境音轨（与片中音乐无关，成片未使用），仓库保留原文件未做裁剪。
- 本仓库**不包含**任何网站截图、他人作品画面或影视片段。

## 3. 音乐与歌词（重要）

- 原曲：**Mili《world.execute(me);》**（词曲、录音版权归 Mili 及其权利方所有）。
- **本仓库不包含原曲音频**（`song.mp3` / `*.wav` / `*.pcm` 等已列入 `.gitignore`），也不包含任何
  含有原曲的成片或预览视频。要构建带音乐的版本，请自行准备你**依法有权使用**的音频副本并放在本地
  `song.mp3`（或 `SONG=/path/to/your.mp3`）；该文件不会、也不应被提交到仓库。
- 本项目为非官方粉丝二创，**仅限个人、非商业**使用（参考官方同人二创指引）；不开放收益、商单。
- `docs/SCRIPT.md`、`src/film/data.mjs` 与镜头代码中引用/嵌入了歌曲的英文歌词文本，
  用于歌词对拍与字幕重现，**歌词的著作权归原作者所有**，不因本仓库的开源许可而改变。

## 4. 角色与第三方

- 「大肥鱼」（DeepSeek 蓝鲸）是对 **DeepSeek** 品牌形象的二次创作，**非官方**，不代表 DeepSeek 的意见或背书；
  相关商标/形象权归其权利人所有。
- 「world.execute(me);」原 PV（Bilibili `BV1ecywzxEMm`）的创意与视觉结构被致敬式重制，本项目与原作者、原 PV 作者
  无关联、未获其委托或背书。
- 本项目与 Mili、Google（Nano Banana）、MiniMax、快手（Kling）、DeepSeek 等公司均无合作或背书关系。

## 5. 字体与工具

- 画面字体使用系统自带字体：**Bahnschrift、Consolas、Georgia、Impact、微软雅黑（Microsoft YaHei）**，
  仓库不附带任何字体文件；如在无这些字体的系统上渲染，字形会回退到可用字体，版面可能略有差异。
- 依赖 / 工具：Node.js、`playwright-core`、`ffmpeg-static`、Real-ESRGAN (ncnn-vulkan) 等，各自遵循其原许可
  （见 `package.json` 与 `tools/upscale/README.md`）。Real-ESRGAN 可执行文件未随仓库分发，请自行下载。

## 6. 权利异议

本项目为非商业同人作品。若权利人认为任何内容侵犯其权利，请通过 Issue 联系，我们会尽快下架、
删除相关素材并调整相应镜头，不作争辩。
