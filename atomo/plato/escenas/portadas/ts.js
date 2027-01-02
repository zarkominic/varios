// EP27 · el juego que escapó de la URSS: las piezas caen sobre Moscú y su creador las mira
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { moscu } from '/atomo/plato/escenas/ts-comun.js';
export default (R, t) => {
  fondoZoom(R, () => moscu(R, t, { encuadre: 'plaza' }), { cx: 150, cy: 70, s: 1.3, tinte: '#5a0a1c', f: 0.5, oscuro: 0.2 });
  halo(R, 210, 60, 130, 110, '#ff9a4a', 0.4);
  const C = { I: ['#c8fcff', '#3ad0f0', '#1a88b0'], O: ['#fff6a8', '#f8d030', '#b88a10'], T: ['#f0b8ff', '#b850e0', '#702898'], L: ['#ffd8a0', '#f89030', '#a85410'], S: ['#c8ffb0', '#58d040', '#2c8020'], Z: ['#ffb8b0', '#f04848', '#9c1c28'], J: ['#b8c8ff', '#4868f0', '#2438a0'] };
  const F = { I: [[0, 0], [0, 1], [0, 2], [0, 3]], O: [[0, 0], [1, 0], [0, 1], [1, 1]], T: [[0, 0], [1, 0], [2, 0], [1, 1]], L: [[0, 0], [0, 1], [0, 2], [1, 2]], S: [[1, 0], [2, 0], [0, 1], [1, 1]], Z: [[0, 0], [1, 0], [1, 1], [2, 1]], J: [[1, 0], [1, 1], [1, 2], [0, 2]] };
  const p = (l, x, y, s = 23) => conCanto(R, () => { for (const [i, j] of F[l]) bloque(R, x + i * s, y + j * s, s, C[l]); }, { canto: '#fff6e0' });
  // la pila de abajo, con un hueco para la pieza que cae
  p('L', 136, 111); p('O', 182, 134); p('Z', 251, 134); p('J', 274, 88);
  // la que cae, con su estela
  for (const x of [228, 251]) for (let y = 0; y < 42; y++) for (let i = 2; i < 21; i++) R.pset(x + i, y, mez(R.pget(x + i, y), hx('#c8fcff'), 0.5 * y / 42));
  p('T', 182, 34); p('I', 228, 42);
  grande(R, EL.pazhitnov, 18, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe0b0', luz: '#8af0ff', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
