// EP29 · el mapa de Piri Reis esconde a Colón: asoma por el roto del pergamino
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { mar } from '/atomo/plato/escenas/pr-comun.js';
export default (R, t) => {
  fondoZoom(R, () => mar(R, t, { encuadre: 'costa' }), { cx: 160, cy: 90, s: 1.4, tinte: '#06203a', f: 0.5, oscuro: 0.35 });
  halo(R, 206, 90, 140, 110, '#ffd890', 0.55); const k = hx('#2a1608');
  conCanto(R, () => { for (let y = 2; y < 178; y++) { const a = 104 + Math.round(Math.sin(y * 0.21) * 2 + Math.sin(y * 0.07) * 3), b = 314 + Math.round(Math.sin(y * 0.17 + 2) * 2); for (let x = a; x <= b; x++) { const costaI = 138 + Math.sin(y * 0.06) * 12 + Math.sin(y * 0.19) * 5 + (y > 120 ? (y - 120) * 0.9 : 0), costaD = 300 - Math.sin(y * 0.05 + 1) * 10 - Math.sin(y * 0.23) * 3; const tierra = x < costaI || x > costaD, or = Math.abs(x - costaI) < 1.6 || Math.abs(x - costaD) < 1.6, n = azar2(x >> 1, y >> 1);
      R.pset(x, y, x === a || x === b ? k : or ? hx('#5a2e14') : tierra ? hx(n > 0.9 ? '#c08a48' : '#d8a860') : hx(n > 0.94 ? '#d8c090' : x < a + 5 || x > b - 5 ? '#dcc08c' : '#f2dcaa')); } }
    for (const [cx, cy] of [[172, 34], [268, 150]]) for (let i = 0; i < 16; i++) { const an = i * 0.3927; for (let r = 0; r < 60; r++) { const x = Math.round(cx + Math.cos(an) * r), y = Math.round(cy + Math.sin(an) * r); if (x > 108 && x < 310 && y > 4 && y < 176 && r % 2) R.pset(x, y, hx('#c07a4a')); } R.disco(cx, cy, 9, k); R.disco(cx, cy, 7, hx('#d83a3a')); R.disco(cx, cy, 3, hx('#fff0c0')); } }, { canto: '#fff4d0' });
  // el roto, oscuro, y Colón dentro
  const cx = 226, cy = 92, M = R.nuevo(); const radio = (an) => 58 + Math.sin(an * 7) * 5 + Math.sin(an * 13 + 1) * 4; M.set(R.buf);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hx('#3a2468'), hx('#0a0618'), Math.min(1, Math.hypot(x - cx, y - cy) / 66)));
  halo(R, cx, cy, 50, 50, '#ffd070', 0.5); grande(R, EL.colon, 181, 194, t, { dir: -1, sorpresa: true }, 6, { canto: '#ffe6b0', luz: '#ffd070', dirLuz: -1, f: 0.25 });
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - cx, (y - cy) * 0.86), r = radio(Math.atan2(y - cy, x - cx)); if (d > r) R.buf[y * 320 + x] = d < r + 5 ? hx(d < r + 1.5 ? '#6a4420' : '#fff6da') : M[y * 320 + x]; }
  grande(R, EL.piri, 4, 210, t, { dir: 1, sorpresa: true }, 6, { canto: '#ffe6b0', luz: '#ffe0a0', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
