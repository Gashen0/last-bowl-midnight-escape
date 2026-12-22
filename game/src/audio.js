// Tiny WebAudio sound kit: every cue is synthesized, no audio files ship.
let ctx = null;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, slide = 0, delay = 0) {
  try {
    const a = ac(), t = a.currentTime + delay;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* audio is decoration; never break play */ }
}
function noise(dur, gain = 0.08, freq = 900, delay = 0) {
  try {
    const a = ac(), t = a.currentTime + delay;
    const len = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = a.createBufferSource(); src.buffer = buf;
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
    const g = a.createGain(); g.gain.value = gain;
    src.connect(f).connect(g).connect(a.destination); src.start(t);
  } catch (e) { /* ignore */ }
}
export const sfx = {
  click() { tone(660, 0.06, 'triangle', 0.07); },
  hover() { tone(880, 0.03, 'sine', 0.02); },
  pickup() { tone(523, 0.1, 'triangle', 0.1); tone(784, 0.14, 'triangle', 0.1, 0, 0.07); },
  deny() { tone(196, 0.16, 'square', 0.05, -60); },
  beep(n) { tone(700 + n * 60, 0.07, 'square', 0.045); },
  clunk() { noise(0.12, 0.16, 300); tone(120, 0.18, 'sine', 0.16, -50); },
  unlock() { noise(0.08, 0.12, 2400); tone(1046, 0.16, 'triangle', 0.1, 0, 0.06); tone(1568, 0.22, 'triangle', 0.09, 0, 0.14); },
  dialTick() { noise(0.03, 0.06, 1800); },
  flame() { noise(0.5, 0.1, 600); tone(90, 0.5, 'sine', 0.06, 40); },
  splash() { noise(0.35, 0.1, 1100); tone(320, 0.3, 'sine', 0.06, -180); },
  meow() { tone(620, 0.28, 'sawtooth', 0.035, 260); tone(880, 0.2, 'sawtooth', 0.03, -300, 0.16); },
  shutter() { for (let i = 0; i < 9; i++) noise(0.09, 0.09, 500 + i * 90, i * 0.13); tone(140, 1.2, 'triangle', 0.05, 90); },
  win() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.34, 'triangle', 0.11, 0, i * 0.13)); },
};
