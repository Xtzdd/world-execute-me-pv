# 小鲸鱼形象重做 · 生图任务书（banana Pro）

> **归档说明**：本文件为制作过程中的原始生图任务书，提示词原文保留。文中 `out/add/`、`images/out/`、`images/refs/`、`images/whale_refs/` 等路径现对应仓库的 `assets/images/add/`、`assets/images/stills/`、`assets/images/refs/`、`assets/images/whale/`；部分落选候选图未纳入仓库。

> 12-26 反馈：代码里现在这版「大肥鱼」（见 `whale_refs/refE_current_code_whale.jpg`）没上一版好看。
> 这一份是给 **banana Pro** 用的角色设定任务书：先生成一套新的小鲸，我再据此重画/替换全片里的代码鲸与反白鲸。
> 引擎 banana Pro，**没有负向提示词栏**——不要出现的东西都写在每段提示词最后一句，整段照抄。
> 规格：**16:9、2720×1530（至少 2K）**；纯奶油底或纯色底，画面里不要文字/水印/logo/人物/其它动物。

## 0. 先看参考图（`pv/film/images/whale_refs/`）
| 文件 | 是什么 | 建议怎么用 |
|---|---|---|
| `refD_plush_im19.jpg` | 追加图 IM-19「端茶」的毛绒质感小鲸 | **主参考**：新角色的体态、圆润度、可爱度以它为准 |
| `refB_v14_whale.jpg` | V-14 入定里的 3D 平滑小鲸 | 次参考：看 3D 体积感与高光 |
| `refC_mascot_2d.jpg` | 「大肥鱼」二维梗图 | 次参考：看二维比例与神态（傻萌、圆、短） |
| `refA_old_v04_whale.jpg` | 旧 V-04 的鲸（上一版观感） | **反参考**：不要它的写实光影，只要它“顺眼”的脸 |
| `refE_current_code_whale.jpg` | 现在代码画的鲸（不满意的那版） | 看问题：身太扁长、尾巴像鱼尾、鳍位置怪、眼睛偏小 |

## 1. 目标形象（一句话）
一只**圆滚滚、软乎乎、像汤圆/大福成精的蓝色小鲸**：头身一体、几乎是个略扁的球；钴蓝到天蓝的柔和渐变；奶油白肚皮带 3 条鲸须褶；一双又大又亮、有高光的大眼睛；小小的微笑与腮红；短而圆的胸鳍；一只**上翘的小尾鳍**（不是鱼尾）。像文玩毛绒挂件，不要写实、不要凶、不要黑粗描边。

## 2. 需要你生成的 6 张（方向不同，先做 ①–④ 就够我用）
| 编号 | 文件名（存到 `images/whale_refs/new/`） | 方向 | 用途 |
|---|---|---|---|
| ① W-01 | `W-01_hero_main.jpg` | **主角色标准像**：3/4 侧、全身、朝右看 | 我重画代码鲸（S01/S05–S12/S15/S16/S24/S39/S40 等）的总基准 |
| ② W-02 | `W-02_expression_sheet.jpg` | **表情六连**（同一角度 2×3）：平静睁眼 / 单眼眨 / 闭眼笑 / 张嘴唱歌 / 惊喜 / 得意 | S11 眨眼、S39 答题、唱歌镜头等的表情依据 |
| ③ W-03 | `W-03_swim_side.jpg` | **侧身游动姿态**：朝右、尾巴上扬、身体略弓 | 点阵鲸、正弦波上滑行的小鲸、S24 环游姿态 |
| ④ W-04 | `W-04_mono_white.jpg` | **反白版**：深钴蓝底上的奶白单色小鲸（保留深色眼睛/嘴与淡淡肚皮褶，不是纯剪影） | S01 蓝色 RUN 界面里的白鲸（要能眨眼/摆尾的动画感） |
| ⑤ W-05 | `W-05_mono_blue_icon.jpg` | **单色钴蓝剪影图标**：纯色但轮廓准确好看（保留尾鳍/胸鳍/眼窝镂空） | 印章、点阵、小图标、需要单色剪影处 |
| ⑥ W-06 | `W-06_turnaround.jpg` | **三视图**：正 / 右 3/4 侧 / 左 3/4 侧，等高排列、奶油底 | 我据此校准尾鳍、胸鳍、眼睛的位置 |
> 可选加分项：`W-07_mouth_open.jpg`（张嘴唱歌特写）、`W-08_plush_toy.jpg`（把它做成真实毛绒玩偶的棚拍照）。

## 3. 提示词（英文，整段照抄；每段最后一句的 No… 不要删）
统一提示：banana Pro，16:9，2720×1530 优先，奶油纸底 `#F2EDE1`，不裁切角色。

