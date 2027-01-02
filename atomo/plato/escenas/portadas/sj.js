// EP54 · ¿de quién es el tesoro del San José?: el oro enorme bajo el mar, el capitán de 1708 a un lado y la jueza al otro
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { pecio } from '/atomo/plato/escenas/sj-comun.js';
export default (R, t) => {
  fondoZoom(R, () => pecio(R, t, { encuadre: 'corte', camara: 'general', siglos: 0.001 }), { cx: 170, cy: 90, s: 1.4, tinte: '#0a4a7a', f: 0.35, oscuro: 0.3 });
  rayos(R, 160, 100, '#ffe08a', 0.5, 18, 0.02); halo(R, 160, 110, 120, 90, '#ffe08a', 0.7);
  conCanto(R, () => monton(R, 34, 286, 88), { canto: '#fff4b0' });
  // el real de a ocho, enorme, en lo alto
  { const k = hx('#3a2008'); conCanto(R, () => { bola(R, 160, 66, 44, ['#fffbd8', '#ffe884', '#f8c840', '#d89820', '#a86a14'], '#3a2008'); }, { canto: '#fffbe0' }); for (let a = 0; a < 6.283; a += 0.13) R.disco(Math.round(160 + Math.cos(a) * 38), Math.round(66 + Math.sin(a) * 38), 1, hx('#a86a14'));
    R.rect(156, 36, 164, 96, k); R.rect(130, 62, 190, 70, k); R.rect(158, 38, 162, 94, hx('#fff4b0')); R.rect(132, 64, 188, 68, hx('#fff4b0')); for (const [dx, dy] of [[-16, -16], [16, 16]]) { R.rect(160 + dx - 8, 66 + dy - 8, 160 + dx + 8, 66 + dy + 8, k); R.rect(160 + dx - 6, 66 + dy - 6, 160 + dx + 6, 66 + dy + 6, hx('#d89820')); R.rect(160 + dx - 3, 66 + dy - 4, 160 + dx + 3, 66 + dy + 4, hx('#fff4b0')); } for (const [dx, dy] of [[16, -16], [-16, 16]]) { R.poligono([[160 + dx - 8, 66 + dy + 8], [160 + dx - 8, 66 + dy - 6], [160 + dx, 66 + dy - 9], [160 + dx + 8, 66 + dy - 6], [160 + dx + 8, 66 + dy + 8]], k); R.disco(160 + dx, 66 + dy + 1, 4, hx('#fff4b0')); } }
  chispas(R, 160, 90, 110, 60, '#ffffff', 36, 3);
  grande(R, EL.capitanSJ, 0, 210, t, { dir: 1, enfado: true }, 6, { canto: '#ffe6b0', luz: '#ffe08a', dirLuz: 1, f: 0.4 });
  grande(R, EL.magistradaSJ, 230, 210, t, { dir: -1, enfado: true }, 6, { canto: '#ffe6b0', luz: '#ffe08a', dirLuz: -1, f: 0.4 });
  grado(R, { cx: 160, cy: 92, rx: 220, ry: 138, desde: 0.7, max: 0.5 });
};
