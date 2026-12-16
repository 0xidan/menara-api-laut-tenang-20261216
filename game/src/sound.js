// Tiny WebAudio synth — chimes, buzzes and a win arpeggio, zero audio files.
let ctx = null;

function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + at;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export const sfx = {
  found() { tone(880, 0, 0.16); tone(1318, 0.09, 0.24); },
  wrong() { tone(196, 0, 0.22, 'square', 0.07); tone(165, 0.1, 0.26, 'square', 0.07); },
  hint() { tone(1568, 0, 0.3, 'triangle', 0.12); tone(2093, 0.12, 0.34, 'triangle', 0.1); },
  click() { tone(660, 0, 0.08, 'triangle', 0.08); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.15)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.4, 'triangle', 0.12)); },
};
