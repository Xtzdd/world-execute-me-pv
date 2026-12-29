# 视频子任务 V15_whale_to_stamps（v6 · 高潮后段 · 优先做这一条）

**一句话**：小鲸从余烬中央冒出来 → 48 枚 EXECUTION 红章一波波砸满纸面 → 旋入中心 → 收束成唯一一枚大章（8 秒）

## 1. 这是什么
- 用途：接入成片 2:42.2–2:49.6（全局 162.23–169.63），替代现在偏单薄的 S33 余波 + S34 四十八印章两段。
- 首帧：本文件夹的 `first_frame.jpg`（已备好，1920×1080：奶油纸 + 中心小鲸 + 淡余烬，无字无 HUD，**直接使用**）
- 时长：**8 秒**（成片只取前约 7.4 秒，8s 余量方便剪掉尾部不稳定帧）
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
| name | `V15_whale_to_stamps` |
| output_dir | 本文件夹 `out/` 的绝对路径 |

⚠️ **不要传 `generate_audio` 字段**（写 false 也会报错，但不扣分）。
⚠️ 不要换模型、不要降分辨率、不要改时长；只调用一次，失败或明显崩坏才原样重试 1 次。

## 3. 提示词（英文，整段照抄）
```
Starting exactly from this overhead cream paper with the small round blue whale mascot sitting in the center: the faint embers fade away and the little whale blinks. Then bold red rectangular rubber-stamp impressions reading "EXECUTION" begin to slam down onto the paper in rhythmic waves, one after another, quickly filling the page with a dense orderly grid of forty-eight red stamps like a printing press run, sharp and punchy. Then the red stamps lift off the paper and swirl into a spinning spiral vortex, accelerating toward the center, and finally all forty-eight stamps collapse and merge into one single large crisp red EXECUTION seal in the center of the paper. Paper dust settles and the little blue whale peeks out beside the final seal. Locked overhead camera, handmade cream paper texture, cobalt blue, vermilion red and black ink only, graphic printmaking style, crisp rhythmic motion, smooth transitions, no watermark, no subtitles, no extra characters, no other animals.
```

## 4. 动作要求（按秒）
- 0–1s：余烬散掉，小鲸居中眨眼/轻摆；纸面保持干净。
- 1–4s：红章成排成列地砸下（先快后密），最后铺满成 6×8 的 48 枚网格；每一波要有“砸下—回弹”的节奏。
- 4–6s：48 枚章离纸、旋成漩涡并向中心收拢；速度越来越快。
- 6–8s：全部并成中央一枚大章，纸面恢复整洁；鲸在章旁探头。
- 全程俯拍、不换机位、不出现手/人/别的动物；背景始终是同一张奶油纸。

## 5. 验收
- 1920×1080、≥8 秒、首帧与 `first_frame.jpg` 构图一致、无字幕水印。
- 若章上的字偶有糊/变形，只要整体读作“红章砸满→收束”即可接受，成片会再叠代码层字幕。
- 回传：把 mp4 原样放进本文件夹 `out/`（文件名 `V15_whale_to_stamps.mp4`），不要转码。

## 6. 回传后怎么用
整段作为 S33+S34 的底片（162.23–169.63，取前 7.37s），代码层只叠歌词、HUD 与少量收尾纸屑；现在 S33/S34 的代码版留作兜底。
