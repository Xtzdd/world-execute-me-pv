# world.execute(me); — 全片剧本与分镜（PROOF EDITION）

> **归档说明**：本文写于项目整理之前，文中 `images/out/`、`images/refs/`、`videos/Vxx/` 等路径现分别对应 `assets/images/stills/`、`assets/images/refs/`、`assets/videos/Vxx/`（详见 [README.md](README.md) 的「历史路径对照」）。

> 原曲：Mili《world.execute(me);》· 全片 **211.93 s（3:31.93）**，长度完全跟随歌曲，不剪短。
> 成片规格：**1920×1080 / 60 fps**（渲染母版），之后用本机工具 2× 超分到 **3840×2160**。
> 素材策略：图片用你的 banana Pro 渠道（18 张，便宜、可多试）→ 视频用 Kling 4.5 Preview 1080P（12 段，分发给朋友）；147.45–163.30 高潮段沿用已完成的 climax 成片（4 段视频 + 4 张底图，不再生成）。
>
> 配套文件：`images/TASKBOOK.md`（18 张图片的 banana Pro 提示词）、`videos/README.md` + `videos/V01…V12/TASK.md`（12 个独立视频子任务）、`manifest.json`（机器可读）、`../upscale/`（4K 超分工具）。

---

## 0. 一句话概念

**这是一间只在夜里开工的小印厂。** 圆滚滚的大肥鱼（DeepSeek 蓝鲸的二创形象）每夜为「你」印一张世界的样张——有时是几何证明，有时是模拟世界，有时是茄子、猫或神；每种都印得认真，却总差最后一步：颜色对不齐、你不在、纸被烧穿。副歌里的六次「Execution, execution」是她六种把世界「印出来」的执念（已有高潮段），核爆之后她仍在一张张地重印；直到玫粉色的「情书版」第一次不以取悦为目的地印出——最后一枚章落下，写着**以爱执行**。

整片沿用 climax 已验证的**受限印刷设计系统**：奶油白纸 + 墨黑 + 钴蓝 + 橙红（执行/错误），全片只新增一个「情书专色」玫粉，且**只在 176.96 s 之后出现**。这种一以贯之的配色与版式规则，是让 211 秒、44 个镜头看起来像同一本印刷品的关键。

## 1. 视觉系统（在 climax 之上扩展）

### 1.1 色义（全片不越界）

| 色 | 值 | 语义 | 出现规则 |
|---|---|---|---|
| 纸白 cream | `#F2EDE1` | 纸、世界、留白；也是「你」所在的位置 | 全片底色；"You have left" 后留白越来越大 |
| 墨黑 ink | `#0A0C12` | 机器、边界、文字、夜 | 全片 |
| 钴蓝 blue | `#3F5CFF` | **她**（大肥鱼 / 鲸）/ 主体 / 信号 | 全片；AO/波/灯光里可加到 `#0E1A4A` |
| 橙红 ember | `#FF5A2E` | 执行、印章、警告、错误（APPROVED / EXECUTE / ILLEGAL / OVERLOAD） | 全片；**不用于爱情与温柔** |
| 玫粉 rose | `#FF7FA3`（辅 `#FFC2D1` / `#3A1030` / `#FFB38A`） | 爱 | **只在 176.96 s 之后**（情书版）；此前一帧都不许出现 |
| 光（奶油金 / 月亮 / 灯） | 视场景 | 「你」的注视、温度 | 110.30 "You have left" 起被抽走、变冷；187.97 之后以月光回归 |

### 1.2 字体 / 质感 / 规则
- 字体：**Bahnschrift**（巨字 / 标题 800、DIN 感）、**Consolas**（指令 / 参数 / HUD）、**Georgia Italic**（情书体、诗句）、**Impact**（备用重字）、**微软雅黑**（中文小注）。
- 印刷质感：程序生成的 512 无缝纸纹 + 256 颗粒噪点 + 暗角；蓝/橙/墨三色套印错位 4–12px；网点（点阵 / 半调）；裁切标记（四角）；每镜 HUD：左上 `RUN / 镜号 / 标题`、右上 `world.execute(me);`、左下 `T+xx.xxs`、右下中文小注。
- **一镜一句人话**：每镜右下角一行中文小注（如「第一次执行：她坐在世界的正中央」「第七次执行：她学会了爱」），像印刷品的图注，串成第二条叙事线。
- 切点：所有切点落在歌词行首或拍点；重拍用「砸下 / 落版 / 印章 / 白闪」；情绪转折（70.02 红潮、176.96 粉墨）用整幅色调转场。
- 每幕节奏：代码镜（快、密、准）与 AI 镜（慢、深、有呼吸）交替；AI 视频镜头都留至少 0.3 s 的入画 / 出画余量，方便后期合成与转场。

### 1.3 两种「大肥鱼」
- **印刷体大肥鱼**（代码逐笔绘制，沿用 climax 的 `whale.js`）：圆胖、点眼、蓝身、粗描边、腮红。出现在纸面 / 海报 / 图注世界（S01、S05–S12、S15–S16、S21–S24、S26–S31、S33–S34、S36、S38–S40、S43–S44）。
- **影像体鲸**（AI 生成）：写实、电影感、体积光。出现在「AI 镜」（V-01–V-12 与 climax 的 4 段）；它代表「被印出来的世界」，与平面小鲸互为表里（版画 vs 照片）。

## 2. 十一幕结构

| 幕 | 时间 | 歌曲段落 | 主题 | 镜头 | 主要素材 |
|---|---|---|---|---|---|
| 幕 0 · 开机与片名 | 0:00.00–0:29.28 | boot / idle | 黑场→印刷机开机：八条启动指令把纸、墨、鲸、月、浪、章逐个就位；随后 16 秒器乐片名（墨、印厂、联系印样、落版）。 | S01 S02 S03 S04 S05 | V-01、IM-01、V-02、IM-02 |
| 幕 1 · 几何样张 A–D | 0:29.28–0:44.04 | v1 | 四条几何命题各占一张「样张 A–D」：点→维度、圆→周长、正弦→切线、无穷→极限，纯代码矢量动画。 | S06 S07 S08 S09 | 纯代码 |
| 幕 2 · 切换试验 | 0:44.04–0:58.65 | pre | 四组切换：交流/直流、失明/眩晕、公元前后、双墨相融。前三个纯代码，最后的融合交给 AI 墨视频。 | S10 S11 S12 S13 | V-03、IM-03 |
| 幕 3 · 模拟版 | 0:58.65–1:13.53 | ch1 | 副歌 1：玻璃球里的模拟世界 → 满足保证章 → 按下 EXECUTE → 困在递归的屏幕笼中。 | S14 S15 S16 | IM-04、V-04 |
| 幕 4 · 物类样张 E–H | 1:13.53–1:28.34 | v2 | 四张复古图版「样张 E–H」：茄子、番茄、虎斑猫、唯一神，每张 3.7 秒，AI 静帧 + 代码标注。 | S17 S18 S19 S20 | IM-13、IM-14、IM-15、IM-16 |
| 幕 5 · 角色切换 | 1:28.34–1:42.93 | sw / ch2 | F/M、AM/PM、S/M 三组快切 + 入定螺旋；「你」和「她」的波在这一幕结尾靠拢。 | S21 S22 S23 S24 | IM-17 |
| 幕 6 · 套准与离版 | 1:42.93–1:57.50 | ch2 | 振动同频 → 套准成完整印品 → 「You have left」五连：暖光被抽走、蓝图一张张飞离、只剩小鲸独坐留白。 | S25 S26 S27 | IM-18、V-05、IM-05 |
| 幕 7 · 擦除与过载 | 1:57.50–2:27.45 | er / bd | 橡皮擦除 → 残影裂心 → 红笔批改挑战神 → 印厂过载 BUILD，直撞进已有高潮段。 | S28 S29 S30 S31 | IM-06、V-06、IM-16、IM-07、V-07 |
| 幕 8 · 执行（已有成片） | 2:27.45–2:43.30 | ex | 已完成的 15.85 秒成片（六次执行 + 1–6 计数 + 瞳孔 + 核爆 + 收束），一个像素都不改。 | S32 | 已有 climax（不改） |
| 幕 9 · 再版 | 2:43.30–2:56.96 | af | 爆炸之后：余波→章阵再版→焦痕回魂→冷静地再执行一次→纸环套住自己，转入暖色。 | S33 S34 S35 S36 S37 | IM-08、V-08、IM-09、V-09 |
| 幕 10 · 情书版与结束 | 2:56.96–3:31.93 | lv / ot / end | 情书版：玫粉专色登场（研习、问答、爱的代数式、粉海里的鲸）→ 版权页 → 最后一枚章 → 片尾淡出。 | S38 S39 S40 S41 S42 S43 S44 | IM-10、V-10、IM-11、V-11、IM-12、V-12 |

