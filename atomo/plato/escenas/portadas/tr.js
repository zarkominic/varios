// EP23 · las doce uvas: un racimo gigante contra el reloj a medianoche
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
export default (R, t) => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 206, y - 70) / 230, b = ((x * 5 + y * 3) % 8) / 8 * 0.06; R.pset(x, y, mez(hx('#5a2a8a'), hx('#0c0820'), Math.min(1, d + b))); }
  rayos(R, 206, 74, '#ffd070', 0.35, 18, 0.03);
  // el reloj de la torre, enorme
  const cx = 206, cy = 78, k = hx('#160c18');
  R.disco(cx, cy, 78, k); R.disco(cx, cy, 76, hx('#c08a30')); R.disco(cx, cy, 72, hx('#ffd870')); R.disco(cx, cy, 68, hx('#8a5a1c')); R.disco(cx, cy, 66, hx('#fff6dc'));
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, X = cx + Math.sin(a) * 55, Y = cy - Math.cos(a) * 55; R.disco(Math.round(X), Math.round(Y), i % 3 ? 3 : 6, k); }
  for (const [a, l, g] of [[-0.09, 44, 4], [0.0, 30, 6]]) for (let r = 0; r < l; r++) R.disco(Math.round(cx + Math.sin(a) * r), Math.round(cy - Math.cos(a) * r), g * (1 - r / l * 0.6), k);
  R.disco(cx, cy, 7, k); R.disco(cx, cy, 4, hx('#e8b840'));
  // los fuegos artificiales
  for (const [x0, y0, c, n] of [[30, 26, '#ff7a9a', 20], [298, 34, '#7ae0ff', 18], [104, 20, '#ffe07a', 16]]) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; for (let r = 5; r < n; r += 2) R.rect(Math.round(x0 + Math.cos(a) * r), Math.round(y0 + Math.sin(a) * r), Math.round(x0 + Math.cos(a) * r) + 1, Math.round(y0 + Math.sin(a) * r) + 1, hx(r > n - 5 ? '#ffffff' : c)); }
  // el racimo: doce uvas de verdad
  const V = ['#f4ffb0', '#c4ec5a', '#94c83a', '#64982a', '#3c6420'];
  conCanto(R, () => { R.rect(220, 74, 226, 98, hx('#6a4420')); R.poligono([[226, 92], [252, 78], [276, 88], [262, 104], [236, 104]], hx('#3e8a34')); R.poligono([[230, 92], [252, 83], [268, 90], [250, 96]], hx('#6ac04a'));
    for (const [x, y] of [[186, 108], [214, 106], [242, 108], [270, 112], [199, 126], [228, 125], [257, 129], [212, 146], [242, 146], [226, 162], [254, 160], [240, 176]]) bola(R, x, y, 16, V); }, { canto: '#fbffd8' });
  grande(R, EL.chicaHoy, 30, 210, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffd870', dirLuz: 1, f: 0.35 });
  bola(R, 142, 108, 12, V);
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
