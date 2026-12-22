// HUD, inventory bar, and the zoom panels: menu clue, safe keypad,
// broth dial, title and dawn ending. Panels sit over the room so every
// screenshot still shows the room, its locks and what you carry.
import { rr, txt, glow, drawBowl, drawCat, drawItemIcon, drawPadlock, ITEM_NAMES } from './props-art.js';
import { MENU, BROTH_TEMP } from './room-art.js';

export function drawHud(c, st, t) {
  c.fillStyle = 'rgba(10,16,26,.94)'; c.fillRect(0, 0, 1280, 56);
  c.fillStyle = 'rgba(255,190,110,.35)'; c.fillRect(0, 55, 1280, 1.6);
  txt(c, '🍜 LAST BOWL AT MIDNIGHT', 22, 29, 21, '#ffd76a', 'left', '800', 'Verdana,sans-serif');
  const locks = [
    ['SAFE', st.safeOpen], ['BROTH 98°', st.melted], ['SHUTTER', st.chainOff],
  ];
  locks.forEach(([label, open], i) => {
    const x = 520 + i * 168;
    c.fillStyle = open ? 'rgba(70,140,80,.4)' : 'rgba(255,255,255,.07)';
    rr(c, x, 10, 156, 36, 18); c.fill();
    c.strokeStyle = open ? '#7fd48f' : 'rgba(255,215,106,.5)'; c.lineWidth = 1.8;
    rr(c, x, 10, 156, 36, 18); c.stroke();
    drawPadlock(c, x + 26, 29, 0.42, open);
    txt(c, label + (open ? ' ✓' : ''), x + 92, 29, 15.5, open ? '#b8f0c2' : '#f3e5c3', 'center', '800', 'Verdana,sans-serif');
  });
  const mm = String(Math.floor(st.elapsed / 60)).padStart(2, '0');
  const ss = String(Math.floor(st.elapsed % 60)).padStart(2, '0');
  txt(c, '⏱ ' + mm + ':' + ss, 1064, 29, 17, '#cfe3f2', 'center', '700', 'Verdana,sans-serif');
  c.fillStyle = 'rgba(255,215,106,.16)'; rr(c, 1140, 10, 118, 36, 18); c.fill();
  c.strokeStyle = 'rgba(255,215,106,.7)'; c.lineWidth = 1.8; rr(c, 1140, 10, 118, 36, 18); c.stroke();
  txt(c, '💡 HINT', 1199, 29, 16, '#ffd76a', 'center', '800', 'Verdana,sans-serif');
}
export function drawInventory(c, st, hoverItem) {
  c.fillStyle = 'rgba(10,16,26,.95)'; c.fillRect(0, 624, 1280, 96);
  c.fillStyle = 'rgba(255,190,110,.35)'; c.fillRect(0, 624, 1280, 1.6);
  txt(c, 'POCKETS', 26, 648, 14, '#8fa3b3', 'left', '800', 'Verdana,sans-serif');
  const ids = Object.keys(ITEM_NAMES);
  ids.forEach((id, i) => {
    const x = 150 + i * 158, y = 636, w = 142, h = 72;
    const held = st.items.includes(id);
    const used = st.used.includes(id);
    c.fillStyle = held ? 'rgba(255,190,110,.14)' : 'rgba(255,255,255,.04)';
    rr(c, x, y, w, h, 12); c.fill();
    c.strokeStyle = st.selected === id ? '#ffd76a' : held ? 'rgba(255,190,110,.55)' : 'rgba(255,255,255,.12)';
    c.lineWidth = st.selected === id ? 3 : 1.6; rr(c, x, y, w, h, 12); c.stroke();
    if (held || used) {
      c.save(); if (used) c.globalAlpha = 0.35;
      drawItemIcon(c, id, x + 36, y + 36, 0.82);
      c.restore();
      txt(c, used ? 'used ✓' : ITEM_NAMES[id].split(' (')[0], x + 92, y + 36, 14.5,
        used ? '#7fd48f' : '#f3e5c3', 'center', '700', 'Verdana,sans-serif');
    } else {
      txt(c, '· · ·', x + w / 2, y + 36, 18, 'rgba(255,255,255,.22)');
    }
  });
  txt(c, st.objective, 1270, 648, 14.5, '#ffd76a', 'right', 'italic 700');
}
export function drawToast(c, st, t) {
  if (!st.toast || t > st.toastUntil) return;
  const fade = Math.min(1, (st.toastUntil - t) / 0.5);
  c.save(); c.globalAlpha = fade;
  c.font = '700 19px Verdana,sans-serif';
  const w = Math.min(1080, c.measureText(st.toast).width + 56);
  c.fillStyle = 'rgba(12,18,28,.92)'; rr(c, 640 - w / 2, 574, w, 42, 21); c.fill();
  c.strokeStyle = 'rgba(255,215,106,.75)'; c.lineWidth = 2; rr(c, 640 - w / 2, 574, w, 42, 21); c.stroke();
  txt(c, st.toast, 640, 596, 19, '#fff3c9', 'center', '700', 'Verdana,sans-serif');
  c.restore();
}
function panelShell(c, x, y, w, h, title) {
  c.fillStyle = 'rgba(6,10,18,.62)'; c.fillRect(0, 56, 1280, 568);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 34; c.shadowOffsetY = 12;
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#f7ecd2'); g.addColorStop(1, '#ecd9ae');
  c.fillStyle = g; rr(c, x, y, w, h, 18); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 4; rr(c, x, y, w, h, 18); c.stroke();
  txt(c, title, x + w / 2, y + 36, 25, '#7a2c14', 'center', '800');
  c.fillStyle = '#b3402e'; c.beginPath(); c.arc(x + w - 30, y + 32, 17, 0, 7); c.fill();
  txt(c, '✕', x + w - 30, y + 33, 17, '#fff3c9', 'center', '800', 'Verdana,sans-serif');
  c.restore();
}
export function drawMenuPanel(c) {
  panelShell(c, 330, 96, 620, 468, '— TONIGHT’S MENU —');
  MENU.forEach((d, i) => {
    const y = 168 + i * 52;
    if (d.star) { c.fillStyle = 'rgba(255,180,80,.35)'; rr(c, 372, y - 23, 536, 46, 10); c.fill(); }
    txt(c, (d.star ? '★ ' : '   ') + d.name, 396, y, 27, d.star ? '#a33c14' : '#4a3a26', 'left', '800', 'Verdana,sans-serif');
    c.strokeStyle = 'rgba(122,84,40,.45)'; c.setLineDash([2, 6]); c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(660, y + 8); c.lineTo(780, y + 8); c.stroke(); c.setLineDash([]);
    txt(c, '¥' + d.price, 884, y, 27, d.star ? '#a33c14' : '#4a3a26', 'right', '800', 'Verdana,sans-serif');
  });
  txt(c, '★ chef’s stars, in menu order —', 640, 452, 20, '#7a2c14', 'center', 'italic 700');
  txt(c, 'the middle of the price is the middle of everything.', 640, 482, 20, '#7a2c14', 'center', 'italic 700');
  txt(c, 'And remember: the broth sings at 98°.', 640, 524, 20, '#3f7d8a', 'center', 'italic 800');
}
export function drawKeypadPanel(c, st, shake) {
  panelShell(c, 430, 104, 420, 452, 'THE SAFE');
  txt(c, 'Three digits. The menu knows.', 640, 163, 17, '#7a5a34', 'center', 'italic 700');
  const dx = shake ? Math.sin(performance.now() / 28) * 7 : 0;
  c.fillStyle = '#16202b'; rr(c, 500 + dx, 176, 280, 66, 12); c.fill();
  c.fillStyle = '#9fe8b0'; rr(c, 512 + dx, 186, 256, 46, 8); c.fill();
  const shown = (st.code + '___').slice(0, 3).split('').join(' ');
  txt(c, shown, 640 + dx, 210, 36, '#12351c', 'center', '800', 'Verdana,sans-serif');
  for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
    const n = r * 3 + col + 1, x = 512 + col * 92, y = 262 + r * 72;
    c.fillStyle = '#3d4a57'; rr(c, x, y, 76, 58, 12); c.fill();
    c.fillStyle = 'rgba(255,255,255,.14)'; rr(c, x, y, 76, 20, 12); c.fill();
    txt(c, String(n), x + 38, y + 31, 27, '#f3e5c3', 'center', '800', 'Verdana,sans-serif');
  }
  c.fillStyle = '#8a5a2b'; rr(c, 512, 478, 120, 54, 12); c.fill();
  txt(c, 'CLEAR', 572, 506, 17, '#fff3c9', 'center', '800', 'Verdana,sans-serif');
  c.fillStyle = '#3d4a57'; rr(c, 648, 478, 60, 54, 12); c.fill();
  txt(c, '0', 678, 506, 25, '#f3e5c3', 'center', '800', 'Verdana,sans-serif');
  c.fillStyle = '#3f7d4a'; rr(c, 724, 478, 64, 54, 12); c.fill();
  txt(c, 'OPEN', 756, 506, 16, '#eaffea', 'center', '800', 'Verdana,sans-serif');
}
export function drawDialPanel(c, st, t) {
  panelShell(c, 400, 104, 480, 452, 'BROTH BURNER');
  txt(c, st.burnerLit ? 'The flame is lit. Set the broth’s song.' : 'Cold burner. It wants a match first.',
    640, 152, 17.5, '#7a5a34', 'center', 'italic 700');
  const cx = 640, cy = 322;
  c.fillStyle = '#20262e'; c.beginPath(); c.arc(cx, cy, 118, 0, 7); c.fill();
  c.fillStyle = '#f7ecd2'; c.beginPath(); c.arc(cx, cy, 104, 0, 7); c.fill();
  for (let v = 0; v <= 120; v += 10) {
    const a = Math.PI * 0.75 + (v / 120) * Math.PI * 1.5;
    const big = v % 20 === 0;
    c.strokeStyle = v === 100 ? '#b3402e' : '#4a3a26'; c.lineWidth = big ? 3.4 : 1.8;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * (big ? 82 : 88), cy + Math.sin(a) * (big ? 82 : 88));
    c.lineTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96); c.stroke();
    if (big) txt(c, String(v), cx + Math.cos(a) * 66, cy + Math.sin(a) * 66, 17,
      v === 100 ? '#b3402e' : '#4a3a26', 'center', '800', 'Verdana,sans-serif');
  }
  const na = Math.PI * 0.75 + (st.dial / 120) * Math.PI * 1.5;
  c.strokeStyle = '#b3402e'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(na) * 84, cy + Math.sin(na) * 84); c.stroke();
  c.fillStyle = '#20262e'; c.beginPath(); c.arc(cx, cy, 11, 0, 7); c.fill();
  txt(c, st.dial + '°C', cx, cy + 52, 26, st.dial === BROTH_TEMP ? '#2e7d3a' : '#7a2c14', 'center', '800', 'Verdana,sans-serif');
  if (st.burnerLit) {
    for (let i = -2; i <= 2; i++) {
      const fx = cx + i * 30, fh = 16 + Math.sin(t * 12 + i * 2) * 5;
      c.fillStyle = 'rgba(80,160,255,.9)';
      c.beginPath(); c.moveTo(fx - 9, cy + 122); c.quadraticCurveTo(fx, cy + 122 - fh - 10, fx + 9, cy + 122); c.closePath(); c.fill();
    }
  }
  for (const [x, label] of [[452, '− 5°'], [748, '+ 5°']]) {
    c.fillStyle = '#3d4a57'; rr(c, x, 462, 80, 58, 14); c.fill();
    txt(c, label, x + 40, 492, 21, '#f3e5c3', 'center', '800', 'Verdana,sans-serif');
  }
  for (const [x, label] of [[544, '− 1°'], [656, '+ 1°']]) {
    c.fillStyle = '#8a5a2b'; rr(c, x, 462, 80, 58, 14); c.fill();
    txt(c, label, x + 40, 492, 21, '#fff3c9', 'center', '800', 'Verdana,sans-serif');
  }
}
export function drawTitle(c, t) {
  c.fillStyle = 'rgba(6,10,18,.55)'; c.fillRect(0, 56, 1280, 568);
  glow(c, 640, 300, 460, 'rgba(255,170,90,.75)', 0.5);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  const g = c.createLinearGradient(0, 150, 0, 520);
  g.addColorStop(0, '#2b1c10'); g.addColorStop(1, '#1a110a');
  c.fillStyle = g; rr(c, 300, 138, 680, 392, 22); c.fill();
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.strokeStyle = '#c98a3d'; c.lineWidth = 4; rr(c, 300, 138, 680, 392, 22); c.stroke();
  c.strokeStyle = 'rgba(255,190,110,.4)'; c.lineWidth = 1.6; rr(c, 316, 154, 648, 360, 16); c.stroke();
  drawBowl(c, 640, 232, 1.25, true, t);
  txt(c, 'LAST BOWL', 640, 312, 62, '#ffd76a', 'center', '900', 'Georgia,serif');
  txt(c, 'AT MIDNIGHT', 640, 368, 62, '#fff3c9', 'center', '900', 'Georgia,serif');
  txt(c, 'The chef locked the shutter and left you the washing-up.', 640, 420, 19, '#e8dcc0', 'center', 'italic 600');
  txt(c, 'Three locks. One room. Dawn is coming — get out.', 640, 448, 19, '#e8dcc0', 'center', 'italic 600');
  const pulse = 1 + Math.sin(t * 3.2) * 0.03;
  c.save(); c.translate(640, 492); c.scale(pulse, pulse);
  c.fillStyle = '#b3402e'; rr(c, -128, -26, 256, 52, 26); c.fill();
  c.strokeStyle = '#ffd76a'; c.lineWidth = 2.4; rr(c, -128, -26, 256, 52, 26); c.stroke();
  txt(c, '▶  START ESCAPING', 0, 1, 20, '#fff3c9', 'center', '800', 'Verdana,sans-serif');
  c.restore();
  c.restore();
}
export function drawEnding(c, st, t) {
  const g = c.createLinearGradient(0, 56, 0, 624);
  g.addColorStop(0, '#f7c873'); g.addColorStop(0.55, '#f4845f'); g.addColorStop(1, '#8a4a63');
  c.fillStyle = g; c.fillRect(0, 56, 1280, 568);
  glow(c, 640, 330, 340, 'rgba(255,240,190,.95)', 0.9);
  c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(640, 330, 74, 0, 7); c.fill();
  c.fillStyle = 'rgba(70,40,60,.9)';
  c.fillRect(0, 300, 210, 324); c.fillRect(1070, 270, 210, 354);
  c.fillRect(210, 380, 120, 244); c.fillRect(950, 400, 120, 224);
  c.fillStyle = 'rgba(255,220,150,.9)';
  for (let i = 0; i < 14; i++) c.fillRect(24 + (i % 3) * 56, 340 + Math.floor(i / 3) * 58, 26, 34);
  for (let i = 0; i < 12; i++) c.fillRect(1096 + (i % 3) * 56, 316 + Math.floor(i / 3) * 62, 26, 34);
  // street + puddle reflections
  c.fillStyle = '#4a3049'; c.fillRect(0, 540, 1280, 84);
  c.fillStyle = 'rgba(255,200,130,.35)';
  for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(180 + i * 118, 578 + (i % 3) * 14, 44, 6, 0, 0, 7); c.fill(); }
  drawCat(c, 912, 526, 1.05, t);
  txt(c, '🌅 YOU ESCAPED!', 640, 168, 64, '#fff8ea', 'center', '900');
  c.save(); c.shadowColor = 'rgba(90,30,40,.65)'; c.shadowBlur = 8;
  txt(c, 'The shutter rattles up. Dawn, rain-washed street,', 640, 228, 23, '#fff3c9', 'center', 'italic 700');
  txt(c, 'and Miso the cat follows you out for breakfast.', 640, 260, 23, '#fff3c9', 'center', 'italic 700');
  c.restore();
  const mm = Math.floor(st.elapsed / 60), ss = Math.floor(st.elapsed % 60);
  c.fillStyle = 'rgba(30,16,26,.78)'; rr(c, 440, 440, 400, 64, 32); c.fill();
  c.strokeStyle = 'rgba(255,215,106,.8)'; c.lineWidth = 2; rr(c, 440, 440, 400, 64, 32); c.stroke();
  txt(c, `⏱ ${mm}m ${String(ss).padStart(2, '0')}s   ·   💡 ${st.hints} hints   ·   🔓 3/3 locks`,
    640, 473, 20, '#ffd76a', 'center', '800', 'Verdana,sans-serif');
  txt(c, 'Click to play again', 640, 596, 17, 'rgba(255,243,201,.9)', 'center', 'italic 700');
}
