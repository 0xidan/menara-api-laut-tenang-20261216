// Level 1 — a lighthouse harbour at dawn. alt=true applies the 8 changes.
import { rr, circ, ell, poly, line, grad, label, speckle, cloud, bird } from './helpers.js';

export function drawMenara(c, alt) {
  // Dawn sky, warming toward the horizon.
  grad(c, 0, 0, 600, 336, [[0, '#2c4a7c'], [0.45, '#7d7fb8'], [0.78, '#f2a56b'], [1, '#ffd9a0']]);
  speckle(c, 41, 0, 0, 600, 130, 46, 'rgba(255,255,255,0.75)', 1.4);

  // Sun low over the water (diff: shrinks in alt).
  const sunR = alt ? 25 : 38;
  circ(c, 104, 88, sunR + 20, 'rgba(255,190,90,0.28)');
  circ(c, 104, 88, sunR + 9, 'rgba(255,205,110,0.45)');
  circ(c, 104, 88, sunR, '#ffd76e');
  circ(c, 104, 88, sunR - 9, '#ffe89a');

  cloud(c, 36, 168, 0.8, 'rgba(255,214,190,0.9)');
  if (!alt) cloud(c, 282, 58, 0.95, 'rgba(255,226,205,0.95)'); // diff: cloud gone
  cloud(c, 452, 128, 0.66, 'rgba(255,205,190,0.85)');

  bird(c, 196, 118, 1, '#33415e');
  if (!alt) bird(c, 236, 140, 0.9, '#33415e'); // diff: bird gone
  bird(c, 272, 104, 0.8, '#33415e');
  bird(c, 368, 156, 0.75, '#42506e');

  // Distant headland + sea.
  poly(c, [[0, 336], [150, 292], [300, 322], [430, 300], [600, 330], [600, 336]], '#5d6f9e');
  grad(c, 0, 332, 600, 188, [[0, '#f7b26a'], [0.18, '#5e8fc0'], [1, '#24507e']]);
  // Sun glitter path.
  for (let i = 0; i < 26; i++) {
    const y = 344 + i * 6.6, w = 16 + (i % 5) * 13, x = 104 - w / 2 + ((i * 37) % 23) - 11;
    rr(c, x, y, w, 3.4, 2); c.fillStyle = 'rgba(255,214,120,0.75)'; c.fill();
  }
  speckle(c, 97, 0, 340, 600, 170, 90, 'rgba(255,255,255,0.35)', 1.6);
  for (const [x, y, w] of [[210, 386, 54], [392, 420, 66], [66, 470, 72], [300, 492, 58], [520, 386, 48]]) {
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 7, x + w, y); c.stroke();
  }

  // Fishermen's houses on the left pier (diff: middle roof colour).
  c.fillStyle = '#7a5c42'; c.fillRect(14, 352, 196, 12);
  for (let i = 0; i < 6; i++) c.fillRect(24 + i * 34, 364, 7, 30);
  const houses = [
    { x: 24, wall: '#f2e3c8', roof: '#b84a39' },
    { x: 88, wall: '#f7ecd4', roof: alt ? '#2e8b8b' : '#c65b3a' },
    { x: 152, wall: '#eed9ba', roof: '#a8432f' },
  ];
  for (const h of houses) {
    c.fillStyle = h.wall; c.fillRect(h.x, 300, 52, 54);
    poly(c, [[h.x - 6, 302], [h.x + 58, 302], [h.x + 26, 272]], h.roof);
    c.fillStyle = '#5a3d28'; c.fillRect(h.x + 20, 322, 13, 32);
    c.fillStyle = '#ffca6a'; c.fillRect(h.x + 6, 312, 11, 13); c.fillRect(h.x + 36, 312, 11, 13);
    c.strokeStyle = '#8a6a4a'; c.lineWidth = 2;
    c.strokeRect(h.x + 6, 312, 11, 13); c.strokeRect(h.x + 36, 312, 11, 13);
  }
  label(c, 'PELABUHAN', 112, 262, 15, 'rgba(255,240,220,0.95)');

  // Fishing boat with a striped sail (diff: stripe colour).
  ell(c, 300, 474, 86, 10, 'rgba(20,40,70,0.35)');
  line(c, 300, 352, 300, 452, '#6b4630', 6);
  poly(c, [[306, 358], [306, 446], [362, 446]], '#fdf6e3');
  poly(c, [[294, 366], [294, 446], [248, 446]], '#f6ead0');
  c.save();
  c.beginPath(); c.moveTo(306, 358); c.lineTo(306, 446); c.lineTo(362, 446); c.closePath(); c.clip();
  c.fillStyle = alt ? '#2e8b8b' : '#d94f3d';
  c.fillRect(306, 392, 60, 17); c.fillRect(306, 424, 60, 13);
  c.restore();
  poly(c, [[232, 450], [372, 450], [348, 478], [256, 478]], '#8a4a30');
  c.fillStyle = '#a85f3a'; c.fillRect(232, 444, 140, 9);
  circ(c, 282, 432, 9, '#f2c49b'); // fisher
  poly(c, [[268, 428], [296, 428], [282, 414]], '#e8b84b'); // straw hat
  c.fillStyle = '#2e6b8b'; rr(c, 272, 440, 20, 16, 5); c.fill();
  line(c, 290, 446, 336, 470, '#e8e0cc', 2);

  // Buoy (diff: colour) with a little bell light.
  ell(c, 486, 486, 30, 6, 'rgba(20,40,70,0.35)');
  poly(c, [[466, 484], [506, 484], [496, 452], [476, 452]], alt ? '#2e8b8b' : '#d94f3d');
  c.fillStyle = '#fdf6e3'; c.fillRect(471, 464, 30, 8);
  circ(c, 486, 446, 7, '#ffca6a');
  line(c, 486, 452, 486, 444, '#5a3d28', 3);

  // Rocky island + lighthouse.
  poly(c, [[368, 520], [392, 442], [436, 418], [512, 424], [556, 462], [576, 520]], '#5d5a6e');
  poly(c, [[392, 442], [436, 418], [470, 430], [430, 466], [398, 472]], '#716d84');
  speckle(c, 7, 380, 430, 180, 84, 40, 'rgba(255,255,255,0.25)');
  ell(c, 452, 430, 66, 12, 'rgba(30,30,50,0.3)');

  // Tower: tapered, red-white bands.
  const bands = ['#d94f3d', '#fdf6e3', '#d94f3d', '#fdf6e3', '#d94f3d'];
  for (let i = 0; i < 5; i++) {
    const y0 = 428 - i * 52, y1 = y0 - 52;
    const w0 = 44 - i * 3.4, w1 = 44 - (i + 1) * 3.4;
    poly(c, [[452 - w0, y0], [452 + w0, y0], [452 + w1, y1], [452 - w1, y1]], bands[i]);
  }
  // Door + windows (diff: middle window goes dark).
  c.fillStyle = '#4a3220'; rr(c, 440, 392, 24, 38, 10); c.fill();
  circ(c, 458, 412, 3, '#ffca6a');
  const win = (y, lit) => {
    c.fillStyle = lit ? '#ffca6a' : '#33415e';
    rr(c, 441, y, 22, 26, 8); c.fill();
    c.strokeStyle = '#7a3a2c'; c.lineWidth = 3; rr(c, 441, y, 22, 26, 8); c.stroke();
    line(c, 452, y + 2, 452, y + 24, '#7a3a2c', 2);
  };
  win(322, true);
  win(204, !alt);
  // Gallery, lamp room, roof, flag (diff: flag colour).
  c.fillStyle = '#33415e'; rr(c, 414, 160, 76, 12, 5); c.fill();
  for (let i = 0; i < 7; i++) c.fillRect(420 + i * 11, 146, 4, 16);
  c.fillStyle = '#ffe89a'; rr(c, 430, 112, 44, 38, 6); c.fill();
  circ(c, 452, 131, 13, '#fff6cf');
  c.strokeStyle = '#33415e'; c.lineWidth = 4; rr(c, 430, 112, 44, 38, 6); c.stroke();
  line(c, 452, 112, 452, 150, '#33415e', 3);
  // Light beam sweeping left over the sea.
  const beam = c.createLinearGradient(430, 131, 120, 210);
  beam.addColorStop(0, 'rgba(255,232,154,0.5)'); beam.addColorStop(1, 'rgba(255,232,154,0)');
  c.fillStyle = beam;
  poly(c, [[432, 118], [432, 144], [110, 238], [140, 168]], null); c.fill();
  poly(c, [[424, 114], [480, 114], [452, 78]], '#b84a39');
  line(c, 452, 78, 452, 40, '#33415e', 4);
  poly(c, [[452, 40], [492, 50], [452, 62]], alt ? '#2e8b8b' : '#d94f3d');
  circ(c, 452, 38, 5, '#ffca6a');

  // Gulls resting on the rocks + crates.
  ell(c, 404, 452, 14, 9, '#f4f6f8'); circ(c, 416, 444, 7, '#f4f6f8');
  poly(c, [[422, 444], [432, 447], [422, 450]], '#e8a13a');
  circ(c, 418, 442, 2, '#22304a');
  c.fillStyle = '#a8763e'; c.fillRect(516, 470, 34, 30);
  c.strokeStyle = '#7a5426'; c.lineWidth = 3; c.strokeRect(516, 470, 34, 30);
  line(c, 516, 470, 550, 500, '#7a5426', 3); line(c, 550, 470, 516, 500, '#7a5426', 3);
}