### ① W-01_hero_main.jpg —— 主角色标准像
```
Adorable chubby round blue whale mascot character, full body, three-quarter view facing right, body shaped like a slightly flattened soft dumpling almost as tall as it is long, smooth gradient from deep cobalt blue on the back to sky blue near the face, large cream-white belly with three soft curved throat grooves, two big glossy dark navy eyes with bright white highlights and a warm sparkle, tiny gentle smile, soft pink blush on the cheeks, one short rounded flipper at the lower front, a small up-turned crescent tail fluke raised at the back, no black outline, soft airbrushed shading and gentle cel highlights, storybook 3D render, ultra clean shapes, centered composition with generous empty cream paper background, high detail, appealing huggable plush mascot vibe, not scary. No text, no watermark, no logos, no people, no other animals.
```
参考：主参考 `refD_plush_im19.jpg`（可再附 `refC_mascot_2d.jpg` 看二维比例）。

### ② W-02_expression_sheet.jpg —— 表情六连
```
Character expression sheet of the same chubby round blue whale mascot, six head-and-body poses arranged in a neat 2 rows by 3 columns grid on plain cream paper background: top row calm open eyes smiling, one eye winking, eyes closed happy sleeping; bottom row mouth open singing joyfully, surprised wide eyes, proud smug smile. Same size, same angle, same soft cobalt-to-sky blue gradient, cream-white belly, big glossy navy eyes, soft pink blush, no outline, consistent lighting, soft storybook 3D render, clean spacing between the six figures, high detail, cute huggable plush mascot. No text, no labels, no numbers, no watermark, no logos, no people, no other animals.
```
参考：`refD_plush_im19.jpg`。

### ③ W-03_swim_side.jpg —— 侧身游动姿态
```
Full side view of the same chubby round blue whale mascot swimming to the right, body gently arched in a playful glide, small up-turned tail fluke raised behind, one rounded flipper tucked at the side, big glossy dark eye looking forward with a happy sparkle, tiny smile, cream-white belly with three soft grooves, smooth cobalt-to-sky blue gradient, no black outline, soft airbrushed shading, storybook 3D render, centered on plain cream paper background with empty space around, high detail, huggable plush mascot. No text, no watermark, no logos, no people, no other animals.
```
参考：`refB_v14_whale.jpg` + `refD_plush_im19.jpg`。

### ④ W-04_mono_white.jpg —— 反白版（S01 蓝色 RUN 界面用）
```
The same chubby round blue whale mascot rendered as a warm cream-white monochrome character on a solid deep cobalt blue background (#3F5CFF), full body three-quarter view facing left, body and belly in soft ivory white with subtle warm grey shading, dark navy eyes and tiny dark smile clearly visible, faint pale blue throat grooves, small up-turned tail fluke, no black outline, clean flat-ish storybook vector look with gentle depth, centered composition with generous blue empty space around, high contrast enough to read as a white whale on blue, high detail, cute huggable plush mascot. No text, no watermark, no logos, no people, no other animals.
```
参考：`refD_plush_im19.jpg`。

### ⑤ W-05_mono_blue_icon.jpg —— 单色钴蓝剪影图标
```
Flat single-color cobalt blue (#3F5CFF) silhouette icon of the same chubby round whale mascot, side view facing right, clean rounded body like a plump droplet, clearly readable up-turned tail fluke and one small flipper, a tiny cream cut-out eye with a small highlight dot and a thin cream cut-out smile line, minimal vector icon style on plain cream paper background, centered composition with generous empty space, crisp smooth edges, no gradient, no black outline, cute and simple. No text, no watermark, no logos, no people, no other animals.
```
参考：`refE_current_code_whale.jpg`（看要避免的轮廓问题）。

### ⑥ W-06_turnaround.jpg —— 三视图
```
Character turnaround reference sheet of the same chubby round blue whale mascot, three full-body views side by side at equal height on plain cream paper background: front view, three-quarter view facing right, three-quarter view facing left. Identical design in all three: plump almost spherical body, cobalt-to-sky blue gradient, cream-white belly with three grooves, big glossy dark eyes, tiny smile, soft pink blush, one short rounded flipper, small up-turned tail fluke, no black outline, soft airbrushed storybook 3D render, even lighting, clean spacing, high detail, huggable plush mascot. No text, no labels, no arrows, no watermark, no logos, no people, no other animals.
```
参考：`refD_plush_im19.jpg`。

## 4. 回收与之后
- 生成后放进 `pv/film/images/whale_refs/new/`（或直接告诉我路径），我来挑：①/W-06 决定轮廓与配色比例，② 决定眨眼/唱歌的表情，③ 决定滑行姿态，④ 直接做 RUN 界面的白鲸，⑤ 做印章/点阵的单色版。
- 若质量满意，我会据此重写 `render/src/whale2.js`（并替换 S01 RUN 白鲸、各镜小鲸），然后整片重渲。

---

## 5. 第二轮（12-26）：只重生 W-02 / W-06，统一为 W-01A 画风
- 第一轮验收：W-01 / W-03 / W-04 / W-05 合格并已选定（`images/whale_refs/new/picked/`）；W-02、W-06 为羊毛毡画风与 W-01A 不一致，单独重生。
- 新提示词、参考图标注、存放位置见 `images/whale_refs/new/TASKBOOK_R2_W02_W06.md`（结果放 `new/W-02_v2/`、`new/W-06_v2/`）。