## 3. 分镜表（逐镜）

> 时间均为原曲绝对时间；歌词列格式为「时间　歌词」。素材列里的编号对应第 4 节清单；未列素材的镜头全部为代码绘制（Canvas 2D，无外部图片）。

### 幕 0 · 开机与片名（0:00.00–0:29.28）

黑场→印刷机开机：八条启动指令把纸、墨、鲸、月、浪、章逐个就位；随后 16 秒器乐片名（墨、印厂、联系印样、落版）。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S01** | 0:00.00–0:13.20（13.2s） | **启动清单**<br>`STARTUP SEQUENCE` | 0:00.03　Switch on the power line<br>0:01.33　Remember to put on protection<br>0:03.58　Lay down your pieces<br>0:05.16　And let's begin object creation<br>0:07.19　Fill in my data parameters<br>0:09.75　Initialization<br>0:10.90　Set up our new world<br>0:12.47　And let's begin the simulation | 纸面开机：奶油白纸底、四角裁切标记；左侧竖排 8 条启动指令逐条打字落下，右侧同步“把世界搭起来”。① Switch on the power line：合闸，蓝色电流沿顶部母线奔跑，纸面亮起；② put on protection：一张半透明护纸滑过画面（INK GUARD），压住纸面；③ Lay down your pieces：六块小印版（纸 / 墨 / 她 / 月 / 浪 / 章）依次落进网格；④ object creation：大肥鱼以线稿被画出来；⑤ data parameters：参数表逐行打出（SEED 0001 / MASS ∞ / COLOR #3F5CFF / LOVE —）；⑥ Initialization：进度条 0→100%，套准圆环对齐；⑦ new world：蓝色大日升起，海平线与网点出现；⑧ begin the simulation：12.47 重拍，压印声，整张纸翻蓝，大肥鱼被上墨完成，白闪。 **节奏/动效**：行文按歌词时间逐条出现；每行配短促打字/落章；末端 0.3s 白闪切下一镜。 | 纯代码 |
| **S02** | 0:13.20–0:18.20（5s） | **片名 · 墨**<br>`TITLE — INK` | —（器乐） | 全片标题镜头：V-01（钴蓝墨在奶油白水中晕开）全屏打底；13.6 起巨型标题 world.execute(me); 以 Bahnschrift 800 逐词砸下（墨黑字 + 右下 8px 钴蓝套印错位）；14.6 出现小字行：Mili — world.execute(me); 与「非官方同人 PV」；16.8 单词 execute 翻成橙红章色并落一枚「试印 PROOF」小标；四周保留裁切标记与 HUD。 **节奏/动效**：标题轻微呼吸缩放；墨视频正常叠底；底角 HUD「01 / 06 — TITLE」。 | V-01 + IM-01 |
| **S03** | 0:18.20–0:22.40（4.2s） | **片名 · 印厂**<br>`TITLE — PRESS` | —（器乐） | 切到 V-02（夜间活版印刷车间：钴蓝油墨滚筒转动、奶油纸送入、暖灯与浮尘）。画面只做轻推；左侧叠信息块：A PRINT RUN OF THE WORLD / 六次执行 · 六种印法 / 3:31 · 1080p60 · STEREO；右侧跑马灯竖排 EXECUTION, EXECUTION, …。 **节奏/动效**：每拍轻推一口气；右上角蓝墨进度小条随拍增长。 | V-02 + IM-02 |
| **S04** | 0:22.40–0:26.60（4.2s） | **样张总览**<br>`CONTACT SHEET` | —（器乐） | 回到暖白纸面：3×4 联系印样（contact sheet）网格，12 格依次翻出本片母题缩略「样张」：点阵鲸 / 圆与周长 / 正弦 / 无穷 / 开关 / 玻璃球 / 茄子 / 猫 / 神 / 心 / 套准 / 核爆；每格带铅笔编号 A–L 与「PROOF」批注。镜头从网格缓慢推近。 **节奏/动效**：每格 0.25s 错峰弹入；末端四角被铅笔划圈，引向下一镜落版。 | 纯代码 |
| **S05** | 0:26.60–0:29.28（2.68s） | **落版**<br>`SHEET DROP` | —（器乐） | 一张大纸从滚筒上方落下，正拍在台面：纸上是刚印好的第一张几何样张预告（点阵鲸）。落版瞬间墨色闪一下；印章「GEOMETRIC PROOFS — A–D」盖下；纸张被压平，直接进入 v1。 **节奏/动效**：落版对齐 29.28 前最后一拍；轻震屏；纸边回弹 1 次。 | 纯代码 |

### 幕 1 · 几何样张 A–D（0:29.28–0:44.04）

