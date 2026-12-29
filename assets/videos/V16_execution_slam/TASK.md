# 视频子任务 V16_execution_slam（v6 · 高潮后续升级）

**一句话**：黑压杆抬起，一枚巨大的红色 EXECUTION 橡皮章从上砸下，红墨飞溅、纸面回弹（4 秒）

## 1. 这是什么
- 用途：接入成片 2:52.0–2:53.3（全局 171.93–173.31，S36「I WILL RUN THE EXECUTION」），替换现在只有几何压杆的代码段。
- 首帧：本文件夹的 `first_frame.jpg`（已备好，1920×1080：奶油纸 + 黑色压杆写着 I WILL RUN THE EXECUTION，无 HUD / 无字幕，**直接使用**）
- 时长：**4 秒**（成片取 1.4–1.8 秒左右，其余留作挑段）
- 消耗参考：≈ 218 分（54.43 分/秒 × 4s）

## 2. 参数（照抄，不要改）
| 参数 | 值 |
|---|---|
| 工具 | WorkBuddy 的 VideoGen（DeferExecuteTool → VideoGen） |
| model | `kling-video-v4.5-preview` |
| first_frame | 本文件夹 `first_frame.jpg` 的绝对路径 |
| prompt | 见下方 |
| duration | 4 |
| resolution | `1080P` |
| aspect_ratio | `16:9` |
| name | `V16_execution_slam` |
| output_dir | 本文件夹 `out/` 的绝对路径 |

⚠️ **不要传 `generate_audio` 字段**；不要换模型、不要改时长和分辨率；只调用一次，明显崩坏才原样重试 1 次。

## 3. 提示词（英文，整段照抄）
```
Starting exactly from this overhead cream paper with the black press bar reading I WILL RUN THE EXECUTION on a vertical black shaft: within the first second the black bar lifts up and out of the way, and a huge red rectangular rubber stamp reading EXECUTION descends fast and slams down onto the center of the paper with a heavy thud, red ink droplets splattering outward, the paper rippling and bouncing slightly, tiny paper fibers and dust jumping, a brief light camera shake, then everything settles with the crisp red EXECUTION stamp impression pressed on the paper, warm print-shop light, handmade cream paper texture, cobalt blue and vermilion red and black ink only, graphic printmaking style, crisp punchy motion, locked overhead camera, no watermark, no subtitles, no hands, no people, no extra text.
```

## 4. 动作要求
- 开头 0.8–1.2s 内完成“压杆抬走 + 红章砸下 + 墨点飞溅”，后面保持盖好的红章并轻微呼吸，方便只剪前 1.5 秒。
- 全程俯拍、不换机位；纸面配色和首帧一致；不出现手、人、其它动物。
- 印章上的 EXECUTION 尽量清楚；如果略糊可接受（成片只看冲击力）。

## 5. 验收
- 1920×1080、≥4 秒、首帧与 `first_frame.jpg` 一致、无字幕水印。
- 回传：mp4 原样放本文件夹 `out/`（文件名 `V16_execution_slam.mp4`），不要转码。
