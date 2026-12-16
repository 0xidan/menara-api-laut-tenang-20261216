// Level 3 — a desert oasis at dusk. alt=true applies the 8 changes.
import { rr, circ, ell, poly, line, grad, label, speckle, bird, palm } from './helpers.js';

export function drawOasis(c, alt) {
  grad(c, 0, 0, 600, 340, [[0, '#3d3a6e'], [0.5, '#a85a7d'], [0.82, '#f0915a'], [1, '#ffc98a']]);
  speckle(c, 71, 0, 0, 600, 120, 40, 'rgba(255,255,255,0.8)', 1.3);

  const sunR = alt ? 27 : 40; // diff: sun shrinks
  circ(c, 482, 86, sunR + 22, 'rgba(255,170,90,0.3)');
  circ(c, 482, 86, sunR, '#ffb84d');
  circ(c, 482, 86, sunR - 10, '#ffd98a');

  bird(c, 210, 92, 0.95, '#3a3358');
  if (!alt) bird(c, 252, 116, 0.9, '#3a3358'); // diff: bird gone
  bird(c, 292, 84, 0.75, '#3a3358');

  // Layered dunes.
  poly(c, [[0, 330], [140, 262], [320, 306], [470, 268], [600, 318], [600, 520], [0, 520]], '#d98d54');
  poly(c, [[0, 392], [180, 330], [380, 378], [600, 344], [600, 520], [0, 520]], '#e8a862');
  poly(c, [[0, 470], [220, 420], [440, 462], [600, 436], [600, 520], [0, 520]], '#f2bc7a');
  c.strokeStyle = 'rgba(180,110,60,0.5)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [x, y, w] of [[60, 352, 90], [392, 330, 110], [120, 428, 120], [440, 414, 96]]) {
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 12, x + w, y); c.stroke();
  }
  speckle(c, 19, 0, 330, 600, 190, 80, 'rgba(255,230,190,0.55)', 1.7);

  // Palms framing the pond; coconuts on the left one (diff: gone in alt).
  const [lx, ly] = palm(c, 96, 452, 1.55, 1);
  if (!alt) {
    circ(c, lx - 12, ly + 14, 11, '#7a5426');
    circ(c, lx + 10, ly + 16, 11, '#8a6232');
    circ(c, lx - 1, ly + 26, 10, '#6b4a22');
  }
  palm(c, 528, 446, 1.35, -1);
  palm(c, 452, 420, 0.85, 1);

  // Tent with a striped band (diff: stripe colour).
  ell(c, 112, 452, 86, 10, 'rgba(150,90,50,0.35)');
  poly(c, [[28, 448], [112, 322], [196, 448]], '#f2e3c8');
  poly(c, [[112, 322], [196, 448], [140, 448]], '#e3cda6');
  c.save();
  c.beginPath(); c.moveTo(28, 448); c.lineTo(112, 322); c.lineTo(196, 448); c.closePath(); c.clip();
  c.fillStyle = alt ? '#2e8b8b' : '#c65b3a';
  c.fillRect(20, 384, 190, 20);
  c.fillStyle = '#8a5a34'; c.fillRect(20, 424, 190, 9);
  c.restore();
  poly(c, [[92, 448], [112, 386], [132, 448]], '#5a3d28');
  poly(c, [[112, 386], [132, 448], [116, 448]], '#7a5426');
  line(c, 112, 322, 112, 296, '#7a5426', 4);
  poly(c, [[112, 296], [142, 303], [112, 312]], '#d94f3d');
  label(c, 'KEMAH', 112, 466, 13, '#9a6a3e');

  // Clay jars by the tent (diff: tall jar colour).
  const jar = (x, y, s, col) => {
    ell(c, x, y, 17 * s, 21 * s, col);
    c.fillStyle = col; c.fillRect(x - 8 * s, y - 30 * s, 16 * s, 14 * s);
    c.fillStyle = 'rgba(90,50,30,0.55)'; c.fillRect(x - 10 * s, y - 33 * s, 20 * s, 6 * s);
    ell(c, x - 6 * s, y - 6 * s, 5 * s, 10 * s, 'rgba(255,255,255,0.35)');
  };
  jar(200, 452, 1.05, alt ? '#2e8b8b' : '#b84a39');
  jar(232, 462, 0.78, '#c97b4a');
  jar(172, 466, 0.66, '#a85f3a');

  // Pond with ripples, reeds and one flower (diff: flower gone).
  ell(c, 330, 470, 118, 34, '#3a7ca8');
  ell(c, 330, 464, 108, 29, '#57a8cc');
  ell(c, 300, 458, 58, 15, 'rgba(255,205,140,0.55)');
  c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const [x, y, w] of [[262, 472, 44], [356, 486, 52], [306, 494, 38]]) {
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 6, x + w, y); c.stroke();
  }
  for (const x of [228, 240, 428, 440]) {
    line(c, x, 468, x - 4, 424, '#2e8b57', 5);
    ell(c, x - 5, 418, 6, 13, '#8a6232');
  }
  ell(c, 386, 478, 20, 8, '#2e8b57');
  if (!alt) {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      ell(c, 336 + Math.cos(a) * 11, 464 + Math.sin(a) * 6, 9, 6, '#f28bb4', a);
    }
    circ(c, 336, 464, 6, '#ffd76e');
  }

  // Lantern pole at the pond's edge (diff: lamp goes dark).
  line(c, 296, 448, 296, 348, '#6b4630', 7);
  line(c, 296, 348, 322, 348, '#6b4630', 6);
  line(c, 318, 348, 318, 360, '#6b4630', 3);
  if (!alt) circ(c, 318, 376, 30, 'rgba(255,202,106,0.4)');
  c.fillStyle = alt ? '#8a8f9e' : '#ffca6a'; rr(c, 306, 360, 24, 32, 7); c.fill();
  c.strokeStyle = '#5a3d28'; c.lineWidth = 3; rr(c, 306, 360, 24, 32, 7); c.stroke();
  line(c, 318, 360, 318, 392, '#5a3d28', 2);

  // Camel resting by the palms (diff: blanket colour).
  ell(c, 414, 452, 92, 11, 'rgba(150,90,50,0.35)');
  c.fillStyle = '#c98d54';
  ell(c, 410, 396, 72, 40, '#bd8449'); // body
  c.strokeStyle = 'rgba(122,84,38,0.65)'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(410, 396, 72, 40, 0, 0, Math.PI * 2); c.stroke();
  circ(c, 382, 362, 30, '#d49c60'); // hump
  c.strokeStyle = '#c98d54'; c.lineWidth = 24; c.lineCap = 'round';
  c.beginPath(); c.moveTo(466, 384); c.quadraticCurveTo(500, 352, 502, 312); c.stroke(); // neck
  ell(c, 514, 302, 27, 17, '#c98d54', -0.25); // head
  circ(c, 494, 290, 8, '#c98d54'); // ear
  circ(c, 508, 300, 3.4, '#3a2a1a');
  ell(c, 530, 312, 10, 7, '#e0aa6e');
  line(c, 500, 318, 486, 344, '#b84a39', 5); // halter rope
  circ(c, 486, 348, 6, '#ffca6a'); // bell
  // Folded legs.
  ell(c, 362, 438, 34, 13, '#b87f48'); ell(c, 448, 440, 36, 13, '#b87f48');
  ell(c, 330, 446, 20, 9, '#a8743e'); ell(c, 482, 448, 20, 9, '#a8743e');
  // Saddle blanket with a diamond pattern.
  c.fillStyle = alt ? '#2e8b8b' : '#c0392b';
  rr(c, 376, 356, 68, 44, 9); c.fill();
  c.fillStyle = '#ffd76e';
  for (const dx of [392, 410, 428]) poly(c, [[dx, 366], [dx + 8, 378], [dx, 390], [dx - 8, 378]], '#ffd76e');
  c.strokeStyle = '#7a2a20'; c.lineWidth = 3; rr(c, 376, 356, 68, 44, 9); c.stroke();
  line(c, 476, 396, 496, 438, '#a8743e', 7); // tail
  circ(c, 498, 442, 7, '#7a5426');
}