四条几何命题各占一张「样张 A–D」：点→维度、圆→周长、正弦→切线、无穷→极限，纯代码矢量动画。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S06** | 0:29.28–0:33.01（3.73s） | **样张 A · 点 → 维度**<br>`PLATE A — POINT` | 0:29.28　If I'm a set of point<br>0:30.89　Then I will give you my dimension | 29.28 If I'm a set of point：右侧蓝色网点由疏到密聚成一只圆滚滚大肥鱼的剪影（用点阵采样绘制）；左侧 PLATE A 标题与大号 POINT 落下。30.89 Then I will give you my dimension：每个网点向上拉出竖直细线，X/Y/Z 三轴出现，剪影被拔高成线框鲸；尺寸线依次量出 L=1.000×10⁹ / H=352 mm / D=∞；右下盖橙红 A 章。 **节奏/动效**：网点逐点弹入；坐标轴与尺寸线 0.08s 延迟；拍点抖屏。 | 纯代码 |
| **S07** | 0:33.01–0:36.77（3.76s） | **样张 B · 圆 → 周长**<br>`PLATE B — CIRCLE` | 0:33.01　If I'm a circle<br>0:34.54　Then I will give you my circumference | 33.01 If I'm a circle：大肥鱼蜷成一个正圆（圆里露出小眼睛与腮红），蓝色圆盘画出，经纬虚线环绕。34.54 Then I will give you my circumference：圆周像卷尺一样从底部解卷拉直，变成一条带刻度与数字的长尺，尽头写 C = 2πr = 6.283 r；橙红小旗标出半径 r；盖 B 章。 **节奏/动效**：圆规弧线绘制；卷尺带速度线；末端定格半拍。 | 纯代码 |
| **S08** | 0:36.77–0:40.36（3.59s） | **样张 C · 正弦 → 切线**<br>`PLATE C — SINE` | 0:36.77　If I'm a sine wave<br>0:38.27　Then you can sit on all my tangents | 36.77 If I'm a sine wave：坐标系与一条大正弦波铺开，波峰上一只小鲸鱼剪影随波起伏；左下角写 y = sin(x)。38.27 Then you can sit on all my tangents：一条橙红切线沿曲线滚动，每到一个波峰/波谷停住并画出切线段，小鲸鱼“坐”在切线上跟着倾斜；多条切线包络出一条渐开线；盖 C 章。 **节奏/动效**：切线滚动速度随拍点；波峰处火花点点；曲线笔触有手绘感。 | 纯代码 |
| **S09** | 0:40.36–0:44.04（3.68s） | **样张 D · 无穷 → 极限**<br>`PLATE D — INFINITY` | 0:40.36　If I approach infinity<br>0:41.92　Then you can be my limitations | 40.36 If I approach infinity：画面变成向消失点延伸的透视网格长廊，两侧数字 1, 10, 100, 1000… 奔涌后退，小鲸鱼缩成消失点里的一个蓝点；镜头持续向前。41.92 Then you can be my limitations：两条橙红括号/闸门从左右狠狠夹住画面，接着上下合拢，把无限长廊压停；顶部打上 LIMIT，蓝点被框进一个小方框，盖 D 章并短暂卡帧。 **节奏/动效**：持续 zoom-in 与数字加速；夹停瞬间顿帧 0.12s + 轻震。 | 纯代码 |

### 幕 2 · 切换试验（0:44.04–0:58.65）

四组切换：交流/直流、失明/眩晕、公元前后、双墨相融。前三个纯代码，最后的融合交给 AI 墨视频。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S10** | 0:44.04–0:47.27（3.23s） | **开关 · AC / DC**<br>`SWITCH — CURRENT` | 0:44.04　Switch my current<br>0:45.52　To AC, to DC | 44.04 Switch my current：工业闸刀开关占中央，手柄被扳下，蓝色电流线窜出。45.52 To AC, to DC：示波器方格纸上，正弦波（AC）与平直直流线（DC）随开关来回扳动互相切换；大肥鱼尾巴变成一根插头，眼珠跟着波峰跳；每次扳动，橙红字 AC / DC 交替弹出。 **节奏/动效**：扳闸闪白 1–2 帧；波形用示波器磷光余晖。 | 纯代码 |
| **S11** | 0:47.27–0:50.95（3.68s） | **失明 / 眩晕**<br>`BLIND — DIZZY` | 0:47.27　And then blind my vision<br>0:49.11　So dizzy, so dizzy | 47.27 And then blind my vision：两条浓墨黑带从上下合拢遮住大肥鱼的眼睛（只露出腮红和嘴），其余部分变暗、只剩描边与 HUD 亮着。49.11 So dizzy, so dizzy：整个画面开始旋转，蓝、橙同心圆环与重影字体绕中心打转，大肥鱼像陀螺被甩出一圈残影；文字 dizzy 重复叠印、左右错位。 **节奏/动效**：旋转加速；50.95 前一拍骤停并闪白复位到纸面。 | 纯代码 |
| **S12** | 0:50.95–0:54.74（3.79s） | **旅行 · AD / BC**<br>`TRAVEL — AD TO BC` | 0:50.95　Oh, we can travel<br>0:52.99　To AD, to BC | 50.95 Oh, we can travel：一条横向纸带（像车票/时间轴）在画面中央滑动，小鲸鱼趴在纸带上当乘客。52.99 To AD, to BC：纸带骤加速倒卷，巨大的年份与纪元字母左右翻转——AD 与 BC 两块铅字被滑轨对调；刻度尺在地平线上飞掠，窗外日月倒行。 **节奏/动效**：纸带滚动带速度线；AD/BC 交换时抖屏；尾部减速。 | 纯代码 |
| **S13** | 0:54.74–0:58.65（3.91s） | **双墨相融**<br>`UNITE — SO DEEPLY` | 0:54.74　And we can unite<br>0:56.79　So deeply, so deeply | 54.74 And we can unite：推入 V-03（蓝墨与橙墨在水中相遇、纠缠成云）；代码叠加两个相切的圆（蓝＝她、橙＝世界）在中央缓缓合并成一个双色套印圆。56.79 So deeply, so deeply：镜头继续下潜，墨色越叠越深，深度圆环一层层套入，左侧竖排 DEPTH −∞ 逐格加深；58.5 墨色铺满，闪白进副歌。 **节奏/动效**：V-03 轻推；圆环脉冲；末端 0.2s 白闪。 | V-03 + IM-03 |

### 幕 3 · 模拟版（0:58.65–1:13.53）

副歌 1：玻璃球里的模拟世界 → 满足保证章 → 按下 EXECUTE → 困在递归的屏幕笼中。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S14** | 0:58.65–1:06.17（7.52s） | **玻璃球里的世界**<br>`SIMULATION EDITION` | 0:58.65　If I can, if I can<br>1:00.57　Give you all the simulations<br>1:02.41　Then I can, then I can<br>1:04.29　Be your only satisfaction | 58.65 If I can, if I can：纸面中央弹出一只大玻璃罩/水晶球（静帧 IM-04 先出，62.41 起切 V-04 全屏推近），里面是一只圆滚滚的蓝鲸、一小片星夜海与月亮。60.57 Give you all the simulations：玻璃球四周一格一格亮起 12 个小「模拟窗」（点阵、正弦、海浪、猫、心、核爆…），像显示器阵列轮播微缩世界。62.41 Then I can, then I can：切进 V-04，慢推玻璃罩，里面小鲸眨眼、转头上望。64.29 Be your only satisfaction：橙红大印章 SATISFACTION GUARANTEED / 仅此一份 盖在右下；球内小鲸朝镜头微笑。 **节奏/动效**：玻璃球高光扫过；小窗格按八分音符依次亮起；印章落下轻震。 | IM-04 + V-04 |
| **S15** | 1:06.17–1:10.02（3.85s） | **让你快乐 → 执行**<br>`HAPPY — EXECUTE` | 1:06.17　If I can make you happy<br>1:07.99　I will run the execution | 66.17 If I can make you happy：切回奶油纸面，大肥鱼正面坐好，头顶冒出橙红小太阳和几颗蓝色爱心，尾巴开心拍地，纸面浮出手写体 HAPPY 弧线。67.99 I will run the execution：巨大的红色按键/压印杆从上方压下来，按钮写着 EXECUTE；69.0 按钮被按下，橙红墨浪从底部涨起，把纸面一点点染红，最后 0.3s 全是红与印章纹。 **节奏/动效**：按键压下重震 + 红闪；为下一镜「被关在模拟里」做红色进入。 | 纯代码 |
| **S16** | 1:10.02–1:13.53（3.51s） | **困在模拟**<br>`TRAPPED IN SIMULATION` | 1:10.02　Though we are trapped<br>1:11.20　In this strange, strange simulation | 70.02 Though we are trapped：红潮退去，露出细线构成的透视笼/网格房间，大肥鱼被关在中央，四周是扫描线与菱形网格。71.20 In this strange, strange simulation：画面像显示器一样一格一格缩小——原来笼子只是一个屏幕，外面还有更大的同样的笼子（德罗斯特递归）；文字 simulation 在四边重复、抖动、色散错位；最后猛地推入屏幕中央的黑点，白闪切回纸面。 **节奏/动效**：CRT 开机线、色散重影、递归缩放；末端白闪切 v2。 | 纯代码 |

