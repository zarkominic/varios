// EP34 · el arca en el monte de Turquía: enorme, encallada en la ladera
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { ladera } from '/atomo/plato/escenas/nx-comun.js';
export default (R, t) => {
  fondoZoom(R, () => ladera(R, t, { encuadre: 'ladera', epoca: 2026, hora: 'tarde' }), { cx: 170, cy: 60, s: 1.4, tinte: '#ff9a50', f: 0.2, oscuro: 0.15 });
  halo(R, 214, 60, 140, 90, '#ffe0a0', 0.55);
  const k = hx('#1c0e08'), M = ['#e0aa68', '#b87c44', '#8e5a2e', '#64401f', '#3e2614'].map(hx), cx = 210;
  conCanto(R, () => { // el casco
    for (let y = 72; y < 172; y++) { const u = (y - 72) / 100, w0 = 104 - Math.pow(u, 2.2) * 46, a = cx - w0 - (1 - u) * 6, b = cx + w0 + (1 - u) * 6; for (let x = Math.ceil(a); x <= b; x++) { const j = (y - 72) % 12, c = Math.abs((x - cx) / w0 + 0.3), v = (x + Math.floor((y - 72) / 12) * 23) % 46 === 0; R.pset(x, y, x < a + 1.5 || x > b - 1.5 || j === 0 || v ? k : M[Math.max(0, Math.min(4, Math.floor(c * 3 + (j === 1 ? -0.7 : 0) + (azar2(x >> 3, y) > 0.86 ? 0.7 : 0.2))))]); } }
    for (const y of [72, 104]) { R.rect(cx - 108 + (y - 72) / 8, y, cx + 108 - (y - 72) / 8, y + 6, k); R.rect(cx - 106 + (y - 72) / 8, y + 1, cx + 106 - (y - 72) / 8, y + 4, M[0]); }
    // la caseta y el tejado
    R.rect(cx - 62, 40, cx + 62, 72, k); for (let y = 42; y < 72; y++) for (let x = cx - 60; x <= cx + 60; x++) R.pset(x, y, (x - cx + 60) % 10 === 0 ? k : M[x < cx - 20 ? 1 : x < cx + 30 ? 2 : 3]); R.poligono([[cx - 76, 43], [cx - 56, 20], [cx + 56, 20], [cx + 76, 43]], k); R.poligono([[cx - 71, 41], [cx - 54, 23], [cx + 54, 23], [cx + 71, 41]], hx('#a8482a')); for (let y = 24; y < 41; y += 5) R.rect(cx - 70 + (41 - y), y, cx + 70 - (41 - y), y, hx('#6a2414'));
    for (const x of [-42, -14, 14, 42]) { R.rect(cx + x - 8, 49, cx + x + 8, 65, k); R.rect(cx + x - 6, 51, cx + x + 6, 63, hx('#ffd870')); R.rect(cx + x, 51, cx + x, 63, k); }
    // la gran puerta entreabierta
    R.rect(cx - 2, 112, cx + 38, 170, k); R.rect(cx, 114, cx + 36, 170, hx('#ffcf60')); R.rect(cx + 14, 114, cx + 36, 170, hx('#5a3418')); for (let x = 20; x < 36; x += 6) R.rect(cx + x, 114, cx + x, 170, k); }, { canto: '#fff0c8' });
  // la nieve y la roca que lo sujetan
  for (let x = 0; x < 320; x++) { const y0 = 158 - Math.round(Math.sin(x * 0.03 + 1) * 7 + Math.sin(x * 0.11) * 2 + Math.max(0, x - 250) * 0.35); for (let y = y0; y < 180; y++) R.pset(x, y, hx(y < y0 + 3 ? '#ffffff' : azar2(x >> 2, y >> 2) > 0.85 ? '#a8b8d8' : y < y0 + 12 ? '#dce8f8' : '#b8c8e4')); }
  grande(R, EL.arqueologoNX, 4, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#fff4d0', luz: '#ffd890', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.45 });
};
