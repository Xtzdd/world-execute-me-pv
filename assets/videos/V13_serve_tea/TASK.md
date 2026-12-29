# 视频子任务 V13_serve_tea（追加 · v2）

**一句话**：端茶照片：小鲸把托盘举向镜头，热气升起，眨眼微笑

## 1. 这是什么
- 用途：V13_serve_tea（见 `../README.md` 表）
- 首帧：本文件夹的 `first_frame.jpg`（已备好：由 IM-19 成品裁成 1920×1080，直接使用）
- 时长：**4 秒**（1080P、16:9、24fps 输出）
- 消耗参考：≈ 218 分（54.43 分/秒 × 4s）

## 2. 参数（照抄，不要改）
| 参数 | 值 |
|---|---|
| 工具 | WorkBuddy 的 VideoGen（DeferExecuteTool → VideoGen） |
| model | `kling-video-v4.5-preview` |
| first_frame | 本文件夹的 `first_frame.jpg` 的绝对路径 |
| prompt | 见下方 |
| duration | 4 |
| resolution | `1080P` |
| aspect_ratio | `16:9` |
| name | `V13_serve_tea` |
| output_dir | 本文件夹的 `out/` 绝对路径 |

⚠️ **不要传 `generate_audio` 字段**（即使写 false 也会报错，但不扣分）。
⚠️ 不要换模型、不要降分辨率、不要改时长；**只调用一次**，失败或明显崩坏才原样重试 1 次。

## 3. 提示词（英文，整段照抄）
```
The chubby round blue whale gently lifts a small wooden tray with a steaming white teacup on its head toward the camera, steam curling upward, it blinks slowly and smiles, the teacup wobbles slightly, soft window light shifts across the cream wall, slow push-in, cozy and warm, steady motion, no text, no watermark.
```

## 4. 动作要求
- 主体保持在画面中、不要变形/多出肢体/多出其它动物；镜头只做很慢的推近，不要切换、不要剧烈抖动。
- 画面里不要出现任何文字、字幕、logo、水印或 UI。
- 首帧的颜色（奶油底 + 钴蓝鲸）要保持稳定，不要整体变色。

## 5. 验收
- 1920×1080、≥4 秒、无文字水印、首帧与 `first_frame.jpg` 构图一致。
- 回传：把 mp4 原样放进本文件夹的 `out/`（文件名 `V13_serve_tea.mp4`），不要转码。

## 6. 首帧补生（仅当 first_frame.jpg 缺失时）
用 ImageGen（或 banana）按 `../../images/TASKBOOK_ADD.md` 里 IM-19 的提示词生成 16:9 图，存成 `first_frame.jpg` 再执行第 2 节。
