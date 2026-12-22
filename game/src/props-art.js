// Hand-drawn vector props: items, cat, bowls, lanterns, locks. No image assets.
export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function txt(c, s, x, y, size, color, align = 'center', weight = '700', font = 'Georgia,serif') {
  c.fillStyle = color; c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
export function glow(c, x, y, r, color, alpha) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore();
}
export function drawLantern(c, x, y, s, t, hue = '#ff5a3c') {
  const sway = Math.sin(t * 0.9 + x) * 3;
  c.strokeStyle = 'rgba(20,14,10,.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x, y - 46 * s); c.lineTo(x + sway, y - 18 * s); c.stroke();
  glow(c, x + sway, y, 74 * s, 'rgba(255,150,70,.85)', 0.5 + Math.sin(t * 3 + x) * 0.07);
  c.save(); c.translate(x + sway, y);
  const g = c.createLinearGradient(0, -20 * s, 0, 20 * s);
  g.addColorStop(0, '#ffb37a'); g.addColorStop(0.5, hue); g.addColorStop(1, '#c93a22');
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 21 * s, 19 * s, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(120,30,15,.55)'; c.lineWidth = 1.4;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath(); c.ellipse(0, 0, 21 * s * Math.cos(k * 1.2), 19 * s, 0, 0, 7); c.stroke();
  }
  c.fillStyle = '#3a2415';
  c.fillRect(-9 * s, -23 * s, 18 * s, 5 * s); c.fillRect(-9 * s, 18 * s, 18 * s, 5 * s);
  txt(c, '麺', 0, 1, 17 * s, 'rgba(255,240,210,.92)');
  c.restore();
}
export function drawBowl(c, x, y, s, steam, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#20344d'; c.beginPath(); c.ellipse(0, 16, 34, 7, 0, 0, 7); c.fill();
  c.fillStyle = '#efe3cc';
  c.beginPath(); c.moveTo(-42, -8); c.quadraticCurveTo(-38, 16, -14, 18);
  c.lineTo(14, 18); c.quadraticCurveTo(38, 16, 42, -8); c.closePath(); c.fill();
  c.strokeStyle = '#b3402e'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-40, 2); c.quadraticCurveTo(0, 10, 40, 2); c.stroke();
  c.fillStyle = '#e8a33d'; c.beginPath(); c.ellipse(0, -8, 42, 9, 0, 0, 7); c.fill();
  c.strokeStyle = '#f7d774'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(-30 + i * 13, -10);
    c.quadraticCurveTo(-24 + i * 13, -16 - (i % 2) * 3, -16 + i * 13, -9);
    c.stroke();
  }
  c.fillStyle = '#fff6e0'; c.beginPath(); c.ellipse(-16, -11, 9, 5.5, -0.3, 0, 7); c.fill();
  c.fillStyle = '#f39c2c'; c.beginPath(); c.arc(-16, -11, 3.4, 0, 7); c.fill();
  c.fillStyle = '#3f7d3a';
  for (const [gx, gy] of [[8, -12], [18, -9], [2, -8], [26, -12]]) { c.beginPath(); c.arc(gx, gy, 2.6, 0, 7); c.fill(); }
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(10, -14); c.lineTo(44, -34); c.moveTo(16, -11); c.lineTo(50, -28); c.stroke();
  if (steam) drawSteam(c, 0, -18, t, 0.8);
  c.restore();
}
export function drawSteam(c, x, y, t, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3.4; c.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    const ph = t * 1.6 + i * 1.7;
    c.beginPath();
    c.moveTo(i * 13, 0);
    c.bezierCurveTo(i * 13 + Math.sin(ph) * 7, -14, i * 13 - Math.sin(ph + 1) * 7, -28, i * 13 + Math.sin(ph + 2) * 5, -42);
    c.stroke();
  }
  c.restore();
}
export function drawCat(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const blink = (t % 4.2) > 4.05;
  const tail = Math.sin(t * 1.8) * 0.35;
  c.strokeStyle = '#2c2c34'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(26, 22); c.quadraticCurveTo(52, 18, 48 + Math.sin(tail) * 10, -12 - Math.cos(tail) * 6); c.stroke();
  c.fillStyle = '#35353f';
  c.beginPath(); c.ellipse(0, 12, 30, 24, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(-4, -20, 21, 0, 7); c.fill();
  for (const e of [-1, 1]) {
    c.beginPath(); c.moveTo(-4 + e * 16, -32); c.lineTo(-4 + e * 21, -52); c.lineTo(-4 + e * 4, -40); c.closePath(); c.fill();
    c.fillStyle = '#e88ca0';
    c.beginPath(); c.moveTo(-4 + e * 14, -35); c.lineTo(-4 + e * 17, -46); c.lineTo(-4 + e * 7, -39); c.closePath(); c.fill();
    c.fillStyle = '#35353f';
  }
  c.fillStyle = '#f2ede2'; c.beginPath(); c.ellipse(-4, -12, 11, 8, 0, 0, 7); c.fill();
  if (blink) {
    c.strokeStyle = '#ffd76a'; c.lineWidth = 2.4;
    for (const e of [-1, 1]) { c.beginPath(); c.moveTo(-4 + e * 12 - 5, -24); c.lineTo(-4 + e * 12 + 5, -24); c.stroke(); }
  } else {
    for (const e of [-1, 1]) {
      c.fillStyle = '#ffd76a'; c.beginPath(); c.ellipse(-4 + e * 11, -24, 4.6, 5.6, 0, 0, 7); c.fill();
      c.fillStyle = '#191920'; c.beginPath(); c.ellipse(-4 + e * 11, -24, 1.7, 4.6, 0, 0, 7); c.fill();
    }
  }
  c.fillStyle = '#e88ca0'; c.beginPath(); c.moveTo(-7, -15); c.lineTo(-1, -15); c.lineTo(-4, -11); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(240,240,240,.75)'; c.lineWidth = 1.3;
  for (const e of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(-4 + e * 12, -13 + i * 3); c.lineTo(-4 + e * 30, -16 + i * 4); c.stroke();
  }
  c.fillStyle = '#c93a22'; c.fillRect(-18, -4, 28, 6);
  c.fillStyle = '#ffd76a'; c.beginPath(); c.arc(-4, 5, 4.6, 0, 7); c.fill();
  c.fillStyle = '#35353f';
  c.beginPath(); c.ellipse(-16, 34, 12, 6, 0, 0, 7); c.ellipse(14, 34, 12, 6, 0, 0, 7); c.fill();
  c.restore();
}
export function drawPadlock(c, x, y, s, open) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#c8ccd4'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath();
  if (open) { c.arc(6, -16, 17, Math.PI * 0.95, Math.PI * 2.15); }
  else { c.arc(0, -14, 17, Math.PI, 0); }
  c.stroke();
  const g = c.createLinearGradient(0, -16, 0, 30);
  g.addColorStop(0, '#f2c14e'); g.addColorStop(1, '#b97e1e');
  c.fillStyle = g; rr(c, -24, -14, 48, 44, 8); c.fill();
  c.strokeStyle = 'rgba(90,55,5,.6)'; c.lineWidth = 2; rr(c, -24, -14, 48, 44, 8); c.stroke();
  c.fillStyle = '#4a3208'; c.beginPath(); c.arc(0, 4, 6.5, 0, 7); c.fill();
  c.fillRect(-2.6, 4, 5.2, 13);
  c.restore();
}
export function drawKeyIcon(c, x, y, s, color = '#f2c14e') {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.5);
  c.strokeStyle = color; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.arc(-16, 0, 11, 0, 7); c.stroke();
  c.beginPath(); c.moveTo(-5, 0); c.lineTo(28, 0); c.stroke();
  c.beginPath(); c.moveTo(18, 0); c.lineTo(18, 11); c.moveTo(27, 0); c.lineTo(27, 14); c.stroke();
  c.restore();
}
export function drawItemIcon(c, id, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (id === 'chopsticks') {
    c.strokeStyle = '#a06a33'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-20, 22); c.lineTo(16, -24); c.moveTo(-8, 24); c.lineTo(26, -18); c.stroke();
    c.fillStyle = '#c93a22'; c.fillRect(8, -26, 14, 8);
  } else if (id === 'matches') {
    c.fillStyle = '#e8dcc0'; rr(c, -24, -14, 48, 30, 4); c.fill();
    c.fillStyle = '#c93a22'; rr(c, -24, -14, 48, 13, 4); c.fill();
    txt(c, '火', 0, 8, 15, '#7a2c14');
    c.strokeStyle = '#d9b36c'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(14, -12); c.lineTo(26, -30); c.stroke();
    c.fillStyle = '#ff8a3c'; c.beginPath(); c.ellipse(27, -34, 5, 8, 0.3, 0, 7); c.fill();
    c.fillStyle = '#ffd76a'; c.beginPath(); c.ellipse(27, -32, 2.4, 4.4, 0.3, 0, 7); c.fill();
  } else if (id === 'ice') {
    const g = c.createLinearGradient(-20, -22, 20, 24);
    g.addColorStop(0, 'rgba(210,240,255,.95)'); g.addColorStop(1, 'rgba(120,190,235,.9)');
    c.fillStyle = g; rr(c, -21, -23, 42, 46, 9); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; rr(c, -21, -23, 42, 46, 9); c.stroke();
    drawKeyIcon(c, 0, 2, 0.72, '#8a6420');
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-14, -16); c.lineTo(-4, -4); c.lineTo(-12, 6); c.stroke();
  } else if (id === 'key') {
    drawKeyIcon(c, 0, 0, 1.15);
  } else if (id === 'crank') {
    c.strokeStyle = '#9aa3ae'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-24, 18); c.lineTo(2, 18); c.lineTo(2, -8); c.lineTo(22, -8); c.stroke();
    c.fillStyle = '#8a5a2b'; rr(c, 16, -15, 15, 15, 5); c.fill();
    c.fillStyle = '#5b6672'; c.beginPath(); c.arc(-24, 18, 8, 0, 7); c.fill();
    c.fillStyle = '#2e3742'; c.fillRect(-27, 15, 6, 6);
  }
  c.restore();
}
export const ITEM_NAMES = {
  chopsticks: 'Chopsticks', matches: 'Matchbox', ice: 'Ice block (key inside!)',
  key: 'Brass key', crank: 'Shutter crank',
};
