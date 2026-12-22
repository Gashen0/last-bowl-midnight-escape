// Last Bowl at Midnight — a one-room escape game.
// Chain: chopsticks + matches + ice block → broth dial at 98° melts the
// brass key out → menu-star code opens the safe for the shutter crank →
// key drops the chain, crank raises the shutter, dawn does the rest.
import { drawRoom, SAFE_CODE, BROTH_TEMP } from './room-art.js';
import { drawHud, drawInventory, drawToast, drawMenuPanel, drawKeypadPanel, drawDialPanel, drawTitle, drawEnding } from './panels.js';
import { ITEM_NAMES } from './props-art.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const W = 1280, H = 720;

function freshState() {
  return {
    started: false, panel: 'title', elapsed: 0, hints: 0, hintStep: 0,
    items: [], used: [], selected: null, took: {},
    fridgeOpen: false, safeOpen: false, burnerLit: false, dial: 24,
    iceInPot: false, melted: false, chainOff: false, crankIn: false,
    shutter: 0, shutterAnim: 0, code: '', codeShakeUntil: 0,
    toast: '', toastUntil: 0, objective: 'Find a way out before dawn',
    sparkles: [], lastAction: 0,
  };
}
let st = freshState();
let hover = null, mouse = { x: 0, y: 0 };
const now = () => performance.now() / 1000;

