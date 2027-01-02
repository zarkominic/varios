# Ep62 · primer borrador (con su movimiento) del gancho y del cierre: lb-gancho y lb-cierre. Los tiempos van en segundos de la
# escena medidos con la voz inglesa (linea.json) y se escriben como fracción de su frase con a(), b(), c() y m().
E = {}

# lo que comparten las dos escenas: caminos, sombras pegadas, brillos y las piezas sueltas
COMUN = r'''
import { figura, grado, halo } from '/atomo/plato/escenas/mini-chibi.js';
const K = hex('#1a1424'), BL = hex('#ffffff'), CREMA = hex('#f6e8bc'), CREMAS = hex('#c8a868'), ORO = hex('#ffd76a'), bi = Math.round;
const lim = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const ease = (u) => u * u * (3 - 2 * u);
const su = (t, i, f) => ease(tramo(t, i, f));
const mez = (a, b, f) => { let r = 0; for (const s of [0, 8, 16]) r |= (Math.round(((a >>> s) & 255) * (1 - f) + ((b >>> s) & 255) * f) & 255) << s; return (0xff000000 | r) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], tr4 = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const pon = (x, y, c, u = 1) => { x = bi(x); y = bi(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? c : mez(R.pget(x, y), c, u)); };
// un camino [[t, x, y], …]: dónde está, si anda y hacia dónde mira
const ruta = (cam, t, dir = 1) => { let [, x, y] = cam[0], anda = false; for (let k = 1; k < cam.length; k++) { const [t0, x0, y0] = cam[k - 1], [t1, x1, y1] = cam[k]; if (t >= t1) { x = x1; y = y1; if (x1 !== x0) dir = Math.sign(x1 - x0); continue; } if (t > t0) { const u = (t - t0) / (t1 - t0); x = lerp(x0, x1, u); y = lerp(y0, y1, u); if (x1 !== x0 || y1 !== y0) anda = true; if (x1 !== x0) dir = Math.sign(x1 - x0); } break; } return { x: bi(x), y: bi(y), anda, dir }; };
// la sombra de contacto: una elipse tramada pegada a los pies
const sombra = (cx, y, rx = 8, f = 0.42) => { for (let j = -1; j <= 2; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + ((j - 0.4) / 2) ** 2; if (d < 1) pon(cx + i, y + j, hex('#0c0e1e'), f * (d > 0.6 ? 0.6 : 1)); } };
const pie = (d, x, y, t, o = {}) => { x = bi(x); y = bi(y); if (o.sombra !== false) sombra(x + 7, y, o.rx ?? 8, o.fs); return R.actor(d, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1.5; if (o.sombra !== false) sombra(x, o.suelo ?? y, bi(7 * s), o.fs); return T.AT.atom(R, bi(x), bi(y), t, { ...o, s }); };
// un personaje al doble, con su sombra
const doble = (d, x, y, t, o = {}) => { sombra(bi(x) + 15, bi(y), 17, o.fs); return figura(R, d, bi(x), bi(y), t, o, 2); };
// un resplandor tramado que se suma, y un destello de cuatro puntas
const brilla = (cx, cy, rx, ry, c, f) => { if (f <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > tr4(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.62, g * f))); } };
const destello = (x, y, r, c = BL) => { x = bi(x); y = bi(y); r = bi(r); if (r < 1) return; R.linea(x - r, y, x + r, y, c); R.linea(x, y - r, x, y + r, c); R.pset(x, y, BL); };
// polvo que se levanta en (x, y) desde t0 y se abre a los dos lados
const polvo = (t, t0, x, y, n = 10, r = 14, c = hex('#f2dcae'), dur = 0.7) => { const u = (t - t0) / dur; if (u <= 0 || u >= 1) return; for (let k = 0; k < n; k++) { const d = (k / (n - 1) - 0.5) * 2, q = 1 - (1 - u) ** 2, X = x + d * r * q + (azar(k, 5) - 0.5) * 4, Y = y - (2 + azar(k, 6) * 6) * Math.sin(u * Math.PI) - q * 2 * azar(k, 7), g = (1 - u) * (1.2 + azar(k, 8) * 1.8); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.hypot(i, j) <= g) pon(X + i, Y + j, j < 0 ? c : mez(c, K, 0.16), 0.75); } };
// un rollo de papiro cerrado, de l × 2r px, con su espiral; g, lo que ha girado
const nota = (x, y) => { x = bi(x); y = bi(y); R.rect(x - 2, y + 4, x + 3, y + 9, K); R.rect(x + 1, y - 3, x + 7, y + 7, K); R.rect(x - 1, y + 5, x + 2, y + 8, BL); R.rect(x + 2, y - 2, x + 3, y + 6, BL); R.rect(x + 3, y - 2, x + 6, y, BL); };
// un ojo que brilla en lo oscuro, con la pupila de rendija; g, lo abierto que está
const ojazo = (x, y, g) => { brilla(x, y, 13, 10, ORO, 0.55 * g); for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if (Math.hypot(i / 4.2, j / (3.2 * g + 0.2)) <= 1) pon(x + i, y + j, i === 0 ? K : j < 0 ? hex('#fff0a0') : hex('#ffc848')); };
const rollo = (x, y, r, g = 0) => { x = bi(x); y = bi(y); R.disco(x, y, r + 1, K); R.disco(x, y, r, CREMA); for (let q = 0; q < 26; q++) { const w = g + q * 0.42, d = r * (1 - q / 30); pon(x + Math.cos(w) * d * 0.86, y + Math.sin(w) * d * 0.86, q % 3 ? CREMAS : hex('#8a6a3a')); } pon(x - r * 0.4, y - r * 0.5, BL); };
'''

