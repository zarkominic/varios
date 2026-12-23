// EP48 · una fortuna escondida en números: la hoja de cifras y el oro
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { cuarto } from '/atomo/plato/escenas/bl-comun.js';
export default (R, t) => {
  fondoZoom(R, () => { try { cuarto(R, t, {}); } catch (e) { R.rect(0, 0, 319, 179, hx('#2a1a10')); } }, { cx: 160, cy: 70, s: 1.4, tinte: '#1a0c24', f: 0.45, oscuro: 0.4 });
  rayos(R, 212, 120, '#ffd060', 0.55, 18, 0.03); halo(R, 212, 110, 130, 100, '#ffe08a', 0.65); const k = hx('#2a1608');
  conCanto(R, () => { for (let y = 2; y < 150; y++) { const a = 116 + Math.round(Math.sin(y * 0.2) * 1.5), b = 310 + Math.round(Math.sin(y * 0.15 + 1) * 1.5); for (let x = a; x <= b; x++) R.pset(x, y, x === a || x === b || y === 2 ? k : hx(azar2(x >> 1, y >> 1) > 0.95 ? '#d8bc84' : x < a + 5 || x > b - 5 ? '#dcc490' : '#f8e8bc')); }
    // el principio de la primera cifra, la que nadie ha leído
    [['71', '194', '38'], ['1701', '89', '76'], ['11', '83', '1629'], ['48', '94', '63']].forEach((F, f) => { let x = 126; for (const n of F) { letras(R, n, x, 12 + f * 26, 4, f === 1 && n === '1701' ? '#c81a28' : '#3a2010'); x += n.length * 16 + 12; } }); }, { canto: '#fff4d0' });
  conCanto(R, () => monton(R, 104, 326, 116), { canto: '#fff4b0' }); chispas(R, 214, 132, 90, 26, '#fffbe0', 26, 3);
  grande(R, EL.buscadorBL, 6, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffd060', dirLuz: 1, f: 0.45 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