### 幕 4 · 物类样张 E–H（1:13.53–1:28.34）

四张复古图版「样张 E–H」：茄子、番茄、虎斑猫、唯一神，每张 3.7 秒，AI 静帧 + 代码标注。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S17** | 1:13.53–1:17.16（3.63s） | **样张 E · 茄子**<br>`PLATE E — EGGPLANT` | 1:13.53　If I'm an eggplant<br>1:15.29　Then I will give u my nutrients | 73.53 If I'm an eggplant：IM-13（暖白纸上的复古植物图版：紫茄子与探头的小鲸鱼）入画，纸面感与上一镜硬切。左侧标签 PLATE E — SOLANUM 打字机打出。75.29 Then I will give u my nutrients：右侧营养表逐行弹出：Potassium 421 mg / Fiber 4.2 g / LOVE 100% DV，每行配小印章；底部茄子横切面缓慢旋转，紫色小网点飘落。 **节奏/动效**：静帧轻推 1.03→1.0；营养表按八分音符逐行；盖章轻震。 | IM-13 |
| **S18** | 1:17.16–1:20.93（3.77s） | **样张 F · 番茄**<br>`PLATE F — TOMATO` | 1:17.16　If I'm a tomato<br>1:18.93　Then I will give you antioxidants | 77.16 If I'm a tomato：IM-14（番茄与探头小鲸的复古图版）替换画面，标签 PLATE F — TOMATO。78.93 Then I will give you antioxidants：右侧出现一个由蓝/橙小球与连线组成的分子结构图缓慢自转，球上写 LyC / O₂ / •OH，小鲸伸鼻子去闻番茄；盖 F 章。 **节奏/动效**：分子球节点发光呼吸；静帧摇移 ±8px。 | IM-14 |
| **S19** | 1:20.93–1:24.60（3.67s） | **样张 G · 虎斑猫**<br>`PLATE G — TABBY CAT` | 1:20.93　If I'm a tabby cat<br>1:22.56　Then I will purr for your enjoyment | 80.93 If I'm a tabby cat：IM-15（虎斑猫睡成一团，小鲸靠在旁边）入画，标签 PLATE G — TABBY CAT。82.56 Then I will purr for your enjoyment：从猫身上向外扩散的橙色声波弧线随节奏一波波推出，画面底部实时画出一条「呼噜」波形；PURR 拟声字弹跳；猫耳朵轻抖（代码做 1–2° 旋转）。 **节奏/动效**：声波弧三组同心环循环；波形随歌曲起音跳动。 | IM-15 |
| **S20** | 1:24.60–1:28.34（3.74s） | **样张 H · 唯一神**<br>`PLATE H — GOD` | 1:24.60　If I'm the only God<br>1:26.21　Then you're the proof of my existence | 84.60 If I'm the only God：IM-16（巨鲸悬浮在星海与曼陀罗光环中央，下方是黑色海面）压暗入画，标签 PLATE H — GOD；光环缓慢自转。86.21 Then you're the proof of my existence：画面底部出现一枚小小暖白光点/眼睛（「你」），从它发出一根细线连向鲸鱼；右侧落章 PROOF OF EXISTENCE — WITNESS: YOU。镜头缓缓推近。 **节奏/动效**：光环旋转、星尘漂浮；光点呼吸；末端定格里 YOU 闪烁。 | IM-16 |

### 幕 5 · 角色切换（1:28.34–1:42.93）

F/M、AM/PM、S/M 三组快切 + 入定螺旋；「你」和「她」的波在这一幕结尾靠拢。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S21** | 1:28.34–1:31.44（3.1s） | **F / M**<br>`SWITCH — GENDER` | 1:28.34　Switch my gender<br>1:29.91　To F, to M | 88.34 Switch my gender：画面中央一枚双掷拨动开关，左右两块椭圆肖像牌（IM-17 拆成左右两半）随开关翻面。89.91 To F, to M：左牌（系粉蝴蝶结的小鲸）与右牌（戴船长帽的小鲸）轮番翻到正面、压上 F / M 大字母；蓝、粉两色墨版左右错位滑动再套准。 **节奏/动效**：翻牌用 scaleY 翻转；两字母砸下抖屏。 | IM-17 |
| **S22** | 1:31.44–1:35.28（3.84s） | **AM / PM**<br>`SWITCH — DAY AND NIGHT` | 1:31.44　And then do whatever<br>1:33.52　From AM to PM | 91.44 And then do whatever：一只巨大的 24 小时钟盘占满画面，大肥鱼趴在时针上被带着转圈，随手拨动各种小开关（灯、雨、心、星）像在玩世界。93.52 From AM to PM：钟盘半圈变成白昼（奶油底+太阳），半圈变成夜（深蓝+月亮星星）；指针跨过 12 点扫出日出到日落的弧线；大字 AM 与 PM 分居两侧。 **节奏/动效**：指针扫过时昼夜图层擦除切换；小开关逐个弹起。 | 纯代码 |
| **S23** | 1:35.28–1:38.93（3.65s） | **S / M**<br>`SWITCH — ROLE` | 1:35.28　Oh, my switch role<br>1:37.32　To S, to M | 95.28 Oh, my switch role：两张角色牌从 IM-17 的左右半张滑出，被放进写着 S. 和 M. 的两个印章框里，彼此交换位置。97.32 To S, to M：两个框重叠成一副双色套印的圆环（S 在上、M 在下），像一枚齿轮咬合；背景开始出现微弱的旋转螺旋，为入定铺垫。 **节奏/动效**：交换时滑轨加速；咬合瞬间亮环。 | IM-17 |
| **S24** | 1:38.93–1:42.93（4s） | **入定**<br>`THE TRANCE` | 1:38.93　So we can enter<br>1:40.93　The trance, the trance | 98.93 So we can enter：画面只剩深蓝墨底，一圈圈同心螺旋/钟摆线从中心荡开。100.93 The trance, the trance：大肥鱼的浅蓝剪影被拉长成两道在螺旋上追逐的影子，TRANCE 大字沿圆周旋转；镜头轻轻左右摆（与拍点同频）；文字残影逐圈淡出。 **节奏/动效**：螺旋旋转与摆动随拍；字重影叠加；末端收束到中心。 | 纯代码 |

### 幕 6 · 套准与离版（1:42.93–1:57.50）

