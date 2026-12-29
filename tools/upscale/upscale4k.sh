#!/usr/bin/env bash
# =============================================================================
# upscale4k.sh — 1080p60 → 4K (2x) AI 超分，Real-ESRGAN (ncnn-vulkan) + ffmpeg
# 用法：
#   bash upscale4k.sh -i <输入.mp4> -o <输出_4k.mp4> [选项]
# 例：
#   bash upscale4k.sh -i ../climax/out/climax_1080p60.mp4 -o out/climax_4k.mp4
#   bash upscale4k.sh -i ../climax/out/climax_1080p60.mp4 -o out/test_2s.mp4 --from 1.45 --to 3.45
# 选项：
#   --from S / --to T   只处理输入视频的 [S, T) 秒区间（默认整条）
#   --fps N             输入帧率（默认 60）
#   --model NAME        realesr-animevideov3（默认）| realesrgan-x4plus-anime | realesrgan-x4plus
#   --crf N             x264 CRF（默认 16；越小越清晰越大）
#   --chunk N           每批处理帧数（默认 600，约 10s@60fps；控制临时磁盘 ~8GB/批）
#   --gpu N             Vulkan 设备号（默认 1 = 本机 NVIDIA RTX 2080 Max-Q；0 是 Intel 核显，很慢）
#   --tile N            ncnn tile（默认 256；显存不够可调到 128）
#   --jobs L:P:S        线程 load:proc:save（默认 2:4:4）
#   --preset NAME       x264 preset（默认 slow；想快可改 medium/fast；只影响编码速度/体积）
#   --keep              保留 _work 临时帧（默认成功后清理）
#   --resume            续跑：沿用 _work 中已完成的批（中途 Ctrl+C 后可加此项从断点继续；同一条命令即可）
# =============================================================================
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"

IN=""; OUT=""; FROM=""; TO=""
MODEL="realesr-animevideov3"; SCALE=2; FPS=60; CRF=16; PRESET="slow"
CHUNK=600; GPU="${GPU:-1}"; TILE=256; JOBS="2:4:4"; KEEP=0; RESUME=0

usage() { sed -n '2,23p' "$0" | sed 's/^# \{0,1\}//'; exit "${1:-0}"; }

while [ $# -gt 0 ]; do
  case "$1" in
    -i|--in)     IN="${2:-}"; shift 2 ;;
    -o|--out)    OUT="${2:-}"; shift 2 ;;
    --from)      FROM="${2:-}"; shift 2 ;;
    --to)        TO="${2:-}"; shift 2 ;;
    --model)     MODEL="${2:-}"; shift 2 ;;
    --fps)       FPS="${2:-}"; shift 2 ;;
    --crf)       CRF="${2:-}"; shift 2 ;;
    --chunk)     CHUNK="${2:-}"; shift 2 ;;
    --gpu)       GPU="${2:-}"; shift 2 ;;
    --tile)      TILE="${2:-}"; shift 2 ;;
    --jobs)      JOBS="${2:-}"; shift 2 ;;
    --preset)    PRESET="${2:-}"; shift 2 ;;
    --keep)      KEEP=1; shift ;;
    --resume)    RESUME=1; shift ;;
    -h|--help)   usage 0 ;;
    *) echo "未知参数: $1（用 --help 看用法）" >&2; exit 2 ;;
  esac
done

[ -n "$IN" ] && [ -n "$OUT" ] || usage 2
[ -f "$IN" ] || { echo "找不到输入视频: $IN" >&2; exit 2; }
ESR="$HERE/realesrgan/realesrgan-ncnn-vulkan.exe"
[ -f "$ESR" ] || { echo "找不到 $ESR；请确认 pv/upscale/realesrgan/ 已解压" >&2; exit 2; }

# ffmpeg：优先环境变量，其次 pv/node_modules/ffmpeg-static
FF="${FFMPEG:-}"
if [ -z "$FF" ]; then
  FF="$( (cd "$HERE/.." && node -e "console.log(require('ffmpeg-static'))" 2>/dev/null) || true )"
fi
[ -n "$FF" ] && [ -f "$FF" ] || { echo "找不到 ffmpeg（可设 FFMPEG=... 环境变量）" >&2; exit 2; }

nodecalc() { node -e "const v=($1); console.log(Number(v.toFixed(6)))"; }
nodecmp()  { node -e "process.exit(($1) ? 0 : 1)"; }

START="${FROM:-0}"
END="${TO:-}"
if [ -n "$END" ]; then nodecmp "$END > $START" || { echo "--to 必须大于 --from" >&2; exit 2; }; fi

OUT_DIR="$(dirname "$OUT")"; mkdir -p "$OUT_DIR"
BASE="$(basename "${IN%.*}")_$(basename "${OUT%.*}")"
WORK="$HERE/_work/$BASE"
if [ "$RESUME" -eq 1 ] && [ -s "$WORK/state.txt" ]; then
  :   # 续跑：保留已完成的批
