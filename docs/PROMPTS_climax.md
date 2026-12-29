# AI 素材提示词与生成参数

> **归档说明**：本文写于 climax 段制作期间。文中 `assets/raw/*.jpg|mp4` 现对应仓库的 `assets/images/climax/` 与 `assets/videos/climax/`；拆帧后的 `assets/seq/<name>/` 现为 `assets/seq/climax/<name>/`（由 `node tools/prep_seq.mjs` 生成）。

生成工具：WorkBuddy 的 ImageGen / VideoGen 工具。

## 静帧（MiniMax H3 Image，2K，16:9，2048×1152）

### plate_whale_moon.jpg →鲸跃（RUN 02；同时是 RUN 04 热成像与 eye/nuke 的构图参照）
> Cinematic ultra-wide shot at night: a colossal blue whale breaches out of a dark ink-black ocean, its body arcing high above the water toward a huge pale cream full moon in the upper right; luminous cobalt-blue water cascades from its flanks in long strands; scattered glowing droplets and cold mist; deep navy-black sky with faint stars and thin clouds; restrained palette of ink black, deep cobalt blue, pale cream and silver; dramatic rim light along the whale's back, high contrast, volumetric light, fine film grain, painterly realism, epic sense of scale, negative space in the upper left third for typography. No text, no logos, no ships, no people, no birds, no watermark.

### plate_light_wave.jpg → 光浪（RUN 06）
> Cinematic ultra-wide shot: a towering wall of luminous cobalt-blue seawater rises out of a black ocean like a slow tsunami, its crest glowing white and cyan, spray turning into drifting sparks of light; a tiny calm silhouette of a round whale floating in the lower center facing the wave; ink-black sky with heavy clouds parted by a single vertical shaft of cold white light; palette of ink black, deep cobalt blue, pale cream, and a thin ember-orange glow along the horizon; high contrast, volumetric light, fine film grain, painterly realism, epic scale, centered composition. No text, no logos, no people, no watermark.

### plate_nuke.jpg → 海面核爆（BLAST）
> Cinematic wide shot of an immense luminous detonation blooming over a black ocean horizon: a colossal mushroom-shaped column of cloud and plasma, brilliant cold white-blue core, glowing cobalt-blue outer clouds with ember-orange rim light, a vast circular shockwave ring spreading flat across the dark water, streaks of light and drifting embers; viewed from far away, centered low on the horizon, vast dark sky above; palette of ink black, deep cobalt blue, brilliant white and warm ember orange accents; photorealistic volumetric clouds, high dynamic range, film grain, epic scale, no city, no people, no vehicles, no text, no logos, no watermark.

### plate_eye.jpg → 瞳孔（HOLD）
> Extreme close-up of a gentle blue whale's eye at night, glossy dark pupil reflecting a tiny bright bloom of white-blue light, deep cobalt iris, wet skin texture with cool rim light, shallow depth of field, ink-black and deep blue palette, tiny ember-orange sparks in the reflection, cinematic, photorealistic, centered eye, quiet and emotional, no text, no watermark.

### plate_ink.jpg → 蓝墨（备选，未使用）
> Fine art macro photograph of deep cobalt blue ink blooming in clear water against a warm cream paper-white background, billowing clouds and fine curling tendrils, a few ember-orange threads, high detail, crisp contrast, minimal, centered swirl, generous cream negative space around the edges, print-like, no text, no watermark.

## 视频（Kling 4.5 Preview，1080P，16:9，图生视频＝首帧；输入为上面的静帧）

| 输出 | 时长 | 提示词 |
|---|---|---|
| nuke | 8s | Slow push-in cinematic shot: the luminous mushroom cloud boils and expands upward, clouds churn, the shockwave ring races outward across the dark sea, glowing embers and sparks drift upward, heat shimmer, slight camera shake on the blast, ultra high contrast, no text, no watermark. |
| whale_moon | 8s | The colossal whale arcs slowly forward through the night air toward the moon, water cascades off its body in long flowing strands and drifting mist, ocean waves swell gently, thin clouds drift past the moon, slow cinematic push-in, epic and calm, no text, no watermark. |
| wave | 8s | The towering luminous wave curls and surges forward, spray and glowing sparks drift through the air, the shaft of cold white light above intensifies, the tiny whale bobs calmly on the dark water, slow cinematic push-in, painterly, epic, no text, no watermark. |
| eye | 6s | Extreme close-up: the whale's pupil slowly dilates as a bright white-blue point of light grows inside the reflection, tiny ember sparks brighten, a subtle blink and a tiny eye movement, slow zoom in, quiet tense mood, no text, no watermark. |

## 落盘与使用

- 生成文件：`assets/raw/*.jpg`、`assets/raw/*.mp4`（保留原始）。
- 拆帧：`ffmpeg -i raw/<name>.mp4 -an -q:v 2 -start_number 0 assets/seq/<dir>/f_%04d.jpg`（24fps，1920×1080；`eye` 145 帧，其余 193 帧）。
- 用到的源时间窗口：whale_moon `0.20–2.25s`，wave `0.00–2.10s`，eye `0.00–0.85s`，nuke `0.06–0.86s`。
- 水印说明：四段视频与五张静帧输出均无可见水印/角标，未做任何裁切或涂抹；画面角落的“标记”均为代码绘制的裁切标记、HUD 与印章。
