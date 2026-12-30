# tools/upscale — 4K 超分（1080p60 → 3840×2160）

用 **Real-ESRGAN (ncnn-vulkan)** + ffmpeg 封装的分块超分脚本 `upscale4k.sh`：ffmpeg 抽帧 → ncnn 目录超分 → 分块 x264 编码 → 无损拼接 → 合回输入音轨。纯本地 GPU，0 平台积分。

> **Real-ESRGAN 可执行文件（51 MB，含模型）不随仓库分发**，请按下节自行下载。仓库只提供脚本。

## 1. 安装 Real-ESRGAN（一次性）

1. 从 xinntao/Real-ESRGAN 官方 Release 下载 Windows 版（2022-04-24）：
   `https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesrgan-ncnn-vulkan-20220424-windows.zip`
   （SHA-256：`07e49f7cbb4ede01ae4dd4c399d3a7e5846e3d2085c3128eff881e55cb7b1a0c`）
2. 解压到 `tools/upscale/realesrgan/`，确认存在：
   `tools/upscale/realesrgan/realesrgan-ncnn-vulkan.exe` 与 `tools/upscale/realesrgan/models/`。
3. ffmpeg 用仓库依赖 `ffmpeg-static`（`npm install` 后自动可用；也可 `FFMPEG=/path/to/ffmpeg` 指定）。
4. 需要可用的 Vulkan GPU（NVIDIA 建议；见 §2 设备号）。

```
tools/upscale/
├── upscale4k.sh
├── README.md
└── realesrgan/              ← 你解压到这里（git 忽略）
    ├── realesrgan-ncnn-vulkan.exe
    └── models/
```

## 2. 用法

```bash
# 整片 4K（发布版母版 → out/final/film_final_4k.mp4）
bash tools/upscale/upscale4k.sh -i out/final/film_final_1080p60.mp4 -o out/final/film_final_4k.mp4 --chunk 450

# 只超一段（成片内相对时间，秒；例：高潮段 147.45–150.45 → 以 climax 片段为输入时用 0–3）
bash tools/upscale/upscale4k.sh -i out/climax/climax_1080p60.mp4 -o out/climax/climax_4k_test.mp4 --from 1.45 --to 3.45

# 参数示例：更快编码 / 换模型 / 显存更小
bash tools/upscale/upscale4k.sh -i in.mp4 -o out.mp4 --preset medium --chunk 900
bash tools/upscale/upscale4k.sh -i in.mp4 -o out.mp4 --model realesrgan-x4plus-anime
bash tools/upscale/upscale4k.sh -i in.mp4 -o out.mp4 --tile 128 --jobs 1:2:2
```

| 选项 | 默认 | 说明 |
|---|---|---|
| `-i / -o` | 必填 | 输入 1080p 视频 / 输出 4K mp4 |
| `--from S --to T` | 整条 | 只处理 `[S, T)` 区间（秒），按输入视频内的时间 |
| `--fps N` | 60 | 输入帧率 |
| `--model` | `realesr-animevideov3` | 主推：对平涂色块、文字、网点、纸张颗粒最稳；`realesrgan-x4plus-anime` 更锐但慢、偶有过度描边；`realesrgan-x4plus` 对照片细节更强、对文字可能发软 |
| `--crf` | 16 | x264 质量（越小越清晰越大） |
| `--preset` | `slow` | x264 速度（`medium` 省 25–30 分钟，同 CRF 差异很小） |
| `--chunk` | 600 | 每批帧数（约 10s@60fps；峰值临时磁盘约 8 GB；磁盘紧可 `450`/`300`） |
| `--gpu` | 1 | Vulkan 设备号（本机 0=Intel 核显、1=NVIDIA；见下） |
| `--tile` | 256 | ncnn 分块（显存不足调 128） |
| `--jobs` | `2:4:4` | load:proc:save 线程 |
| `--keep` | 关 | 保留 `_work/` 临时帧 |
| `--resume` | 关 | **续跑**：沿用 `_work/<输入>_<输出>/` 里已完成的批与 `state.txt`，从断点继续；中途 Ctrl+C / 断电 / 休眠后，重跑同一条命令并加 `--resume` 即可。不加则清空 `_work` 从头开始 |

输出：`3840×2160 @ 60fps` H.264 High（yuv420p，CRF 由 `--crf` 定）；音轨来自输入的同一时间区间（AAC 256k；输入没有音轨时输出也无音轨）。脚本结束后打印总帧数/时长；失败时保留 `_work/…` 供排查（`--keep` 仅在成功时也保留）。

## 3. 实测数据（RTX 2080 Max-Q 8GB，2026-12）

