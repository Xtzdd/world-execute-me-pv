# 视频子任务 V17_love_petals（v6 · 高潮后续升级）

**一句话**：俯拍奶油纸上的玫瑰粉墨晕、花瓣与金粉，缓慢飘落、旋转、晕开（8 秒，做 S39–S40 的动态底）

## 1. 这是什么
- 用途：接入成片 3:00.7–3:08.0（全局 180.68–188.05，S39 情书问卷 + S40 爱的代数式），作为整段动态底图；代码层的问答卡与公式仍然压在上面（卡片会留出四周，让花瓣/墨晕透出来）。
- 首帧：本文件夹的 `first_frame.jpg`（已备好，1920×1080：奶油纸 + 四角粉墨晕 + 花瓣 + 金粉，中央留白，无字无 HUD，**直接使用**）
- 时长：**8 秒**（成片取前约 7.4 秒）
- 消耗参考：≈ 436 分（54.43 分/秒 × 8s）

## 2. 参数（照抄，不要改）
| 参数 | 值 |
|---|---|
| 工具 | WorkBuddy 的 VideoGen（DeferExecuteTool → VideoGen） |
| model | `kling-video-v4.5-preview` |
| first_frame | 本文件夹 `first_frame.jpg` 的绝对路径 |
| prompt | 见下方 |
| duration | 8 |
| resolution | `1080P` |
| aspect_ratio | `16:9` |
| name | `V17_love_petals` |
| output_dir | 本文件夹 `out/` 的绝对路径 |

⚠️ **不要传 `generate_audio` 字段**；不要换模型、不要改时长和分辨率；只调用一次，明显崩坏才原样重试 1 次。

## 3. 提示词（英文，整段照抄）
```
Starting exactly from this overhead cream handmade paper with soft rose-pink watercolor blooms in the corners, scattered rose petals and fine golden dust: the rose petals drift, tumble and glide slowly across the paper as if carried by a gentle warm breeze, the pink ink stains slowly bloom and breathe outward in soft watercolor clouds, golden dust sparkles and swirls in warm sunlight, soft bokeh light, shallow depth of field, slow graceful overhead camera drift with a very slight push-in, romantic painterly printmaking mood, calm and luminous. The center of the paper stays mostly light and clean. No text, no letters, no watermark, no hands, no people, no other objects.
```

## 4. 动作要求
- 全片俯拍、只做很慢的推近/漂移；不要突然出现大手大脚的新物体。
- 花瓣与金粉集中在四周和边缘，中央区域始终较干净（成片会在上面压问答卡与公式）。
- 保持奶油纸底与玫粉色系，不要变暗、不要变成深色背景。

## 5. 验收
- 1920×1080、≥8 秒、首帧与 `first_frame.jpg` 一致、无字无水印。
- 回传：mp4 原样放本文件夹 `out/`（文件名 `V17_love_petals.mp4`），不要转码。
