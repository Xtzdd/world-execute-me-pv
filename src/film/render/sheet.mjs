// 把若干静帧拼成 2×2 审片图：node sheet.mjs out.jpg a.jpg b.jpg c.jpg d.jpg
import { spawnSync } from 'node:child_process'; import path from 'node:path'; import ffmpegPath from 'ffmpeg-static';
const [out, ...ins] = process.argv.slice(2);
const n = ins.length; const args = ['-y', '-hide_banner', '-loglevel', 'error'];
for (const f of ins) args.push('-i', f);
let fc = ''; ins.forEach((_, i) => { fc += `[${i}:v]scale=960:540[v${i}];`; });
if (n === 1) fc += `[v0]copy=1[o]`; else if (n === 2) fc += `[v0][v1]hstack=inputs=2[o]`; else if (n === 4) fc += `[v0][v1][v2][v3]xstack=inputs=4:layout=0_0|960_0|0_540|960_540[o]`;
else if (n === 3) fc += `[v0][v1][v2]xstack=inputs=3:layout=0_0|960_0|0_540[o]`;
args.push('-filter_complex', fc, '-map', '[o]', '-frames:v', '1', '-q:v', '3', out);
const r = spawnSync(ffmpegPath, args, { encoding: 'utf8' }); if (r.status !== 0) console.log(r.stderr);
