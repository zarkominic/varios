// EP53 · la tumba perdida de Alejandro, debajo de un parque: el sarcófago de oro bajo las palmeras
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { shallalat } from '/atomo/plato/escenas/am-comun.js';
export default (R, t) => {
  fondoZoom(R, () => shallalat(R, t, { encuadre: 'parque', camara: 'general', luz: 'tarde' }), { cx: 180, cy: 20, s: 1.5, tinte: '#ffb050', f: 0.12, oscuro: 0.05 });
  const k = hx('#160c0a'), O = ['#fffbd0', '#ffe070', '#f0b030', '#b87418', '#6e4010'].map(hx);
  for (let y = 58; y < 180; y++) for (let x = 0; x < 320; x++) { const y0 = 62 + Math.round(Math.sin(x * 0.05) * 3); if (y < y0) continue; const n = azar2(x >> 2, y >> 2), c = Math.floor((y - y0 + Math.sin(x * 0.04) * 5) / 26); R.pset(x, y, hx(y < y0 + 3 ? '#8ad85a' : y < y0 + 7 ? '#3e8a38' : n > 0.94 ? '#b89468' : ['#7a5230', '#664226', '#54341e', '#442816', '#3a2012'][Math.max(0, Math.min(4, c))])); }
  // la cámara enterrada
  for (let y = 82; y < 180; y++) for (let x = 112; x < 316; x++) { const arco = 82 + Math.pow(Math.abs(x - 214) / 102, 3) * 40; if (y > arco) R.pset(x, y, y < arco + 6 || x < 118 || x > 310 ? ((x + y) % 14 < 2 ? k : hx('#c8a878')) : mez(hx('#4a2c30'), hx('#120810'), Math.min(1, Math.hypot(x - 214, (y - 140) * 1.4) / 100))); }
  rayos(R, 214, 134, '#ffd060', 0.45, 16, 0.03, 96); halo(R, 214, 138, 96, 52, '#ffd870', 0.7);
  conCanto(R, () => { const c = 214; // el sarcófago, de lado
    for (let y = 126; y < 172; y++) for (let x = c - 78; x <= c + 78; x++) R.pset(x, y, x < c - 76 || x > c + 76 || y < 128 || y > 169 ? k : O[Math.min(4, Math.floor(1 + Math.abs(x - c + 30) / 60 + (y > 162 ? 1 : 0)))]);
    for (let x = c - 84; x <= c + 84; x++) { const y0 = 104 + Math.round(Math.pow(Math.abs(x - c) / 84, 4) * 12); for (let y = y0; y < 128; y++) R.pset(x, y, y < y0 + 2 || y > 125 || Math.abs(x - c) > 82 ? k : O[y < y0 + 6 ? 0 : y < 116 ? 1 : 2]); }
    // el sol de Macedonia, de 16 rayos
    for (let i = 0; i < 16; i++) { const a = i * 0.3927, r = 19; R.poligono([[c + Math.cos(a - 0.17) * 7, 148 + Math.sin(a - 0.17) * 7], [c + Math.cos(a) * r, 148 + Math.sin(a) * r], [c + Math.cos(a + 0.17) * 7, 148 + Math.sin(a + 0.17) * 7]], hx('#a81c28')); } R.disco(c, 148, 7, hx('#a81c28')); R.disco(c, 148, 4, O[0]);
    for (const d of [-58, 58]) { R.disco(c + d, 148, 11, k); R.disco(c + d, 148, 9, O[1]); R.disco(c + d, 148, 5, O[3]); } }, { canto: '#fff4c0' });
  chispas(R, 214, 130, 84, 34, '#fffbe0', 24, 7);
  grande(R, EL.alejandroAM, 4, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#fff0c0', luz: '#ffd060', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 96, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
