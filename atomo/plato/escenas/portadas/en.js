// EP50 · el libro que no está en tu Biblia: cerrado con candado, con la luz que se escapa
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { qumran } from '/atomo/plato/escenas/en-comun.js';
export default (R, t) => {
  fondoZoom(R, () => { try { qumran(R, t, { encuadre: 'cueva' }); } catch (e) { R.rect(0, 0, 319, 179, hx('#2a1c14')); } }, { cx: 160, cy: 80, s: 1.4, tinte: '#160a30', f: 0.5, oscuro: 0.35 });
  const cx = 212, k = hx('#160a08'), C = ['#c87840', '#9c5428', '#743a1a', '#4e2410'].map(hx), O = ['#fff4b0', '#f0c040', '#b88020', '#6a4410'].map(hx);
  rayos(R, cx, 86, '#fff0a0', 0.75, 22, 0.02); halo(R, cx, 90, 125, 105, '#fff4b0', 0.75);
  conCanto(R, () => { // las hojas y las tapas
    R.rect(cx - 76, 14, cx + 80, 172, k); for (let y = 16; y < 170; y++) for (let x = cx + 58; x < cx + 78; x++) R.pset(x, y, hx(x % 3 === 0 ? '#d8b868' : '#fffbe0'));
    for (let y = 16; y <= 170; y++) for (let x = cx - 74; x <= cx + 60; x++) { const lomo = x < cx - 54, n = azar2(x >> 1, y >> 1); R.pset(x, y, x === cx - 54 || x === cx + 60 ? k : C[lomo ? (x < cx - 66 ? 1 : 2) : n > 0.93 ? 2 : (x + y) / 330 > 0.95 ? 2 : 1]); }
    for (const y of [34, 146]) for (let x = cx - 74; x < cx - 54; x++) R.rect(x, y, x, y + 5, O[1]);
    for (const [a, b, d] of [[cx - 48, 22, 0], [cx + 54, 22, 1], [cx - 48, 164, 2], [cx + 54, 164, 3]]) { const sx = d % 2 ? -1 : 1, sy = d > 1 ? -1 : 1; R.poligono([[a, b], [a + sx * 26, b], [a, b + sy * 26]], k); R.poligono([[a + sx * 2, b + sy * 2], [a + sx * 21, b + sy * 2], [a + sx * 2, b + sy * 21]], O[1]); R.disco(a + sx * 8, b + sy * 8, 3, O[0]); }
    // el ojo entre rayos, repujado
    for (let i = 0; i < 16; i++) { const a = i * 0.3927; for (let r = 25; r < (i % 2 ? 33 : 39); r++) R.rect(Math.round(cx + 3 + Math.cos(a) * r), Math.round(62 + Math.sin(a) * r), Math.round(cx + 3 + Math.cos(a) * r) + 1, Math.round(62 + Math.sin(a) * r) + 1, O[1]); }
    R.poligono([[cx - 20, 62], [cx - 8, 52], [cx + 3, 48], [cx + 14, 52], [cx + 26, 62], [cx + 14, 72], [cx + 3, 76], [cx - 8, 72]], k); R.poligono([[cx - 16, 62], [cx - 6, 54], [cx + 3, 51], [cx + 12, 54], [cx + 22, 62], [cx + 12, 70], [cx + 3, 73], [cx - 6, 70]], O[0]); R.disco(cx + 3, 62, 9, hx('#2a6ab8')); R.disco(cx + 3, 62, 4, k); R.pset(cx, 59, hx('#ffffff')); R.pset(cx + 1, 59, hx('#ffffff')); }, { canto: '#fffbe0', grosor: 2 });
  // la cadena y el candado
  const eslabon = (x, y, h) => { R.rect(x - (h ? 9 : 4), y - (h ? 5 : 3), x + (h ? 9 : 4), y + (h ? 5 : 3), k); R.rect(x - (h ? 7 : 2), y - (h ? 3 : 1), x + (h ? 7 : 2), y + (h ? 3 : 1), hx('#b8c4d8')); if (h) R.rect(x - 4, y - 1, x + 4, y + 1, k); };
  for (let x = cx - 84, i = 0; x < cx + 90; x += 11, i++) eslabon(x, 116, i % 2 === 0);
  for (let a = 3.14; a < 6.29; a += 0.01) for (let g = 13; g < 21; g++) R.pset(Math.round(cx + 3 + Math.cos(a) * g), Math.round(110 + Math.sin(a) * g), g === 13 || g === 20 ? k : hx(g < 16 ? '#eef4ff' : '#94a0b8')); R.rect(cx - 23, 108, cx + 29, 150, k); for (let y = 110; y < 149; y++) for (let x = cx - 21; x <= cx + 27; x++) R.pset(x, y, O[y < 113 || x < cx - 18 ? 0 : x > cx + 18 || y > 143 ? 2 : 1]); R.disco(cx + 3, 124, 6, k); R.poligono([[cx, 126], [cx + 6, 126], [cx + 9, 141], [cx - 3, 141]], k);
  grande(R, EL.enocEN, 8, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#fff4c8', luz: '#ffe89a', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.68, max: 0.55 });
};
