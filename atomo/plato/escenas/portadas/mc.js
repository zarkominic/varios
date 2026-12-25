// EP38 · el barco que navegaba solo: el Mary Celeste, enorme, y nadie al timón
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { mar } from '/atomo/plato/escenas/mc-comun.js';
export default (R, t) => {
  fondoZoom(R, () => mar(R, t, { encuadre: 'alta', luz: 'gris', velas: 'pocas', bandazo: 0.5 }), { cx: 150, cy: 92, s: 1.75, tinte: '#24485a', f: 0.12, oscuro: 0.05 });
  halo(R, 60, 110, 80, 80, '#0a1420', 0.45);
  grande(R, EL.deveauMC, 12, 210, t, { dir: 1, sorpresa: true }, 7, { canto: '#f0f8ff', luz: '#d8f0ff', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 180, cy: 86, rx: 205, ry: 128, desde: 0.6, max: 0.7 });
};
