// Level 2 — a snowy cable-car crossing. alt=true applies the 8 changes.
import { rr, circ, ell, poly, line, grad, label, speckle, cloud, pine } from './helpers.js';

function gondola(c, x, y, body, trim) {
  // Hanger arm up to the cable, rounded cabin, big windows, skis underneath.
  line(c, x, y - 58, x, y - 18, '#33415e', 6);
  circ(c, x, y - 60, 8, '#33415e');
  ell(c, x, y + 52, 44, 7, 'rgba(90,120,160,0.35)');
  c.fillStyle = body; rr(c, x - 40, y - 20, 80, 64, 16); c.fill();
  c.fillStyle = trim; rr(c, x - 40, y + 26, 80, 18, 9); c.fill();
  c.fillStyle = '#cfe9f7'; rr(c, x - 32, y - 12, 64, 30, 10); c.fill();
  line(c, x, y - 12, x, y + 18, '#33415e', 4);
  circ(c, x - 16, y + 6, 8, '#f2c49b'); // passenger
  poly(c, [[x - 25, y + 2], [x - 7, y + 2], [x - 16, y - 10]], '#d94f3d');
  circ(c, x + 17, y + 7, 7, '#e8b08a');
  poly(c, [[x + 9, y + 3], [x + 25, y + 3], [x + 17, y - 8]], '#2e6b8b');
  line(c, x - 34, y + 52, x + 38, y + 52, '#d94f3d', 5);
  line(c, x - 34, y + 58, x + 38, y + 58, '#2e6b8b', 5);
}

