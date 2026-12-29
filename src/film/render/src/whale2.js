// 大肥鱼 v3 —— 依据 W-01A 主角色标准像重画（12-26 二轮验收后）：
// 汤圆体型的 3/4 朝右小鲸：天蓝额头/脸颊 → 钴蓝背的柔和渐变、两只大而亮的眼睛（白月牙眼白 + 深蓝虹膜 + 大白高光）、
// 细眉、粉腮红、微笑（可张嘴唱歌）、4 道奶白肚皮褶、前下大胸鳍 + 远侧小胸鳍、上扬月牙尾鳍；细深蓝描边、无黑粗线。
// 反白模式（inv）对齐 W-04B，单色剪影（whaleSilhouette）对齐 W-05A。
// 坐标：身体中心为原点，朝右；总宽约 512（x: -306..206），高约 327（y: -168..159）。t 用于呼吸/摆尾。
import { clamp } from '../../../climax/src/lib.js';

const C = {
  body0: '#B6E2FB', body1: '#8FCCF4', body2: '#64A3E8', body3: '#3E77D6', body4: '#2C57BE',
  lite: '#BFE2FB',
  belly0: '#FDF8EC', belly1: '#EFE4CD', bellyShadow: 'rgba(56,82,134,.24)',
  groove: 'rgba(126,110,86,.42)',
  line: '#2A4CAA', lineSoft: 'rgba(42,76,170,.62)',
  fin0: '#93C9F3', fin1: '#4F87DD', fin2: '#2F5ABD',
  far0: '#4A80D8', far1: '#2748A4',
  eyeWhite0: '#FFFFFF', eyeWhite1: '#E3E1D7',
  iris0: '#0F1B31', iris1: '#16273F', iris2: '#3C6B99', irisRim: '#0B1527',
  lash: '#0C172C', brow: '#2C4F97',
  blushRGB: '243,128,140',
  mouth: '#1A2D52', mouthIn: '#3A1628', tongue: '#FF8FA0',
  sheen: 'rgba(228,245,255,.60)', spout: 'rgba(222,240,255,.92)',
};
// 反白版（给 RUN 蓝色运行界面 / 深底用）：奶白身体 + 暖灰阴影、深蓝眼、淡蓝肚皮褶
const INV = {
  body0: '#FFFFFF', body1: '#FCF8EC', body2: '#F4EDDC', body3: '#E8DFCA', body4: '#D6CBB3',
  lite: '#FFFFFF',
  belly0: '#FFFEF9', belly1: '#F7F1E3', bellyShadow: 'rgba(128,118,98,.20)',
  groove: 'rgba(120,146,200,.42)',
  line: '#9C9688', lineSoft: 'rgba(140,136,124,.7)',
  fin0: '#FFFFFF', fin1: '#F4EEDD', fin2: '#D9CEB8',
  far0: '#F2EBD9', far1: '#CDC2AA',
  eyeWhite0: '#FFFFFF', eyeWhite1: '#ECE9DE',
  iris0: '#13203A', iris1: '#1E324E', iris2: '#4A759E', irisRim: '#101C32',
  lash: '#13203A', brow: '#7888A6',
  blushRGB: '236,150,140',
  mouth: '#24314E', mouthIn: '#3C2230', tongue: '#F2A08F',
  sheen: 'rgba(255,255,255,.7)', spout: 'rgba(255,255,255,.95)',
};
const BASE = 1.12;
// 局部包围盒中心并不在原点（尾巴在左），统一平移，使 x=0 落在整只鲸（含尾）的几何中心，
// 这样所有按旧鲸居中的构图/标注在换新鲸后仍然居中。
const XOFF = 47, YOFF = 4;

