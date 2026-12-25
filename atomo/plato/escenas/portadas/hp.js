// EP21 · lo que las películas cortaron del libro: Peeves, recortado con su línea de puntos
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { hogwarts } from '/atomo/plato/escenas/hp-comun.js';
export default (R, t) => {
  fondoZoom(R, () => { try { hogwarts(R, t, { encuadre: 'pasillo' }); } catch (e) { R.rect(0, 0, 319, 179, hx('#2a2040')); } }, { cx: 160, cy: 80, s: 1.4, tinte: '#1a1048', f: 0.45, oscuro: 0.3 });
  halo(R, 226, 90, 110, 100, '#ffe9a0', 0.6);
  // el hueco de papel del que lo recortaron
  conCanto(R, () => { for (let y = 8; y < 176; y++) for (let x = 156; x < 304; x++) R.pset(x, y, hx((x + y * 3) % 23 === 0 ? '#efe2bc' : '#fff6da')); }, { canto: '#8a7450' });
  for (let i = 0; i < 620; i++) { const p = i < 148 ? [156 + i, 8] : i < 316 ? [303, 8 + i - 148] : i < 464 ? [303 - (i - 316), 175] : [156, Math.max(8, 175 - (i - 464))]; if (Math.floor(i / 9) % 2) R.rect(p[0] - 1, p[1] - 1, p[0] + 1, p[1] + 1, hx('#e02838')); }
  grande(R, EL.peeves, 180, 196, t, { dir: -1, sonrisa: true, brazos: true }, 6, { canto: '#ffffff', grosor: 3, luz: '#ffffff', dirLuz: -1, f: 0.1 });
  // las tijeras, enormes, que lo cortan
  { const k = hx('#141424'), M = hx('#d8e4f4'), S = hx('#8a9ab8'), r = hx('#e02838'); const hoja = (P, Q) => { R.poligono(P, k); R.poligono(Q, M); };
    conCanto(R, () => { hoja([[118, 22], [186, 6], [190, 12], [124, 40]], [[121, 25], [184, 9], [186, 12], [125, 36]]); hoja([[118, 28], [186, 42], [184, 49], [118, 40]], [[121, 30], [183, 44], [182, 46], [122, 37]]); R.linea(124, 34, 184, 46, S); for (const y of [12, 50]) { R.disco(106, y, 16, k); R.disco(106, y, 14, r); R.disco(106, y, 8, k); R.disco(106, y, 7, hx('#2a2350')); } R.disco(130, 31, 4, k); R.disco(130, 31, 2, hx('#ffffff')); }, { canto: '#ffffff' }); }
  grande(R, EL.harry, 8, 210, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffe9a0', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
