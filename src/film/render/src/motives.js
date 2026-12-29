// 12 个「样张母题」小图（S04 联系印样网格 / S31 闪回卡共用）。坐标以 (0,0) 为中心，基准尺寸约 ±100。
import { COL, clamp, hash1, F, tracked, heart, heartPath, whaleSilhouette, whaleDots, ring, disc, fillPaper, mkCanvas } from './core.js';
const BL = COL.blue, EM = COL.ember, INK = COL.ink;

// 点阵鲸：直接对新鲸单色剪影采样（与 S06 大点阵鲸同一轮廓；缓存）
let _dwPts = null;
function newWhaleDotPts() {
  if (_dwPts) return _dwPts;
  const S = 280, c = mkCanvas(S, S), x = c.getContext('2d');
  x.translate(S / 2, S / 2);
  whaleSilhouette(x, 0, 0, 0.345, 0, '#fff');      // 剪影宽约 202px、高约 126px，居中
  const d = x.getImageData(0, 0, S, S).data, pts = [], step = 10;
  for (let gy = -68; gy <= 68; gy += step) for (let gx = -104; gx <= 104; gx += step) {
    const row = Math.round(gy / step), ox = (row & 1) ? step * 0.5 : 0;
    const px = Math.round(S / 2 + gx + ox), py = Math.round(S / 2 + gy);
    if (px < 1 || py < 1 || px >= S - 1 || py >= S - 1) continue;
    if (d[(py * S + px) * 4 + 3] > 140) {
      const h = hash1(px * 1.31 + py * 7.17);
      pts.push([gx + ox, gy, h]);
    }
  }
  _dwPts = pts; return pts;
}
function dotWhale(ctx, x, y, s, col = BL) {
  const pts = newWhaleDotPts();
  ctx.save(); ctx.fillStyle = col;
  for (let i = 0; i < pts.length; i++) {
    const [px, py, h] = pts[i];
    ctx.globalAlpha = 0.76 + 0.24 * h;
    ctx.beginPath(); ctx.arc(x + px * s, y + py * s, s * (2.15 + 1.05 * h), 0, 6.3); ctx.fill();
  }
  ctx.restore();
}
export function motive(ctx, i, cx, cy, s = 1, t = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const k = i % 12;
  if (k === 0) { // 点阵鲸（新鲸剪影取点）
    dotWhale(ctx, -4, 0, 1, BL);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(26, 0, 6.4, 0, 6.3); ctx.fill();
    ctx.fillStyle = EM; ctx.beginPath(); ctx.arc(54, 16, 7, 0, 6.3); ctx.fill();
  } else if (k === 1) { // 圆 → 周长
    ctx.fillStyle = 'rgba(63,92,255,.9)'; ctx.beginPath(); ctx.arc(-18, 0, 72, 0, 6.3); ctx.fill();
    ctx.strokeStyle = BL; ctx.lineWidth = 5; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.arc(-18, 0, 92, 0, 6.3); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = EM; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(50, -34); ctx.stroke();
    ctx.fillStyle = '#FBF8F1'; ctx.beginPath(); ctx.arc(30, -14, 14, 0, 6.3); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(33, -13, 6, 0, 6.3); ctx.fill();
    ctx.fillStyle = EM; ctx.font = F.serif(40, 400, true); ctx.fillText('r', 18, -42);
  } else if (k === 2) { // 正弦 + 切线
    ctx.strokeStyle = 'rgba(10,12,18,.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-116, 10); ctx.lineTo(120, 10); ctx.moveTo(-100, 0); ctx.lineTo(-100, 0); ctx.moveTo(-112, -80); ctx.lineTo(-112, 84); ctx.stroke();
    ctx.strokeStyle = BL; ctx.lineWidth = 8; ctx.beginPath(); for (let x = -100; x <= 118; x += 4) { const y = 10 - Math.sin((x + 100) * 0.033) * 62; x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    const tx = 14, ty = 10 - Math.sin(114 * 0.033) * 62; const sl = -Math.cos(114 * 0.033) * 62 * 0.033;
    ctx.strokeStyle = EM; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(tx - 70, ty - sl * 70); ctx.lineTo(tx + 70, ty + sl * 70); ctx.stroke();
    ctx.fillStyle = EM; ctx.beginPath(); ctx.arc(tx, ty, 11, 0, 6.3); ctx.fill();
  } else if (k === 3) { // 无穷长廊
    ctx.fillStyle = '#0B1436'; ctx.fillRect(-118, -86, 236, 172);
    ctx.strokeStyle = 'rgba(140,170,255,.5)'; ctx.lineWidth = 2.5;
    for (let j = 0; j < 4; j++) { const sc = Math.pow(1.7, j); const w = 105 / sc, h = 78 / sc; ctx.strokeRect(-w, -h, w * 2, h * 2); }
    for (let a = 0; a < 8; a++) { const an = a / 8 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 116, Math.sin(an) * 84); ctx.lineTo(Math.cos(an) * 24, Math.sin(an) * 18); ctx.stroke(); }
    ctx.fillStyle = EM; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 6.3); ctx.fill();
    ctx.strokeStyle = EM; ctx.lineWidth = 7; ctx.strokeRect(-34, -24, 68, 48);
  } else if (k === 4) { // 开关 AC/DC
    ctx.fillStyle = INK; ctx.fillRect(-118, -24, 236, 48);
    ctx.fillStyle = '#FBF8F1'; ctx.beginPath(); ctx.arc(-64, 0, 12, 0, 6.3); ctx.arc(64, 0, 12, 0, 6.3); ctx.fill();
    ctx.strokeStyle = EM; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(36, -48); ctx.stroke(); ctx.fillStyle = EM; ctx.beginPath(); ctx.arc(36, -48, 14, 0, 6.3); ctx.fill();
    ctx.strokeStyle = BL; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -110; x <= 110; x += 5) { const y = 62 + Math.sin(x * 0.1 - t * 4) * 16; x === -110 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  } else if (k === 5) { // 玻璃球
    ctx.fillStyle = '#0E1A4A'; ctx.beginPath(); ctx.arc(0, -4, 74, 0, 6.3); ctx.fill();
    ctx.strokeStyle = BL; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -4, 76, 0, 6.3); ctx.stroke();
    ctx.fillStyle = '#F2EDE1'; ctx.beginPath(); ctx.arc(22, -36, 14, 0, 6.3); ctx.fill();
    whaleSilhouette(ctx, -2, 6, 0.175, 0, '#8FB0FF');
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-2 + 87 * 1.12 * 0.175, 6, 4.2, 0, 6.3); ctx.fill();
    ctx.strokeStyle = EM; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -4, 94, 26, -0.25, 0, 6.3); ctx.stroke();
    ctx.fillStyle = '#3A2E22'; ctx.fillRect(-70, 74, 140, 14); ctx.beginPath(); ctx.ellipse(0, 78, 92, 14, 0, 0, 6.3); ctx.fill();
  } else if (k === 6) { // 茄子 + 鲸
    ctx.save(); ctx.rotate(-0.5);
    ctx.fillStyle = '#4B2A78'; ctx.beginPath(); ctx.ellipse(0, 10, 36, 72, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#7A4FB5'; ctx.beginPath(); ctx.ellipse(-10, -2, 9, 40, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#2E7D46'; ctx.beginPath(); ctx.ellipse(0, -64, 30, 14, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2E7D46'; ctx.fillRect(-5, -92, 10, 26);
    ctx.restore();
    whaleSilhouette(ctx, 62, 40, 0.115, 0, '#6C8FFF');
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(62 + 87 * 1.12 * 0.115, 39.4, 3.4, 0, 6.3); ctx.fill();
  } else if (k === 7) { // 虎斑猫
    ctx.fillStyle = '#E8A040'; ctx.beginPath(); ctx.ellipse(0, 12, 84, 66, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#E8A040'; ctx.beginPath(); ctx.moveTo(-70, -28); ctx.lineTo(-62, -88); ctx.lineTo(-22, -52); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(70, -28); ctx.lineTo(62, -88); ctx.lineTo(22, -52); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7A4B16'; ctx.lineWidth = 6; [[-32, -50, -26, -22], [0, -56, 2, -24], [32, -50, 28, -22]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-28, 4, 11, 0.15, 2.9); ctx.stroke(); ctx.beginPath(); ctx.arc(28, 4, 11, 0.15, 2.9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 22); ctx.lineTo(0, 30); ctx.lineTo(6, 22); ctx.stroke();
    ctx.fillStyle = '#8FB0FF'; ctx.beginPath(); ctx.ellipse(74, 40, 26, 18, -0.1, 0, 6.3); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(66, 36, 4, 0, 6.3); ctx.fill();
  } else if (k === 8) { // 神鲸 + 光环
    ctx.fillStyle = '#0B1436'; ctx.fillRect(-122, -90, 244, 180);
    ctx.save(); ctx.translate(0, -6);
    ctx.strokeStyle = '#FFE4B0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 74, 0, 6.3); ctx.stroke(); ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.arc(0, 0, 56, 0, 6.3); ctx.stroke(); ctx.setLineDash([]);
    for (let a = 0; a < 16; a++) { const an = a / 16 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 78, Math.sin(an) * 78); ctx.lineTo(Math.cos(an) * 96, Math.sin(an) * 96); ctx.stroke(); }
    whaleSilhouette(ctx, 0, 8, 0.24, 0, '#5F82FF');
    ctx.fillStyle = '#FFE9C4'; ctx.beginPath(); ctx.arc(0, -84, 7, 0, 6.3); ctx.fill();
    ctx.restore();
  } else if (k === 9) { // 心
    heart(ctx, 0, 0, 74, BL); heart(ctx, 22, -18, 26, EM, 0.85, 0.2);
    ctx.fillStyle = '#FBF8F1'; ctx.beginPath(); ctx.arc(-18, -14, 12, 0, 6.3); ctx.fill();
  } else if (k === 10) { // 套准
    ctx.strokeStyle = BL; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(-10, -6, 62, 0, 6.3); ctx.stroke();
    ctx.strokeStyle = EM; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(10, 6, 62, 0, 6.3); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.moveTo(0, -46); ctx.lineTo(0, 46); ctx.stroke();
    ctx.fillStyle = '#F2EDE1'; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 6.3); ctx.fill(); ctx.fillStyle = BL; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 6.3); ctx.fill();
  } else { // 核爆
    ctx.fillStyle = '#F2EDE1'; ctx.beginPath(); ctx.arc(0, -6, 52, 0, 6.3); ctx.fill();
    ctx.fillStyle = EM; ctx.beginPath(); ctx.arc(0, -6, 30, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#F2EDE1'; ctx.beginPath(); ctx.moveTo(-20, -34); ctx.bezierCurveTo(-58, 4, -40, 42, -18, 56); ctx.lineTo(18, 56); ctx.bezierCurveTo(40, 42, 58, 4, 20, -34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = EM; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(-12, -20); ctx.bezierCurveTo(-34, 6, -24, 36, -10, 54); ctx.lineTo(10, 54); ctx.bezierCurveTo(24, 36, 34, 6, 12, -20); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = BL; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 62, 104, 18, 0, 0, 6.3); ctx.stroke();
    ctx.strokeStyle = EM; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(0, 62, 74, 12, 0, 0, 6.3); ctx.stroke();
  }
  ctx.restore();
}
