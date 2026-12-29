#!/usr/bin/env bash
# 高潮段 S32（原曲 147.45 → 162.70，15.25s = 915 帧 @60fps）：3 段并行逐帧渲染 → concat
# 原曲有版权、仓库不附带：设置 SONG=/path/to/song.mp3（或把文件放仓库根 song.mp3）则合入原曲，否则输出无声版。
# 输出：out/climax/climax_1080p60.mp4（正片拼接时只用画面）
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
OUT=out/climax
mkdir -p "$OUT" "$OUT/parts"
rm -f "$OUT/parts"/seg?.mp4 "$OUT/parts"/seg?.log "$OUT/list.txt"
FF="$(node -e "console.log(require('ffmpeg-static'))")"

node src/climax/render.mjs --from 147.45 --to 152.40 --out parts/seg1.mp4 --noaudio --q 95 > "$OUT/parts/seg1.log" 2>&1 & p1=$!
node src/climax/render.mjs --from 152.40 --to 157.85 --out parts/seg2.mp4 --noaudio --q 95 > "$OUT/parts/seg2.log" 2>&1 & p2=$!
node src/climax/render.mjs --from 157.85 --to 162.70 --out parts/seg3.mp4 --noaudio --q 95 > "$OUT/parts/seg3.log" 2>&1 & p3=$!
wait $p1; wait $p2; wait $p3

printf "file 'parts/seg1.mp4'\nfile 'parts/seg2.mp4'\nfile 'parts/seg3.mp4'\n" > "$OUT/list.txt"
"$FF" -y -hide_banner -loglevel error -f concat -safe 0 -i "$OUT/list.txt" -c copy "$OUT/climax_nosound.mp4"

SONG_FILE="${SONG:-$ROOT/song.mp3}"
if [ -f "$SONG_FILE" ]; then
  "$FF" -y -hide_banner -loglevel error -i "$OUT/climax_nosound.mp4" -ss 147.45 -t 15.25 -i "$SONG_FILE" \
    -af "afade=t=in:st=0:d=0.02,afade=t=out:st=15.20:d=0.05" \
    -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$OUT/climax_1080p60.mp4"
  echo "高潮段已合入原曲 → $OUT/climax_1080p60.mp4"
else
  cp "$OUT/climax_nosound.mp4" "$OUT/climax_1080p60.mp4"
  echo "未找到原曲（SONG=... 或仓库根 song.mp3）→ 输出无声高潮段 $OUT/climax_1080p60.mp4"
fi
rm -rf "$OUT/parts" "$OUT/list.txt"
echo CLIMAX_DONE
