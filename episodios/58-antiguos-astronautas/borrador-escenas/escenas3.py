import re

# Las marcas de la voz inglesa (marcas-ep58.json, aa-palenque): cada instante «@s@» del cuerpo se escribe como
# en('marca', fracción) de la frase en la que cae (ruz 1,5–21,27 · cohete 21,67–40,483 · fijate 40,883–70,618).
_F = [('ruz', 1.5, 21.27), ('cohete', 21.67, 40.483), ('fijate', 40.883, 70.618)]


def _en(m):
    s = float(m.group(1))
    k, a, b = _F[0]
    for kk, aa, bb in _F:
        if s >= aa - 0.3:
            k, a, b = kk, aa, bb
    return "en('%s', %.4f)" % (k, (s - a) / (b - a))


def _conv(js):
    return re.sub(r'@([0-9.]+)@', _en, js)


E = {}
E['aa-palenque'] = ('Palenque', '''// AA-PALENQUE (frases 10–12), 1952, cartela «1952». Catorce planos:
// 1. palenque/selva general: Ruz Lhuillier y su ayudante (con el farol apagado) van por el sendero hacia las ruinas;
//    la recua de mulas por el camino del medio; en «Mexico» Ruz señala las ruinas;
// 2. palenque/selva cerca: la mula bebe en la poza; Ruz llega, le da unas palmadas y en «Ruz» se vuelve y le habla al
//    ayudante, que llega con el farol;
// 3. palenque/templo general: en el campamento, el ayudante enciende el farol en la fogata; en «Temple» Ruz señala el
//    templo de lo alto de la pirámide y los dos echan a andar hacia la escalinata;
// 4. palenque/templo cerca: bajan por la escalera escondida con el farol (su luz en el muro) hasta la puerta de la
//    cripta; en «683» Ruz levanta el farol y se sorprende;
// 5. palenque/cripta general: Ruz entra; la linterna del ayudante busca y en «lid» cae sobre la gran losa: «!»;
// 6. consulta/escritorio (1968): una mano trae la foto de la losa y en «turned» la gira de lado; con un lápiz rojo le
//    dibuja encima un cohete (punta, aletas) que se cierra en «rocket»: «!»;
// 7. hotel/oficina cerca (1968): von Däniken escribe a máquina con la foto clavada en el corcho; en «hands» se marca
//    el piloto con un círculo rojo y en «flames» le salen llamas de lápiz por detrás;
// 8. palenque/cripta cerca (lado): GAG 3: Atom con su linterna; parpadea, le da un golpe y se alumbra la cara; la
//    apunta a la piedra y con borde de sueño la losa se lee como un cohete (golpe en «spaceship»);
// 9. palenque/palacio general (1973): tres estudiosos llegan al Palacio con cuadernos; en «70s» uno señala la galería;
// 10. palenque/palacio cerca (1973): en la galería, una copia el relieve de estuco en su cuaderno y el otro señala los
//    glifos; en «images» se miran y sonríen;
// 11. estudio general (la pausa): Atom en la pizarra: la losa derecha a tiza; en «Pakal» la figura, en «maize» su
//    tocado, en «sinking» se hunde en las fauces rojas; la maqueta cohete cuelga junto a la ventana;
// 12. palenque/taller cerca (683): el escultor maya pinta la losa con el pincel; los colores verdaderos (fauces rojas,
//    árbol de jade) suben desde su pincel; en «tree» señala el pie del árbol;
// 13. estudio mesa: Atom sobre la mesa bajo la maqueta cohete; en «bird» la toca y se transforma en el arbolito maya
//    con su quetzal en la copa; en la pizarra, cohete → árbol;
// 14. palenque/taller general (683): el escultor termina la losa a golpe de cincel; una mujer pinta de rojo las
//    fauces en «jaws»; en «his own people» llega un anciano; en «king» la losa queda acabada y los tres sonríen.''', _conv(r'''
// ── herramientas de la escena ──
const ri = Math.round, K = hex('#14101a'), BL = hex('#ffffff');
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >>> 8) & 255) + (((b >>> 8) & 255) - ((a >>> 8) & 255)) * u, c = ((a >>> 16) & 255) + (((b >>> 16) & 255) - ((a >>> 16) & 255)) * u; return (0xff000000 | (ri(c) << 16) | (ri(g) << 8) | ri(r)) >>> 0; };
const ac = (x, y, c, u) => { x = ri(x); y = ri(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, mez(R.pget(x, y), c, u)); };
const ease = (u) => u * u * (3 - 2 * u);
const AMB = hex('#ffd070'), ROJO = hex('#e83a2a'), ROJOs = hex('#8a1a14');
// una línea gruesa de 2 px (lápiz, tiza): se lee a 640 px
const linea2 = (a, b, c, d, col) => { R.linea(ri(a), ri(b), ri(c), ri(d), col); R.linea(ri(a) + 1, ri(b), ri(c) + 1, ri(d), col); };
// una polilínea que se va trazando (u 0–1), con el grosor de linea2 (o fino)
const trazo = (Q, u, col, fino) => { const n = Q.length - 1; for (let k = 0; k < n; k++) { const f = Math.min(1, Math.max(0, u * n - k)); if (f <= 0) break; const [a, b] = Q[k], [c, d] = Q[k + 1]; (fino ? (x0, y0, x1, y1, cc) => R.linea(ri(x0), ri(y0), ri(x1), ri(y1), cc) : linea2)(a, b, a + (c - a) * f, b + (d - b) * f, col); } };
// el farol de queroseno colgado de la mano (x, y: el asa): asa, sombrerete, tubo de cristal con la llama y depósito
// rojo; con luz, un halo cálido tramado
const farol = (x, y, t, luz = 1) => {
  x = ri(x); y = ri(y);
  if (luz > 0) for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) { const d = Math.hypot(i, j) / 12; if (d < 1 && bay(x + i, y + 5 + j) < (1 - d) * 0.5 * luz) ac(x + i, y + 5 + j, AMB, 0.4); }
  R.pset(x - 1, y - 1, K); R.pset(x, y - 2, K); R.pset(x + 1, y - 1, K);
  R.rect(x - 2, y, x + 2, y, hex('#3a3026')); R.rect(x - 1, y, x + 1, y, hex('#7a6a52'));
  R.rect(x - 2, y + 1, x + 2, y + 5, K); R.rect(x - 1, y + 1, x + 1, y + 5, luz > 0 ? hex('#fff0b0') : hex('#9aa8ac'));
  if (luz > 0) { R.pset(x, y + 3 + (Math.sin(t * 20) > 0 ? 0 : 1), hex('#ff9a2a')); R.pset(x, y + 4, hex('#ffd24a')); } else R.pset(x - 1, y + 2, BL);
  R.rect(x - 3, y + 6, x + 3, y + 8, K); R.rect(x - 2, y + 6, x + 2, y + 7, hex('#b84a2a')); R.pset(x - 2, y + 6, hex('#e87a4a'));
};
// un cuaderno abierto en la mano (x, y: la mano), con renglones de trazos y, si g > 0, un cartucho de glifo dibujado
const cuaderno = (x, y, g = 0) => {
  x = ri(x); y = ri(y);
  R.rect(x - 1, y - 6, x + 8, y, K); R.rect(x, y - 5, x + 3, y - 1, hex('#f4efe0')); R.rect(x + 4, y - 5, x + 7, y - 1, hex('#e8e2d0'));
  R.pset(x + 1, y - 4, hex('#8a8a9a')); R.pset(x + 2, y - 4, hex('#8a8a9a')); R.pset(x + 1, y - 2, hex('#8a8a9a'));
  if (g > 0) { R.pset(x + 5, y - 4, hex('#3a3a5a')); R.pset(x + 6, y - 4, hex('#3a3a5a')); if (g > 0.5) { R.pset(x + 5, y - 2, hex('#3a3a5a')); R.pset(x + 6, y - 3, hex('#b03a2a')); } }
};
// un «!» o un «?» que sube un poco al aparecer
const signo = (s, x, y, t, t0, col = hex('#ffd34a'), dur = 1.2) => { const p = tramo(t, t0, t0 + 0.2); if (p > 0 && t < t0 + dur) R.icono(s, ri(x), ri(y - p * 3 + Math.sin(t * 6) * 0.6), col, K, 2); };
// la foto de la losa (blanca, con su sombra) centrada en (cx, cy): derecha o de lado, ancho A de la losa
const foto = (cx, cy, t, A, lado, o = {}) => {
  const w = lado ? A * 1.7 : A, hgt = lado ? A : A * 1.7, x0 = ri(cx - w / 2 - 3), y0 = ri(cy - hgt / 2 - 3), x1 = ri(cx + w / 2 + 3), y1 = ri(cy + hgt / 2 + 3);
  for (let y = y0 + 2; y <= y1 + 2; y++) for (let x = x0 + 2; x <= x1 + 2; x++) ac(x, y, K, 0.35);
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, hex('#8a8478')); R.rect(x0, y0, x1, y1, hex('#f4f0e4')); R.rect(x0, y1, x1, y1, hex('#d8d2c0'));
  const r = T.c_losa(R, cx, cy, t, { ancho: A, lado, ambiente: 0.95, ...o });
  return { caja: [x0, y0, x1, y1], M: r.M };
};
// la foto girando (u 0–1, de derecha a de lado): un rectángulo blanco que gira con la piedra gris dentro y estelas
const fotoGira = (cx, cy, A, u) => {
  const a = u * Math.PI / 2, w = A / 2 + 3, hg = A * 0.85 + 3, ca = Math.cos(a), sa = Math.sin(a);
  const P = (dx, dy, s = 1) => [cx + (dx * ca - dy * sa) * s, cy + (dx * sa + dy * ca) * s];
  R.poligono([P(-w, -hg), P(w, -hg), P(w, hg), P(-w, hg)], hex('#f4f0e4'));
  R.poligono([P(-w + 3, -hg + 3), P(w - 3, -hg + 3), P(w - 3, hg - 3), P(-w + 3, hg - 3)], (x, y) => ((x + y) % 3 ? hex('#a8a492') : hex('#8c887a')));
  for (let k = 0; k < 3; k++) { const b = a - 0.25 - k * 0.15; for (const s of [1, -1]) { const q = [cx + s * (w * Math.cos(b) - hg * Math.sin(b)), cy + s * (w * Math.sin(b) + hg * Math.cos(b))]; R.pset(ri(q[0]), ri(q[1]), hex('#e8e2d0')); } }
};
// la luz de un fogonazo que blanquea la pantalla (u 1 → nada)
const fogonazo = (u) => { if (u <= 0) return; const B = R.buf; for (let i = 0; i < B.length; i++) B[i] = mez(B[i], 0xffffffff, u * 0.6); };

// ═══ 1 · la selva de Palenque, 1952: Ruz y su ayudante por el sendero; la recua por el camino del medio ═══
const p1 = (t) => {
  T.palenque(R, t, { encuadre: 'selva' });
  const u = tramo(t, 0, @3.2@), anda = u > 0 && u < 1, xr = ri(lerp(52, 120, ease(u))), xa = xr - 26;
  const ra = R.actor(EL.ayudanteRuzAA, xa, 168, t, { dir: 1, anda, sostiene: true });
  farol(ra.mano[0] + 1, ra.mano[1] + 1, t, 0);
  const senala = t > @3.28@;
  R.actor(EL.ruzAA, xr, 168, t, { dir: 1, anda, dedo: senala, habla: senala && t < @4.2@ ? 0.7 : 0 });
  T.palenqueDelante(R, t, { encuadre: 'selva' });
};

// ═══ 2 · la selva de cerca: la mula bebe; Ruz le da unas palmadas y llama al ayudante ═══
const p2 = (t) => {
  T.palenque(R, t, { encuadre: 'selva', camara: 'cerca' });
  const u = ease(tramo(t, @4.9@, @6.1@)), xr = ri(lerp(-16, 70, u)), anda = u > 0 && u < 1;
  const pal = t > @6.2@ && t < @7.25@, vuelve = t > @7.34@;
  const v = ease(tramo(t, @6.2@, @7.6@)), xa = ri(lerp(-20, 30, v));
  const ra = R.actor(EL.ayudanteRuzAA, xa, 170, t, { dir: 1, anda: v > 0 && v < 1, sostiene: true, sonrisa: vuelve });
  farol(ra.mano[0] + 1, ra.mano[1] + 1, t, 0);
  R.actor(EL.ruzAA, xr, 170, t, { dir: vuelve ? -1 : 1, anda, sostiene: pal ? [94, ri(148 + (Math.sin(t * 12) > 0 ? 0 : 2))] : undefined, dedo: vuelve && t > @8.0@, habla: vuelve ? 0.7 : 0, sonrisa: pal });
  T.palenqueDelante(R, t, { encuadre: 'selva', camara: 'cerca' });
};

// ═══ 3 · el templo de las Inscripciones: el farol se enciende en la fogata; Ruz señala el templo ═══
const p3 = (t) => {
  T.palenque(R, t, { encuadre: 'templo' });
  const enc = t > @9.7@, senala = t > @11.66@ && t < @12.7@, va = ease(tramo(t, @12.6@, @13.84@ + 0.6));
  const xa = ri(lerp(240, 206, va)), xr = ri(lerp(200, 172, va));
  const ra = R.actor(EL.ayudanteRuzAA, xa, 166, t, { dir: va > 0 ? -1 : -1, anda: va > 0 && va < 1, sostiene: va > 0 ? true : [228, 152] });
  farol(ra.mano[0] + (va > 0 ? -1 : 0), ra.mano[1] + 1, t, enc ? 1 : 0);
  if (!enc && t > @9.0@) { for (let k = 0; k < 3; k++) if (Math.sin(t * 30 + k * 2) > 0.3) R.pset(ra.mano[0] + k - 1, ra.mano[1] + 9, hex('#ffd070')); }
  R.actor(EL.ruzAA, xr, 166, t, { dir: senala || va > 0 ? -1 : 1, anda: va > 0 && va < 1, dedo: senala, habla: senala ? 0.7 : 0 });
  if (enc) signo('!', ra.mano[0] - 2, ra.mano[1] - 14, t, @9.75@, AMB, 0.9);
  T.palenqueDelante(R, t, { encuadre: 'templo' });
};

// ═══ 4 · la escalera escondida: bajan con el farol hasta la puerta de la cripta ═══
const pis4 = (x) => 150 + 2 * Math.floor((x - 40) / 18.5);
const p4 = (t) => {
  const u = ease(tramo(t, @13.84@, @17.1@)), xr = ri(lerp(130, 238, u)), xa = ri(lerp(98, 204, u)), alza = ease(tramo(t, @17.2@, @17.7@));
  const lz = [xr + 17 + alza * 4, pis4(xr + 7) - 14 - alza * 8];
  const g = T.palenque(R, t, { encuadre: 'templo', camara: 'cerca', luz: lz });
  const P = g.pisada ?? pis4;
  R.actor(EL.ayudanteRuzAA, xa, P(xa + 7), t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > @17.6@ });
  const rr = R.actor(EL.ruzAA, xr, P(xr + 7), t, { dir: 1, anda: u > 0 && u < 1, sostiene: [ri(xr + 17 + alza * 3), ri(P(xr + 7) - 14 - alza * 8)], sorpresa: t > @17.4@ });
  farol(rr.mano[0], rr.mano[1] + 1, t, 1);
  signo('!', xr + 4, P(xr + 7) - 36, t, @17.45@, AMB, 1.4);
  T.palenqueDelante(R, t, { encuadre: 'templo', camara: 'cerca' });
};

// ═══ 5 · la cripta: la linterna del ayudante busca y cae sobre la gran losa ═══
let mano5 = [244, 138];
const p5 = (t) => {
  const b = ease(tramo(t, @19.3@, @20.74@)), sw = tramo(t, @20.74@, @22.93@);
  const haz = b < 1 ? [lerp(232, 160, b), lerp(156, 112, b) + Math.sin(b * 6) * 8] : [160 + Math.sin(sw * 5) * 26, 110 + Math.cos(sw * 4) * 10];
  T.palenque(R, t, { encuadre: 'cripta', linterna: haz, linternaDe: mano5 });
  const ra = R.actor(EL.ayudanteRuzAA, 250, 162, t, { dir: -1, sostiene: [242, 140] });
  mano5 = ra.mano;
  // la linterna de petaca en la mano del ayudante
  R.rect(mano5[0] - 5, mano5[1] - 1, mano5[0] - 1, mano5[1] + 1, K); R.rect(mano5[0] - 4, mano5[1] - 1, mano5[0] - 1, mano5[1], hex('#b8bcc4')); R.pset(mano5[0] - 6, mano5[1], hex('#fff6c8'));
  const e = ease(tramo(t, @19.04@, @20.2@)), xr = ri(lerp(22, 62, e));
  const rr = R.actor(EL.ruzAA, xr, 162, t, { dir: 1, anda: e > 0 && e < 1, sostiene: [xr + 18, 140], sorpresa: t > @20.74@ && t < @21.9@, dedo: false, habla: t > @21.7@ ? 0.6 : 0 });
  farol(rr.mano[0], rr.mano[1] + 1, t, 1);
  signo('!', xr + 4, 126, t, @20.8@, AMB, 1.3);
  T.palenqueDelante(R, t, { encuadre: 'cripta', linterna: haz });
};

// ═══ 6 · 1968: la foto de la losa en el escritorio; la mano la gira de lado y le dibuja un cohete ═══
const MANGA6 = '#3a3e52';
const p6 = (t) => {
  T.estudio(R, t, { encuadre: 'consulta', camara: 'escritorio' });
  const A = 34, cx = 212;
  const entra = ease(tramo(t, @22.93@, @23.55@)), gira = tramo(t, @23.75@, @24.3@), sale = ease(tramo(t, @24.45@, @24.95@));
  const cy = ri(lerp(212, 144, entra));
  let caja;
  if (gira <= 0) caja = foto(cx, cy, t, A, false).caja;
  else if (gira < 1) { fotoGira(cx, cy, A, ease(gira)); caja = [cx - 32, cy - 20, cx + 32, cy + 20]; }
  else caja = foto(cx, cy, t, A, true).caja;
  // el cohete a lápiz rojo sobre la foto de lado: el morro (el ave), el cuerpo y las aletas (las fauces)
  const [x0, y0, x1, y1] = caja, my = (y0 + y1) / 2;
  const Q = [[x1 - 4, y0 + 3], [x1 + 14, my], [x1 - 4, y1 - 3], [x0 + 10, y1 - 3], [x0 - 6, y1 + 8], [x0 + 3, my], [x0 - 6, y0 - 8], [x0 + 10, y0 + 3], [x1 - 4, y0 + 3]];
  const dib = tramo(t, @25.3@, @27.43@), punta = (() => { if (dib <= 0) return Q[0]; const n = Q.length - 1, k = Math.min(n - 1, Math.floor(dib * n)), f = dib * n - k; return [lerp(Q[k][0], Q[k + 1][0], Math.min(1, f)), lerp(Q[k][1], Q[k + 1][1], Math.min(1, f))]; })();
  if (dib > 0) { trazo(Q, dib, ROJOs, true); trazo(Q.map(([a, b]) => [a, b - 1]), dib, ROJO); }
  // la mano (entra por abajo, brazo corto): empuja la foto, la gira por la esquina, se va y vuelve con el lápiz rojo
  if (sale < 1) {
    const ang = gira > 0 && gira < 1 ? ease(gira) * Math.PI / 2 : gira >= 1 ? Math.PI / 2 : 0;
    const ex = gira <= 0 ? cx + 10 : cx + Math.cos(ang) * 10 + Math.sin(ang) * 22, ey = gira <= 0 ? cy + 26 : cy + Math.sin(ang) * 10 + Math.cos(ang) * 26 - Math.sin(ang) * 6;
    const wx = ex + 6, wy = ey + 6 + sale * 40;
    T.brazo(R, wx + 22, 204, wx, wy, MANGA6, -1, { codo: [wx + 18, Math.max(wy + 14, 186)] });
  } else if (t > @24.95@) {
    const ll = ease(tramo(t, @24.95@, @25.3@)), wx = lerp(punta[0] + 30, punta[0] + 8, ll), wy = lerp(204, punta[1] + 7, ll);
    // el lápiz: de la punta a la mano
    R.linea(ri(punta[0]), ri(punta[1]), ri(wx - 2), ri(wy - 3), K); R.linea(ri(punta[0]) + 1, ri(punta[1]), ri(wx - 1), ri(wy - 3), ROJO); R.pset(ri(punta[0]), ri(punta[1]), ROJOs);
    T.brazo(R, wx + 24, 206, wx, wy, MANGA6, -1, { codo: [wx + 20, Math.max(wy + 16, 188)] });
  }
  signo('!', x1 + 10, y0 - 12, t, @27.43@, hex('#ffd34a'), 0.8);
};

// ═══ 7 · 1968: la oficina del hotel de noche; escribe a máquina con la foto en el corcho; el piloto y las llamas ═══
const p7 = (t) => {
  const av = tramo(t, @28.23@, @34.4@);
  T.hotel(R, t, { encuadre: 'oficina', camara: 'cerca', carro: (av * 3.2) % 1, lineas: 2 + Math.floor(av * 9) });
  // la foto de lado clavada en el corcho, con el cohete de lápiz rojo y la chincheta
  const r = foto(62, 60, t, 28, true), [x0, y0, x1, y1] = r.caja, my = (y0 + y1) / 2;
  const Q = [[x1 - 3, y0 + 2], [x1 + 11, my], [x1 - 3, y1 - 2], [x0 + 8, y1 - 2], [x0 - 4, y1 + 6], [x0 + 2, my], [x0 - 4, y0 - 6], [x0 + 8, y0 + 2], [x1 - 3, y0 + 2]];
  trazo(Q, 1, ROJO, true);
  R.disco(ri((x0 + x1) / 2), y0 - 1, 1.5, hex('#d03a3a')); R.pset(ri((x0 + x1) / 2) - 1, y0 - 2, BL);
  // en «hands»: el círculo rojo alrededor del piloto; en «flames»: las llamas de lápiz que salen por detrás
  const [px, py] = r.M(40, 92), ci = tramo(t, @29.53@, @30.2@);
  if (ci > 0) { const n = 24; for (let k = 0; k < n * ci; k++) { const a = k / n * 6.28; R.pset(ri(px + Math.cos(a) * 9), ri(py + Math.sin(a) * 7), ROJO); } }
  const fl = tramo(t, @31.29@, @32.6@);
  if (fl > 0) for (let k = 0; k < 4; k++) { const yy = y0 + 6 + k * 6, L = ri((10 + (k % 2) * 5) * Math.min(1, fl * 4 - k * 0.6)) + ri(Math.sin(t * 9 + k) * 1.5); if (L > 0) { R.linea(x0 - 4, yy, x0 - 4 - L, yy + (k % 2 ? 2 : -2), ROJO); R.linea(x0 - 4, yy + 1, x0 - 2 - L, yy + 2, hex('#ff9a3a')); } }
  // las manos en el teclado: escriben a golpes, una y otra
  const tec = (k) => (Math.sin(t * 15 + k * 1.7) > 0.2 ? 1 : 0);
  T.brazo(R, 92, 196, 112, 148 + tec(0), '#3a3e52', 1, { codo: [96, 176] });
  T.brazo(R, 182, 196, 156, 148 + tec(1), '#3a3e52', -1, { codo: [178, 176] });
  signo('!', x1 + 14, y0 - 2, t, @31.35@, hex('#ff9a3a'), 1.0);
};

// ═══ 8 · la cripta de cerca, de lado: GAG 3, la linterna de Atom; con borde de sueño, la losa es un cohete ═══
const p8 = (t) => {
  const fli = tramo(t, @34.7@, @35.9@), golpe = t > @35.95@ && t < @36.15@, cara = t > @36.0@ && t < @36.75@;
  const apunta = ease(tramo(t, @36.75@, @37.4@)), su = ease(tramo(t, @37.69@, @39.61@));
  const ang = cara ? -2.4 : lerp(-0.75, -0.55, apunta) + (t > @37.4@ ? Math.sin(t * 0.9) * 0.08 : 0);
  const mx = 33, my = 160;
  const on = t >= @35.95@ || fli > 0;
  const haz = cara ? [-300, -300] : t < @35.95@ ? (Math.sin(t * 40) > 0.2 ? [90, 120] : [-300, -300]) : [lerp(90, 150, apunta) + Math.sin(t * 0.9) * 14 * apunta, lerp(120, 98, apunta)];
  T.palenque(R, t, { encuadre: 'cripta', camara: 'cerca', lado: true, sueno: su, linterna: haz });
  const rA = T.AT.atom(R, 30, 179, t, { s: 2, dir: 1, pose: golpe ? 'brazos' : 'sostiene', cara: cara || t > @39.61@ ? 'sorpresa' : su > 0 ? 'sonrisa' : 'normal' });
  T.c_gagAA(R, rA.mano[0] + 3, rA.mano[1] - 1, t, { tipo: 'linterna', dir: ang, parpadeo: t < @35.95@ ? fli * 0.9 : undefined, encendida: on, largo: cara ? 14 : 40 });
  if (cara) { const [fx, fy] = rA.centro; for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j) / 16; if (d < 1 && bay(fx + i, fy + j) < (1 - d) * 0.9) ac(fx + i, fy + j, BL, 0.6); }
    const L = 5 + ri(Math.sin(t * 30) * 2); for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) R.linea(ri(fx + a * 14), ri(fy + b * 14), ri(fx + a * (14 + L)), ri(fy + b * (14 + L)), BL);
    signo('!', fx + 16, fy - 26, t, @36.05@, hex('#ffd34a'), 0.7); }
  if (golpe) { R.pset(rA.mano[0] + 6, rA.mano[1] - 5, BL); R.pset(rA.mano[0] + 8, rA.mano[1] - 6, BL); R.pset(rA.mano[0] + 4, rA.mano[1] - 7, BL); }
  T.palenqueDelante(R, t, { encuadre: 'cripta', camara: 'cerca', linterna: haz });
  if (t >= @39.61@) fogonazo(1 - tramo(t, @39.61@, @39.95@));
};

// ═══ 9 · el Palacio, 1973: llegan tres estudiosos con sus cuadernos; uno señala la galería ═══
const p9 = (t) => {
  T.palenque(R, t, { encuadre: 'palacio' });
  const u = ease(tramo(t, @40.88@, @43.6@)), anda = u > 0 && u < 1, s = t > @44.24@;
  const x1 = ri(lerp(-14, 100, u)), x2 = ri(lerp(-40, 72, u)), x3 = ri(lerp(-66, 44, u));
  const r3 = R.actor(EL.estudioso, x3, 168, t, { dir: 1, anda, sostiene: true });
  cuaderno(r3.mano[0], r3.mano[1], 0);
  const r2 = R.actor(EL.arqueologa, x2, 168, t, { dir: 1, anda, sostiene: s ? true : undefined, sonrisa: s });
  if (s) cuaderno(r2.mano[0], r2.mano[1], tramo(t, @44.5@, @45.0@));
  R.actor(EL.profesor, x1, 168, t, { dir: s ? 1 : 1, anda, dedo: s, habla: s ? 0.7 : 0 });
  T.palenqueDelante(R, t, { encuadre: 'palacio' });
};

// ═══ 10 · la galería del Palacio, 1973: copian el relieve de estuco y leen los glifos ═══
const p10 = (t) => {
  T.palenque(R, t, { encuadre: 'palacio', camara: 'cerca' });
  const lee = t > @46.82@, mira = t > @48.3@;
  const ra = R.actor(EL.arqueologa, 74, 170, t, { dir: mira ? 1 : -1, sostiene: true, sonrisa: mira });
  cuaderno(ra.mano[0] - (mira ? 0 : 8), ra.mano[1], tramo(t, @46.0@, @47.6@));
  if (!mira && Math.sin(t * 9) > 0) R.pset(ra.mano[0] - 3, ra.mano[1] - 3, K);
  R.actor(EL.profesor, 108, 170, t, { dir: -1, dedo: !mira, habla: lee && !mira ? 0.7 : mira ? 0.4 : 0, sonrisa: mira });
  signo('!', 112, 132, t, @48.3@, hex('#ffd34a'), 1.3);
  T.palenqueDelante(R, t, { encuadre: 'palacio', camara: 'cerca' });
};

// ═══ 11 · la pausa en el estudio: la losa derecha a tiza; Pakal se hunde en las fauces ═══
const TIZA = hex('#e8efe8'), TZr = hex('#f08070'), TZv = hex('#8ad8a8'), TZa = hex('#f8e070'), TZz = hex('#9ac4f0');
const pizarra11 = (t) => {
  const uf = tramo(t, @49.74@, @50.4@), ua = tramo(t, @50.2@, @50.9@), up = tramo(t, @49.92@, @50.9@), um = tramo(t, @51.54@, @52.06@), uj = tramo(t, @52.2@, @53.0@), hu = ease(tramo(t, @53.0@, @54.1@));
  trazo([[132, 33], [184, 33], [184, 90], [132, 90], [132, 33]], uf, TIZA, true);
  // el árbol del mundo en cruz, con sus cabezas de serpiente, y el ave en la copa
  trazo([[158, 72], [158, 44]], ua, TZv); trazo([[140, 53], [176, 53]], ua, TZv);
  if (ua >= 1) { R.disco(139, 52, 2, TZv); R.disco(177, 52, 2, TZv); R.pset(137, 50, TZv); R.pset(179, 50, TZv); for (const [a, b] of [[146, 56], [146, 58], [170, 56], [170, 58]]) R.pset(a, b, TZv); }
  if (ua > 0.6) { linea2(153, 39, 163, 39, TZz); R.linea(155, 38, 162, 38, TZz); R.pset(165, 37, TZz); R.pset(166, 37, TZa); linea2(152, 40, 149, 43, TZz); R.linea(158, 36, 160, 34, TZr); }
  // las fauces en U, rojas, con dientes y ojos
  if (uj > 0) { trazo([[136, 68], [142, 82], [158, 88], [174, 82], [180, 68]], uj, TZr); if (uj >= 1) { for (const x of [144, 150, 156, 162, 168, 173]) { R.pset(x, 81 + (x % 2), TIZA); R.pset(x, 80 + (x % 2), TIZA); } R.disco(138, 66, 1.5, TZr); R.disco(178, 66, 1.5, TZr); R.linea(134, 64, 131, 60, TZr); R.linea(182, 64, 185, 60, TZr); } }
  // Pakal, reclinado, con su tocado de hojas de maíz; se hunde en las fauces
  if (up > 0) { const dy = ri(hu * 12), y = 64 + dy; R.disco(147, y - 3, 3, TIZA); R.disco(147, y - 3, 1, hex('#2c4a3a')); trazo([[150, y], [166, y + 1]], up, TIZA); if (up > 0.6) { linea2(162, y + 1, 165, y - 4, TIZA); linea2(152, y - 1, 155, y - 6, TIZA); }
    if (um > 0) { const c = um < 1 && Math.sin(t * 20) > 0 ? BL : TZa; linea2(145, y - 6, 140, y - 11, c); linea2(147, y - 6, 145, y - 12, c); linea2(149, y - 6, 150, y - 11, c); }
    if (hu > 0 && hu < 1) { trazo([[190, 56], [190, 74]], 1, TIZA); R.linea(187, 71, 190, 75, TIZA); R.linea(193, 71, 190, 75, TIZA); } }
};
const p11 = (t) => {
  T.estudio(R, t, { pizarra: (R2, t2) => pizarra11(t2) });
  T.c_maqueta(R, 245, 10, t, { escala: 1.5, largo: 72, sombra: 134, forma: 'cohete' });
  const ll = ease(tramo(t, @49.74@, @50.7@)), ax = ri(lerp(214, 96, ll));
  T.AT.atom(R, ax, 160, t, { dir: ll < 1 ? -1 : 1, pose: ll < 1 ? 'camina' : 'senala', cara: t > @53.0@ ? 'sorpresa' : 'normal', habla: ll >= 1 ? 0.6 : 0 });
  T.estudioDelante(R, t, {});
};

// ═══ 12 · el taller del escultor, 683, de cerca: los colores verdaderos suben desde su pincel ═══
const p12 = (t) => {
  const rl = ease(tramo(t, @54.4@, @58.4@));
  const g = T.palenque(R, t, { encuadre: 'taller', camara: 'cerca', tallado: 0.66, real: rl });
  const pinta = t < @57.3@, sen = t > @57.36@;
  const re = R.actor(EL.escultorMayaAA, 256, 176, t, { dir: -1, sostiene: pinta ? [246, ri(158 + Math.sin(t * 5) * 3)] : undefined, dedo: sen, sonrisa: t > @58.0@ });
  if (pinta) { const [hx, hy] = re.mano; R.linea(hx, hy, hx - 7, hy + 3, hex('#8a5a32')); R.pset(hx - 8, hy + 3, hex('#c8402a')); R.pset(hx - 8, hy + 4, hex('#a8301a')); }
  T.palenqueDelante(R, t, { encuadre: 'taller', camara: 'cerca' });
};

// ═══ 13 · la mesa del estudio: la maqueta cohete se transforma en el arbolito maya con su quetzal ═══
const pizarra13 = (t) => {
  const u = tramo(t, @62.3@, @63.3@);
  // el cohete a tiza (cuerpo, morro, ventanilla y aletas), a la izquierda; la flecha y el árbol en cruz, a la derecha
  R.linea(22, 46, 22, 34, TIZA); R.linea(30, 46, 30, 34, TIZA); R.linea(22, 34, 26, 28, TIZA); R.linea(30, 34, 26, 28, TIZA); R.linea(22, 46, 30, 46, TIZA);
  R.disco(26, 38, 1, TIZA); R.linea(22, 42, 18, 47, TIZA); R.linea(30, 42, 34, 47, TIZA); if (Math.sin(t * 14) > 0) R.pset(26, 48, TZr); else R.pset(25, 48, TZa);
  if (u > 0) trazo([[42, 38], [56, 38], [52, 35], [56, 38], [52, 41]], u, TZa);
  if (u > 0.5) { linea2(70, 47, 70, 31, TZv); linea2(63, 36, 77, 36, TZv); R.disco(70, 28, 1.5, TZz); R.pset(73, 27, TZr); }
};
const p13 = (t) => {
  T.estudio(R, t, { camara: 'mesa', pizarra: (R2, t2) => pizarra13(t2) });
  const cb = tramo(t, @60.9@, @61.8@);
  T.c_maqueta(R, 190, 16, t, { escala: 2, largo: 14, sombra: 120, forma: 'cohete', forma2: 'arbol', cambio: cb });
  const ll = ease(tramo(t, @58.96@, @60.2@)), ax = ri(lerp(112, 142, ll));
  const toca = t > @60.6@ && t < @61.3@, fiesta = t > @62.3@ && t < @63.5@;
  T.AT.atom(R, ax, 150, t, { s: 2, dir: 1, pose: ll < 1 ? 'camina' : toca ? 'senala' : fiesta ? 'brazos' : 'quieto', cara: cb > 0.4 ? 'sonrisa' : 'normal', habla: t > @63.64@ ? 0.6 : 0 });
};

// ═══ 14 · el taller del escultor, 683: su gente termina la tumba de su rey ═══
const MAYA2 = { B: hex('#d07a4a'), b: hex('#a85a34'), Y: hex('#e8c84a'), H: hex('#2a1a20') }, MAYA3 = { B: hex('#d8e0e8'), b: hex('#a8b4c0'), H: hex('#b8b4b0'), h: hex('#d8d4d0') };
const p14 = (t) => {
  const tal = lerp(0.86, 1, ease(tramo(t, @64.12@, @69.9@))), fin = t > @70.0@;
  T.palenque(R, t, { encuadre: 'taller', tallado: tal, real: lerp(0, 0.35, ease(tramo(t, @67.08@, @68.6@))) });
  // la mujer coge el rojo del banco y va a pintar las fauces
  const va = ease(tramo(t, @65.4@, @66.9@)), xm = ri(lerp(60, 96, va));
  const rm = R.actor(EL.escultorMayaAA, xm, 160, t, { dir: 1, pal: MAYA2, anda: va > 0 && va < 1, sostiene: t < @65.4@ ? [76, 128] : t > @67.0@ && !fin ? [116, ri(146 + Math.sin(t * 6) * 2)] : true, sonrisa: fin });
  if (t >= @65.4@) { const [hx, hy] = rm.mano; R.linea(hx, hy, hx + 6, hy - 3, hex('#8a5a32')); R.pset(hx + 7, hy - 3, hex('#c8402a')); }
  // el escultor talla la losa a golpe de mazo
  const gol = Math.floor(t * 2.2) % 2 === 0 && !fin;
  const re = R.actor(EL.escultorMayaAA, 206, 160, t, { dir: -1, sostiene: fin ? undefined : [200, gol ? 128 : 124], sonrisa: fin, dedo: false });
  if (!fin) { const [hx, hy] = re.mano; R.linea(hx, hy, hx - 2, hy + 5, hex('#9a9488')); R.pset(hx - 2, hy + 6, hex('#d8d4c4')); if (gol) for (let k = 0; k < 4; k++) { const v = ((t * 2.2) % 1); R.pset(ri(hx - 4 - k * 2 - v * 6), ri(hy + 4 - v * 8 + k), hex('#e8e4d8')); } }
  // el anciano llega y mira la losa
  const vi = ease(tramo(t, @68.3@, @69.8@)), xv = ri(lerp(330, 262, vi));
  R.actor(EL.escultorMayaAA, xv, 160, t, { dir: -1, pal: MAYA3, anda: vi > 0 && vi < 1, sonrisa: fin, brazos: fin && t < @70.6@ });
  T.palenqueDelante(R, t, { encuadre: 'taller' });
};

const P2 = @4.88@, P3 = @8.82@, P4 = @13.84@, P5 = @19.04@, P6 = @22.93@, P7 = @28.23@, P8 = @34.55@, P9 = @40.88@, P10 = @45.10@, P11 = @49.74@, P12 = @54.16@, P13 = @58.96@, P14 = @64.12@;
const efectos = [[@0.6@, 'pajaros'], [@5.1@, 'burbujas'], [@6.3@, 'golpecito'], [@9.75@, 'brillo'], [@12.7@, 'pasos'], [@14.2@, 'pasos'], [@17.45@, 'pop'],
  [@20.74@, 'brillo'], [@23.0@, 'papel'], [@23.8@, 'whoosh'], [@25.4@, 'lapiz'], [@27.43@, 'pop'], [@28.5@, 'tecleo'], [@31.3@, 'lapiz'],
  [@34.8@, 'interruptor'], [@35.95@, 'golpecito'], [@36.8@, 'interruptor'], [@38.4@, 'whoosh'], [@39.61@, 'flash'],
  [@41.2@, 'pasos'], [@46.0@, 'lapiz'], [@48.3@, 'pop'], [@50.0@, 'lapiz'], [@52.3@, 'lapiz'], [@53.1@, 'whoosh'],
  [@55.0@, 'brillo'], [@61.3@, 'brillo'], [@63.7@, 'lapiz'], [@64.6@, 'toc'], [@65.5@, 'toc'], [@67.1@, 'chof'], [@70.0@, 'brillo']];
const año = (t) => (t < P6 ? 1952 : t < P9 ? 1968 : t < P12 ? 1973 : t < P13 ? 683 : t < P14 ? 1973 : 683);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14]], { cartela: '1952', efectos, año });
'''))
