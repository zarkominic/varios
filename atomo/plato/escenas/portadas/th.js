// EP11 · la gota de sangre que engañó a Silicon Valley
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { laboratorio } from '/atomo/plato/escenas/th-comun.js';
export default (R, t) => {
  fondoZoom(R, () => laboratorio(R, t, {}), { cx: 160, cy: 80, s: 1.6, tinte: '#0a2a3a', f: 0.5, oscuro: 0.35 });
  halo(R, 216, 90, 120, 110, '#ff5060', 0.6);
  // la gota, enorme, con su brillo
  const cx = 216, cy = 112, r = 56, k = hx('#2a0208');
  conCanto(R, () => { for (let y = 4; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const u = (y - 4) / (cy - 4 - 20), w = y < cy - 20 ? (Math.pow(u, 1.55) * r * 0.945) : Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)); const a = Math.abs(x - cx); if (a > w) continue; const l = Math.hypot(x - cx + 16, y - cy + 14) / (r * 1.5); R.pset(x, y, a > w - 2 || y > cy + r - 2 ? k : hx(l < 0.2 ? '#ff6a70' : l < 0.42 ? '#f03040' : l < 0.66 ? '#cc1428' : l < 0.86 ? '#9c0c1e' : '#6e0614')); }
    for (let a = 2.5; a < 3.7; a += 0.01) for (let g = 0; g < 7; g++) R.pset(Math.round(cx + Math.cos(a) * (r - 11 - g)), Math.round(cy + Math.sin(a) * (r - 11 - g)), hx('#ffd8d8')); R.disco(cx - 26, cy + 34, 4, hx('#ffb0b4')); R.disco(cx + 30, cy + 26, 6, hx('#e02c3c')); }, { canto: '#ffe0e0' });
  grande(R, EL.holmes, 16, 210, t, { dir: 1, sonrisa: true }, 7, { canto: '#e0f4ff', luz: '#ff5060', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
