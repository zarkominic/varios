// EP36 · las salas que nadie ha abierto: la puerta sellada, con luz detrás
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { tumba } from '/atomo/plato/escenas/tu-comun.js';
export default (R, t) => {
  fondoZoom(R, () => tumba(R, t, { encuadre: 'pintada', camara: 'pared', luzRasante: 0.4 }), { cx: 160, cy: 90, s: 1.35, tinte: '#2a1408', f: 0.4, oscuro: 0.3 });
  const k = hx('#120a06'), P = ['#e8c088', '#c89a60', '#9a7040', '#6a4a28'].map(hx);
  halo(R, 216, 92, 130, 110, '#ffc850', 0.7);
  conCanto(R, () => {
    // el dintel y las jambas
    for (let y = 8; y < 180; y++) for (let x = 146; x <= 286; x++) { const en = y >= 34 && x >= 166 && x <= 266; if (en) continue; const j = y % 24 === 8 || (y < 34 && (x - 146) % 47 === 0) || x === 146 || x === 286; R.pset(x, y, j ? k : P[y < 11 || x < 149 ? 0 : (x * 3 + y * 5) % 13 < 2 ? 2 : 1]); }
    // el disco alado, de oro y lapislázuli
    for (let x = -46; x <= 46; x++) { const a = Math.abs(x); if (a > 9) R.rect(216 + x, 16 + Math.floor(a / 14), 216 + x, 27 - Math.floor(a / 9), hx(a % 6 < 2 ? '#1c4a9a' : a % 6 < 4 ? '#f0b838' : '#2a8a9a')); } R.disco(216, 21, 9, k); R.disco(216, 21, 7, hx('#ff8a30')); R.disco(214, 19, 3, hx('#ffe0a0'));
    // lo que hay detrás: luz de oro
    for (let y = 34; y < 180; y++) for (let x = 166; x <= 266; x++) { const d = Math.hypot((x - 246) / 40, (y - 100) / 90); R.pset(x, y, mez(hx('#fffbe0'), hx('#f8a820'), Math.min(1, d))); }
  }, { canto: '#ffe9b0' });
  // la losa que se corre hacia la izquierda, con sus sellos
  for (let y = 34; y < 180; y++) for (let x = 166; x <= 222; x++) { const b = x === 222 || x === 166 || y === 34 || (y - 34) % 36 === 0; R.pset(x, y, b ? k : x > 218 ? hx('#ffe0a0') : (x * 7 + y * 3) % 17 < 2 ? P[3] : P[(y - 34) % 36 < 3 ? 1 : 2]); }
  for (const y of [52, 88, 124, 160]) { R.disco(194, y, 13, k); R.disco(194, y, 11, P[1]); R.disco(194, y, 8, P[3]); R.rect(191, y - 5, 197, y + 5, P[0]); R.rect(188, y - 1, 200, y + 1, P[0]); }
  R.poligono([[236, 180], [236, 120], [242, 96], [246, 78], [256, 78], [260, 96], [266, 118], [266, 180]], hx('#7a4a10')); R.poligono([[240, 180], [240, 122], [246, 100], [249, 84], [254, 84], [257, 100], [262, 122], [262, 180]], hx('#a86a18'));
  halo(R, 236, 100, 40, 90, '#fff4b0', 0.45); chispas(R, 246, 100, 20, 60, '#fff0a0', 16, 6);
  grande(R, EL.carterTU, 20, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6a8', luz: '#ffc850', dirLuz: 1, f: 0.5 });
  grado(R, { cx: 190, cy: 92, rx: 210, ry: 132, desde: 0.62, max: 0.65 });
};
