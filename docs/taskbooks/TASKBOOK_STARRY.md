# 追加图片任务书 · 星穹神鲸（IM-31a–d，v6.1 写实神性版 · 替代 IM-30a–f）

> **归档说明**：本文件为制作过程中的原始生图任务书，提示词原文保留。文中 `out/add/`、`images/out/`、`images/refs/`、`images/whale_refs/` 等路径现对应仓库的 `assets/images/add/`、`assets/images/stills/`、`assets/images/refs/`、`assets/images/whale/`；部分落选候选图未纳入仓库。

> **v6.1 变更**：上一版（IM-30a–f）因参考图附了 Q 版小鲸 W-01，24 张全部出成了 chibi 萌系，和 T+125「Challenging your God」的升华气质不搭，**整批不用**（原文件夹 `out/add/IM-30a…f/` 保留归档即可，代码已不再读取）。
> **新方向**：写实、略带神性的鲸——和片子里原有的那张神鲸图版 `IM-16_god_plate.jpg` 同一画风（S20「If I'm the only God」那张：夜海星穹、写实座头鲸、淡金天文环、水面倒影）。
> 叙事上也更顺：这四张是她递上去的「论据图版」，第一张就是**神鲸本尊**（S20 那张原图直接复用，不用重出），另外三张是同系列的神性鲸图——然后一张张被红叉划掉、盖上 REJECTED / ILLEGAL。

