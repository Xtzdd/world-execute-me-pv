#!/usr/bin/env bash
# 正片（44 镜 = 3:31.95 / 12,717 帧 @60fps）
#   段落：c1–c3（0 → 147.45s）· 高潮段 S32（147.45–162.70，来自 out/climax/climax_1080p60.mp4）· c4（162.70 → 211.95s）
# 前置：node tools/prep_seq.mjs（拆帧序列） · bash src/climax/render_all.sh（先出高潮段）
# 原曲有版权、仓库不附带：设置 SONG=/path/to/song.mp3（或放仓库根 song.mp3）→ 合原曲；否则输出无声母版。
# 输出：out/film/film_v6_1080p60.mp4（无片头警示 / 片尾声明页；完整发布版跑 tools/build_final.sh）
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$ROOT"
OUT=out/film; TMP=out/parts
mkdir -p "$OUT" "$TMP"

CLIMAX=out/climax/climax_1080p60.mp4
[ -f "$CLIMAX" ] || { echo "缺少 $CLIMAX —— 先运行：bash src/climax/render_all.sh" >&2; exit 1; }

if [ "${1:-}" != "--assemble-only" ]; then
  rm -f "$TMP"/c?.mp4 "$TMP"/c?.log
  run() { # name f0 f1   （60fps 帧号）
    local from to
    from=$(node -e "console.log($2/60)")
    to=$(node -e "console.log($3/60)")
    node src/film/render/render.mjs --from "$from" --to "$to" --fps 60 --q 94 --out "parts/$1.mp4" > "$TMP/$1.log" 2>&1
  }
  run c1 0 2950     &
  run c2 2950 5900  &
  run c3 5900 8847  &
  run c4 9762 12717 &
  wait
  for c in c1 c2 c3 c4; do echo "$c: $(tail -c 200 "$TMP/$c.log" | tr '\r' '\n' | tail -1)"; done
fi

FF="$(node -e "console.log(require('ffmpeg-static'))")"
SONG_FILE="${SONG:-$ROOT/song.mp3}"
if [ -f "$SONG_FILE" ]; then
  "$FF" -y -hide_banner -loglevel error \
    -i "$TMP/c1.mp4" -i "$TMP/c2.mp4" -i "$TMP/c3.mp4" -i "$CLIMAX" -i "$TMP/c4.mp4" -i "$SONG_FILE" \
    -filter_complex "[0:v][1:v][2:v][3:v][4:v]concat=n=5:v=1:a=0,format=yuv420p[v];[5:a]atrim=0:211.95,asetpts=PTS-STARTPTS[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 17 -profile:v high -level 4.2 -g 120 \
    -c:a aac -b:a 256k -movflags +faststart -t 211.95 "$OUT/film_v6_1080p60.mp4"
  echo "已合入原曲 → $OUT/film_v6_1080p60.mp4"
else
  "$FF" -y -hide_banner -loglevel error \
    -i "$TMP/c1.mp4" -i "$TMP/c2.mp4" -i "$TMP/c3.mp4" -i "$CLIMAX" -i "$TMP/c4.mp4" \
    -filter_complex "[0:v][1:v][2:v][3:v][4:v]concat=n=5:v=1:a=0,format=yuv420p[v]" \
    -map "[v]" -c:v libx264 -preset medium -crf 17 -profile:v high -level 4.2 -g 120 \
    -an -movflags +faststart -t 211.95 "$OUT/film_v6_1080p60.mp4"
  echo "未找到原曲（SONG=... 或仓库根 song.mp3）→ 输出无声母版 $OUT/film_v6_1080p60.mp4"
fi
rm -f "$TMP"/c?.log
echo FILMDONE
