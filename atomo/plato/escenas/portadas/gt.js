// EP31 · el juego que casi se cancela y nació en Escocia: el coche, enorme, con la policía detrás
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { dundee } from '/atomo/plato/escenas/gt-comun.js';
export default (R, t) => {
  fondoZoom(R, () => dundee(R, t, { encuadre: 'ciudad', lluvia: 0.6 }), { cx: 160, cy: 80, s: 1.4, tinte: '#1a1050', f: 0.4, oscuro: 0.25 });
  halo(R, 140, 50, 90, 80, '#ff2a40', 0.6); halo(R, 296, 50, 90, 80, '#2a6aff', 0.7);
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hx('#3a3a52'), hx('#16162a'), (y - 128) / 52)); for (let i = 0; i < 5; i++) R.poligono([[96 + i * 60, 176], [122 + i * 60, 176], [118 + i * 60, 180], [90 + i * 60, 180]], hx('#ffd84a'));
  const k = hx('#0c0810'), cx = 216, q = (P, c) => R.poligono(P.map(([x, y]) => [cx + x, y]), hx(c));
  conCanto(R, () => { // el coche, de frente
    q([[-50, 72], [-34, 26], [34, 26], [50, 72]], '#0c0810'); q([[-46, 72], [-31, 30], [31, 30], [46, 72]], '#d81a2c'); q([[-40, 70], [-27, 36], [27, 36], [40, 70]], '#0c0810'); q([[-37, 68], [-25, 39], [25, 39], [37, 68]], '#5ac0f0'); q([[-28, 68], [-14, 39], [-4, 39], [-14, 68]], '#c8f0ff');
    for (const d of [-1, 1]) { R.rect(cx + d * 72 - 14, 118, cx + d * 72 + 14, 168, k); R.rect(cx + d * 72 - 10, 122, cx + d * 72 + 10, 164, hx('#2a2a34')); q([[d * 52, 60], [d * 72, 56], [d * 72, 70], [d * 54, 70]], '#0c0810'); q([[d * 54, 62], [d * 69, 59], [d * 69, 67], [d * 55, 67]], '#ee2838'); }
    q([[-92, 100], [-80, 76], [-50, 68], [50, 68], [80, 76], [92, 100], [92, 142], [-92, 142]], '#0c0810'); q([[-88, 101], [-77, 79], [-49, 71], [49, 71], [77, 79], [88, 101], [88, 139], [-88, 139]], '#e01c30'); q([[-77, 82], [-49, 74], [49, 74], [77, 82], [70, 88], [-70, 88]], '#ff6a70'); q([[-22, 74], [-8, 74], [-12, 112], [-28, 112]], '#ffffff'); q([[8, 74], [22, 74], [28, 112], [12, 112]], '#ffffff');
    q([[-40, 114], [40, 114], [34, 132], [-34, 132]], '#0c0810'); for (let i = -30; i <= 30; i += 6) R.rect(cx + i, 117, cx + i + 2, 129, hx('#4a4a5a')); q([[-92, 138], [92, 138], [86, 152], [-86, 152]], '#0c0810'); q([[-88, 141], [88, 141], [83, 149], [-83, 149]], '#a00c20');
    for (const d of [-1, 1]) { q([[d * 48, 100], [d * 84, 94], [d * 86, 116], [d * 50, 118]], '#0c0810'); q([[d * 51, 103], [d * 81, 98], [d * 83, 113], [d * 53, 115]], '#fffbd0'); } }, { canto: '#ffe0d0' });
  for (const d of [-1, 1]) halo(R, cx + d * 68, 107, 44, 30, '#fff6b0', 0.65);
  grande(R, EL.jonesGT, 4, 208, t, { dir: 1, sorpresa: true }, 7, { canto: '#ffe0f0', luz: '#ff5060', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 175, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