export function drawGondola(c, alt) {
  grad(c, 0, 0, 600, 520, [[0, '#a8d4f0'], [0.55, '#dceefb'], [1, '#f4f9ff']]);

  const sunR = alt ? 22 : 33; // diff: sun shrinks
  circ(c, 524, 66, sunR + 16, 'rgba(255,214,110,0.35)');
  circ(c, 524, 66, sunR, '#ffd76e');
  circ(c, 524, 66, sunR - 8, '#ffe89a');

  if (!alt) cloud(c, 96, 54, 0.9, 'rgba(255,255,255,0.95)'); // diff: cloud gone
  cloud(c, 368, 40, 0.7, 'rgba(255,255,255,0.9)');

  // Back peaks, then the big central peak with its flag (diff: flag colour).
  poly(c, [[-20, 400], [110, 190], [240, 400]], '#8fb4d8');
  poly(c, [[84, 232], [110, 190], [138, 234], [120, 224], [104, 240], [94, 222]], '#ffffff');
  poly(c, [[380, 400], [512, 210], [620, 400]], '#7ea8d0');
  poly(c, [[484, 250], [512, 210], [542, 252], [524, 240], [506, 256], [496, 238]], '#ffffff');
  poly(c, [[150, 420], [334, 108], [518, 420]], '#6f9cc8');
  poly(c, [[282, 196], [334, 108], [388, 198], [360, 178], [336, 204], [312, 176]], '#ffffff');
  poly(c, [[334, 108], [518, 420], [420, 420], [356, 240]], 'rgba(70,110,160,0.35)');
  line(c, 334, 108, 334, 76, '#33415e', 4);
  poly(c, [[334, 76], [368, 85], [334, 96]], alt ? '#2e8b8b' : '#d94f3d');
  speckle(c, 55, 170, 220, 330, 190, 60, 'rgba(255,255,255,0.5)', 1.8);

  // Snow field with drifts and a ski track.
  grad(c, 0, 396, 600, 124, [[0, '#ffffff'], [1, '#dcebf8']]);
  ell(c, 120, 428, 150, 26, '#f4f9ff'); ell(c, 470, 448, 170, 30, '#eef6fd');
  c.strokeStyle = 'rgba(150,180,215,0.8)'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(190, 520); c.quadraticCurveTo(300, 452, 452, 500); c.stroke();
  c.beginPath(); c.moveTo(206, 520); c.quadraticCurveTo(314, 460, 466, 506); c.stroke();
  speckle(c, 23, 0, 400, 600, 116, 70, 'rgba(170,200,230,0.6)', 1.6);

  // Pines (diff: the tall one by the cabin is gone).
  pine(c, 556, 452, 1.15); pine(c, 30, 470, 1.0); pine(c, 196, 486, 0.8);
  pine(c, 452, 492, 0.72, '#256b50', '#318a66');
  if (!alt) pine(c, 126, 428, 1.25);
  pine(c, 168, 446, 0.9);

  // Cabin with a smoking chimney (diff: window goes dark).
  ell(c, 84, 452, 74, 10, 'rgba(90,120,160,0.3)');
  c.fillStyle = '#8a5a34'; rr(c, 34, 372, 100, 76, 6); c.fill();
  for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(70,42,22,0.35)'; c.fillRect(34, 388 + i * 16, 100, 3); }
  poly(c, [[22, 376], [146, 376], [84, 330]], '#6b4630');
  poly(c, [[22, 376], [146, 376], [84, 330], [84, 344], [128, 376]], '#ffffff');
  c.fillStyle = '#7a6a5e'; c.fillRect(112, 322, 16, 34);
  circ(c, 122, 308, 10, 'rgba(255,255,255,0.85)');
  circ(c, 132, 288, 13, 'rgba(255,255,255,0.7)');
  circ(c, 146, 264, 16, 'rgba(255,255,255,0.55)');
  c.fillStyle = alt ? '#33415e' : '#ffca6a'; rr(c, 50, 390, 26, 30, 5); c.fill();
  c.strokeStyle = '#5a3d28'; c.lineWidth = 3; rr(c, 50, 390, 26, 30, 5); c.stroke();
  line(c, 63, 390, 63, 420, '#5a3d28', 2);
  c.fillStyle = '#5a3d28'; rr(c, 94, 398, 26, 50, 8); c.fill();
  circ(c, 114, 424, 3, '#ffca6a');
  label(c, 'PONDOK SALJU', 104, 464, 13, '#5a7a9e');

  // Cable line + support tower, then the two gondolas (diffs: colours).
  line(c, 18, 84, 582, 238, '#33415e', 3.5);
  line(c, 18, 96, 582, 250, 'rgba(51,65,94,0.55)', 2.5);
  line(c, 318, 420, 330, 168, '#5a6a82', 8);
  line(c, 352, 420, 340, 168, '#5a6a82', 8);
  line(c, 322, 330, 348, 330, '#5a6a82', 5);
  line(c, 326, 252, 344, 252, '#5a6a82', 5);
  rr(c, 306, 158, 58, 12, 5); c.fillStyle = '#33415e'; c.fill();
  gondola(c, 222, 168, alt ? '#7d4fa8' : '#d94f3d', '#8f3226');
  gondola(c, 416, 212, alt ? '#e8873a' : '#2e8b8b', '#1f6363');

  // Snowman (diff: scarf colour) waving at the gondolas.
  ell(c, 502, 488, 44, 8, 'rgba(90,120,160,0.3)');
  circ(c, 502, 462, 30, '#ffffff'); circ(c, 502, 420, 22, '#ffffff'); circ(c, 502, 388, 16, '#ffffff');
  c.strokeStyle = 'rgba(150,180,215,0.7)'; c.lineWidth = 2;
  c.beginPath(); c.arc(502, 462, 30, 0.3, 2.4); c.stroke();
  circ(c, 496, 384, 2.6, '#22304a'); circ(c, 508, 384, 2.6, '#22304a');
  poly(c, [[502, 388], [524, 392], [502, 396]], '#e8873a'); // carrot
  c.fillStyle = alt ? '#2e8b57' : '#d94f3d';
  rr(c, 484, 402, 36, 12, 6); c.fill();
  rr(c, 510, 410, 12, 30, 5); c.fill();
  line(c, 484, 424, 452, 402, '#7a5426', 5);
  line(c, 520, 424, 550, 400, '#7a5426', 5);
  circ(c, 502, 428, 3.4, '#22304a'); circ(c, 502, 444, 3.4, '#22304a');
  poly(c, [[486, 376], [518, 376], [510, 356], [494, 356]], '#33415e'); // hat
  c.fillStyle = '#33415e'; rr(c, 482, 372, 40, 7, 3); c.fill();

  // Falling snow, identical in both pictures.
  speckle(c, 311, 0, 0, 600, 520, 110, 'rgba(255,255,255,0.9)', 2.4);
}
