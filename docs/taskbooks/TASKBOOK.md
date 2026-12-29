# 图片素材任务书 —— banana Pro · 18 张（《world.execute(me);》PROOF EDITION）

> **归档说明**：本文件为制作过程中的原始生图任务书，提示词原文保留。文中 `out/add/`、`images/out/`、`images/refs/`、`images/whale_refs/` 等路径现对应仓库的 `assets/images/add/`、`assets/images/stills/`、`assets/images/refs/`、`assets/images/whale/`；部分落选候选图未纳入仓库。

> 给生成者（你）：本文件里 18 段提示词可直接复制到 **banana Pro** 生成。所有图最终都会成为 1080p60 成片里的「底片 / 首帧」；成片排版（标题、HUD、中文小注、印章）全部由代码叠加，所以**图片里不要出现任何文字、数字、标志、水印**。

## 0. 通用设置（每张都一样）

| 项 | 要求 |
|---|---|
| 引擎 | **banana Pro**（Nano Banana Pro / Gemini 3 Pro Image） |
| 画幅 | **16:9**（在 UI 里锁定 16:9；提示词里也写了 16:9 wide composition） |
| 分辨率 | **4K 优先**（4096×2304 或 5504×3096）；渠道只给到 2K 也可以（≥2048 长边）；不要低于 2K |
| 输出格式 | JPG 或 PNG 均可，**不要二次压缩 / 不要裁切 / 不要加边框** |
| 张数 | 每段提示词生成 **1 张**即可；可以抽 2–3 次挑最好的一张（图片便宜，挑到满意的为止） |
| 负向提示词 | **没有负向词功能** → 所有「不要 X」都写在了每段正向提示词的末尾（如 `Clean image, free of any lettering, numbers, logos, or watermark.`），整段照抄即可，**不要删掉末尾那句** |
| 参考图 | 每张标了「参考图」（在 `images/refs/`）。banana Pro 支持参考图时，**只附标注的那 1–2 张**，并告诉模型「参考图用于角色/配色/质感，不要照抄构图」；不支持参考图时，直接纯文字提示词即可（提示词本身已自足） |
| 文字 | 全程不要让模型写任何字。若某一版莫名其妙出现字母/标题，先重抽一次；重抽不行就在提示词最前面加一句 `The image must contain no words, letters, or numbers at all.` |

### 参考图对照（images/refs/）

| 文件 | 是什么 | 用在哪 |
|---|---|---|
| `ref_mascot.jpg` | 从 climax 成片截出的**大肥鱼角色参考**（圆胖蓝鲸、点眼、腮红、粗描边；忽略背后的蓝色圆与网点） | 所有出现小鲸的图：IM-04/06/08/11/12/13/14/15/17/18 |
| `ref_print_poster.jpg` | climax R1 纸面海报（奶油纸、钴蓝、橙红章、版式气质） | 印刷质感 / 纸色参考 |
| `ref_blueprint.jpg` | climax R3 蓝图 | 版式 / 设计语言参考（不是本次直接素材） |
| `ref_nightsea_whale.jpg` | climax 夜海巨鲸底图（写实电影感） | IM-02（仅色调）、IM-04（球内夜海）、IM-11（海面/月亮）、IM-16（鲸与夜海） |
| `ref_lightwave.jpg` / `ref_nuke.jpg` / `ref_eye_hold.jpg` | climax 其它 AI 底片 | 仅作风格锚点备查 |
| `ref_ink.jpg` | climax 的蓝墨在奶油纸上晕开（未使用的那张） | IM-01 / IM-03 / IM-10（墨的质感，IM-10 只参考质感、颜色换粉） |
| `ref_misregister.jpg` / `ref_blast.jpg` | climax 撕裂 / 核爆瞬间 | 仅作风格锚点备查 |

### 统一画风（写进每张图里的隐形锚点）

- **写实电影底片**（IM-01–IM-12）：像电影剧照，体积光、浅景深、细颗粒，钴蓝 `#3F5CFF` + 墨黑 `#0A0C12` + 奶油白 `#F2EDE1` + 少量橙红 `#FF5A2E`。
- **印刷图版**（IM-13–IM-18）：复古平版印刷 / 石版画，平涂专色 + 半调网点 + 轻微套印错位 + 纸纹，暖奶白纸底，钴蓝、橙红、墨黑；IM-13/14/15 是复古图版，IM-16 是「版画 + 电影感」混合。
- **情书版**（IM-10/11/12 与玫粉相关）：把橙红换成玫粉 `#FF7FA3` / 桃 `#FFB38A`，气质暖、软、安静。

