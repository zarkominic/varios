// EP28 · cambiaron la fórmula y el país se enfadó: la lata roja, enorme, y la protesta
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { rebelion } from '/atomo/plato/escenas/nc-comun.js';
export default (R, t) => {
  fondoZoom(R, () => rebelion(R, t, { encuadre: 'calle' }), { cx: 160, cy: 80, s: 1.4, tinte: '#0a3a5a', f: 0.45, oscuro: 0.25 });
  rayos(R, 218, 84, '#fff0c0', 0.5, 18, 0.02); halo(R, 218, 90, 110, 110, '#ffe0b0', 0.5);
  const k = hx('#1a060a'), cx = 218;
  conCanto(R, () => { for (let y = 8; y < 176; y++) { const w = y < 22 ? 40 + (y - 8) * 0.9 : y > 164 ? 53 - (y - 164) * 0.9 : 53; for (let x = Math.ceil(cx - w); x <= cx + w; x++) { const u = (x - cx) / w, metal = y < 20 || y > 166, l = Math.abs(u + 0.35); R.pset(x, y, Math.abs(u) > 1 - 1.5 / w || y === 8 || y === 175 || y === 20 || y === 166 ? k : metal ? hx(l < 0.2 ? '#ffffff' : l < 0.7 ? '#c0c8d8' : '#7a8498') : hx(l < 0.1 ? '#ff8a8a' : l < 0.45 ? '#ee2436' : l < 0.95 ? '#c81226' : '#8c0818')); } }
    // el estallido amarillo con lo que de verdad llevaba escrito: NEW
    const E = (r1, r2) => { const P = []; for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, r = i % 2 ? r2 : r1; P.push([cx + Math.cos(a) * r, 92 + Math.sin(a) * r * 0.86]); } return P; }; R.poligono(E(66, 50), k); R.poligono(E(62, 47), hx('#ffd820')); R.poligono(E(50, 42), hx('#fff07a'));
    letras(R, 'NEW', cx - 41, 77, 6, '#c81226', '#5a0410'); }, { canto: '#fff4d8' });
  grande(R, EL.mullins, 14, 208, t, { dir: 1, enfado: true }, 7, { canto: '#ffe6d0', luz: '#ffd0a0', dirLuz: 1, f: 0.3 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