E['lb-gancho'] = ('El laberinto perdido', '''// LB-GANCHO (frases 1–3), sin cartela. Ocho planos (la barra: null, −450 ×4, null, 2026, null):
// 1. LA MINIATURA, viva desde el fotograma 0: Heródoto enorme, con su lámpara, ante la escalera gigantesca. Da un paso y la luz baja por
//    los peldaños; en «floor» algo se mueve allá abajo; en «refused» las dos lanzas se cruzan delante y él salta hacia atrás; en «show»
//    vuelve a asomarse y las lanzas le contestan con otro golpe;
// 2. el camino del Nilo: Heródoto anda con su bastón y sus rollos a la espalda y va dejando huellas; en «traveler» lo adelanta un burro
//    cargado; el arriero se vuelve y se saludan; en «the world» él se pone la mano de visera y mira las pirámides;
// 3. al pie de la pirámide: sentado en un bloque, la mide con la caña, la moja y dibuja en su papiro («writing down»); Atom llega de
//    puntitas, salta para ver y, en «saw», lee por encima del hombro; Heródoto lo pilla y Atom silba;
// 4. el laberinto entero: Heródoto llega mirando su dibujo de las pirámides; en «the labyrinth» alza la vista, la luz recorre el edificio y
//    el rollo se le cae y se va rodando camino abajo;
// 5. la puerta de arriba: en «go down» señala los peldaños con la lámpara; en «guarding it» los dos guardias le cierran el vano, clavan las
//    lanzas a la vez y en «not a chance» dicen que no con el dedo, los dos a la vez; él se encoge;
// 6. EL GOLPE: desde el aire, en «disappeared» el edificio entero se deshace en bloques que se lleva el viento; en «one of the biggest» queda
//    la arena, cae un bloque rezagado, mira que no hay nadie y también se va;
// 7. el campo de hoy: Atom gira un pomo que no existe, se abre una puerta de luz, la cruza y no hay más que arena («sand»); sale, la cierra con
//    cuidado y en «cutting it in two» el canal brilla de punta a punta; salta un pez;
// 8. en corte: Atom, diminuto, busca con la lupa; en «what happened to the floor» pega la oreja al suelo, llama, y debajo se dibuja la escalera
//    de antes, con borde de sueño; en «Herodotus» dos brillos se abren en lo hondo y él da un brinco.''', COMUN + r'''
// instantes por palabra: el segundo de la escena, puesto como fracción de su frase
const a = (s) => en('promesa', (s - 0.2) / 4.18), b = (s) => en('herodoto', (s - 6.044) / 20.287), c = (s) => en('campo', (s - 26.731) / 16.641);
const P2 = b(6.044), P3 = b(10.84), P4 = b(16.4), P5 = b(20.64), P6 = c(26.731), P7 = c(31.6), P8 = c(37.87);

// ── 1 · la miniatura, viva ──
const piso = a(2.48), cierran = a(3.14), choca = a(3.42), otra = a(5.05);
const p1 = (t) => {
  // dónde está: da dos pasos, se inclina hacia lo oscuro, salta atrás con las lanzas y lo vuelve a intentar
  const atras = su(t, choca - 0.04, choca + 0.14), vuelve = su(t, a(4.25), a(4.75)), atras2 = su(t, otra, otra + 0.14);
  const x = bi(lerp(52, 62, su(t, 0.15, a(1.35))) + 4 * su(t, a(2.5), a(2.95)) - 18 * atras + 13 * vuelve - 11 * atras2), brinco = 7 * Math.sin(Math.PI * tramo(t, choca, choca + 0.26)) + 4 * Math.sin(Math.PI * tramo(t, otra, otra + 0.22)), y = 176 - bi(brinco);
  const anda = (t > 0.15 && t < a(1.35)) || (t > a(4.25) && t < a(4.75));
  const cruce = tramo(t, cierran, cierran + 0.42) - 0.4 * Math.sin(Math.PI * tramo(t, otra - 0.1, otra + 0.2));
  const luz = lerp(0.34, 0.66, su(t, 0.2, a(2.3))) - 0.2 * atras + 0.12 * vuelve;
  const o = { encuadre: 'gran', luz: lim(luz), lampara: [x + 58, y - 55], figura: x, cruce, sombra: lim(su(t, a(2.2), piso + 0.35) - 0.8 * su(t, a(3.9), a(4.5)) + 0.8 * su(t, a(4.6), a(5.2))) };
  T.escalera(R, t, o);
  halo(R, x + 58, y - 55, 60, 58, '#ffb850', 0.3 + 0.05 * Math.sin(t * 11));
  const susto = (t > piso + 0.1 && t < a(4.15)) || (t > otra - 0.05 && t < otra + 0.4);
  figura(R, EL.herodotoLamparaLB, x, y, t, { dir: 1, anda, sorpresa: susto, enfado: t > otra + 0.4, triste: t > a(4.15) && t < a(4.3), habla: t > otra + 0.45 && Math.sin(t * 15) > 0, parpadea: (t > 1.05 && t < 1.16) || (t > otra + 0.42 && t < otra + 0.52) }, 4);
  T.escaleraDelante(R, t, o);
};

// ── 2 · el camino del Nilo ──
const nombre = b(7.22), viajero = b(8.74), mundo = b(10.0);
const baston = (hx, hy, suelo, dir, u = 0) => { const x1 = hx + dir * u; R.linea(hx - 1, hy - 10, x1 - 1, suelo, K); R.linea(hx + 1, hy - 10, x1 + 1, suelo, K); R.linea(hx, hy - 10, x1, suelo, hex('#b07a40')); R.rect(hx - 2, hy - 12, hx + 1, hy - 10, K); R.pset(hx, hy - 11, hex('#e0b070')); };
// el zurrón con los rollos, a la espalda (se pinta antes que él)
const zurron = (x, y, dir) => { const X = dir > 0 ? x - 3 : x + 11; for (const [i, h] of [[0, 9], [3, 7], [6, 10]]) { R.rect(X + i - 1, y - 20 - h + 6, X + i + 2, y - 12, K); R.rect(X + i, y - 19 - h + 6, X + i + 1, y - 12, i === 3 ? CREMAS : CREMA); } R.rect(X - 1, y - 15, X + 8, y - 5, K); R.rect(X, y - 14, X + 7, y - 6, hex('#7a4a28')); R.rect(X, y - 14, X + 7, y - 13, hex('#a86c3c')); };
const p2 = (t) => {
  const o = { encuadre: 'giza' }; T.fuera(R, t, o);
  const H = ruta([[P2 - 0.6, 26, 161], [b(9.1), 108, 161]], t), para = !H.anda;
  // sus huellas, que se quedan en la arena, y las del burro
  for (let k = 0; k < 24; k++) { const X = 22 + k * 6; if (X < H.x + 2) { const Y = 163 + (k & 1) * 2; pon(X, Y, hex('#7a5a34'), 0.6); pon(X + 1, Y, hex('#7a5a34'), 0.6); pon(X, Y + 1, hex('#fff0c8'), 0.4); } }
  const Bx = -46 + (t - P2) * 60, bx = bi(Bx);
  for (let k = 0; k < 44; k++) { const X = -6 + k * 7; if (X < Bx + 4) { pon(X, 173 + (k & 1) * 2, hex('#7a5a34'), 0.55); pon(X + 1, 173 + (k & 1) * 2, hex('#7a5a34'), 0.55); } }
  // una vecina que viene por agua, por detrás
  const V = ruta([[P2 - 0.5, 218, 156], [P3 + 0.4, 158, 156]], t, -1); const v = pie(EL.vecinaHer2LB, V.x, V.y, t, { dir: -1, anda: true, sonrisa: true, sostiene: [V.x + 3, V.y - 22] }); { const [X, Y] = [V.x + 7, V.y - 26]; R.disco(X, Y - 3, 5, K); R.disco(X, Y - 3, 4, hex('#c86a3c')); R.rect(X - 2, Y - 10, X + 2, Y - 7, K); R.rect(X - 1, Y - 9, X + 1, Y - 7, hex('#e0905c')); R.rect(X - 3, Y - 4, X + 3, Y - 4, hex('#f0e0b8')); R.pset(X - 2, Y - 5, hex('#f0a878')); }
  // Heródoto: el bastón marca el paso; saluda al arriero y luego se pone la mano de visera
  const saluda = t > b(9.15) && t < b(9.9), mira = t > mundo + 0.05;
  sombra(H.x + 7, H.y, 9); zurron(H.x, H.y, 1);
  const paso = Math.sin(t * 5 * Math.PI) * 3, r = R.actor(EL.herodotoLB, H.x, H.y, t, { dir: 1, anda: H.anda, sonrisa: !mira, sorpresa: mira, habla: saluda && Math.sin(t * 14) > 0, dedo: saluda && Math.sin(t * 11) > -0.6, sostiene: saluda ? undefined : mira ? [H.x + 14, H.y - 21] : [H.x + 20, H.y - 11] });
  if (mira || saluda) baston(H.x - 3 + 21, H.y - 11, H.y, 1, 0); else baston(r.mano[0], r.mano[1], H.y - (H.anda && paso > 1 ? 2 : 0), 1, H.anda ? bi(paso) : 0);
  // el burro cargado lo adelanta, y su arriero le devuelve el saludo
  for (let k = 0; k < 7; k++) { const u = (t * 1.6 + k / 7) % 1; pon(Bx - 2 - u * 16, 171 - u * 7 - azar(k, 1) * 3, hex('#f6e2b4'), 0.8 * (1 - u)); pon(Bx - 3 - u * 16, 171 - u * 7 - azar(k, 1) * 3, hex('#f6e2b4'), 0.6 * (1 - u)); }
  sombra(bx + 14, 172, 17); T.burroViaje(R, bx, 172, t * 1.7, { dir: 1, anda: true, carga: 'cestas' });
  const ax = bx - 22, gira = t > b(9.25) && t < b(10.05); pie(EL.obreroAntiguo1LB, ax, 173, t, { dir: gira ? -1 : 1, anda: true, sonrisa: true, dedo: gira && Math.sin(t * 9) > -0.4, habla: gira && Math.sin(t * 15) > 0 });
  T.fueraDelante(R, t, o);
};

// ── 3 · al pie de la pirámide ──
const escribe = b(13.54), vio = b(14.58), pilla = b(15.2);
const p3 = (t) => {
  const o = { encuadre: 'giza', camara: 'cerca' }; T.fuera(R, t, o);
  const mide = t < b(12.05), moja = t >= b(12.05) && t < b(12.95), tapa = t > pilla, dib = tramo(t, b(12.95), b(14.95));
  // el papiro, que cuelga del bloque y se va llenando: la pirámide y sus trazos
  const X0 = 117, Y0 = 139, W = 42, L = bi(lerp(9, 21, su(t, b(12.2), b(13.2))) - 13 * su(t, pilla, pilla + 0.22));
  sombra(X0 + W / 2, 162, 22, 0.25);
  R.rect(X0 - 1, Y0 - 1, X0 + W + 1, Y0 + L + 3, K); for (let j = 0; j <= L; j++) for (let i = 0; i <= W; i++) R.pset(X0 + i, Y0 + j, i === 0 || i === W ? CREMAS : (i * 7 + j * 3) % 19 === 0 ? hex('#e4cc94') : CREMA);
  R.rect(X0 - 2, Y0 + L, X0 + W + 2, Y0 + L + 4, K); R.rect(X0 - 1, Y0 + L + 1, X0 + W + 1, Y0 + L + 3, CREMA); R.rect(X0 - 1, Y0 + L + 3, X0 + W + 1, Y0 + L + 3, CREMAS);
  const tinta = hex('#4a2a18'), pts = []; for (const [x0, y0, x1, y1] of [[3, 18, 13, 4], [13, 4, 25, 18], [25, 18, 3, 18], [13, 4, 17, 18], [5, 15, 16, 15], [7, 12, 15, 12], [9, 9, 14, 9]]) for (let k = 0; k <= 18; k++) for (const g of [0, 1]) pts.push([lerp(x0, x1, k / 18) + g, lerp(y0, y1, k / 18)]);
  for (let f = 0; f < 5; f++) for (let k = 0; k < 12; k++) if ((k * 5 + f * 3) % 6 !== 0) pts.push([28 + k, 5 + f * 3 + (Math.sin(k * 1.7 + f * 2) > 0.2 ? -1 : 0)]);
  const n = Math.floor(pts.length * dib); for (let k = 0; k < n; k++) if (pts[k][1] < L) R.pset(bi(X0 + pts[k][0]), bi(Y0 + pts[k][1]), tinta);
  // Heródoto mide la pirámide con la caña a brazo tendido, la moja en el tintero y dibuja
  const pun = n < pts.length && n > 0 ? [X0 + pts[Math.min(n, pts.length - 1)][0], Y0 + Math.min(L, pts[Math.min(n, pts.length - 1)][1])] : [X0 + 20, Y0 + 12];
  const obj = mide ? [133, 121 + bi(Math.sin(t * 2.2) * 2)] : moja ? [135, 130 + (Math.sin(t * 9) > 0 ? 2 : 0)] : tapa ? [122, 137] : [bi(lerp(128, pun[0], 0.35)) + 3, bi(lerp(133, pun[1], 0.25))];
  const r = R.actor(EL.herodotoLB, 113, 144, t, { dir: tapa ? -1 : 1, sostiene: obj, sorpresa: tapa && t < pilla + 0.5, enfado: tapa && t >= pilla + 0.5, habla: tapa && t >= pilla + 0.5 && Math.sin(t * 15) > 0, sonrisa: !tapa });
  { const [hx, hy] = r.mano; if (mide) { R.linea(hx, hy + 2, hx + 1, hy - 12, K); R.linea(hx + 1, hy + 2, hx + 2, hy - 12, hex('#d8a860')); } else if (!tapa) { const p = moja ? [141, 133] : pun; R.linea(hx - 1, hy - 8, p[0], p[1], K); R.linea(hx, hy - 8, p[0] + 1, p[1], hex('#d8a860')); } }
  // Atom llega de puntitas, salta para ver, se cuelga del bloque y disimula
  const A = ruta([[b(11.5), -16, 164], [b(13.2), 84, 164]], t), salta = (t0) => 13 * Math.sin(Math.PI * tramo(t, t0, t0 + 0.42)), cuelga = su(t, vio - 0.12, vio + 0.1) - su(t, pilla, pilla + 0.14), sube = bi(Math.max(salta(b(13.35)), salta(b(13.9)), 19 * cuelga));
  const patea = cuelga > 0.9 ? Math.sign(Math.sin(t * 17)) : 0; // colgado del canto, patalea: se mece y raspa el bloque con los pies
  polvo(t, vio + 0.1, 101, 153, 5, 6);
  atom(A.x + bi(4 * cuelga) + (patea > 0 ? 1 : 0), A.y - sube - (patea > 0 ? 1 : 0), t, { suelo: A.y, dir: t > pilla + 0.12 ? -1 : 1, pose: A.anda ? 'camina' : cuelga > 0.4 ? 'sostiene' : sube > 2 ? 'brazos' : 'quieto', cara: t > pilla && t < pilla + 0.4 ? 'sorpresa' : cuelga > 0.4 ? 'sonrisa' : 'normal', habla: 0 });
  if (t > pilla + 0.45) { const u = t - pilla - 0.45; for (const k of [0, 1]) { const w = u - k * 0.45; if (w > 0 && w < 0.95) nota(63 - w * 27, 139 - w * 17 + Math.sin(w * 9) * 2); } }
  T.fueraDelante(R, t, o);
};

// ── 4 · el laberinto entero ──
const labe = b(19.18), gana = b(19.8);
const p4 = (t) => {
  const o = { encuadre: 'entrada' }; T.fuera(R, t, o);
  // la luz recorre el edificio de punta a punta en «the labyrinth beat them»
  { const u = tramo(t, labe - 0.05, gana + 0.55); if (u > 0 && u < 1) { const cx = lerp(20, 330, u); for (let y = 60; y < 152; y++) for (let x = Math.max(36, bi(cx - 34)); x < Math.min(320, cx + 26); x++) { const d = 1 - Math.abs(x + (y - 100) * 0.5 - cx) / 26; if (d <= 0) continue; const q = R.pget(x, y), l = (q & 255) + ((q >>> 8) & 255) + ((q >>> 16) & 255); if (l > 590 && d > tr4(x, y)) R.pset(x, y, mez(q, hex('#fff6c8'), 0.75)); } destello(157, 24, 7 * Math.sin(Math.PI * tramo(t, labe + 0.2, labe + 0.75)), ORO); } }
  // Heródoto llega leyendo; alza la vista y se le cae todo
  const H = ruta([[P4 - 0.5, -26, 172], [b(18.15), 40, 172]], t), ve = t > labe, cae = labe + 0.18;
  const hoja = (Rr, mano) => { const [mx, my] = mano; Rr.rect(mx - 2, my - 9, mx + 11, my + 4, K); Rr.rect(mx - 1, my - 8, mx + 10, my + 3, CREMA); Rr.rect(mx - 2, my - 10, mx + 11, my - 8, K); Rr.rect(mx - 1, my - 9, mx + 10, my - 9, CREMAS); for (let j = 0; j < 7; j++) for (let i = -j; i <= j; i++) if (Math.abs(i) < 5) Rr.pset(mx + 4 + i, my - 5 + j, Math.abs(i) === j ? hex('#6a3a20') : i > 0 ? hex('#b06c3a') : hex('#f0c070')); Rr.rect(mx, my + 1, mx + 9, my + 1, hex('#8a4a28')); for (let i = 0; i < 3; i++) { Rr.pset(mx + i, my - 6, hex('#8a4a28')); Rr.pset(mx + 7 + i, my - 6, hex('#8a4a28')); } };
  const y = H.y - bi(5 * Math.sin(Math.PI * tramo(t, labe, labe + 0.28)));
  doble(EL.herodotoLB, H.x, y, t, { quieto: false, dir: 1, anda: H.anda, sorpresa: ve && t < P5, sonrisa: !ve, habla: !ve && !H.anda && Math.sin(t * 13) > 0.1, sostiene: t < cae ? [73, 80] : undefined, brazos: t > gana, cosa: t < cae ? hoja : null });
  // el rollo: rebota y se va rodando camino abajo, desenrollándose
  if (t >= cae) { const u = tramo(t, cae, cae + 0.3), w = su(t, cae + 0.3, P5 + 0.3), x = H.x + 34 + u * 12 + w * 118, Y = u < 1 ? lerp(152, 169, u * u) : 169 - 9 * Math.abs(Math.sin(tramo(t, cae + 0.3, cae + 0.95) * Math.PI * 2)) * (1 - tramo(t, cae + 0.3, cae + 0.95)) - w * 7;
    if (w > 0.03) { const x0 = H.x + 48; for (let X = x0; X < x; X++) { const q = (X - x0) / Math.max(1, 118), yy = 171 - q * 7 + Math.sin(X * 0.16) * 0.8; pon(X, yy + 5, hex('#5a4020'), 0.4); R.rect(bi(X), bi(yy) - 1, bi(X), bi(yy) + 4, K); R.rect(bi(X), bi(yy), bi(X), bi(yy) + 3, (X % 9) < 5 && X % 2 ? hex('#8a5a34') : CREMA); } }
    sombra(bi(x), 176 - bi(w * 7), 7, 0.35); rollo(x, Y, 6, w * 16 + u * 2); }
  T.fueraDelante(R, t, o);
};

// ── 5 · no y no ──
const baja = b(21.84), abajo = b(22.76), guardan = b(24.0), dicen = b(24.64), ni = b(25.22);
const GU = (color, voz) => (Rr, mano) => { // la lanza en la otra mano, con su cinta, y el dedo que dice que no (se pinta a 1:1 y crece con él)
  const { d, no, t, golpe } = voz, X = d > 0 ? 58 : 76; Rr.rect(X - 1, 52, X + 1, 90 - golpe, K); Rr.rect(X, 52, X, 90 - golpe, hex('#b07a48')); const HOJA = [[39, 0], [40, 0], [41, 1], [42, 1], [43, 2], [44, 2], [45, 2], [46, 1], [47, 1], [48, 0]]; for (const [j, r] of HOJA) Rr.rect(X - r - 1, j, X + r + 1, j, K); Rr.pset(X, 38, K); for (const [j, r] of HOJA) { Rr.rect(X - r, j, X + r, j, hex('#e8a830')); if (r) Rr.rect(X - r, j, X - 1, j, hex('#ffeca0')); if (r > 1) Rr.pset(X + r, j, hex('#a8741e')); Rr.pset(X, j, hex('#ffd35a')); } Rr.rect(X - 1, 49, X + 1, 50, hex('#8a5a1a')); Rr.rect(X - 1, 51, X + 1, 53, color);
  for (let i = 2; i < 11; i++) for (const q of [0, 1]) Rr.pset(X - d * i, bi(51 + q + i * 0.4 + Math.sin(i * 0.8 - t * 7) * Math.min(1.4, i * 0.25)), q ? mez(color, K, 0.3) : color); Rr.rect(X - 1, 82, X + 1, 84, K); Rr.rect(X - 1, 83, X + (d > 0 ? 1 : 0), 83, hex(d > 0 ? '#b0744c' : '#7c4c34'));
  if (no != null) { const hx = d > 0 ? 75 : 59, s = bi(no * 1.4), piel = hex(d > 0 ? '#c8895c' : '#94603e'); for (let j = 0; j < 4; j++) { const q = hx + bi(s * j / 3); Rr.rect(q - 1, 69 - j, q + 1, 69 - j, K); } Rr.rect(hx + s - 1, 65, hx + s + 1, 65, K); for (let j = 0; j < 4; j++) Rr.pset(hx + bi(s * j / 3), 69 - j, piel); Rr.pset(hx + 3 * d, 71, K); Rr.pset(hx + 2 * d, 71, piel); } };
// las rayitas del meneo, a los dos lados del dedo
const meneo = (x, y, no) => { if (no == null) return; for (const l of [-1, 1]) for (const [d, n] of [[9, 6]]) { const f = Math.abs(no - l) < 1.3; if (!f) continue; for (let k = -n; k <= n; k++) { const X = x + l * (d - (k / n) ** 2 * 2.5), Y = y + k * 0.7; pon(X, Y, K, 0.75); pon(X + l, Y, BL); pon(X + 2 * l, Y, K, 0.75); } } };
const p5 = (t) => {
  const o = { encuadre: 'guardias' }; T.escalera(R, t, o);
  const pide = t > baja - 0.05 && t < guardan - 0.15, H = ruta([[P5 - 0.6, 6, 174], [baja, 112, 174], [guardan - 0.2, 112, 174], [guardan + 0.4, 50, 173]], t);
  // la luz de la lámpara entra por el vano y baja por los peldaños cuando pide verlo
  brilla(160, 140, 40, 26, hex('#ffc860'), 0.7 * su(t, baja, abajo) * (1 - su(t, guardan, guardan + 0.4)));
  // los dos guardias: se vuelven hacia él, entran en el vano hombro con hombro y clavan las lanzas a la vez
  const j = su(t, b(23.62), guardan + 0.1), clava = guardan + 0.28, salto = bi(3 * Math.sin(Math.PI * tramo(t, clava - 0.22, clava))), no = t > dicen ? Math.sin((t - dicen) * 13) : null, and = j > 0 && j < 1;
  const g1 = lerp(80, 132, j), g2 = lerp(212, 184, j), cara = { quieto: false, anda: and, enfado: t > b(23.6), habla: no != null && Math.floor(t * 7) % 2 === 0, dedo: no != null, salto };
  doble(EL.guardia2LibreLB, g2, 162, t, { ...cara, dir: -1, cosa: GU(hex('#d8403c'), { d: -1, no: no == null ? null : -no, t, golpe: 0 }) });
  doble(EL.guardia1LibreLB, g1, 162, t, { ...cara, dir: t > b(23.5) ? -1 : 1, cosa: GU(hex('#3a74d8'), { d: t > b(23.5) ? -1 : 1, no: no == null ? null : -no, t, golpe: 0 }) });
  meneo(g1 - 1, 116, no == null ? null : -no); meneo(g2 - 1, 116, no == null ? null : -no);
  polvo(t, clava, g1 + 30, 163, 9, 16); polvo(t, clava, g2 + 30, 163, 9, 16);
  // Heródoto con la lámpara: pide bajar y se encoge
  const lampara = (Rr, m) => { const [mx, my] = m, f = Math.sin(t * 17) > 0 ? 1 : 0; Rr.rect(mx, my - 2, mx + 6, my + 1, K); Rr.rect(mx + 1, my - 1, mx + 5, my, hex('#c07a44')); Rr.pset(mx + 1, my - 1, hex('#e8a868')); Rr.rect(mx + 3, my - 5 - f, mx + 5, my - 2, hex('#ff9a3a')); Rr.rect(mx + 4, my - 4 - f, mx + 4, my - 3, hex('#ffe89a')); };
  const reo = t > guardan; doble(EL.herodotoLB, H.x, H.y, t, { quieto: false, dir: 1, anda: H.anda, sonrisa: !reo, sorpresa: t > guardan - 0.2 && t < ni + 0.2, triste: t > ni + 0.2, habla: t > b(21.0) && t < abajo + 0.4 && Math.sin(t * 13) > 0, sostiene: pide ? [84, 80 + (Math.sin(t * 5) > 0.4 ? 1 : 0)] : [74, 81], cosa: lampara });
  T.escaleraDelante(R, t, o);
};

// ── 6 · el edificio entero desaparece ──
const nada = c(28.01), fuera = c(29.93), otro = c(30.42);
const bloque = (x, y, r, g) => { x = bi(x); y = bi(y); const h = r * 1.1, P = [[0, -r * 0.5], [r, 0], [r, h], [0, h + r * 0.5], [-r, h], [-r, 0]], q = Math.sin(g) * 0.35, G = ([i, j]) => [x + i * Math.cos(q) - (j - h / 2) * Math.sin(q), y - h / 2 + i * Math.sin(q) + (j - h / 2) * Math.cos(q)]; R.poligono(P.map(([i, j]) => G([i * 1.16, j * 1.1 - 0.5])), K); R.poligono([[0, -r * 0.5], [r, 0], [0, r * 0.5], [-r, 0]].map(G), hex('#fffaf0')); R.poligono([[-r, 0], [0, r * 0.5], [0, h + r * 0.5], [-r, h]].map(G), hex('#e4d8bc')); R.poligono([[0, r * 0.5], [r, 0], [r, h], [0, h + r * 0.5]].map(G), hex('#a08c74')); const m = G([-r * 0.5, h * 0.72]); R.rect(m[0] - 2, m[1] - 3, m[0] + 1, m[1] + 1, hex('#2aa8a0')); R.pset(m[0] - 1, m[1] - 4, hex('#c04a34')); };
const p6 = (t) => {
  const u = t < nada ? 0.2 * tramo(t, c(27.45), nada) : lerp(0.2, 1, tramo(t, nada, fuera)), o = { encuadre: 'aire', deshace: u };
  T.fuera(R, t, o);
  // antes: el edificio tiembla y le sale polvo por las juntas («the whole building»)
  if (t > c(27.05) && t < nada + 0.3) for (let k = 0; k < 26; k++) { const w = ((t - c(27.05)) * 2.2 + azar(k, 3)) % 1, x = 66 + azar(k, 1) * 200, y = 58 + azar(k, 2) * 78; pon(x + w * 5, y - w * 9, hex('#fff6dc'), 0.85 * (1 - w)); pon(x + 1 + w * 5, y - w * 9, hex('#fff6dc'), 0.6 * (1 - w)); pon(x + w * 5, y + 1 - w * 9, hex('#d8c49c'), 0.6 * (1 - w)); }
  T.fueraDelante(R, t, o);
  // después: el soplo que barre la arena y el bloque rezagado, que cae, rebota y también se va
  polvo(t, fuera - 0.06, 165, 104, 26, 120, hex('#fff0cc'), 1);
  if (t > otro - 0.42) { const cae = tramo(t, otro - 0.42, otro), re = tramo(t, otro, otro + 0.34), va = tramo(t, c(31.12), c(31.72)), x = 160 + re * 9 + va * va * 190, y = lerp(-20, 96, cae * cae) - 13 * Math.sin(Math.PI * re) - va * va * 78; for (let j = -3; j <= 3; j++) for (let i = -14; i <= 14; i++) if ((i / 14) ** 2 + (j / 3) ** 2 < 1) pon(x + i * (0.4 + 0.6 * cae) + 3, 106 + j, hex('#5a3c1c'), 0.45 * (1 - va)); bloque(x, y, 12, re * 2 + va * 9); polvo(t, otro, 160, 106, 12, 26); if (va > 0) for (let k = 0; k < 8; k++) R.linea(bi(x - 20 - k * 5), bi(y - 6 + k * 2 + azar(k) * 5), bi(x - 34 - k * 7), bi(y - 2 + k * 3 + azar(k) * 5), hex('#fff6dc')); }
};

// ── 7 · la puerta que ya no existe ──
const pomo = c(32.75), arena = c(34.25), canal = c(35.19), parte = c(36.03);
const PEZ = ['.........kkkkk....', 'kk.....kkooooOkk..', 'kOk..kkoooooOOOOk.', 'kOnkkOooooOOOOkWOk', 'kOOnOOOOOOOnOOOOOk', 'kOnkkWWWWWWWnWWWk.', 'kOk..kkWWWWWWWkk..', 'kk.....kkkkkkk....'];
const p7 = (t) => {
  const marco = su(t, pomo - 0.05, pomo + 0.3) - su(t, c(35.5), c(35.95)), o = { encuadre: 'campo', marco }; const g = T.hoy(R, t, o);
  // el canal brilla de punta a punta cuando la voz lo nombra
  { const u = tramo(t, canal, c(36.9)); if (u > 0 && u < 1 && g.canal) { const cy = lerp(100, 186, ease(u)); for (let y = 94; y < 180; y++) { const d = 1 - Math.abs(y - cy) / 26; if (d <= 0) continue; const [x0, x1] = g.canal(y); for (let x = bi(x0) + 1; x < Math.min(320, x1); x++) if (d > tr4(x, y)) R.pset(x, y, mez(R.pget(x, y), hex('#eafff4'), 0.7)); } } }
  // el pez que salta en «two»
  { const v = tramo(t, c(36.45), c(37.15)), [k0, k1] = g.canal(158), xs = [k0 + (k1 - k0) * 0.42, k0 + (k1 - k0) * 0.72]; if (v > 0 && v < 1) { const x = lerp(xs[0], xs[1], v), y = 158 - Math.sin(v * Math.PI) * 30, inc = (v - 0.5) * 1.1; PEZ.forEach((f, j) => [...f].forEach((q, i) => { if (q !== '.') pon(x - 9 + i, y - 4 + j + inc * (i - 8), { k: K, O: hex('#ff9a3a'), o: hex('#ffc46a'), W: hex('#fff4dc'), n: hex('#c85a20') }[q]); })); } if (v > 0) for (const [x, t0] of [[xs[0], 36.45], [xs[1], 37.15]]) { const w = tramo(t, c(t0), c(t0 + 0.5)); if (w > 0 && w < 1) for (let k = 0; k < 9; k++) pon(x + (k - 4) * 3 * w, 158 - Math.sin(w * Math.PI) * (11 - Math.abs(k - 4) * 1.4) , BL, 1 - w * 0.5); } }
  // Atom: llega, gira el pomo, la puerta de luz se abre, la cruza, solo hay arena, sale y la cierra con cuidado
  const A = ruta([[P7 - 0.3, 34, 169], [c(32.6), 104, 169], [c(33.35), 104, 169], [c(33.5), 113, 167], [c(33.95), 113, 155], [c(34.85), 113, 155], [c(35.25), 113, 168], [c(35.95), 113, 168], [c(36.35), 150, 171]], t), dentro = A.y < 161;
  const luzP = () => { if (marco <= 0.05) return; brilla(113, 136, 30, 34, hex('#a8fff0'), 0.42 * marco); for (const [x0, y0, x1, y1] of [[98, 113, 128, 115], [98, 113, 100, 160], [126, 113, 128, 160]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) pon(x, y, (x + y) % 7 === Math.floor(t * 8) % 7 ? BL : hex('#c8fff4'), 0.9 * marco); };
  const abre = su(t, pomo + 0.3, pomo + 0.75) - su(t, c(35.35), c(35.65)), hoja = () => { if (marco <= 0.05) return; const w = bi(lerp(23, 5, abre)), h = bi(4 * abre), X = 125; for (let y = 117; y <= 158; y++) for (let i = 0; i <= w; i++) { const bo = i === 0 || i === w || y === 117 || y === 158 || y === 136, yy = y + bi(h * i / w); if (bo) pon(X - i, yy, hex('#e8fffa'), marco); else pon(X - i, yy, hex('#8af0e0'), ((X - i) + yy) % 3 === 0 ? 0.6 * marco : 0.28 * marco); } R.disco(X - w + 3, 143 + h, 2, marco > 0.5 ? hex('#ffd34a') : hex('#c8e8d8')); };
  const mirada = t > arena - 0.5 && t < c(34.85) ? (t < arena ? -1 : t < arena + 0.35 ? 1 : -1) : t > parte && t < P8 + 1 ? (t < parte + 0.45 ? 1 : t < parte + 0.9 ? -1 : 1) : A.dir;
  const pose = A.anda ? 'camina' : (t > c(32.6) && t < pomo + 0.7) || (t > c(35.25) && t < c(35.75)) ? 'senala' : t > arena && t < arena + 0.6 ? 'brazos' : t > c(36.4) && t < c(37.2) ? 'brazos' : 'quieto';
  const quien = () => atom(A.x, A.y, t, { s: A.y < 161 ? 1.3 : 1.5, dir: mirada, pose, cara: t > arena - 0.1 && t < c(35.2) ? 'triste' : t > c(36.4) && t < c(37.3) ? 'sorpresa' : t > pomo && t < arena - 0.1 ? 'sonrisa' : 'normal' });
  luzP(); if (dentro) { quien(); hoja(); } else { hoja(); quien(); }
  T.hoyDelante(R, t, o);
};

// ── 8 · la oreja en el suelo ──
const paso = c(40.25), brillos = c(42.47);
// Atom tumbado con la oreja en el suelo: el mismo, girado un cuarto de vuelta (a escala 1)
const tumbado = (x, suelo, t, o = {}) => { const B = R.buf, C0 = B.slice(), M0 = 0xff010203 >>> 0; for (let y = 60; y < 100; y++) for (let xx = 60; xx < 100; xx++) B[y * 320 + xx] = M0; T.AT.atom(R, 80, 96, t, { s: 1, dir: 1, pose: 'quieto', ...o }); const px = []; for (let y = 60; y < 100; y++) for (let xx = 60; xx < 100; xx++) { const q = B[y * 320 + xx]; if (q !== M0) px.push([xx - 80, y - 96, q]); } B.set(C0); for (const [i, j, q] of px) if (suelo + i - 5 <= suelo) R.pset(x + 18 + j, suelo + i - 5, q); };
const p8 = (t) => {
  const traza = tramo(t, paso + 0.1, brillos - 0.15), o = { encuadre: 'escalera', traza }; T.debajo(R, t, o);
  const A = ruta([[P8 - 0.4, 172, 52], [c(39.25), 112, 52]], t, -1), echa = t > c(39.75), brinca = t > brillos + 0.12;
  // las ondas de los golpes, que bajan por la tierra
  for (const t0 of [paso, paso + 0.28]) { const u = tramo(t, t0, t0 + 0.7); if (u > 0 && u < 1) for (let k = -14; k <= 14; k++) { const w = k / 14 * 1.15, r = 8 + u * 46, X = 100 + Math.sin(w) * r, Y = 54 + Math.cos(w) * r; if (Y > 55) { pon(X, Y, hex('#fff0b0'), 0.9 * (1 - u)); pon(X, Y + 1, hex('#fff0b0'), 0.6 * (1 - u)); } } }
  if (echa && !brinca) { sombra(100, 52, 13, 0.4); tumbado(100, 52, t, { cara: t > paso + 0.6 ? 'sorpresa' : 'normal' }); const g = Math.min(Math.abs(t - paso), Math.abs(t - paso - 0.28)) < 0.07; const gy = g ? 50 : 45; for (const [d, q] of [[-1, K], [1, K], [0, hex('#f4e6c8')]]) R.linea(105, 45 + d, 101, gy + d, q); R.rect(97, gy - 2, 101, gy + 2, K); R.rect(98, gy - 1, 100, gy + 1, BL); }
  else { const h = brinca ? 11 * Math.abs(Math.sin(Math.PI * tramo(t, brillos + 0.12, brillos + 0.5))) : 0, busca = t < c(39.25), r = atom(brinca ? 100 : A.x, 52 - bi(h), t, { s: 1, suelo: 52, dir: brinca ? 1 : -1, pose: A.anda ? 'camina' : brinca ? 'brazos' : 'piensa', cara: brinca ? 'sorpresa' : 'normal' }); if (t < c(39.6)) T.AT.lupa(R, bi((brinca ? 100 : A.x) - 9), 47, 1, -1); }
  // los dos brillos de lo hondo se abren
  { const g = tramo(t, brillos, brillos + 0.18) * (t > brillos + 0.62 && t < brillos + 0.74 ? 0 : 1); if (g > 0) for (const x of [262, 280]) ojazo(x, 155, g); }
  T.debajoDelante(R, t, o); T.sueno_(R, t, su(t, paso + 0.3, paso + 1.3));
};
const año = (t) => t < P2 || (t >= P6 && t < P7) || t >= P8 ? null : t < P6 ? -450 : 2026;
const efectos = [[0.35, 'pasos'], [piso, 'rafaga'], [choca - 0.04, 'toc'], [choca, 'cerrojo'], [otra, 'toc'],
  [b(8.2), 'pasos'], [b(13.0), 'lapiz'], [b(14.0), 'lapiz'], [pilla, 'boing'], [labe + 0.2, 'papel'], [gana + 0.2, 'brillo'],
  [baja, 'pop'], [guardan + 0.28, 'toc'], [dicen + 0.05, 'boing'], [nada, 'avalancha'], [nada + 0.9, 'viento'], [fuera, 'boom'], [otro, 'golpecito'], [c(31.15), 'whoosh'],
  [pomo + 0.2, 'puerta'], [c(35.6), 'cerrojo'], [parte - 0.2, 'burbujas'], [c(37.15), 'chof'], [paso, 'toc'], [paso + 0.28, 'toc'], [paso + 0.8, 'brillo'], [brillos + 0.12, 'boing']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { efectos, año });
''')

