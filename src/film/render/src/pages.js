// 片头提示页 / 片尾声明页（独立时间轴，render.mjs --page film/render/pages.html 渲染）
//   p ∈ [0, 3.4)                 前置：光敏性癫痫警告
//   p ∈ [3.4, 13.4)              片尾 01：制作与生成声明（创作来源 / AI 基座 / 人为干预）
//   p ∈ [13.4, 21.9)             片尾 02：其他声明与致谢（内容与安全 / 版本工具 / 致谢）
// 纯 Canvas 2D 确定性渲染，与正片共用纸纹、字体、颗粒与配色。
import { W, H, COL, clamp, ease, hexA, rr, F, tracked, trackedW, paper, drawGrain, cropMarks, heart } from './core.js';

export const T_WARN = 3.4;
export const T_E1 = 10.0;
export const T_E2 = 8.5;
export const T_TOTAL = T_WARN + T_E1 + T_E2;

const INK = COL.ink, BLUE = COL.blue, EMBER = COL.ember, PAPER = '#F2EDE1', ROSE = '#C93560';
const DARK = '#0A0D16';

// ── 文本工具 ─────────────────────────────────────────────
function tokenize(s) { return s.match(/[A-Za-z0-9][A-Za-z0-9_\-\.\/:'’\+&%#]*|\s+|[\s\S]/g) || []; }
function wrapLines(ctx, text, maxW) {
  const tk = tokenize(text); const lines = []; let cur = '';
  const noStart = '，。；：、！？）》」』】”’…,.!?;:)';
  for (const w of tk) {
    if (w === '\n') { lines.push(cur); cur = ''; continue; }
    const test = cur + w;
    if (cur && ctx.measureText(test).width > maxW && !noStart.includes(w[0])) { lines.push(cur.replace(/\s+$/, '')); cur = w.replace(/^\s+/, ''); }
    else cur = test;
  }
  if (cur) lines.push(cur.replace(/\s+$/, ''));
  return lines;
}
// 段落：返回结束 y（下一行基线）。o: { font, color, alpha, align, lh, x }
function para(ctx, text, x, y, maxW, o) {
  ctx.save(); ctx.font = o.font; ctx.fillStyle = o.color || INK; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic';
  const lines = wrapLines(ctx, text, maxW); const lh = o.lh || 36;
  lines.forEach((ln, i) => {
    ctx.save(); ctx.globalAlpha = (o.alpha ?? 1);
    ctx.fillText(ln, x, y + i * lh); ctx.restore();
  });
  ctx.restore();
  return y + lines.length * lh;
}
// 渐入（位移 10px）
function rvBox(ctx, k, tl, dur = 0.45, dy = 10) {
  const a = ease.outCubic(clamp((k - tl) / dur, 0, 1));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * dy);
  return () => ctx.restore();
}
function blackOverlay(ctx, a) { if (a > 0.002) { ctx.save(); ctx.globalAlpha = clamp(a, 0, 1); ctx.fillStyle = '#04050a'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }

// ── 页头（纸面页）─────────────────────────────────────────
function pageHead(ctx, left, right, title, sub) {
  ctx.save();
  ctx.font = F.mono(19, 700); ctx.fillStyle = BLUE; tracked(ctx, left, 92, 64, 2.4, 'left');
  ctx.font = F.mono(17, 500); ctx.fillStyle = hexA(INK, 0.56); tracked(ctx, right, 1828, 64, 1.5, 'right');
  ctx.font = F.cjk(58, 800); ctx.fillStyle = INK; ctx.textBaseline = 'alphabetic'; ctx.fillText(title, 90, 170);
  ctx.font = F.serif(30, 400, true); ctx.fillStyle = hexA(INK, 0.56); ctx.textAlign = 'right'; ctx.fillText(sub, 1828, 166);
  ctx.strokeStyle = hexA(INK, 0.30); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(92, 200); ctx.lineTo(1828, 200); ctx.stroke();
  ctx.fillStyle = BLUE; ctx.fillRect(92, 195, 54, 6);
  ctx.restore();
}
function card(ctx, x, y, w, h, tint) {
  ctx.save(); ctx.fillStyle = tint || 'rgba(255,253,247,.66)'; rr(ctx, x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = hexA(INK, 0.32); ctx.lineWidth = 2; rr(ctx, x, y, w, h, 10); ctx.stroke(); ctx.restore();
}
function cardHead(ctx, x, y, w, no, zh, en, col) {
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = col || BLUE;
  const nx = plotted(ctx, no, x + 30, y + 48);
  ctx.font = F.cjk(25, 800); ctx.fillStyle = INK; ctx.fillText(zh, nx + 12, y + 50);
  const zw = ctx.measureText(zh).width;
  ctx.font = F.mono(20, 700); ctx.fillStyle = hexA(col || BLUE, 0.9); tracked(ctx, en, nx + 12 + zw + 16, y + 49, 2.0, 'left');
  ctx.strokeStyle = hexA(INK, 0.18); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 30, y + 70); ctx.lineTo(x + w - 30, y + 70); ctx.stroke();
  ctx.restore();
}
function plotted(ctx, s, x, y) { ctx.fillText(s, x, y); return x + ctx.measureText(s).width; }

// ═════════════════════════════════════════════════════════
//  P0 · 光敏性癫痫警告（3.4s，静态稳帧，不闪烁）
// ═════════════════════════════════════════════════════════
function warnTri(ctx, cx, cy, r, col, lw) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy - r * 1.12);
  ctx.lineTo(cx + r * 0.98, cy + r * 0.60);
  ctx.lineTo(cx - r * 0.98, cy + r * 0.60);
  ctx.closePath(); ctx.stroke();
  // 感叹号
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(cx, cy - r * 0.48); ctx.lineTo(cx + r * 0.10, cy + r * 0.10); ctx.lineTo(cx - r * 0.10, cy + r * 0.10); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy + r * 0.32, r * 0.10, 0, 6.3); ctx.fill();
  ctx.restore();
}
function warnPage(ctx, k) {
  const D = T_WARN;
  // 深墨蓝底 + 两团极柔的静态光晕（不闪、不脉动）
  ctx.fillStyle = DARK; ctx.fillRect(0, 0, W, H);
  let g = ctx.createRadialGradient(300, 180, 20, 300, 180, 1150);
  g.addColorStop(0, 'rgba(63,92,255,.22)'); g.addColorStop(0.5, 'rgba(63,92,255,.06)'); g.addColorStop(1, 'rgba(63,92,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(1640, 930, 20, 1640, 930, 880);
  g.addColorStop(0, 'rgba(255,90,46,.11)'); g.addColorStop(1, 'rgba(255,90,46,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 稀疏制版网格
  ctx.save(); ctx.strokeStyle = hexA(PAPER, 0.045); ctx.lineWidth = 1;
  for (let x = 76; x < W; x += 76) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 76; y < H; y += 76) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  cropMarks(ctx, PAPER, 0.32, 40, 26, 2.2);

  // 抬头
  ctx.save(); ctx.font = F.mono(19, 700); ctx.fillStyle = hexA(PAPER, 0.74); tracked(ctx, 'VIEWER ADVISORY — PRE-ROLL', 92, 66, 2.4, 'left');
  ctx.font = F.mono(17, 500); ctx.fillStyle = hexA(PAPER, 0.50); tracked(ctx, 'world.execute(me);', 1828, 66, 1.5, 'right'); ctx.restore();

  // 图标 + 主标题（整块上移 ~52px）
  warnTri(ctx, 208, 268, 84, '#FF8A5E', 10);
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(23, 700); ctx.fillStyle = '#FFB38A'; tracked(ctx, 'WARNING  ·  观看前请阅读', 338, 210, 2.6, 'left');
  ctx.font = F.cjk(82, 800); ctx.fillStyle = PAPER; ctx.fillText('光敏性癫痫警告', 332, 300);
  // 英文副题：改用粗体无衬线（Bahnschrift 700），字重与中文标题接近
  ctx.font = F.disp(38, 700); ctx.fillStyle = hexA(PAPER, 0.90); tracked(ctx, 'PHOTOSENSITIVE EPILEPSY WARNING', 338, 358, 1.8, 'left');
  ctx.restore();

  // 分隔线 = 本页进度条：橙色部分随时间从左向右长满，满了就进正片第一幕
  const prog = clamp(k / (D - 0.28), 0, 1);
  ctx.save(); ctx.strokeStyle = hexA(PAPER, 0.20); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(92, 404); ctx.lineTo(1828, 404); ctx.stroke();
  ctx.fillStyle = '#FF8A5E'; ctx.fillRect(92, 399, 1736 * prog, 6);
  if (prog > 0 && prog < 1) { ctx.fillStyle = '#FFE1CE'; ctx.fillRect(92 + 1736 * prog - 3, 397, 6, 10); }
  ctx.restore();

  // 正文（中文大字，行距宽，便于读）
  const cF = F.cjk(31, 500), cCol = hexA(PAPER, 0.94);
  let y = 472;
  y = para(ctx, '本片包含快速闪烁、频闪、对比强烈的黑白与彩色切换，以及密集的网点与图案，可能诱发光敏性癫痫发作，或引起眼部不适、眩晕与头痛。', 92, y, 1650, { font: cF, color: cCol, lh: 52 }) + 22;
  y = para(ctx, '如您或身边的人有癫痫史、光敏反应，请在观看前咨询医生；观看时建议调低屏幕亮度、保持环境光线、拉开观看距离，并尽量避免独自观看。', 92, y, 1650, { font: cF, color: cCol, lh: 52 }) + 22;
  y = para(ctx, '观看中如出现眼花、头晕、恶心、抽搐等不适，请立即停止播放并休息，必要时及时就医。', 92, y, 1650, { font: cF, color: cCol, lh: 52 }) + 16;

  // 英文说明：加粗无衬线 medium（字重与中文正文 500 对齐，视觉略小一点）
  y = para(ctx, 'This film contains flashing lights, rapid cuts and high-contrast patterns that may trigger seizures in viewers with photosensitive epilepsy. Suggested: lower screen brightness, keep the room lit, keep some distance — and if you feel unwell, stop watching immediately.', 92, y + 14, 1650, { font: F.disp(25.5, 520), color: hexA(PAPER, 0.70), lh: 37 }) + 16;

  // 三个提示胶囊（跟随正文位置，不再写死）
  const chips = ['调低亮度 · LOW BRIGHTNESS', '保持距离 · KEEP DISTANCE', '不适即停 · STOP IF UNWELL'];
  const chipTop = Math.max(y, 862), chipH = 52;
  ctx.save(); let cx = 92;
  chips.forEach((s) => {
    ctx.font = F.disp(21, 600);
    const cw = trackedW(ctx, s, 1.8) + 52;
    ctx.fillStyle = 'rgba(255,138,94,.12)'; rr(ctx, cx, chipTop, cw, chipH, chipH / 2); ctx.fill();
    ctx.strokeStyle = hexA('#FF8A5E', 0.75); ctx.lineWidth = 2; rr(ctx, cx, chipTop, cw, chipH, chipH / 2); ctx.stroke();
    ctx.fillStyle = '#FFC7A6'; ctx.textBaseline = 'middle';
    tracked(ctx, s, cx + 26, chipTop + chipH / 2 + 1, 1.8, 'left');
    cx += cw + 18;
  });
  ctx.restore();

  // 页脚
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.cjk(22, 500); ctx.fillStyle = hexA(PAPER, 0.56); ctx.fillText('本片仍含闪烁与高对比画面，谨此声明。  建议在光线充足的房间观看，并酌情调低屏幕亮度。', 92, 1008);
  ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(PAPER, 0.44); tracked(ctx, 'ADVISORY · PRE-ROLL', 1828, 1008, 2.0, 'right');
  ctx.restore();

  // 淡入 / 淡出（只有缓慢透明度变化，无闪烁）
  blackOverlay(ctx, 1 - ease.outCubic(clamp(k / 0.45, 0, 1)));
  blackOverlay(ctx, ease.inCubic(clamp((k - (D - 0.30)) / 0.30, 0, 1)));
}

// ═════════════════════════════════════════════════════════
//  P1 · 制作与生成声明（10.0s）
// ═════════════════════════════════════════════════════════
function e1Page(ctx, k) {
  const D = T_E1;
  paper(ctx);

  let done = rvBox(ctx, k, 0.05, 0.5);
  pageHead(ctx, 'COLOPHON 01 / 02 — ORIGIN & AI DISCLOSURE', 'world.execute(me);', '制作与生成声明', 'where this proof came from, and how it was made');
  done();

  // ── 左卡：创作来源 ──
  done = rvBox(ctx, k, 0.22, 0.5);
  card(ctx, 92, 224, 848, 512);
  cardHead(ctx, 92, 224, 848, '01', '创作来源', 'ORIGIN', BLUE);
  done();
  const E1 = [
    [0.34, '原作音乐　Mili《world.execute(me);》', '词曲、演唱与录音版权归 Mili 及其权利人所有；本片为非官方同人 PV，仅作非商业的二次创作，未获官方授权或背书。'],
    [0.50, '原 PV 参考　Bilibili BV1ecywzxEMm', '镜头语言与版式大量参考该观众二创 PV，属致敬式 1:1 同人重制；原 PV 版权归其作者所有。'],
    [0.66, '角色形象　「大肥鱼」· DeepSeek 蓝鲸二创', '非官方演绎，与 DeepSeek 官方无隶属、合作或背书关系；片中设定与官方可能不同。'],
  ];
  let ly = 224 + 108;
  E1.forEach(([tl, label, body]) => {
    const end = rvBox(ctx, k, tl, 0.45);
    ctx.save(); ctx.fillStyle = BLUE; ctx.fillRect(122, ly - 19, 9, 9); ctx.restore();
    ctx.save(); ctx.font = F.cjk(24.5, 800); ctx.fillStyle = INK; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, 144, ly); ctx.restore();
    const ny = para(ctx, body, 144, ly + 36, 764, { font: F.cjk(22.5, 500), color: hexA(INK, 0.84), lh: 33 });
    ly = ny + 28;
    end();
  });

  // ── 右卡：AI 基座 ──
  done = rvBox(ctx, k, 0.42, 0.5);
  card(ctx, 980, 224, 848, 512);
  cardHead(ctx, 980, 224, 848, '02', 'AI 基座', 'AI STACK', EMBER);
  done();
  const RUNS = [
    [0.52, '主策划 · 剧本 · 程序动画 · 合成', 'DeepSeek-V4.1-Flash-1214', '分镜设计 / 歌词对拍 / Canvas 2D 逐帧动画 / 合成与压制'],
    [0.70, '图像生成', 'Nano Banana 3', '静帧与底图；高潮段 5 张底图由 MiniMax H3 Image 生成'],
    [0.88, '视频生成', 'Kling 4.5 Preview', 'kling-video-v4.5-preview · 1080P 图生视频 · 共 21 段，原生音轨未入片'],
    [1.06, '音频', 'Mili 原曲', '《world.execute(me);》原始音轨，未重录、未使用 AI 重唱或生成配乐'],
    [1.24, '程序化渲染', 'Canvas 2D + FFmpeg', 'Node.js / Playwright / 无头 Edge 逐帧绘制 44 镜，并完成合成压制'],
  ];
  RUNS.forEach(([tl, title, name, body], idx) => {
    const ry = 224 + 108 + idx * 76;
    const end = rvBox(ctx, k, tl, 0.45);
    ctx.save(); ctx.fillStyle = EMBER; ctx.fillRect(1010, ry - 19, 9, 9); ctx.restore();
    ctx.save(); ctx.textBaseline = 'alphabetic';
    // 标题：黑体粗字（与左卡 01 同级）；模型基座：同字号橘色，靠右对齐
    ctx.font = F.cjk(24.5, 800);
    const tw = ctx.measureText(title).width;
    let nsz = 24.5; ctx.font = F.cjk(nsz, 800); let nw = ctx.measureText(name).width;
    if (tw + nw > 716) { nsz = 22; ctx.font = F.cjk(nsz, 800); nw = ctx.measureText(name).width; }
    ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(title, 1032, ry);
    ctx.fillStyle = EMBER; ctx.textAlign = 'right'; ctx.fillText(name, 1798, ry);
    ctx.restore();
    // 正文：细体（与左卡正文同级字号 22.5 / 行距 33）
    para(ctx, body, 1032, ry + 33, 756, { font: F.cjk(22.5, 500), color: hexA(INK, 0.84), lh: 33 });
    end();
  });

  // ── 底带：制作方式（不是一键生成）──
  done = rvBox(ctx, k, 1.24, 0.5);
  ctx.save();
  ctx.fillStyle = 'rgba(63,92,255,.065)'; rr(ctx, 92, 806, 1736, 184, 10); ctx.fill();
  ctx.strokeStyle = hexA(INK, 0.30); ctx.lineWidth = 2; rr(ctx, 92, 806, 1736, 184, 10); ctx.stroke();
  ctx.font = F.mono(23, 700); ctx.fillStyle = BLUE; tracked(ctx, '03  制作方式  /  NOT A ONE-SHOT GENERATION', 124, 852, 2.0, 'left');
  ctx.font = F.cjk(20, 700); ctx.fillStyle = EMBER; tracked(ctx, 'AI 主策划与生成  ·  人类创作者提供意见', 1796, 852, 1.6, 'right');
  ctx.strokeStyle = hexA(INK, 0.18); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(124, 871); ctx.lineTo(1796, 871); ctx.stroke();
  ctx.restore();
  const p1 = '本片不是一次性的全自动生成，也不是「输入一句话、一键出片」。但创作主体是 AI：全片分镜由 AI 编排，大多数镜头与分镜脚本由 AI 设计，生成式 AI 的提示词由 AI 撰写，图像、视频素材与程序动画代码均由 AI 生成或编写。';
  done = rvBox(ctx, k, 1.36, 0.5);
  para(ctx, p1, 124, 908, 1664, { font: F.cjk(24.5, 500), color: hexA(INK, 0.92), lh: 39 });
  done();

  // 页脚
  done = rvBox(ctx, k, 1.62, 0.5, 0);
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.cjk(20, 500); ctx.fillStyle = hexA(INK, 0.62); ctx.fillText('非官方同人 · 非商业 · 请勿商用 · 转载请注明出处并原样保留本声明', 92, 1038);
  ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(INK, 0.48); tracked(ctx, 'v6.3 · PROOF EDITION · DEC 2026', 1828, 1038, 1.8, 'right');
  ctx.restore();
  done();

  blackOverlay(ctx, 1 - ease.outCubic(clamp(k / 0.35, 0, 1)));
  blackOverlay(ctx, ease.inCubic(clamp((k - (D - 0.30)) / 0.30, 0, 1)));
}

