# 视频子任务 V-03 — 双墨相融（V03_two_inks）

> 本文件夹是一个**独立子任务**，所需的一切都在这里；执行者用 WorkBuddy 完成，只生成 1 条视频。
> 如果你是被派单的朋友：按本文件的 1→4 步做即可，不需要看懂整部片子。

## 1. 任务一览

| 项 | 值 |
|---|---|
| 子任务编号 | **V-03** |
| 输出文件 | `out/V03_two_inks.mp4`（放在本文件夹 out/ 下） |
| 内容 | 双墨相融（4 秒） |
| 首帧图 | `first_frame.jpg`（16:9，来自图片任务书 **IM-03** · 双墨相融） |
| 生成模型 | **kling-video-v4.5-preview**（Kling 4.5 Preview） |
| 分辨率 / 画幅 | **1080P · 16:9**（实际输出 1920×1080，24fps，约 4.0s） |
| 预估消耗 | ≈ **218 分**（按 54.43 分/秒 × 4s；以工具返回的 credit 为准） |
| 成片用途 | S13「And we can unite / So deeply, so deeply」（歌曲 0:54.90–0:58.60，实际用 3.7s） |

## 2. 开始前检查

1. 本文件夹里有 `first_frame.jpg`。**若没有**：把图片任务书 IM-03 的成品图（`IM-03_two_inks.jpg`）复制进来并改名为 `first_frame.jpg`；实在没有就按附录 A 的提示词用 banana Pro 补一张（16:9、≥2K）。
2. 打开 WorkBuddy，把**本文件夹的绝对路径**告诉它，然后说：「按本文件夹 TASK.md 的说明执行 V-03 视频子任务；只调用一次 VideoGen 生成，不要改文件夹里其他文件。」
3. 如果你的 WorkBuddy 没有直接露出 VideoGen 工具：让 agent 用 ToolSearch 查找 `VideoGen`。

## 3. 只需要一步：调用 VideoGen

把下面参数交给 WorkBuddy（`<DIR>` = 本文件夹的绝对路径）：

| 参数 | 值 |
|---|---|
| `model` | `kling-video-v4.5-preview` |
| `first_frame` | `<DIR>/first_frame.jpg` |
| `prompt` | 下方第 4 节的提示词（整段原文，不要改写） |
| `duration` | `4` |
| `resolution` | `1080P` |
| `aspect_ratio` | `16:9` |
| `name` | `V03_two_inks` |
| `output_dir` | `<DIR>/out` |

**注意（必须照做）：**
- **不要传 `generate_audio`**，即使值写 `false` 也会直接报错（我们已踩过坑：报错信息是 “Model kling-video-v4.5-preview does not support generate_audio”，报错不扣分）。
- 不要改 `duration / resolution / model`（成片要 1080p 原生质量，后面统一超分到 4K；时长按入片窗口算好了）。
- 不要用文生视频（没有首帧）；不要加参考图/尾帧参数（本任务只用 first_frame）。
- 只生成 **1 次**。若不满意，**最多原样重试 1 次**（可以只微调提示词措辞，不许换模型/降分辨率/改时长）。

## 4. 提示词（整段复制）

```text
Macro shot: deep cobalt blue ink and ember orange ink keep flowing toward each other and swirl into soft braided clouds at the center, tendrils intertwining slowly, fine droplets drifting, gentle diffusion across the water. Slow push-in, calm and mesmerizing. No text, no watermark.
```

## 5. 动作与镜头要求（验收时对照）

两股墨在中央继续交织、扩散成更深的云团；动作缓慢连续；镜头轻推；不要突然变成混浊的紫黑色。

## 6. 验收清单（全部打勾才算完成）

- [ ] `out/V03_two_inks.mp4` 存在，1920×1080，时长约 4s（±0.15s，实测 4.04s 左右），可正常播放
- [ ] 第一帧与 `first_frame.jpg` 构图一致（开头不出现突然换景）
- [ ] **全程没有任何可见文字、字幕、logo、平台水印**（包括四角）；没有画中画、边框
- [ ] 画面稳定：主体 / 纸 / 玻璃 / 机器没有明显形变、融化、闪烁、抽帧；物体不凭空增减
- [ ] 动作符合第 5 节；主色调保持奶油白 / 钴蓝 / 橙红（V-10–V-12 为玫粉情书色）
- [ ] 若不合格：只原样重试 1 次；仍不合格的在回报里说明并附成片，不要连续烧额度
- [ ] **回报给我**：把 `out/V03_two_inks.mp4` 原文件（或整个文件夹）发回，并写上「实际消耗积分 = ______（VideoGen 返回的 credit）；重跑次数 = ______」

## 7. 常见问题

| 现象 | 处理 |
|---|---|
| 报错 `does not support generate_audio` | 把 `generate_audio` 字段整条删掉再调用（不扣分） |
| 模型列表里找不到 `kling-video-v4.5-preview` | 停下，告诉派单的人；**不要**自行换模型或降分辨率 |
| 输出变成 720P 或比例不对 | 检查是否传了 `resolution: "1080P"`、`aspect_ratio: "16:9"`；重试 1 次 |
| 生成出来有六角星/角标/文字 | 重试 1 次（仍是同一提示词）；再不行回报，不要自己裁切/涂抹 |

## 附录 A：首帧图（找不到 `first_frame.jpg` 时补生）

- 引擎：**banana Pro**，16:9，最高分辨率（4K 优先 / 至少 2K）
- 参考图（如有）：`refs/ref_ink.jpg`（在总素材包的 pv/film/images/refs/ 目录；本文件夹单独分发时忽略此项，纯文字提示词同样可用）
- 输出后存为 `first_frame.jpg` 放在本文件夹

```text
Fine-art macro photograph, 16:9 wide composition. Two ribbons of ink — deep cobalt blue from the left and ember orange from the right — flow into clear water and meet at the center, beginning to braid and bloom into soft layered clouds against a warm cream background. Fine tendrils curl outward, tiny droplets hang suspended, translucent depth in the middle. The meeting point sits slightly below center with calm clean cream space in the top corners. Soft even studio light, crisp high detail, paper-like grain. Limited palette: warm cream #F2EDE1, cobalt blue #3F5CFF, ember orange #FF5A2E, hints of ink black. Clean image, free of any lettering, numbers, logos, or watermark.
```

（验收：左蓝右橙、交汇在中央；背景是奶油白；没有变成紫黑色一团。）
