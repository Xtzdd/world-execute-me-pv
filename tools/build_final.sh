#!/usr/bin/env bash
# 发布版成片：片头光敏警示页（3.40s）+ 正片（3:31.95）+ 片尾两页声明（18.50s）= 3:53.85（14,031 帧 @60fps）
# 前置：node tools/prep_seq.mjs; bash src/climax/render_all.sh; bash src/film/render/render_all.sh
# 原曲（有版权，不在仓库里）：
#   有 SONG=/path/to/song.mp3（或仓库根 song.mp3）→ 3.40s 静音 + 原曲 211.93s + 尾静音；否则输出全静音音轨
# 用法：
#   bash tools/build_final.sh            # 出 1080p60 母版 out/final/film_final_1080p60.mp4
#   bash tools/build_final.sh --share    # 同时转 crf23 分享版 out/final/film_final_share.mp4
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
FF="$(node -e "console.log(require('ffmpeg-static'))")"
FILM=out/film/film_v6_1080p60.mp4
PAGES=out/pages/pages.mp4
OUT=out/final/film_final_1080p60.mp4
[ -f "$FILM" ] || { echo "缺少 $FILM —— 先运行 bash src/film/render/render_all.sh" >&2; exit 1; }
mkdir -p out/pages out/final

# 1) 三页：0–3.4s 警示页（204 帧）· 3.4–13.4s 声明 01（600 帧）· 13.4–21.9s 声明 02（510 帧）
node src/film/render/render.mjs --page src/film/render/pages.html --from 0 --to 21.9 --fps 60 --q 94 --out pages/pages.mp4

# 2) 拼接：pages[0:204] + film + pages[204:1314]
VFC="[0:v]split[p0][p1];[p0]trim=start_frame=0:end_frame=204,setpts=PTS-STARTPTS[w];[p1]trim=start_frame=204:end_frame=1314,setpts=PTS-STARTPTS[c];[1:v]setpts=PTS-STARTPTS[f];[w][f][c]concat=n=3:v=1:a=0,format=yuv420p[v]"
SONG_FILE="${SONG:-$ROOT/song.mp3}"
if [ -f "$SONG_FILE" ]; then
  "$FF" -y -hide_banner -loglevel error -i "$PAGES" -i "$FILM" -i "$SONG_FILE" \
    -filter_complex "$VFC;[2:a]atrim=0:211.95,asetpts=PTS-STARTPTS,adelay=delays=3400:all=1,apad=whole_dur=233.85[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 17 -profile:v high -level 4.2 -g 120 -pix_fmt yuv420p \
    -c:a aac -b:a 256k -movflags +faststart -t 233.85 "$OUT"
  echo "已合入原曲（3.40s 起）→ $OUT"
else
  "$FF" -y -hide_banner -loglevel error -i "$PAGES" -i "$FILM" \
    -filter_complex "$VFC;anullsrc=channel_layout=stereo:sample_rate=48000,atrim=0:233.85[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 17 -profile:v high -level 4.2 -g 120 -pix_fmt yuv420p \
    -c:a aac -b:a 256k -movflags +faststart -t 233.85 "$OUT"
  echo "未找到原曲 → 输出静音音轨的完整版 $OUT（如需原曲：SONG=你的音频.mp3 bash tools/build_final.sh）"
fi

if [ "${1:-}" = "--share" ]; then
  "$FF" -y -hide_banner -loglevel error -i "$OUT" -c:v libx264 -preset medium -crf 23 -profile:v high -level 4.2 -g 120 -pix_fmt yuv420p -c:a copy -movflags +faststart out/final/film_final_share.mp4
  echo "分享版 → out/final/film_final_share.mp4"
fi
echo FINAL_DONE
