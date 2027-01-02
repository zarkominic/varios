E = {}

E['aa-gancho'] = ('Gancho', '''// AA-GANCHO (frases 1–3), sin cartela. Diez planos (cortes en la palabra):
// 1. LA MINIATURA: el hotel de Davos de noche bajo los Alpes; sobre las montañas, con su borde de sueño, el cielo de su
//    libro (la rueda, la losa-cohete y el colibrí) que se enciende; von Däniken vuelve por la acera, se para a mirarlo y
//    en «astronauts» (golpe) levanta los brazos; un huésped con los esquís pasa por delante sin ver nada;
// 2. «His name was»: la ventana de la oficina de cerca: él teclea; Atom llega por la nieve y le señala; en «Denneken» él le
//    saluda con la mano y sonríe, y en «he ran a hotel» vuelve a teclear;
// 3. «and his book»: el río Quebar con la visión de fuego; Ezequiel camina por la senda y en «wheel» las ruedas destellan
//    y él retrocede asombrado;
// 4. «the stone lid»: la losa de Pakal de lado en la penumbra; Atom la barre con la linterna y en «tomb» se lee el cohete
//    (sueño) y Atom se asombra;
// 5. «lines»: la pampa de Nazca desde el aire con el colibrí y la avioneta; en «visitors from space», en su burbuja de sueño,
//    un platillo baja sobre una recta y un astronauta sale a la pista;
// 6. «But he wasn't the first»: una calle de Núremberg al alba; el tendero abre los postigos en «look up» y la vecina del
//    cesto se para y mira arriba en «see something»: en el cielo empiezan las esferas;
// 7. «a German city»: la plaza de Núremberg; dos vecinos llegan corriendo y en «battle» señalan la batalla del cielo;
// 8. «Texas»: la cocina de Aurora: el periódico cae sobre la mesa del desayuno en «paper» con el grabado del dirigible; el
//    granjero se asombra en «crashed» y lo señala en «Martian»;
// 9. «So let's check»: el estudio: Atom entra, y en «one piece at a time» dibuja en la pizarra la rueda, la losa y el
//    colibrí, y en «question» les pone la interrogación; la maqueta (la esfera) cuelga del techo;
// 10. «If they weren't aliens»: la mesa del estudio: Atom piensa bajo la esfera, la empuja en «seeing them» y en «history»
//    salta la interrogación.''', r'''
const ease = (u) => u * u * (3 - 2 * u), voz = (t) => E.energia(t);
const a = (f) => en('promesa', f), b = (f) => en('daniken', f), c = (f) => en('pregunta', f);
const P2 = a(1.07), P3 = b(0.267), P4 = b(0.533), P5 = b(0.75), P6 = b(1.01), P7 = c(0.166), P8 = c(0.329), P9 = c(0.577), P10 = c(0.812);
const K = hex('#1a1424'), TIZA = hex('#e8eee0'), TIZAS = hex('#9aaa9a');
const pulso = (cx, cy, r0, u, col) => { if (u > 0 && u < 1) R.anillo(cx, cy, Math.round(r0 + u * 12), col, u > 0.5 ? 2 : 0); };

// 1 · la miniatura: el hotel nevado de noche y el cielo de su libro; golpe en «astronauts»
const dioses = a(0.79), golpe = a(0.878);
const p1 = (t) => {
  const s = Math.min(1, 0.3 + 0.5 * ease(tramo(t, 0.4, dioses)) + 0.2 * ease(tramo(t, golpe - 0.15, golpe + 0.15)));
  const o = { encuadre: 'exterior', camara: 'general', hora: 'noche', sueno: s };
  T.hotel(R, t, o);
  const d = tramo(t, golpe, golpe + 0.7); for (const [cx, cy] of [[30, 46], [78, 46], [124, 48]]) pulso(cx, cy, 8, d, hex('#cfe6ff'));
  // él vuelve por la acera, se para y mira su cielo; en «astronauts», los brazos arriba
  const u = tramo(t, 0.2, 3.2), x = Math.round(lerp(292, 150, ease(u)));
  R.actor(EL.danikenAA, x, 168, t, { dir: -1, anda: u > 0 && u < 1, sorpresa: t > dioses - 0.4 && t < golpe, brazos: t > golpe && t < golpe + 0.9, dedo: t >= golpe + 0.9, sonrisa: t > golpe });
  // un huésped con los esquís al hombro pasa por delante sin mirar arriba
  const v = tramo(t, 0.6, 6.9), xh = Math.round(lerp(334, 40, v));
  // un huésped con su maleta pasa por delante sin mirar arriba
  const mal = R.actor(EL.huespedAA, xh, 177, t, { dir: -1, anda: v > 0 && v < 1, sostiene: true });
  { const [mx, my] = mal.mano, by = my + 2 + (Math.floor(t * 5) % 2); R.rect(mx - 6, by, mx + 3, by + 7, K); R.rect(mx - 5, by + 1, mx + 2, by + 6, hex('#8a4a2a')); R.rect(mx - 5, by + 1, mx + 2, by + 1, hex('#b8743a')); R.rect(mx - 2, by - 1, mx, by, K); R.pset(mx - 4, by + 3, hex('#e8c060')); R.pset(mx + 1, by + 3, hex('#e8c060')); }
  T.hotelDelante(R, t, o);
};

// 2 · la ventana de la oficina: teclea; Atom llega por la nieve; en «Denneken» le saluda
const nombre = b(0.075), corre = b(0.144);
const p2 = (t) => {
  const escribe = t < nombre - 0.5 || t > corre;
  const o = { encuadre: 'exterior', camara: 'cerca', tecleo: escribe };
  const g = T.hotel(R, t, o);
  R.recorte(g.ventana ?? [92, 48, 228, 140]);
  R.actor(EL.danikenAA, 156, 138, t, { dir: 1, sonrisa: !escribe, dedo: t > nombre - 0.3 && t < corre - 0.2, habla: !escribe && t > nombre && Math.sin(t * 9) > 0 });
  R.recorte(null);
  T.hotelDelante(R, t, o);
  const ua = tramo(t, P2 + 0.1, P2 + 1.6), xa = Math.round(lerp(338, 262, ease(ua)));
  T.AT.atom(R, xa, 176, t, { s: 1.3, dir: -1, pose: ua < 1 ? 'camina' : t > b(0.02) && t < corre ? (t > nombre ? 'saluda' : 'senala') : 'quieto', cara: t > nombre ? 'sonrisa' : 'normal', habla: voz(t) * 0.3 });
};

// 3 · el río Quebar con la visión; en «wheel» las ruedas destellan y Ezequiel retrocede
const rueda = b(0.472);
const p3 = (t) => {
  const o = { encuadre: 'orilla', camara: 'general', vision: 1, viento: 0.4 + 0.6 * tramo(t, rueda, rueda + 0.5) };
  const g = T.quebar(R, t, o);
  const u = tramo(t, P3 + 0.1, rueda - 0.5), x = Math.round(lerp(84, 146, ease(u))), atras = ease(tramo(t, rueda, rueda + 0.5));
  R.actor(EL.ezequielAA, x - Math.round(atras * 10), 160, t, { dir: 1, anda: (u > 0 && u < 1) || (atras > 0 && atras < 1), sorpresa: t > rueda - 0.1, brazos: t > rueda + 0.5 });
  const d = tramo(t, rueda, rueda + 0.8);
  for (const r of g.ruedas ?? []) { const [rx, ry] = Array.isArray(r) ? r : [r.x, r.y]; pulso(Math.round(rx), Math.round(ry), 10, d, hex('#ffe9a0')); }
  T.quebarDelante(R, t, o);
};

// 4 · la losa de Pakal de lado; Atom la barre con la linterna y en «tomb» se lee el cohete
const tapa = b(0.59), tumba = b(0.668);
const p4 = (t) => {
  const sue = ease(tramo(t, tapa, tumba)), w = ease(tramo(t, P4 + 0.3, tumba - 0.2));
  const lx = Math.round(lerp(232, 70, w) + Math.sin(t * 3) * 4), ly = Math.round(lerp(120, 84, w) + Math.cos(t * 2.3) * 3);
  T.palenque(R, t, { encuadre: 'cripta', camara: 'cerca', lado: true, sueno: sue, linterna: [lx, ly] });
  const at = T.AT.atom(R, 290, 178, t, { s: 1.4, dir: -1, pose: 'sostiene', cara: t > tumba ? 'sorpresa' : 'normal', habla: voz(t) * 0.3 });
  const [mx, my] = at.mano;
  T.c_gagAA(R, mx - 4, my, t, { tipo: 'linterna', dir: Math.atan2(ly - my, lx - mx), largo: 1.6, encendida: true });
};

// 5 · Nazca desde el aire; en «visitors from space», en su sueño, baja un platillo a la pista
const visit = b(0.913);
const p5 = (t) => {
  T.nazca(R, t, { encuadre: 'aire', camara: 'general', figura: 'colibri' });
  const u = tramo(t, b(0.85), visit + 0.1), sal = tramo(t, visit + 0.45, P6 - 0.15);
  if (u <= 0) return;
  const cx = 250, cy = 112, rad = Math.round(4 + 30 * ease(Math.min(1, u * 2.4)));
  const aclara = (p, k) => (0xff000000 | (Math.min(255, ((p >> 16) & 255) + 80 * k) << 16) | (Math.min(255, ((p >> 8) & 255) + 46 * k) << 8) | Math.min(255, (p & 255) + 14 * k)) >>> 0;
  // la burbuja de sueño (como el cielo de su libro): luz azul tramada, borde ondulado de luz y motas que flotan
  for (let y = cy - rad - 3; y <= cy + rad + 3; y++) for (let x = cx - Math.round(rad * 1.3) - 4; x <= cx + Math.round(rad * 1.3) + 4; x++) {
    const an = Math.atan2(y - cy, (x - cx) / 1.3), rb = rad + Math.sin(an * 7 + t * 2) * 1.6, dd = Math.hypot((x - cx) / 1.3, y - cy);
    if (dd > rb + 1.5 || y < 48 || x > 318) continue;
    if (dd > rb - 0.5) R.pset(x, y, (x + y + Math.floor(t * 8)) % 3 ? hex('#8ab8ff') : hex('#e8f4ff'));
    else if (dd > rb - 3) R.pset(x, y, aclara(R.pget(x, y), 0.9));
    else if ((x + y) % 2 === 0) R.pset(x, y, aclara(R.pget(x, y), 0.45));
  }
  for (let k = 0; k < 12; k++) { const ang = k * 0.52 + t * (0.4 + (k % 3) * 0.2), r2 = rad * (0.35 + 0.55 * ((k * 0.37) % 1)); R.pset(Math.round(cx + Math.cos(ang) * r2 * 1.3), Math.round(cy + Math.sin(ang) * r2), k % 2 ? hex('#e8f4ff') : hex('#8ab8ff')); }
  // el platillo baja con su haz sobre la recta
  const baja = ease(tramo(t, b(0.87), visit + 0.15)), py = Math.round(lerp(cy - 26, cy - 4, baja));
  if (baja > 0.3) for (let y = py + 3; y <= cy + 12; y++) { const w = Math.round(3 + (y - py) * 0.45); for (let x = cx - w; x <= cx + w; x++) if ((x + y + Math.floor(t * 10)) % 3 === 0) R.pset(x, y, hex('#fff6c8')); }
  R.rect(cx - 13, py, cx + 13, py + 3, K); R.rect(cx - 12, py, cx + 12, py + 2, hex('#c8d0e0')); R.rect(cx - 12, py + 2, cx + 12, py + 2, hex('#7a8498')); R.rect(cx - 12, py, cx + 12, py, hex('#eef2fa'));
  R.disco(cx, py - 2, 5, K); R.disco(cx, py - 2, 4, hex('#9ae8ff')); R.pset(cx - 2, py - 4, hex('#ffffff')); R.pset(cx - 1, py - 5, hex('#ffffff'));
  for (let k = 0; k < 6; k++) R.pset(cx - 10 + k * 4, py + 1, (Math.floor(t * 6) + k) % 2 ? hex('#ffd34a') : hex('#ff7a3a'));
  // el astronauta sale a la pista y saluda
  if (sal > 0) {
    const ax = Math.round(cx + 2 + sal * 16), ay = cy + 12, pie = Math.floor(t * 6) % 2;
    R.rect(ax - 3, ay - 12, ax + 3, ay - 6, K); R.rect(ax - 2, ay - 11, ax + 2, ay - 7, hex('#f4f4f8')); R.rect(ax - 1, ay - 10, ax + 1, ay - 8, hex('#3a6ab8')); R.pset(ax - 1, ay - 10, hex('#9ae8ff'));
    R.rect(ax - 2, ay - 6, ax + 2, ay - 1, K); R.rect(ax - 1, ay - 5, ax + 1, ay - 2, hex('#e8e8f0')); R.pset(ax + 2, ay - 5, hex('#c83a3a'));
    R.pset(ax - 1 - pie, ay, K); R.pset(ax + 1 + (1 - pie), ay, K); R.pset(ax + 3, ay - 7 - (Math.floor(t * 4) % 2), K);
  }
};

// 6 · una calle de Núremberg al alba: «look up and see something»
const arriba = c(0.046), algo = c(0.077);
const p6 = (t) => {
  const o = { encuadre: 'calle', camara: 'general', abre: ease(tramo(t, arriba - 0.5, arriba + 0.3)), batalla: 0.3 * ease(tramo(t, algo - 0.2, P7 + 0.3)) };
  const g = T.nuremberg(R, t, o);
  const hueco = g.tienda?.hueco ?? [237, 119, 297, 159];
  R.recorte(hueco); R.actor(EL.vecinoNurembergAA, 262, 160, t, { dir: -1, sorpresa: t > algo + 0.3, dedo: t > algo + 0.8 }); R.recorte(null);
  const u = tramo(t, P6 + 0.1, algo - 0.3), x = Math.round(lerp(98, 150, ease(u)));
  const cesto = R.actor(EL.vecinaNurembergAA, x, 166, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > algo, sostiene: true });
  const [mx, my] = cesto.mano; R.rect(mx - 3, my - 1, mx + 4, my + 4, K); R.rect(mx - 2, my, mx + 3, my + 3, hex('#b88a4a')); R.rect(mx - 2, my, mx + 3, my, hex('#e8c070')); R.pset(mx - 1, my - 1, hex('#c8a048')); R.pset(mx + 1, my - 2, hex('#d8b058'));
  T.nurembergDelante(R, t, { ...o, mostrador: true });
};

// 7 · la plaza de Núremberg: llegan corriendo y en «battle» señalan la batalla del cielo
const batalla = c(0.245);
const p7 = (t) => {
  const o = { encuadre: 'tejados', camara: 'general', batalla: lerp(0.4, 0.78, ease(tramo(t, P7, batalla + 0.8))) };
  T.nuremberg(R, t, o);
  const u = tramo(t, P7 + 0.1, batalla - 0.4);
  R.actor(EL.vecinoNurembergAA, Math.round(lerp(30, 132, ease(u))), 162, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > batalla - 0.3, dedo: t > batalla });
  R.actor(EL.vecinaNurembergAA, Math.round(lerp(300, 188, ease(u))), 162, t, { dir: -1, anda: u > 0 && u < 1, sorpresa: t > batalla, brazos: t > batalla + 0.5 });
  T.nurembergDelante(R, t, o);
};

// 8 · la cocina de Aurora: el periódico cae sobre el desayuno en «paper»
const papel = c(0.374), estrella = c(0.434), marciano = c(0.486);
const p8 = (t) => {
  const o = { encuadre: 'cocina', camara: 'cerca', periodico: false };
  T.aurora(R, t, o);
  // la pared de la cocina: la repisa con los tarros y el molinillo (izquierda) y el colgador con el cazo y la sartén (derecha)
  R.rect(58, 70, 140, 73, K); R.rect(59, 70, 139, 71, hex('#a8845a')); R.rect(59, 72, 139, 72, hex('#6e5236')); for (const x of [64, 132]) { R.linea(x, 74, x + 4, 80, K); R.linea(x + 1, 74, x + 4, 79, hex('#6e5236')); }
  [[66, 12, '#c8a060'], [80, 9, '#8ab0c8'], [92, 14, '#c86a3a'], [108, 10, '#e8e0c8']].forEach(([x, h, col]) => { R.rect(x - 4, 69 - h, x + 4, 69, K); R.rect(x - 3, 70 - h, x + 3, 69, hex(col)); R.rect(x - 4, 68 - h, x + 4, 69 - h, hex('#6e5236')); R.pset(x - 2, 72 - h, hex('#ffffff')); });
  R.rect(120, 56, 132, 69, K); R.rect(121, 57, 131, 69, hex('#8a5a32')); R.rect(123, 52, 129, 56, K); R.rect(124, 53, 128, 56, hex('#a8a8b0')); R.linea(126, 52, 126 + Math.round(Math.cos(t * 2) * 4), 49 + Math.round(Math.sin(t * 2) * 2), K);
  R.rect(248, 52, 304, 55, K); R.rect(249, 52, 303, 54, hex('#6e5236'));
  const bal = Math.round(Math.sin(t * 1.6) * 1.2);
  R.linea(258, 55, 258 + bal, 66, K); R.disco(258 + bal, 74, 7, K); R.disco(258 + bal, 74, 6, hex('#3a3a42')); R.disco(256 + bal, 72, 2, hex('#5a5a64'));
  R.linea(276, 55, 276 - bal, 84, K); R.linea(277, 55, 277 - bal, 84, hex('#a8a8b0')); R.disco(276 - bal, 88, 4, K); R.disco(276 - bal, 88, 3, hex('#c8c8d0'));
  R.linea(292, 55, 292, 80, K); R.rect(289, 80, 295, 92, K); R.rect(290, 81, 294, 91, hex('#c8a060'));
  // el periódico entra volando y cae sobre la mesa del desayuno en «paper»
  const u = tramo(t, papel - 0.55, papel), x = Math.round(lerp(30, 178, ease(u))), y = Math.round(lerp(118, 160, u) - Math.sin(u * Math.PI) * 22);
  T.c_periodico(R, x, y, t, { escala: 3.1, plano: 0.45 * ease(tramo(t, papel - 0.25, papel + 0.1)), giro: (1 - u) * 0.7 });
  const ojo = t > estrella;
  R.actor(EL.granjeroAA, 24, 176, t, { dir: 1, sorpresa: ojo, dedo: t > marciano, salto: t > estrella && t < estrella + 0.25 ? 2 : 0, habla: t < papel && Math.sin(t * 6) > 0.4 });
  T.auroraDelante(R, t, o);
};

// 9 · el estudio: Atom dibuja las tres piezas en la pizarra, y la pregunta
const piezas = [c(0.647), c(0.662), c(0.687)], pregunta = c(0.74);
const p9 = (t) => {
  const o = { encuadre: 'estudio', camara: 'general', pizarra: (R2, t2, r) => {
    const [x0, y0] = r;
    const d = (k) => tramo(t2, piezas[k] - 0.15, piezas[k] + 0.25);
    if (d(0) > 0) { const cx = x0 + 18, cy = y0 + 20; R2.anillo(cx, cy, 9, TIZA); R2.anillo(cx, cy, 4, TIZAS); for (let k = 0; k < 8 * d(0); k++) { const an = k * Math.PI / 4; R2.linea(cx + Math.round(Math.cos(an) * 4), cy + Math.round(Math.sin(an) * 4), cx + Math.round(Math.cos(an) * 9), cy + Math.round(Math.sin(an) * 9), TIZA); } }
    if (d(1) > 0) { const cx = x0 + 44, cy = y0 + 20; R2.linea(cx - 7, cy - 10, cx + 7, cy - 10, TIZA); R2.linea(cx - 7, cy + 10, cx + 7, cy + 10, TIZA); R2.linea(cx - 7, cy - 10, cx - 7, cy + 10, TIZA); R2.linea(cx + 7, cy - 10, cx + 7, cy + 10, TIZA); if (d(1) > 0.5) { R2.linea(cx, cy - 7, cx, cy + 5, TIZAS); R2.linea(cx - 4, cy + 1, cx, cy - 7, TIZAS); R2.linea(cx + 4, cy + 1, cx, cy - 7, TIZAS); R2.linea(cx - 3, cy + 7, cx + 3, cy + 7, TIZAS); } }
    if (d(2) > 0) { const cx = x0 + 70, cy = y0 + 20; R2.linea(cx - 8, cy, cx + 6, cy - 2, TIZA); R2.linea(cx + 6, cy - 2, cx + 12, cy - 6, TIZA); R2.linea(cx - 2, cy - 1, cx - 6, cy - 9, TIZA); R2.linea(cx - 2, cy - 1, cx + 2, cy + 8, TIZA); R2.linea(cx - 8, cy, cx - 11, cy + 4, TIZA); if (d(2) > 0.6) R2.pset(cx + 4, cy - 3, TIZAS); }
    if (t2 > pregunta) R2.icono('?', x0 + 38, y0 + 38, TIZA, TIZAS, 3);
  } };
  T.estudio(R, t, o);
  T.c_maqueta(R, 245, 10, t, { forma: 'esfera', escala: 1.5, largo: 72, sombra: 134 });
  const u = tramo(t, P9 + 0.1, piezas[0] - 0.4), x = Math.round(lerp(40, 150, ease(u)));
  const pose = u < 1 ? 'camina' : t < pregunta + 0.6 ? (Math.floor(t * 3) % 2 ? 'senala' : 'sostiene') : 'brazos';
  T.AT.atom(R, x, 162, t, { s: 2, dir: u < 1 ? 1 : -1, pose, cara: t > pregunta ? 'guino' : 'normal', habla: voz(t) });
  T.estudioDelante(R, t, o);
};

// 10 · la mesa del estudio: Atom bajo la esfera; en «history», la interrogación
const porque = c(0.891), empuja = c(0.923), historia = c(0.974);
const p10 = (t) => {
  const o = { encuadre: 'estudio', camara: 'mesa' };
  T.estudio(R, t, o);
  const tirón = t > empuja ? 1 + 5 * Math.exp(-(t - empuja) * 1.2) : 1;
  T.c_maqueta(R, 190, 16, t, { forma: 'esfera', escala: 2, largo: 14, sombra: 120, balanceo: tirón });
  T.AT.atom(R, 130, 150, t, { s: 2, dir: 1, pose: t < porque ? 'piensa' : t < empuja ? 'brazos' : 'senala', cara: t > historia ? 'sorpresa' : t > porque ? 'normal' : 'normal', habla: voz(t) });
  const q = tramo(t, historia, historia + 0.3);
  if (q > 0) R.icono('?', 118, Math.round(lerp(88, 74, q)), hex('#ffd34a'), K, 3);
  T.estudioDelante(R, t, o);
};

const año = (t) => t < P3 ? 1968 : t < P4 ? -593 : t < P5 ? 683 : t < P6 ? 500 : t < P8 ? 1561 : t < P9 ? 1897 : 2026;
const efectos = [[a(0.43), 'pasos'], [golpe, 'brillo'], [P2 + 0.2, 'tecleo'], [nombre, 'pop'], [P3 + 0.2, 'trueno'], [rueda, 'brillo'], [tumba, 'whoosh'], [P5 + 0.5, 'motor'], [visit, 'brillo'], [arriba, 'puerta'], [batalla, 'boom'], [papel, 'papel'], [marciano, 'boing'], [piezas[0], 'lapiz'], [piezas[2], 'lapiz'], [pregunta, 'pop'], [empuja, 'toc'], [historia, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año });
''')

