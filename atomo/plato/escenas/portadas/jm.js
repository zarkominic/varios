// EP35 · el tablero de Jumanji, abierto y encendido, y la selva que sale de él
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { selva } from '/atomo/plato/escenas/jm-comun.js';
import { PIEZAS_JM as P } from '/atomo/plato/kits/pixel-chibi.js';
export default (R, t) => {
  fondoZoom(R, () => selva(R, t, { encuadre: 'claro' }), { cx: 160, cy: 80, s: 1.5, tinte: '#042a18', f: 0.4, oscuro: 0.3 });
  rayos(R, 206, 130, '#d8ff8a', 0.6, 18, 0.02); halo(R, 206, 120, 120, 90, '#f0ffb0', 0.6);
  pieza(R, () => P.tablero(R, 160, 120, { s: 2, abierto: true, t }), [100, 40, 220, 130], 86, 0, 2, { canto: '#fffbd0' });
  grande(R, EL.judyJM, 14, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#f4ffd0', luz: '#e8ff9a', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 175, cy: 100, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