振动同频 → 套准成完整印品 → 「You have left」五连：暖光被抽走、蓝图一张张飞离、只剩小鲸独坐留白。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S25** | 1:42.93–1:46.74（3.81s） | **振动同频**<br>`VIBRATIONS` | 1:42.93　If I can, if I can<br>1:44.92　Feel your vibrations | 102.93 If I can, if I can：黑底上并排两条示波器光带——钴蓝（她）与暖白（你）——各自起伏。104.92 Feel your vibrations：两条波频率/相位逐渐靠近，环形振动圈从两者之间向外扩散；最后几拍两条波完全同相重合，叠成一条更亮的光带，画面随拍脉动。 **节奏/动效**：波形由音频 RMS/ONSET 实时驱动；同相瞬间亮闪。 | 纯代码 |
| **S26** | 1:46.74–1:50.30（3.56s） | **套准完成**<br>`REGISTERED` | 1:46.74　Then I can, then I can<br>1:48.69　Finally be completion | 106.74 Then I can, then I can：两张半幅印版（IM-18 拆成蓝版与暖光版）从两侧滑入中央，错位逐渐收拢，套准十字从 8px 偏移归零。108.69 Finally be completion：两版「咔」地咬合成一张完整印品——圆滚滚的大肥鱼在奶油纸上完全套准、色彩饱满；弹出一圈套准靶与 REGISTERED ✓ 章；整幅画亮一下。 **节奏/动效**：偏移 8px→0 缓动；咬合顿帧 + 微震；印章落下。 | IM-18 |
| **S27** | 1:50.30–1:57.50（7.2s） | **离版 / 留白**<br>`YOU HAVE LEFT` | 1:50.30　Though you have left<br>1:51.98　You have left<br>1:52.89　You have left<br>1:53.75　You have left<br>1:54.65　You have left<br>1:55.60　You have left me in isolation | 110.30 Though you have left：刚套准的印品里，暖光一层暗下去、被抽走（画面变冷，月亮落下，鲸鱼身上的高光退去），只剩冷蓝的它。111.98–115.60 五句 You have left：一叠同样的蓝图一张张被风掀走（V-05 纸页飞起 + 代码叠印的蓝鲸纸页逐张错位飞离），每飞走一张，桌上剩下的画更空、更小、更冷。115.60 You have left me in isolation：只余一张纸，小小的大肥鱼独自坐在巨大的奶油色空白中央；它右边留着虚线勾出的空暖光轮廓（「你」的位置）；四角裁切线外一片安静。 **节奏/动效**：五句对应五次飞页与五声轻响；孤立镜保持 1.8s 不动，只留纸纹与缓慢推近；末尾渐冷。 | V-05 + IM-05 |

### 幕 7 · 擦除与过载（1:57.50–2:27.45）

橡皮擦除 → 残影裂心 → 红笔批改挑战神 → 印厂过载 BUILD，直撞进已有高潮段。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S28** | 1:57.50–2:01.80（4.3s） | **擦除**<br>`ERASE THE FRAGMENTS` | 1:57.95　If I can, if I can<br>1:59.81　Erase all the pointless fragments | 117.50 If I can, if I can：纸面重新亮起，回到那张孤零零的蓝色小鲸画。119.81 Erase all the pointless fragments：巨大的白色橡皮从右侧推入（IM-06 → V-06 继续擦），把纸张边缘、装饰、文字、甚至鲸鱼的一角一点点擦成纸白；擦下的碎片变成蓝色碎屑与尘埃，字符如纸屑掉落。 **节奏/动效**：橡皮用遮罩位移擦除；碎屑粒子；镜头轻推。 | IM-06 + V-06 |
| **S29** | 2:01.80–2:05.33（3.53s） | **残影与裂心**<br>`MAYBE — DISHEARTENED` | 2:01.80　Then maybe, then maybe<br>2:03.55　You won't leave me so disheartened | 121.80 Then maybe, then maybe：被擦过的地方浮出淡淡残影——先前样张的轮廓（点阵、圆、猫耳、光环）一闪一闪地想重印出来。123.55 You won't leave me so disheartened：残影聚成一颗小小的蓝色网点爱心，随即从中间裂成两半，橙色裂痕像烫伤一样渗开；纸面被揉出一道折痕。 **节奏/动效**：残影闪回 4–5 个；裂心是网点被垂直撕开；音画重拍。 | 纯代码 |
| **S30** | 2:05.33–2:14.38（9.05s） | **非法论证**<br>`CHALLENGING YOUR GOD` | 2:05.33　Challenging your God<br>2:08.42　You have made some<br>2:10.74　Illegal arguments | 125.33 Challenging your God：IM-16 神鲸曼陀罗再次出现，但这次像被红笔批改的校样：镜头上摇，一道红叉从光环顶部划下。128.42 You have made some：画面变成一张「论证清单/审稿单」，几条横线被逐条打字填上（傲慢的衬线斜体），每行旁出现批注圈。130.74 Illegal arguments：一枚枚橙红大章 ILLEGAL / REJECTED / ✗ 逐行砸下盖住清单，红印泥飞溅；神鲸被红叉划掉。 **节奏/动效**：红章逐行砸落（约每 0.3s）；机位轻晃；镜头慢慢拉高，为过载蓄力。 | IM-16 |
| **S31** | 2:14.38–2:27.45（13.07s） | **过载**<br>`OVERLOAD — BUILD` | —（器乐） | 器乐过载段。画面切进印厂红色警报：橙红警示斜纹背景滚动，印刷机越转越快（代码 + V-07，138.0–143.0 播放 5s），一叠叠错误页在空中乱飞；左上错误日志疯狂滚动（ERR 05 / MISREGISTER / ILLEGAL / OVERLOAD…），中央计数器随拍从 01 跳到 99；右侧大圆压力表指针顶进红区；134.38–147.45 每拍闪过一张旧样张（A–H、神、心、核爆），每张都被盖 EXECUTE；最后 2 秒所有线条向中心收束成一个亮点，猛震、白闪 0.1s——直接撞进已有 climax（147.48 RUN 01 纸面）。 **节奏/动效**：速度逐拍加快；闪回帧每拍一次；末尾 0.4s 收束成白；衔接 climax 开头。 | IM-07 + V-07 |

### 幕 8 · 执行（已有成片）（2:27.45–2:43.30）

已完成的 15.85 秒成片（六次执行 + 1–6 计数 + 瞳孔 + 核爆 + 收束），一个像素都不改。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S32** | 2:27.45–2:43.30（15.85s） | **EXECUTION（已有成片，保持原样）**<br>`EXECUTION — SIX RUNS` | 2:27.48　Execution, execution<br>2:29.14　Execution, execution<br>2:31.19　Execution, execution<br>2:32.94　Execution, execution<br>2:34.84　Execution, execution<br>2:36.69　Execution, execution<br>2:38.79　Ein, dos<br>2:39.66　Trios, ne<br>2:40.45　Fem, liu<br>2:41.31　Execution | 沿用已完成的 climax 成片（见 ../climax/README.md）：RUN 01 纸面（147.48）→ RUN 02 夜海鲸跃（149.10）→ RUN 03 蓝图（151.15）→ RUN 04 热成像（152.92）→ RUN 05 套印错位（154.80）→ RUN 06 光浪（156.65）→ COUNT 1–6（158.79）→ HOLD 瞳孔与 ENTER（161.31）→ BLAST 海面核爆（162.16，重音 162.58）→ CODA 回到纸面（162.96–163.30）。素材全部已就位；注意：162.23 的 If I can, if I can 已在 CODA 下方进入，接 S33。 **节奏/动效**：不改动。 | climax/whale_moon + climax/wave + climax/nuke + climax/eye |