E['aa-libro'] = ('El libro', '''// AA-LIBRO (frases 4–6), cartela «1968». Doce planos (cortes en la palabra):
// 1. «Picture the hotel»: el comedor del Rosenhügel de día; el camarero cruza con la bandeja y sirve; los huéspedes
//    charlan; al fondo, por la puerta entreabierta de la oficina, el gerente teclea;
// 2. «snow»: la mesa puesta de cerca; una huésped brinda en «wealthy guests»; en «office at the back», el gerente cruza
//    la puerta del fondo con sus cuadernos;
// 3. «The manager»: la estantería de los mitos: él llega, saca un libro en «Bible», lo hojea en «myths»;
// 4. «looking for whatever didn't fit»: la máquina de escribir de cerca: las manos teclean, la hoja se llena, y en «won't
//    leave him alone» suena la campanilla y el carro sale disparado (GAG 1); Atom se agacha;
// 5. «The idea was this»: la oficina de noche: tiende el hilo rojo entre los dibujos del corcho (en «astronauts») y le
//    enseña a Atom el cuaderno abierto, con su borde de sueño, en «came down to Earth»;
// 6. «Ancient peoples»: inserto: el cuaderno sobre el escritorio (fondo local): la mano señala a los que se arrodillan en
//    «gods», pasa la hoja en «stone» y da un toque en «holy books»;
// 7. «The book came out»: la librería al atardecer con nieve: la cola; en «1968» sale uno con su libro; pasa un coche;
// 8. «dozens of languages»: el escaparate de cerca: junto a la pirámide aparecen las traducciones de colores; un chico se
//    para a mirar y otro pasa con dos libros en «sold»;
// 9. «But in November 1968»: el vestíbulo de noche: dos policías entran por la puerta giratoria y esperan; él baja la
//    escalera y se para en «arrested him»;
// 10. «For years»: el mostrador de cerca: le entrega al policía la carpeta de las cuentas en «falsified»; el policía la
//    abre en «loans» y cae una postal de una pirámide en «travels»;
// 11. «And while awaiting trial»: la habitación de la ventana enrejada (sobria, sin barrotes delante de la cara): deja la
//    ventana, se sienta a la mesa y escribe en «wrote»;
// 12. «until in 1970»: la mesa de cerca: la mano escribe; en «court» un guardia deja el sobre sellado; en «embezzlement»,
//    «fraud» y «forgery», tres sellos rojos.''', r'''
const ease = (u) => u * u * (3 - 2 * u), voz = (t) => E.energia(t);
const a = (f) => en('rosenhugel', f), b = (f) => en('idea', f), c = (f) => en('detenido', f);
const Q2 = a(0.184), Q3 = a(0.47), Q4 = a(0.719), Q5 = a(1.015), Q6 = b(0.242), Q7 = b(0.515), Q8 = b(0.76), Q9 = b(1.009), Q10 = c(0.275), Q11 = c(0.528), Q12 = c(0.714);
const K = hex('#1a1424'), TRAJE = '#3a3a4a';

// 1 · el comedor de día: el camarero sirve; al fondo, el gerente teclea
const p1 = (t) => {
  const o = { encuadre: 'comedor', camara: 'general' };
  const g = T.hotel(R, t, o);
  R.recorte(g.puerta ?? [254, 80, 271, 118]); R.actor(EL.danikenAA, 255, g.sueloOficina ?? 116, t, { dir: 1, quieto: false }); R.recorte(null);
  R.actor(EL.huespedAA, 60, 150, t, { dir: 1, habla: Math.sin(t * 5) > 0.3 && t < 3.6, sonrisa: t > 3.6 });
  R.actor(EL.huesped2AA, 196, 150, t, { dir: -1, habla: Math.sin(t * 5 + 2) > 0.3 && t > 3.6, sonrisa: t > a(0.12) });
  T.hotelDelante(R, t, o);
  const u = tramo(t, 1.4, a(0.1)), x = Math.round(lerp(4, 164, ease(u))), sirve = t > a(0.1);
  const cam = R.actor(EL.camareroAA, x, 166, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true, sonrisa: sirve });
  const [mx, my] = cam.mano, sube = sirve ? -Math.round(2 * tramo(t, a(0.1), a(0.12))) : 0;
  R.rect(mx - 6, my + sube, mx + 7, my + 1 + sube, K); R.rect(mx - 5, my + sube, mx + 6, my + sube, hex('#e8ecf4')); R.pset(mx - 4, my + sube, hex('#ffffff'));
  R.rect(mx - 2, my - 4 + sube, mx + 2, my - 1 + sube, K); R.rect(mx - 1, my - 3 + sube, mx + 1, my - 1 + sube, hex('#f4f0e8'));
  if (Math.sin(t * 4) > 0) R.pset(mx, my - 6 + sube, hex('#d8dce8'));
};

// 2 · la mesa puesta de cerca: brindis; en «office at the back», el gerente cruza la puerta del fondo
const brinda = a(0.272), oficina = a(0.394);
const p2 = (t) => {
  const o = { encuadre: 'comedor', camara: 'cerca' };
  const g = T.hotel(R, t, o);
  const pu = g.puerta ?? [146, 64, 166, 104];
  const u = tramo(t, oficina - 0.4, oficina + 1.4);
  if (u > 0 && u < 1) { R.recorte(pu); const lib = R.actor(EL.danikenAA, Math.round(lerp(pu[0] - 16, pu[2] + 2, u)), pu[3], t, { dir: 1, anda: true, sostiene: true }); const [mx, my] = lib.mano; R.rect(mx - 2, my - 3, mx + 3, my + 1, K); R.rect(mx - 1, my - 2, mx + 2, my, hex('#c8a060')); R.recorte(null); }
  // la huésped llega con su copa, brinda en «wealthy guests» y charla; el camarero le sirve con la botella
  const ul = tramo(t, Q2, brinda - 0.5), xl = Math.round(lerp(334, 238, ease(ul)));
  const copa = R.actor(EL.huesped2AA, xl, 170, t, { dir: -1, anda: ul > 0 && ul < 1, sostiene: t > brinda - 0.2 && t < brinda + 1.6 ? [xl - 12, 136] : true, sonrisa: t > brinda, habla: t > brinda + 1.6 && Math.sin(t * 7) > 0 });
  const [cx, cy] = copa.mano;
  R.pset(cx, cy - 6, K); R.rect(cx - 2, cy - 9, cx + 2, cy - 6, K); R.rect(cx - 1, cy - 8, cx + 1, cy - 7, hex('#e8c858')); R.pset(cx, cy - 5, K); R.rect(cx - 1, cy - 4, cx + 1, cy - 4, K); R.pset(cx - 1, cy - 8, hex('#fff6c8'));
  if (t > brinda && t < brinda + 0.5) for (const [dx, dy] of [[-4, -11], [4, -11], [0, -13]]) R.pset(cx + dx, cy + dy, hex('#fff6c8'));
  const uc = tramo(t, oficina - 1.2, oficina + 0.6), xc = Math.round(lerp(334, 270, ease(uc))), sirve = t > oficina + 0.8;
  const bo = R.actor(EL.camareroAA, xc, 176, t, { dir: -1, anda: uc > 0 && uc < 1, sostiene: sirve ? [xc - 10, 142] : true, sonrisa: t > oficina + 0.6 });
  { const [mx, my] = bo.mano, inc = sirve ? 2 : 0; R.rect(mx - 2, my - 10 + inc, mx + 1, my, K); R.rect(mx - 1, my - 9 + inc, mx, my - 1, hex('#2a5a2a')); R.rect(mx - 1, my - 12 + inc, mx, my - 10 + inc, K); R.pset(mx - 1, my - 7 + inc, hex('#e8e0c8')); if (sirve && Math.floor(t * 8) % 2) R.pset(mx - 3, my - 11, hex('#c83a5a')); }
};

// 3 · la estantería de los mitos: saca un libro en «Bible», lo hojea en «myths»
const biblia = a(0.61), mitos = a(0.663);
const p3 = (t) => {
  const o = { encuadre: 'parque', camara: 'cerca' };
  T.hotel(R, t, o);
  // la pared de la derecha: el aplique encendido y un grabado de las pirámides (bajo la zona de Atom)
  R.rect(292, 56, 300, 60, K); R.rect(293, 57, 299, 59, hex('#c8a040')); R.rect(290, 50, 302, 56, K); R.rect(291, 51, 301, 55, hex('#f4e6b8')); R.rect(291, 51, 301, 51, hex('#fff6d8'));
  for (let k = 0; k < 10; k++) { const an = k * 0.63, r = 9 + (k % 3); if (Math.sin(t * 3 + k) > -0.3) R.pset(296 + Math.round(Math.cos(an) * r), 54 + Math.round(Math.sin(an) * r * 0.7), hex('#f8eed0')); }
  R.rect(282, 72, 310, 96, K); R.rect(283, 73, 309, 95, hex('#c8a040')); R.rect(285, 75, 307, 93, hex('#f0e4c4'));
  R.poligono([[288, 91], [296, 78], [304, 91]], hex('#c89a5a')); R.poligono([[298, 91], [302, 84], [306, 91]], hex('#a8783a')); R.linea(296, 78, 304, 91, hex('#8a5a2a')); R.rect(285, 91, 307, 93, hex('#d8c08a'));
  // saca el libro rojo en «Bible» (queda el hueco en el estante) y lo hojea en «myths»
  const u = tramo(t, Q3 + 0.05, biblia - 0.7), x = Math.round(lerp(330, 232, ease(u)));
  const coge = t > biblia - 0.2, lee = t > mitos;
  if (coge) { R.rect(222, 137, 227, 156, hex('#1a100a')); R.rect(222, 137, 222, 156, hex('#2e1e12')); }
  const d = R.actor(EL.danikenAA, x, 176, t, { dir: -1, anda: u > 0 && u < 1, sostiene: coge ? (lee ? true : [226, 146]) : false, sorpresa: lee && t < mitos + 0.8, sonrisa: t > mitos + 0.8, habla: t > mitos + 1.2 && Math.sin(t * 7) > 0.3 });
  // Atom llega por la izquierda y se asoma al libro
  const ua = tramo(t, mitos - 1.6, mitos + 0.2);
  T.AT.atom(R, Math.round(lerp(-24, 196, ease(ua))), 176, t, { dir: 1, pose: ua < 1 ? 'camina' : 'piensa', cara: t > mitos + 0.6 ? 'sonrisa' : 'normal', habla: voz(t) * 0.3 });
  if (coge) {
    const [mx, my] = d.mano;
    if (!lee) { R.rect(mx - 4, my - 9, mx + 3, my + 2, K); R.rect(mx - 3, my - 8, mx + 2, my + 1, hex('#8a2a2a')); R.rect(mx - 3, my - 8, mx - 2, my + 1, hex('#e8c060')); R.pset(mx, my - 4, hex('#e8c060')); }
    else { const h = Math.floor(t * 3) % 3; R.rect(mx - 8, my - 6, mx + 7, my + 1, K); R.rect(mx - 7, my - 5, mx - 1, my, hex('#f4ecd8')); R.rect(mx + 1, my - 5, mx + 6, my, hex('#f4ecd8')); R.rect(mx, my - 6, mx, my + 1, hex('#8a2a2a'));
      for (let k = 0; k < 3; k++) { R.linea(mx - 6, my - 4 + k * 2, mx - 2, my - 4 + k * 2, hex('#a89878')); R.linea(mx + 2, my - 4 + k * 2, mx + 5, my - 4 + k * 2, hex('#a89878')); }
      if (h === 1) R.linea(mx + 1, my - 6, mx + 4, my - 8, hex('#f4ecd8')); }
  }
};

// 4 · la máquina de escribir: las manos teclean; en «won't leave him alone», campanilla y carro disparado (GAG 1)
const gag = a(0.925);
const p4 = (t) => {
  const vuela = tramo(t, gag, gag + 0.7), carro = t < gag ? 0.15 + 0.85 * tramo(t, Q4 + 0.2, gag) : 1 + vuela;
  const o = { encuadre: 'oficina', camara: 'cerca', carro, campanilla: tramo(t, gag - 0.1, gag + 0.4) * (1 - tramo(t, gag + 0.4, gag + 0.9)), lineas: Math.floor(lerp(3, 11, tramo(t, Q4, gag))) };
  const g = T.hotel(R, t, o);
  const teclea = t < gag, salta = ease(tramo(t, gag, gag + 0.3)) * (1 - ease(tramo(t, gag + 1.2, gag + 1.8)));
  const bi = teclea && Math.floor(t * 10) % 2 ? 2 : 0, bd = teclea && Math.floor(t * 10 + 1) % 2 ? 2 : 0;
  T.brazo(R, 74, 186, 110, 150 + bi - Math.round(salta * 14), TRAJE, 1, { codo: [88, 168] });
  T.brazo(R, 196, 186, 156, 150 + bd - Math.round(salta * 14), TRAJE, -1, { codo: [182, 168] });
  T.AT.atom(R, 290, 176, t, { dir: -1, pose: t > gag ? 'brazos' : 'quieto', cara: t > gag ? 'sorpresa' : 'normal', habla: voz(t) * 0.3 });
  void g;
};

// 5 · la oficina de noche: tiende el hilo; enseña a Atom el cuaderno en «came down to Earth»
const astro = b(0.12), baja = b(0.186);
const p5 = (t) => {
  const hilo = ease(tramo(t, b(0.04), astro));
  const o = { encuadre: 'oficina', camara: 'general', hilo };
  const g = T.hotel(R, t, o);
  const u = tramo(t, Q5 + 0.05, b(0.035)), xd = Math.round(lerp(196, 124, ease(u)));
  const chin = g.chinchetas ?? [[106, 92], [132, 90], [158, 95]];
  const ensena = t > baja - 0.5;
  let obj = true;
  if (!ensena && hilo > 0 && hilo < 1) { const k = Math.min(chin.length - 1, Math.floor(hilo * (chin.length - 0.01))); obj = chin[k]; }
  const d = R.actor(EL.danikenAA, xd, 158, t, { dir: ensena ? -1 : (u < 1 ? -1 : 1), anda: u > 0 && u < 1, sostiene: ensena ? [xd - 6, 136] : obj, sonrisa: ensena });
  if (ensena) { const [mx, my] = d.mano; T.c_libro(R, mx - 2, my + 6, t, { abierto: true, escala: 0.9, sombra: false }); }
  else if (hilo > 0 && hilo < 1) { const [mx, my] = d.mano; R.pset(mx, my - 1, hex('#c83a3a')); }
  const ua = tramo(t, Q5, Q5 + 1.4);
  T.AT.atom(R, Math.round(lerp(-20, 46, ease(ua))), 158, t, { dir: 1, pose: ua < 1 ? 'camina' : t > baja ? 'brazos' : 'quieto', cara: t > baja ? 'sorpresa' : 'normal', habla: voz(t) * 0.3 });
};

// 6 · inserto: el cuaderno abierto sobre el escritorio (fondo local); la mano señala, pasa la hoja y da un toque
const dioses = b(0.309), piedra = b(0.396), pinturas = b(0.439), sagrados = b(0.484);
let fondo6 = null;
const pintaFondo6 = () => {
  const B = R.nuevo(), prev = R.usar(B);
  const hh = (x, y, k) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
  // la pared del fondo: el papel pintado verde de la oficina (rayas y flores de lis doradas, apagadas), más oscuro arriba
  // a la derecha (la zona de Atom) y bajo el año
  for (let y = 0; y < 40; y++) for (let x = 0; x < 320; x++) {
    const calma = (y < 22 && x > 14 && x < 176) || (x > 266 && y < 46), raya = x % 10 < 5;
    let c = raya ? hex('#2c4630') : hex('#284028');
    if (!calma && (x % 10 === 7) && (y % 9 === 4)) c = hex('#8a7a3a'); else if (!calma && (x % 10 === 7) && (y % 9 === 3 || y % 9 === 5)) c = hex('#4a5a34');
    if (hh(x >> 1, y >> 1, 3) > 0.9) c = hex('#22381f');
    R.pset(x, y, c);
  }
  R.rect(0, 36, 319, 39, hex('#4a2e1a')); R.rect(0, 36, 319, 36, hex('#7a4e2c'));
  // el canto del escritorio y el tablero de nogal en tablas, con su veta y la luz de la lámpara
  R.rect(0, 40, 319, 43, hex('#3a2212')); R.rect(0, 44, 319, 45, hex('#9a6a3a'));
  const filas = [46, 58, 72, 88, 106, 126, 150, 181];
  for (let r = 0; r < filas.length - 1; r++) for (let y = filas[r]; y < filas[r + 1]; y++) for (let x = 0; x < 320; x++) {
    const corte = (x + r * 97) % 140 < 1, veta = Math.sin(x * 0.11 + r * 3 + Math.sin(x * 0.03 + r) * 3 + (y - filas[r]) * 0.7) > 0.82;
    const luz = Math.max(0, 1 - Math.hypot((x - 54) / 170, (y - 60) / 110)), f = 1.2 + luz * 1.9 + (hh(x >> 2, y, r) - 0.5) * 0.5 - (y === filas[r] ? 1.2 : 0) - (veta ? 0.6 : 0) - (corte ? 1.5 : 0);
    R.pset(x, y, [hex('#3e2412'), hex('#56341c'), hex('#6e4426'), hex('#8a5a32'), hex('#a8703e')][Math.max(0, Math.min(4, Math.floor(f)))]);
  }
  // el secante de cuero verde en perspectiva, con sus cantoneras
  R.poligono([[64, 84], [256, 84], [276, 178], [44, 178]], K); R.poligono([[66, 86], [254, 86], [273, 178], [47, 178]], hex('#2e5a3e'));
  for (let k = 0; k < 90; k++) R.pset(60 + Math.round(hh(k, 1, 9) * 200), 90 + Math.round(hh(k, 2, 9) * 84), hex(k % 3 ? '#285036' : '#3a6a4a'));
  R.poligono([[66, 86], [84, 86], [70, 106], [62, 106]], hex('#7a4a2a')); R.poligono([[236, 86], [254, 86], [258, 106], [250, 106]], hex('#7a4a2a'));
  R.poligono([[47, 178], [52, 156], [66, 178]], hex('#7a4a2a')); R.poligono([[273, 178], [268, 156], [254, 178]], hex('#7a4a2a'));
  // la lámpara de banquero (arriba a la izquierda), la pila de cuadernos, el globo, el lápiz y los clips
  R.rect(24, 76, 34, 80, K); R.rect(25, 77, 33, 79, hex('#c8a040')); R.rect(28, 58, 30, 77, K); R.rect(29, 58, 29, 77, hex('#e8c060'));
  R.poligono([[6, 58], [52, 58], [46, 46], [12, 46]], K); R.poligono([[8, 57], [50, 57], [45, 47], [13, 47]], hex('#2a7a4a')); R.linea(14, 48, 44, 48, hex('#6ac88a')); R.rect(8, 57, 50, 57, hex('#fff2b8'));
  for (let k = 0; k < 5; k++) { const y = 136 - k * 6, col = ['#8a3a2a', '#3a5a8a', '#6a6a3a', '#7a4a6a', '#4a6a5a'][k]; R.rect(4 + (k % 2) * 2, y, 42 + (k % 2) * 2, y + 6, K); R.rect(5 + (k % 2) * 2, y + 1, 41 + (k % 2) * 2, y + 4, hex(col)); R.rect(5 + (k % 2) * 2, y + 5, 41 + (k % 2) * 2, y + 5, hex('#f0e8d0')); }
  R.disco(292, 68, 17, K); R.disco(292, 68, 16, hex('#3a7ab8')); for (const [x, y, r] of [[285, 62, 6], [299, 74, 5], [297, 58, 3], [283, 76, 3]]) R.disco(x, y, r, hex('#5a9a4a')); R.disco(288, 62, 2, hex('#7ab86a')); R.linea(274, 86, 310, 50, hex('#c8a040')); R.rect(284, 86, 300, 90, K); R.rect(285, 87, 299, 89, hex('#b89030'));
  R.linea(274, 136, 312, 122, K); R.linea(274, 135, 312, 121, hex('#e8b830')); R.pset(274, 136, hex('#3a3a3a')); R.rect(310, 119, 313, 122, hex('#e87a8a'));
  for (const [x, y] of [[282, 146], [296, 150], [288, 156]]) { R.rect(x, y, x + 6, y + 2, hex('#b8c0c8')); R.pset(x + 1, y + 1, hex('#5a6068')); R.pset(x + 4, y + 1, hex('#5a6068')); }
  R.usar(prev); return B;
};
const p6 = (t) => {
  if (!fondo6) fondo6 = pintaFondo6();
  R.copiar(fondo6);
  // el cenicero que humea y la taza de café que echa vapor
  R.disco(24, 160, 10, K); R.disco(24, 160, 9, hex('#8a9098')); R.disco(24, 160, 6, hex('#5a6068')); R.rect(28, 158, 36, 159, hex('#e8e4dc')); R.pset(36, 158, hex('#ff7a3a'));
  for (let k = 0; k < 7; k++) R.pset(36 + Math.round(Math.sin(t * 2 + k) * 2 + k * 0.5), 154 - k * 4 - Math.round((t * 8) % 4), hex(k > 4 ? '#8a8a8a' : '#b8b8b8'));
  R.disco(292, 108, 13, K); R.disco(292, 108, 12, hex('#e8e4dc')); R.disco(292, 108, 9, K); R.disco(292, 108, 8, hex('#f4f0e8')); R.disco(292, 108, 6, hex('#8a5430')); R.disco(291, 107, 2, hex('#b87a48')); R.rect(302, 106, 305, 110, K);
  for (let k = 0; k < 5; k++) R.pset(292 + Math.round(Math.sin(t * 3 + k * 0.9) * 2), 96 - k * 3 - Math.round((t * 6) % 3), hex('#e8e4dc'));
  // el cuaderno abierto, con su borde de sueño: los astronautas que bajan y la gente que se arrodilla
  const hoja = ease(tramo(t, piedra - 0.1, piedra + 0.7));
  T.c_libro(R, 160, 172, t, { abierto: true, mesa: true, escala: 6.5, hoja });
  // la mano: entra por abajo a la derecha, señala a los que se arrodillan en «gods», levanta la esquina para pasar la hoja
  // en «stone», señala en «paintings» y da un toque en «holy books»
  const ll = ease(tramo(t, Q6 + 0.15, dioses - 0.3)), va = ease(tramo(t, Q7 - 0.6, Q7 + 0.1));
  let mx = 222, my = 146;
  if (t > piedra - 0.5 && t < piedra + 0.5) { const w = Math.sin(tramo(t, piedra - 0.5, piedra + 0.5) * Math.PI); mx = Math.round(lerp(222, 250, w)); my = Math.round(lerp(146, 160, w) - w * 4); }
  else if (t > pinturas - 0.2 && t < sagrados - 0.2) { mx = 206; my = 136 + (t > pinturas && t < pinturas + 0.25 ? 2 : 0); }
  else if (t >= sagrados - 0.2) { mx = 232; my = 152 + (t > sagrados && t < sagrados + 0.25 ? 2 : 0); }
  const sx = 266, sy = 200, ex = Math.round(lerp(300, mx, ll) + va * 40), ey = Math.round(lerp(196, my, ll) + va * 40);
  if (ex < 320 && ey < 186) T.brazo(R, sx, sy, ex, ey, TRAJE, -1, {});
};

// 7 · la librería al atardecer: la cola; en «1968» sale uno con su libro
const salio = b(0.578), anyo = b(0.639);
const p7 = (t) => {
  const o = { encuadre: 'libreria', camara: 'general' };
  T.hotel(R, t, o);
  const cola = [EL.senor30, EL.senora30, EL.oficinista, EL.chica, EL.huespedAA];
  const paso = (k) => Math.round(14 * ease(tramo(t, salio + 0.2 + k * 0.25, salio + 0.8 + k * 0.25)));
  cola.forEach((d, k) => R.actor(d, 180 - k * 24 + paso(k), 166, t, { dir: 1, anda: paso(k) > 0 && paso(k) < 14, habla: k === 2 && Math.sin(t * 6) > 0.3, sonrisa: k === 0 && t > anyo }));
  const u = tramo(t, anyo - 0.3, anyo + 2.6), xs = Math.round(lerp(214, 300, ease(u)));
  if (u > 0) { const s = R.actor(EL.chico, xs, 166, t, { dir: 1, anda: u < 1, sostiene: true, sonrisa: true }); const [mx, my] = s.mano; T.c_libro(R, mx + 2, my + 6, t, { escala: 0.6, sombra: false }); }
  T.hotelDelante(R, t, o);
};

// 8 · el escaparate de cerca: las traducciones de colores en «dozens of languages»; en «sold», pasan con libros
const docenas = b(0.762), vende = b(0.917), millones = b(0.952);
const COLORES = ['#c83a3a', '#3a9a5a', '#e8b830', '#8a4ac8', '#3ab8c8', '#e87a3a', '#c8c8c8', '#4a6ae8'];
const p8 = (t) => {
  const o = { encuadre: 'libreria', camara: 'cerca' };
  T.hotel(R, t, o);
  R.recorte([8, 16, 302, 150]);
  COLORES.forEach((col, k) => {
    const ap = tramo(t, docenas + k * 0.18, docenas + k * 0.18 + 0.2); if (ap <= 0) return;
    const lado = k % 2 ? 1 : -1, fila = Math.floor(k / 2), x = 155 + lado * (52 + fila * 20), y = 140 - fila * 2 - Math.round((1 - ap) * 6);
    R.rect(x - 7, y - 18, x + 7, y, K); R.rect(x - 6, y - 17, x + 6, y - 1, hex(col)); R.rect(x - 6, y - 17, x - 5, y - 1, hex('#1a1424')); R.rect(x - 3, y - 10, x + 5, y - 9, hex('#ffd34a')); R.rect(x - 1, y - 12, x + 3, y - 11, hex('#ffd34a')); R.pset(x, y - 12, hex('#fff6c8')); for (let k = 0; k < 3; k++) R.pset(x - 1 + k * 2, y - 7 + (k % 2), hex('#ffe9a0')); R.rect(x - 4, y - 4, x + 6, y - 3, hex('#e8c060'));
    if (ap < 1) R.anillo(x, y - 9, Math.round(12 * ap), hex('#fff6c8'), 2);
  });
  R.recorte(null);
  const u = tramo(t, Q8 + 0.1, docenas - 0.1), xc = Math.round(lerp(-20, 112, ease(u)));
  R.actor(EL.turista ?? EL.chica, xc, 176, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > docenas + 0.3, dedo: t > docenas + 0.9 && t < vende });
  const v = tramo(t, vende - 0.6, Q9 + 0.4), xp = Math.round(lerp(330, 150, v));
  if (v > 0 && v < 1) { const s = R.actor(EL.huesped2AA, xp, 178, t, { dir: -1, anda: true, sostiene: true, sonrisa: true }); const [mx, my] = s.mano; T.c_libro(R, mx - 1, my + 5, t, { escala: 0.6, sombra: false }); T.c_libro(R, mx - 3, my + 3, t, { escala: 0.6, sombra: false }); }
  if (t > millones && t < millones + 0.6) for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3 + t; R.pset(155 + Math.round(Math.cos(an) * 20), 36 + Math.round(Math.sin(an) * 14), hex('#fff6c8')); }
};

// 9 · el vestíbulo de noche: entran dos policías; él baja la escalera y se para en «arrested him»
const policia = c(0.221), arresto = c(0.233);
const p9 = (t) => {
  const o = { encuadre: 'vestibulo', camara: 'general' };
  const g = T.hotel(R, t, o);
  const pe = (x) => g.escalera?.peldaño ? g.escalera.peldaño(x) : lerp(88, 160, (x - 34) / 90);
  const u1 = tramo(t, Q9 + 0.2, Q9 + 2.4), u2 = tramo(t, Q9 + 0.9, Q9 + 3.1);
  R.actor(EL.policiaSuizoAA, Math.round(lerp(300, 236, ease(u1))), 160, t, { dir: -1, anda: u1 > 0 && u1 < 1, dedo: t > arresto && t < arresto + 1.2, enfado: t > arresto });
  R.actor(EL.policiaSuizo2AA, Math.round(lerp(300, 212, ease(u2))), 160, t, { dir: -1, anda: u2 > 0 && u2 < 1 });
  const ub = tramo(t, c(0.1), policia - 0.1), xd = Math.round(lerp(36, 128, ease(ub))), sd = Math.round(xd > 124 ? 160 : pe(xd + 7));
  R.actor(EL.danikenAA, xd, sd, t, { dir: 1, anda: ub > 0 && ub < 1, sorpresa: t > policia - 0.2 && t < arresto + 0.6, triste: t > arresto + 0.6 });
  T.hotelDelante(R, t, o);
};

// 10 · el mostrador de cerca: la carpeta de las cuentas; en «travels», cae la postal de la pirámide
const falsifica = c(0.337), prestamos = c(0.44), viajes = c(0.493);
const p10 = (t) => {
  const o = { encuadre: 'vestibulo', camara: 'cerca' };
  T.hotel(R, t, o);
  const entrega = tramo(t, falsifica, falsifica + 0.6);
  const d = R.actor(EL.danikenAA, 112, 168, t, { dir: 1, sostiene: entrega < 1 ? [130, 140] : false, triste: t > falsifica + 0.6, habla: t < falsifica && Math.sin(t * 7) > 0.2 });
  const p = R.actor(EL.policiaSuizoAA, 152, 168, t, { dir: -1, sostiene: entrega > 0 ? [148, 140] : false, enfado: t > prestamos, sorpresa: t > viajes && t < viajes + 0.8 });
  const [ax, ay] = entrega < 1 ? d.mano : p.mano, abre = tramo(t, prestamos, prestamos + 0.4);
  const fx = Math.round(lerp(d.mano[0] + 1, p.mano[0] - 1, ease(entrega))), fy = ay;
  void ax;
  if (abre <= 0) { R.rect(fx - 6, fy - 8, fx + 6, fy + 1, K); R.rect(fx - 5, fy - 7, fx + 5, fy, hex('#c8a050')); R.rect(fx - 5, fy - 7, fx + 5, fy - 6, hex('#e0c070')); R.rect(fx - 1, fy - 5, fx + 1, fy - 3, hex('#8a3a2a')); }
  else { R.rect(fx - 12, fy - 8, fx + 6, fy + 1, K); R.rect(fx - 11, fy - 7, fx - 3, fy, hex('#c8a050')); R.rect(fx - 2, fy - 7, fx + 5, fy, hex('#f4ecd8')); for (let k = 0; k < 3; k++) R.linea(fx - 1, fy - 5 + k * 2, fx + 4, fy - 5 + k * 2, hex('#8a8aa8')); }
  // la postal de la pirámide cae al mostrador
  const cae = tramo(t, viajes, viajes + 0.7);
  if (cae > 0) { const x = Math.round(fx - 2 + cae * 40), y = Math.round(lerp(fy - 2, 122, cae * cae)); R.rect(x - 5, y - 4, x + 5, y + 2, K); R.rect(x - 4, y - 3, x + 4, y + 1, hex('#f0c070')); R.poligono([[x - 3, y + 1], [x, y - 3], [x + 3, y + 1]], hex('#c88a3a')); R.pset(x + 3, y - 2, hex('#ffffff')); }
};

// 11 · la habitación de la ventana enrejada: se sienta y escribe en «wrote»
const espera = c(0.56), escribe = c(0.616);
const p11 = (t) => {
  const o = { encuadre: 'celda', camara: 'general' };
  T.hotel(R, t, o);
  const u = tramo(t, espera, escribe - 0.2), x = Math.round(lerp(222, 146, ease(u))), y = Math.round(lerp(160, 150, ease(tramo(t, escribe - 0.8, escribe - 0.2))));
  const sentado = t > escribe - 0.2;
  const d = R.actor(EL.danikenAA, x, y, t, { dir: sentado ? 1 : (u > 0 ? -1 : 1), anda: u > 0 && u < 1, triste: !sentado, sostiene: sentado ? [x + 18, 134 + (Math.floor(t * 4) % 2)] : false });
  if (sentado) { const [mx, my] = d.mano; R.linea(mx, my - 4, mx + 2, my, K); R.pset(mx + 1, my - 3, hex('#e8b830')); }
  T.hotelDelante(R, t, o);
};

// 12 · la mesa de cerca: la mano escribe; el guardia deja el sobre en «court»; tres sellos rojos
const corte = c(0.806), condena = c(0.835), sellos = [c(0.884), c(0.941), c(0.968)];
const p12 = (t) => {
  const o = { encuadre: 'celda', camara: 'cerca' };
  T.hotel(R, t, o);
  // la pared: la mancha de sol con la sombra de los barrotes, la chaqueta colgada y la repisa con su primer libro
  for (let y = 30; y < 104; y++) for (let x = 0; x < 80; x++) { const X = 112 + x + Math.round((y - 30) * 0.5); if ((x % 16) < 3 || y % 34 < 2) continue; if ((X + y) % 2 === 0) { const p = R.pget(X, y); R.pset(X, y, (0xff000000 | (Math.min(255, ((p >> 16) & 255) + 10) << 16) | (Math.min(255, ((p >> 8) & 255) + 22) << 8) | Math.min(255, (p & 255) + 30)) >>> 0); } }
  R.rect(236, 52, 240, 55, K); R.rect(237, 53, 239, 54, hex('#8a8a94'));
  R.poligono([[228, 56], [248, 56], [252, 96], [224, 96]], K); R.poligono([[229, 57], [247, 57], [250, 95], [226, 95]], hex('#3a3a4a')); R.linea(238, 57, 238, 95, hex('#2a2a36')); R.linea(230, 60, 236, 72, hex('#4e4e60')); R.linea(246, 60, 240, 72, hex('#4e4e60')); R.pset(236, 80, hex('#c8c8d0')); R.pset(236, 86, hex('#c8c8d0'));
  R.rect(176, 66, 214, 68, K); R.rect(177, 66, 213, 67, hex('#a8845a'));
  T.c_libro(R, 184, 66, t, { escala: 1, sombra: false }); R.rect(194, 56, 197, 66, K); R.rect(195, 57, 196, 66, hex('#8a3a2a')); R.rect(199, 58, 202, 66, K); R.rect(200, 59, 201, 66, hex('#4a6a8a'));
  R.rect(207, 60, 211, 66, K); R.rect(208, 61, 210, 66, hex('#f0e8d0')); R.pset(209, 59 - (Math.floor(t * 5) % 2), hex('#ffd34a'));
  // la mano escribe el segundo libro hasta que llega la sentencia
  const escr = t < condena;
  const wx = 100 + Math.round(((t * 16) % 36)), wy = 134 + Math.floor((t * 0.6) % 3) * 4;
  if (escr) { T.brazo(R, 124, 194, wx, wy + (Math.floor(t * 8) % 2), TRAJE, 1, {}); R.linea(wx + 6, wy - 6, wx + 9, wy - 1, K); R.pset(wx + 7, wy - 5, hex('#e8b830')); }
  else T.brazo(R, 124, 194, 104, 158, TRAJE, 1, {});
  // el guardia trae el sobre y lo deja sobre la mesa
  const u = tramo(t, corte - 1.0, corte), v = tramo(t, condena + 0.3, condena + 1.6);
  const xg = Math.round(lerp(330, 250, ease(u)) + v * 80);
  const gd = R.actor(EL.policiaSuizo2AA, xg, 172, t, { dir: -1, anda: (u > 0 && u < 1) || (v > 0 && v < 1), sostiene: t < corte + 0.3 ? true : false });
  const deja = tramo(t, corte, corte + 0.4);
  if (u > 0) {
    const [mx, my] = gd.mano, ex = Math.round(lerp(mx - 4, 196, deja)), ey = Math.round(lerp(my + 2, 142, deja));
    if (t < corte + 0.3 || deja >= 1) { R.rect(ex - 14, ey - 9, ex + 14, ey + 9, K); R.rect(ex - 13, ey - 8, ex + 13, ey + 8, hex('#f0e8d4')); R.linea(ex - 13, ey - 8, ex, ey, hex('#c8bca0')); R.linea(ex + 13, ey - 8, ex, ey, hex('#c8bca0')); R.disco(ex, ey + 1, 3, hex('#a82a2a')); R.pset(ex - 1, ey, hex('#e85a4a'));
      sellos.forEach((s, k) => { const q = tramo(t, s, s + 0.15); if (q <= 0) return; const sx = ex - 9 + k * 9, sy = ey + 5; R.linea(sx - 3, sy - 3, sx + 3, sy + 3, hex('#c82a2a')); R.linea(sx + 3, sy - 3, sx - 3, sy + 3, hex('#c82a2a')); R.linea(sx - 2, sy - 3, sx + 4, sy + 3, hex('#c82a2a')); if (q < 1) R.anillo(sx, sy, 5, hex('#ff8a7a'), 2); }); }
  }
};

const año = (t) => t < Q5 ? 1965 : t < Q7 ? 1967 : t < Q11 ? 1968 : t < Q12 ? 1969 : t < c(0.751) ? 1969 : 1970;
const efectos = [[1.5, 'pasos'], [a(0.1), 'golpecito'], [brinda + 0.1, 'tic'], [oficina, 'puerta'], [biblia, 'papel'], [Q4 + 0.2, 'tecleo'], [gag, 'timbre'], [gag + 0.1, 'carro'], [astro, 'brillo'], [baja - 0.4, 'papel'], [dioses, 'toc'], [piedra, 'papel'], [sagrados, 'toc'], [salio + 0.2, 'campana'], [anyo, 'puerta'], [docenas, 'pop'], [docenas + 0.72, 'pop'], [millones, 'brillo'], [Q9 + 0.2, 'puerta'], [c(0.12), 'pasos'], [falsifica + 0.3, 'papel'], [viajes + 0.6, 'golpecito'], [escribe, 'lapiz'], [corte + 0.3, 'golpecito'], [sellos[0], 'sello'], [sellos[1], 'sello'], [sellos[2], 'sello']];
T.rodar(E, R, [[0, p1], [Q2, p2], [Q3, p3], [Q4, p4], [Q5, p5], [Q6, p6], [Q7, p7], [Q8, p8], [Q9, p9], [Q10, p10], [Q11, p11], [Q12, p12]], { efectos, cartela: '1968', año });
''')