### 生成顺序建议（先锚定风格，再批量）

1. 先抽 **IM-01、IM-02、IM-16、IM-11** 各 1–2 版——它们分别代表「墨的写实」「印厂」「神性光环」「粉色黄昏海」四种难度；满意后将满意的图当额外参考（可选）。
2. 再抽 12 张视频首帧（IM-01–IM-12），尤其是带角色一致性的 IM-04、IM-06、IM-11、IM-12。
3. 最后抽 6 张静帧（IM-13–IM-18）——它们是复古图版系列，建议连续会话里一起抽，风格更统一。
4. **回收**：全部按 `IM-xx_文件名.jpg` 放到 `pv/film/images/out/`，然后回传。

---

## 1. 逐张任务

### IM-01 · 墨醒（片名底）（V-01 首帧）

- **输出文件**：`images/out/IM-01_ink_bloom_title.jpg`
- **用途**：S02 片名底图；V-01 首帧
- **参考图**：ref_ink.jpg（见 images/refs/）
- **验收要点**：左上 1/3 干净可放大标题；墨色是钴蓝而非紫色；无任何文字/水印。

提示词（整段复制，含末尾「无文字」句）：

```text
Fine-art macro photograph, 16:9 wide composition. Deep cobalt blue ink blooms and swirls in clear water over a warm cream paper-white background, forming a large billowing cloud slightly right of center with fine curling tendrils drifting toward the lower left; a few thin threads of ember orange weave through the ink, and tiny droplets hang in the water. The upper-left third stays clean warm cream as open negative space. Soft studio light from above, crisp high detail, delicate paper grain, calm poster-print feel. Limited palette: warm cream #F2EDE1, deep cobalt blue #3F5CFF, ink black #0A0C12, small ember orange #FF5A2E accents. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-02 · 夜里的印刷车间（V-02 首帧）

- **输出文件**：`images/out/IM-02_press_room.jpg`
- **用途**：S03 片名·印厂；V-02 首帧
- **参考图**：ref_nightsea_whale.jpg（只参考色调与颗粒）（见 images/refs/）
- **验收要点**：机器在右侧 2/3，左上留暗部；无人物；纸上/墙上无字；油墨是钴蓝。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic film still, 16:9 wide composition, photorealistic. Inside an old letterpress print workshop at night: a heavy cast-iron printing press with big rollers coated in glossy cobalt blue ink stands in the right two-thirds of the frame; warm cream paper sheets feed through the press and stack on a wooden table, a single warm desk lamp glows on the left, soft haze and dust motes drift through a shaft of light. The upper-left area is calm dark negative space. Deep ink-black shadows; palette of ink black, cobalt blue, warm cream, with ember-orange lamp glow. Shot on 35mm film, fine grain, shallow depth of field, empty room. Clean image, free of any lettering, numbers, typography, logos, or watermark.
```

### IM-03 · 双墨相融（V-03 首帧）

- **输出文件**：`images/out/IM-03_two_inks.jpg`
- **用途**：S13「And we can unite / So deeply」；V-03 首帧
- **参考图**：ref_ink.jpg（见 images/refs/）
- **验收要点**：左蓝右橙、交汇在中央；背景是奶油白；没有变成紫黑色一团。

提示词（整段复制，含末尾「无文字」句）：