// ── 路径 ──────────────────────────────────────────────
function bodyPath(c) {
  c.beginPath();
  c.moveTo(-168, 10);
  c.bezierCurveTo(-176, -66, -112, -140, -16, -156);
  c.bezierCurveTo(66, -170, 158, -140, 196, -66);
  c.bezierCurveTo(214, -28, 222, 10, 211, 46);
  c.bezierCurveTo(198, 96, 148, 132, 90, 146);
  c.bezierCurveTo(36, 160, -44, 160, -100, 138);
  c.bezierCurveTo(-144, 122, -172, 86, -182, 46);
  c.bezierCurveTo(-188, 30, -180, 18, -168, 10);
  c.closePath();
}
function flukePath(c) {
  c.beginPath();
  c.moveTo(-220, -44);
  c.bezierCurveTo(-232, -80, -216, -116, -196, -140);
  c.bezierCurveTo(-186, -152, -168, -148, -164, -132);
  c.bezierCurveTo(-160, -104, -178, -76, -202, -56);
  c.bezierCurveTo(-228, -58, -256, -50, -284, -54);
  c.bezierCurveTo(-302, -56, -312, -46, -304, -34);
  c.bezierCurveTo(-288, -16, -260, -10, -236, -18);
  c.bezierCurveTo(-226, -24, -220, -34, -220, -44);
  c.closePath();
}
function stockPath(c) {
  c.beginPath();
  c.moveTo(-140, 50);
  c.bezierCurveTo(-184, 44, -226, 10, -252, -24);
  c.lineTo(-232, -56);
  c.bezierCurveTo(-210, -24, -180, 2, -138, 6);
  c.closePath();
}
function nearFinPath(c) {
  c.beginPath();
  c.moveTo(-22, 92);
  c.bezierCurveTo(-40, 80, -82, 90, -114, 118);
  c.bezierCurveTo(-136, 138, -140, 158, -122, 164);
  c.bezierCurveTo(-98, 170, -58, 150, -32, 124);
  c.bezierCurveTo(-22, 112, -16, 102, -22, 92);
  c.closePath();
}
function bellyPath(c) {
  c.beginPath();
  c.moveTo(-196, 112);
  c.bezierCurveTo(-120, 86, -30, 60, 54, 52);
  c.bezierCurveTo(126, 48, 184, 58, 226, 86);
  c.lineTo(226, 200); c.lineTo(-196, 200); c.closePath();
}
// ── 尾鳍（含尾柄）──
function drawTail(ctx, Q, tailRot, flatColor) {
  ctx.save(); ctx.translate(-152, 16); ctx.rotate(tailRot); ctx.translate(152, -16);
  if (flatColor) {
    flukePath(ctx); ctx.fillStyle = flatColor; ctx.fill();
    stockPath(ctx); ctx.fillStyle = flatColor; ctx.fill();
    ctx.restore(); return;
  }
  // 先画粗描边、再用填色盖住内半与重叠处 → 并集只留外缘一条线，鳍柄与尾鳍之间无缝
  ctx.strokeStyle = Q.line; ctx.lineWidth = 10; ctx.lineJoin = 'round';
  flukePath(ctx); ctx.stroke(); stockPath(ctx); ctx.stroke();
  const tg = ctx.createLinearGradient(-286, -140, -140, 44);
  tg.addColorStop(0, Q.lite); tg.addColorStop(0.24, Q.body1); tg.addColorStop(0.52, Q.body2); tg.addColorStop(0.82, Q.body3); tg.addColorStop(1, Q.body3);
  flukePath(ctx); ctx.fillStyle = tg; ctx.fill();
  stockPath(ctx); ctx.fillStyle = tg; ctx.fill();
  // 尾鳍上缘/左叶高光
  ctx.save();
  ctx.beginPath(); flukePath(ctx); ctx.clip();
  ctx.strokeStyle = Q.sheen; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.globalAlpha = 0.55;
  ctx.beginPath(); ctx.moveTo(-210, -128); ctx.bezierCurveTo(-196, -112, -182, -86, -186, -64); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-232, -46); ctx.bezierCurveTo(-254, -44, -276, -42, -294, -44); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

