// EP41 · Doom, entre el Hulk que se llevó y la Bruja Escarlata que despertó
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { wundagore } from '/atomo/plato/escenas/dd-comun.js';
export default (R, t) => {
  fondoZoom(R, () => wundagore(R, t, { encuadre: 'ruinas', verde: 1, levanta: 1 }), { cx: 160, cy: 70, s: 1.5, tinte: '#140828', f: 0.45, oscuro: 0.3 });
  tinta(R, (x) => x < 130 ? ['#1a8a3a', 0.4 * (1 - x / 130)] : x > 190 ? ['#b80a30', 0.55 * (x - 190) / 130] : null);
  rayos(R, 160, 70, '#8affb0', 0.4, 16, 0.03);
  halo(R, 160, 70, 90, 90, '#c8ffd8', 0.5);
  grande(R, EL.hulk, 14, 200, t, { dir: 1, enfado: true }, 5, { canto: '#c8ffa0', luz: '#d8ffb0', dirLuz: 1, f: 0.25 });
  grande(R, EL.wandaDD, 230, 196, t, { dir: -1 }, 6, { canto: '#ffb0c0', luz: '#ff5070', dirLuz: -1, f: 0.35 });
  grande(R, EL.doom, 106, 200, t, { dir: 1 }, 7, { canto: '#f0fff4', luz: '#d8ffe0', dirLuz: 1, f: 0.2 });
  grado(R, { cx: 160, cy: 92, rx: 220, ry: 138, desde: 0.7, max: 0.5 });
};
