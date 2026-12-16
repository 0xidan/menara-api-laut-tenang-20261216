// Shared canvas primitives for the three hand-drawn scenes.
// Everything is procedural: no image files, no fonts, no network.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, color, w = 3, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = color; c.lineWidth = w; c.lineCap = cap; c.stroke();
}

export function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}

export function label(c, text, x, y, size, color, align = 'center', weight = 800) {
  c.fillStyle = color;
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(text, x, y);
}

// Deterministic speckle so both pictures share identical texture.
export function speckle(c, seed, x, y, w, h, n, color, rMax = 2.2) {
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const px = x + rnd() * w, py = y + rnd() * h, r = 0.7 + rnd() * rMax;
    c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
  }
}

export function cloud(c, x, y, s, color) {
  c.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [30, -8, 32], [64, 0, 24], [32, 8, 30]]) {
    c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill();
  }
  rr(c, x - 24 * s, y - 2 * s, 112 * s, 24 * s, 12 * s); c.fill();
}

export function bird(c, x, y, s, color) {
  c.strokeStyle = color; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 16 * s, y); c.quadraticCurveTo(x - 6 * s, y - 10 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 10 * s, x + 16 * s, y);
  c.stroke();
}

export function pine(c, x, y, s, dark = '#1d5c46', light = '#2a7d5c') {
  c.fillStyle = '#6b4630'; c.fillRect(x - 4 * s, y - 16 * s, 8 * s, 18 * s);
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s, top = y - (86 - i * 24) * s, bot = y - (30 - i * 24) * s;
    poly(c, [[x - w / 2, bot], [x + w / 2, bot], [x, top]], i % 2 ? light : dark);
  }
  circ(c, x, y - 88 * s, 4 * s, '#f4f9ff');
}

export function palm(c, x, y, s, lean = 1) {
  c.strokeStyle = '#8a5a34'; c.lineWidth = 11 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + 10 * lean * s, y - 90 * s, x + 34 * lean * s, y - 158 * s);
  c.stroke();
  const tx = x + 34 * lean * s, ty = y - 158 * s;
  c.strokeStyle = '#2e8b57'; c.lineWidth = 6 * s;
  for (const a of [-2.75, -2.25, -1.75, -1.2, -0.65, -0.15]) {
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty + Math.sin(a) * 52 * s - 16 * s,
      tx + Math.cos(a) * 88 * s, ty + Math.sin(a) * 88 * s + 26 * s);
    c.stroke();
  }
  return [tx, ty];
}