```text
Fine-art macro photograph, 16:9 wide composition. Two ribbons of ink — deep cobalt blue from the left and ember orange from the right — flow into clear water and meet at the center, beginning to braid and bloom into soft layered clouds against a warm cream background. Fine tendrils curl outward, tiny droplets hang suspended, translucent depth in the middle. The meeting point sits slightly below center with calm clean cream space in the top corners. Soft even studio light, crisp high detail, paper-like grain. Limited palette: warm cream #F2EDE1, cobalt blue #3F5CFF, ember orange #FF5A2E, hints of ink black. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-04 · 玻璃球里的世界（V-04 首帧）

- **输出文件**：`images/out/IM-04_whale_in_sim.jpg`
- **用途**：S14「Give you all the simulations / Be your only satisfaction」；V-04 首帧
- **参考图**：ref_mascot.jpg、ref_nightsea_whale.jpg（只参考球内夜海氛围）（见 images/refs/）
- **验收要点**：角色和参考图是同一只圆胖鲸；玻璃球完整；球内夜海+月亮；无文字。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic film still, 16:9 wide composition, photorealistic. A small round chubby blue whale character (matching the attached character reference: smooth round body, tiny dot eye, small gentle smile, short tail fluke, thick ink-black outline, flat cobalt blue with a soft lighter highlight on top) floats inside a large crystal-clear glass bell jar on a cream tabletop. Inside the dome is a miniature night-sea world: dark starry sky, a pale cream moon, a tiny calm sea. Delicate cobalt light rings and fine grid lines glow on the glass. Outside the dome, the studio backdrop is warm cream with soft shadows. The dome sits slightly right of center, leaving calm space on the left; eye-level camera. Cinematic light, dust motes, subtle film grain, palette warm cream, cobalt blue, ink black, ember accents. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-05 · 被风掀起的纸页（V-05 首帧）

- **输出文件**：`images/out/IM-05_paper_sheets.jpg`
- **用途**：S27「You have left ×5」；V-05 首帧
- **参考图**：ref_print_poster.jpg（只参考纸色与网点纸感）（见 images/refs/）
- **验收要点**：纸页是奶油白、掀起向右上；有纸张翻卷的动态；没有任何字。

提示词（整段复制，含末尾「无文字」句）：

```text
Studio photograph, 16:9 wide composition, photorealistic. Several warm cream paper sheets on a wooden table are caught by a gentle gust of wind: the top sheets curl up and tumble toward the upper right, a few edges softly motion-blurred, soft shadows sliding across the table. One sheet carries a plain cobalt-blue halftone wave band with no writing. Warm side light, calm cream backdrop, shallow depth of field, fine film grain. Palette: warm cream #F2EDE1, cobalt blue #3F5CFF, ink black shadows, faint ember-orange warm edge. Clean image, free of any lettering, numbers, typography, logos, or watermark.
```

### IM-06 · 被擦掉一半的小鲸（V-06 首帧）

- **输出文件**：`images/out/IM-06_erased_whale.jpg`
- **用途**：S28「Erase all the pointless fragments」；V-06 首帧
- **参考图**：ref_mascot.jpg（见 images/refs/）
- **验收要点**：右半被擦、左半脸还完整；橡皮与碎屑可见；上方留白给排版。

提示词（整段复制，含末尾「无文字」句）：

```text
Studio macro photograph, 16:9 wide composition, photorealistic. A warm cream paper sheet lies on a pale wooden table, showing a cobalt-blue halftone print of a small round chubby blue whale character (matching the attached character reference). The right part of the print has been wiped away: a white rubber eraser rests at the lower right with blue-tinted crumbs and shavings scattered around, fine blue dust drifting in the soft side light, the erased area fading into clean cream paper. The whale's round face and dot eye remain visible on the left. Blank cream paper space across the upper area. Shallow depth of field, film grain, palette cream, cobalt blue, ink black, tiny ember accents. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-07 · 过载的印厂（V-07 首帧）

