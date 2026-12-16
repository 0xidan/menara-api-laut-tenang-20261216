// MENARA API & LAUT TENANG — game state, markers, timer, hints, screens.
// Two near-identical pictures per level; click a difference in either one
// and a pulsing marker lands on both while the big SISA counter ticks down.
import { LEVELS, PANEL_W, PANEL_H } from './content.js';
import { drawMenara } from './scene-menara.js';
import { drawGondola } from './scene-gondola.js';
import { drawOasis } from './scene-oasis.js';
import { rr, circ, ell, label } from './helpers.js';
import { sfx } from './sound.js';

const PAINTERS = [drawMenara, drawGondola, drawOasis];
const W = 1280, H = 820;
const PANEL_Y = 122, PANEL_X = [24, 656];
const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
canvas.width = W; canvas.height = H;

const shot = new URLSearchParams(location.search).get('shot');
const state = {
  screen: 'menu', // menu | play | levelwin | final | timeup
  level: 0,
  found: new Set(),
  hints: 3,
  mistakes: 0,
  score: 0,
  levelScore: 0,
  timeLeft: 0,
  hintAt: -1, hintUntil: 0,
  shakeUntil: 0,
  flash: null, // {x,y,ok,until} in panel space + panel index
  cross: { x: 300, y: 260, on: false },
  confetti: [],
  buttons: [],
  lastTick: performance.now(),
  frozen: Boolean(shot),
  stars: [0, 0, 0],
  totalAtStart: 0,
};

function startLevel(i, keepScore = true) {
  state.level = i;
  state.found = new Set();
  state.hints = 3;
  state.mistakes = 0;
  state.levelScore = 0;
  state.timeLeft = LEVELS[i].seconds;
  state.hintAt = -1;
  state.screen = 'play';
  if (!keepScore) { state.score = 0; state.stars = [0, 0, 0]; }
  state.totalAtStart = state.score;
  say(`${LEVELS[i].name}. Temukan 8 perbedaan.`);
}

function say(t) {
  const el = document.getElementById('status');
  if (el) el.textContent = t;
}

function remaining() { return LEVELS[state.level].diffs.length - state.found.size; }

function burst(x, y) {
  const colors = ['#ff7a59', '#ffd76e', '#4db8e8', '#7dd87d', '#f28bb4', '#ffffff'];
  for (let i = 0; i < 90; i++) {
    state.confetti.push({
      x, y, vx: (Math.random() - 0.5) * 560, vy: -Math.random() * 460 - 80,
      r: 4 + Math.random() * 6, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 14,
      col: colors[i % colors.length], life: 1.6 + Math.random(),
    });
  }
}

function pick(px, py) {
  // px,py in panel space; returns true when a fresh difference was hit.
  const diffs = LEVELS[state.level].diffs;
  let best = -1, bestD = 1e9;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < d.r + 14 && dist < bestD) { best = i; bestD = dist; }
  });
  const now = performance.now();
  if (best >= 0) {
    state.found.add(best);
    state.levelScore += 100;
    state.score = state.totalAtStart + state.levelScore;
    state.flash = { x: diffs[best].x, y: diffs[best].y, ok: true, until: now + 650 };
    if (state.hintAt === best) state.hintAt = -1;
    sfx.found();
    say(`Ketemu! ${diffs[best].what}. Sisa ${remaining()}.`);
    if (remaining() === 0) levelWon();
    return true;
  }
  // Already-found spots don't punish; anything else costs 5 seconds.
  const already = diffs.some((d, i) => state.found.has(i) && Math.hypot(px - d.x, py - d.y) < d.r + 14);
  if (!already) {
    state.mistakes++;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.shakeUntil = now + 380;
    state.flash = { x: px, y: py, ok: false, until: now + 550 };
    sfx.wrong();
    say('Bukan di situ. Kurang 5 detik.');
    if (state.timeLeft <= 0) timeUp();
  }
  return false;
}

function levelWon() {
  const bonus = Math.round(state.timeLeft) * 2;
  state.levelScore += bonus;
  state.score = state.totalAtStart + state.levelScore;
  state.stars[state.level] = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  state.screen = state.level === LEVELS.length - 1 ? 'final' : 'levelwin';
  burst(W / 2, 300);
  sfx.win();
  say(`Level selesai! Skor ${state.score}.`);
}

function timeUp() {
  state.screen = 'timeup';
  sfx.lose();
  say('Waktu habis.');
}

