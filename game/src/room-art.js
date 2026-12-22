// The room itself: one painted frame — counter, broth pot, safe, fridge,
// menu board with the clue in plain sight, and the chained shutter door.
import { rr, txt, glow, drawLantern, drawBowl, drawSteam, drawCat, drawPadlock, drawItemIcon } from './props-art.js';

export const MENU = [
  { name: 'SHOYU', price: 380, star: true },
  { name: 'MISO', price: 420, star: false },
  { name: 'SPICY MISO', price: 460, star: true },
  { name: 'TANMEN', price: 510, star: false },
  { name: 'SHIO', price: 340, star: true },
];
export const SAFE_CODE = '864'; // middle digits of the three starred prices, in menu order
export const BROTH_TEMP = 98;   // "the broth sings at 98°" — printed on the menu board

function wallAndFloor(c) {
  const g = c.createLinearGradient(0, 56, 0, 624);
  g.addColorStop(0, '#274b52'); g.addColorStop(0.55, '#1d3a42'); g.addColorStop(1, '#152a31');
  c.fillStyle = g; c.fillRect(0, 56, 1280, 568);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 1;
  for (let x = 0; x < 1280; x += 64) { c.beginPath(); c.moveTo(x, 56); c.lineTo(x, 470); c.stroke(); }
  for (let y = 56; y < 470; y += 46) { c.beginPath(); c.moveTo(0, y); c.lineTo(1280, y); c.stroke(); }
  const wg = c.createLinearGradient(0, 470, 0, 624);
  wg.addColorStop(0, '#5d3d22'); wg.addColorStop(1, '#3c2716');
  c.fillStyle = wg; c.fillRect(0, 470, 1280, 154);
  c.strokeStyle = 'rgba(0,0,0,.35)';
  for (let x = -80; x < 1360; x += 92) { c.beginPath(); c.moveTo(x, 624); c.lineTo(x + 46, 470); c.stroke(); }
  c.fillStyle = 'rgba(255,190,110,.10)'; c.fillRect(0, 466, 1280, 5);
  glow(c, 640, 300, 560, 'rgba(255,170,90,.5)', 0.34);
}
function menuBoard(c, hover) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
  c.fillStyle = '#4a2f1a'; rr(c, 428, 78, 424, 178, 10); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.fillStyle = '#f3e5c3'; rr(c, 440, 90, 400, 154, 6); c.fill();
  txt(c, '— MENU —', 640, 110, 21, '#7a2c14');
  MENU.forEach((d, i) => {
    const y = 134 + i * 21;
    txt(c, (d.star ? '★ ' : '   ') + d.name, 466, y, 17, d.star ? '#a33c14' : '#4a3a26', 'left', '700', 'Verdana,sans-serif');
    txt(c, '¥' + d.price, 814, y, 17, d.star ? '#a33c14' : '#4a3a26', 'right', '700', 'Verdana,sans-serif');
    c.strokeStyle = 'rgba(122,84,40,.35)'; c.setLineDash([2, 5]); c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(620, y + 5); c.lineTo(748, y + 5); c.stroke(); c.setLineDash([]);
  });
  txt(c, '★ chef’s stars · the broth sings at 98°', 640, 233, 14.5, '#7a2c14', 'center', 'italic 700');
  if (hover === 'menu') { c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, 428, 78, 424, 178, 10); c.stroke(); }
  c.restore();
}
function noren(c, t) {
  for (let i = 0; i < 5; i++) {
    const x = 468 + i * 70, sway = Math.sin(t * 1.3 + i) * 2.2;
    const g = c.createLinearGradient(0, 262, 0, 348);
    g.addColorStop(0, '#274b7a'); g.addColorStop(1, '#1a3557');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(x, 262); c.lineTo(x + 64, 262);
    c.lineTo(x + 64 + sway, 346); c.quadraticCurveTo(x + 32 + sway, 354, x + sway, 346);
    c.closePath(); c.fill();
    txt(c, 'らーめん'[i] || '麺', x + 32 + sway * 0.5, 302, 30, 'rgba(245,240,225,.92)');
  }
  c.strokeStyle = '#2a1a0e'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(458, 260); c.lineTo(822, 260); c.stroke();
}
function fridge(c, st, hover) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 12; c.shadowOffsetY = 5;
  const g = c.createLinearGradient(56, 0, 214, 0);
  g.addColorStop(0, '#cfd8dc'); g.addColorStop(0.5, '#eef3f4'); g.addColorStop(1, '#aebbc0');
  c.fillStyle = g; rr(c, 56, 168, 158, 372, 12); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  if (st.fridgeOpen) {
    c.fillStyle = '#dff2fa'; rr(c, 68, 182, 134, 344, 8); c.fill();
    glow(c, 135, 320, 130, 'rgba(170,225,255,.9)', 0.55);
    c.strokeStyle = 'rgba(120,170,200,.6)'; c.lineWidth = 3;
    for (const y of [262, 356, 450]) { c.beginPath(); c.moveTo(72, y); c.lineTo(198, y); c.stroke(); }
    // jars, eggs, greens — and the ice block if it is still in there
    const jarCols = ['#d94f30', '#e8a33d', '#5d8a4a', '#b3402e'];
    jarCols.forEach((col, i) => { c.fillStyle = col; rr(c, 80 + i * 30, 226, 22, 34, 4); c.fill(); c.fillStyle = '#7a4a20'; c.fillRect(80 + i * 30, 220, 22, 7); });
    c.fillStyle = '#fff6e0';
    for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(88 + i * 24, 344, 9, 12, 0, 0, 7); c.fill(); }
    c.fillStyle = '#5d8a4a'; c.beginPath(); c.ellipse(112, 432, 30, 16, 0, 0, 7); c.fill();
    c.fillStyle = '#7fae5f'; c.beginPath(); c.ellipse(96, 424, 18, 11, -0.4, 0, 7); c.fill();
    if (!st.took.ice) drawItemIcon(c, 'ice', 164, 420, 0.95);
    c.fillStyle = '#b9c6cb'; rr(c, 196, 176, 26, 356, 8); c.fill();
  } else {
    c.strokeStyle = 'rgba(90,110,118,.7)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(60, 318); c.lineTo(210, 318); c.stroke();
    c.fillStyle = '#7d8b91'; rr(c, 188, 238, 9, 62, 4); c.fill(); rr(c, 188, 332, 9, 62, 4); c.fill();
    const mag = [['L', '#d94f30'], ['A', '#e8a33d'], ['S', '#3f7d8a'], ['T', '#5d8a4a']];
    mag.forEach(([ch, col], i) => {
      c.fillStyle = col; c.beginPath(); c.arc(92 + (i % 2) * 44, 216 + Math.floor(i / 2) * 46, 15, 0, 7); c.fill();
      txt(c, ch, 92 + (i % 2) * 44, 217 + Math.floor(i / 2) * 46, 17, '#fff8ea', 'center', '800', 'Verdana,sans-serif');
    });
    c.fillStyle = '#fff3c9'; c.save(); c.translate(150, 420); c.rotate(-0.06);
    c.fillRect(-34, -26, 68, 52); txt(c, 'ice!', 0, -8, 15, '#7a2c14'); txt(c, 'don’t eat', 0, 10, 11.5, '#7a2c14'); c.restore();
  }
  if (hover === 'fridge') { c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, 56, 168, 158, 372, 12); c.stroke(); }
  c.restore();
}
function safe(c, st, hover) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 12; c.shadowOffsetY = 5;
  const g = c.createLinearGradient(238, 428, 238, 586);
  g.addColorStop(0, '#3d4a57'); g.addColorStop(1, '#232e39');
  c.fillStyle = g; rr(c, 238, 428, 178, 158, 10); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.strokeStyle = '#141c24'; c.lineWidth = 4; rr(c, 252, 442, 150, 130, 8); c.stroke();
  if (st.safeOpen) {
    c.fillStyle = '#10161d'; rr(c, 258, 448, 138, 118, 6); c.fill();
    glow(c, 327, 505, 84, 'rgba(255,210,110,.8)', 0.5);
    if (!st.took.crank) drawItemIcon(c, 'crank', 327, 508, 1.25);
    c.fillStyle = '#2c3844'; rr(c, 392, 446, 30, 122, 6); c.fill();
  } else {
    // keypad plate
    c.fillStyle = '#1a232d'; rr(c, 286, 452, 82, 104, 8); c.fill();
    c.fillStyle = '#9fe8b0'; rr(c, 296, 460, 62, 20, 3); c.fill();
    txt(c, '• • •', 327, 471, 15, '#12351c', 'center', '800', 'Verdana,sans-serif');
    for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
      c.fillStyle = '#46586a'; rr(c, 296 + col * 23, 488 + r * 21, 18, 16, 3); c.fill();
      txt(c, String(r * 3 + col + 1), 305 + col * 23, 496 + r * 21, 11, '#e8f2f8', 'center', '700', 'Verdana,sans-serif');
    }
    c.strokeStyle = '#8fa3b3'; c.lineWidth = 5;
    c.beginPath(); c.arc(384, 506, 15, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(384, 491); c.lineTo(384, 521); c.moveTo(369, 506); c.lineTo(399, 506); c.stroke();
  }
  txt(c, 'SAFE', 327, 438 - 12, 13, 'rgba(230,240,248,.0)');
  if (hover === 'safe') { c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, 238, 428, 178, 158, 10); c.stroke(); }
  c.restore();
}
function brothPot(c, st, t, hover) {
  const cx = 640, cy = 442;
  // burner stand
  c.fillStyle = '#2b2b30'; rr(c, cx - 92, cy + 52, 184, 16, 5); c.fill();
  c.fillRect(cx - 78, cy + 68, 14, 44); c.fillRect(cx + 64, cy + 68, 14, 44);
  if (st.burnerLit) {
    for (let i = -3; i <= 3; i++) {
      const fx = cx + i * 22, fh = 20 + Math.sin(t * 11 + i * 1.7) * 6 + (st.dial >= 90 ? 9 : 0);
      const fg = c.createLinearGradient(0, cy + 54, 0, cy + 54 - fh);
      fg.addColorStop(0, 'rgba(70,150,255,.95)'); fg.addColorStop(1, 'rgba(140,210,255,.15)');
      c.fillStyle = fg;
      c.beginPath(); c.moveTo(fx - 8, cy + 54); c.quadraticCurveTo(fx, cy + 54 - fh - 8, fx + 8, cy + 54); c.closePath(); c.fill();
    }
    glow(c, cx, cy + 44, 120, 'rgba(90,160,255,.7)', 0.4);
  }
  // pot body
  const g = c.createLinearGradient(cx - 108, 0, cx + 108, 0);
  g.addColorStop(0, '#6d7680'); g.addColorStop(0.28, '#c3ccd4'); g.addColorStop(0.55, '#8b95a0'); g.addColorStop(1, '#565f69');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(cx - 108, cy - 58); c.lineTo(cx + 108, cy - 58);
  c.quadraticCurveTo(cx + 104, cy + 44, cx + 62, cy + 54); c.lineTo(cx - 62, cy + 54);
  c.quadraticCurveTo(cx - 104, cy + 44, cx - 108, cy - 58); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(30,36,42,.55)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(cx - 106, cy - 6); c.quadraticCurveTo(cx, cy + 6, cx + 106, cy - 6); c.stroke();
  txt(c, '出汁', cx, cy + 22, 26, 'rgba(40,48,56,.75)');
  c.strokeStyle = '#454e58'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.arc(cx - 116, cy - 34, 15, Math.PI * 0.4, Math.PI * 1.5); c.stroke();
  c.beginPath(); c.arc(cx + 116, cy - 34, 15, Math.PI * 1.5, Math.PI * 0.6); c.stroke();
  // broth surface
  const hot = st.burnerLit && st.dial >= 80;
  c.fillStyle = hot ? '#d98a2e' : '#b57a34';
  c.beginPath(); c.ellipse(cx, cy - 58, 108, 19, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,220,150,.5)';
  for (let i = 0; i < 7; i++) {
    const bx = cx - 78 + i * 26 + Math.sin(t * 2 + i * 2.4) * (hot ? 4 : 1);
    const br = hot ? 4 + Math.abs(Math.sin(t * 3.4 + i)) * 5 : 3;
    c.beginPath(); c.ellipse(bx, cy - 58 + (i % 3 - 1) * 6, br, br * 0.45, 0, 0, 7); c.fill();
  }
  if (st.iceInPot && !st.melted) drawItemIcon(c, 'ice', cx + 34, cy - 72, 0.85);
  if (st.melted && !st.took.key) drawItemIcon(c, 'key', cx + 30, cy - 70, 0.95);
  if (hot || st.melted) drawSteam(c, cx - 20, cy - 76, t, 1.35);
  else if (st.burnerLit) drawSteam(c, cx - 20, cy - 76, t, 0.8);
  // temperature dial gauge on the stand
  const dx = cx + 132, dy = cy + 66;
  c.fillStyle = '#20262e'; c.beginPath(); c.arc(dx, dy, 34, 0, 7); c.fill();
  c.fillStyle = '#f3e5c3'; c.beginPath(); c.arc(dx, dy, 28, 0, 7); c.fill();
  for (let v = 0; v <= 120; v += 20) {
    const a = Math.PI * 0.75 + (v / 120) * Math.PI * 1.5;
    txt(c, String(v), dx + Math.cos(a) * 19, dy + Math.sin(a) * 19, 9.5, v === 100 ? '#b3402e' : '#4a3a26', 'center', '800', 'Verdana,sans-serif');
  }
  const na = Math.PI * 0.75 + (st.dial / 120) * Math.PI * 1.5;
  c.strokeStyle = '#b3402e'; c.lineWidth = 3.4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(dx, dy); c.lineTo(dx + Math.cos(na) * 22, dy + Math.sin(na) * 22); c.stroke();
  c.fillStyle = '#20262e'; c.beginPath(); c.arc(dx, dy, 4.5, 0, 7); c.fill();
  txt(c, st.dial + '°', dx, dy + 44, 15, st.dial === BROTH_TEMP ? '#9fe8b0' : '#ffd76a', 'center', '800', 'Verdana,sans-serif');
  if (hover === 'pot' || hover === 'dial') {
    c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3;
    rr(c, cx - 126, cy - 92, 252, 196, 14); c.stroke();
  }
}
function counter(c, st, t, hover) {
  // counter top + front
  const g = c.createLinearGradient(0, 540, 0, 624);
  g.addColorStop(0, '#7a4f28'); g.addColorStop(1, '#4c2f16');
  c.fillStyle = g; c.fillRect(196, 556, 720, 68);
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2;
  for (let x = 256; x < 916; x += 60) { c.beginPath(); c.moveTo(x, 560); c.lineTo(x, 620); c.stroke(); }
  const tg = c.createLinearGradient(0, 532, 0, 560);
  tg.addColorStop(0, '#a06a33'); tg.addColorStop(1, '#7a4f28');
  c.fillStyle = tg; rr(c, 184, 532, 744, 28, 8); c.fill();
  c.fillStyle = 'rgba(255,220,170,.25)'; c.fillRect(192, 535, 728, 4);
  drawBowl(c, 486, 528, 0.92, true, t);
  drawBowl(c, 840, 528, 0.92, true, t + 2);
  // chopstick jar
  c.fillStyle = '#274b7a'; rr(c, 668, 492, 46, 44, 6); c.fill();
  txt(c, '箸', 691, 516, 19, '#f3e5c3');
  if (!st.took.chopsticks) {
    c.strokeStyle = '#a06a33'; c.lineWidth = 4; c.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      c.beginPath(); c.moveTo(678 + i * 7, 494); c.lineTo(670 + i * 10, 452 - (i % 2) * 8); c.stroke();
    }
  }
  // soy bottle + chili jar
  c.fillStyle = '#3a2415'; rr(c, 880, 496, 20, 40, 5); c.fill();
  c.fillStyle = '#c93a22'; c.fillRect(886, 486, 8, 12);
  c.fillStyle = '#d94f30'; rr(c, 560, 502, 26, 34, 6); c.fill();
  c.fillStyle = '#7a2c14'; c.fillRect(560, 496, 26, 8);
  // stools
  for (const sx of [330, 520, 710, 860]) {
    c.fillStyle = '#8a3324'; c.beginPath(); c.ellipse(sx, 600, 40, 12, 0, 0, 7); c.fill();
    c.fillStyle = '#6d271b'; c.beginPath(); c.ellipse(sx, 606, 40, 11, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#333'; c.fillRect(sx - 4, 606, 8, 18);
  }
  if (hover === 'jar') { c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, 658, 444, 66, 96, 10); c.stroke(); }
}
function shutterDoor(c, st, t, hover) {
  const x = 968, y = 104, w = 256, h = 486;
  c.save();
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 14; c.shadowOffsetY = 6;
  c.fillStyle = '#2e3742'; rr(c, x - 12, y - 12, w + 24, h + 24, 12); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  // dawn street behind, revealed as the shutter rises
  const openH = h * st.shutter;
  const dg = c.createLinearGradient(0, y + h - openH, 0, y + h);
  dg.addColorStop(0, '#f7b267'); dg.addColorStop(0.6, '#f4845f'); dg.addColorStop(1, '#7a4a63');
  c.fillStyle = dg; c.fillRect(x, y + h - openH, w, openH);
  if (st.shutter > 0.25) {
    c.fillStyle = 'rgba(60,35,55,.85)';
    c.fillRect(x + 14, y + h - openH * 0.62, 52, openH * 0.62);
    c.fillRect(x + w - 70, y + h - openH * 0.74, 56, openH * 0.74);
    glow(c, x + w / 2, y + h - openH * 0.55, 90, 'rgba(255,225,160,.95)', 0.8);
    c.fillStyle = '#fff3c9'; c.beginPath(); c.arc(x + w / 2, y + h - openH * 0.55, 26, 0, 7); c.fill();
  }
  // slats
  const slatH = 27, shown = Math.ceil((h - openH) / slatH);
  for (let i = 0; i < shown; i++) {
    const sy = y + i * slatH;
    const sg = c.createLinearGradient(0, sy, 0, sy + slatH);
    sg.addColorStop(0, '#7d8b99'); sg.addColorStop(0.5, '#5b6a78'); sg.addColorStop(1, '#414e5c');
    c.fillStyle = sg; c.fillRect(x, sy, w, Math.min(slatH - 2, y + h - openH - sy));
    c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x, sy, w, 3);
  }
  // rain streaks on the shutter
  c.strokeStyle = 'rgba(190,220,240,.35)'; c.lineWidth = 1.6; c.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const rx = x + 14 + ((i * 53) % (w - 28));
    const ry = y + ((i * 97 + t * 130) % Math.max(40, h - openH - 30));
    c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 3, ry + 13); c.stroke();
  }
  txt(c, 'CLOSED', x + w / 2, y + 42, 25, 'rgba(255,240,210,.85)', 'center', '800', 'Verdana,sans-serif');
  txt(c, '閉店', x + w / 2, y + 72, 21, 'rgba(255,240,210,.6)');
  // chain + padlock
  if (!st.chainOff) {
    c.strokeStyle = '#39424d'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 8, y + 238); c.quadraticCurveTo(x + w / 2, y + 292, x + w - 8, y + 238); c.stroke();
    c.strokeStyle = '#79858f'; c.lineWidth = 3.4; c.setLineDash([7, 6]);
    c.beginPath(); c.moveTo(x + 8, y + 238); c.quadraticCurveTo(x + w / 2, y + 292, x + w - 8, y + 238); c.stroke();
    c.setLineDash([]);
    drawPadlock(c, x + w / 2, y + 292, 1.25, false);
  } else if (st.shutter < 0.05) {
    drawPadlock(c, x + w / 2 + 66, y + h - 26, 0.9, true);
  }
  // crank socket
  const kx = x + w - 40, ky = y + h - 66;
  c.fillStyle = '#20262e'; c.beginPath(); c.arc(kx, ky, 21, 0, 7); c.fill();
  c.strokeStyle = '#8fa3b3'; c.lineWidth = 3; c.beginPath(); c.arc(kx, ky, 21, 0, 7); c.stroke();
  c.fillStyle = '#0f141a'; c.fillRect(kx - 7, ky - 7, 14, 14);
  if (st.crankIn) drawItemIcon(c, 'crank', kx - 6, ky - 4, 1.05);
  else txt(c, 'crank?', kx, ky + 38, 12.5, 'rgba(230,240,248,.75)', 'center', '700', 'Verdana,sans-serif');
  if (hover === 'shutter' || hover === 'crankSocket') {
    c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, x - 12, y - 12, w + 24, h + 24, 12); c.stroke();
  }
  c.restore();
}
function wallDressing(c, st, t, hover) {
  // cat shelf
  c.fillStyle = '#4c2f16'; rr(c, 44, 158, 196, 13, 5); c.fill();
  drawCat(c, 128, 116, 0.92, t);
  c.fillStyle = '#274b7a'; rr(c, 196, 122, 30, 36, 4); c.fill();
  txt(c, '茶', 211, 141, 16, '#f3e5c3');
  if (hover === 'cat') { c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, 66, 52, 128, 112, 12); c.stroke(); }
  // clock, stuck at 11:58
  const cx = 902, cy = 128;
  c.fillStyle = '#f3e5c3'; c.beginPath(); c.arc(cx, cy, 37, 0, 7); c.fill();
  c.strokeStyle = '#4a2f1a'; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, 37, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    c.strokeStyle = '#4a3a26'; c.lineWidth = i % 3 === 0 ? 3.4 : 1.8;
    c.beginPath(); c.moveTo(cx + Math.cos(a) * 29, cy + Math.sin(a) * 29);
    c.lineTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); c.stroke();
  }
  c.strokeStyle = '#2a1a0e'; c.lineCap = 'round';
  c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - 4, cy - 20); c.stroke();
  c.lineWidth = 3.6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - 3, cy - 30); c.stroke();
  c.strokeStyle = '#c93a22'; c.lineWidth = 1.8;
  const sa = (t % 60) / 60 * Math.PI * 2 - Math.PI / 2;
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(sa) * 31, cy + Math.sin(sa) * 31); c.stroke();
  // apron with matchbox pocket
  const ax = 886, ay = 238;
  c.strokeStyle = '#2a1a0e'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(ax, ay - 34); c.lineTo(ax, ay - 16); c.stroke();
  const ag = c.createLinearGradient(0, ay, 0, ay + 150);
  ag.addColorStop(0, '#e8e0cc'); ag.addColorStop(1, '#cfc2a2');
  c.fillStyle = ag;
  c.beginPath(); c.moveTo(ax - 26, ay - 16); c.lineTo(ax + 26, ay - 16);
  c.lineTo(ax + 40, ay + 138); c.quadraticCurveTo(ax, ay + 150, ax - 40, ay + 138);
  c.closePath(); c.fill();
  c.strokeStyle = '#b3402e'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(ax - 30, ay + 60); c.lineTo(ax + 30, ay + 60); c.stroke();
  txt(c, '麺', ax, ay + 34, 26, '#b3402e');
  c.fillStyle = '#d8cbae'; rr(c, ax - 24, ay + 84, 48, 40, 5); c.fill();
  c.strokeStyle = 'rgba(122,84,40,.6)'; c.lineWidth = 2; rr(c, ax - 24, ay + 84, 48, 40, 5); c.stroke();
  if (!st.took.matches) drawItemIcon(c, 'matches', ax, ay + 88, 0.62);
  if (hover === 'apron') { c.strokeStyle = 'rgba(255,215,106,.95)'; c.lineWidth = 3; rr(c, ax - 48, ay - 24, 96, 182, 12); c.stroke(); }
  // poster
  c.save(); c.translate(300, 150); c.rotate(-0.03);
  c.fillStyle = '#f3e5c3'; c.fillRect(-52, -66, 104, 132);
  c.fillStyle = '#b3402e'; c.fillRect(-52, -66, 104, 30);
  txt(c, 'TONIGHT', 0, -51, 15, '#fff3c9', 'center', '800', 'Verdana,sans-serif');
  drawBowl(c, 0, 6, 0.78, false, t);
  txt(c, 'last bowl', 0, 44, 14, '#7a2c14');
  txt(c, 'before dawn', 0, 60, 12.5, '#7a2c14');
  c.restore();
  // shelf of jars over the safe
  c.fillStyle = '#4c2f16'; rr(c, 238, 330, 178, 11, 5); c.fill();
  ['#d94f30', '#e8a33d', '#5d8a4a', '#3f7d8a', '#b3402e'].forEach((col, i) => {
    c.fillStyle = col; rr(c, 250 + i * 34, 292, 26, 38, 5); c.fill();
    c.fillStyle = '#7a4a20'; c.fillRect(250 + i * 34, 286, 26, 8);
  });
  drawLantern(c, 398, 122, 0.92, t);
  drawLantern(c, 908, 392, 0.9, t + 1.4, '#ff7a4d');
  drawLantern(c, 238, 86, 0.68, t + 2.6, '#ffb03c');
}
export function drawRoom(c, st, t, hover) {
  wallAndFloor(c);
  wallDressing(c, st, t, hover);
  menuBoard(c, hover);
  noren(c, t);
  fridge(c, st, hover);
  safe(c, st, hover);
  brothPot(c, st, t, hover);
  counter(c, st, t, hover);
  shutterDoor(c, st, t, hover);
  // vignette
  const v = c.createRadialGradient(640, 360, 340, 640, 360, 820);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(4,8,16,.5)');
  c.fillStyle = v; c.fillRect(0, 56, 1280, 568);
}
