// EP44 · el héroe es el villano: la misma cara, media de oro y media de guerra
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { planeta } from '/atomo/plato/escenas/pa-comun.js';
export default (R, t) => {
  fondoZoom(R, () => planeta(R, t, { encuadre: 'desierto', hora: 'ocaso', t0: 0 }), { cx: 160, cy: 80, s: 1.5, tinte: '#ff9a40', f: 0.15, oscuro: 0.12 });
  tinta(R, (x, y) => x > 164 ? ['#6a0410', 0.72] : null);
  rayos(R, 164, 70, '#ffd070', 0.45, 18, 0.02);
  tinta(R, (x, y) => x > 164 ? ['#8a0614', 0.45] : null);
  // los estandartes de la guerra, detrás, a la derecha
  for (const [x, y] of [[238, 58], [270, 30], [302, 66]]) { R.rect(x - 1, y - 6, x + 1, 179, hx('#1c0608')); for (let j = 0; j < 46; j++) { const o = Math.round(Math.sin(j * 0.2) * 2), L = 24 - (j > 32 ? 0 : 0); for (let i = 0; i < L; i++) if (j < 34 + Math.abs(i - 12)) R.pset(x + 2 + i + o, y + j, hx(j < 3 ? '#ffe080' : Math.hypot(i - 12, j - 16) < 6 ? '#ffc040' : i < 3 ? '#ff4a58' : '#e01830')); } }
  halo(R, 110, 80, 70, 80, '#fff0b0', 0.6);
  grande(R, EL.paulEmperador, 104, 236, t, { dir: 1, enfado: true }, 8, { canto: '#fff0c0' });
  // la corona
  const P = (x, y, c) => R.rect(164 + x * 5, 14 + y * 5, 164 + x * 5 + 4, 14 + y * 5 + 4, hx(c));
  for (let x = -7; x <= 6; x++) for (let y = 1; y <= 4; y++) P(x, y, y === 1 || y === 4 || x === -7 || x === 6 ? '#1c1008' : y === 2 ? '#fff0a0' : '#e8b840');
  for (const c of [-6, -1, 4]) { for (let y = -2; y <= 1; y++) for (let i = -1; i <= 2; i++) if (i === -1 || i === 2 || y === -2) P(c + i, y, '#1c1008'); for (const y of [-1, 0, 1]) { P(c, y, '#fff0a0'); P(c + 1, y, '#e8b840'); } }
  for (const x of [-4, -1, 2]) P(x, 3, '#d8203a');
  // la mitad derecha, en sombra roja
  tinta(R, (x, y) => x > 164 ? ['#a00818', 0.5] : null);
  for (let y = 0; y < 180; y++) R.pset(164, y, hx('#ffe9b0'));
  // los ojos azules de la especia
  grado(R, { cx: 160, cy: 92, rx: 220, ry: 138, desde: 0.7, max: 0.55 });
};