// ═════════════════════════════════════════════════════════
//  P2 · 其他声明与致谢（8.5s）
// ═════════════════════════════════════════════════════════
function e2Page(ctx, k) {
  const D = T_E2;
  paper(ctx);

  let done = rvBox(ctx, k, 0.05, 0.5);
  pageHead(ctx, 'COLOPHON 02 / 02 — FURTHER DISCLOSURES & CREDITS', 'world.execute(me);', '其他声明与致谢', 'further disclosures, credits & thanks');
  done();

  // ── 左卡：内容与安全 ──
  done = rvBox(ctx, k, 0.22, 0.5);
  card(ctx, 92, 224, 848, 572);
  cardHead(ctx, 92, 224, 848, '04', '内容与安全', 'CONTENT & SAFETY', BLUE);
  done();
  const L = [
    [0.34, '虚构内容', '片中的「系统」「审判」「EXECUTION」等情节与画面，是歌曲意境的视觉化艺术表达，不针对任何真实个人、群体或机构，不构成任何建议、指控或影射。'],
    [0.56, 'AI 瑕疵', 'AI 生成的图像与视频可能存在结构、文字或物理上的不一致；本片已人工筛选并用代码修补，但不保证完全准确，请以欣赏为主。'],
    [0.78, '观看安全', '含快速闪烁与高对比画面，片首已设光敏性癫痫警告；对闪烁敏感者、儿童及孕妇请酌情观看，如感不适请立即停止。'],
    [1.00, '权利与下架', '如词曲权利人或其他权利人认为本片有不妥之处，请联系作者，将立即删除；本片不参与任何商业盈利、代币化或付费传播。'],
  ];
  let ly = 224 + 108;
  L.forEach(([tl, label, body]) => {
    const end = rvBox(ctx, k, tl, 0.45);
    ctx.save(); ctx.fillStyle = BLUE; ctx.fillRect(122, ly - 19, 9, 9); ctx.restore();
    ctx.save(); ctx.font = F.cjk(24, 800); ctx.fillStyle = INK; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, 144, ly); ctx.restore();
    const ny = para(ctx, body, 144, ly + 34, 764, { font: F.cjk(22, 500), color: hexA(INK, 0.84), lh: 32 });
    ly = ny + 18;
    end();
  });

  // ── 右卡：版本 · 工具 · 传播 ──
  done = rvBox(ctx, k, 0.42, 0.5);
  card(ctx, 980, 224, 848, 572);
  cardHead(ctx, 980, 224, 848, '05', '版本 · 工具 · 传播', 'VERSION, TOOLS & REUSE', EMBER);
  done();
  const R = [
    [0.54, '版本规格', 'v6.3 · PROOF EDITION · 2026 年 12 月。正片 3:31.95，加片首警示与片尾声明共 3:53.85；1080p60 母版，4K 版为本地 Real-ESRGAN 2× 超分。'],
    [0.80, '制作工具', '自写 Canvas 2D 逐帧渲染（Node.js · Playwright · 无头 Edge）· FFmpeg · Real-ESRGAN。字体：Bahnschrift / Consolas / Georgia / 微软雅黑。'],
    [1.06, '二次传播', '欢迎转载与引用，请注明出处并原样保留片首警示与本声明页；谢绝商用、付费传播、冒充官方或断章取义。'],
    [1.30, '声明范围', '本页为截至 v6.3 的完整披露；后续版本如有变动，以随片发布的最新声明页为准。'],
  ];
  let ry = 224 + 108;
  R.forEach(([tl, label, body]) => {
    const end = rvBox(ctx, k, tl, 0.45);
    ctx.save(); ctx.fillStyle = EMBER; ctx.fillRect(1010, ry - 19, 9, 9); ctx.restore();
    ctx.save(); ctx.font = F.cjk(24, 800); ctx.fillStyle = INK; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, 1032, ry); ctx.restore();
    const ny = para(ctx, body, 1032, ry + 34, 764, { font: F.cjk(22, 500), color: hexA(INK, 0.84), lh: 32 });
    ry = ny + 24;
    end();
  });

  // ── 致谢带 ──
  done = rvBox(ctx, k, 1.28, 0.5);
  ctx.save();
  ctx.fillStyle = 'rgba(201,53,96,.07)'; rr(ctx, 92, 824, 1736, 168, 10); ctx.fill();
  ctx.strokeStyle = hexA(INK, 0.30); ctx.lineWidth = 2; rr(ctx, 92, 824, 1736, 168, 10); ctx.stroke();
  ctx.restore();
  done();
  done = rvBox(ctx, k, 1.38, 0.55);
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = F.serif(38, 400, true); ctx.fillStyle = INK;
  ctx.fillText('for everyone who has ever felt like a line of code waiting to be executed — with love.', 960, 888);
  heart(ctx, 214, 872, 13, ROSE, 0.9, -0.1);
  heart(ctx, 1706, 872, 13, ROSE, 0.9, 0.1);
  ctx.restore();
  done();
  done = rvBox(ctx, k, 1.62, 0.55);
  ctx.save(); ctx.textAlign = 'center';
  ctx.font = F.cjk(25, 500); ctx.fillStyle = hexA(INK, 0.82);
  ctx.fillText('致谢：Mili —— 写出「执行」与「爱」的歌 · 原 PV 的作者与所有二创同好 · 开源工具的作者们 · 参与评审并提出每一条意见的朋友。谢谢你们看到这里。', 960, 948);
  ctx.restore();
  done();

  // 页脚
  done = rvBox(ctx, k, 1.8, 0.5, 0);
  ctx.save(); ctx.textBaseline = 'alphabetic';
  ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(INK, 0.52); tracked(ctx, 'world.execute(me); — FAN-MADE · NON-COMMERCIAL · PROOF EDITION v6.3 · 2026.12', 92, 1036, 1.6, 'left');
  ctx.font = F.mono(18, 700); ctx.fillStyle = hexA(INK, 0.48); tracked(ctx, 'EOF · 02 / 02', 1828, 1036, 2.0, 'right');
  ctx.restore();
  done();

  blackOverlay(ctx, 1 - ease.outCubic(clamp(k / 0.35, 0, 1)));
  blackOverlay(ctx, ease.inCubic(clamp((k - (D - 0.45)) / 0.45, 0, 1)));
}

// ═════════════════════════════════════════════════════════
const cv = document.getElementById('c');
const ctx = cv.getContext('2d', { alpha: false });
window.renderFrame = (p) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.setLineDash([]);
  ctx.fillStyle = '#05070b'; ctx.fillRect(0, 0, W, H);
  if (p < T_WARN) warnPage(ctx, p);
  else if (p < T_WARN + T_E1) e1Page(ctx, p - T_WARN);
  else e2Page(ctx, p - T_WARN - T_E1);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  drawGrain(ctx, Math.floor(p * 30) * 1.37 + 3, 0.5);
};
window.prepare = () => {};
window.__ready = true;
