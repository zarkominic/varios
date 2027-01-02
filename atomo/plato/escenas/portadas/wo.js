// EP37 · la señal Wow!: el papel, enorme, con el círculo rojo
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { oreja } from '/atomo/plato/escenas/wo-comun.js';
export default (R, t) => {
  fondoZoom(R, () => oreja(R, t, { encuadre: 'campo', luz: 'noche' }), { cx: 120, cy: 70, s: 1.4, tinte: '#0a1a4a', f: 0.35, oscuro: 0.25 });
  halo(R, 214, 90, 130, 100, '#bfe0ff', 0.5);
  // la hoja de 1977: columnas de cifras flojas y, en una, la secuencia real 6EQUJ5 dentro del círculo, con el «Wow!» a mano
  conCanto(R, () => { for (let y = 0; y < 180; y++) for (let x = 122; x < 312; x++) R.pset(x, y, hx(x === 122 || x === 311 ? '#5a6a70' : x < 134 || x > 299 ? (Math.hypot(x < 134 ? x - 128 : x - 305, (y % 20) - 10) < 3.4 ? '#22303c' : '#f4f2e6') : Math.floor(y / 30) % 2 ? '#d4ecd8' : '#fbfaf0'));
    const D = ['1', '2', '1', '3', '1', '1', '4', '2', '1']; for (let f = 0; f < 6; f++) for (let c = 0; c < 2; c++) letras(R, D[(f * 5 + c * 3) % 9], 262 + c * 20, 8 + f * 29, 3, '#9aa8a8');
    ['6', 'E', 'Q', 'U', 'J', '5'].forEach((l, f) => letras(R, l, l === 'Q' ? 221 : 223, 17 + f * 25, 4, '#1c2030')); }, { canto: '#ffffff' });
  const ROJ = hx('#e01830'), tr = (P, g) => { for (let k = 0; k < P.length - 1; k++) { const [a, b] = P[k], [c, d] = P[k + 1], n = Math.hypot(c - a, d - b) * 2; for (let i = 0; i <= n; i++) R.disco(Math.round(a + (c - a) * i / n), Math.round(b + (d - b) * i / n), g, ROJ); } };
  { const E = []; for (let a = -1.9; a < 4.7; a += 0.06) E.push([229 + Math.cos(a) * (21 + a * 0.5), 88 + Math.sin(a) * 86]); tr(E, 2); }
  tr([[126, 62], [134, 98], [143, 76], [151, 98], [160, 58]], 3); { const E = []; for (let a = 0; a < 6.4; a += 0.1) E.push([168 + Math.cos(a) * 7, 90 + Math.sin(a) * 9]); tr(E, 3); } tr([[179, 80], [183, 98], [188, 84], [193, 98], [198, 78]], 3); tr([[205, 58], [203, 86]], 3); R.disco(202, 98, 3, ROJ);
  grande(R, EL.ehmanWO, 6, 210, t, { dir: 1, sorpresa: true }, 7, { canto: '#d8ecff', luz: '#ffffff', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
