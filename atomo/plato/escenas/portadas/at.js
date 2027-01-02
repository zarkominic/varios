// EP26 · Atari enterró su peor juego en el desierto: el cartucho, enorme, saliendo de la arena
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { desierto } from '/atomo/plato/escenas/at-comun.js';
import { PIEZAS_AT as P } from '/atomo/plato/kits/pixel-chibi.js';
export default (R, t) => {
  fondoZoom(R, () => desierto(R, t, { encuadre: 'vertedero83', noche: true, camion: 0 }), { cx: 160, cy: 60, s: 1.4, tinte: '#2a1a5a', f: 0.4, oscuro: 0.2 });
  rayos(R, 216, 96, '#ffb050', 0.55, 16, 0.03); halo(R, 216, 90, 120, 100, '#ffd080', 0.65);
  const k = hx('#0c0a12');
  // el cartucho: negro, con sus acanaladuras y la etiqueta del foso
  const cx = 218, cy = 86, a = 0.14, q = (x, y) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
  conCanto(R, () => { for (let y = 0; y < 180; y++) for (let x = 130; x < 312; x++) { const X = Math.round((x - cx) * Math.cos(a) + (y - cy) * Math.sin(a)), Y = Math.round(-(x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)); if (Math.abs(X) > 60 || Y < -74 || Y > 90) continue; const b = Math.abs(X) > 58 || Y < -72;
      let c = b ? k : Y < -56 ? hx(Math.floor((X + 60) / 6) % 2 ? '#2a2834' : '#46445a') : hx(X < -50 ? '#5a5870' : X > 50 ? '#22202c' : '#36343f');
      if (Math.abs(X) < 47 && Y > -48 && Y < 50) { c = Math.abs(X) > 44 || Y < -45 || Y > 47 ? hx('#fff6dc') : Y < -26 ? hx('#e02c34') : Y < 14 ? mez(hx('#2a1a6a'), hx('#f07a3a'), (Y + 26) / 40) : hx('#c8803a');
        if (Y >= 14 && Math.abs(X) < 26) c = hx(Y > 40 ? '#1a0c10' : '#3a1c14'); if (Y > -44 && Y < -28 && Math.abs(X) < 40) { const l = Math.floor((X + 40) / 16), m = (X + 40) % 16; if (l < 5 && m < 11 && !(m > 3 && m < 8 && Y > -40 && Y < -32)) c = hx('#ffffff'); } const d = Math.hypot(X - 26, Y + 12); if (d < 7) c = hx('#fff0a0'); }
      R.pset(x, y, c); } }, { canto: '#ffe6a8' });
  // la figurita que cae al foso
  { const [x, y] = q(0, 12).map(Math.round); R.rect(x - 4, y - 14, x + 4, y - 6, k); R.rect(x - 3, y - 13, x + 3, y - 7, hx('#f8d0a0')); R.rect(x - 5, y - 5, x + 5, y + 5, hx('#58d040')); R.rect(x - 9, y - 12, x - 6, y - 3, hx('#58d040')); R.rect(x + 6, y - 12, x + 9, y - 3, hx('#58d040')); R.rect(x - 5, y + 6, x - 2, y + 11, hx('#58d040')); R.rect(x + 2, y + 6, x + 5, y + 11, hx('#58d040')); }
  // la arena que lo tapa por abajo
  for (let x = 0; x < 320; x++) { const y0 = 158 - Math.round(Math.exp(-(((x - 216) / 70) ** 2)) * 22 + Math.sin(x * 0.11) * 2); for (let y = y0; y < 180; y++) R.pset(x, y, hx(y < y0 + 2 ? '#ffe0a0' : (x * 7 + y * 11) % 13 < 2 ? '#a8703a' : y > y0 + 16 ? '#b87c40' : '#d89c58')); }
  for (let i = 0; i < 40; i++) { const v = Math.sin(i * 12.98) * 43758.5, u = v - Math.floor(v), w = (Math.sin(i * 78.2) * 12345.6 % 1 + 1) % 1; R.rect(Math.round(136 + u * 164), Math.round(142 - w * 34), Math.round(136 + u * 164) + 2, Math.round(142 - w * 34) + 2, hx(i % 2 ? '#ffd898' : '#d89c58')); }
  grande(R, EL.warshaw, 10, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe6b0', luz: '#ffc070', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
