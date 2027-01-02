// EP12 · un tornado enorme y el granjero que lo mira
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { llanuras } from '/atomo/plato/escenas/hu-comun.js';
export default (R, t) => {
  fondoZoom(R, () => llanuras(R, t, { encuadre: 'pasto', luz: 'tarde', tornado: 0 }), { cx: 160, cy: 110, s: 1.3, tinte: '#1a4a40', f: 0.45, oscuro: 0.25 });
  halo(R, 212, 100, 110, 110, '#ffe08a', 0.55);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.05) * 5 + Math.sin(x * 0.13 + 2) * 4 + 22; if (y < v) R.pset(x, y, hx(y > v - 3 ? '#4a6470' : y > v - 9 ? '#30444e' : '#1c2a34')); }
  const V = ['#d8e4e4', '#a0b4b8', '#6c848c', '#44586a', '#28364a'].map(hx), k = hx('#141c28');
  conCanto(R, () => { for (let y = 0; y < 166; y++) { const u = 1 - y / 166, w = 12 + Math.pow(u, 1.7) * 104, c = 206 + Math.sin(y * 0.045 + 0.6) * 13; for (let x = Math.floor(c - w); x <= c + w; x++) { const v = (x - c) / w, b = Math.sin(y * 0.42 + Math.asin(Math.max(-1, Math.min(1, v))) * 2.4) + Math.sin(y * 0.17 - v * 3) * 0.7; const borde = Math.abs(v) > 1 - 2 / w; R.pset(x, y, borde ? k : V[Math.max(0, Math.min(4, Math.floor(1.6 + v * 1.5 - b * 1.15 + 0.5)))]); } }
  }, { canto: '#fff0b0' });
  // el polvo de abajo y lo que se lleva
  for (let i = 0; i < 260; i++) { const a = Math.sin(i * 12.98) * 43758.5, b = Math.sin(i * 78.2) * 12345.6, u = (a - Math.floor(a)) * 2 - 1, v = b - Math.floor(b); R.disco(Math.round(206 + u * 62), Math.round(170 - v * 22 * (1 - Math.abs(u) * 0.6)), 1 + i % 5, hx(['#a88a5a', '#c8aa74', '#7a6240', '#e4cc98'][i % 4])); }
  const cosa = (x, y, w, h, a, c) => { const q = (i, j) => [x + i * Math.cos(a) - j * Math.sin(a), y + i * Math.sin(a) + j * Math.cos(a)]; R.poligono([q(-w - 1, -h - 1), q(w + 1, -h - 1), q(w + 1, h + 1), q(-w - 1, h + 1)], k); R.poligono([q(-w, -h), q(w, -h), q(w, h), q(-w, h)], hx(c)); };
  cosa(286, 92, 13, 3, 0.5, '#b8743c'); cosa(142, 74, 11, 3, -0.6, '#c88a4a'); cosa(276, 134, 9, 7, 0.3, '#d83a3a'); cosa(300, 46, 8, 3, 1.1, '#a8683a'); cosa(150, 128, 7, 3, 0.9, '#c88a4a');
  grande(R, EL.granjero, 14, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#fff0c0', luz: '#ffe08a', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 170, cy: 100, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