else
  rm -rf "$WORK"
fi
mkdir -p "$WORK"

ONEFPS_DUR="$(nodecalc "1 / $FPS")"
CHUNK_DUR="$(nodecalc "$CHUNK / $FPS")"
echo "▶ 输入: $IN"
echo "▶ 输出: $OUT  (${FPS}fps, model=$MODEL, scale=${SCALE}x, gpu=$GPU, tile=$TILE, chunk=$CHUNK 帧)"
echo "▶ 工作目录: $WORK"

T="$START"; PART=0; TOTAL=0; PARTS=()
# 续跑：从 state.txt 恢复已完成批（每行：批号 结束时刻s 帧数 文件名）
if [ "$RESUME" -eq 1 ] && [ -s "$WORK/state.txt" ]; then
  while read -r p t n f; do
    [ -f "$WORK/$f" ] || { echo "续跑状态损坏：缺 $f，请去掉 --resume 重新开始" >&2; exit 2; }
    PART=$((p + 1)); TOTAL=$((TOTAL + n)); T="$t"; PARTS+=("$WORK/$f")
  done < "$WORK/state.txt"
  echo "▶ 续跑：已完成 $PART 批 / $TOTAL 帧，从 t=${T}s 继续"
fi

trap 'echo; echo "⏸ 已中断：已完成 $(grep -c . "$WORK/state.txt" 2>/dev/null || echo 0) 批（${TOTAL} 帧）。重新运行同一条命令并加 --resume 即可从断点继续。" >&2; exit 130' INT TERM

while :; do
  if [ -n "$END" ]; then
    nodecmp "$END - $T > 0.0005" || break
    DUR="$(nodecalc "Math.min($CHUNK_DUR, $END - $T)")"
  else
    DUR="$CHUNK_DUR"
  fi

  rm -rf "$WORK/in" "$WORK/out"; mkdir -p "$WORK/in" "$WORK/out"
  # 抽帧到 PNG（无损）；-ss/-t 放输入侧需要放 -i 之前；帧名从 0 起
  "$FF" -y -hide_banner -loglevel error -ss "$T" -i "$IN" -t "$DUR" \
        -fps_mode passthrough -start_number 0 "$WORK/in/f_%05d.png"
  N="$(ls "$WORK/in" | wc -l | tr -d ' ')"
  if [ "$N" -eq 0 ]; then break; fi

  echo "  ▸ 批 $PART: t=${T}s  frames=$N  开始超分..."
  T0="$(date +%s)"
  "$ESR" -i "$WORK/in" -o "$WORK/out" -s "$SCALE" -n "$MODEL" \
         -t "$TILE" -g "$GPU" -j "$JOBS" -f png >"$WORK/esr.log" 2>&1 || {
           echo "Real-ESRGAN 失败，日志末尾："; tail -5 "$WORK/esr.log"; exit 1; }
  N2="$(ls "$WORK/out" | wc -l | tr -d ' ')"
  if [ "$N2" -ne "$N" ]; then echo "帧数不一致: in=$N out=$N2" >&2; exit 1; fi

  P="$WORK/part_$(printf '%03d' "$PART").mp4"
  "$FF" -y -hide_banner -loglevel error -framerate "$FPS" -start_number 0 \
        -i "$WORK/out/f_%05d.png" \
        -c:v libx264 -preset "$PRESET" -crf "$CRF" -pix_fmt yuv420p -movflags +faststart "$P"
  T1="$(date +%s)"
  echo "  ✓ 批 $PART 完成: $N 帧, $(( T1 - T0 ))s, 约 $(nodecalc "$N / Math.max(1, $T1 - $T0)") 帧/秒"
  NEWT="$(nodecalc "$T + $N / $FPS")"
  echo "$PART $NEWT $N $(basename "$P")" >>"$WORK/state.txt"
  PARTS+=("$P"); TOTAL=$((TOTAL + N)); PART=$((PART + 1)); T="$NEWT"
done

if [ "${#PARTS[@]}" -eq 0 ]; then echo "没有抽到任何帧，请检查 --from/--to 和输入文件" >&2; exit 1; fi

for p in "${PARTS[@]}"; do printf "file '%s'\n" "$(basename "$p")"; done >"$WORK/list.txt"
TOTAL_DUR="$(nodecalc "$TOTAL / $FPS")"
echo "▶ 拼接 ${#PARTS[@]} 批（共 $TOTAL 帧 / ${TOTAL_DUR}s）并合回原音轨..."

"$FF" -y -hide_banner -loglevel error \
      -f concat -safe 0 -i "$WORK/list.txt" \
      -ss "$START" -t "$TOTAL_DUR" -i "$IN" \
      -map 0:v:0 -map 1:a:0? \
      -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$OUT"

if [ "$KEEP" -ne 1 ]; then rm -rf "$WORK"; fi
echo "✅ 完成: $OUT  (${TOTAL} 帧, ${TOTAL_DUR}s, 3840×2160 若源 1920×1080)"
