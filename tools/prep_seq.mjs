// 把 assets/videos 下的 mp4 拆成 24fps JPEG 帧序列（逐帧渲染器按需加载）
//   node tools/prep_seq.mjs           # 只补缺失的（按标的跳过）
//   node tools/prep_seq.mjs --force   # 全部重拆
//
// 输出（git 忽略，可随时由视频重新生成）：
//   assets/seq/film/<Vxx_dir>/f_%04d.jpg      正片 V01–V17
//   assets/seq/climax/<name>/f_%04d.jpg       高潮段 whale_moon / wave / eye / nuke
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VID = path.join(ROOT, 'assets', 'videos');
const SEQ = path.join(ROOT, 'assets', 'seq');
const MARK = path.join(SEQ, '.markers');
const FORCE = process.argv.includes('--force');

const jobs = [];
// 正片：assets/videos/Vxx_name/Vxx_name.mp4
for (const d of fs.readdirSync(VID).filter((x) => /^V\d\d_/.test(x)).sort()) {
  const src = path.join(VID, d, d + '.mp4');
  if (fs.existsSync(src)) jobs.push({ name: 'film/' + d, src, out: path.join(SEQ, 'film', d) });
}
// 高潮段：assets/videos/climax/<name>.mp4
const clx = path.join(VID, 'climax');
if (fs.existsSync(clx)) {
  for (const f of fs.readdirSync(clx).filter((x) => x.endsWith('.mp4')).sort()) {
    const name = path.basename(f, '.mp4');
    jobs.push({ name: 'climax/' + name, src: path.join(clx, f), out: path.join(SEQ, 'climax', name) });
  }
}
fs.mkdirSync(MARK, { recursive: true });

let bad = 0;
for (const j of jobs) {
  const marker = path.join(MARK, j.name.replace(/\//g, '__'));
  if (!FORCE && fs.existsSync(marker) && fs.existsSync(j.out)) { console.log('skip  ', j.name); continue; }
  fs.rmSync(j.out, { recursive: true, force: true });
  fs.mkdirSync(j.out, { recursive: true });
  const r = spawnSync(ffmpegPath, ['-y', '-hide_banner', '-loglevel', 'error', '-i', j.src, '-an', '-vf', 'fps=24', '-q:v', '2', '-start_number', '0', path.join(j.out, 'f_%04d.jpg')], { encoding: 'utf8' });
  if (r.status !== 0) { console.error('FAIL  ', j.name, (r.stderr || '').slice(0, 300)); bad++; continue; }
  const n = fs.readdirSync(j.out).filter((x) => x.endsWith('.jpg')).length;
  fs.writeFileSync(marker, n + '\n');
  console.log(String(n).padStart(4) + ' fr ', j.name);
}
console.log(bad ? `\n${bad} 个视频拆帧失败` : '\n帧序列就绪：assets/seq/（已由 .gitignore 忽略）');
process.exit(bad ? 1 : 0);