- 引擎：**banana Pro**，16:9，**2720×1530**，每段出 1 张
- 存到：`pv\film\images\out\add\` **根目录**（不要再建子文件夹），文件名严格按表：

| 编号 | 文件名 | 画面 | 片中位置 |
|---|---|---|---|
| （复用） | `IM-16_god_plate.jpg`（已有） | 神鲸本尊 · 天文环 | 左上·后（大部分被压住） |
| **IM-31a** | `IM-31a_celestial_whale_a.jpg` | 破光 · 升天（主图 1，**最显眼**） | 左上·前 |
| **IM-31b** | `IM-31b_celestial_whale_b.jpg` | 月潮 · 镜海 | 右下·后（被压一半） |
| **IM-31c** | `IM-31c_celestial_whale_c.jpg` | 星环 · 圣痕（主图 2，**最显眼**） | 右下·前 |
| IM-31d（备用） | `IM-31d_celestial_whale_d.jpg` | 新月 · 星云（可不出） | 任一格缺图时顶替 |

## 参考图（生成时只附这一张）
| 必附 · 画风唯一基准 | `pv\film\images\out\IM-16_god_plate.jpg` |
|---|---|
| **不要附** | `W-01_hero_main.jpg` 或任何小鲸设定图（一附就变 Q 版）；也不要附任何米色纸底图 |

## 通用画风描述（每段开头已含，不必另写）
> Semi-realistic celestial wildlife painting in 16:9, matching the reference image's brushwork, lighting, palette and mood: a majestic, anatomically accurate humpback whale with real animal proportions — long pectoral fins, small natural eye, throat pleats, mottled luminous blue-and-silver hide with soft rim light and a faint inner glow — painted like a museum-quality natural-history plate fused with old-master celestial art. Deep midnight-navy starry sky with fine star dust, restrained pale-gold astronomic line-work (thin concentric astrolabe rings, tick marks, small star nodes), soft light descending from above, quiet, sacred, reverent, faintly divine. Palette: deep navy, twilight blue, luminous cobalt, pale gold, a touch of warm amber. The whale is the single hero, large and bright in the centre of the frame, full body visible with generous margins. Realistic, stately and dignified — the whale is treated as a real wild animal in a fine-art illustration, with natural small eyes, no exaggerated highlights, no smile, no chubby round cartoon body, no mascot look. A clean painting containing only the whale and the sky: no text, no letters, no numbers, no signature, no logo, no watermark, no border, no frame, no red cross, no stamp.

## 三段提示词（整段照抄，各自单独生成一张）

### IM-31a · 破光 · 升天（左上·前，最显眼）
```
Semi-realistic celestial wildlife painting in 16:9, matching the reference image's brushwork, lighting, palette and mood: a majestic, anatomically accurate humpback whale rising diagonally from lower-left toward upper-right, just breaking upward out of a large thin golden astrolabe ring that hangs in the sky behind it, its long pectoral fins spread and trailing stardust, a broad soft shaft of pale-gold light pouring down from the upper right onto its back, small stars and golden dust swirling along its ascending path, a large tilted ring of fine concentric gold circles, tick marks and star nodes behind it. Deep midnight-navy starry sky with fine star dust; palette of deep navy, twilight blue, luminous cobalt, pale gold and a touch of warm amber. The whale is the single hero, large and bright in the centre of the frame, full body visible with generous margins. Realistic, stately and dignified — the whale is treated as a real wild animal in a fine-art illustration, with natural small eyes, no exaggerated highlights, no smile, no chubby round cartoon body, no mascot look. A clean painting containing only the whale and the sky: no text, no letters, no numbers, no signature, no logo, no watermark, no border, no frame, no red cross, no stamp.
```

### IM-31b · 月潮 · 镜海（右下·后）
```
Semi-realistic celestial wildlife painting in 16:9, matching the reference image's brushwork, lighting, palette and mood: a majestic, anatomically accurate humpback whale gliding low and slow just above a perfectly still, mirror-like midnight sea, seen from the side with its reflection shimmering on the water beneath it, an enormous pale full moon low on the horizon behind it casting a long path of gold moonlight across the waves, faint thin constellation lines and scattered stars in the deep navy sky, a delicate arc of pale-gold astrolabe ticks around the moon like a halo. Palette of deep navy, twilight blue, luminous cobalt, pale gold and a touch of warm amber. The whale is the single hero, large and bright in the centre of the frame, full body visible with generous margins. Realistic, stately and dignified — the whale is treated as a real wild animal in a fine-art illustration, with natural small eyes, no exaggerated highlights, no smile, no chubby round cartoon body, no mascot look. A clean painting containing only the whale and the sky: no text, no letters, no numbers, no signature, no logo, no watermark, no border, no frame, no red cross, no stamp.
```

### IM-31c · 星环 · 圣痕（右下·前，最显眼）
```
Semi-realistic celestial wildlife painting in 16:9, matching the reference image's brushwork, lighting, palette and mood: a majestic, anatomically accurate humpback whale curving in a graceful downward arc across the centre, body seen in three-quarter view with its long pectoral fin sweeping below, encircled from behind by a huge tilted elliptical halo of pale-gold light — fine concentric rings, tick marks and small glowing star nodes like a celestial instrument — a single bright star shining at the top of the halo like a guiding star, drifts of rose-gold and violet nebula dust and fine stardust around it. Deep midnight-navy starry sky; palette of deep navy, twilight blue, luminous cobalt, pale gold and a touch of warm amber. The whale is the single hero, large and bright in the centre of the frame, full body visible with generous margins. Realistic, stately and dignified — the whale is treated as a real wild animal in a fine-art illustration, with natural small eyes, no exaggerated highlights, no smile, no chubby round cartoon body, no mascot look. A clean painting containing only the whale and the sky: no text, no letters, no numbers, no signature, no logo, no watermark, no border, no frame, no red cross, no stamp.
```

### IM-31d · 新月 · 星云（备用，可不出）
```
Semi-realistic celestial wildlife painting in 16:9, matching the reference image's brushwork, lighting, palette and mood: a majestic, anatomically accurate humpback whale floating serenely in the centre, small bright crescent moon in the upper left, soft ribbons of teal, pale gold and rose nebula drifting behind it, delicate constellation lines and fine star dust, gentle rim light along its back. Deep midnight-navy starry sky; palette of deep navy, twilight blue, luminous cobalt, pale gold and a touch of warm amber. The whale is the single hero, large and bright in the centre of the frame, full body visible with generous margins. Realistic, stately and dignified — the whale is treated as a real wild animal in a fine-art illustration, with natural small eyes, no exaggerated highlights, no smile, no chubby round cartoon body, no mascot look. A clean painting containing only the whale and the sky: no text, no letters, no numbers, no signature, no logo, no watermark, no border, no frame, no red cross, no stamp.
```

## 出图验收（自己扫一眼）
1. 一眼像 **IM-16** 的亲戚：写实座头鲸、深靛蓝星穹、淡金天文线，有点庄重神圣；不是大眼萌鲸。
2. 鲸在画面正中、够大够亮（卡片只有 680×382，还要扛住红叉和红章）。
3. 画面里 **只有鲸和星空**：无字、无框、无叉、无章、无水印。
4. 不想要备用的 IM-31d 可以不生成，不影响排期。

## 出图后怎么用（代码已就位，v6.1 已改好）
- `IM-31a → 左上前`、`IM-31b → 右下后`、`IM-31c → 右下前`、`IM-31d → 任一格缺图时顶替`；左上后固定用 `IM-16_god_plate.jpg`。缺图自动用 IM-16 换裁切/镜像兜底（已渲样张：`out/qa/f_v61_s30_*.jpg`）。
- 其余仍由代码完成：奶油相框、四张按拍点从上方加速落下并回弹、落定后红笔大叉两笔写出、`✗ REJECTED` 白底红字标、5 枚红章依次砸下（第 4 枚 `✗ ILLEGAL ARGUMENT` 压在右上角标题 `ARGUMENTS — REV. 02` 上）、左下歌词。
- 多出备选请放到 `pv\film\images\STARRY2\`，我来挑。

## 已选（12-26 22:06 定稿，已复制到 `add/` 根目录）
| 片内格位 | 入选文件 | 来源（用户回传的原文件） |
|---|---|---|
| 左上·前 IM-31a | `IM-31a_celestial_whale_a.jpg` | `IM-31a/Humpback_whale_rising_through_ring_a4cbfde8.jpg`（鲸更大更亮，天光自右上） |
| 右下·后 IM-31b | `IM-31b_celestial_whale_b.jpg` | `IM-31b/Humpback_whale_gliding_over_sea_8c368530.jpg`（满月+完整天文环+水面倒影） |
| 右下·前 IM-31c | `IM-31c_celestial_whale_c.jpg` | `IM-31c/Humpback_whale_in_starry_sky_6acadb8b.jpg`（斜椭圆星环+顶部明星，与 a 的圆环/朝向形成差异） |
| 备用 IM-31d | `IM-31d_celestial_whale_d.jpg` | `IM-31d/Humpback_whale_floating_in_space_fb78b6f6.jpg` |
| 左上·后 | 复用 `IM-16_god_plate.jpg` | S20 神鲸本尊 |
| 落选 | `IM-31a/…22024370.jpg`、`IM-31b/…5124e4f6.jpg`、`IM-31c/…1e46b5f5.jpg`、`IM-31d/…897645b9.jpg` | 同组第二张，保留在子目录 |
