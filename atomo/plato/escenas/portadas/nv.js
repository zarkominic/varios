// EP22 · la Navidad fue ilegal: Papá Noel, entre rejas
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { siglo17 } from '/atomo/plato/escenas/nv-comun.js';
export default (R, t) => {
  const k = hx('#0c0c14');
  // la celda: sillares fríos y una ventana con nieve
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 18), X = x + (f % 2) * 16, j = y % 18 === 0 || X % 32 === 0; R.pset(x, y, j ? hx('#141826') : mez(hx('#3a4460'), hx('#232a40'), ((X >> 5) * 7 + f * 3) % 5 / 5)); }
  halo(R, 128, 70, 130, 110, '#ffc870', 0.6);
  grande(R, EL.santa, 66, 212, t, { dir: 1, triste: true }, 7, { canto: '#ffe6c0', luz: '#ffd890', dirLuz: -1, f: 0.2 });
  // los barrotes, con el brillo del farol
  for (const x of [8, 50, 92, 176, 218]) for (let y = 0; y < 180; y++) for (let i = 0; i < 11; i++) R.pset(x + i, y, i === 0 || i === 10 ? k : hx(i < 3 ? '#c8d0e0' : i < 6 ? '#8490a8' : '#4a546c'));
  for (const y of [18, 158]) for (let x = 0; x < 232; x++) for (let j = 0; j < 9; j++) R.pset(x, y + j, j === 0 || j === 8 ? k : hx(j < 3 ? '#b8c0d4' : j < 5 ? '#74809a' : '#424c64'));
  // el alguacil de 1647, delante, a la derecha
  tinta(R, (x) => x > 226 ? ['#06080f', 0.45] : null);
  halo(R, 276, 110, 60, 80, '#ffb050', 0.4);
  grande(R, EL.puritano, 234, 212, t, { dir: -1, enfado: true }, 6, { canto: '#ffdca0', luz: '#ffc070', dirLuz: -1, f: 0.25 });
  for (let i = 0; i < 46; i++) { const v = Math.sin(i * 91.7) * 9999, u = Math.sin(i * 37.1) * 9999; R.disco(Math.floor((v - Math.floor(v)) * 320), Math.floor((u - Math.floor(u)) * 180), i % 3 ? 1 : 2, hx('#eef4ff')); }
  grado(R, { cx: 160, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