### 幕 9 · 再版（2:43.30–2:56.96）

爆炸之后：余波→章阵再版→焦痕回魂→冷静地再执行一次→纸环套住自己，转入暖色。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S33** | 2:43.30–2:44.07（0.77s） | **余波**<br>`AFTERMATH` | 2:42.23　If I can, if I can（162.23 起，已在 CODA 下方进入） | 穿过 coda 的白纸面，烟尘从纸边慢慢退去；纸面中央的小鲸剪影还在，旁边一枚刚盖下的 EXECUTION 章正在冷却（橙红缓慢变暗）；「If I can, if I can」的尾音在纸面回响。 **节奏/动效**：极缓慢推近；纸灰飘落；安静对比后接下一拍。 | 纯代码 |
| **S34** | 2:44.07–2:49.61（5.54s） | **再版**<br>`GIVE THEM ALL THE EXECUTION` | 2:44.07　Give them all the execution<br>2:46.05　Then I can, then I can<br>2:47.75　Be your only execution | 164.07 Give them all the execution：一张橡皮图章矩阵（8×6）从上方压下，整片 EXECUTION 小章按行列此起彼伏砸在纸面，每枚小章里都嵌着一只极小的大肥鱼；越印越密。166.05 Then I can, then I can：机位沿章阵快速横移，印章密密麻麻铺满全屏，计数 ×64 跳字。167.75 Be your only execution：所有小章同时静止、褪色、消失，只剩正中央一枚橙红章亮着，扩散出一圈套准环与竖排小字 ONLY ONE；章里的小鲸睁开眼。 **节奏/动效**：印章按十六分音符成行落下；横移带运动模糊；只剩一枚时骤静、心跳式脉动。 | 纯代码 |
| **S35** | 2:49.61–2:51.77（2.16s） | **焦痕回魂**<br>`IF I CAN HAVE YOU BACK` | 2:49.61　If I can have you back | 169.61 If I can have you back：切到一张烧焦边缘的印张（IM-08 → V-08 3 秒：余烬明灭、细烟上升），纸中央那只蓝色小鲸还完好；烧穿的缺口恰好是一个人的形状（留白），边缘在发亮；镜头极慢推近，像想把那块空白重新印回来。 **节奏/动效**：V-08 全屏；缺口透进一束暖光；轻微热浪扭曲。 | IM-08 + V-08 |
| **S36** | 2:51.77–2:53.11（1.34s） | **再执行**<br>`I WILL RUN THE EXECUTION` | 2:51.77　I will run the execution | 171.77 I will run the execution：切回极简奶油纸面，一根巨大的压杆/印章笔直砸下，砸出一枚端正的橙红章 EXECUTION（与 climax 爆炸式不同，这一枚冷静、按部就班），墨迹沿纸纤维渗开；机位随冲击下沉 6px。 **节奏/动效**：砸下顿帧 + 墨迹扩散 0.2s；短促震动。 | 纯代码 |
| **S37** | 2:53.11–2:56.96（3.85s） | **困在环里**<br>`TRAPPED IN THE LOOP` | 2:53.11　Though we are trapped<br>2:54.80　We are trapped, ah | 173.11 Though we are trapped：纸面自己卷起来，卷成首尾相接的纸环（IM-09 → V-09 4 秒：纸带在空中转成闭环，蓝色网点海浪与鲸鱼图案环绕其上）。174.80 We are trapped, ah：镜头钻进纸环内侧，大肥鱼在环上绕圈追自己尾巴，画面 360° 跟着转；trapped 沿环重复；越转越慢，最后纸环尾巴松开、被看不见的手抽走。 **节奏/动效**：V-09 全屏；环上小鲸循环跑动；末端 0.35s 减速至静止，色调转暖粉切入情书段。 | IM-09 + V-09 |

### 幕 10 · 情书版与结束（2:56.96–3:31.93）

情书版：玫粉专色登场（研习、问答、爱的代数式、粉海里的鲸）→ 版权页 → 最后一枚章 → 片尾淡出。

| 镜号 | 时间 | 镜头 | 歌词与时间 | 画面、动效与节奏 | 素材 |
|---|---|---|---|---|---|
| **S38** | 2:56.96–3:00.78（3.82s） | **情书版 · 研习**<br>`STUDY NOTES ON LOVE` | 2:56.96　I've studied, I've studied<br>2:58.79　How to properly lo-o-ove | 176.96 I've studied, I've studied：全片第一次出现玫粉（情书专色）：奶油纸面洇开淡粉水渍（IM-10 → V-10，177.20 起全屏 6 秒，粉墨慢慢开成心形）。左侧像论文/读笔：STUDY NOTES — ON PROPERLY LO-O-OVE，一条条小字用 Georgia 斜体逐行写出，脚注 ①②③。178.79 How to properly lo-o-ove：lo-o-ove 被拉宽字距，粉墨恰在词后开成心形。 **节奏/动效**：V-10 轻推；文字按节拍逐行；粉色以柔光/正片叠底上纸。 | IM-10 + V-10 |
| **S39** | 3:00.78–3:04.33（3.55s） | **问答**<br>`QUESTION ME` | 3:00.78　Question me, question me<br>3:02.43　I can answer all lo-o-ove | 180.78 Question me, question me：画面变成一张情书问卷：左列写着问题（Q1 你快乐吗？ / Q2 你会留下吗？ / Q3 爱是什么？），右下是蓝色圆珠笔画的答题框。182.43 I can answer all lo-o-ove：每个框里被盖上粉色对勾，最后盖一枚圆圆的大章 ALL CORRECT — 情书版；背景粉墨一层层晕。 **节奏/动效**：勾选逐个出现；印章落下轻震；手写感文字。 | 纯代码 |
| **S40** | 3:04.33–3:07.97（3.64s） | **爱的代数式**<br>`THE ALGEBRAIC EXPRESSION OF LOVE` | 3:04.33　I know the algebraic expression of lo-o-ove | 184.33 I know the algebraic expression of lo-o-ove：回到干净纸面，整幅只用文字与公式：居中超大号衬线斜体写出爱的方程——LOVE = lim (t→∞) (1 + 1/n)ⁿ 风格的一行大公式自左向右“写”出来，变量是心形、鲸鱼、时间 t；下方画出心形线 r = 2(1 − cos θ) 的极坐标曲线，粉墨沿曲线流动，最后曲线闭合，变成一颗饱满的玫粉色心，心中央探出小鲸的眼睛。落款 Q.E.D. — 证毕。 **节奏/动效**：公式逐符号浮现；曲线极坐标绘制并抖动收尾；心形成型时轻微发光。 | 纯代码 |
| **S41** | 3:07.97–3:13.46（5.49s） | **自由与困在爱里**<br>`TRAPPED IN LO-O-OVE` | 3:07.97　Though you are free<br>3:09.26　I am trapped<br>3:10.24　Trapped in lo-o-ove | 187.97 Though you are free：纸面右上角，一枚暖光小点像飞走的蒲公英/纸片轻轻飘出画框（「你」是自由的），镜头没有追。189.26 I am trapped：镜头回到画面中央——一整片玫粉色黄昏海（V-11：小蓝鲸在粉海里安静漂浮，低垂的奶油色月亮）。190.24 Trapped in lo-o-ove：水面荡开一圈圈心形涟漪，小鲸被一圈柔和的粉光环轻轻围住，像戴上戒指；它眯眼笑；右侧竖排 TRAPPED IN LO-O-OVE，左上 HUD 变成 EDITION 07 — ROSE INK。 **节奏/动效**：V-11 全屏 4.2s，柔和推近；心形涟漪随拍扩散；色调彻底转暖。 | IM-11 + V-11 |
| **S42** | 3:13.46–3:25.56（12.1s） | **版权页**<br>`COLOPHON` | —（器乐） | 器乐尾奏。193.46 镜头从粉海慢慢拉远：原来那是贴在墙上的一张印刷品（IM-12 → V-12 6 秒：晨光里贴在暖白墙上的海报，窗影缓缓掠过，纸角轻掀）。199.0 起右侧空白墙面逐行浮出印刷体版权/片尾信息：world.execute(me); / 原曲：Mili / 非官方同人 PV — 请勿商用 / 大肥鱼（DeepSeek 蓝鲸二创）/ AI GENERATED IMAGERY · 本片含 AI 生成画面 / 六次执行 · 试印版，一行行钉在墙上像铅字排好。 **节奏/动效**：V-12 全屏慢放；文字逐行打字；浮尘与窗影移动；204–205.5 渐暗准备落章。 | IM-12 + V-12 |
| **S43** | 3:25.56–3:26.00（0.44s） | **最后一枚章**<br>`THE LAST STAMP` | 3:25.56　Execution | 205.56 音乐最后一句 Execution：清脆一声，一枚小小的玫红色圆章盖在片尾海报右下角，章文 EXECUTED WITH LOVE / 以爱执行；章面轻轻发亮。 **节奏/动效**：落章 + 轻震 + 小光晕；拍点对齐。 | 纯代码 |
| **S44** | 3:26.00–3:31.93（5.93s） | **片尾**<br>`END CARD` | —（器乐） | 206.00 画面收束为奶油纸面（或由墙面化开）：正中是小标题 world.execute(me); 与一只蜷着打瞌睡的蓝色大肥鱼，旁边一颗小粉心；下方两行小字 FIN / 完 与 含 AI 生成画面 · 非官方同人二创；更小一行 Mili — world.execute(me); · fan-made proof edition。211.0 起缓缓暗到墨黑，最后一秒只剩一点粉与蓝的光斑，fade out。 **节奏/动效**：极慢淡出；纸纹与颗粒保留；211.93 完全黑。 | 纯代码 |