E['lb-cierre'] = ('Los guardias', '''// LB-CIERRE (frase 22), sin cartela. Seis planos (la barra: null, null, null, null, 2026, null):
// 1. la puerta de lado: los dos guardias clavan la lanza a la vez («guards»); detrás se desmonta y se va en carretas el piso de arriba; pasa
//    una carreta cargada pegada a la cámara y su obrero les dice adiós; uno se vuelve a mirar, no queda nada, y se pone firme otra vez;
// 2. al atardecer: Atom pone dos pedazos de pie y una piedra encima, una puertita («small stones»), y en «broken pieces» se le cae;
// 3. abajo del todo, con borde de sueño: la puerta sellada; Atom baja volando, alumbra los cocodrilos y se asoma a la junta; en «one piece»
//    la luz se enciende y él recula: algo ha pasado por detrás;
// 4. la puerta de arriba: Heródoto insiste y se va con su lámpara («wouldn't show him»); la arena sube y tapa a los guardias y la escalera, y
//    una caravana pasa por encima sin enterarse («over the centuries»); quedan las dos puntas de las lanzas;
// 5. el campo al atardecer: Atom ve asomar la punta del hilo rojo, jala, el hilo se tensa y en «down there» alguien jala desde abajo;
// 6. (final) en corte: el hilo baja de la mano de Atom hasta lo oscuro, entre los tres huecos, que se encienden en «tombs», «crocodiles» y
//    «water»; al callar la voz, dos tirones, y dos brillos abajo.''', COMUN + r'''
const m = (s) => en('guardias2', (s - 0.2) / 28.349);
const P2 = m(6.66), P3 = m(11.76), P4 = m(15.86), P5 = m(20.02), P6 = m(23.9);

// ── 1 · se lo llevan todo menos a ellos ──
const firmes = m(1.36), carga = m(2.7), mira = m(5.75);
const p1 = (t) => {
  const queda = lerp(1, 0.05, su(t, carga, m(6.3))), o = { encuadre: 'paso', queda }; T.escalera(R, t, o);
  // los dos guardias: un golpe de lanza a la vez; luego, ni pestañear; uno se vuelve un momento a ver qué queda
  const golpe = (t0) => bi(3 * Math.sin(Math.PI * tramo(t, t0 - 0.24, t0))), s = golpe(firmes) + golpe(m(0.95)), ve = t > mira && t < mira + 0.5;
  pie(EL.guardia1LB, 122, 156, t, { dir: ve ? -1 : 1, enfado: !ve, sorpresa: ve, salto: s });
  pie(EL.guardia2LB, 188, 156, t, { dir: -1, enfado: true, salto: s });
  for (const t0 of [m(0.95), firmes]) { polvo(t, t0, 129, 157, 8, 12); polvo(t, t0, 195, 157, 8, 12); }
  // el polvo del derribo les cae encima
  if (t > carga) for (let k = 0; k < 26; k++) { const u = (t * 0.7 + azar(k, 2)) % 1, X = 118 + azar(k, 1) * 96, q = lim((t - carga) * 1.5) * (1 - u); pon(X + u * 6, 100 + u * 54, hex('#fff2d4'), 0.75 * q); pon(X + 1 + u * 6, 100 + u * 54, hex('#d8c098'), 0.55 * q); }
  // la carreta cargada que pasa pegada a la cámara: un tambor pintado, un pedazo de relieve y el obrero que les dice adiós
  const tc = t + 1.15, f = (((tc + 8.6) % 11) + 11) % 11 / 11, x = bi(400 - f * 1.9 * 420), bo = Math.sin(tc * 6) > 0.7 ? 1 : 0;
  if (x > -90 && x < 380) {
    const Y = 160 - bo; for (let j = 0; j < 19; j++) for (let i = 0; i < 44; i++) { const X = x - 46 + i, v = j / 18, bd = j === 0 || j === 18 || i === 0 || i === 43; if (i > 36 && Math.hypot((i - 36) / 7, (j - 9) / 9.5) > 1) continue; const banda = i > 6 && i < 12 ? hex('#2aa8a0') : i > 13 && i < 17 ? hex('#c04a34') : i > 24 && i < 28 ? hex('#d89a3a') : null, base = v < 0.2 ? hex('#fbf5e4') : v < 0.6 ? hex('#ece2cc') : hex('#b8a688'); pon(X, Y - 19 + j, bd ? K : banda ? mez(banda, v > 0.6 ? K : BL, v > 0.6 ? 0.25 : 0.08) : (i * 5 + j * 3) % 23 === 0 ? hex('#b8a688') : base); }
    for (let j = 0; j < 9; j++) for (let i = -4; i <= 4; i++) if (Math.hypot(i, (j - 4)) < 4.4) pon(x - 8 + i, Y - 14 + j, Math.hypot(i, j - 4) < 1.6 ? hex('#7e6c56') : hex('#d8ccb0'));
    R.rect(x + 3, Y - 15, x + 23, Y, K); R.rect(x + 4, Y - 14, x + 22, Y, hex('#ece2cc')); R.rect(x + 4, Y - 14, x + 22, Y - 13, hex('#fbf5e4')); R.disco(x + 13, Y - 8, 3, hex('#c04a34')); R.rect(x + 6, Y - 5, x + 20, Y - 4, hex('#2aa8a0')); for (const i of [6, 20]) R.linea(x + i, Y - 5, x + i + (i < 10 ? -1 : 1), Y - 9, hex('#2aa8a0'));
    const adios = x > -20 && x < 250; R.actor(EL.obreroAntiguo2LB, x + 30, 161 - bo, t, { dir: x < 128 ? 1 : -1, sonrisa: true, quieto: true, dedo: adios && Math.sin(t * 11) > -0.35, habla: adios && Math.sin(t * 15) > 0 });
  }
  T.escaleraDelante(R, tc, o);
};

// ── 2 · piedritas ──
const pone = m(8.2), cae = m(9.66);
const pieza = (x, y, w, h, ang = 0, c = null, k = 0) => { const q = Math.cos(ang), z = Math.sin(ang), r = Math.ceil(Math.hypot(w, h) / 2) + 1; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const u = i * q + j * z, v = -i * z + j * q, a = Math.abs(u) - w / 2, b2 = Math.abs(v) - h / 2; if (a > 0.5 || b2 > 0.5) continue; const bd = a > -0.7 || b2 > -0.7; pon(x + i, y + j, bd ? K : c && Math.abs(v + h * 0.18) < 1.6 ? c : v < -h * 0.22 ? hex('#fff2d8') : u > w * 0.22 ? hex('#b8886c') : (bi(u * 3 + v * 5 + k) % 11 === 0 ? hex('#c89c7c') : hex('#f0d4b0'))); } };
const p2 = (t) => {
  const o = { encuadre: 'resto' }; T.cantera(R, t, o);
  // el viento que corre a ras de suelo con su arena
  for (let k = 0; k < 16; k++) { const u = (t * (0.35 + azar(k, 1) * 0.3) + azar(k, 2)) % 1, x = -30 + u * 380, y = 128 + azar(k, 3) * 48; for (let i = 0; i < 16; i++) pon(x + i, y + Math.sin(i * 0.3 + k) * 1.2, hex('#ffd8a0'), 0.45 * Math.sin(i / 15 * Math.PI)); }
  const S = 163, sx = 178, F = su(t, cae - 0.35, cae) , kk = tramo(t, cae, cae + 0.32), bam = t > cae - 0.6 && t < cae ? Math.sin(t * 34) * 0.09 * F : 0, r2 = Math.sin(Math.PI * tramo(t, cae + 0.32, cae + 0.6)) * 4;
  const A = ruta([[P2 - 0.4, 262, 165], [m(7.35), 210, 165], [m(8.65), 210, 165], [m(8.95), 218, 165], [m(10.55), 218, 165], [m(10.85), 213, 165]], t, -1), lleva1 = t < m(7.45), alza = su(t, m(7.7), pone - 0.12), puesta = t >= pone;
  sombra(sx - 1, S, 9, 0.35); if (!lleva1) sombra(sx + 21, S, 9, 0.35);
  // la puertita: dos pedazos de columna de pie y la piedra de arriba
  if (t < cae) { pieza(sx, S - 10, 11, 21, bam, hex('#2aa8a0'), 1); if (!lleva1) pieza(sx + 20, S - 10, 11, 21, bam, hex('#c04a34'), 2); if (puesta) pieza(sx + 10 + bam * 20, S - 25, 38, 8, bam * 0.8, null, 3); }
  else { pieza(sx - 9 * kk, S - 10 + 4 * kk, 11, 21, -1.5 * ease(kk), hex('#2aa8a0'), 1); pieza(sx + 20 + 5 * kk, S - 10 + 5 * kk, 11, 21, 1.45 * ease(kk), hex('#c04a34'), 2); pieza(sx + 6, S - 25 + 16 * kk * kk - r2, 19, 8, -0.35 * kk, null, 3); pieza(sx + 17, S - 25 + 21 * kk * kk - r2 * 0.6, 17, 8, 0.4 * kk, null, 4); }
  polvo(t, cae + 0.25, sx + 10, S, 16, 34, hex('#ffe0b0'), 0.9);
  const cara = t > cae - 0.45 && t < cae + 0.5 ? 'sorpresa' : t >= cae + 0.5 && t < m(11.3) ? 'triste' : 'sonrisa', ufano = t > m(8.6) && t < cae - 0.45;
  const r = atom(A.x, A.y, t, { dir: -1, pose: A.anda && lleva1 ? 'camina' : lleva1 || (alza > 0 && !puesta) ? 'sostiene' : ufano ? 'brazos' : A.anda ? 'camina' : t > m(10.8) && t < m(11.35) ? 'senala' : 'quieto', cara });
  // lo vuelve a intentar con una sola piedrita, encima del montón
  { const v = su(t, m(10.95), m(11.3)); if (t > m(10.8)) pieza(lerp(203, 189, v), lerp(156, 149, v) - 7 * Math.sin(Math.PI * v), 9, 7, 0.2 * (1 - v), null, 5); }
  if (lleva1) pieza(A.x - 17, A.y - 15, 11, 21, 0.12 * Math.sin(t * 12), hex('#c04a34'), 2);
  if (!lleva1 && !puesta) pieza(lerp(A.x - 14, sx + 10, su(t, m(7.95), pone)), lerp(S - 4, S - 29, alza) + 4 * su(t, pone - 0.12, pone), 38, 8, -0.3 * (1 - alza), null, 3);
  T.canteraDelante(R, t, o);
};

// ── 3 · la puerta de abajo ──
const entera = m(14.14), sombraP = m(15.05);
const p3 = (t) => {
  const e = su(t, entera - 0.2, entera + 0.25), pasa = Math.sin(Math.PI * tramo(t, sombraP, sombraP + 0.6)), rendija = lim(0.12 + 0.16 * su(t, m(12.4), m(13.6)) + 0.72 * e - 0.6 * pasa), o = { encuadre: 'gran', camara: 'cerca', rendija };
  T.escalera(R, t, o);
  // la luz de la junta se derrama por las hojas y por el suelo
  brilla(160, 92, 12 + 22 * e, 66, hex('#ffd870'), 0.18 * e * (1 - 0.7 * pasa)); brilla(160, 158, 70, 16, hex('#ffd870'), 0.35 * e * (1 - 0.7 * pasa));
  for (let k = 0; k < 18; k++) { const u = (t * 0.45 + azar(k, 4)) % 1, w = azar(k, 5) * 6.283, d = 8 + u * 60; pon(160 + Math.cos(w) * d, 96 + Math.sin(w) * d * 0.9, hex('#fff0b0'), e * (1 - u)); }
  // Atom, como una luciérnaga: baja, alumbra un cocodrilo, luego el otro, mira el sello, se asoma a la junta y recula
  const C = [[P3 - 0.4, 34, 14], [m(12.35), 96, 62], [m(12.95), 132, 78], [m(13.45), 192, 80], [m(13.95), 176, 110], [m(14.2), 166, 118], [entera + 0.1, 166, 118], [entera + 0.32, 212, 100], [m(15.0), 210, 106], [m(15.9), 204, 110]]; let [, x, y] = C[0]; for (let k = 1; k < C.length; k++) { const [t0, x0, y0] = C[k - 1], [t1, x1, y1] = C[k]; if (t >= t1) { x = x1; y = y1; } else if (t > t0) { const u = ease((t - t0) / (t1 - t0)); x = lerp(x0, x1, u); y = lerp(y0, y1, u); break; } }
  y += Math.sin(t * 5) * 1.6; const susto = t > entera + 0.08;
  brilla(x, y, 44, 34, hex('#ffe09a'), 0.5);
  for (const [ox, oy, t0] of [[133, 84, 12.95], [187, 84, 13.5], [160, 120, 14.0]]) { const g = Math.sin(Math.PI * tramo(t, m(t0 - 0.12), m(t0 + 0.4))); destello(ox, oy, 6 * g, ORO); }
  T.AT.luciernaga(R, x, y, t, { dir: x > 160 ? -1 : 1, cara: susto ? 'sorpresa' : 'normal' });
  T.escaleraDelante(R, t, o); T.sueno_(R, t, 0.9);
};

// ── 4 · la arena ──
const seva = m(16.56), sube = m(17.1);
const p4 = (t) => {
  const arena = su(t, sube, m(19.75)), o = { encuadre: 'guardias', arena }; T.escalera(R, t, o);
  pie(EL.guardia1LB, 100, 156, t, { dir: 1, enfado: true, habla: t < seva && Math.sin(t * 14) > 0, sombra: arena < 0.3 });
  pie(EL.guardia2LB, 206, 156, t, { dir: -1, enfado: true, habla: t < seva && Math.sin(t * 14) > 0, sombra: arena < 0.3 });
  // Heródoto insiste, ellos no, y se va con su lámpara
  const H = ruta([[P4 - 0.4, 78, 164], [seva, 78, 164], [m(18.3), -24, 168]], t); if (H.x > -20) pie(H.anda ? EL.herodotoLamparaLB : EL.herodotoLB, H.x, H.y, t, { dir: H.anda ? -1 : 1, anda: H.anda, triste: true, dedo: !H.anda && Math.sin(t * 8) > -0.2, habla: !H.anda && Math.sin(t * 13) > 0 });
  T.escaleraDelante(R, t, o);
  // los siglos: una caravana pasa por encima sin enterarse
  const x = bi(332 - (t - m(17.8)) * 108); if (x > -120 && x < 330) { const Y = 177; for (let k = 0; k < 12; k++) { pon(x + 30 + k * 6, Y + 1 + (k & 1), hex('#6a4424'), 0.6); } sombra(x + 7, Y, 8); R.actor(EL.vecinoHer1LB, x, Y, t, { dir: -1, anda: true }); sombra(x + 38, Y, 17); T.burroViaje(R, x + 22, Y, t * 2.4, { dir: -1, anda: true, carga: 'cajas' }); sombra(x + 73, Y, 8); R.actor(EL.vecinaHer2LB, x + 66, Y, t, { dir: -1, anda: true, habla: Math.sin(t * 12) > 0 }); }
};

// ── 5 · la punta del hilo (gag 6) ──
const visto = m(20.66), coge = m(21.35), tenso = m(22.3), tiron = m(22.86);
const p5 = (t) => {
  const o = { encuadre: 'atardecer', cae: 0.3 + 0.12 * tramo(t, P5, P6) }, g = T.hoy(R, t, o), [hx, hy] = g.hilo ?? [186, 158];
  const z = su(t, tiron, tiron + 0.16), A = ruta([[P5 - 0.4, 88, 160], [visto, 134, 160], [m(20.95), 134, 160], [coge - 0.08, 166, 160], [coge + 0.05, 166, 160], [tenso, 122, 160]], t, 1), x = lerp(A.x, 164, z) + (t > tenso && t < tiron ? Math.sin(t * 46) * 0.9 : 0) - 7 * su(t, tiron + 0.4, tiron + 0.8), jala = t > coge, atras = jala && t < tenso, y = 160 - 7 * Math.sin(Math.PI * tramo(t, tiron, tiron + 0.2));
  // el montoncito de arena de donde sale
  for (let i = -9; i <= 9; i++) { const h = bi((1 - (i / 9) ** 2) * 3); for (let j = 0; j <= h; j++) pon(hx + i, hy + 1 - j, j === h ? hex('#e8a878') : hex('#7a4458'), 0.9); }
  const at = atom(x, y, t, { suelo: 160, dir: 1, pose: A.anda && !jala ? 'camina' : jala ? 'sostiene' : t > visto - 0.1 ? 'senala' : 'quieto', cara: t > tiron || (t > visto - 0.05 && t < visto + 0.35) ? 'sorpresa' : t > tenso ? 'triste' : 'sonrisa' });
  const mano = at.mano.map(bi);
  if (!jala) { const w = Math.sin(t * 6) * 3, aviso = 1 + Math.sin(Math.PI * tramo(t, m(20.3), m(20.8))) * 0.6; let px = hx, py = hy; for (let k = 0; k < 16 * aviso; k++) { const q = k / 16, X = hx - k * 0.55 + Math.sin(q * 5 + t * 6) * w * q * 0.5, Y = hy - Math.sin(q * 2.2) * 15 * aviso; R.linea(bi(px), bi(py) + 1, bi(X), bi(Y) + 1, T.C.hiloS); R.linea(bi(px), bi(py), bi(X), bi(Y), T.C.hilo); R.linea(bi(px) + 1, bi(py), bi(X) + 1, bi(Y), T.C.hiloL); px = X; py = Y; } destello(px, py, 5 * Math.sin(Math.PI * tramo(t, m(20.35), m(20.85))), hex('#ffd0c8')); }
  else { const te = t > tenso - 0.1 ? 1 : 0.3; for (const d of [0, 1]) T.hilo(R, [[mano[0], mano[1] + d], [hx, hy + d]], t, { comba: 5, tenso: te });
    // lo que ya ha sacado, en el suelo a sus pies
    const n = tramo(t, coge, tenso); for (let q = 0; q < 70 * n; q++) { const w = q * 0.42, X = lerp(122, 128, z) - 16 + Math.cos(w) * (9 - q * 0.05), Y = 161 + Math.sin(w) * 2.4 - q * 0.045; pon(X, Y + 1, T.C.hiloS); pon(X, Y, q % 5 ? T.C.hilo : T.C.hiloL); }
    if (n > 0.1) T.hilo(R, [[mano[0] - 6, mano[1]], [lerp(122, 128, z) - 10, 160]], t, { comba: 4 }); }
  // las marcas de los pies, que patinan con el tirón
  if (z > 0) for (let X = 124; X < x + 2; X++) { pon(X, 162, hex('#2c1a3c'), 0.7); pon(X, 160, hex('#e8a878'), 0.35); }
  polvo(t, tiron + 0.05, 166, 161, 12, 24, hex('#f0b088'), 0.7); if (atras) polvo(t, coge + 0.2 + Math.floor((t - coge) / 0.3) * 0.3 - 0.2, x, 161, 5, 8, hex('#d89478'), 0.4);
  T.hoyDelante(R, t, o);
};

// ── 6 · el hilo baja hasta lo oscuro ──
const tumbas = m(24.24), cocos = m(25.88), agua = m(27.86), t1 = m(28.12), t2 = m(28.46);
const p6 = (t) => {
  const enciende = su(t, tumbas - 0.08, tumbas + 0.4) + su(t, cocos - 0.08, cocos + 0.4) + su(t, agua, agua + 0.3), ojo = su(t, cocos + 0.35, cocos + 0.6) - su(t, m(27.2), m(27.5));
  const o = { encuadre: 'tres', enciende, croco: { ojo } }; T.debajo(R, t, o);
  const jalon = Math.sin(Math.PI * tramo(t, t1, t1 + 0.2)) + Math.sin(Math.PI * tramo(t, t2, t2 + 0.2)), HX = 206, x = 178 + 14 * jalon, s = 1;
  // el hilo: de la mano de Atom al agujero y, por la tierra, entre los huecos, hasta lo oscuro
  sombra(x, 36, 7, 0.4); const mano = atom(x, 36 - 2 * jalon, t, { s, suelo: 36, dir: 1, pose: 'sostiene', cara: t > t1 ? 'sorpresa' : t > cocos && t < agua ? 'sonrisa' : 'normal', sombra: false }).mano.map(bi), P = [mano, [HX, 37]], te = jalon > 0.05 ? 1 : 0; T.hilo(R, P, t, { comba: 2, tenso: te });
  let px = HX, py = 37; for (let y = 38; y <= 166; y += 2) { const q = (y - 37) / 130, X = HX + Math.sin(y * 0.16 - t * 2.2) * 2.6 * (1 - lim(jalon)) + Math.sin(y * 0.9 + t * 60) * 0.7 * lim(jalon); for (const d of [0, 1]) R.linea(bi(px) + d, py, bi(X) + d, y, d ? T.C.hiloS : (y >> 1) % 4 ? T.C.hilo : T.C.hiloL); px = X; py = y; }
  // una lucecita baja por el hilo, de lo de arriba a lo oscuro
  { const u = tramo(t, m(24.0), m(27.8)), y = lerp(38, 162, u); if (u > 0 && u < 1) { brilla(HX, y, 10, 9, hex('#ffb0a0'), 0.8); destello(HX, y, 3, hex('#ffe0d8')); } }
  // el agua: una gota y sus ondas
  { const u = tramo(t, agua + 0.1, agua + 0.9); if (u > 0) for (const r of [6, 13]) for (let k = 0; k < 40; k++) { const w = k / 40 * 6.283; pon(253 + Math.cos(w) * r * u * 2.4, 134 + Math.sin(w) * r * u * 0.5, hex('#dffcff'), 0.9 * (1 - u * 0.7)); } }
  polvo(t, t1, 206, 37, 8, 12, hex('#ffcf90'), 0.4); polvo(t, t2, 206, 37, 8, 12, hex('#ffcf90'), 0.4);
  T.debajoDelante(R, t, o); T.sueno_(R, t, 1);
  // lo oscuro del fondo, de donde sale el hilo, con dos brillos
  for (let y = 152; y < 180; y++) for (let xx = 178; xx < 236; xx++) { const d = Math.hypot((xx - 206) / 25, (y - 167) / 11) + (azar(xx >> 1, y >> 1) - 0.5) * 0.12; if (d < 1) R.pset(xx, y, d < 0.8 ? hex('#0c1020') : d < 0.92 ? hex('#1a2444') : hex('#c89a50')); }
  for (let y = 154; y <= 172; y++) { const X = HX + Math.sin(y * 0.16 - t * 2.2) * 2.6 * (1 - lim(jalon)); pon(X + 1, y, T.C.hiloS); pon(X, y, (y >> 1) % 4 ? T.C.hilo : T.C.hiloL); }
  // los brillos de quien jala
  { const g = su(t, m(27.0), m(27.25)) * (t > m(27.7) && t < m(27.82) ? 0 : 1); if (g > 0) for (const X of [192, 220]) ojazo(X, 168 - bi(2 * jalon), g); }
};
const año = (t) => t >= P5 && t < P6 ? 2026 : null;
const efectos = [[firmes, 'toc'], [carga + 0.4, 'maquina'], [m(5.0), 'coche'], [m(7.45), 'golpecito'], [pone, 'golpecito'], [cae + 0.1, 'avalancha'],
  [m(13.0), 'brillo'], [entera, 'brillo'], [seva + 0.2, 'pasos'], [sube + 0.2, 'viento'], [visto - 0.1, 'pop'], [tenso, 'cuelga'], [tiron, 'boing'],
  [tumbas, 'interruptor'], [cocos, 'interruptor'], [agua, 'burbujas'], [t1, 'boing'], [t2, 'boing']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6]], { efectos, año });
''')
