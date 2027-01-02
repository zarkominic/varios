// EP14 · el pozo de Oak Island: el agua que sube y el cofre que nadie ha sacado
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { isla1795 } from '/atomo/plato/escenas/oi-comun.js';
export default (R, t) => {
  fondoZoom(R, () => isla1795(R, t, { encuadre: 'claro', cavado: 0 }), { cx: 90, cy: 60, s: 1.5, tinte: '#0a1c30', f: 0.35, oscuro: 0.25 });
  // la tierra en corte, con sus capas y sus piedras
  const y0 = 46, X0 = 146, X1 = 300, P = ['#6a4426', '#5a3820', '#4c2e1a', '#3e2616'].map(hx), h = (a, b) => { const v = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return v - Math.floor(v); };
  for (let y = y0; y < 180; y++) for (let x = 122 - Math.round(Math.sin(y * 0.09) * 5 + (y - y0) * 0.12); x < 320; x++) { const c = Math.floor((y - y0 + Math.sin(x * 0.05) * 5) / 34); R.pset(x, y, y < y0 + 5 ? hx(y < y0 + 2 ? '#8ad05a' : '#4a9a3a') : h(x >> 2, y >> 2) > 0.93 ? hx('#8a7258') : mez(P[Math.max(0, Math.min(3, c))], hx('#2a180e'), h(x, y) * 0.35)); }
  // el pozo: oscuro arriba, inundado abajo
  for (let y = y0; y < 180; y++) for (let x = X0; x <= X1; x++) { const a = y - 82 - Math.round(Math.sin(x * 0.16 + t) * 1.5), u = a / 98; R.pset(x, y, a < 0 ? mez(hx('#1c120c'), hx('#07060a'), (y - y0) / 40) : a < 2 ? hx('#d8fbff') : mez(hx('#2ab0d8'), hx('#0a3a78'), u)); }
  for (const x of [X0 - 5, X1 + 1]) for (let y = y0 - 4; y < 180; y++) for (let i = 0; i < 5; i++) R.pset(x + i, y, hx(i === 0 || i === 4 || (y - y0) % 26 === 0 ? '#1c0e08' : i === 1 ? '#a8743c' : '#7c4e28'));
  for (let y = y0 + 16; y < 84; y += 22) { R.rect(X0, y, X1, y + 5, hx('#1c0e08')); for (let x = X0; x <= X1; x++) for (let j = 1; j < 5; j++) if (Math.abs(x - 223) > 46 - (y - y0) * 0.3) R.pset(x, y + j, hx(j === 1 ? '#a8743c' : '#7c4e28')); else R.pset(x, y + j, hx('#0c080a')); if (true) for (let x = 223 - 46; x <= 223 + 46; x++) R.rect(x, y, x, y + 5, hx('#0e0a0c')); }
  halo(R, 223, 140, 80, 50, '#ffe080', 0.6);
  cofreGrande(R, 223, 180, 104);
  halo(R, 223, 134, 62, 34, '#ffe9a0', 0.3); chispas(R, 223, 118, 54, 22, '#ffe89a', 22, 4);
  for (let i = 0; i < 16; i++) { const x = 152 + h(i, 3) * 142, y = 90 + h(i, 5) * 60; R.disco(Math.round(x), Math.round(y), 2, hx('#c8f4ff')); R.pset(Math.round(x), Math.round(y), hx('#2a90c0')); }
  grande(R, EL.mcginnis, 26, 208, t, { dir: 1, sorpresa: true }, 6, { canto: '#ffe6b0', luz: '#ffd870', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 180, cy: 96, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