const HOTSPOTS = [
  ['crankSocket', 1140, 476, 96, 110],
  ['dial', 726, 462, 92, 104],
  ['jar', 654, 440, 74, 100],
  ['menu', 428, 78, 424, 178],
  ['cat', 62, 56, 136, 112],
  ['fridge', 56, 168, 158, 372],
  ['apron', 836, 210, 100, 190],
  ['safe', 238, 428, 178, 158],
  ['pot', 508, 344, 264, 168],
  ['shutter', 956, 92, 280, 510],
];
function hotspotAt(x, y) {
  for (const [id, hx, hy, hw, hh] of HOTSPOTS) {
    if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return id;
  }
  return null;
}
function toast(msg, secs = 3.4) { st.toast = msg; st.toastUntil = now() + secs; }
function sparkle(x, y, n = 22) {
  for (let i = 0; i < n; i++) {
    st.sparkles.push({
      x, y, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 220 - 40,
      life: 0.9 + Math.random() * 0.5, born: now(),
      col: ['#ffd76a', '#fff3c9', '#ffb37a', '#9fe8b0'][i % 4],
    });
  }
}
function give(id, x, y) {
  st.items.push(id); st.took[id] = true; sfx.pickup(); sparkle(x, y);
  toast(`Picked up: ${ITEM_NAMES[id]}`, 2.6); updateObjective();
}
function consume(id) {
  st.items = st.items.filter(i => i !== id);
  if (!st.used.includes(id)) st.used.push(id);
  if (st.selected === id) st.selected = null;
}
function has(id) { return st.items.includes(id); }
function updateObjective() {
  st.objective =
    st.shutter >= 1 ? 'Out into the dawn!' :
    st.crankIn ? 'Turn the crank!' :
    st.chainOff ? 'The crank raises the shutter' :
    has('key') ? 'Unlock the shutter chain' :
    st.melted ? 'Take the brass key' :
    st.iceInPot ? 'Flame + 98° + stir' :
    has('ice') ? 'Melt the ice…' :
    st.safeOpen && !st.took.crank ? 'Take the crank from the safe' :
    !st.safeOpen ? 'Three locks to open' :
    'Find a way out before dawn';
}
const HINTS = [
  'The menu board is more than prices — read the stars. ★',
  'Safe code: the middle digits of the three starred prices, in order.',
  'Something in the fridge has a key frozen inside it. 🧊',
  'Matches hide in the apron pocket; the broth sings at 98°.',
  'Ice in the pot, flame lit, dial at 98° — then stir with chopsticks.',
  'Brass key → shutter chain. Crank from the safe → crank socket.',
];
function giveHint() {
  const i = Math.min(st.hintStep, HINTS.length - 1);
  st.hintStep++; st.hints++; sfx.click();
  toast('💡 ' + HINTS[i], 5);
}
function tryMelt() {
  if (!st.iceInPot || st.melted) return;
  if (st.burnerLit && st.dial === BROTH_TEMP) {
    if (has('chopsticks')) {
      st.melted = true; consume('ice'); consume('chopsticks');
      sfx.splash(); setTimeout(() => sfx.unlock(), 350);
      sparkle(674, 372, 30);
      toast('The ice sighs apart — a brass key bobs in the broth! 🔑', 4);
    } else {
      toast('It is melting… a stir would finish it. Chopsticks?', 3.6);
    }
  }
  updateObjective();
}
function clickRoom(id, x, y) {
  st.lastAction = now();
  if (id === 'menu') { st.panel = 'menu'; sfx.click(); return; }
  if (id === 'cat') {
    sfx.meow();
    toast(has('chopsticks') || st.took.chopsticks
      ? 'Miso blinks slowly. “The menu,” she seems to say. “Read the stars.”'
      : 'Miso the cat guards the shelf. She is not the lock. Probably.', 3.8);
    return;
  }
  if (id === 'jar') {
    if (!st.took.chopsticks) give('chopsticks', 691, 470);
    else toast('Empty jar. The chopsticks are already yours.', 2.4);
    return;
  }
  if (id === 'apron') {
    if (!st.took.matches) give('matches', 886, 326);
    else toast('Apron pocket: lint, a receipt, no more matches.', 2.6);
    return;
  }
  if (id === 'fridge') {
    if (!st.fridgeOpen) { st.fridgeOpen = true; sfx.clunk(); toast('Cold air, eggs, greens… and something glinting in ice. 🧊', 3.6); }
    else if (!st.took.ice) give('ice', 164, 420);
    else { st.fridgeOpen = false; sfx.click(); }
    return;
  }
  if (id === 'safe') {
    if (st.safeOpen && !st.took.crank) give('crank', 327, 508);
    else if (st.safeOpen) toast('The safe is empty but for dust and glory.', 2.4);
    else { st.panel = 'keypad'; sfx.click(); }
    return;
  }
  if (id === 'dial') { st.panel = 'dial'; sfx.click(); return; }
  if (id === 'pot') {
    if (st.melted && !st.took.key) { give('key', 670, 372); return; }
    if (has('ice') && !st.iceInPot) {
      st.iceInPot = true; sfx.splash(); sparkle(674, 372, 14);
      toast('Plop. The ice block rides the broth like a tiny iceberg.', 3.4);
      tryMelt(); return;
    }
    if (!st.burnerLit && has('matches')) {
      st.burnerLit = true; consume('matches'); sfx.flame(); sparkle(640, 496, 16);
      toast('Fwoom. Blue flames lick the pot. Now the dial…', 3.4);
      tryMelt(); return;
    }
    if (!st.burnerLit) { toast('A great broth pot, stone cold. It wants a flame. 🔥', 3.2); sfx.deny(); return; }
    if (st.iceInPot && !st.melted) {
      if (st.dial !== BROTH_TEMP) toast(`Broth at ${st.dial}°. The menu said it sings at ${BROTH_TEMP}°.`, 3.4);
      else tryMelt();
      return;
    }
    toast('The broth murmurs. Somewhere in it, dawn is seasoning.', 3);
    return;
  }
  if (id === 'shutter') {
    if (st.shutter >= 1) return;
    if (!st.chainOff) {
      if (has('key')) {
        st.chainOff = true; consume('key'); sfx.unlock(); sparkle(1096, 396, 34);
        toast('Click! The chain slithers to the floor. 🔓', 3.6); updateObjective();
      } else { toast('Chained shut. The padlock wants a brass key. 🔒', 3.2); sfx.deny(); }
    } else if (!st.crankIn) {
      toast(has('crank') ? 'Chain’s off. The crank socket is waiting (bottom right).'
        : 'Chain’s off, but the shutter needs its crank to rise.', 3.4);
    }
    return;
  }
  if (id === 'crankSocket') {
    if (st.crankIn) { toast('The crank is in. Give it a turn — click again!', 2.8); turnCrank(); return; }
    if (has('crank')) {
      st.crankIn = true; consume('crank'); sfx.clunk(); sparkle(1184, 524, 18);
      toast('Crank seated with a satisfying clunk. Turn it!', 3.2); updateObjective();
    } else toast('An empty square socket. Something crank-shaped fits here.', 3.2);
    return;
  }
  sfx.click();
}
function turnCrank() {
  if (!st.chainOff) { toast('The chain still holds the shutter. Key first!', 3); sfx.deny(); return; }
  if (st.shutterAnim > 0 || st.shutter >= 1) return;
  st.shutterAnim = 1; sfx.shutter();
  toast('Rattle-rattle-rattle… dawn pours in! 🌅', 4);
}
function clickPanel(x, y) {
  // close button on every panel
  const shells = { menu: [330, 96, 620, 468], keypad: [430, 104, 420, 452], dial: [400, 104, 480, 452] };
  const s = shells[st.panel];
  if (s && Math.hypot(x - (s[0] + s[2] - 30), y - (s[1] + 32)) < 26) { st.panel = 'room'; sfx.click(); return; }
  if (st.panel === 'keypad') {
    for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
      const bx = 512 + col * 92, by = 262 + r * 72;
      if (x >= bx && x <= bx + 76 && y >= by && y <= by + 58) return pressDigit(String(r * 3 + col + 1));
    }
    if (x >= 512 && x <= 632 && y >= 478 && y <= 532) { st.code = ''; sfx.click(); return; }
    if (x >= 648 && x <= 708 && y >= 478 && y <= 532) return pressDigit('0');
    if (x >= 724 && x <= 788 && y >= 478 && y <= 532) return tryOpenSafe();
    return;
  }
  if (st.panel === 'dial') {
    const btns = [[452, -5], [544, -1], [656, 1], [748, 5]];
    for (const [bx, d] of btns) {
      if (x >= bx && x <= bx + 80 && y >= 462 && y <= 520) {
        if (!st.burnerLit && has('matches')) {
          st.burnerLit = true; consume('matches'); sfx.flame();
          toast('You strike a match first — flame lit! 🔥', 3);
        }
        st.dial = Math.max(0, Math.min(120, st.dial + d));
        sfx.dialTick();
        if (st.dial === BROTH_TEMP) { sfx.unlock(); toast('98°. The broth begins to sing. 🎵', 3.2); }
        tryMelt();
        return;
      }
    }
    return;
  }
  if (st.panel === 'menu') { /* reading */ }
}
function pressDigit(d) {
  if (st.code.length >= 3) st.code = '';
  st.code += d; sfx.beep(Number(d));
  if (st.code.length === 3) setTimeout(tryOpenSafe, 260);
}
function tryOpenSafe() {
  if (st.code === SAFE_CODE) {
    st.safeOpen = true; st.panel = 'room'; st.code = '';
    sfx.unlock(); sparkle(327, 500, 34);
    toast('The safe sighs open — a shutter crank inside! 🔓', 4);
    updateObjective();
  } else if (st.code.length === 3) {
    st.codeShakeUntil = now() + 0.45; st.code = ''; sfx.deny();
    toast('Bzzzt. Wrong code. The starred prices know…', 3.2);
  }
}
function handleClick(x, y) {
  if (st.panel === 'title') {
    if (x >= 512 && x <= 768 && y >= 466 && y <= 518) {
      st.started = true; st.panel = 'room'; st.lastAction = now(); sfx.pickup();
      toast('Locked in with the broth. Click things — start anywhere.', 4);
    }
    return;
  }
  if (st.panel === 'ending') { st = freshState(); return; }
  if (x >= 1140 && x <= 1258 && y >= 10 && y <= 46) { giveHint(); return; }
  if (st.panel !== 'room') { clickPanel(x, y); return; }
  // inventory select
  const ids = Object.keys(ITEM_NAMES);
  for (let i = 0; i < ids.length; i++) {
    const bx = 150 + i * 158;
    if (x >= bx && x <= bx + 142 && y >= 636 && y <= 708 && has(ids[i])) {
      st.selected = st.selected === ids[i] ? null : ids[i];
      sfx.click(); toast(ITEM_NAMES[ids[i]] + ' — now click where it belongs.', 2.4);
      return;
    }
  }
  const id = hotspotAt(x, y);
  if (id) clickRoom(id, x, y);
  else sfx.click();
}
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
}
canvas.addEventListener('pointerdown', e => { const p = toGame(e); handleClick(p.x, p.y); });
canvas.addEventListener('pointermove', e => {
  const p = toGame(e); mouse = p;
  hover = st.panel === 'room' ? hotspotAt(p.x, p.y) : null;
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && st.panel !== 'room' && st.panel !== 'title') st.panel = 'room';
  if ((e.key === 'h' || e.key === 'H') && st.started && st.panel === 'room') giveHint();
  if (st.panel === 'keypad' && /^[0-9]$/.test(e.key)) pressDigit(e.key);
  if (st.panel === 'title' && (e.key === 'Enter' || e.key === ' ')) handleClick(640, 492);
});

