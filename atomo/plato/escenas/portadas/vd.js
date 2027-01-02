// EP45 · Doom solo quería recuperar a su madre
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { latveria } from '/atomo/plato/escenas/vd-comun.js';
export default (R, t) => {
  fondoZoom(R, () => latveria(R, t, { encuadre: 'tormenta', antorchas: 0.6 }), { cx: 180, cy: 70, s: 1.5, tinte: '#04140e', f: 0.45, oscuro: 0.35 });
  rayos(R, 246, 84, '#7affb0', 0.35, 14, 0.04);
  halo(R, 246, 90, 90, 100, '#8affc0', 0.75);
  // la madre, un recuerdo de luz
  grande(R, EL.cynthiaVD, 200, 196, t, { dir: -1, sonrisa: true }, 6, { canto: '#f0fff8', luz: '#b8ffe0', dirLuz: 1, f: 0.2, alfa: 0.88 });
  for (let y = 120; y < 180; y++) for (let x = 190; x < 310; x++) if (((x * 5 + y * 3) % 7) / 7 < (y - 120) / 60) R.buf[y * 320 + x] = mez(R.buf[y * 320 + x], hx('#5ae8a0'), 0.45);
  chispas(R, 246, 90, 70, 80, '#c8ffe0', 34, 7);
  grande(R, EL.doom, 22, 218, t, { dir: 1 }, 8, { canto: '#c8ffd8', luz: '#b8ffd0', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 165, cy: 92, rx: 215, ry: 135, desde: 0.68, max: 0.55 });
};
