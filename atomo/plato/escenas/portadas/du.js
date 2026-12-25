// EP33 · 20 rechazos: el escritor con su manuscrito y el gusano que nadie quiso publicar
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { planeta } from '/atomo/plato/escenas/du-comun.js';
export default (R, t) => {
  fondoZoom(R, () => planeta(R, t, { encuadre: 'desierto', hora: 'ocaso', brillo: 0.6 }), { cx: 100, cy: 80, s: 1.4, tinte: '#c84a18', f: 0.2, oscuro: 0.22 });
  halo(R, 206, 70, 130, 100, '#ffc060', 0.55);
  // el gusano de arena: el cuerpo en anillos que sale de la duna y la boca redonda, llena de dientes
  const cx = 208, cy = 74, r = 66, A = ['#f0b870', '#d09050', '#a86a38', '#7a4826', '#4e2c1a'].map(hx), k = hx('#1c0c08');
  conCanto(R, () => { for (let y = cy; y < 180; y++) { const u = (y - cy) / 106, w = Math.round(r * (0.97 + u * 0.1) + Math.sin(y * 0.42) * 2.4), c = Math.round(cx + u * u * 22); for (let x = c - w; x <= c + w; x++) { const v = Math.abs((x - c) / w + 0.25), an = (y + Math.round(Math.abs(x - c) * 0.12)) % 15; R.pset(x, y, an < 2 ? k : A[Math.min(4, Math.floor(v * 3.6 + (an > 11 ? 1 : 0)))]); } }
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d > r) continue; const an = Math.atan2(y, x);
      let c; if (d > r - 13) c = d > r - 2 ? k : A[Math.min(4, Math.floor((x + y + r * 1.4) / (r * 2.8) * 5))]; else { const D = r - 13, dien = (l, n, o) => { const q = ((an / 6.2832 * n + o) % 1 + 1) % 1, p = Math.abs(q - 0.5) * 2; return d < l && d > l - 17 * (1 - p); };
        c = d > D - 1.5 ? k : dien(D - 1, 26, 0) ? hx(((an * 9) % 1) > 0.5 ? '#fff6dc' : '#f0dcb0') : dien(D - 15, 19, 0.3) ? hx('#d8b890') : dien(D - 28, 12, 0.1) ? hx('#a87a60') : mez(hx('#7a1c18'), hx('#160406'), 1 - d / D); }
      R.pset(cx + x, cy + y, c); } }, { canto: '#ffe0a0' });
  // la arena que salta
  for (let i = 0; i < 420; i++) { const a = Math.sin(i * 12.98) * 43758.5, b = Math.sin(i * 78.2) * 12345.6, u = a - Math.floor(a), v = b - Math.floor(b), x = Math.round(120 + u * 200), y = Math.round(179 - v * v * 34); R.rect(x, y, x + (i % 3), y + (i % 2), hx(i % 4 ? '#e8a858' : '#ffd898')); }
  // el escritor, abrazado a su manuscrito
  grande(R, EL.herbert, 22, 206, t, { dir: 1, sorpresa: true }, 6, { canto: '#ffe0a0', luz: '#ffc060', dirLuz: 1, f: 0.35 });
  conCanto(R, () => { for (let i = 0; i < 5; i++) { R.rect(56 + i, 140 - i * 2 + 6, 106 + i, 176, hx('#8a7a5a')); R.rect(57 + i, 140 - i * 2 + 7, 105 + i, 176, hx(i % 2 ? '#e8dcb8' : '#fff8e0')); } for (let y = 146; y < 178; y += 6) R.rect(66, y, y % 12 ? 100 : 92, y + 1, hx('#7a6a5a')); R.rect(60, 136, 110, 139, hx('#fffdf0')); }, { canto: '#3a1c10' });
  grado(R, { cx: 170, cy: 92, rx: 215, ry: 135, desde: 0.68, max: 0.5 });
};