// Screenshot presets (?shot=cover|keypad|menu|end) — real game states,
// the same ones a player reaches, framed for the dossier.
function applyShot(name) {
  if (!name || name === 'title') return;
  st.started = true; st.panel = 'room'; st.elapsed = 214; st.hints = 1;
  st.items = ['chopsticks', 'matches', 'ice'];
  st.took = { chopsticks: true, matches: true, ice: true };
  st.fridgeOpen = true; st.burnerLit = false; st.dial = 86;
  st.toast = 'A brass key, frozen in the ice. The broth pot could melt it…';
  st.toastUntil = now() + 9999; updateObjective();
  if (name === 'keypad') { st.panel = 'keypad'; st.code = '86'; st.items = ['chopsticks', 'matches']; st.took.ice = false; }
  if (name === 'menu') { st.panel = 'menu'; st.items = ['chopsticks']; }
  if (name === 'end') {
    st.panel = 'ending'; st.elapsed = 487; st.shutter = 1; st.chainOff = true;
    st.safeOpen = true; st.melted = true; st.items = [];
    st.used = ['matches', 'ice', 'chopsticks', 'key', 'crank']; updateObjective();
  }
}
applyShot(new URLSearchParams(location.search).get('shot'));

let last = now();
function frame() {
  const t = now(), dt = Math.min(0.05, t - last); last = t;
  if (st.started && st.panel !== 'ending') st.elapsed += dt;
  // Gentle nudge only once the room has truly stalled.
  if (st.started && st.panel === 'room' && t - st.lastAction > 75 && t > st.toastUntil) {
    st.lastAction = t;
    toast('Stuck? The HINT button (or H key) nudges without spoiling. 💡', 4.5);
  }
  if (st.shutterAnim > 0 && st.shutter < 1) {
    st.shutter = Math.min(1, st.shutter + dt / 1.7);
    if (st.shutter >= 1) {
      st.shutterAnim = 0; updateObjective();
      setTimeout(() => { if (st.shutter >= 1) { st.panel = 'ending'; sfx.win(); } }, 1100);
    }
  }
  drawRoom(c, st, t, hover);
  if (st.panel === 'menu') drawMenuPanel(c);
  if (st.panel === 'keypad') drawKeypadPanel(c, st, t < st.codeShakeUntil);
  if (st.panel === 'dial') drawDialPanel(c, st, t);
  if (st.panel === 'title') drawTitle(c, t);
  if (st.panel === 'ending') drawEnding(c, st, t);
  // sparkles
  st.sparkles = st.sparkles.filter(p => t - p.born < p.life);
  for (const p of st.sparkles) {
    const age = t - p.born;
    c.save(); c.globalAlpha = 1 - age / p.life; c.fillStyle = p.col;
    c.beginPath(); c.arc(p.x + p.vx * age, p.y + p.vy * age + 300 * age * age, 3.4, 0, 7); c.fill();
    c.restore();
  }
  drawHud(c, st, t);
  drawInventory(c, st, null);
  if (st.panel === 'room') drawToast(c, st, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__game = { get state() { return st; }, click: handleClick };
