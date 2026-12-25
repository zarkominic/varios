// MINI-FRENTE · prueba del 25/12/2026 (la pidió el usuario tras el estudio de canales): caras de frente, enormes, dibujadas a
// 320 × 180 (no son chibis ampliados), y dos o tres palabras gruesas. Todavía NO es norma: ver SKILL.md, paso 10.
//   cara(R, cx, cy, o): cabeza de frente (o.piel, o.w, o.h, o.iris, o.ceja, o.boca, o.dirLuz, o.edad, o.solo: 'izq'|'der')
//   texto(R, lineas, x, y, px, o): letras gruesas con contorno y sombra; lineas = [[txt, color], …]
import { hx, mez } from '/atomo/plato/escenas/mini-grande.js';
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const tr = (x, y) => BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.5;
export const rampa = (L, v, x, y, k = 0.7) => L[Math.max(0, Math.min(L.length - 1, Math.floor(v * L.length + tr(x, y) * k)))];
export const zona = (R, x0, y0, x1, y1, f) => { for (let y = Math.max(0, y0 | 0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(319, x1); x++) { const c = f(x, y); if (c != null) R.pset(x, y, c); } };
const K = hx('#140c12');

// medio ancho de la cabeza a la altura n (-1 coronilla, 1 barbilla)
export const contorno = (n) => (n < -1 || n > 1 ? 0 : n < 0 ? Math.pow(1 - Math.pow(-n, 2.6), 0.46) : Math.pow(1 - Math.pow(n, 2.7), 0.62) * (1 - 0.2 * n));

export function ojo(R, x, y, rx, ry, o = {}) {
  const { iris = ['#8ad8ff', '#2a88d8', '#124a90'], blanco = ['#ffffff', '#d8dce8'], mira = 0, parpado = 0, brillo = null } = o, I = iris.map(hx), W = blanco.map(hx);
  zona(R, x - rx - 3, y - ry - 4, x + rx + 3, y + ry + 3, (X, Y) => {
    const u = (X - x) / rx, v = (Y - y) / ry, e = u * u + v * v;
    if (v < -1 + parpado * 2 && e <= 1) return K;
    if (e > 1) { const e2 = ((X - x) / (rx + 2)) ** 2 + ((Y - y + 1) / (ry + 2)) ** 2; return e2 <= 1 && Y < y + ry * 0.3 ? K : e2 <= 1 ? hx(o.borde ?? '#5a2c28') : null; }
    const d = Math.hypot(X - x - mira, (Y - y) * 1.0), ri = ry * 0.86;
    if (d < ri * 0.42) return K; if (d < ri) return d > ri - 1.2 ? I[2] : Y < y ? I[1] : I[0];
    return Y < y - ry * 0.45 ? W[1] : W[0];
  });
  const b = Math.max(2, Math.round(ry * 0.3)); R.rect(x + mira - b - 1, y - b - 2, x + mira - 1, y - 2, hx('#ffffff')); R.pset(x + mira + 2, y + 3, hx('#ffffff'));
}

export function cara(R, cx, cy, o = {}) {
  const { w = 50, h = 66, piel = ['#5a2c20', '#8c4c34', '#c07a50', '#e0a070', '#f6c896', '#ffe6c0'], dirLuz = 1, edad = 0, ceja = '#3a2418', boca = 'o', solo = null, luzBorde = null } = o;
  const P = piel.map(hx), dentro = (x) => !solo || (solo === 'izq' ? x < cx : x >= cx), ye = cy + h * 0.02, dx = w * 0.43;
  // orejas y cabeza
  for (const s of [-1, 1]) zona(R, cx + s * w - 9, cy - 12, cx + s * w + 9, cy + 20, (x, y) => { if (!dentro(x)) return null; const e = ((x - cx - s * w) / 8) ** 2 + ((y - cy - 4) / 15) ** 2; return e > 1 ? null : e > 0.72 ? K : e > 0.3 ? P[2] : P[1]; });
  zona(R, cx - w - 2, cy - h - 1, cx + w + 2, cy + h + 1, (x, y) => {
    if (!dentro(x)) return null; const n = (y - cy) / h, a = contorno(n) * w, u = Math.abs(x - cx); if (u > a) return null; if (u > a - 1.5 || n > 0.975) return K;
    const nx = (x - cx) / w, q = nx * dirLuz; let l = 0.66 + q * 0.3 - Math.max(0, Math.abs(nx) - 0.55) * 0.75 - Math.max(0, n) * 0.12;
    for (const s of [-1, 1]) { const ex = (x - cx - s * dx) / (w * 0.36), ey = (y - ye + 1) / (h * 0.24); l -= Math.max(0, 1 - ex * ex - ey * ey) * 0.34;   // cuenca
      const px = (x - cx - s * w * 0.55) / (w * 0.3), py = (y - cy - h * 0.34) / (h * 0.16); l += Math.max(0, 1 - px * px - py * py) * 0.16; }               // pómulo
    const nz = (x - cx) * dirLuz, ny = (y - cy) / h;
    if (ny > -0.12 && ny < 0.4) { const an = 3 + Math.max(0, ny) * 18; if (Math.abs(nz) < an) l += nz > -1 ? 0.2 : -0.16; }                                    // nariz
    if (ny > 0.4 && ny < 0.47 && Math.abs(nz) < 11) l -= 0.34;
    if (edad) { for (const f of [-0.52, -0.42, -0.33]) if (Math.abs(ny - f - Math.cos(nx * 4) * 0.012) < 0.012 && Math.abs(nx) < 0.55) l -= 0.22;                 // arrugas
      for (const s of [-1, 1]) { const c = Math.abs(x - cx - s * (13 + (y - cy) * 0.42)); if (ny > 0.22 && ny < 0.62 && c < 1.6) l -= 0.24;
        const b = (x - cx - s * dx) / 15, by = y - ye - 14 + b * b * 5; if (Math.abs(b) < 1 && Math.abs(by) < 1) l -= 0.2; } }
    return rampa(P, Math.max(0.02, Math.min(0.99, l)), x, y);
  });
  // aletas de la nariz
  for (const s of [-1, 1]) if (dentro(cx + s * 5)) R.rect(cx + s * 5 - 2, cy + Math.round(h * 0.41), cx + s * 5 + 1, cy + Math.round(h * 0.41) + 2, K);
  // ojos y cejas
  for (const s of [-1, 1]) if (dentro(cx + s * dx)) { ojo(R, Math.round(cx + s * dx), Math.round(ye), o.rx ?? 14, o.ry ?? 9, { iris: o.iris, mira: o.mira ?? 0, blanco: o.blanco });
    const C = hx(ceja), C2 = mez(C, hx('#ffffff'), 0.25), g = o.gruesoCeja ?? 6, inc = o.inclina ?? 0, alto = o.altoCeja ?? 22;
    zona(R, cx + s * dx - 19, ye - alto - 14, cx + s * dx + 19, ye - alto + 14, (x, y) => { const q = (x - cx - s * dx) * s / 19, c = ye - alto + q * q * 6 + q * inc; const gr = g * (1 - Math.max(0, q) * 0.5); return Math.abs(y - c) < gr / 2 ? (y < c - gr / 4 ? C2 : C) : Math.abs(y - c) < gr / 2 + 1 ? K : null; }); }
  // boca
  const yb = cy + Math.round(h * 0.62);
  if (boca === 'o') zona(R, cx - 14, yb - 9, cx + 14, yb + 9, (x, y) => { if (!dentro(x)) return null; const e = ((x - cx) / 12) ** 2 + ((y - yb) / 8) ** 2; return e > 1 ? null : e > 0.68 ? hx('#a04838') : y < yb - 3 ? hx('#fff4e4') : y > yb + 3 ? hx('#c05048') : hx('#2a0a10'); });
  if (boca === 'seria') zona(R, cx - 17, yb - 6, cx + 17, yb + 7, (x, y) => { if (!dentro(x)) return null; const u = (x - cx) / 16, c = yb + u * u * 3; if (Math.abs(u) > 1) return null; return Math.abs(y - c) < 1.2 ? K : y < c && y > c - 4 * (1 - u * u) ? hx('#b05c4c') : y > c && y < c + 5 * (1 - u * u) ? hx('#d07c68') : null; });
}

let LZ = null;
export function texto(R, lineas, x, y, px, o = {}) {
  LZ ??= Object.assign(document.createElement('canvas'), { width: 320, height: 180 }); const g = LZ.getContext('2d', { willReadFrequently: true });
  const c0 = hx(o.contorno ?? '#0c060a'), gr = o.grosor ?? 3; let Y = y;
  for (const [txt, color, p2] of lineas) { const p = p2 ?? px; g.clearRect(0, 0, 320, 180); g.font = `900 ${p}px Inter, "Liberation Sans", sans-serif`; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
    const m = g.measureText(txt), W = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, X = o.centro ? x - W / 2 : o.derecha ? x - W : x; g.fillText(txt, X + m.actualBoundingBoxLeft, Y + m.actualBoundingBoxAscent);
    const D = g.getImageData(0, 0, 320, 180).data, hay = (a, b) => a >= 0 && b >= 0 && a < 320 && b < 180 && D[(b * 320 + a) * 4 + 3] > 120, A = hx(color), S = mez(A, hx(color === '#ffffff' ? '#5a6a9a' : '#a83c00'), color === '#ffffff' ? 0.3 : 0.4);
    zona(R, X - gr - 2, Y - gr - 2, X + W + gr + 4, Y + p + gr + 3, (a, b) => { if (hay(a, b)) return hay(a, b - 2) ? (b > Y + m.actualBoundingBoxAscent * 0.62 ? S : A) : hx('#ffffff');
      for (let j = -gr; j <= gr + 2; j++) for (let i = -gr; i <= gr + 1; i++) if (Math.hypot(i, j) < gr + 1.2 && hay(a - i, b - j)) return c0; return null; });
    Y += Math.round(m.actualBoundingBoxAscent + (o.entre ?? 8)); }
  return Y;
}
