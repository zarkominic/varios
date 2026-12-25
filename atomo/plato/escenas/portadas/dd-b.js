// PRUEBA · EP45: la máscara de Doom de frente; dentro, unos ojos de persona y una lágrima
import { grado, halo, fondoZoom, conCanto, rayos, chispas, hx, mez, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { texto, zona, rampa, ojo, tr } from '/atomo/plato/escenas/mini-frente.js';
export default (R, t) => {
  zona(R, 0, 0, 319, 179, (x, y) => rampa(['#04100c', '#082018', '#0c3424', '#145038'].map(hx), 0.75 - Math.hypot(x - 100, y - 90) / 260, x, y));
  const cx = 88, cy = 92, M = ['#1c2028', '#3a404c', '#626a78', '#8e96a4', '#bcc4d0', '#eef4fa'].map(hx), V = ['#06200e', '#0e3a1a', '#1a5c2a', '#2c8440', '#4cb060'].map(hx), k = hx('#080a0e');
  rayos(R, cx, cy, '#40ff90', 0.4, 20, 0.02); halo(R, cx, cy, 130, 110, '#60ffa0', 0.4);
  const an = (y) => { const n = (y - cy) / 74; return n < -1 || n > 1 ? 0 : n < 0.15 ? 51 * Math.pow(1 - Math.pow(Math.abs(Math.min(0, n)), 3), 0.4) : 51 - (n - 0.15) * 24; };
  conCanto(R, () => {
    // la capucha y la capa
    zona(R, 0, 0, 215, 179, (x, y) => { const n = (y - 84) / 88, a = n < 0 ? 78 * Math.pow(Math.max(0, 1 - Math.pow(-n, 2.2)), 0.55) : 78 + n * n * 40; if (Math.abs(x - cx) > a) return null; const u = (x - cx) / a, p = Math.sin(u * 9 + n * 1.5); return Math.abs(u) > 0.98 ? k : rampa(V, 0.5 + u * 0.22 + p * 0.18 - Math.max(0, 0.8 - Math.abs(u)) * 0.6, x, y); });
    zona(R, 20, 2, 170, 179, (x, y) => { const n = (y - 88) / 82, a = n < 0 ? 60 * Math.pow(Math.max(0, 1 - Math.pow(-n, 2.4)), 0.5) : 60 - n * 6; return Math.abs(x - cx) < a ? hx('#030806') : null; });
    // la máscara de hierro
    zona(R, cx - 53, 16, cx + 53, 168, (x, y) => { const a = an(y), u = x - cx; if (Math.abs(u) > a) return null; if (Math.abs(u) > a - 1.6 || y > cy + 72) return k; const nx = u / 51, n = (y - cy) / 74;
      let l = 0.56 + nx * 0.26 - Math.max(0, Math.abs(nx) - 0.6) * 0.8 - Math.max(0, n) * 0.1 + Math.max(0, 1 - Math.hypot((u - 16) / 20, (n + 0.62) / 0.24)) * 0.4;
      if (Math.abs(n + 0.3 + Math.abs(nx) * -0.14) < 0.03) l += 0.3; if (Math.abs(n + 0.23 + Math.abs(nx) * -0.14) < 0.03) l -= 0.3;      // el arco de las cejas, fruncido
      if (n > -0.2 && n < 0.34 && Math.abs(u) < 4 + (n + 0.2) * 15) l += u > -1 ? 0.24 : -0.2; if (n > 0.34 && n < 0.38 && Math.abs(u) < 13) return k;
      if (Math.abs(Math.abs(u) - 36 + (y - cy) * 0.1) < 0.9 && n > 0.12) return k; if (Math.abs(u) < 0.8 && n < -0.36) return k;   // las juntas
      const ray = azar2(x >> 3, y); if (ray > 0.985) l += 0.18; return rampa(M, Math.max(0.02, Math.min(0.99, l)), x, y); });
    // remaches
    for (const [a, b] of [[-42, -26], [42, -26], [-43, 6], [43, 6], [-38, 36], [38, 36], [-30, 58], [30, 58], [-14, -58], [14, -58]]) { R.disco(cx + a, cy + b, 3, k); R.disco(cx + a, cy + b, 2, M[4]); R.pset(cx + a - 1, cy + b - 1, M[5]); }
    // los ojos, dentro de las ranuras
    for (const s of [-1, 1]) { const ex = cx + s * 23; R.poligono([[ex - s * 18, cy - 4], [ex + s * 18, cy - 14], [ex + s * 19, cy + 8], [ex - s * 12, cy + 11]], k); ojo(R, ex, cy, 13, 8, { iris: ['#c88848', '#7a4420', '#3a1c0c'], borde: '#e0a080', blanco: ['#ffffff', '#d8c8c8'] }); }
    zona(R, cx - 46, cy - 20, cx + 46, cy - 3, (x, y) => { const u = Math.abs(x - cx), c = cy - 3 - (u - 4) * 0.24; return u > 4 && u < 45 && y < c && y > c - 5 ? (y > c - 1.4 ? k : rampa(M, 0.72 + (x - cx) / 200, x, y)) : null; });
    // la rejilla de la boca
    R.poligono([[cx - 24, cy + 38], [cx + 24, cy + 38], [cx + 19, cy + 62], [cx - 19, cy + 62]], k); for (let i = -3; i <= 3; i++) { R.rect(cx + i * 6 - 1, cy + 40, cx + i * 6 + 1, cy + 60, M[3]); R.rect(cx + i * 6 - 1, cy + 40, cx + i * 6 - 1, cy + 60, M[5]); }
    // la lágrima
    for (let y = cy + 9; y < cy + 40; y++) { const x = cx + 27 + Math.round(Math.sin(y * 0.2)); R.rect(x - 1, y, x + 1, y, hx('#8ae0ff')); R.pset(x, y, hx('#ffffff')); } R.disco(cx + 27, cy + 42, 5, k); R.disco(cx + 27, cy + 42, 4, hx('#5ac8ff')); R.disco(cx + 26, cy + 41, 2, hx('#ffffff'));
    // los broches dorados
    for (const s of [-1, 1]) { R.disco(cx + s * 62, 170, 9, k); R.disco(cx + s * 62, 170, 7, hx('#d89c20')); R.disco(cx + s * 62 - 2, 168, 3, hx('#fff0a0')); }
  }, { canto: '#b0ffd0', luz: '#80ffb0', dirLuz: 1, f: 0.25 });
  grado(R, { cx: 160, cy: 92, rx: 225, ry: 140, desde: 0.72, max: 0.45 });
  texto(R, [['FOR', '#ffffff', 40], ['HIS', '#ffffff', 40], ['MOTHER', '#ffd23c', 32]], 243, 30, 40, { centro: true, entre: 11 });
};