## 4. 素材总清单

### 4.1 图片：18 张（banana Pro，16:9，4K 优先 / 至少 2K，无负向提示词）

| ID | 输出文件名（images/out/） | 用途（镜 / 时间） | 首帧给 | 参考图（images/refs/） |
|---|---|---|---|---|
| IM-01 | `IM-01_ink_bloom_title.jpg` | 墨醒（片名底） · S02 片名底图；V-01 首帧 | V-01 | ref_ink.jpg |
| IM-02 | `IM-02_press_room.jpg` | 夜里的印刷车间 · S03 片名·印厂；V-02 首帧 | V-02 | ref_nightsea_whale.jpg（只参考色调与颗粒） |
| IM-03 | `IM-03_two_inks.jpg` | 双墨相融 · S13「And we can unite / So deeply」；V-03 首帧 | V-03 | ref_ink.jpg |
| IM-04 | `IM-04_whale_in_sim.jpg` | 玻璃球里的世界 · S14「Give you all the simulations / Be your only satisfaction」；V-04 首帧 | V-04 | ref_mascot.jpg、ref_nightsea_whale.jpg（只参考球内夜海氛围） |
| IM-05 | `IM-05_paper_sheets.jpg` | 被风掀起的纸页 · S27「You have left ×5」；V-05 首帧 | V-05 | ref_print_poster.jpg（只参考纸色与网点纸感） |
| IM-06 | `IM-06_erased_whale.jpg` | 被擦掉一半的小鲸 · S28「Erase all the pointless fragments」；V-06 首帧 | V-06 | ref_mascot.jpg |
| IM-07 | `IM-07_press_overload.jpg` | 过载的印厂 · S31 过载 BUILD；V-07 首帧 | V-07 | — |
| IM-08 | `IM-08_scorched_print.jpg` | 烧焦边缘的印张 · S35「If I can have you back」；V-08 首帧 | V-08 | ref_mascot.jpg |
| IM-09 | `IM-09_paper_loop.jpg` | 首尾相接的纸环 · S37「Though we are trapped / We are trapped, ah」；V-09 首帧 | V-09 | ref_print_poster.jpg（只参考蓝白网点纸感） |
| IM-10 | `IM-10_pink_ink.jpg` | 粉墨成心 · S38/S39/S40 情书版底图；V-10 首帧 | V-10 | ref_ink.jpg（只参考墨在水中的质感，颜色换粉） |
| IM-11 | `IM-11_pink_ocean.jpg` | 粉色黄昏海 · S41「I am trapped / Trapped in lo-o-ove」；V-11 首帧 | V-11 | ref_mascot.jpg、ref_nightsea_whale.jpg（只参考海面质感与月亮构图） |
| IM-12 | `IM-12_final_poster.jpg` | 墙上的成品海报 · S42 版权页 COLOPHON；V-12 首帧 | V-12 | ref_mascot.jpg |
| IM-13 | `IM-13_eggplant_plate.jpg` | 图版 E · 茄子 · S17「If I'm an eggplant / nutrients」 | —（静帧直接入片） | ref_print_poster.jpg（只参考印刷质感与纸色）、ref_mascot.jpg |
| IM-14 | `IM-14_tomato_plate.jpg` | 图版 F · 番茄 · S18「If I'm a tomato / antioxidants」 | —（静帧直接入片） | ref_print_poster.jpg（只参考印刷质感与纸色）、ref_mascot.jpg |
| IM-15 | `IM-15_tabby_plate.jpg` | 图版 G · 虎斑猫 · S19「If I'm a tabby cat / purr for your enjoyment」 | —（静帧直接入片） | ref_print_poster.jpg（只参考印刷质感与纸色）、ref_mascot.jpg |
| IM-16 | `IM-16_god_plate.jpg` | 图版 H · 唯一神 · S20「If I'm the only God / proof of my existence」；S30「Challenging your God」复用 | —（静帧直接入片） | ref_nightsea_whale.jpg（鲸的体态与夜海质感） |
| IM-17 | `IM-17_portrait_fm.jpg` | 双联肖像 F / M · S21「Switch my gender / To F, to M」；S23「To S, to M」 | —（静帧直接入片） | ref_mascot.jpg、ref_print_poster.jpg（版式质感） |
| IM-18 | `IM-18_registered_whale.jpg` | 套准的印品 · S26「Finally be completion」 | —（静帧直接入片） | ref_mascot.jpg |

### 4.2 视频：新增 12 段（Kling 4.5 Preview · 1080P · 16:9 · 首帧图生视频）