- **输出文件**：`images/out/IM-07_press_overload.jpg`
- **用途**：S31 过载 BUILD；V-07 首帧
- **参考图**：无（纯文字即可）
- **验收要点**：印机右侧 2/3、急转、漫天纸页、橙红警示灯；无文字。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic film still, 16:9 wide composition, photorealistic. A vintage cast-iron printing press runs at high speed: heavy rollers spin, dozens of warm cream paper sheets fly and flutter through the air around the machine, a round warning lamp on top glows bright ember red-orange, cobalt ink splashes glint on the floor, steam and heat haze rise. Dramatic low angle, machine filling the right two-thirds, hot ember light cutting through deep ink-black shadows, sharp paper edges, a few sheets softly motion-blurred. Palette: ink black, cobalt blue, warm cream, ember red-orange. Fine film grain, epic chaotic energy, no people. Clean image, free of any lettering, numbers, typography, logos, or watermark.
```

### IM-08 · 烧焦边缘的印张（V-08 首帧）

- **输出文件**：`images/out/IM-08_scorched_print.jpg`
- **用途**：S35「If I can have you back」；V-08 首帧
- **参考图**：ref_mascot.jpg（见 images/refs/）
- **验收要点**：纸有焦边和余烬、中央鲸鱼还在、深色背景；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic macro photograph, 16:9 wide composition, photorealistic. A warm cream printed sheet rests on a dark heat-proof surface; its outer edges are charred black and glow with small ember-orange sparks, thin grey smoke curling upward. In the middle of the sheet a cobalt-blue halftone print of a small round chubby blue whale character is still visible, partially eaten by the burn at the edges. Ash flakes lift slowly, a few glowing embers sit on the burn line. Dark ink-black background, shallow depth of field, warm ember rim light against cold blue print, fine film grain. Palette: ink black, warm cream, cobalt blue, ember orange. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-09 · 首尾相接的纸环（V-09 首帧）

- **输出文件**：`images/out/IM-09_paper_loop.jpg`
- **用途**：S37「Though we are trapped / We are trapped, ah」；V-09 首帧
- **参考图**：ref_print_poster.jpg（只参考蓝白网点纸感）（见 images/refs/）
- **验收要点**：纸带是真的首尾相接成环、背景纯墨黑、环上图案无文字。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic still, 16:9 wide composition, photorealistic paper texture. A long continuous strip of warm cream printed paper curls and twists in mid-air into a perfect circular loop against a deep ink-black void, forming a closed ring. Along the strip run repeating cobalt-blue halftone wave bands and small simplified whale silhouettes (pictorial motifs only). Cool rim light traces the paper edges, the inside of the loop falls into shadow, tiny dust particles float. Centered composition, dramatic contrast, palette ink black, warm cream, cobalt blue, thin ember-orange edge light. Fine film grain. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-10 · 粉墨成心（V-10 首帧）

- **输出文件**：`images/out/IM-10_pink_ink.jpg`
- **用途**：S38/S39/S40 情书版底图；V-10 首帧
- **参考图**：ref_ink.jpg（只参考墨在水中的质感，颜色换粉）（见 images/refs/）
- **验收要点**：粉色（玫粉不是荧光粉/紫）、中央隐约心形、四周还是奶油白、无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Fine-art macro photograph, 16:9 wide composition. Rose-pink ink blooms in clear water over a warm cream background, unfolding into a soft heart-like shape at the center with delicate tendrils and tiny drifting droplets; a thin thread of deep cobalt blue lingers at the outer edge, with a hint of warm peach. Generous clean cream space around the upper corners. Soft even studio light, crisp high detail, delicate paper grain, tender and calm mood. Limited palette: warm cream #F2EDE1, rose pink #FF7FA3, soft peach #FFB38A, hint of deep plum #3A1030, small cobalt blue accent. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-11 · 粉色黄昏海（V-11 首帧）

- **输出文件**：`images/out/IM-11_pink_ocean.jpg`
- **用途**：S41「I am trapped / Trapped in lo-o-ove」；V-11 首帧
- **参考图**：ref_mascot.jpg、ref_nightsea_whale.jpg（只参考海面质感与月亮构图）（见 images/refs/）
- **验收要点**：鲸是圆胖角色、海是粉/桃色不是红、月亮奶油白、氛围安静；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic film still, 16:9 wide composition, photorealistic. A small round chubby blue whale character (matching the attached character reference) floats peacefully in a calm rose-pink ocean at dusk, seen from slightly above at eye level with the water. Soft glowing pink and peach ripples spread around the whale; the water reflects a large pale cream moon low on the horizon. The sky grades from warm peach-cream at the horizon to deep plum at the top with a few faint stars. The whale has relaxed half-closed dot eyes, a tiny gentle smile, small fins resting on the water. Dreamy, warm, tender, gentle waves, painterly realism, fine film grain, palette rose pink #FF7FA3, peach #FFB38A, cream, deep plum, subtle cobalt blue on the whale. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-12 · 墙上的成品海报（V-12 首帧）

- **输出文件**：`images/out/IM-12_final_poster.jpg`
- **用途**：S42 版权页 COLOPHON；V-12 首帧
- **参考图**：ref_mascot.jpg（见 images/refs/）
- **验收要点**：海报在画面左中、右侧墙面留给片尾字幕；海报上是“鲸+粉色心形涟漪”；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Photorealistic interior photograph, 16:9 wide composition. A quiet wall in a small studio washed in warm morning light; a single large warm-cream art print is clipped to the wall at the center-left with two small wooden clips. The print shows a minimal flat-color illustration: a small cobalt-blue round whale character resting inside a rose-pink heart-shaped ripple, surrounded by generous cream margins. On the right, a soft window-frame shadow and a faint curtain shadow fall across the wall; dust motes drift in the sunbeam. The paper slightly lifts at one corner. Warm, calm, quiet mood, shallow depth of field, fine film grain, palette warm cream, cobalt blue, rose pink, ink-black shadows, soft peach light. Clean image, free of any lettering, numbers, typography, logos, or watermark.
```

