// EP15 · la isla de bosque que se volvió la capital del mundo: el lenape y los rascacielos
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { bahia1524 } from '/atomo/plato/escenas/ny-comun.js';
export default (R, t) => {
  fondoZoom(R, () => bahia1524(R, t, { encuadre: 'estrecho', luz: 'tarde' }), { cx: 100, cy: 90, s: 1.5, tinte: '#ff9a50', f: 0.15, oscuro: 0.1 });
  tinta(R, (x) => x > 130 ? ['#1a1450', 0.85 * Math.min(1, (x - 130) / 34)] : null);
  halo(R, 226, 150, 130, 110, '#ff9a4a', 0.65);
  const k = hx('#0a0a1c'), h = (a, b) => { const v = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return v - Math.floor(v); };
  const torre = (x, y, w, c, l, s) => { for (let j = y; j < 180; j++) for (let i = x; i < x + w; i++) { const b = i === x || i === x + w - 1 || j === y, u = i - x; R.pset(i, j, b ? k : u % 6 > 1 && u % 6 < 5 && (j - y) % 8 > 2 && (j - y) % 8 < 7 ? (h((u / 6 | 0) + s, ((j - y) / 8 | 0) + s) > 0.42 ? hx(l) : hx('#141a3a')) : hx(u < w * 0.3 ? c[0] : c[1])); } };
  const Z = ['#5a5aa0', '#3a3a78'], Y = ['#4a7ab8', '#2c4e88'], N = ['#b08a5a', '#7a5a40'];
  conCanto(R, () => { torre(146, 104, 28, Z, '#ffd870', 1); torre(290, 84, 30, Z, '#ffd870', 2); torre(168, 66, 32, Y, '#fff0a8', 3); torre(262, 50, 34, Y, '#ffe08a', 4);
    // el rascacielos escalonado de 1931, con su aguja
    torre(196, 88, 70, N, '#fff4b0', 5); torre(206, 54, 50, N, '#fff4b0', 6); torre(215, 32, 32, N, '#fff4b0', 7); R.rect(224, 20, 238, 32, k); R.rect(225, 21, 237, 32, hx('#e8c890')); R.rect(229, 10, 233, 20, k); R.rect(230, 2, 232, 20, hx('#ffffff')); }, { canto: '#ffcf90' });
  // el bosque y la orilla que quedan
  for (let k2 = 0; k2 < 9; k2++) { const x = 100 + k2 * 10, a = 34 - k2 * 2.4; R.poligono([[x - 11, 180], [x, 180 - a - 16], [x + 11, 180]], hx('#0c2418')); R.poligono([[x - 8, 180], [x, 183 - a - 14], [x + 8, 180]], hx(k2 % 2 ? '#2a6a38' : '#358246')); }
  grande(R, EL.lenape, 14, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffc070', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.45 });
};