// ── 单只眼睛 ──
function drawEye(ctx, Q, cx, cy, r, closed, winkK) {
  const isClosed = closed || winkK >= 0.7;
  ctx.save(); ctx.translate(cx, cy);
  if (isClosed) {
    ctx.strokeStyle = Q.lash; ctx.lineWidth = r * 0.20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.92, r * 0.12); ctx.quadraticCurveTo(0, -r * 0.56, r * 0.92, r * 0.12); ctx.stroke();
    ctx.restore(); return;
  }
  const open = 1 - clamp(winkK, 0, 0.7) * 0.86;
  ctx.scale(1, open);
  // 眼窝柔影
  const sg = ctx.createRadialGradient(0, 0, r * 0.86, 0, 0, r * 1.26);
  sg.addColorStop(0, 'rgba(30,66,146,.42)'); sg.addColorStop(1, 'rgba(30,66,146,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, r * 1.26, 0, 6.3); ctx.fill();
  // 眼白
  const wg = ctx.createLinearGradient(0, -r, 0, r);
  wg.addColorStop(0, Q.eyeWhite0); wg.addColorStop(1, Q.eyeWhite1);
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.985, 0, 0, 6.3); ctx.fillStyle = wg; ctx.fill();
  // 虹膜（偏右，让左侧与下侧露出白月牙）
  const ix = r * 0.115, iy = -r * 0.02, ir = r * 0.835;
  ctx.save();
  ctx.beginPath(); ctx.arc(ix, iy, ir, 0, 6.3); ctx.clip();
  const ig = ctx.createRadialGradient(ix - ir * 0.32, iy - ir * 0.38, ir * 0.06, ix, iy, ir * 1.05);
  ig.addColorStop(0, Q.iris0); ig.addColorStop(0.42, Q.iris1); ig.addColorStop(0.78, Q.iris0); ig.addColorStop(0.93, Q.iris2); ig.addColorStop(1, Q.iris1);
  ctx.fillStyle = ig; ctx.fillRect(ix - ir * 1.2, iy - ir * 1.2, ir * 2.4, ir * 2.4);
  // 虹膜下方的钢蓝反光
  ctx.fillStyle = `rgba(96,156,208,.34)`; ctx.beginPath(); ctx.ellipse(ix + ir * 0.05, iy + ir * 0.46, ir * 0.56, ir * 0.30, 0.05, 0, 6.3); ctx.fill();
  ctx.restore();
  // 虹膜边缘
  ctx.strokeStyle = Q.irisRim; ctx.lineWidth = Math.max(2, r * 0.055); ctx.beginPath(); ctx.arc(ix, iy, ir, 0, 6.3); ctx.stroke();
  // 上眼睑粗线（左→顶→右）
  ctx.strokeStyle = Q.lash; ctx.lineWidth = r * 0.20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r * 1.0, Math.PI * 0.80, Math.PI * 1.97); ctx.stroke();
  // 眼白外缘细线
  ctx.strokeStyle = 'rgba(16,30,58,.50)'; ctx.lineWidth = Math.max(1.8, r * 0.055);
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.985, 0, 0, 6.3); ctx.stroke();
  // 高光：大圆（右上）+ 小圆（左下）+ 极淡中点
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ix + ir * 0.34, iy - ir * 0.36, ir * 0.30, 0, 6.3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(ix - ir * 0.42, iy + ir * 0.34, ir * 0.105, 0, 6.3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.beginPath(); ctx.arc(ix - ir * 0.06, iy - ir * 0.02, ir * 0.070, 0, 6.3); ctx.fill();
  ctx.restore();
}

// ── 单色剪影（W-05A 轮廓：圆体 + 上扬双叶尾鳍 + 前后胸鳍）──
export function whaleSilhouette(ctx, x, y, s, rot, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s * BASE, s * BASE); ctx.translate(XOFF, YOFF);
  ctx.fillStyle = color;
  drawTail(ctx, null, -0.04, color);
  ctx.strokeStyle = color; ctx.lineWidth = 9; ctx.lineJoin = 'round';
  ctx.save(); ctx.translate(-152, 16); ctx.rotate(-0.04); ctx.translate(152, -16);
  flukePath(ctx); ctx.fill(); ctx.stroke(); stockPath(ctx); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.ellipse(207, 106, 36, 17, 0.62, 0, 6.3); ctx.fill();
  bodyPath(ctx); ctx.fill(); ctx.lineWidth = 6; ctx.stroke();
  ctx.save(); ctx.translate(-36, 96); ctx.rotate(0.04); ctx.translate(36, -96); nearFinPath(ctx); ctx.fill(); ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
  ctx.restore();
}

