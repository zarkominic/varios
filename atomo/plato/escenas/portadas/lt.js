// EP46 · el hijo que eligió ser un monstruo: el niño y el gusano en el que se convirtió
import { EL, grado, halo, fondoZoom, conCanto, grande, rayos, chispas, hx, mez, pieza, letras, bola, bloque, tinta, cofreGrande, gusanoArena, monton, azar2 } from '/atomo/plato/escenas/mini-grande.js';
import { letoGusano } from '/atomo/plato/escenas/lt-comun.js';
import { planeta } from '/atomo/plato/escenas/pa-comun.js';
export default (R, t) => {
  fondoZoom(R, () => planeta(R, t, { encuadre: 'desierto', hora: 'ocaso', t0: 0 }), { cx: 160, cy: 80, s: 1.4, tinte: '#5a1040', f: 0.45, oscuro: 0.25 });
  rayos(R, 206, 90, '#ffb050', 0.45, 16, 0.02); halo(R, 206, 96, 130, 100, '#ffd080', 0.55);
  conCanto(R, () => letoGusano(R, 212, 186, t, { s: 3.2, dir: -1, mira: [60, 110], sombra: false }), { canto: '#fff0c0' });
  grande(R, EL.letoNinoLT, 8, 206, t, { dir: 1, sorpresa: true }, 6, { canto: '#ffe6b0', luz: '#ffc060', dirLuz: 1, f: 0.35 });
  grado(R, { cx: 180, cy: 96, rx: 215, ry: 135, desde: 0.7, max: 0.55 });
};
