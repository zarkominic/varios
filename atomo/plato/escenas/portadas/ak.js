// EP40 · un ordenador de 2.000 años en un naufragio: el engranaje de bronce, enorme, en el fondo del mar
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { fondo } from '/atomo/plato/escenas/ak-comun.js';
export default (R, t) => {
  fondoZoom(R, () => fondo(R, t, { encuadre: 'naufragio', camara: 'general' }), { cx: 160, cy: 100, s: 1.4, tinte: '#04384a', f: 0.35, oscuro: 0.3 });
  rayos(R, 212, 84, '#7af0e0', 0.35, 14, 0.03); halo(R, 212, 88, 120, 100, '#ffd880', 0.6);
  const k = hx('#0c1410'), B = ['#fff0a8', '#f0c050', '#c88c30', '#8a5a20', '#54381a'].map(hx), V = ['#7ad8b0', '#3e9c80'].map(hx);
  const rueda = (cx, cy, r, n, g, radios, ro) => conCanto(R, () => { for (let y = -r - 9; y <= r + 9; y++) for (let x = -r - 9; x <= r + 9; x++) { const d = Math.hypot(x, y), a = Math.atan2(y, x) + g, q = ((a / 6.2832 * n) % 1 + 1) % 1, borde = r + (q < 0.5 ? 8 * Math.min(1, Math.min(q, 0.5 - q) * 7) : 0); if (d > borde) continue;
      const ar = ((a / 6.2832 * radios) % 1 + 1) % 1, brazo = Math.abs(ar - 0.5) * 6.2832 / radios * d < 6, aro = d > r - 17, cubo = d < ro; if (!brazo && !aro && !cubo) continue;
      const canto = d > borde - 1.6 || (aro && d < r - 15.4 && !brazo) || (cubo && d > ro - 1.6 && !brazo), l = (x + y) / (r * 2) + 0.5 + Math.sin(d * 0.9) * 0.05, oxi = Math.sin(x * 0.19 + 1) + Math.sin(y * 0.23 + x * 0.07) > 1.15;
      R.pset(cx + x, cy + y, canto ? k : oxi ? V[(x + y) & 1] : B[Math.max(0, Math.min(4, Math.floor(l * 4.4)))]); } R.disco(cx, cy, 5, k); }, { canto: '#fff4c0' });
  rueda(284, 30, 36, 24, 0.1, 4, 12); rueda(206, 98, 66, 40, 0, 4, 18); rueda(288, 152, 26, 18, 0.2, 3, 9);
  for (let i = 0; i < 24; i++) { const a = Math.sin(i * 12.98) * 43758.5, b = Math.sin(i * 78.2) * 12345.6, x = Math.floor((a - Math.floor(a)) * 320), y = Math.floor((b - Math.floor(b)) * 180); R.disco(x, y, 1 + i % 3, hx('#a8f0f0')); R.disco(x, y, i % 3, hx('#1a6a78')); }
  grande(R, EL.buzoAK, 14, 206, t, { dir: 1, sorpresa: true }, 7, { canto: '#d8fff8', luz: '#ffd880', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
