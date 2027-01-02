// EP57 · los misterios de la Atlántida: el templo hundido, enorme, y el buzo que lo encuentra
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { bimini } from '/atomo/plato/escenas/af-comun.js';
export default (R, t) => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hx('#1c9ac0'), hx('#04183c'), Math.min(1, Math.hypot(x - 214, y * 0.95) / 220 + ((x * 5 + y * 3) % 8) / 110)));
  for (let i = 0; i < 6; i++) for (let y = 0; y < 180; y++) { const c = 120 + i * 40 - y * 0.35, w = 5 + y * 0.09; for (let x = Math.round(c - w); x < c + w; x++) if (x >= 0 && x < 320) R.buf[y * 320 + x] = mez(R.buf[y * 320 + x], hx('#c8fff8'), 0.2 * (1 - y / 190)); }
  halo(R, 216, 110, 110, 90, '#ffe08a', 0.65);
  const k = hx('#08202c'), P = ['#fff8d8', '#f0d090', '#c89c5c', '#8a6a48', '#4a4a50'].map(hx), cx = 216;
  conCanto(R, () => { R.poligono([[cx - 96, 58], [cx, 14], [cx + 96, 58]], k); R.poligono([[cx - 88, 55], [cx, 18], [cx + 88, 55]], P[1]); R.poligono([[cx - 66, 52], [cx, 25], [cx + 66, 52]], P[3]); R.rect(cx - 96, 57, cx + 96, 72, k); for (let y = 59; y < 71; y++) for (let x = cx - 94; x <= cx + 94; x++) R.pset(x, y, P[y < 62 ? 0 : (x - cx + 94) % 16 < 7 && y > 63 ? 2 : 1]);
    // el tridente del frontón
    R.rect(cx - 1, 27, cx + 1, 51, P[0]); R.rect(cx - 10, 36, cx + 10, 38, P[0]); for (const d of [-10, 8]) R.rect(cx + d, 30, cx + d + 2, 38, P[0]);
    for (const c of [-78, -40, 40, 78]) { R.rect(cx + c - 14, 72, cx + c + 14, 80, k); R.rect(cx + c - 12, 73, cx + c + 12, 78, P[0]); for (let y = 80; y < 180; y++) for (let x = -10; x <= 10; x++) R.pset(cx + c + x, y, Math.abs(x) === 10 ? k : P[Math.max(0, Math.min(4, Math.floor((x + 10) / 5.4) + (x % 4 === 0 ? 1 : 0)))]); }
    for (let y = 72; y < 180; y++) for (let x = cx - 26; x <= cx + 26; x++) R.pset(x, y, Math.abs(x - cx) > 24 || y < 75 ? k : mez(hx('#fffbe0'), hx('#f0a828'), Math.min(1, Math.hypot((x - cx) / 26, (y - 126) / 60)))); }, { canto: '#fff4c8' });
  // las algas y los corales que lo cubren
  for (let i = 0; i < 24; i++) { const x0 = 104 + i * 9.5, al = 14 + azar2(i, 3) * 26; if (Math.abs(x0 - cx) < 24) continue; for (let j = 0; j < al; j++) { const x = Math.round(x0 + Math.sin(j * 0.2 + i) * 3); R.rect(x, 179 - j, x + 3 - Math.floor(j / al * 2), 179 - j, hx(i % 3 ? '#1c8a6a' : '#e05a7a')); } }
  for (const [x, y, c] of [[132, 100, '#ffb030'], [150, 116, '#ff7a4a'], [296, 92, '#ffb030'], [262, 20, '#ff7a4a'], [140, 30, '#ffd84a']]) { R.poligono([[x - 8, y], [x, y - 5], [x + 6, y], [x, y + 5]], hx(c)); R.poligono([[x + 5, y], [x + 11, y - 5], [x + 11, y + 5]], hx(c)); R.pset(x - 4, y - 1, k); }
  for (let i = 0; i < 26; i++) { const x = Math.floor(azar2(i, 1) * 320), y = Math.floor(azar2(i, 2) * 180), r = 1 + i % 3; R.disco(x, y, r + 1, hx('#c8fff8')); R.disco(x, y, r, hx('#2a9ab8')); }
  grande(R, EL.buzo68AF, 6, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#d8fff8', luz: '#ffe08a', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
