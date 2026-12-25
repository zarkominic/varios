// EP43 · el ganador se rompió: el campeón y lo que quedó de él
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { arena50, distrito } from '/atomo/plato/escenas/hm-comun.js';
export default (R, t) => {
  const M = R.nuevo();
  // después: gris, frío, la lluvia y la corona en el suelo
  fondoZoom(R, () => distrito(R, t, { encuadre: 'calle' }), { cx: 200, cy: 90, s: 1.6, tinte: '#1a2a44', f: 0.6, oscuro: 0.3 });
  halo(R, 246, 80, 90, 100, '#7aa0d0', 0.45);
  for (let i = 0; i < 90; i++) { const a = Math.sin(i * 12.98) * 43758.5, b = Math.sin(i * 78.2) * 12345.6, x = 150 + Math.floor((a - Math.floor(a)) * 170), y = Math.floor((b - Math.floor(b)) * 176); for (let j = 0; j < 7; j++) R.pset(x - (j >> 2), y + j, hx('#6a88b0')); }
  grande(R, EL.haymitchViejo, 196, 210, t, { dir: -1, triste: true }, 7, { canto: '#b8d0f0', luz: '#4a6a9a', dirLuz: 1, f: 0.5 }); M.set(R.buf);
  // antes: oro y confeti
  fondoZoom(R, () => arena50(R, t, { encuadre: 'prado' }), { cx: 100, cy: 90, s: 1.6, tinte: '#ffb020', f: 0.5, oscuro: 0.02 });
  rayos(R, 70, 80, '#fff4b0', 0.6, 18, 0.02);
  grande(R, EL.haymitch, 18, 210, t, { dir: 1, sonrisa: true }, 7, { canto: '#fff6d0', luz: '#ffe080', dirLuz: 1, f: 0.3 });
  const C = ['#ff4a5a', '#ffffff', '#3ab8f0', '#6ae05a'].map(hx); for (let i = 0; i < 60; i++) { const a = Math.sin(i * 12.98) * 43758.5, b = Math.sin(i * 78.2) * 12345.6, x = Math.floor((a - Math.floor(a)) * 170), y = Math.floor((b - Math.floor(b)) * 180); if (x > 16 && x < 128 && y > 20) continue; R.rect(x, y, x + 2, y + 1 + i % 3, C[i % 4]); }
  const cor = (cx, cy, s) => conCanto(R, () => { const P = (x, y, c) => R.rect(cx + x * s, cy + y * s, cx + x * s + s - 1, cy + y * s + s - 1, hx(c));
    for (let x = -7; x <= 6; x++) for (let y = 2; y <= 5; y++) P(x, y, y === 2 || y === 5 || x === -7 || x === 6 ? '#1c1008' : y === 3 ? '#fff4a8' : '#eebc3c');
    for (const c of [-6, -1, 4]) { for (let y = -1; y <= 2; y++) for (let i = -1; i <= 2; i++) if (i === -1 || i === 2 || y === -1) P(c + i, y, '#1c1008'); for (const y of [0, 1, 2]) { P(c, y, '#fff4a8'); P(c + 1, y, '#eebc3c'); } } }, { canto: '#fff8d8' });
  cor(74, 6, 6);
  // la grieta que los separa
  const V = [[0, 176], [26, 160], [48, 178], [76, 154], [104, 174], [130, 152], [156, 168], [180, 150]], B = R.buf;
  for (let y = 0; y < 180; y++) { let k = 0; while (V[k + 1][0] <= y && k < V.length - 2) k++; const u = (y - V[k][0]) / (V[k + 1][0] - V[k][0]), c = Math.round(V[k][1] + (V[k + 1][1] - V[k][1]) * u); for (let x = c; x < 320; x++) B[y * 320 + x] = M[y * 320 + x]; for (let i = -4; i <= 4; i++) R.pset(c + i, y, hx(Math.abs(i) > 2 ? '#120c14' : '#ffffff')); }
  grado(R, { cx: 160, cy: 92, rx: 220, ry: 138, desde: 0.7, max: 0.5 });
};
