// EP20 · los Juegos de Haymitch: el chico contra el presidente
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { arena } from '/atomo/plato/escenas/jh-comun.js';
export default (R, t) => {
  fondoZoom(R, () => { try { arena(R, t, { encuadre: 'prado', luz: 'amanecer' }); } catch (e) { R.rect(0, 0, 319, 179, hx('#c86a30')); } }, { cx: 150, cy: 80, s: 1.4, tinte: '#ff8a30', f: 0.4, oscuro: 0.08 });
  // el sol que sale detrás del chico
  rayos(R, 78, 104, '#fff0a0', 0.55, 20, 0.02); R.disco(78, 104, 62, hx('#ffb040')); R.disco(78, 104, 56, hx('#ffe07a'));
  tinta(R, (x, y) => { const u = Math.min(1, Math.max(0, (x - 140 + y * 0.12) / 40)); return u ? ['#2a0614', 0.82 * u] : null; });
  halo(R, 238, 80, 90, 100, '#e03050', 0.4);
  grande(R, EL.snow, 172, 222, t, { dir: -1 }, 9, { canto: '#ffd8e0', luz: '#ff9a60', dirLuz: -1, f: 0.25 });
  // la rosa blanca, enorme, en su solapa
  { const x = 196, y = 158, k = hx('#3a1020'); R.disco(x, y, 15, k); R.disco(x, y, 13, hx('#ffffff')); for (let a = 0; a < 18; a += 0.05) { const r = a * 0.68; if (r < 13) R.pset(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), hx('#d89ab0')); } R.poligono([[x - 16, y + 8], [x - 30, y + 14], [x - 14, y + 17]], hx('#3a8a44')); R.poligono([[x + 14, y + 8], [x + 28, y + 14], [x + 12, y + 17]], hx('#3a8a44')); }
  grande(R, EL.haymitch, 28, 208, t, { dir: 1, enfado: true }, 6, { canto: '#fff4c0', luz: '#ff7a50', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 160, cy: 92, rx: 220, ry: 138, desde: 0.7, max: 0.5 });
};
