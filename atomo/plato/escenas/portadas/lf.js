// EP42 · los caimanes de Florida: uno enorme entra en la tienda
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { tienda, a_caiman } from '/atomo/plato/escenas/lf-comun.js';
export default (R, t) => {
  fondoZoom(R, () => tienda(R, t, { encuadre: 'tienda', puerta: 1 }), { cx: 170, cy: 90, s: 1.3, tinte: '#3a0a5a', f: 0.35, oscuro: 0.3 });
  halo(R, 90, 90, 120, 80, '#ff5ac8', 0.45); halo(R, 270, 90, 80, 90, '#5ae8ff', 0.45);
  conCanto(R, () => a_caiman(R, 66, 178, t, { dir: 1, anda: 0, boca: 1, s: 11.5 }), { canto: '#ffd0f0' });
  grande(R, EL.dependienteLF, 218, 206, t, { dir: -1, sorpresa: true, brazos: true }, 6, { canto: '#d8fbff', luz: '#ff7ad8', dirLuz: -1, f: 0.25 });
  grado(R, { cx: 160, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