// ── 主绘制 ────────────────────────────────────────────
export function drawWhale(ctx, x, y, s, t, o = {}) {
  if (o.mode === 'sil') { whaleSilhouette(ctx, x, y, s, o.rot || 0, o.color || '#0A0C12'); return; }
  const rot = o.rot || 0;
  const bob = o.bob ?? Math.sin(t * 1.6) * 4;
  const sqx = o.sqx ?? 1, sqy = o.sqy ?? 1;
  const blink = clamp(o.blink || 0, 0, 1);
  const mouth = clamp(o.mouth || 0, 0, 1);
  const spout = clamp(o.spout ?? 0, 0, 1.4);
  const finRot = o.finRot ?? (0.02 + Math.sin(t * 2.1) * 0.09);
  const tailRot = o.tailRot ?? (-0.06 + Math.sin(t * 1.8) * 0.10 + Math.sin(t * 4.0) * 0.02);
  const brow = clamp(o.brow || 0, 0, 1);
  const winkL = clamp(o.wink || 0, 0, 1);        // 近侧眼（右）
  const winkR = clamp(o.wink === 2 ? 1 : 0, 0, 1); // 远侧眼（左）——仅当 wink===2 时用作闭眼弧
  const Q = o.inv ? INV : C;
  const closedL = blink >= 0.7, closedR = closedL;

  ctx.save();
  ctx.translate(x, y + bob); ctx.rotate(rot); ctx.scale(s * sqx * BASE, s * sqy * BASE); ctx.translate(XOFF, YOFF);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  // ① 远侧胸鳍（在身体后面，只露右下角）
  ctx.save(); ctx.translate(206, 106); ctx.rotate(0.62);
  const fg0 = ctx.createLinearGradient(-30, -14, 26, 16);
  fg0.addColorStop(0, Q.far0); fg0.addColorStop(1, Q.far1);
  ctx.beginPath(); ctx.ellipse(6, 0, 36, 17, 0, 0, 6.3); ctx.fillStyle = fg0; ctx.fill();
  ctx.strokeStyle = Q.lineSoft; ctx.lineWidth = 4.5; ctx.stroke();
  ctx.restore();

  // ② 尾巴（先画，尾柄根部被身体压住）
  drawTail(ctx, Q, tailRot, null);

  // ③ 身体
  bodyPath(ctx);
  const bg = ctx.createLinearGradient(170, -140, -170, 130);
  bg.addColorStop(0, Q.body0); bg.addColorStop(0.16, Q.body1); bg.addColorStop(0.38, Q.body2);
  bg.addColorStop(0.60, Q.body3); bg.addColorStop(0.82, Q.body4); bg.addColorStop(1, Q.body3);
  ctx.fillStyle = bg; ctx.fill();

  // ④ 身体内部：肚皮、褶、高光、腮红、口鼻浅色
  ctx.save(); bodyPath(ctx); ctx.clip();
  // 肚皮
  bellyPath(ctx);
  const blg = ctx.createLinearGradient(0, 44, 0, 160);
  blg.addColorStop(0, Q.belly0); blg.addColorStop(0.55, Q.belly0); blg.addColorStop(1, Q.belly1);
  ctx.fillStyle = blg; ctx.fill();
  // 身体压住肚皮上缘的柔影
  ctx.save(); ctx.strokeStyle = Q.bellyShadow; ctx.lineWidth = 26; ctx.filter = 'blur(9px)';
  ctx.beginPath(); ctx.moveTo(-196, 110); ctx.bezierCurveTo(-120, 84, -30, 58, 54, 50); ctx.bezierCurveTo(126, 46, 184, 56, 226, 84); ctx.stroke();
  ctx.restore();
  // 4 道鲸须褶（从底部向左上弧到肚皮边界）
  ctx.save(); ctx.strokeStyle = Q.groove; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
  const gr = [[-32, 156, 42, 86], [2, 158, 86, 74], [40, 156, 128, 64], [80, 152, 170, 58]];
  for (let i = 0; i < gr.length; i++) {
    const [x0, y0, x1, y1] = gr[i];
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 10, (y0 + y1) / 2 + 16, x1, y1); ctx.stroke();
  }
  ctx.restore();
  // 额顶与背上的柔亮带
  ctx.save(); ctx.fillStyle = Q.sheen; ctx.globalAlpha = 0.45;
  ctx.beginPath(); ctx.ellipse(-22, -142, 104, 15, -0.16, 0, 6.3); ctx.fill();
  ctx.globalAlpha = 0.36; ctx.beginPath(); ctx.ellipse(150, -122, 46, 13, 0.42, 0, 6.3); ctx.fill();
  ctx.restore();
  // 面部亮区（额头/脸颊透亮）
  const fave = ctx.createRadialGradient(150, -30, 10, 140, -10, 150);
  fave.addColorStop(0, 'rgba(190,228,252,.42)'); fave.addColorStop(0.55, 'rgba(160,210,248,.16)'); fave.addColorStop(1, 'rgba(160,210,248,0)');
  ctx.fillStyle = fave; ctx.fillRect(0, -180, 260, 260);
  // 口鼻处的浅蓝
  const muz = ctx.createRadialGradient(112, 24, 4, 112, 26, 70);
  muz.addColorStop(0, 'rgba(196,232,253,.62)'); muz.addColorStop(0.6, 'rgba(180,222,250,.26)'); muz.addColorStop(1, 'rgba(180,222,250,0)');
  ctx.save(); ctx.translate(112, 26); ctx.scale(1, 0.62); ctx.translate(-112, -26); ctx.fillStyle = muz; ctx.beginPath(); ctx.arc(112, 26, 70, 0, 6.3); ctx.fill(); ctx.restore();
  // 腮红（柔边椭圆）
  const blush = (cx, cy, rx, ry, rt, a) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rt); ctx.scale(1, ry / rx);
    const bgg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    bgg.addColorStop(0, `rgba(${Q.blushRGB},${a})`); bgg.addColorStop(0.55, `rgba(${Q.blushRGB},${a * 0.62})`); bgg.addColorStop(1, `rgba(${Q.blushRGB},0)`);
    ctx.fillStyle = bgg; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.3); ctx.fill(); ctx.restore();
  };
  blush(-8, 36, 32, 17, -0.12, 0.82);
  blush(192, 24, 24, 13, 0.10, 0.72);
  // 身体内侧下缘的暗部（体积）
  const sh = ctx.createLinearGradient(-120, 120, 40, 160);
  sh.addColorStop(0, 'rgba(18,34,96,.20)'); sh.addColorStop(1, 'rgba(18,34,96,0)');
  ctx.fillStyle = sh; ctx.fillRect(-196, 90, 380, 90);
  ctx.restore();

  // ⑤ 身体描边（细深蓝）
  bodyPath(ctx); ctx.strokeStyle = Q.line; ctx.lineWidth = 5.2; ctx.stroke();
  // 尾柄与身体交界处的小褶线
  ctx.strokeStyle = Q.lineSoft; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(-164, 28); ctx.quadraticCurveTo(-152, 34, -142, 30); ctx.stroke();

  // ⑥ 近侧大胸鳍（前下，叠在身体上）
  ctx.save(); ctx.translate(-36, 96); ctx.rotate(finRot); ctx.translate(36, -96);
  nearFinPath(ctx);
  const fg = ctx.createLinearGradient(-20, 84, -120, 160);
  fg.addColorStop(0, Q.fin0); fg.addColorStop(0.55, Q.fin1); fg.addColorStop(1, Q.fin2);
  ctx.fillStyle = fg; ctx.fill();
  ctx.save(); nearFinPath(ctx); ctx.clip();
  ctx.strokeStyle = Q.sheen; ctx.lineWidth = 8; ctx.globalAlpha = 0.42;
  ctx.beginPath(); ctx.moveTo(-34, 100); ctx.bezierCurveTo(-56, 92, -92, 102, -118, 126); ctx.stroke();
  ctx.restore();
  nearFinPath(ctx); ctx.strokeStyle = Q.line; ctx.lineWidth = 4.8; ctx.stroke();
  ctx.restore();

  // ⑦ 眉、眼、嘴
  const browDy = -brow * 12;
  ctx.strokeStyle = Q.brow; ctx.lineWidth = 6.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(24, -54 + browDy); ctx.quadraticCurveTo(44, -67 + browDy, 65, -60 + browDy); ctx.stroke();
  ctx.lineWidth = 5.6;
  ctx.beginPath(); ctx.moveTo(152, -50 + browDy); ctx.quadraticCurveTo(169, -61 + browDy, 185, -54 + browDy); ctx.stroke();

  drawEye(ctx, Q, 40, -4, 33, closedL, Math.max(blink, winkL));
  drawEye(ctx, Q, 167, -10, 27, closedR, winkR > 0 ? 1 : blink);

  // 嘴
  ctx.save(); ctx.translate(112, 22);
  ctx.strokeStyle = Q.mouth; ctx.fillStyle = Q.mouth;
  if (mouth < 0.3) {
    ctx.lineWidth = 7.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-31, -4); ctx.quadraticCurveTo(0, 19, 31, -6); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-31, -4); ctx.lineTo(-36, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(31, -6); ctx.lineTo(35, -12); ctx.stroke();
  } else {
    const mrx = 12 + mouth * 9, mry = 5 + mouth * 17;
    ctx.beginPath(); ctx.ellipse(0, 4 + mouth * 4, mrx, mry, -0.06, 0, 6.3);
    ctx.fillStyle = Q.mouthIn; ctx.fill(); ctx.strokeStyle = Q.mouth; ctx.lineWidth = 5.5; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 4 + mouth * 4, mrx, mry, -0.06, 0, 6.3); ctx.clip();
    ctx.fillStyle = Q.tongue; ctx.beginPath(); ctx.ellipse(0, 6 + mouth * 10 + mry * 0.55, mrx * 0.72, mry * 0.52, -0.05, 0, 6.3); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // ⑧ 头顶水花（可选）
  if (spout > 0.04) {
    ctx.save(); ctx.fillStyle = Q.spout;
    for (let i = 0; i < 5; i++) {
      const ph = ((t * 1.2 + i * 0.2) % 1);
      const px = 4 + Math.sin(i * 2.1 + t) * 11 * ph, py = -160 - ph * (22 + spout * 52);
      ctx.globalAlpha = (1 - ph) * 0.88;
      ctx.beginPath(); ctx.arc(px, py, 3.6 + (1 - ph) * 3.4, 0, 6.3); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}
