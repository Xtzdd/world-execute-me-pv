# 视频子任务 V-06 — 擦除（V06_erased_whale）

> 本文件夹是一个**独立子任务**，所需的一切都在这里；执行者用 WorkBuddy 完成，只生成 1 条视频。
> 如果你是被派单的朋友：按本文件的 1→4 步做即可，不需要看懂整部片子。

## 1. 任务一览

| 项 | 值 |
|---|---|
| 子任务编号 | **V-06** |
| 输出文件 | `out/V06_erased_whale.mp4`（放在本文件夹 out/ 下） |
| 内容 | 擦除（5 秒） |
| 首帧图 | `first_frame.jpg`（16:9，来自图片任务书 **IM-06** · 被擦掉一半的小鲸） |
| 生成模型 | **kling-video-v4.5-preview**（Kling 4.5 Preview） |
| 分辨率 / 画幅 | **1080P · 16:9**（实际输出 1920×1080，24fps，约 5.0s） |
| 预估消耗 | ≈ **272 分**（按 54.43 分/秒 × 5s；以工具返回的 credit 为准） |
| 成片用途 | S28「Erase all the pointless fragments」（歌曲 1:59.85–2:04.65，实际用 4.8s） |

## 2. 开始前检查

1. 本文件夹里有 `first_frame.jpg`。**若没有**：把图片任务书 IM-06 的成品图（`IM-06_erased_whale.jpg`）复制进来并改名为 `first_frame.jpg`；实在没有就按附录 A 的提示词用 banana Pro 补一张（16:9、≥2K）。
2. 打开 WorkBuddy，把**本文件夹的绝对路径**告诉它，然后说：「按本文件夹 TASK.md 的说明执行 V-06 视频子任务；只调用一次 VideoGen 生成，不要改文件夹里其他文件。」
3. 如果你的 WorkBuddy 没有直接露出 VideoGen 工具：让 agent 用 ToolSearch 查找 `VideoGen`。

## 3. 只需要一步：调用 VideoGen

把下面参数交给 WorkBuddy（`<DIR>` = 本文件夹的绝对路径）：

| 参数 | 值 |
|---|---|
| `model` | `kling-video-v4.5-preview` |
| `first_frame` | `<DIR>/first_frame.jpg` |
| `prompt` | 下方第 4 节的提示词（整段原文，不要改写） |
| `duration` | `5` |
| `resolution` | `1080P` |
| `aspect_ratio` | `16:9` |
| `name` | `V06_erased_whale` |
| `output_dir` | `<DIR>/out` |

**注意（必须照做）：**
- **不要传 `generate_audio`**，即使值写 `false` 也会直接报错（我们已踩过坑：报错信息是 “Model kling-video-v4.5-preview does not support generate_audio”，报错不扣分）。
- 不要改 `duration / resolution / model`（成片要 1080p 原生质量，后面统一超分到 4K；时长按入片窗口算好了）。
- 不要用文生视频（没有首帧）；不要加参考图/尾帧参数（本任务只用 first_frame）。
- 只生成 **1 次**。若不满意，**最多原样重试 1 次**（可以只微调提示词措辞，不许换模型/降分辨率/改时长）。

## 4. 提示词（整段复制）

```text
The white eraser glides slowly from right to left across the paper, wiping away more of the blue print; eraser crumbs gather and fine blue dust lifts and drifts through the side light; the erased area returns to clean cream paper, while the whale's round face and dot eye stay visible at the end. Subtle studio macro focus, gentle motion. No text, no watermark.
```

## 5. 动作与镜头要求（验收时对照）

橡皮缓慢匀速从右往左擦，蓝色网点被抹成干净的奶油纸；碎屑堆积、蓝色粉尘在侧光中飘起；结尾小鲸的脸和眼睛仍完整留在左侧。

## 6. 验收清单（全部打勾才算完成）

- [ ] `out/V06_erased_whale.mp4` 存在，1920×1080，时长约 5s（±0.15s，实测 5.04s 左右），可正常播放
- [ ] 第一帧与 `first_frame.jpg` 构图一致（开头不出现突然换景）
- [ ] **全程没有任何可见文字、字幕、logo、平台水印**（包括四角）；没有画中画、边框
- [ ] 画面稳定：主体 / 纸 / 玻璃 / 机器没有明显形变、融化、闪烁、抽帧；物体不凭空增减
- [ ] 动作符合第 5 节；主色调保持奶油白 / 钴蓝 / 橙红（V-10–V-12 为玫粉情书色）
- [ ] 若不合格：只原样重试 1 次；仍不合格的在回报里说明并附成片，不要连续烧额度
- [ ] **回报给我**：把 `out/V06_erased_whale.mp4` 原文件（或整个文件夹）发回，并写上「实际消耗积分 = ______（VideoGen 返回的 credit）；重跑次数 = ______」

## 7. 常见问题

| 现象 | 处理 |
|---|---|
| 报错 `does not support generate_audio` | 把 `generate_audio` 字段整条删掉再调用（不扣分） |
| 模型列表里找不到 `kling-video-v4.5-preview` | 停下，告诉派单的人；**不要**自行换模型或降分辨率 |
| 输出变成 720P 或比例不对 | 检查是否传了 `resolution: "1080P"`、`aspect_ratio: "16:9"`；重试 1 次 |
| 生成出来有六角星/角标/文字 | 重试 1 次（仍是同一提示词）；再不行回报，不要自己裁切/涂抹 |

## 附录 A：首帧图（找不到 `first_frame.jpg` 时补生）

- 引擎：**banana Pro**，16:9，最高分辨率（4K 优先 / 至少 2K）
- 参考图（如有）：`refs/ref_mascot.jpg`（在总素材包的 pv/film/images/refs/ 目录；本文件夹单独分发时忽略此项，纯文字提示词同样可用）
- 输出后存为 `first_frame.jpg` 放在本文件夹

```text
Studio macro photograph, 16:9 wide composition, photorealistic. A warm cream paper sheet lies on a pale wooden table, showing a cobalt-blue halftone print of a small round chubby blue whale character (matching the attached character reference). The right part of the print has been wiped away: a white rubber eraser rests at the lower right with blue-tinted crumbs and shavings scattered around, fine blue dust drifting in the soft side light, the erased area fading into clean cream paper. The whale's round face and dot eye remain visible on the left. Blank cream paper space across the upper area. Shallow depth of field, film grain, palette cream, cobalt blue, ink black, tiny ember accents. Clean image, free of any lettering, numbers, logos, or watermark.
```

（验收：右半被擦、左半脸还完整；橡皮与碎屑可见；上方留白给排版。）
