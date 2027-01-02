// PRUEBA · EP46: la cara partida: el niño que fue y el gusano en que eligió convertirse
import { grado, halo, fondoZoom, conCanto, rayos, chispas, hx, mez, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { cara, texto, zona, rampa, contorno, ojo } from '/atomo/plato/escenas/mini-frente.js';
import { planeta } from '/atomo/plato/escenas/pa-comun.js';
export default (R, t) => {
  fondoZoom(R, () => planeta(R, t, { encuadre: 'desierto', hora: 'ocaso', t0: 0 }), { cx: 160, cy: 80, s: 1.4, tinte: '#4a0c20', f: 0.6, oscuro: 0.35 });
  const cx = 228, cy = 92; rayos(R, cx, cy, '#ff8a30', 0.55, 20, 0.02); halo(R, cx, cy, 120, 110, '#ffb050', 0.6);
  const G = ['#2a2630', '#4a4650', '#6e6a74', '#96929a', '#c0bcc0', '#e4e0dc'].map(hx), H = ['#4a1408', '#7a2a10', '#b04a1c', '#e07030', '#ffa058'].map(hx), AZ = ['#b0f0ff', '#1c90ff', '#0a3c9c'];
  conCanto(R, () => {
    // el gusano detrás, por la derecha: anillos que rodean la cara
    zona(R, cx, 0, 319, 179, (x, y) => { const d = Math.hypot((x - cx) / 1.0, (y - cy) / 1.12); if (d > 90 && y < cy) return null; if (x - cx > 90 + Math.sin(y * 0.3) * 2) return null; const an = d % 12; return an < 1.6 ? hx('#16121a') : rampa(G, 0.3 + (1 - an / 12) * 0.45 - (x - cx) / 260, x, y); });
    // hombros y ropa del niño
    zona(R, 120, 150, cx - 1, 179, (x, y) => { if (cx - x > 46 + (y - 150) * 1.6) return null; return rampa(['#4a3820', '#7a6038', '#a88850', '#d0b070'].map(hx), 0.7 - (cx - x) / 180 + Math.sin(x * 0.3) * 0.08, x, y); });
    // la cara
    cara(R, cx, cy, { w: 55, h: 76, solo: 'izq', dirLuz: -1, ceja: '#8a3010', rx: 17, ry: 12, altoCeja: 25, inclina: -4, iris: AZ, blanco: ['#a8dcff', '#6ab0f0'], boca: 'seria' });
    cara(R, cx, cy, { w: 55, h: 76, solo: 'der', dirLuz: 1, piel: ['#2a2630', '#4a4650', '#6e6a74', '#8e8a92', '#b8b4b8', '#dcd8d4'], ceja: '#2a2630', gruesoCeja: 5, altoCeja: 21, inclina: 5, rx: 17, ry: 11, iris: AZ, blanco: ['#a8dcff', '#6ab0f0'], boca: 'seria' });
    // la piel de trucha en el lado del gusano: pliegues que siguen la cara, desde la raja hacia fuera
    zona(R, cx + 2, cy - 74, cx + 54, cy + 74, (x, y) => { const n = (y - cy) / 76, a = contorno(n) * 55; if (x - cx > a - 2) return null; const e = ((x - cx - 24) / 23) ** 2 + ((y - cy - 1) / 18) ** 2, m = n > 0.5 && n < 0.74 && x - cx < 24, nar = x - cx < 11 && n > -0.12 && n < 0.48; if (e < 1 || m || nar) return null;
      const p = (y - cy + (x - cx) * (n < 0 ? -0.22 : 0.3) + Math.sin(x * 0.2) * 1.2 + 760) % 9; return p < 1.2 ? hx('#4a4650') : p < 2.4 ? hx('#dcd8d4') : null; });
    // el pelo del niño, revuelto
    zona(R, 150, 0, cx - 1, 110, (x, y) => { const u = (cx - x) / 55, linea = 40 + u * 8 + Math.abs(((x * 1.0) % 13) - 6) * 2.4, arriba = 7 + u * u * 22 + Math.abs(((x + 4) % 15) - 7) * 1.1, lado = u > 0.84 && y < 92 && u < 1.12; if (y < arriba || (y > linea && !lado) || u > 1.12) return null; const s = Math.sin((x - y * 0.5) * 0.5); return y > linea - 1.4 && !lado ? hx('#3a1008') : rampa(H, 0.62 - u * 0.05 + s * 0.24 - y * 0.002, x, y); });
    // la raja entre los dos
    for (let y = 8; y < 168; y++) { const z = Math.round(Math.sin(y * 0.31) * 1.4 + Math.sin(y * 0.13) * 2 + (y % 17 < 3 ? 1 : 0)); R.rect(cx + z - 1, y, cx + z + 1, y, hx('#fff0b0')); R.pset(cx + z - 2, y, hx('#ff9a30')); R.pset(cx + z + 2, y, hx('#ff9a30')); }
  }, { canto: '#ffe0a0' });
  chispas(R, cx, cy, 14, 84, '#ffd060', 26, 3);
  for (let i = 0; i < 420; i++) { const x = Math.round(azar2(i, 1) * 320), y = Math.round(179 - azar2(i, 2) ** 2 * 20); R.rect(x, y, x + (i % 3), y, hx(i % 4 ? '#c8743a' : '#ffc070')); }
  grado(R, { cx: 175, cy: 92, rx: 225, ry: 140, desde: 0.72, max: 0.45 });
  texto(R, [['HE', '#ffffff', 40], ['CHOSE', '#ffd23c', 43], ['THIS', '#ffffff', 52]], 80, 24, 44, { centro: true, entre: 10 });
};