| ID | 文件夹 | 时长 | 入片时间窗（用量） | 首帧 | 预估消耗（分） | 用途 |
|---|---|---|---|---|---|---|
| V-01 | `videos/V01_ink_bloom/` | 5s | 0:13.20–0:18.20（用 5s） | IM-01 | ≈272 | S02 片名「world.execute(me);」底图 |
| V-02 | `videos/V02_press_room/` | 5s | 0:18.20–0:22.40（用 4.2s） | IM-02 | ≈272 | S03 片名·印厂 |
| V-03 | `videos/V03_two_inks/` | 4s | 0:54.90–0:58.60（用 3.7s） | IM-03 | ≈218 | S13「And we can unite / So deeply, so deeply」 |
| V-04 | `videos/V04_whale_in_sim/` | 4s | 1:02.41–1:06.10（用 3.69s） | IM-04 | ≈218 | S14「Then I can, then I can / Be your only satisfaction」 |
| V-05 | `videos/V05_paper_sheets/` | 4s | 1:52.00–1:55.55（用 3.55s） | IM-05 | ≈218 | S27「You have left ×5」 |
| V-06 | `videos/V06_erased_whale/` | 5s | 1:59.85–2:04.65（用 4.8s） | IM-06 | ≈272 | S28「Erase all the pointless fragments」 |
| V-07 | `videos/V07_press_overload/` | 5s | 2:18.00–2:23.00（用 5s） | IM-07 | ≈272 | S31 过载 BUILD（134.38–147.45 内使用 5s） |
| V-08 | `videos/V08_scorched_print/` | 3s | 2:49.65–2:52.65（用 3s） | IM-08 | ≈163 | S35「If I can have you back」 |
| V-09 | `videos/V09_paper_loop/` | 4s | 2:53.11–2:56.96（用 3.85s） | IM-09 | ≈218 | S37「Though we are trapped / We are trapped, ah」 |
| V-10 | `videos/V10_pink_ink/` | 6s | 2:57.20–3:03.20（用 6s） | IM-10 | ≈327 | S38–S40 情书版背景（177.20–183.20） |
| V-11 | `videos/V11_pink_ocean/` | 5s | 3:09.26–3:13.46（用 4.2s） | IM-11 | ≈272 | S41「I am trapped / Trapped in lo-o-ove」 |
| V-12 | `videos/V12_final_poster/` | 6s | 3:13.46–3:19.20（用 5.74s） | IM-12 | ≈327 | S42 版权页 COLOPHON（193.46–199.20） |
| | **合计** | **56s** | | | **≈3048** | |

> 计价口径：Kling 4.5 Preview 1080P 实测 **54.43 分/秒**（8s=435.43，6s=326.57；见 12-22 账单）。每个任务的时长按「实际入片秒数向上取整」设定，避免上次「生成 8 秒只用 2 秒」的浪费。若平台调价，以工具返回的 `credit` 为准。
>
> 每段视频生成参数完全相同：`model=kling-video-v4.5-preview, resolution=1080P, aspect_ratio=16:9, first_frame=本文件夹/first_frame.jpg`，**不传 generate_audio**（该模型不支持，传了会报错且不扣费）。

### 4.3 沿用 climax 的已有素材（不重新生成）

| 文件 | 用途 | 说明 |
|---|---|---|
| `../climax/assets/raw/plate_whale_moon.jpg` + `seq/whale_moon/`（193 帧） | S32 RUN 02 夜海鲸跃 / RUN 04 热成像 | 1920×1080 24fps 帧序列，已在用 |
| `../climax/assets/raw/plate_light_wave.jpg` + `seq/wave/`（193 帧） | S32 RUN 06 光浪 | 同上 |
| `../climax/assets/raw/plate_nuke.jpg` + `seq/nuke/`（193 帧） | S32 BLAST 海面核爆 | 同上 |
| `../climax/assets/raw/plate_eye.jpg` + `seq/eye/`（145 帧） | S32 HOLD 瞳孔 | 同上 |
| `../climax/assets/raw/plate_ink.jpg` | 备选（未用） | 新版片名墨用 IM-01 重新生成 4K 版；旧图可留作备选 |

> 原 climax 4 段视频是用 8s/8s/8s/6s 生成的，但实际只用了其中约 2s/2.1s/0.9s/0.8s；这次不重复生成它们。**S32 整段保持原样，不需要新素材。**

## 5. 素材回收后的制作顺序（接下来我做什么）

1. **你**：按 `images/TASKBOOK.md` 生成 18 张图 → 全部放进 `pv/film/images/out/`（文件名保持 `IM-xx_xxx.jpg`）→ 回传给我。
2. **我**：逐张验收（构图 / 角色一致 / 无字 / 分辨率），不合格的标出来让你只重生成那几张；合格后把每张首帧图复制到对应 `videos/Vxx_…/first_frame.jpg`，并把 12 个视频文件夹打包好给你分发。
3. **你 + 朋友（或你统一跑）**：各自用 WorkBuddy 按 `videos/Vxx/TASK.md` 生成 1 条视频，把 mp4 放回对应 `videos/Vxx_…/out/`（或把整个文件夹回传）。
4. **我**：逐条验收（分辨率 1920×1080、时长、首帧一致、无水印无文字、无崩坏），不合格只重跑单条；同时把 mp4 用 ffmpeg 拆成 24fps 帧序列（和 climax 相同）。
5. **我**：在 climax 同一套技术上搭建 `film/` 渲染工程（新增 S01–S31、S33–S44 的版式与动效，读取 18 张静帧 + 12 段帧序列 + climax 已有素材），先出 30 张关键帧与你确认观感，再 3–4 段并行渲染全片 1080p60（参考：climax 951 帧 3 进程 1.5 分钟；全片 12716 帧预计 20–35 分钟，主要取决于代码复杂度）。
6. **我**：用 `pv/upscale/` 把成片 2× 超分到 3840×2160@60，输出 4K 母版与轻量分享版（见 `../upscale/README.md`）。

## 6. 预算（按实测单价）

- 新增 12 段视频合计 **56s** × 54.43 分/秒 ≈ **3048 分**（若 4 位朋友均分，每人约 762 分；分组建议见 videos/README.md：约 816 / 708 / 600 / 926 分）。
- 18 张 banana Pro 图片：按你的渠道单价（预计几十到百余分；如果 4K 档更贵，可把非首帧的静帧降到 2K，首帧图保持 4K）。
- 超分：本机 RTX 2080 Max-Q 运行，**0 积分**，只耗电与时间。
- 无任何隐藏消耗：本次计划只依赖 12 条视频 + 18 张图；若某条视频重跑，只增加那一条（单条 164–327 分）。

## 7. 合规提醒（发布时）

- **含 AI 生成画面**：在标题栏 / 简介 / 置顶 / 详情页写明；片中 S42 版权页已有 `AI GENERATED IMAGERY` 字样。
- **原曲**：Mili《world.execute(me);》按官方指引仅限个人、非商业二创；不要开启变现 / 商单 / 付费下载。
- **角色**：大肥鱼是 DeepSeek 蓝鲸的二次创作，非官方，不暗示官方背书。
- **光敏警告**：S32（已有 climax）含高频闪白，公开发布请加闪光警告。
- 参考过的方法论（非素材）：Nyankomintsu 的 Claude 版、MisakaZentai 的 dsh 版；本片未使用其任何画面或音频素材。
