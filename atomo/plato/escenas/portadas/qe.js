// EP52 · quién es quién en Doomsday: la máscara enorme detrás y el reparto en fila
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
export default (R, t) => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hx('#1c7a4a'), hx('#03100a'), Math.min(1, Math.hypot(x - 160, (y - 60) * 1.2) / 190 + ((x * 5 + y * 3) % 8) / 90)));
  rayos(R, 160, 60, '#7affb0', 0.45, 20, 0.02); halo(R, 160, 64, 110, 90, '#b8ffd0', 0.6);
  grande(R, EL.doom, 78, 254, t, { dir: 1 }, 11, { canto: '#d8ffe4', luz: '#c0ffd8', dirLuz: 1, f: 0.25 });
  tinta(R, (x, y) => y > 90 ? ['#02100a', Math.min(0.6, (y - 90) / 70)] : null);
  const F = [['steve', 0, '#9ac8ff'], ['thor', 64, '#ffe08a'], ['sue', 128, '#a8e8ff'], ['shuri', 192, '#d8b0ff'], ['loki', 254, '#b8ff9a']];
  for (const [q, x, c] of F) if (EL[q]) grande(R, EL[q], x, 206, t, { dir: x > 120 ? -1 : 1, enfado: true }, 4, { canto: '#ffffff', luz: c, dirLuz: x > 120 ? 1 : -1, f: 0.3 });
  grado(R, { cx: 160, cy: 92, rx: 225, ry: 140, desde: 0.72, max: 0.45 });
};