function useHint() {
  if (state.screen !== 'play' || state.hints <= 0) return;
  const open = LEVELS[state.level].diffs.map((d, i) => i).filter(i => !state.found.has(i));
  if (!open.length) return;
  state.hints--;
  state.hintAt = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  sfx.hint();
  say('Petunjuk: lingkaran emas menandai satu perbedaan.');
}

// ---------- drawing ----------

function panel(x, alt, now) {
  c.save();
  rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 18);
  c.clip();
  c.translate(x, PANEL_Y);
  PAINTERS[state.level](c, alt);
  // Found markers pulse on BOTH pictures.
  const pulse = 1 + Math.sin(now / 240) * 0.1;
  for (const i of state.found) {
    const d = LEVELS[state.level].diffs[i];
    c.beginPath(); c.arc(d.x, d.y, 30 * pulse, 0, Math.PI * 2);
    c.strokeStyle = '#e8342e'; c.lineWidth = 6; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, 30 * pulse, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2; c.stroke();
    circ(c, d.x + 24, d.y - 24, 14, '#e8342e');
    c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(d.x + 17, d.y - 24); c.lineTo(d.x + 22, d.y - 18); c.lineTo(d.x + 32, d.y - 31);
    c.stroke();
  }
  if (state.hintAt >= 0 && now < state.hintUntil) {
    const d = LEVELS[state.level].diffs[state.hintAt];
    const r = 44 + Math.sin(now / 130) * 8;
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = '#ffc21c'; c.lineWidth = 7; c.setLineDash([14, 9]); c.stroke();
    c.setLineDash([]);
  }
  if (state.flash && now < state.flash.until && !state.flash.ok) {
    const { x: fx, y: fy } = state.flash;
    c.strokeStyle = '#e8342e'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(fx - 14, fy - 14); c.lineTo(fx + 14, fy + 14);
    c.moveTo(fx + 14, fy - 14); c.lineTo(fx - 14, fy + 14);
    c.stroke();
  }
  c.restore();
  rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 18);
  c.strokeStyle = '#1c2b45'; c.lineWidth = 5; c.stroke();
}

function button(x, y, w, h, text, action, fill = '#23406b', size = 21) {
  rr(c, x, y, w, h, 14); c.fillStyle = fill; c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.stroke();
  label(c, text, x + w / 2, y + h / 2 + 1, size, '#ffffff');
  state.buttons.push({ x, y, w, h, action });
}

function header(now) {
  label(c, 'MENARA API & LAUT TENANG', 28, 40, 31, '#ffffff', 'left', 900);
  label(c, LEVELS[state.level].name + '  ·  klik perbedaan di gambar mana pun', 28, 78, 19, '#bcd2ee', 'left', 600);
  // The big remaining counter the whole game hangs on.
  const sisa = remaining();
  rr(c, 806, 16, 218, 82, 18); c.fillStyle = '#e8342e'; c.fill();
  c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.stroke();
  label(c, `SISA: ${sisa}`, 915, 58, 46, '#ffffff', 'center', 900);
  const t = Math.max(0, Math.ceil(state.timeLeft));
  const mm = String(Math.floor(t / 60)), ss = String(t % 60).padStart(2, '0');
  rr(c, 1042, 16, 104, 82, 18); c.fillStyle = t <= 20 ? '#8f1d18' : '#23406b'; c.fill();
  label(c, `${mm}:${ss}`, 1094, 58, 38, '#ffffff', 'center', 900);
  rr(c, 1160, 16, 96, 82, 18); c.fillStyle = '#23406b'; c.fill();
  label(c, 'SKOR', 1208, 38, 15, '#bcd2ee');
  label(c, String(state.score), 1208, 68, 27, '#ffd76e', 'center', 900);
}

function footer() {
  label(c, 'Klik gambar kiri / kanan  ·  salah −5 detik  ·  keyboard: panah + Enter, H petunjuk, 1/2/3 level',
    28, 690, 18, '#8fa8c8', 'left', 600);
  button(28, 716, 238, 58, `PETUNJUK (H) · ${state.hints}`, useHint,
    state.hints > 0 ? '#b8860b' : '#4a4a55');
  button(282, 716, 196, 58, 'ULANG LEVEL', () => { sfx.click(); startLevel(state.level); });
  button(494, 716, 150, 58, 'MENU', () => { sfx.click(); state.screen = 'menu'; });
  LEVELS.forEach((lv, i) => {
    button(876 + i * 128, 716, 116, 58, `LEVEL ${i + 1}`,
      () => { sfx.click(); startLevel(i); },
      i === state.level ? '#e8342e' : '#23406b', 20);
  });
  label(c, '★'.repeat(state.stars[state.level]) + '☆'.repeat(3 - state.stars[state.level]),
    760, 745, 30, '#ffd76e');
}