- **必须显式 `-g 1`（NVIDIA）**：本机 Vulkan 设备枚举 0 = Intel UHD 630、1 = NVIDIA。默认/`-g 0` 时单帧约 20 s，`-g 1` 批量约 0.58 s/帧（6.5 倍差距）。脚本默认 `GPU=1`。
- 单帧 4K PNG ≈ 9.4 MB/帧（1080p 输入 PNG ≈ 3.4 MB/帧）；纯超分 0.58 s/帧；**端到端（抽帧 + 超分 + 4K 编码，slow/crf16）0.87 s/帧**（实测 2.0s/120 帧用 104s）。
- 推算：14,031 帧（3:53.85 @60fps）≈ **3.3–3.5 小时**（`--preset medium` 约 3 小时）；峰值显存约 1.6 GB（tile 256）。
- 磁盘：`--chunk 600` 峰值约 8 GB，`--chunk 450` 约 6 GB；4K 成品约 1.3–1.6 GB。
- 画质：文字、纸纹、网点、套印错位保留良好，无明显“油画化”或变形；对极小字（HUD 12px 级）与细网点属于重建，放大后会比原生 4K 更“硬”。若要原生 4K 需按 2× 坐标重排并重新出 4K 底图，是另一条路。

## 3.1 中途停止与续跑（`--resume`）

长任务（整片 3–3.5 小时）可以随时停：

- 每完成一批（`--chunk` 帧，默认 600 ≈ 10s，`--chunk 300` ≈ 5s）就落盘 `_work/<BASE>/part_NNN.mp4`，并把 `批号 结束时刻 帧数 文件名` 追加到 `_work/<BASE>/state.txt`，然后才开始下一批。批与批之间不删除帧文件：`_work/<BASE>/in`、`out` 两个目录全程复用、按同名覆盖写入（末批不足 `--chunk` 的帧用最后一帧补齐后再截掉输出）。
- **停止**：直接 Ctrl+C（或关闭终端 / 让机器休眠）。当前正在跑的那一批会丢，最多损失一批（默认约 5–8 分钟）；已完成批与 `state.txt` 都在磁盘上。停止后若仍看到 `realesrgan-ncnn-vulkan.exe` / `ffmpeg.exe` 残留，可在任务管理器结束。
- **续跑**：原命令加 `--resume` 再跑一次。脚本读 `state.txt`，打印 `▶ 续跑：已完成 N 批 / M 帧，从 t=×s 继续`，只处理剩余区间；最后把所有 `part_NNN.mp4` 一起拼接并合回音轨，结果与一次跑完一致。
- 注意：`--from / --to / --chunk / 输出名` 要与首次一致（工作目录由「输入名_输出名」决定）；**不加 `--resume` 会清空 `_work` 重新开始**。全部成功后 `_work` 自动清理（`--keep` 除外）。
- 实测（12-30，climax 片段 3 批 × 30 帧 = 1.5s）：全新跑 2 批 → 加 `--resume --to 1.5` 时在第 3 批中途杀掉 ESR，`state.txt` 完好（2 批）；再 `--resume` 从 t=1.0s 续跑第 3 批，产出 90 帧 / 1.5s 的 3840×2160 mp4（含音轨）。已完成状态下再 `--resume` 会跳过所有批直接重新拼接。
- 清理：全部成功后自动 `rm -rf _work/<BASE>`。若运行环境的 `rm` 被包装成批量删除保护（`type -t rm` 为 `function`），脚本不自动删除，只提示 `_work/<BASE>` 位置，由你手动删除。
- 建议续跑参数与首次一致（`--chunk` 尤其要一致）；若首次中断后用不同 `--chunk` 续跑，`in/` 帧数与 `--chunk` 不符会报错并提示手动删除 `_work/<BASE>` 重来。

## 4. 故障排查

| 现象 | 处理 |
|---|---|
| 速度约 1 帧/20 秒 | 用了 `-g 0`/默认（Intel 核显）→ 加 `--gpu 1` |
| `Real-ESRGAN 失败` / 显存不足 | `--tile 128 --jobs 1:2:2`，关闭其它占显存的程序 |
| 找不到 `realesrgan-ncnn-vulkan.exe` | 按 §1 解压到 `tools/upscale/realesrgan/` |
| 找不到 ffmpeg | 先 `npm install`，或设 `FFMPEG=/path/to/ffmpeg` |
| 磁盘不足 | `--chunk 300`（峰值约 4 GB），并确保剩余 ≥ 10 GB |
| 音画不同步 / 想去掉音轨 | 脚本按 `--from` 从输入同点取音轨并 `-shortest`；不需要音轨时对输出再 `-an -c:v copy` 重封 |
| 核验帧数 | `ffmpeg -i out.mp4` 看 Duration；正常为 `(T−S)` 秒，误差 1 帧内 |
| 中断后想接着跑 | 同一条命令加 `--resume`；见 §3.1 |
