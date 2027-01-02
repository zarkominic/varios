// EP9 · de la cena de 1621 al Black Friday: el peregrino y la compradora, con el pavo enorme en medio
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { plymouth } from '/atomo/plato/escenas/ag-comun.js';
export default (R, t) => {
  fondoZoom(R, () => { try { plymouth(R, t, {}); } catch (e) { R.rect(0, 0, 319, 179, hx('#8a4a1c')); } }, { cx: 160, cy: 80, s: 1.5, tinte: '#c85a14', f: 0.45, oscuro: 0.25 });
  tinta(R, (x) => x > 170 ? ['#1a1040', 0.55 * Math.min(1, (x - 170) / 50)] : null);
  rayos(R, 160, 100, '#ffd070', 0.45, 18, 0.02); halo(R, 160, 110, 110, 90, '#ffe08a', 0.6);
  grande(R, EL.peregrino, 6, 200, t, { dir: 1, sorpresa: true }, 6, { canto: '#ffe6b0', luz: '#ffd070', dirLuz: 1, f: 0.3 });
  grande(R, EL.chica, 226, 200, t, { dir: -1, sorpresa: true }, 6, { canto: '#ffd8f0', luz: '#ffd070', dirLuz: -1, f: 0.3 });
  const A = ['#ffd890', '#f0a040', '#cc7024', '#98481a', '#642c12'].map(hx), k = hx('#2a0e06');
  const elip = (cx, cy, rx, ry) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const e = (x / rx) ** 2 + (y / ry) ** 2; if (e > 1) continue; const l = Math.hypot(x / rx + 0.35, y / ry + 0.45) / 1.5; R.pset(cx + x, cy + y, e > 1 - 3.4 / ry ? k : A[Math.min(4, Math.floor(l * 5 + (Math.sin(x * 0.7) * Math.sin(y * 0.9) > 0.82 ? 1 : 0)))]); } };
  conCanto(R, () => {
    // la bandeja
    for (let y = -13; y <= 13; y++) for (let x = -94; x <= 94; x++) { const e = (x / 94) ** 2 + (y / 13) ** 2; if (e <= 1) R.pset(160 + x, 164 + y, e > 0.93 ? hx('#3a4458') : hx(e > 0.7 ? '#ffffff' : y < 0 ? '#b8c4d8' : '#dce4f0')); }
    for (const [x, c] of [[78, '#4aa83a'], [92, '#6ac84a'], [228, '#6ac84a'], [242, '#4aa83a'], [84, '#e02c3c'], [236, '#e02c3c'], [100, '#e02c3c'], [222, '#f0304a']]) { R.disco(x, 160, 7, k); R.disco(x, 160, 5, hx(c)); R.pset(x - 2, 157, hx('#ffffff')); }
    elip(160, 122, 66, 42);
    // los muslos y sus huesos
    for (const d of [-1, 1]) { for (let i = 0; i < 26; i++) R.disco(160 + d * (58 + i), 118 - i, 5, k); for (let i = 0; i < 26; i++) R.disco(160 + d * (58 + i), 118 - i, 3, hx('#fff4dc')); R.disco(160 + d * 84, 88, 6, k); R.disco(160 + d * 84, 88, 4, hx('#ffffff')); R.disco(160 + d * 90, 94, 6, k); R.disco(160 + d * 90, 94, 4, hx('#ffffff')); elip(160 + d * 46, 128, 26, 20); }
    elip(160, 108, 44, 24);
  }, { canto: '#fff4c8' });
  for (const x of [124, 160, 196]) for (let y = 20; y < 70; y++) { const X = x + Math.round(Math.sin(y * 0.16 + x) * 5); for (let i = 0; i < 3; i++) R.pset(X + i, y, mez(R.pget(X + i, y), hx('#ffffff'), 0.7 * Math.sin((y - 20) / 50 * 3.14))); }
  grado(R, { cx: 160, cy: 100, rx: 220, ry: 135, desde: 0.7, max: 0.5 });
};
