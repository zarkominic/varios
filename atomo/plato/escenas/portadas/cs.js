// EP55 · la pirata que venció a un imperio: Ching Shih, enorme, ante las velas rojas de su flota
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { junco } from '/atomo/plato/escenas/cs-comun.js';
export default (R, t) => {
  fondoZoom(R, () => junco(R, t, { encuadre: 'popa', camara: 'general', hora: 'atardecer' }), { cx: 230, cy: 60, s: 1.6, tinte: '#ff7a30', f: 0.35, oscuro: 0.1 });
  R.disco(214, 70, 58, hx('#ffb040')); R.disco(214, 70, 52, hx('#ffe48a')); halo(R, 214, 70, 130, 90, '#ffd070', 0.5);
  for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { const o = Math.sin(x * 0.08 + y * 0.6) + Math.sin(x * 0.19 - y * 0.35); R.pset(x, y, o > 1.15 ? hx('#ffc878') : mez(hx('#a83a4a'), hx('#2a1440'), (y - 134) / 46)); }
  const k = hx('#1a0808'), S = ['#ff6a50', '#e03030', '#b01c28', '#7a0e1e'].map(hx);
  const junk = (cx, base, s) => conCanto(R, () => { const vela = (x, y, w, h) => { R.rect(cx + (x - 1.5) * s, base - (y + 8) * s, cx + (x + 1.5) * s, base - 8 * s, k); for (let j = 0; j < h * s; j++) { const u = j / (h * s), a = cx + (x - w * (0.35 + u * 0.12)) * s, b = cx + (x + w * (0.45 + Math.sin(u * 2.6) * 0.22)) * s, yy = Math.round(base - (y + 4) * s + j); for (let X = Math.round(a); X <= b; X++) { const q = Math.floor(u * 7), l = u * 7 - q; R.pset(X, yy, X < a + 1.2 || X > b - 1.2 || j < 1.5 || l < 0.12 ? k : S[Math.min(3, Math.floor((X - a) / (b - a) * 2.4 + (l > 0.8 ? 1 : 0)))]); } } };
    vela(-26, 58, 34, 42); vela(4, 78, 48, 60); vela(34, 54, 28, 38);
    R.poligono([[cx - 58 * s, base - 16 * s], [cx - 44 * s, base - 9 * s], [cx + 38 * s, base - 9 * s], [cx + 58 * s, base - 22 * s], [cx + 46 * s, base + 7 * s], [cx - 40 * s, base + 7 * s]], k); R.poligono([[cx - 54 * s, base - 13 * s], [cx - 43 * s, base - 7 * s], [cx + 39 * s, base - 7 * s], [cx + 54 * s, base - 18 * s], [cx + 44 * s, base + 5 * s], [cx - 38 * s, base + 5 * s]], hx('#8a4a24')); R.rect(cx - 44 * s, base - 5 * s, cx + 44 * s, base - 3 * s, hx('#e8b040')); }, { canto: '#fff0b0' });
  junk(292, 138, 0.5); junk(136, 138, 0.5); junk(216, 156, 1.6);
  grande(R, EL.chingCS, 8, 210, t, { dir: 1, sonrisa: true }, 7, { canto: '#ffe6b0', luz: '#ffc060', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