function overlayCard(title, lines, actions) {
  c.fillStyle = 'rgba(10,18,36,0.62)'; c.fillRect(0, 0, W, H);
  rr(c, 340, 196, 600, 400, 26); c.fillStyle = '#16263f'; c.fill();
  c.strokeStyle = '#ffd76e'; c.lineWidth = 4; c.stroke();
  label(c, title, W / 2, 262, 44, '#ffffff', 'center', 900);
  lines.forEach((ln, i) => label(c, ln, W / 2, 326 + i * 42, 25, '#d7e4f5', 'center', 600));
  actions.forEach((a, i) => {
    button(W / 2 - 170, 452 + i * 74, 340, 60, a.text, a.action, a.fill || '#e8342e', 24);
  });
}

function menu(now) {
  // Menu shows level 1 behind the card so the game sells itself.
  state.level = 0;
  panel(PANEL_X[0], false, now);
  panel(PANEL_X[1], true, now);
  c.fillStyle = 'rgba(10,18,36,0.58)'; c.fillRect(0, 0, W, H);
  rr(c, 290, 150, 700, 500, 28); c.fillStyle = 'rgba(22,38,63,0.96)'; c.fill();
  c.strokeStyle = '#ffd76e'; c.lineWidth = 4; c.stroke();
  label(c, 'MENARA API', W / 2, 222, 58, '#ffffff', 'center', 900);
  label(c, '& LAUT TENANG', W / 2, 282, 58, '#ffd76e', 'center', 900);
  label(c, 'Dua gambar nyaris sama. Delapan rahasia bersembunyi.', W / 2, 340, 23, '#d7e4f5', 'center', 600);
  label(c, 'Pelabuhan fajar · gondola salju · oasis senja', W / 2, 376, 21, '#8fa8c8', 'center', 600);
  label(c, 'Klik perbedaan di gambar mana pun — penanda muncul di keduanya.', W / 2, 424, 20, '#d7e4f5', 'center', 600);
  label(c, 'Salah klik −5 detik · 3 petunjuk emas · keyboard: panah + Enter, H, 1/2/3', W / 2, 456, 19, '#8fa8c8', 'center', 600);
  button(W / 2 - 180, 496, 360, 68, 'MULAI BERMAIN', () => { sfx.click(); startLevel(0, false); }, '#e8342e', 27);
  LEVELS.forEach((lv, i) => {
    button(400 + i * 168, 584, 152, 48, lv.short, () => { sfx.click(); startLevel(i, false); }, '#23406b', 17);
  });
}

function draw(now) {
  state.buttons = [];
  const shake = now < state.shakeUntil ? Math.sin(now / 18) * 7 : 0;
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101d33'); g.addColorStop(1, '#1c2f4f');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save();
  c.translate(shake, 0);
  if (state.screen === 'menu') {
    header(now);
    menu(now);
  } else {
    header(now);
    panel(PANEL_X[0], false, now);
    panel(PANEL_X[1], true, now);
    label(c, 'GAMBAR A', PANEL_X[0] + 300, PANEL_Y + PANEL_H + 24, 17, '#8fa8c8');
    label(c, 'GAMBAR B', PANEL_X[1] + 300, PANEL_Y + PANEL_H + 24, 17, '#8fa8c8');
    if (state.cross.on && state.screen === 'play') {
      const x = PANEL_X[0] + state.cross.x, y = PANEL_Y + state.cross.y;
      c.strokeStyle = '#ffc21c'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2); c.stroke();
      c.beginPath();
      c.moveTo(x - 34, y); c.lineTo(x - 12, y); c.moveTo(x + 12, y); c.lineTo(x + 34, y);
      c.moveTo(x, y - 34); c.lineTo(x, y - 12); c.moveTo(x, y + 12); c.lineTo(x, y + 34);
      c.stroke();
      circ(c, x, y, 3.4, '#ffc21c');
    }
    footer();
    if (state.screen === 'levelwin') {
      overlayCard('LEVEL SELESAI! 🎉', [
        `Bintang: ${'★'.repeat(state.stars[state.level])}${'☆'.repeat(3 - state.stars[state.level])}   Salah klik: ${state.mistakes}`,
        `Skor level ini: ${state.levelScore}   Total: ${state.score}`,
        `Berikutnya: ${LEVELS[state.level + 1].name}`,
      ], [{ text: 'LEVEL BERIKUTNYA →', action: () => { sfx.click(); startLevel(state.level + 1); } }]);
    } else if (state.screen === 'final') {
      const stars = state.stars.reduce((a, b) => a + b, 0);
      overlayCard('SEMUA LEVEL TUNTAS! 🏆', [
        `Total skor akhir: ${state.score}`,
        `Bintang terkumpul: ${stars} dari 9`,
        'Mata elang! Tiga tempat, 24 rahasia, semua ketemu.',
      ], [{ text: 'MAIN LAGI', action: () => { sfx.click(); startLevel(0, false); } }]);
    } else if (state.screen === 'timeup') {
      overlayCard('WAKTU HABIS ⏰', [
        `Masih ada ${remaining()} perbedaan yang bersembunyi.`,
        `Skor sejauh ini: ${state.score}`,
      ], [
        { text: 'COBA LAGI', action: () => { sfx.click(); startLevel(state.level); } },
        { text: 'MENU', action: () => { sfx.click(); state.screen = 'menu'; }, fill: '#23406b' },
      ]);
    }
  }
  // Confetti floats above everything.
  for (const p of state.confetti) {
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
    c.fillStyle = p.col; c.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * 0.66);
    c.restore();
  }
  c.restore();
}

