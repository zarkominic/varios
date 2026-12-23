// EP17 · los tesoros que nadie ha encontrado: el templario y el grial
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { temple } from '/atomo/plato/escenas/te-comun.js';
export default (R, t) => {
  fondoZoom(R, () => temple(R, t, { encuadre: 'calle', luz: 'noche' }), { cx: 160, cy: 90, s: 1.5, tinte: '#141040', f: 0.45, oscuro: 0.35 });
  rayos(R, 214, 70, '#ffd870', 0.65, 20, 0.02); halo(R, 214, 80, 120, 110, '#fff0a0', 0.7);
  const cx = 214, k = hx('#2a1406'), A = ['#fffbd8', '#ffe070', '#f0b030', '#b87818', '#744410'].map(hx);
  const perfil = (y) => y < 18 ? 0 : y < 28 ? 54 : y < 92 ? Math.round(52 * Math.sqrt(1 - ((y - 28) / 66) ** 2) + 2) : y < 104 ? 10 : y < 118 ? Math.round(17 * Math.sqrt(Math.max(0, 1 - ((y - 111) / 8) ** 2)) + 8) : y < 140 ? 8 : y < 160 ? Math.round(10 + (y - 140) * 1.7) : y < 172 ? 46 : 0;
  conCanto(R, () => { for (let y = 18; y < 172; y++) { const w = perfil(y); for (let x = -w; x <= w; x++) { const u = x / Math.max(1, w), l = Math.abs(u + 0.35) * 3 + (y === 28 || y === 160 ? 1.2 : 0); R.pset(cx + x, y, Math.abs(x) > w - 2 || y === 18 || y === 171 ? k : (y > 19 && y < 26) ? A[Math.min(4, Math.floor(l * 0.9))] : A[Math.min(4, Math.floor(l + ((x + y) % 2 ? 0.25 : 0)))]); } }
    for (const [x, c] of [[-34, '#e02838'], [-12, '#2a6ae0'], [12, '#30b050'], [34, '#e02838']]) { R.disco(cx + x, 46, 7, k); R.disco(cx + x, 46, 5, hx(c)); R.rect(cx + x - 3, 43, cx + x - 1, 44, hx('#ffffff')); } R.rect(cx - 36, 60, cx + 36, 62, A[3]); R.rect(cx - 36, 60, cx + 36, 60, A[0]); }, { canto: '#fffbe0' });
  chispas(R, cx, 70, 96, 70, '#fff4b0', 40, 5);
  grande(R, EL.templario, 14, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#fff4c8', luz: '#ffe080', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.68, max: 0.55 });
};
