// EP49 · el templo de cazadores: el pilar en T con su zorro, enorme
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { recinto } from '/atomo/plato/escenas/gb-comun.js';
export default (R, t) => {
  fondoZoom(R, () => recinto(R, t, { encuadre: 'construccion' }), { cx: 160, cy: 70, s: 1.5, tinte: '#3a1450', f: 0.45, oscuro: 0.25 });
  rayos(R, 214, 80, '#ffb860', 0.45, 16, 0.03); halo(R, 214, 90, 120, 110, '#ffd890', 0.55);
  const k = hx('#1e120c'), P = ['#fff0c8', '#e8c890', '#c49c64', '#96703e', '#684a28'].map(hx), cx = 216;
  const dentro = (x, y) => { const X = Math.abs(x - cx); return y >= 8 && y < 58 ? X <= 82 - (y < 14 ? (14 - y) : 0) - (y > 52 ? (y - 52) : 0) : y >= 58 && X <= 42 + (y > 150 ? 2 : 0); };
  conCanto(R, () => { for (let y = 8; y < 180; y++) for (let x = cx - 84; x <= cx + 84; x++) { if (!dentro(x, y)) continue; const b = !dentro(x - 2, y) || !dentro(x + 2, y) || !dentro(x, y - 2) || (y < 60 && !dentro(x, y + 2)); const u = (x - cx) / (y < 58 ? 82 : 42), n = azar2(x >> 2, y >> 2); R.pset(x, y, b ? k : P[Math.max(0, Math.min(4, Math.floor(1.3 + u * 1.1 + (n > 0.9 ? 1 : n < 0.08 ? -1 : 0) + (y < 14 ? -1 : 0) + (y > 58 && y < 64 ? 1.4 : 0))))]); } }, { canto: '#fff4d8' });
  // el zorro en relieve, y las aves de arriba
  const Z = ['..x.x...............', '..xxx...............', '.xxxxx..............', 'xxxoxxx.............', '.xxxxxxxxxxxxx......', '....xxxxxxxxxxx.....', '....xxxxxxxxxxxxx...', '....xxxxxxxxxxxx.xxx', '....xx.xx..xx.xx..xx', '....xx.xx..xx.xx....', '...xx.xx..xx.xx.....'];
  const pon = (G, X, Y, s) => { for (const [d, c] of [[2, hx('#684a28')], [0, hx('#fff8e0')]]) G.forEach((f, j) => [...f].forEach((q, i) => { if (q !== '.') R.rect(X + i * s + d, Y + j * s + d, X + i * s + s - 1 + d, Y + j * s + s - 1 + d, q === 'o' && !d ? k : c); })); };
  pon(Z, cx - 39, 88, 4); pon(['.xx........', 'xxox.......', '..xx...xx..', '..xxxxxxxx.', '...xxxxxx..', '....x.x....', '....x.x....', '...xx.xx...'], cx - 66, 20, 4); pon(['.xx........', 'xxox.......', '..xx...xx..', '..xxxxxxxx.', '...xxxxxx..', '....x.x....', '....x.x....', '...xx.xx...'], cx + 14, 20, 4);
  grande(R, EL.cazadorGB, 8, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffc070', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