function frame(now) {
  const dt = Math.min(0.05, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.screen === 'play' && !state.frozen) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
  }
  state.confetti = state.confetti.filter(p => (p.life -= dt) > 0 && p.y < H + 30);
  for (const p of state.confetti) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 620 * dt; p.rot += p.vr * dt;
  }
  draw(now);
  requestAnimationFrame(frame);
}

// ---------- input ----------

function toGame(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
}

canvas.addEventListener('pointerdown', ev => {
  const { x, y } = toGame(ev);
  for (const b of state.buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { b.action(); return; }
  }
  if (state.screen !== 'play') return;
  for (const px of PANEL_X) {
    if (x >= px && x <= px + PANEL_W && y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      state.cross = { x: x - px, y: y - PANEL_Y, on: false };
      pick(x - px, y - PANEL_Y);
      return;
    }
  }
});

window.addEventListener('keydown', ev => {
  const k = ev.key;
  if (k === '1' || k === '2' || k === '3') { startLevel(Number(k) - 1, state.screen !== 'menu'); return; }
  if (k === 'h' || k === 'H') { useHint(); return; }
  if (state.screen === 'menu' && (k === 'Enter' || k === ' ')) { startLevel(0, false); return; }
  if (state.screen !== 'play') {
    if (k === 'Enter') {
      if (state.screen === 'levelwin') startLevel(state.level + 1);
      else if (state.screen === 'final') startLevel(0, false);
      else if (state.screen === 'timeup') startLevel(state.level);
    }
    return;
  }
  const step = ev.shiftKey ? 42 : 18;
  if (k.startsWith('Arrow')) {
    state.cross.on = true;
    if (k === 'ArrowLeft') state.cross.x = Math.max(8, state.cross.x - step);
    if (k === 'ArrowRight') state.cross.x = Math.min(PANEL_W - 8, state.cross.x + step);
    if (k === 'ArrowUp') state.cross.y = Math.max(8, state.cross.y - step);
    if (k === 'ArrowDown') state.cross.y = Math.min(PANEL_H - 8, state.cross.y + step);
    ev.preventDefault();
  } else if (k === 'Enter' || k === ' ') {
    state.cross.on = true;
    pick(state.cross.x, state.cross.y);
    ev.preventDefault();
  }
});

// ---------- screenshot states (real renders for screenshots/) ----------

if (shot === 'cover') {
  startLevel(0, false);
  state.found = new Set([0, 3, 5]); // flag, window, bird — SISA: 5
  state.levelScore = 300; state.score = 300; state.timeLeft = 107;
} else if (shot === 'level2') {
  startLevel(1, false);
  state.found = new Set([0, 2, 5]);
  state.levelScore = 300; state.score = 300; state.timeLeft = 96;
} else if (shot === 'level3') {
  startLevel(2, false);
  state.found = new Set([0, 3, 6]);
  state.levelScore = 300; state.score = 300; state.timeLeft = 84;
} else if (shot === 'win') {
  startLevel(2, false);
  state.found = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
  state.stars = [3, 3, 2];
  state.levelScore = 980; state.score = 3140; state.timeLeft = 41;
  state.screen = 'final';
  burst(W / 2, 260);
} else if (shot === 'menu') {
  state.screen = 'menu';
  state.timeLeft = 150;
}

requestAnimationFrame(frame);
