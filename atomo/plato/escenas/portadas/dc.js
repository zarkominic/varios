// EP24 · Estados Unidos planeó una bomba en la Luna: el destello en la Luna, enorme
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
export default (R, t) => {
  const h = (a, b) => { const v = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return v - Math.floor(v); };
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 206, y - 90) / 240; R.pset(x, y, h(x, y) > 0.994 ? hx('#ffffff') : mez(hx('#1c2a5a'), hx('#050714'), Math.min(1, d + ((x * 5 + y * 3) % 8) / 90))); }
  const cx = 206, cy = 104, r = 84, L = ['#ffffff', '#e8ecf4', '#c4ccdc', '#98a2b8', '#687288', '#3e465c'].map(hx), k = hx('#10142a');
  halo(R, cx, cy, 130, 120, '#8ab0ff', 0.5);
  const C = []; for (let i = 0; i < 26; i++) C.push([h(i, 1) * 2 - 1, h(i, 2) * 2 - 1, 0.04 + h(i, 3) * 0.12]);
  conCanto(R, () => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d > r) continue; let l = Math.hypot(x + r * 0.1, y + r * 0.55) / (r * 1.7) * 5; for (const [a, b, q] of C) { const e = Math.hypot(x / r - a, y / r - b); if (e < q) l += 1; else if (e < q + 0.03) l -= 0.9; } R.pset(cx + x, cy + y, d > r - 1.5 ? k : L[Math.max(0, Math.min(5, Math.floor(l + ((x + y) % 2 ? 0.2 : 0))))]); } }, { canto: '#dce8ff' });
  // el destello, en el borde de la Luna: solo luz y polvo
  const ex = 236, ey = 26; rayos(R, ex, ey, '#ffb040', 0.75, 14, 0.06, 130); halo(R, ex, ey, 90, 70, '#ff8a20', 0.85); halo(R, ex, ey, 54, 42, '#ffe060', 0.95);
  for (let i = 0; i < 16; i++) { const a = i * 0.3927 + 0.1, l = i % 2 ? 30 : 48; R.poligono([[ex + Math.cos(a - 0.16) * 13, ey + Math.sin(a - 0.16) * 13], [ex + Math.cos(a) * l, ey + Math.sin(a) * l], [ex + Math.cos(a + 0.16) * 13, ey + Math.sin(a + 0.16) * 13]], hx('#fff2a0')); }
  R.disco(ex, ey, 20, hx('#fff2a0')); R.disco(ex, ey, 15, hx('#ffffff'));
  for (let i = 0; i < 50; i++) { const a = h(i, 7) * 6.28, d = 44 + h(i, 8) * 44; R.rect(Math.round(ex + Math.cos(a) * d), Math.round(ey + Math.sin(a) * d * 0.8), Math.round(ex + Math.cos(a) * d) + i % 3, Math.round(ey + Math.sin(a) * d * 0.8) + i % 3, hx(i % 3 ? '#e8ecf4' : '#ffb040')); }
  grande(R, EL.reiffel, 14, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffb050', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 86, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
