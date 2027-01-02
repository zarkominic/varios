// EP18 · los juegos que te mataban: el caballero, a un paso de la boca del cocodrilo del foso
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande } from '/atomo/plato/escenas/mini-grande.js';
import { reino } from '/atomo/plato/escenas/si-comun.js';
export default (R, t) => {
  fondoZoom(R, () => reino(R, t, { encuadre: 'castillo', salpicon: 0 }), { cx: 170, cy: 60, s: 1.4, tinte: '#2a1a5a', f: 0.35, oscuro: 0.25 });
  halo(R, 214, 100, 130, 90, '#ff9a5a', 0.4);
  for (let y = 142; y < 180; y++) for (let x = 0; x < 320; x++) { const o = Math.sin(x * 0.09 + y * 0.5) + Math.sin(x * 0.21 - y * 0.3); if (y > 145 + o * 1.4) R.pset(x, y, o > 1.1 ? hx('#7ad0f0') : mez(hx('#2a78b8'), hx('#123a6a'), (y - 142) / 38)); }
  // la boca abierta, enorme
  const V = ['#a4e05a', '#6cb83c', '#44902c', '#2a6420'].map(hx), k = hx('#0e1a0c');
  conCanto(R, () => {
    const cx = 236, cy = 120;
    // dentro de la boca
    R.poligono([[312, 118], [150, 26], [136, 60], [250, 112], [140, 160], [154, 178], [320, 178]], k);
    R.poligono([[306, 118], [158, 40], [148, 60], [262, 114], [150, 160], [160, 174], [316, 174]], hx('#8a1a2a')); R.poligono([[300, 130], [250, 128], [172, 164], [190, 174], [300, 174]], hx('#ff7a8a')); R.poligono([[290, 136], [252, 134], [196, 162], [214, 166], [290, 150]], hx('#ffa8b0'));
    // la mandíbula de arriba y la cabeza
    const dibuja = (P, c) => R.poligono(P, c);
    dibuja([[124, 40], [128, 18], [150, 8], [172, 16], [236, 26], [262, 10], [290, 12], [320, 34], [320, 130], [286, 118], [254, 98], [200, 74], [134, 56]], k);
    dibuja([[128, 40], [132, 21], [150, 12], [172, 20], [238, 30], [264, 14], [288, 16], [320, 38], [320, 124], [288, 112], [256, 94], [202, 70], [136, 52]], V[1]);
    dibuja([[134, 30], [150, 14], [172, 22], [238, 32], [264, 16], [288, 18], [320, 40], [320, 60], [280, 44], [236, 48], [170, 34]], V[0]);
    dibuja([[136, 50], [200, 62], [256, 84], [320, 106], [320, 124], [288, 112], [256, 94], [202, 70]], V[2]);
    dibuja([[128, 180], [126, 166], [150, 160], [240, 174], [320, 168], [320, 180]], k); dibuja([[131, 180], [130, 169], [150, 164], [240, 178], [320, 172], [320, 180]], V[1]);
    for (let i = 0; i < 26; i++) { const x = 176 + (i * 37) % 142, y = 34 + (i * 23) % 40 + (x - 176) * 0.16; R.rect(x, y, x + 4, y + 2, V[2]); R.rect(x, y, x + 3, y, V[0]); }
    // los dientes
    for (let i = 0; i < 8; i++) { const x = 140 + i * 19, y = 54 + i * 6.6 + (i > 5 ? 3 : 0); dibuja([[x - 1, y - 3], [x + 13, y + 1], [x + 4, y + 22]], k); dibuja([[x + 1, y - 2], [x + 11, y + 1], [x + 4, y + 18]], hx('#fffbe8')); }
    for (let i = 0; i < 7; i++) { const x = 138 + i * 22, y = 168 + (i % 2); dibuja([[x - 1, y + 2], [x + 14, y + 4], [x + 6, y - 20]], k); dibuja([[x + 1, y + 2], [x + 12, y + 3], [x + 6, y - 15]], hx('#fffbe8')); }
    // el ojo y la nariz
    R.disco(272, 30, 15, k); R.disco(272, 30, 13, hx('#ffe24a')); R.rect(266, 20, 271, 40, k); R.rect(266, 22, 267, 26, hx('#ffffff')); dibuja([[254, 12], [294, 18], [294, 26], [254, 20]], k); dibuja([[256, 10], [294, 14], [294, 21], [256, 17]], V[2]); R.rect(140, 20, 146, 25, k);
  }, { canto: '#e4ffb0' });
  grande(R, EL.graham, 20, 194, t, { dir: 1, sorpresa: true, brazos: true }, 6, { canto: '#ffe6b0', luz: '#ffb070', dirLuz: 1, f: 0.25 });
  grado(R, { cx: 170, cy: 92, rx: 215, ry: 135, desde: 0.7, max: 0.5 });
};