### IM-13 · 图版 E · 茄子

- **输出文件**：`images/out/IM-13_eggplant_plate.jpg`
- **用途**：S17「If I'm an eggplant / nutrients」
- **参考图**：ref_print_poster.jpg（只参考印刷质感与纸色）、ref_mascot.jpg（见 images/refs/）
- **验收要点**：紫茄子+切面+探头小鲸；复古图版感；纸是奶油白；无任何标签字。

提示词（整段复制，含末尾「无文字」句）：

```text
Vintage botanical lithograph illustration, 16:9 wide composition, printed on warm cream paper. A glossy deep-violet eggplant rests at center with its green calyx; beside it a clean cross-section slice shows pale flesh and tiny seeds. A tiny round chubby blue whale character (matching the attached character reference) peeks from behind the eggplant with a shy smile. Fine ink linework, flat spot-color fills with halftone shading: violet, emerald green calyx, cobalt blue, small ember accents, ink-black lines, cream paper. Subtle misregistration and paper grain, generous margins. Clean image, free of any lettering, labels, numbers, logos, or watermark.
```

### IM-14 · 图版 F · 番茄

- **输出文件**：`images/out/IM-14_tomato_plate.jpg`
- **用途**：S18「If I'm a tomato / antioxidants」
- **参考图**：ref_print_poster.jpg（只参考印刷质感与纸色）、ref_mascot.jpg（见 images/refs/）
- **验收要点**：番茄+切角+探头小鲸；图版感和 IM-13 成系列；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Vintage botanical kitchen lithograph, 16:9 wide composition, printed on warm cream paper. A plump ripe tomato on the vine sits at center with a cut wedge showing juicy flesh and seeds; a tiny round chubby blue whale character (matching the attached character reference) peeks out from behind it. Flat spot-color inks: tomato red-orange, fresh green stem, cobalt blue whale, ink-black fine linework, halftone shading, cream paper, subtle misregistration and paper grain, generous margins. Clean image, free of any lettering, labels, numbers, logos, or watermark.
```

### IM-15 · 图版 G · 虎斑猫

- **输出文件**：`images/out/IM-15_tabby_plate.jpg`
- **用途**：S19「If I'm a tabby cat / purr for your enjoyment」
- **参考图**：ref_print_poster.jpg（只参考印刷质感与纸色）、ref_mascot.jpg（见 images/refs/）
- **验收要点**：虎斑猫蜷睡+小鲸靠背+橙色声波弧；同系列图版感；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Vintage warm encyclopedia plate illustration, 16:9 wide composition, printed on warm cream paper. A round chubby tabby cat with amber-orange stripes and a cream belly sleeps curled up in a soft circle; nestled against its back is a tiny round chubby blue whale character (matching the attached character reference), also peaceful. Concentric hand-drawn arcs of warm orange sound-wave lines ripple softly around the cat like a purr. Flat spot-color lithograph: amber-orange stripes, cobalt blue whale, ink-black linework, halftone shading, cream paper, paper grain, subtle misregistration, generous margins. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-16 · 图版 H · 唯一神

- **输出文件**：`images/out/IM-16_god_plate.jpg`
- **用途**：S20「If I'm the only God / proof of my existence」；S30「Challenging your God」复用
- **参考图**：ref_nightsea_whale.jpg（鲸的体态与夜海质感）（见 images/refs/）
- **验收要点**：对称曼陀罗光环+巨鲸+下方黑海+一点橙光；神圣但不恐怖；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Cinematic cosmic engraving, 16:9 wide composition. An immense gentle blue whale floats in a deep navy starry void at the center, framed by ornate concentric halo rings and fine cream-gold mandala rays like a deity in an antique engraving; tiny stars and dust drift around it, one small bright ember-orange point glows at the center of the halo above its head. Below, a vast calm ink-black ocean horizon mirrors the halo's light. The whale gazes downward serenely. Symmetrical centered composition, engraving linework blended with photorealistic painting, fine film grain. Palette deep navy #0E1A4A, cobalt blue #3F5CFF, warm cream #F2EDE1, ember orange #FF5A2E. Clean image, free of any lettering, numbers, logos, or watermark.
```

