// The three levels and their eight programmed differences each.
// Coordinates live in panel space (600 x 520); the scene painters apply
// the `alt` variant, main.js only needs the click targets.

export const PANEL_W = 600;
export const PANEL_H = 520;

export const LEVELS = [
  {
    id: 'menara',
    name: 'Level 1 · Menara Api Fajar',
    short: 'MENARA API',
    seconds: 150,
    accent: '#ff7a59',
    diffs: [
      { x: 470, y: 54, r: 34, what: 'Bendera menara berganti warna' },
      { x: 104, y: 88, r: 44, what: 'Matahari menyusut' },
      { x: 318, y: 64, r: 52, what: 'Satu awan hilang' },
      { x: 452, y: 216, r: 32, what: 'Jendela menara padam' },
      { x: 330, y: 400, r: 40, what: 'Garis layar perahu berubah' },
      { x: 236, y: 140, r: 34, what: 'Seekor burung hilang' },
      { x: 486, y: 462, r: 36, what: 'Pelampung berganti warna' },
      { x: 114, y: 288, r: 42, what: 'Atap rumah nelayan berubah' },
    ],
  },
  {
    id: 'gondola',
    name: 'Level 2 · Kereta Gantung Salju',
    short: 'GONDOLA SALJU',
    seconds: 140,
    accent: '#4db8e8',
    diffs: [
      { x: 222, y: 168, r: 42, what: 'Gondola kiri berganti warna' },
      { x: 416, y: 212, r: 42, what: 'Gondola kanan berganti warna' },
      { x: 502, y: 416, r: 38, what: 'Syal manusia salju berubah' },
      { x: 126, y: 372, r: 42, what: 'Satu pohon pinus hilang' },
      { x: 63, y: 405, r: 34, what: 'Jendela kabin padam' },
      { x: 334, y: 92, r: 34, what: 'Bendera puncak berubah' },
      { x: 524, y: 66, r: 40, what: 'Matahari menyusut' },
      { x: 150, y: 62, r: 50, what: 'Satu awan hilang' },
    ],
  },
  {
    id: 'oasis',
    name: 'Level 3 · Oasis Senja',
    short: 'OASIS SENJA',
    seconds: 130,
    accent: '#ffb84d',
    diffs: [
      { x: 410, y: 378, r: 44, what: 'Selimut unta berganti warna' },
      { x: 148, y: 222, r: 40, what: 'Kelapa hilang dari pohon' },
      { x: 112, y: 394, r: 46, what: 'Garis tenda berubah' },
      { x: 318, y: 376, r: 38, what: 'Lentera padam' },
      { x: 482, y: 86, r: 44, what: 'Matahari menyusut' },
      { x: 252, y: 116, r: 34, what: 'Seekor burung hilang' },
      { x: 200, y: 452, r: 36, what: 'Kendi berganti warna' },
      { x: 336, y: 464, r: 38, what: 'Bunga kolam hilang' },
    ],
  },
];
