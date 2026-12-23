// EP39 · 115 personas desaparecen y dejan una palabra tallada
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { roanoke } from '/atomo/plato/escenas/rk-comun.js';
export default (R, t) => {
  fondoZoom(R, () => roanoke(R, t, { encuadre: 'fuerte', epoca: 1590 }), { cx: 90, cy: 80, s: 1.5, tinte: '#1c2c38', f: 0.45, oscuro: 0.3 });
  halo(R, 214, 80, 120, 110, '#d8e8f0', 0.35);
  // el tronco, enorme, con su corteza
  const M = ['#c89a68', '#a87848', '#845a34', '#5e3e24', '#3a2616'].map(hx), k = hx('#160c08');
  conCanto(R, () => { for (let y = 0; y < 180; y++) { const a = 122 + Math.round(Math.sin(y * 0.05) * 4), b = 306 + Math.round(Math.sin(y * 0.04 + 1) * 4); for (let x = a; x <= b; x++) { const u = (x - a) / (b - a), v = Math.abs(u - 0.4) * 1.9, g = Math.sin(x * 0.42 + Math.sin(y * 0.05 + x * 0.02) * 2.5) + Math.sin(x * 0.17 + y * 0.03) * 0.6; R.pset(x, y, x === a || x === b ? k : M[Math.max(0, Math.min(4, Math.floor(v * 3 + (g > 1.05 ? 1.6 : g < -1 ? -0.4 : 0.5))))]); } } }, { canto: '#ffe6b8' });
  // la madera pelada donde está la talla
  for (let y = 50; y < 112; y++) for (let x = 128; x < 302; x++) { const e = Math.abs(x - 215) / 87 + (Math.abs(y - 81) / 31) ** 4 * 0.12 + Math.sin(x * 0.4) * 0.012; if (e > 0.99) continue; const g = Math.sin(y * 0.8 + Math.sin(x * 0.05) * 2); R.pset(x, y, hx(e > 0.965 || y === 50 || y === 111 ? '#6a4426' : g > 0.8 ? '#e0b880' : '#f2d2a0')); }
  letras(R, 'CROATOAN', 138, 66, 5, '#2a140a', '#fff0cc');
  grande(R, EL.whiteRK, 14, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#e8f4ff', luz: '#ffe0b0', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 180, cy: 86, rx: 215, ry: 135, desde: 0.66, max: 0.6 });
};
