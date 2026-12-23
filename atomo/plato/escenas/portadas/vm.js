// EP25 · el libro que nadie puede leer: abierto, enorme, con su planta imposible
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { biblioteca } from '/atomo/plato/escenas/vm-comun.js';
export default (R, t) => {
  fondoZoom(R, () => biblioteca(R, t, { encuadre: 'biblioteca', brilla: 0 }), { cx: 160, cy: 70, s: 1.5, tinte: '#1c0c30', f: 0.4, oscuro: 0.35 });
  rayos(R, 210, 60, '#ffe08a', 0.5, 18, 0.03); halo(R, 210, 90, 130, 100, '#ffe9a0', 0.65);
  const k = hx('#2a1608'), h = (a, b) => { const v = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return v - Math.floor(v); };
  conCanto(R, () => { R.poligono([[108, 34], [208, 44], [312, 34], [316, 172], [208, 180], [104, 172]], k); R.poligono([[111, 38], [208, 48], [309, 38], [312, 168], [208, 176], [108, 168]], hx('#7a3c1c'));
    for (let x = 114; x <= 306; x++) { const u = Math.abs(x - 209) / 96, c = Math.round(Math.sin(u * 3.14) * -7), y0 = 32 + c + Math.round((1 - u) * 6), y1 = 162 + c + Math.round((1 - u) * 8); for (let y = y0; y <= y1; y++) R.pset(x, y, x === 114 || x === 306 || y === y0 || y === y1 ? k : hx(u < 0.05 ? '#a8885a' : u < 0.12 ? '#dcc08c' : h(x >> 1, y >> 1) > 0.96 ? '#e0c890' : u > 0.95 ? '#dcc696' : '#fbeec4')); } }, { canto: '#fff8d8' });
  // la planta: raíz de cabezas, tallo doble, hojas y dos flores que no existen
  const V = hx('#2e7a34'), VL = hx('#58b048'), AZ = hx('#2a5ac8'), AL = hx('#7ab0ff'), RO = hx('#a8502a');
  for (let y = 62; y < 140; y++) { const a = Math.round(Math.sin(y * 0.09) * 9); for (let i = -2; i <= 2; i++) { R.pset(162 + a + i, y, i < 0 ? VL : V); R.pset(162 - a + i, y, i < 0 ? VL : V); } }
  for (const [x, y, d] of [[176, 84, 1], [148, 96, -1], [176, 116, 1], [146, 124, -1]]) { R.poligono([[x, y], [x + d * 13, y - 13], [x + d * 27, y - 3], [x + d * 13, y + 7]], k); R.poligono([[x + d, y], [x + d * 13, y - 10], [x + d * 24, y - 3], [x + d * 13, y + 4]], VL); R.linea(x, y, x + d * 22, y - 3, V); }
  for (const [x, y, r] of [[162, 54, 16], [136, 72, 9], [190, 66, 9]]) { for (let i = 0; i < 9; i++) { const a = i * 0.698; R.disco(Math.round(x + Math.cos(a) * r * 0.75), Math.round(y + Math.sin(a) * r * 0.75), Math.round(r * 0.36), i % 2 ? AZ : AL); } R.disco(x, y, Math.round(r * 0.42), k); R.disco(x, y, Math.round(r * 0.34), hx('#f0c030')); }
  for (const x of [146, 162, 178]) { R.linea(162, 138, x, 150, RO); R.disco(x, 152, 6, k); R.disco(x, 152, 4, RO); }
  // las líneas de letra que nadie entiende
  for (let f = 0; f < 9; f++) { let x = 222; const y = 48 + f * 12 - Math.round(Math.sin((x - 209) / 96 * 3.14) * 2); while (x < 292) { const c = h(x, f); const T = hx('#4a2814'); R.rect(x, y, x + 1, y + 5, T); if (c < 0.3) { R.rect(x, y, x + 5, y + 1, T); R.rect(x + 4, y, x + 5, y + 5, T); } else if (c < 0.6) { R.rect(x, y - 4, x + 4, y - 3, T); R.rect(x + 4, y - 4, x + 5, y + 1, T); R.rect(x, y - 4, x + 1, y + 5, T); } else if (c < 0.8) { R.rect(x + 2, y + 2, x + 4, y + 3, T); R.rect(x + 4, y + 3, x + 5, y + 8, T); } else x += 3; x += 8; } }
  grande(R, EL.bibliotecaria, 6, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#fff0c0', luz: '#ffe08a', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.68, max: 0.55 });
};
