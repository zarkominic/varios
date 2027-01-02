// PRUEBA · EP50: Enoc de frente, con los ojos muy abiertos, y el libro abierto que lo ilumina desde abajo
import { grado, halo, fondoZoom, conCanto, rayos, chispas, hx, mez, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { cara, texto, zona, rampa, contorno, tr } from '/atomo/plato/escenas/mini-frente.js';
import { qumran } from '/atomo/plato/escenas/en-comun.js';
export default (R, t) => {
  fondoZoom(R, () => qumran(R, t, { encuadre: 'cueva' }), { cx: 160, cy: 80, s: 1.4, tinte: '#2a1230', f: 0.6, oscuro: 0.5 });
  rayos(R, 232, 150, '#ffd870', 0.6, 26, 0.02); halo(R, 232, 150, 130, 90, '#fff0a0', 0.7);
  const cx = 84, cy = 88, B = ['#6a6470', '#9a96a0', '#c8c4c8', '#e8e6e4', '#ffffff'].map(hx), M = ['#3a1c18', '#6a3420', '#9a5a30', '#c88a48'].map(hx);
  conCanto(R, () => {
    zona(R, 0, 140, 190, 179, (x, y) => { const a = 58 + (y - 140) * 1.5; if (Math.abs(x - cx) > a) return null; const f = Math.sin((x - cx) * 0.22 + Math.abs(y - 140) * 0.03); return rampa(M, 0.45 + (x - cx) / 200 + f * 0.2, x, y); });
    // la melena detrás: redonda arriba, abierta sobre los hombros
    zona(R, 0, 0, 190, 179, (x, y) => { const n = (y - 74) / 68, a = n < 0 ? 63 * Math.sqrt(Math.max(0, 1 - n * n)) : 63 + n * n * 9 + Math.sin(y * 0.3) * 1.5; if (a < 6) return null; const u = (x - cx) / a; if (Math.abs(u) > 1) return null; const s = Math.sin(u * 17 + Math.sin(y * 0.06) * 1.5) + 0.5 * Math.sin(u * 39 + y * 0.05); return rampa(B, 0.36 + u * 0.24 + s * 0.13, x, y); });
    cara(R, cx, cy, { w: 49, h: 70, edad: 1, piel: ['#4a2018', '#7c4028', '#b06c40', '#d49460', '#f0bc80', '#ffe0a8'], ceja: '#e8e6e4', gruesoCeja: 8, altoCeja: 25, inclina: -3, rx: 16, ry: 12, iris: ['#ffe070', '#c88818', '#6a3c08'], boca: 'nada' });
    // el pelo de arriba y la barba
    zona(R, 20, 4, 148, 80, (x, y) => { const v = (x - cx) / 63, sup = 74 - 68 * Math.sqrt(Math.max(0, 1 - v * v)), u = (x - cx - 4) / 50, linea = 25 + Math.pow(Math.abs(u), 2.2) * 34 + Math.sin(x * 0.7) * 1.4; if (Math.abs(v) >= 1 || y < sup || y > linea) return null; const s = Math.sin(Math.abs(u) * 14 - y * 0.16) + 0.5 * Math.sin(u * 31 + y * 0.1); return y > linea - 1.2 ? hx('#5a5460') : Math.abs(x - cx - 4) < 1 ? hx('#7a7480') : rampa(B, 0.55 + v * 0.22 + s * 0.13, x, y); });
    zona(R, 20, 88, 150, 179, (x, y) => { const u = (x - cx) / 49, sup = 121 - Math.abs(u) * 5 - Math.max(0, Math.abs(u) - 0.62) * 70; if (Math.abs(u) > 1.03 || y < sup) return null;
      const e = (u / 0.27) ** 2 + ((y - 137) / 9) ** 2; if (e < 1) return e > 0.6 ? hx('#8a3c2c') : y < 133 ? hx('#fff4e4') : hx('#2a0a10');
      const big = y < 131 - Math.abs(u) * -10 && Math.abs(u) < 0.6, s = big ? Math.sin(Math.abs(u) * 26 - y * 0.34) : Math.sin(u * 15 + Math.sin(y * 0.08) * 1.3) + 0.5 * Math.sin(u * 34 - y * 0.07); return y < sup + 1.2 ? hx('#6a6470') : rampa(B, 0.52 + u * 0.24 + s * 0.13 + (big ? 0.08 : 0), x, y); });
  }, { canto: '#fff4c8', luz: '#ffd860', dirLuz: 1, f: 0.45 });
  // el libro abierto, con la luz que sale
  const lx = 236, k = hx('#1c0c08');
  conCanto(R, () => { R.poligono([[lx - 76, 140], [lx, 154], [lx + 76, 140], [lx + 82, 176], [lx, 186], [lx - 82, 176]], hx('#6a3018'));
    for (const s of [-1, 1]) zona(R, lx - 78, 120, lx + 78, 179, (x, y) => { const u = (x - lx) * s; if (u < 1 || u > 74) return null; const a = 144 - Math.sin(u / 74 * Math.PI) * 12, b = 170 + 4 - u * 0.08; if (y < a || y > b) return null; const f = (y - a) / (b - a); if (y > b - 3) return hx('#c09850'); if (u > 10 && u < 66 && f > 0.16 && f < 0.84 && Math.round(f * 26) % 4 === 0 && azar2(x >> 2, Math.round(f * 26)) > 0.22) return hx(azar2(x >> 4, y) > 0.86 ? '#c83c28' : '#7a5030'); return hx(u < 8 ? '#f0d890' : '#fffbe0'); });
    R.rect(lx - 1, 142, lx, 176, k); }, { canto: '#ffffff', grosor: 1 });
  halo(R, lx, 136, 90, 26, '#ffffff', 0.55); chispas(R, lx, 118, 80, 22, '#fff0a0', 34, 5);
  grado(R, { cx: 175, cy: 92, rx: 225, ry: 140, desde: 0.72, max: 0.45 });
  texto(R, [['LEFT', '#ffffff'], ['OUT', '#ffd23c', 66]], 238, 9, 56, { centro: true, entre: 9 });
};
