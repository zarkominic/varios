// EP51 · Dune, partes uno y dos: Paul, el gusano enorme y las dos lunas
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { planeta } from '/atomo/plato/escenas/pa-comun.js';
export default (R, t) => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const u = y / 130 + ((x * 5 + y * 3) % 8) / 120; R.pset(x, y, azar2(x, y) > 0.995 && y < 90 ? hx('#ffffff') : mez(hx('#0c1440'), hx('#8a2a5a'), Math.min(1, u))); }
  bola(R, 290, 26, 18, ['#ffffff', '#e8ecff', '#b0b8e0', '#7078a8']); bola(R, 136, 24, 11, ['#fff0d0', '#f0c890', '#b88858', '#7a5438']);
  halo(R, 214, 100, 130, 100, '#ff9a4a', 0.6);
  for (let x = 0; x < 320; x++) { const y0 = 136 + Math.round(Math.sin(x * 0.022 + 1) * 12); for (let y = y0; y < 180; y++) R.pset(x, y, hx(y < y0 + 2 ? '#ffc070' : (x + y * 3) % 19 < 2 ? '#a8582c' : '#c8743a')); }
  gusanoArena(R, 214, 88, 62);
  for (let i = 0; i < 460; i++) { const x = Math.round(118 + azar2(i, 1) * 202), y = Math.round(179 - azar2(i, 2) ** 2 * 36); R.rect(x, y, x + (i % 3), y + (i % 2), hx(i % 4 ? '#e8a058' : '#ffd898')); }
  grande(R, EL.paul, 6, 212, t, { dir: 1, enfado: true }, 8, { canto: '#ffe6b0', luz: '#ff9a50', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
