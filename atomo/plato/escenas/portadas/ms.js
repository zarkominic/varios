// EP47 · la chica de 18 años y el monstruo que inventó
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { lago } from '/atomo/plato/escenas/ms-comun.js';
export default (R, t) => {
  fondoZoom(R, () => lago(R, t, { encuadre: 'lago', camara: 'ventana', tormenta: 1 }), { cx: 180, cy: 80, s: 1.5, tinte: '#3a2a9a', f: 0.55, oscuro: 0.1 });
  rayos(R, 226, 70, '#8affc8', 0.6, 16, 0.03);
  halo(R, 226, 80, 120, 110, '#a8ffd0', 0.9);
  // los rayos
  const rayo = (P) => { for (const [g, c] of [[4, '#6ab8ff'], [2, '#ffffff']]) for (let k = 0; k < P.length - 1; k++) { const [a, b] = P[k], [d, e] = P[k + 1]; for (let i = 0; i <= 40; i++) R.disco(Math.round(a + (d - a) * i / 40), Math.round(b + (e - b) * i / 40), g, hx(c)); } };
  rayo([[128, 0], [142, 26], [130, 40], [150, 72]]); rayo([[312, 0], [298, 22], [312, 40], [300, 66]]);
  grande(R, EL.criaturaMS, 172, 214, t, { dir: -1 }, 7, { canto: '#d8ffe8', luz: '#c8ffe0', dirLuz: -1, f: 0.45 });
  halo(R, 60, 130, 70, 70, '#ffb050', 0.45);
  grande(R, EL.maryMS, 12, 206, t, { dir: 1, sorpresa: true }, 6, { canto: '#ffe0b0', luz: '#8affd0', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 170, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
