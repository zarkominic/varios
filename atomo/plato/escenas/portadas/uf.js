// EP56 · los archivos ovni del Pentágono: la carpeta se abre y el platillo sale de ella
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { archivo } from '/atomo/plato/escenas/uf-comun.js';
export default (R, t) => {
  fondoZoom(R, () => archivo(R, t, { encuadre: 'sala' }), { cx: 160, cy: 80, s: 1.4, tinte: '#04182c', f: 0.5, oscuro: 0.35 });
  const cx = 212, k = hx('#0a1018'); halo(R, cx, 80, 120, 100, '#8affd8', 0.6);
  // la caja abierta y sus carpetas
  conCanto(R, () => { R.poligono([[cx - 88, 118], [cx + 88, 118], [cx + 78, 180], [cx - 78, 180]], k); for (let i = 0; i < 6; i++) { const x = cx - 74 + i * 22; R.rect(x, 104 - (i % 3) * 5, x + 40, 130, k); R.rect(x + 2, 106 - (i % 3) * 5, x + 38, 130, hx(i % 2 ? '#e8cc88' : '#f8e4ac')); R.rect(x + 6, 100 - (i % 3) * 5, x + 22, 107 - (i % 3) * 5, hx(i % 2 ? '#e8cc88' : '#f8e4ac')); } R.poligono([[cx - 85, 122], [cx + 85, 122], [cx + 76, 180], [cx - 76, 180]], hx('#b88a54')); R.poligono([[cx - 85, 122], [cx + 85, 122], [cx + 84, 128], [cx - 84, 128]], hx('#e0b47a')); }, { canto: '#fff0c8' });
  // la etiqueta con lo que de verdad pone encima: tachones negros
  R.rect(cx - 46, 138, cx + 46, 172, k); R.rect(cx - 44, 140, cx + 44, 170, hx('#fffbe8')); for (const [a, b, y] of [[-38, 6, 145], [12, 38, 145], [-38, 24, 154], [-38, -10, 163], [-4, 38, 163]]) R.rect(cx + a, y, cx + b, y + 4, k);
  // el haz y el platillo
  const B = R.buf; for (let y = 58; y < 122; y++) for (let x = 0; x < 320; x++) { const w = 26 + (y - 58) * 0.75; if (Math.abs(x - cx) < w) B[y * 320 + x] = mez(B[y * 320 + x], hx('#d8fff0'), 0.62 * (1 - Math.abs(x - cx) / w * 0.5)); }
  conCanto(R, () => { for (let y = -36; y <= 0; y++) for (let x = -34; x <= 34; x++) { const e = (x / 34) ** 2 + (y / 36) ** 2; if (e <= 1) R.pset(cx + x, 46 + y, e > 0.9 ? k : hx(x < -8 && y < -10 && e < 0.62 ? '#ffffff' : y < -18 ? '#a8f8ff' : '#5ad0e8')); }
    for (let y = -17; y <= 17; y++) for (let x = -84; x <= 84; x++) { const e = (x / 84) ** 2 + (y / 17) ** 2; if (e > 1) continue; const l = y / 17 + x / 260; R.pset(cx + x, 52 + y, e > 0.93 ? k : hx(l < -0.5 ? '#ffffff' : l < -0.1 ? '#d0dce8' : l < 0.3 ? '#98a8c0' : l < 0.65 ? '#64748e' : '#3e4a62')); }
    for (let i = -3; i <= 3; i++) { R.disco(cx + i * 21, 55 + 3 - Math.abs(i), 5, k); R.disco(cx + i * 21, 55 + 3 - Math.abs(i), 3, hx(i % 2 ? '#ffe04a' : '#ff5a5a')); } }, { canto: '#e0fff4' });
  grande(R, EL.agente1UF, 6, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#d8fff0', luz: '#8affd8', dirLuz: 1, f: 0.4 });
  grado(R, { cx: 180, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