### IM-17 · 双联肖像 F / M

- **输出文件**：`images/out/IM-17_portrait_fm.jpg`
- **用途**：S21「Switch my gender / To F, to M」；S23「To S, to M」
- **参考图**：ref_mascot.jpg、ref_print_poster.jpg（版式质感）（见 images/refs/）
- **验收要点**：左右两个椭圆勋章、同一只鲸、左蝴蝶结右船长帽；边框内无字无符号。

提示词（整段复制，含末尾「无文字」句）：

```text
Elegant vintage diptych print, 16:9 wide composition, printed on warm cream paper, divided vertically into two equal oval medallions. Left medallion: the small round chubby blue whale character (matching the attached character reference) wearing a small rose-pink ribbon bow on top of its head, warm rosy light, facing forward with a sweet shy smile. Right medallion: the same whale wearing a neat small navy captain's cap, cool blue light, facing forward with a confident smile. Both ovals framed by thin double ink-black line borders with tiny ornamental corner flourishes. Flat two-color lithograph with halftone shading, cobalt blue, rose pink, ember accents, cream paper, subtle misregistration and paper grain. Clean image, free of any lettering, numbers, gender symbols, logos, or watermark.
```

### IM-18 · 套准的印品

- **输出文件**：`images/out/IM-18_registered_whale.jpg`
- **用途**：S26「Finally be completion」
- **参考图**：ref_mascot.jpg（见 images/refs/）
- **验收要点**：大鲸居中、可见网点与三色叠印、几乎完全套准、纸边毛边；无字。

提示词（整段复制，含末尾「无文字」句）：

```text
Fine-art print close-up, 16:9 wide composition. A large single round chubby blue whale character (matching the attached character reference) rests at the center of a warm cream sheet, printed with visible halftone rosette texture and layered flat inks: saturated cobalt blue body, ember-orange accents on the belly and cheek, ink-black outline. The ink layers are almost perfectly registered with only a hair of lively misregistration along edges; tiny registration cross marks sit in the outer margins; ragged deckle paper edges visible at top and bottom. Soft raking studio light, paper fiber texture, rich print grain, generous margins. Palette warm cream, cobalt blue, ember orange, ink black. Clean image, free of any lettering, numbers, logos, or watermark.
```

---

## 2. 回收清单（18 张）

| 勾 | 文件 | 首帧给 |
|---|---|---|
| ☐ | `images/out/IM-01_ink_bloom_title.jpg` | V-01 |
| ☐ | `images/out/IM-02_press_room.jpg` | V-02 |
| ☐ | `images/out/IM-03_two_inks.jpg` | V-03 |
| ☐ | `images/out/IM-04_whale_in_sim.jpg` | V-04 |
| ☐ | `images/out/IM-05_paper_sheets.jpg` | V-05 |
| ☐ | `images/out/IM-06_erased_whale.jpg` | V-06 |
| ☐ | `images/out/IM-07_press_overload.jpg` | V-07 |
| ☐ | `images/out/IM-08_scorched_print.jpg` | V-08 |
| ☐ | `images/out/IM-09_paper_loop.jpg` | V-09 |
| ☐ | `images/out/IM-10_pink_ink.jpg` | V-10 |
| ☐ | `images/out/IM-11_pink_ocean.jpg` | V-11 |
| ☐ | `images/out/IM-12_final_poster.jpg` | V-12 |
| ☐ | `images/out/IM-13_eggplant_plate.jpg` | 静帧 |
| ☐ | `images/out/IM-14_tomato_plate.jpg` | 静帧 |
| ☐ | `images/out/IM-15_tabby_plate.jpg` | 静帧 |
| ☐ | `images/out/IM-16_god_plate.jpg` | 静帧 |
| ☐ | `images/out/IM-17_portrait_fm.jpg` | 静帧 |
| ☐ | `images/out/IM-18_registered_whale.jpg` | 静帧 |

> 回收时：文件名不要改；JPG/PNG 都行；若某张抽了多版，把你最满意的一版放进来，其余可放 `out/alt/` 备选。
