// EP13 · el pase en espiral: el balón, enorme, girando hacia ti
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { estadioHoy } from '/atomo/plato/escenas/fa-comun.js';
export default (R, t) => {
  fondoZoom(R, () => estadioHoy(R, t, { encuadre: 'noche' }), { cx: 160, cy: 80, s: 1.3, tinte: '#0a2a5a', f: 0.35, oscuro: 0.3 });
  const cx = 208, cy = 74, a = -0.5, ca = Math.cos(a), sa = Math.sin(a), A = ['#f8b070', '#d87838', '#b0521e', '#7c3414', '#4c1e0e'].map(hx), k = hx('#200a06');
  halo(R, cx, cy, 130, 100, '#ffffff', 0.5);
  // la espiral de aire que deja
  for (let u = -190; u < 110; u += 0.4) { const v = Math.sin(u * 0.085) * (56 + u * 0.06), d = Math.cos(u * 0.085) > 0; const x = Math.round(cx + u * ca - v * sa), y = Math.round(cy + u * sa + v * ca); if (!d) for (let i = 0; i < 4; i++) R.pset(x + i, y, hx('#5ab0f0')); }
  conCanto(R, () => { for (let y = 0; y < 180; y++) for (let x = 90; x < 320; x++) { const X = (x - cx) * ca + (y - cy) * sa, Y = -(x - cx) * sa + (y - cy) * ca, r = 46 * (1 - (X / 88) ** 2); if (Math.abs(X) > 88 || Math.abs(Y) > r) continue; const v = Y / Math.max(1, r), l = Math.hypot(v + 0.45, X / 150 + 0.2);
      const raya = Math.abs(Math.abs(X) - 56) < 6 - 0; const c = Math.abs(Y) > r - 2 ? k : raya ? hx(l < 0.7 ? '#ffffff' : l < 1.1 ? '#d8dce8' : '#9098b0') : A[Math.max(0, Math.min(4, Math.floor(l * 3.4 + (((x * 7 + y * 5) % 11) < 2 ? 0.45 : 0))))]; R.pset(x, y, c); }
    const q = (X, Y) => [Math.round(cx + X * ca - Y * sa), Math.round(cy + X * sa + Y * ca)]; for (let X = -32; X <= 32; X += 0.4) for (let g = -2; g <= 2; g++) { const [x, y] = q(X, -14 + g + X * X * 0.003); R.pset(x, y, hx('#ffffff')); } for (let i = -3; i <= 3; i++) for (let Y = -9; Y <= 9; Y += 0.4) for (let g = 0; g < 4; g++) { const [x, y] = q(i * 10 + g, -14 + Y); R.pset(x, y, hx('#ffffff')); } }, { canto: '#fff4d8' });
  for (let u = -190; u < 110; u += 0.4) { const v = Math.sin(u * 0.085) * (56 + u * 0.06), d = Math.cos(u * 0.085) > 0; const x = Math.round(cx + u * ca - v * sa), y = Math.round(cy + u * sa + v * ca); if (d) for (let i = 0; i < 5; i++) R.pset(x + i, y, hx('#c8f0ff')); }
  grande(R, EL.receptor, 14, 208, t, { dir: 1, sorpresa: true, brazos: true }, 6, { canto: '#e0f4ff', luz: '#ffffff', dirLuz: 1, f: 0.25 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
