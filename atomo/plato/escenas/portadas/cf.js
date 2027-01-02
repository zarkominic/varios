// EP32 · los nueve cofres enterrados: la joya, enorme, en el hoyo
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { hoy } from '/atomo/plato/escenas/cf-comun.js';
export default (R, t) => {
  fondoZoom(R, () => hoy(R, t, { encuadre: 'parque' }), { cx: 160, cy: 40, s: 1.4, tinte: '#0a3a2a', f: 0.35, oscuro: 0.2 });
  for (let y = 62; y < 180; y++) for (let x = 0; x < 320; x++) { const y0 = 66 + Math.round(Math.sin(x * 0.04) * 4 + Math.sin(x * 0.17) * 1.5); if (y < y0) continue; const n = azar2(x >> 2, y >> 2); R.pset(x, y, hx(y < y0 + 3 ? '#8ad85a' : y < y0 + 8 ? '#3e8a38' : n > 0.95 ? '#9a7a58' : n > 0.6 ? '#5c3a22' : '#4c2e1a')); }
  const cx = 212, cy = 108, k = hx('#0a0a18');
  for (let y = 56; y < 180; y++) for (let x = 110; x < 314; x++) { const d = Math.hypot((x - cx) / 96, (y - cy) / 78) + Math.sin(x * 0.2) * 0.02 + Math.sin(y * 0.3) * 0.02; if (d < 1 && y > 62) R.pset(x, y, mez(hx('#3a2030'), hx('#120810'), 1 - d)); }
  rayos(R, cx, cy, '#7affd0', 0.5, 16, 0.03, 120); halo(R, cx, cy, 100, 80, '#5affc0', 0.6);
  // la esmeralda tallada
  const q = (P, c) => R.poligono(P.map(([x, y]) => [cx + x, cy + y]), hx(c));
  conCanto(R, () => { q([[-34, -52], [34, -52], [62, -22], [62, 20], [34, 54], [-34, 54], [-62, 20], [-62, -22]], '#04241c');
    q([[-33, -49], [33, -49], [20, -28], [-20, -28]], '#c8ffe4'); q([[-36, -47], [-23, -27], [-38, -12], [-59, -21]], '#7affc8'); q([[36, -47], [59, -21], [38, -12], [23, -27]], '#3ce0a0'); q([[-59, -18], [-38, -9], [-38, 9], [-59, 18]], '#4af0b0'); q([[59, -18], [59, 18], [38, 9], [38, -9]], '#18a070'); q([[-59, 21], [-38, 12], [-22, 28], [-34, 51]], '#1cb880'); q([[59, 21], [34, 51], [22, 28], [38, 12]], '#0a6a4a'); q([[-31, 51], [-20, 30], [20, 30], [31, 51]], '#0e8a60');
    q([[-20, -26], [20, -26], [36, -10], [36, 10], [20, 27], [-20, 27], [-36, 10], [-36, -10]], '#2ad898'); q([[-20, -26], [6, -26], [-26, 20], [-36, 10], [-36, -10]], '#8affd4'); q([[-14, -22], [-6, -22], [-28, 8], [-32, 2], [-32, -6]], '#ffffff'); }, { canto: '#e8fff4', grosor: 1 });
  chispas(R, cx, cy, 86, 66, '#c8ffe8', 26, 9);
  grande(R, EL.buscadorCF, 6, 206, t, { dir: 1, sorpresa: true }, 7, { canto: '#e8ffe0', luz: '#7affd0', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
