# 视频子任务 V14_trance（追加 · v2）

**一句话**：入定螺旋：螺旋缓慢旋转、光带流动、小鲸轻轻摆尾

## 1. 这是什么
- 用途：V14_trance（见 `../README.md` 表）
- 首帧：本文件夹的 `first_frame.jpg`（已备好：IM-23 成品 2720×1530 缩为 1920×1080，直接使用）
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
| name | `V14_trance` |
| output_dir | 本文件夹的 `out/` 绝对路径 |

⚠️ **不要传 `generate_audio` 字段**（即使写 false 也会报错，但不扣分）。
⚠️ 不要换模型、不要降分辨率、不要改时长；**只调用一次**，失败或明显崩坏才原样重试 1 次。

## 3. 提示词（英文，整段照抄）
```
The round blue whale floats calmly at the center of the swirling cobalt spiral vortex, the spiral slowly rotates and drifts outward, glowing cyan and pale pink light trails flow around it, tiny stars and paper confetti drift upward, the whale's tail sways gently, slow push-in, dreamy hypnotic rhythm, no text, no watermark.
```

## 4. 动作要求
- 主体保持在画面中、不要变形/多出肢体/多出其它动物；镜头只做很慢的推近，不要切换、不要剧烈抖动。
- 画面里不要出现任何文字、字幕、logo、水印或 UI。
- 首帧的色调（墨蓝/钴蓝夜空底 + 青蓝与淡粉光带）要保持稳定，不要整体变色，也不要把背景变亮成白天。

## 5. 验收
- 1920×1080、≥4 秒、无文字水印、首帧与 `first_frame.jpg` 构图一致。
- 回传：把 mp4 原样放进本文件夹的 `out/`（文件名 `V14_trance.mp4`），不要转码。

## 6. 首帧补生（仅当 first_frame.jpg 缺失时）
用 ImageGen（或 banana）按 `../../images/TASKBOOK_ADD.md` 里 IM-23 的提示词生成 16:9 图，存成 `first_frame.jpg` 再执行第 2 节。
参考图：`../../images/refs/ref_IM-23_trance.jpg`（1920×1080，S24 旋涡的配色与结构，不含文字）；若想锁定小鲸造型，可再加 `../../images/out/add/IM-19_serve_tea.jpg` 作第二张参考。
