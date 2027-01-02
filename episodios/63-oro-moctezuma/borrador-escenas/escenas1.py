# Ep63 · primer borrador (con su movimiento) del gancho: mz-gancho. Los tiempos van en segundos de la escena, medidos con la voz
# inglesa (linea.json), y se escriben como fracción de su frase con a() (promesa), b() (huida) y c() (utah).
E = {}

# lo que se comparte: caminos, sombras pegadas, brillos y las piezas sueltas
COMUN = r'''
import { figura, halo } from '/atomo/plato/escenas/mini-chibi.js';
const K = hex('#1a1424'), BL = hex('#ffffff'), CREMA = hex('#f6e8bc'), ORO = hex('#ffd76a'), GOTA = hex('#b4d8e0'), bi = Math.round;
const lim = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const ease = (u) => u * u * (3 - 2 * u);
const su = (t, i, f) => ease(tramo(t, i, f));
const mez = (a, b, f) => { let r = 0; for (const s of [0, 8, 16]) r |= (Math.round(((a >>> s) & 255) * (1 - f) + ((b >>> s) & 255) * f) & 255) << s; return (0xff000000 | r) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], tr4 = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const pon = (x, y, c, u = 1) => { x = bi(x); y = bi(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? c : mez(R.pget(x, y), c, u)); };
// un camino [[t, x, y], …]: dónde está, si anda y hacia dónde mira
const ruta = (cam, t, dir = 1) => { let [, x, y] = cam[0], anda = false; for (let k = 1; k < cam.length; k++) { const [t0, x0, y0] = cam[k - 1], [t1, x1, y1] = cam[k]; if (t >= t1) { x = x1; y = y1; if (x1 !== x0) dir = Math.sign(x1 - x0); continue; } if (t > t0) { const u = (t - t0) / (t1 - t0); x = lerp(x0, x1, u); y = lerp(y0, y1, u); if (x1 !== x0 || y1 !== y0) anda = true; if (x1 !== x0) dir = Math.sign(x1 - x0); } break; } return { x: bi(x), y: bi(y), anda, dir }; };
// de puntitas de (x0) a (x1) entre t0 y t1 en n pasitos: cada paso avanza, sube un poco y se para a escuchar
const puntitas = (t, t0, t1, x0, x1, n) => { const u = tramo(t, t0, t1) * n, k = Math.min(n - 1, Math.floor(u)), f = lim((u - k) / 0.72); return { x: bi(lerp(x0, x1, (k + ease(f)) / n)), alto: u > 0 && u < n ? bi(Math.sin(Math.PI * f) * 2.4) : 0, anda: u > 0 && u < n && f < 1 }; };
// la sombra de contacto: una elipse tramada pegada a los pies
const sombra = (cx, y, rx = 8, f = 0.42) => { for (let j = -1; j <= 2; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + ((j - 0.4) / 2) ** 2; if (d < 1) pon(cx + i, y + j, hex('#0c0e1e'), f * (d > 0.6 ? 0.6 : 1)); } };
const pie = (d, x, y, t, o = {}) => { x = bi(x); y = bi(y); if (o.sombra !== false) sombra(x + 7, y, o.rx ?? 8, o.fs); return R.actor(d, x, y - (o.alto ?? 0), t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1.5; if (o.sombra !== false) sombra(x, o.suelo ?? y, bi(7 * s), o.fs); return T.AT.atom(R, bi(x), bi(y), t, { ...o, s }); };
// un resplandor tramado que se suma, y un destello de cuatro puntas
const brilla = (cx, cy, rx, ry, c, f) => { if (f <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > tr4(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.62, g * f))); } };
const destello = (x, y, r, c = BL) => { x = bi(x); y = bi(y); r = bi(r); if (r < 1) return; R.linea(x - r, y, x + r, y, c); R.linea(x, y - r, x, y + r, c); R.pset(x, y, BL); };
// un aro plano (de sonido o de agua), punteado
const aro = (cx, cy, rx, ry, c, f) => { const n = bi((rx + ry) * 4); for (let q = 0; q < n; q++) { const w = q / n * 6.283, X = bi(cx + Math.cos(w) * rx), Y = bi(cy + Math.sin(w) * ry); if (f > tr4(X, Y) * 0.8) pon(X, Y, c, Math.min(1, f + 0.15)); } };
'''

E['mz-gancho'] = ('El oro de Moctezuma', '''// MZ-GANCHO (frases 1–3). Diez planos, 49,3 s; ningún encuadre se repite.
// 1 (0) T.oro 'montana': la miniatura en marcha. Moctezuma ×4, con el agua al pecho; la montaña de oro tiembla y se hunde a golpes («lost», «night»), una barra cae al lago, él estira el brazo y no llega; Atom entra en canoa con una red de mariposas y falla.
// 2 (6,06) T.ciudad 'lago', 1520: Moctezuma sube a la loma y los vecinos se inclinan («ruled»); con «right where» Atom, que viene de hoy, levanta la mano y la ciudad de ahora crece en líneas de luz sobre la de entonces; se apaga antes de cortar.
// 3 (12,64) T.aposentos 'porton', de noche: asoma un casco, y salen de puntillas tres soldados con sacos de barras; el perro levanta una oreja y se quedan de piedra. De fondo: gato, polillas, murciélagos, lluvia, ventanas.
// 4 (18,28) T.calzada 'fila' cerca: dos soldados ×2 forrados de oro; a uno se le escapa una barra y la caza al vuelo («gold»); el otro lo manda callar … y se le cae la suya. La fila se para detrás.
// 5 (23,12) T.calzada 'canal': con las barras a la espalda, frenazo en el borde y los de atrás chocan en dominó; llegan los guerreros por el otro lado y en canoa («right on top of them»), y la barra se va al agua.
// 6 (27,88) T.agua 'corte': la barra se hunde y se clava en el lodo («heavy»); otras caen detrás; al dueño se le va el casco, que baja y se posa encima de la barra.
// 7 (31,87) T.calle 'corte', 2026: Atom, a cuatro patas, pega un vaso al suelo; lo que escucha baja en aros por la tubería y el metro hasta las barras del lodo, que se encienden («lake»); pasa el metro y todos botan.
// 8 (36,5) T.estanque 'roca', 1990: Child mete la manguera en la laguna y sale volando una rana; Atom rodea la bomba con la manivela, la encaja en el volante («drain») y la prende.
// 9 (40,1) T.estanque 'bomba' cerca: el caracol asoma por detrás de la manguera, trepa y la cruza («turned up»); la bióloga llega corriendo; con «stop», manos arriba, y la mano que iba a la palanca se para en seco.
// 10 (43,6) T.mapa 'norte': Atom cava junto a la ciudad y no sale nada; se echa la pala al hombro y sube por la línea de puntos hacia la pared roja, que brilla lejísimos; se seca la frente y sigue, más despacio, hasta el corte.''', COMUN + r'''
// instantes por palabra: el segundo de la escena, puesto como fracción de su frase
const a = (s) => en('promesa', (s - 0.2) / 4.81), b = (s) => en('huida', (s - 6.183) / 25.403), c = (s) => en('utah', (s - 31.986) / 17.064);
const P2 = b(6.06), P3 = b(12.64), P4 = b(18.28), P5 = b(23.12), P6 = b(27.88), P7 = c(31.87), P8 = c(36.5), P9 = c(40.1), P10 = c(43.6);

// ── 1 · la miniatura, viva ──
const perdido = a(1.42), noche = a(2.36), caza = a(3.68), falla = a(4.52);
// la canoa de Atom: el casco de tronco, con su canto claro, y el agua que le lame el costado
const canoa = (x, y, t) => {
  for (let i = -27; i <= 27; i++) { const q = Math.abs(i) / 27, alto = bi(y - 5 - q * q * q * 7), bajo = bi(y + 5 - q * q * 6); for (let Y = alto; Y <= bajo; Y++) { const v = (Y - alto) / Math.max(1, bajo - alto), bd = Y === alto || Y === bajo || i === -27 || i === 27; pon(x + i, Y, bd ? K : Y === alto + 1 ? hex('#d89a58') : v < 0.4 ? hex('#a86c38') : (i * 3 + Y * 5) % 11 < 3 ? hex('#5e3a20') : hex('#7e4e2a')); } }
  for (let i = -31; i <= 31; i++) { const o = y + 3 + bi(Math.sin(i * 0.4 + t * 5) * 0.8); for (let Y = o; Y < y + 7; Y++) pon(x + i, Y, hex('#0e2030'), 0.8); pon(x + i, o, (i + Math.floor(t * 8)) % 5 ? hex('#5e92a4') : ORO, 0.85); }
};
// la red de mariposas: el palo, el aro y su bolsa que se infla
const red = (x0, y0, ang, L, t) => { const cx = x0 + Math.cos(ang) * L, cy = y0 + Math.sin(ang) * L; for (const d of [-1, 1]) R.linea(bi(x0), bi(y0 + d), bi(cx), bi(cy + d), K); R.linea(bi(x0), bi(y0), bi(cx), bi(cy), hex('#d8a060')); const X = cx + Math.cos(ang) * 8, Y = cy + Math.sin(ang) * 8, bx = X + 7, by = Y + 11 + Math.sin(t * 9);
  for (let q = 0; q <= 14; q++) for (let w = -1; w <= 1; w += 0.08) { const u = q / 14, r = 8 * (1 - u * 0.75), px = lerp(X, bx, u) + w * r, py = lerp(Y, by, u) + (u < 0.05 ? 0 : 0); if ((bi(px) + bi(py)) % 3 === 0 || Math.abs(w) > 0.95) pon(px, py, hex('#e8f0f0'), 0.75); }
  for (let q = 0; q < 60; q++) { const w = q / 60 * 6.283; pon(X + Math.cos(w) * 9, Y + Math.sin(w) * 5, K); pon(X + Math.cos(w) * 8, Y + Math.sin(w) * 4, hex('#d8a060')); } return [X, Y]; };
const p1 = (t) => {
  // el tesoro tiembla, se vence de golpe con «lost», se come otro trozo con «night» y se va hundiendo hasta dejar medio sol
  const tiembla = t < perdido ? Math.sin(t * 40) * 0.006 * tramo(t, 0.5, perdido) : 0;
  const hunde = 0.02 + tiembla + 0.2 * su(t, perdido, perdido + 0.32) + 0.08 * su(t, noche, noche + 0.4) + 0.2 * su(t, a(2.95), a(4.2)) + 0.23 * su(t, a(4.25), a(5.1)) + 0.09 * tramo(t, a(5.1), P2 + 0.3);
  const cae = t < noche ? 0.5 * tramo(t, a(1.56), noche) : 0.5 + 0.5 * tramo(t, noche, noche + 1.25);
  const o = { encuadre: 'montana', hunde, resbala: cae < 1 ? cae : 0, lluvia: lerp(0.45, 0.8, su(t, a(1.7), a(2.4))) }, g = T.oro(R, t, o);
  // Moctezuma: mira, se sobresalta, alarga la mano hacia el oro que se va y la baja
  const brinco = 7 * Math.sin(Math.PI * tramo(t, perdido + 0.04, perdido + 0.34)), va = su(t, a(1.95), a(2.5)), baja = su(t, falla, falla + 0.6), alarga = va * (1 - baja), x = bi(39 + 3 * su(t, 0.15, 1.2) + 7 * va - 4 * baja);
  const mano = alarga > 0.04 ? [60 + 13 + 10 * alarga, 90 - 6 - 10 * alarga + Math.sin(t * 7) * 0.7] : null;
  figura(R, EL.moctezumaMZ, x, bi(196 - brinco), t, { dir: 1, quieto: false, sorpresa: t > perdido && t < a(2.6), triste: t > falla, habla: t > a(2.6) && t < a(3.4) && Math.sin(t * 14) > 0, sostiene: mano }, 4);
  // el chapuzón de la barra le enciende la cara
  { const u = tramo(t, noche, noche + 0.7); if (u > 0 && u < 1) brilla(x + 50, 132, 40, 44, T.C.oroLL, 0.75 * (1 - u)); }
  T.oroDelante(R, t, o);
  // «people have chased it»: Atom entra remando a toda prisa, tira la red al sol y se le escapa
  const cx = bi(lerp(372, 279, 1 - (1 - tramo(t, a(2.95), a(4.3))) ** 2)), cy = 170 + Math.sin(t * 4) * 1.2, tira = su(t, a(4.1), falla), vac = su(t, falla + 0.1, falla + 0.5);
  if (cx < 350) {
    // la estela de la canoa
    for (let k = 0; k < 26; k++) { const q = azar(k, 3), X = cx + 28 + q * 60; pon(X, cy + 2 + azar(k, 4) * 6 + Math.sin(t * 6 + k) * 0.8, k % 3 ? hex('#5e92a4') : BL, (1 - q) * 0.8 * (1 - tramo(t, a(4.3), a(5)))); }
    const at = atom(cx + 7, cy - 4, t, { dir: -1, pose: 'sostiene', cara: t < falla ? 'sonrisa' : t < falla + 0.7 ? 'sorpresa' : 'triste', sombra: false });
    brilla(cx - 8, cy - 14, 20, 20, ORO, 0.3 * (1 - vac));
    const punta = red(at.mano[0], at.mano[1], lerp(-1.75, -2.85, tira) + 0.95 * vac + 0.08 * Math.sin(t * 5), 24, t);
    // la red sale vacía y chorreando
    if (t > falla) for (let k = 0; k < 7; k++) { const u = (t * 1.8 + azar(k, 7)) % 1; pon(punta[0] - 6 + k * 2.4, punta[1] + 10 + u * 26, k % 2 ? GOTA : ORO, 1 - u); }
    canoa(cx, bi(cy), t);
  }
};

// ── 2 · la ciudad en medio del lago ──
const senala = b(8.5), hoyT = b(10.36), seva = b(12.12);
const p2 = (t) => {
  const hoy = lim(su(t, hoyT, b(11.3)) - su(t, seva, P3 + 0.06)), o = { encuadre: 'lago', hoy };
  T.ciudad(R, t, o);
  const mira = t > hoyT + 0.25 && t < seva + 0.35, incl = (t0) => bi(4 * Math.sin(Math.PI * tramo(t, t0, t0 + 0.8)));
  // Moctezuma sube a la loma, y con «ruled» sus vecinos se inclinan a su paso
  const M = ruta([[P2 - 0.4, 8, 167], [b(7.5), 66, 166]], t), reza = incl(b(6.85));
  pie(EL.vecina2MZ, 93, 161, t, { dir: t < b(8.6) ? -1 : 1, sonrisa: !mira, sorpresa: mira, alto: -reza * 0.5 });
  pie(EL.moctezumaMZ, M.x, M.y, t, { dir: 1, anda: M.anda, sorpresa: mira, sonrisa: !mira, sostiene: t > senala && t < hoyT + 0.3 ? [M.x + 24, M.y - 17 - bi(2 * Math.sin(t * 3))] : null, habla: t > senala && t < b(9.8) && Math.sin(t * 13) > 0, rx: 9 });
  // el niño da saltos para ver la ciudad
  const sal = t > b(8.7) && t < seva ? Math.abs(Math.sin((t - b(8.7)) * 6.5)) * 5 : 0;
  pie(EL.ninoMZ, 110, 172, t, { dir: t < b(8.6) ? -1 : 1, alto: bi(sal) - reza * 0.5, sorpresa: mira, sonrisa: true, dedo: t > b(8.9) && t < hoyT, brazos: mira, rx: 7 });
  // Atom, que viene de hoy: con «right where» levanta el dedo y la ciudad de ahora le crece en la punta
  const A = ruta([[b(7.6), 338, 176], [b(9.85), 145, 168]], t, -1), sube = su(t, hoyT - 0.12, b(11.3)), llego = t > b(9.85);
  if (t > b(7.6)) {
    const at = atom(A.x, A.y, t, { dir: llego ? 1 : -1, pose: A.anda ? 'camina' : t > hoyT - 0.15 && t < seva + 0.1 ? 'brazos' : 'saluda', cara: t > seva ? 'guino' : 'sonrisa' });
    if (hoy > 0.05) { const L = T.C.luz, [mx, my] = at.mano, ty = 116 - 60 * sube; for (let q = 0; q <= 60; q++) { const u = q / 60, on = Math.sin(q * 0.7 - t * 14); for (let w = -1; w <= 1; w++) pon(lerp(mx, 157, u) + w * (1 + u * 3), lerp(my, ty, u), w ? L : BL, hoy * (w ? 0.35 : 0.6) * (0.7 + 0.3 * on)); } brilla(mx, my, 16, 14, L, 0.7 * hoy); destello(mx, my, 5 + 2 * Math.sin(t * 9), L); }
  }
  T.ciudadDelante(R, t, o);
};

// ── 3 · el portón ──
const asoma = b(13.35), sale1 = b(14.92), sale2 = b(15.72), sale3 = b(16.55), oreja = b(17.1);
// el bulto al hombro: un saco con su nudo del que asoman una barra y una copa
const saco = (x, y, t, k = 0) => {
  T.barraOro(R, x - 3, y - 13, 13, t + k, { ang: -1.9, alto: 4, brillo: 0.8 }); T.barraOro(R, x + 3, y - 14, 13, t + k * 2, { ang: -1.25, alto: 4, brillo: 0.8 });
  for (let j = -9; j <= 9; j++) { const m = j < -5 ? 3 + (j + 9) * 0.6 : 10 * Math.sqrt(Math.max(0, 1 - ((j - 1.5) / 8.2) ** 2)); for (let i = -Math.ceil(m); i <= Math.ceil(m); i++) { const bd = Math.abs(i) > m - 1 || j === 9, v = -i * 0.05 - j * 0.04; pon(x + i, y + j, bd ? K : j === -5 ? hex('#a03a30') : j < -5 ? (i & 1 ? hex('#d8c08c') : hex('#a88c58')) : (i + 20) % 5 === 0 && j < 2 ? hex('#8c7446') : (i * 3 + j * 5) % 13 === 0 ? hex('#8c7446') : v > 0.18 ? hex('#e0cc98') : v > -0.2 ? hex('#c4a86c') : hex('#98804e')); } }
  destello(x + 4, y - 18, 3.4 * Math.max(0, Math.sin(t * 3 + k * 2)), BL);
};
const p3 = (t) => {
  const abre = 0.05 + 0.41 * su(t, b(12.8), b(13.3)) + 0.36 * su(t, b(14.6), b(15.0)), alza = su(t, oreja, oreja + 0.12) * (1 - su(t, b(18.1), b(18.3)));
  const o = { encuadre: 'porton', abre, oreja: alza }, g = T.aposentos(R, t, o);
  // la vida del fondo: un gato por el pretil de enfrente, dos vecinos con antorcha por la calle de atrás, polillas en las ventanas y murciélagos
  gatoN(lerp(300, 236, tramo(t, P3 - 0.6, b(16.9))), 88, t, t < b(16.9), t > b(16.9)); // se para a mirar a los que salen
  for (let k = 0; k < 7; k++) { const cx = k < 4 ? 149 : 177, w = t * (2.4 + azar(k, 2) * 2) + k * 2; pon(cx + Math.cos(w) * (8 + azar(k, 1) * 6), 82 + Math.sin(w * 1.7) * 9, k % 2 ? hex('#f0d8a0') : hex('#c8a868')); }
  for (let k = 0; k < 4; k++) { const X = ((t * (26 + k * 5) + k * 90) % 380) - 30, Y = 30 + k * 7 + Math.sin(t * 5 + k) * 4, w = Math.sin(t * 16 + k * 2) > 0 ? -2 : 1; if (X > 272) continue; for (const d of [-1, 1]) { pon(X + d, Y, hex('#0a121c')); pon(X + d * 2, Y + w * 0.5, hex('#0a121c')); pon(X + d * 3, Y + w, hex('#0a121c')); } pon(X, Y, hex('#0a121c')); }
  // el casco que se asoma por la rendija: a la izquierda, a la derecha y otra vez adentro
  const [hx0, hy0, hx1, hy1] = g.hueco;
  if (t < sale1 + 0.05) { const e = su(t, asoma, asoma + 0.22) - su(t, b(14.42), b(14.6)) * 0.6 + su(t, b(14.7), sale1), dir = t < b(13.88) ? -1 : 1; R.recorte([hx0 + 1, hy0, 110, hy1]); R.actor(EL.soldado1MZ, bi(lerp(hx0 - 18, (hx0 + hx1) / 2 - 7, e)), 152, t, { dir, quieto: true, sorpresa: t > b(14.0) && t < b(14.3) }); R.recorte(null); }
  // salen de puntitas, uno detrás de otro, con sus bultos; cuando el perro levanta la oreja, los tres se quedan de piedra
  const px = bi((hx0 + hx1) / 2) - 7, quietos = t > oreja && t < b(18.05);
  const fila = [[EL.cubanoCargado1MZ, sale3, b(18.2), 112, 3, 2, 0], [EL.soldado2MZ, sale2, oreja, 150, 4, 1, 1], [EL.soldado1MZ, sale1, oreja, 200, 6, 0, 1]];
  for (const [def, t0, t1, x1, n, k, conSaco] of fila) {
    if (t < t0) continue; const w = puntitas(Math.min(t, quietos ? oreja : t), t0, t1, px, x1, n), y = 162 - k * 2 - bi(4 * (1 - su(t, t0, t0 + 0.5))) + 0, X = w.x + (t > b(18.05) && k < 2 ? 1 : 0);
    if (conSaco) saco(X - 3, y - 10 - w.alto, t, k);
    pie(def, X, y, t, { dir: 1, anda: w.anda && !quietos, alto: quietos ? 0 : w.alto, sorpresa: quietos, dedo: k === 0 && quietos && t > oreja + 0.35, quieto: quietos });
  }
  T.aposentosDelante(R, t, o);
  // la neblina baja que corre por la calle
  for (let k = 0; k < 5; k++) { const X = ((k * 97 + t * (9 + k * 3)) % 460) - 70, Y = 158 + k * 4; for (let j = -5; j <= 5; j++) for (let i = -44; i <= 44; i++) { const d = Math.hypot(i / 44, j / 5); if (d < 1 && (1 - d) * 0.5 > tr4(X + i | 0, Y + j)) pon(X + i, Y + j, T.C.niebla, 0.16); } }
  T.lluvia(R, t, { fuerza: 0.55 });
};
// un gato de noche, a contraluz: anda, o se sienta y mueve la cola
function gatoN(x, y, t, anda, sienta) {
  x = bi(x); const G = hex('#0c141e'), F = hex('#48687c'), cola = Math.sin(t * 4) * 2;
  if (sienta) { for (let j = 0; j < 9; j++) R.rect(x - 2 - (j > 5 ? 1 : 0), y - 9 + j, x + 2 + (j > 4 ? 1 : 0), y - 9 + j, G); R.rect(x - 5, y - 13, x, y - 9, G); pon(x - 5, y - 14, G); pon(x - 1, y - 14, G); pon(x - 4, y - 11, ORO); pon(x - 2, y - 11, ORO); R.linea(x + 3, y - 1, bi(x + 8), bi(y - 3 - cola), G); for (let j = 0; j < 8; j++) pon(x + 3, y - 9 + j, F, 0.7); pon(x - 3, y - 14, F, 0.5); return; }
  const p = Math.floor(t * 7) % 2; R.rect(x - 6, y - 7, x + 5, y - 4, G); R.rect(x - 11, y - 10, x - 6, y - 6, G); pon(x - 11, y - 11, G); pon(x - 7, y - 11, G); pon(x - 9, y - 8, ORO); for (const [i, q] of [[-5, 0], [-3, 1], [3, 1], [5, 0]]) R.linea(x + i, y - 4, x + i + (p === q ? 1 : -1), y - 1, G); R.linea(x + 5, y - 6, x + 9, bi(y - 11 - cola * 0.5), G); for (let i = -6; i < 6; i++) pon(x + i, y - 8, F, 0.6);
}

// ── 4 · con todo el oro que podían cargar ──
const salta = b(20.5), atrapa = b(21.34), otra = b(22.3), suelo2 = b(22.55);
// una barrita de 1:1 dentro del muñeco (crece con él): de pie o tumbada, con su contorno
const barrita = (x, y, w, h2) => { R.rect(x, y, x + w - 1, y + h2 - 1, T.C.oroSS); R.rect(x + 1, y + 1, x + w - 2, y + h2 - 2, T.C.oro); if (w > h2) R.rect(x + 1, y + 1, x + w - 2, y + 1, T.C.oroL); else R.rect(x + 1, y + 1, x + 1, y + h2 - 2, T.C.oroL); };
const cargado = (dir) => () => { const X = (i, w) => (dir > 0 ? 60 + i : 75 - i - w); barrita(X(3, 3), 81, 3, 5); barrita(X(9, 3), 82, 3, 4); };
// las barras que lleva a la espalda, metidas por el cuello: un abanico que asoma detrás del hombro y se zarandea al andar
const lomo = (x, y, dir, t, lleva, baila, e = 1) => { for (const [dx, dy, an, w, k] of [[-7, -20, -2.5, 26, 1], [-7, -27, -2.1, 30, 2], [-4, -32, -1.78, 34, 3]]) { if (!lleva.includes(k)) continue; const g = an + (baila ? 0.07 * Math.sin(t * 12 + k * 1.7) : 0); T.barraOro(R, dir > 0 ? x + (5 + dx) * e : x + (25 - dx) * e, y + dy * e, w * e, t + k, { ang: dir > 0 ? g : -Math.PI - g, alto: e < 1 ? 3.4 : 6, brillo: 0.8 }); } };
const p4 = (t) => {
  const vA = puntitas(t, P4 - 0.5, b(20.42), 92, 74, 5), vB = puntitas(t, P4 - 0.25, b(20.6), 176, 192, 5), sA = tramo(t, P4 - 0.5, b(20.42)), sB = tramo(t, P4 - 0.25, b(20.6));
  const yA = bi(lerp(158, 174, sA)), yB = bi(lerp(160, 175, sB));
  // la barra que se le escapa del cuello, da dos vueltas en el aire y él la caza con las dos manos
  const u = tramo(t, salta, atrapa), X0 = vA.x + 1, Y0 = yA - 32, X1 = vA.x + 39, Y1 = yA - 19, ax = lerp(X0 - 6 * Math.sin(Math.PI * Math.min(1, u * 2)), X1, u ** 1.7), ay = lerp(Y0, Y1, u) - 58 * (1 - (2 * u ** 0.7 - 1) ** 2), suelta = t >= salta, cogida = t >= atrapa;
  const o = { encuadre: 'fila', camara: 'cerca', oro: [[vA.x + 14, yA - 16], [vB.x + 16, yB - 16]] };
  T.calzada(R, t, o);
  // detrás, tres más que vienen de puntitas
  for (const [d, x0, x1, y0, y1, k] of [[EL.soldado3MZ, 146, 143, 108, 122, 0], [EL.cubanoCargado2MZ, 122, 114, 112, 128, 1], [EL.cubanoCargado1MZ, 166, 168, 114, 131, 2]].sort((p, q) => p[4] - q[4])) { const w = puntitas(t, P4 - 0.6 + k * 0.17, P5 + 0.4, 0, 1000, 9), q = w.x / 1000, para = (t > salta + 0.1 + k * 0.05 && t < b(21.9)) || t > suelo2 + 0.06; pie(d, lerp(x0, x1, q), lerp(y0, y1, q), t, { dir: k === 2 ? -1 : 1, anda: w.anda && !para, alto: para ? 0 : w.alto, sorpresa: para }); }
  sombra(vA.x + 15, yA, 17); sombra(vB.x + 15, yB, 17);
  const susto = t > salta + 0.08 && t < atrapa + 0.12, alivio = t > atrapa + 0.12, abrA = cogida ? [60 + 22, 82] : suelta ? [60 + 14 + 9 * u, 72 + 8 * u] : null;
  lomo(vA.x, yA - vA.alto * 2, 1, t, suelta ? [1, 2] : [1, 2, 3], vA.anda);
  figura(R, EL.soldado1MZ, vA.x + (suelta && !cogida ? bi(6 * Math.sin(Math.PI * u)) : 0), yA - vA.alto * 2 - (cogida ? 0 : 0), t, { dir: 1, anda: vA.anda, quieto: vA.anda, sorpresa: susto, sonrisa: alivio, sostiene: abrA, cosa: cargado(1) }, 2);
  const shh = t > b(21.62) && t < suelo2;
  lomo(vB.x, yB - vB.alto * 2, -1, t, t < otra ? [1, 2, 3] : [2, 3], vB.anda);
  figura(R, EL.soldado2MZ, vB.x, yB - vB.alto * 2, t, { dir: -1, anda: vB.anda, quieto: vB.anda, sorpresa: (t > salta + 0.16 && t < b(21.6)) || t > suelo2, enfado: shh, dedo: shh, habla: shh && Math.sin(t * 16) > 0, cosa: cargado(-1) }, 2);
  // … y mientras lo manda callar, se le cae la suya
  if (t > otra) { const v = tramo(t, otra, suelo2), w = tramo(t, suelo2, suelo2 + 0.3), bx = lerp(vB.x + 31, vB.x + 42, v) + 4 * w, by = lerp(yB - 30, yB - 3, v * v) - 5 * Math.sin(Math.PI * w); if (v === 1) sombra(bx, yB, 14); T.barraOro(R, bx, by, 30, t, { ang: lerp(1.5, 0.08, v) + 0.25 * Math.sin(Math.PI * w), brillo: 1 }); if (w > 0 && w < 1) for (let k = 0; k < 8; k++) pon(bx + (k - 3.5) * (4 + w * 5), yB - Math.sin(Math.PI * w) * (4 + azar(k, 9) * 8), k % 2 ? T.C.oroLL : GOTA, 1 - w); }
  if (suelta) { const X = cogida ? vA.x + 41 : ax, Y = cogida ? yA - 17 + bi(3 * Math.sin(Math.PI * tramo(t, atrapa, atrapa + 0.2))) : ay; brilla(X, Y, 26, 22, ORO, 0.55); T.barraOro(R, X, Y, 30, t, { ang: cogida ? -0.1 : -1.5 + u * 7.6, brillo: 1 }); if (!cogida) for (let k = 1; k < 9; k++) { const v = Math.max(0, u - k * 0.05); pon(lerp(X0, X1, v ** 1.7) + (azar(k, 5) - 0.5) * 8, lerp(Y0, Y1, v) - 58 * (1 - (2 * v ** 0.7 - 1) ** 2) + (azar(k, 6) - 0.5) * 8, k % 2 ? T.C.oroLL : T.C.oro, 1 - k / 10); } destello(X - 8, Y - 3, 5 * Math.abs(Math.sin(t * 4)), BL); }
  // la gota de sudor del que la cazó
  if (alivio) { const q = tramo(t, atrapa + 0.2, atrapa + 0.9); if (q < 1) { const X = vA.x + 2, Y = yA - 44 + q * 12; R.rect(X, bi(Y), X + 1, bi(Y) + 2, GOTA); pon(X, Y - 1, BL); } }
  T.calzadaDelante(R, t, o); T.lluvia(R, t);
};

// ── 5 · los canales ──
const frena = b(24.45), choque = b(24.92), choque2 = b(25.4), tira = b(26.95);
const p5 = (t) => {
  const o = { encuadre: 'canal', cerca: 0.1 + 0.9 * su(t, b(24.9), b(27.1)), cae: t < tira ? 0 : lerp(0.02, 0.62, tramo(t, tira, P6)) };
  T.calzada(R, t, o);
  // los guerreros salen corriendo por la otra orilla
  const G = [[EL.guerreroJaguarMZ, b(25.2), 330, 252, 128, 0], [EL.guerreroAguilaMZ, b(25.0), 322, 218, 133, 1], [EL.guerreroAguilaMZ, b(25.55), 340, 284, 135, 2]];
  for (const [d, t0, x0, x1, y, k] of G) { const w = ruta([[t0, x0, y], [t0 + 0.95, x1, y]], t, -1); if (t < t0) continue; const grita = !w.anda; pie(d, w.x, y, t, { dir: -1, anda: w.anda, enfado: true, habla: grita && Math.sin(t * 13 + k) > 0, alto: grita ? bi(Math.max(0, Math.sin(t * 8 + k * 1.3)) * 3) : 0, dedo: grita && k === 1 }); }
  // la fila que frena: el primero clava los pies, y los otros dos se le van echando encima
  const emp = 5 * su(t, choque, choque + 0.1) + 3 * su(t, choque2, choque2 + 0.1), bal = t > frena ? Math.sin(t * 9) * (t < tira ? 1 : 0) : 0, junta = t > b(26.36);
  const A = ruta([[P5 - 0.4, 2, 132], [frena, 88, 132]], t), B = ruta([[P5 - 0.4, -26, 131], [choque, 74, 131]], t), Cc = ruta([[P5 - 0.2, -50, 133], [choque2, 58, 133]], t);
  const xA = A.x + bi(emp + bal * 0.8), xB = B.x + (t > choque2 ? 3 : 0) - 0, xC = Cc.x;
  if (t > frena && t < frena + 0.5) for (let k = 0; k < 8; k++) { const u = (t - frena) / 0.5; pon(xA + 16 + k * 2 * u, 131 - azar(k, 1) * 8 * Math.sin(u * 3.1), k % 2 ? GOTA : hex('#a8b4c4'), 1 - u); }
  lomo(xA, 132, 1, t, [1, 2], A.anda, 0.55); lomo(xB, 131, junta ? -1 : 1, t, [2, 3], B.anda, 0.55);
  pie(EL.cubanoCargado1MZ, xC, 133, t, { dir: 1, anda: Cc.anda, sorpresa: t > choque2 });
  pie(EL.soldado2MZ, xB, 131, t, { dir: junta ? -1 : 1, anda: B.anda, sorpresa: t > choque, brazos: t > choque2 && t < choque2 + 0.5 });
  // la barra que lleva el primero: la va perdiendo de una mano a otra
  const baila = t > choque && t < tira, my = 118 - (baila ? Math.abs(Math.sin((t - choque) * 7.2)) * 7 : 0), mx = xA + 21 + (baila ? Math.sin((t - choque) * 5) * 2 : 0);
  const r = pie(EL.soldado1MZ, xA, 132, t, { dir: 1, anda: A.anda, sorpresa: t > frena, sostiene: t < tira ? [xA + 18, bi(my) + 3] : t < tira + 0.5 ? [xA + 22, 122] : null, brazos: t > tira + 0.5 });
  if (t < tira) { brilla(mx, my, 20, 16, ORO, 0.4); T.barraOro(R, mx, my, 24, t, { ang: baila ? Math.sin((t - choque) * 7.2) * 0.5 : -0.12, brillo: 1 }); }
  T.calzadaDelante(R, t, o); T.lluvia(R, t);
};

// ── 6 · el oro pesa ──
const clava = b(29.2), pierde = b(29.92), posa = b(31.2);
const p6 = (t) => {
  const cae = t < clava ? lerp(0.1, 0.84, tramo(t, P6 - 0.05, clava) ** 1.15) : lerp(0.84, 1, tramo(t, clava, clava + 0.9)), o = { encuadre: 'corte', cae, x: 156, w: 50, mira: false }, g = T.agua(R, t, o);
  // más lejos, otras barras que se van al fondo («many never made it»)
  for (const [x, t0, v, w, k] of [[62, b(29.75), 66, 24, 1], [122, b(30.25), 82, 28, 2], [88, b(30.75), 80, 22, 3], [36, b(28.9), 54, 20, 4]]) { const u = t - t0; if (u < 0) continue; const y = 42 + u * v; if (u < 0.5) aro(x, 42, 3 + u * 26, 1 + u * 3, GOTA, 1 - u * 2); if (y < 152) { brilla(x, y, 20, 20, ORO, 0.34); T.barraOro(R, x + Math.sin(t * 5 + k), y, w, t + k, { ang: -1.4 + Math.sin(t * 4 + k) * 0.25, alto: w * 0.26, brillo: 1, apaga: 0.06 }); for (let q = 1; q < 6; q++) pon(x + Math.sin(q * 2 + t * 4) * 2, y - w * 0.5 - q * 5, hex('#cfeee6'), 0.7 - q * 0.1); } else { brilla(x, 150, 18, 12, ORO, 0.3); R.recorte([0, 0, 319, 156]); T.barraOro(R, x, 150, w, t, { ang: -1.3 + k * 0.1, alto: w * 0.26, apaga: 0.1 }); R.recorte(null); } }
  // el dueño, de rodillas en el borde: estira la mano, se inclina de más y se le va el casco
  const sinC = t > pierde, e = su(t, P6, b(28.6)), DEF = sinC ? { ...EL.soldado1MZ, tocado: null } : EL.soldado1MZ, asoma2 = bi(4 * su(t, b(29.4), pierde) - 4 * su(t, pierde + 0.2, pierde + 0.6));
  R.actor(DEF, 199 - bi(3 * e) - asoma2, 30, t, { dir: -1, sorpresa: t < b(30.4), triste: t > b(30.4), sostiene: t < pierde + 0.3 ? [186 - asoma2, 30] : null, brazos: t > pierde + 0.3 && t < b(30.9), quieto: true });
  if (sinC) {
    const v = tramo(t, pierde, pierde + 0.28), h2 = tramo(t, pierde + 0.28, posa), top = g.barra, bx = (top?.x ?? 156) - 3, by = 124; const X = v < 1 ? lerp(190, 178, v) : lerp(178, bx, ease(h2)) + Math.sin(h2 * 9) * 9 * (1 - h2), Y = v < 1 ? lerp(8, 41, v * v) : lerp(41, by, h2), an = v < 1 ? v * 2 : Math.sin(h2 * 9 + 1) * 0.5 * (1 - h2);
    if (v >= 1 && h2 < 1) for (let q = 0; q < 7; q++) pon(X + Math.sin(q * 3 + t * 5) * 4, Y - 6 - q * 6, hex('#e0f6f0'), 0.8 - q * 0.1);
    if (h2 > 0 && h2 < 0.4) aro(178, 42, 4 + h2 * 50, 1 + h2 * 5, GOTA, 1 - h2 * 2.5);
    T.i_casco(R, X, Y, 10, an, 0.15);
  }
  T.aguaDelante(R, t, o); T.lluvia(R, t, { y1: 40 });
};

// ── 7 · debajo de las calles ──
const oido = c(33.1), fondo = c(34.75), pasa = c(35.5);
// Atom a cuatro patas: el cuerpo es el suyo, ampliado como siempre; brazos y piernas, a trazo limpio; la oreja, pegada a un vaso boca abajo
const miembro = (P, c) => { for (const g of [2, 1]) for (let k = 0; k + 1 < P.length; k++) { const [a, b] = P[k], [d, e] = P[k + 1], n = Math.max(1, Math.ceil(Math.hypot(d - a, e - b))); for (let q = 0; q <= n; q++) { const X = bi(lerp(a, d, q / n)), Y = bi(lerp(b, e, q / n)); if (g === 2) R.rect(X - 1, Y - 1, X + 2, Y + 2, K); else R.rect(X, Y, X + 1, Y + 1, c); } } };
const gatea = (x, s, t, o = {}) => {
  x = bi(x); s = bi(s); const m = o.paso ? 4 : 0, C1 = hex('#f4e6c8'), C2 = hex('#b8a888'), RO = hex('#c8303a'), zapato = (X, c) => { R.rect(X, s - 6, X + 8, s, K); R.rect(X + 1, s - 5, X + 7, s - 2, c); R.rect(X + 1, s - 1, X + 7, s - 1, hex('#f0e8dc')); }, guante = (X, Y) => { R.rect(X - 3, Y - 3, X + 3, Y + 3, K); R.rect(X - 2, Y - 2, X + 2, Y + 2, BL); };
  miembro([[x + 20, s - 13], [x + 13 + m, s - 3], [x + 24 + m, s - 3]], C2); zapato(x + 24 + m, hex('#8a2430'));
  miembro([[x + 6, s - 15], [x + 22, s - 14], [x + 20 - m, s - 3], [x + 31 - m, s - 3]], C1); zapato(x + 32 - m, RO);
  T.AT.escalado(R, () => T.AT.luciernaga(R, 24, 24, t, { dir: -1, cara: o.cara ?? 'normal', brillo: 0 }), 48, 40, x - 37, bi(s - 55 + (o.baja ?? 0)), 1.5);
  miembro([[x + 5, s - 12], [x + 3 + m, s - 4]], C1); guante(x + 3 + m, s - 3);
  if (o.vaso) { R.rect(x - 22, s - 13, x - 11, s, K); R.rect(x - 21, s - 12, x - 12, s - 1, hex('#a8d8e8')); R.rect(x - 20, s - 11, x - 19, s - 3, BL); R.rect(x - 22, s, x - 11, s, hex('#5a8aa4')); miembro([[x - 6, s - 12], [x - 10, s - 7]], C1); guante(x - 11, s - 7); }
};
const p7 = (t) => {
  const late = su(t, fondo - 0.05, fondo + 0.15) * (1 - 0.45 * su(t, fondo + 0.4, fondo + 1.2)), o = { encuadre: 'corte', hora: 'dia', brilla: 0.35 + 0.65 * late };
  T.calle(R, t, o);
  // llega gateando, planta el vaso, y con el metro pega un bote
  const X = lerp(214, 168, su(t, P7 - 0.3, oido - 0.25)), anda = t < oido - 0.25, u = tramo(t, pasa, pasa + 0.9), bota = u > 0 && u < 1 ? Math.abs(Math.sin(u * 15)) * 5 * (1 - u) : 0;
  // quien pasa se queda mirando y también pega la oreja
  const H = ruta([[P7 - 0.4, 78, 73], [c(33.6), 112, 73]], t);
  pie(EL.hoy4MZ, H.x, H.y, t, { dir: 1, anda: H.anda, sorpresa: t > c(33.7) && t < c(34.4), sonrisa: t > c(34.4), alto: bi(bota * 0.6), dedo: t > c(34.5) && t < pasa, habla: t > c(34.5) && t < pasa && Math.sin(t * 13) > 0 });
  T.n_perro(R, bi(lerp(300, 224, su(t, c(32.4), c(33.5)))), 75 - bi(bota * 0.6), t, { raza: 'chihuahua', pose: t < c(33.5) ? 'corre' : 'sienta', dir: -1, ladra: u > 0 && u < 0.9 });
  sombra(X, 74, 16, 0.35); gatea(X, 74 - bota, t, { vaso: !anda, paso: anda && Math.floor(t * 6) % 2, baja: anda ? 0 : 2, cara: u > 0 ? 'sorpresa' : t > fondo ? 'sonrisa' : 'normal' });
  // lo que escucha baja por la tierra: aros que van de la oreja al lodo
  for (let k = 0; k < 4; k++) { const v = (t - oido - k * 0.32) / 1.5; if (v <= 0 || v >= 1) continue; const Y = lerp(78, 158, v), xx = lerp(X - 15, 171, v); aro(xx, Y, 4 + v * 19, 1.5 + v * 4.5, T.C.oroLL, 1); aro(xx, Y + 1, 4 + v * 19, 1.5 + v * 4.5, T.C.oro, 1); }
  if (late > 0) { brilla(171, 160, 46 * late, 22 * late, ORO, 0.5 * late); destello(150 + 40 * ((t * 1.1) % 1), 156, 6 * late, BL); destello(188, 166, 4 * late * Math.abs(Math.sin(t * 5)), BL); }
  T.calleDelante(R, t, o);
};

// ── 8 · la laguna ──
const mete = c(37.36), llega = c(39.1), encaja = c(39.5);
// la manivela de arranque: un hierro acodado con su puño de madera
const manivela = (x, y, ang) => { const q = Math.cos(ang), z = Math.sin(ang), P = (i, j) => [bi(x + i * q - j * z), bi(y + i * z + j * q)], L = [[0, 0], [14, 0], [14, 9], [22, 9]]; for (const g of [1, 0]) for (let k = 0; k < 3; k++) for (const [i, j] of g ? [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [2, 0], [2, 1], [1, 2], [0, 2]] : [[0, 0], [1, 0], [0, 1], [1, 1]]) { const [A0, B0] = P(...L[k]), [A1, B1] = P(...L[k + 1]); R.linea(A0 + i, B0 + j, A1 + i, B1 + j, g ? K : k === 0 && j === 0 ? hex('#e8c89a') : k === 0 ? hex('#a86c38') : j === 0 ? hex('#dfe6ee') : hex('#8a94a4')); } return P(22, 9); };
// una rana que sale volando del chapuzón: patas estiradas en el aire, encogidas al caer
const rana = (x, y, vuela) => { x = bi(x); y = bi(y); const V = hex('#5aa83a'), VL = hex('#a8d858'); if (vuela) { R.linea(x + 5, y, x + 11, y + 4, K); R.linea(x + 4, y + 2, x + 9, y + 7, K); R.linea(x - 4, y + 2, x - 8, y + 5, K); } else { R.rect(x - 6, y + 2, x - 3, y + 3, K); R.rect(x + 2, y + 1, x + 6, y + 3, K); R.rect(x + 3, y + 1, x + 5, y + 2, V); } for (let j = -3; j <= 3; j++) for (let i = -6; i <= 5; i++) { const d = Math.hypot(i / 5.6, j / 3.2); if (d < 1.05) pon(x + i, y + j - 1, d > 0.8 ? K : j < -1 ? VL : V); } R.rect(x - 6, y - 6, x - 3, y - 3, K); pon(x - 5, y - 5, BL); pon(x - 4, y - 5, K); pon(x - 5, y - 4, BL); };
const p8 = (t) => {
  const prende = su(t, encaja + 0.15, encaja + 0.4), o = { encuadre: 'roca', marcha: prende };
  T.estanque(R, t, o);
  // Child empuja la manguera al agua: un amago, el empujón y el chapuzón
  const e = Math.max(0.6 * Math.sin(Math.PI * tramo(t, c(36.75), c(37.1))), Math.sin(Math.PI * tramo(t, mete - 0.14, mete + 0.3))), ya = t > c(38.25), xC = 160 + bi(8 * e);
  for (let k = 0; k < 4; k++) { const u = (t - mete - k * 0.17) / 1.2; if (u > 0 && u < 1) for (const d of [0, 1]) aro(188, 139 + d, 5 + u * 42, 1 + u * 8, d ? hex('#7ac8c0') : BL, 1.1 - u); }
  { const u = tramo(t, mete, mete + 0.85); if (u > 0 && u < 1) for (let k = 0; k < 46; k++) { const w = -Math.PI * (0.14 + 0.72 * azar(k, 1)), v = 34 + azar(k, 2) * 52, X = 188 + Math.cos(w) * v * u * 0.7, Y = 138 + Math.sin(w) * v * u * 1.5 + 88 * u * u; if (Y < 143) { pon(X, Y, k % 3 ? hex('#dff6ee') : BL); pon(X, Y + 1, hex('#a8e0dc')); if (k % 4 === 0) pon(X + 1, Y, BL); } } }
  { const u = tramo(t, mete + 0.05, mete + 0.75), q = tramo(t, mete + 1.1, mete + 1.55); if (u > 0) { const X = lerp(202, 126, u) - 34 * q, Y = lerp(136, 155, u) - 54 * Math.sin(Math.PI * u) - 12 * Math.sin(Math.PI * q); if (u === 1) sombra(X, 158 + 1, 6, 0.3); rana(X, Y, (u < 1) || (q > 0 && q < 1)); } }
  const saluda = t > c(38.35) && t < c(39.4);
  pie(EL.childMZ, xC, 160, t, { dir: 1, sostiene: ya ? null : [xC + 21, 148 + bi(e * 2)], dedo: saluda, sonrisa: ya, sorpresa: t > mete && t < mete + 0.6, habla: saluda && Math.sin(t * 13) > 0 });
  // Atom rodea la bomba con la manivela en las manos, la encaja en el eje del volante (266, 138) y de un tirón la prende
  const A = ruta([[P8 - 0.3, 208, 177], [llega, 289, 173]], t), pie1 = t > llega, z = su(t, encaja - 0.42, encaja), tira = t > encaja ? Math.sin(Math.min(1, (t - encaja) / 0.22) * Math.PI) * 0.9 + 0.12 * Math.sin(t * 30) : 0;
  atom(A.x, A.y - (t > encaja + 0.15 ? 3 * Math.abs(Math.sin((t - encaja) * 9)) : 0), t, { dir: pie1 ? -1 : 1, pose: A.anda ? 'camina' : 'sostiene', cara: t > encaja ? 'sonrisa' : 'normal', suelo: A.y });
  { const an = lerp(-0.45, -2.42, z) + tira * 0.5, q = Math.cos(an), w = Math.sin(an), xe = 266 - (22 * q - 9 * w), ye = 138 - (22 * w + 9 * q), bot = A.anda ? Math.floor(t * 6) % 2 : 0; manivela(lerp(A.x + (pie1 ? -9 : 5), xe, z), lerp(A.y - 9 - bot, ye, z), an); }
  T.estanqueDelante(R, t, o);
};

// ── 9 · el caracol ──
const sale = c(40.42), arriba = c(41.2), alto = c(42.12);
// el caracol; al encogerse, los cuernos siguen pegados a la cabeza
const caracol = (x, y, t, CE) => { T.m_caracol(R, x, y, t, CE); const es = CE.esconde; if (es < 0.04) return; const on = CE.anda ? Math.sin(t * 2.6) : 0, pun = Math.round((14 - es * 3) * (1 + on * 0.045)), X = Math.round(x); for (const bx of [pun - 1, pun - 4]) for (let j = 4; j <= 9 - Math.round(es * 2); j++) for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { R.pset(X + bx * 2 + a, y - j * 2 + b, hex('#f4dcc0')); R.pset(X + bx * 2 + 2 + a, y - j * 2 + b, hex('#3a160c')); } };
const p9 = (t) => {
  const o = { encuadre: 'bomba', camara: 'cerca', caracol: false, palanca: 0 };
  T.estanque(R, t, o);
  // la bióloga llega corriendo y señala; con «stop», las manos arriba, todos a la vez
  const Bq = ruta([[c(40.5), -18, 112], [c(41.35), 62, 112]], t), para = t > alto;
  if (t > c(40.5)) pie(EL.biologaMZ, Bq.x, 112, t, { dir: 1, anda: Bq.anda, sorpresa: !para, enfado: para, dedo: !Bq.anda && !para, brazos: para, habla: !Bq.anda && Math.sin(t * 15) > 0 });
  // el caracol asoma por detrás de la manguera, trepa y se queda en medio
  const s = su(t, sale, arriba), x = lerp(140, 176, tramo(t, arriba - 0.2, P10 + 0.4)), y = lerp(148, 119, s), CE = { s: 1.5, dir: 1, anda: t > arriba, esconde: Math.sin(Math.PI * tramo(t, alto + 0.05, alto + 0.9)) * 0.9, luz: 1 };
  if (t < arriba) { R.recorte([0, 0, 319, 124]); caracol(x, bi(y), t, CE); R.recorte(null); }
  T.estanqueDelante(R, t, o);
  if (t >= arriba) { for (let q = 140; q < x - 12; q++) pon(q, 119 + Math.sin(q * 0.4) * 0.6, BL, 0.5 + 0.4 * Math.sin(q * 0.8 - t * 3)); caracol(x, bi(y), t, CE); }
  // la mano que iba a la palanca: se para en seco a un palmo
  const v = 1 - (1 - tramo(t, P9 - 0.2, c(41.5))) ** 1.6, atras = su(t, alto, alto + 0.3), tz = para ? Math.sin(t * 26) * 0.7 * (1 - tramo(t, alto, alto + 1)) : 0, hx = lerp(330, 288, v) + 12 * atras + tz, hy = lerp(52, 90, v) - 10 * atras;
  T.brazo(R, hx + 34, hy - 32, hx, hy, '#a8ccd4', -1, { codo: [hx + 24, hy - 8], sombra: false });
  // Atom, de este lado de la manguera: llega, mira para arriba y levanta las manos como los demás
  const At = ruta([[c(40.7), 338, 177], [c(41.75), 236, 177]], t, -1); if (t > c(40.7)) atom(At.x, 177, t, { dir: -1, pose: At.anda ? 'camina' : para ? 'brazos' : 'quieto', cara: At.anda ? 'normal' : 'sorpresa' });
};

// ── 10 · tan lejos ──
const halla = c(45.2), parte = c(45.95), paraA = c(47.7), sigue = c(48.42);
const pala = (x, y, ang) => { const q = Math.cos(ang), z = Math.sin(ang); for (const g of [1, 0]) for (let k = 0; k <= 22; k++) { const X = x + q * k, Y = y + z * k; if (g) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pon(X + i, Y + j, K); else pon(X, Y, hex('#c89058')); } for (let k = 21; k <= 31; k++) for (let w = -4; w <= 4; w++) { const m = k > 28 ? 4 - (k - 28) * 1.2 : 4; if (Math.abs(w) > m) continue; pon(x + q * k - z * w, y + z * k + q * w, Math.abs(w) > m - 1 || k === 21 || k === 31 ? K : w < 0 ? hex('#e4ecf4') : hex('#9aa8b8')); } };
const p10 = (t) => {
  const f = t < parte ? 0 : 0.53 * (tramo(t, parte, paraA) * 0.82 + 0.18 * ease(tramo(t, parte, paraA))) + 0.085 * tramo(t, sigue, sigue + 1.5), o = { encuadre: 'norte', ruta: f }, g = T.mapa(R, t, o), [x, y] = g.ruta(f), cava = t < halla;
  if (cava) {
    // cava junto a la ciudad: tres paletadas de tierra por encima del hombro
    const w = (t - P10) * 2.1, u = w % 1, gol = u < 0.45 ? ease(u / 0.45) : 1 - ease((u - 0.45) / 0.55), at = atom(190, 158, t, { dir: 1, pose: 'sostiene', cara: 'normal' });
    pala(at.mano[0] - 6, at.mano[1] - 12 - 8 * (1 - gol), lerp(0.5, 1.15, gol));
    for (let k = 0; k < 12; k++) { const v = u - 0.4 - azar(k, 1) * 0.15; if (v < 0 || v > 0.55) continue; const q = v / 0.55; pon(210 - q * (26 + azar(k, 2) * 24), 158 - Math.sin(q * Math.PI) * (26 + azar(k, 3) * 14), k % 2 ? hex('#8a5a34') : hex('#c89058')); }
  } else if (t < parte) { const at = atom(190, 158, t, { dir: -1, pose: 'brazos', cara: 'triste' }); pala(212, 134, 1.4); }
  else {
    // sube por la línea de puntos con la pala al hombro; se para, se seca la frente … y le toca seguir, más despacio
    const seca = t > paraA && t < sigue, lento = t >= sigue;
    pala(x + 3, y - 9, -0.72 + (seca ? 0 : Math.sin(t * (lento ? 7 : 12)) * 0.06));
    const at = atom(x, y, lento ? sigue + (t - sigue) * 0.6 : t, { dir: -1, pose: seca ? 'saluda' : 'camina', cara: t < paraA ? 'normal' : 'triste' });
    if (t > paraA) for (let k = 0; k < 4; k++) { const u = ((t - paraA) * 1.15 + k * 0.25) % 1, lado = k % 2 ? 1 : -1, X = bi(x + lado * (9 + u * 11)), Y = bi(y - 34 - Math.sin(u * Math.PI) * 7 + u * 16); if (u > 0.92 || (lado > 0 && u > 0.5)) continue; R.rect(X - 1, Y, X + 1, Y + 2, hex('#3a9ad8')); R.rect(X, Y - 1, X, Y + 1, hex('#c8f0ff')); pon(X - 1, Y + 1, BL); }
  }
  // allá arriba, la pared roja que lo espera
  const l = su(t, c(47.8), c(48.3)); if (l > 0) { for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k / 3) % 1; aro(99, 38, 20 + u * 16, 10 + u * 9, ORO, l * (1 - u)); } destello(99, 28, 5 * l * Math.abs(Math.sin(t * 4)), BL); }
};
const efectos = [[0.05, 'lluvia'], [perdido, 'avalancha'], [noche, 'chof'], [caza - 0.2, 'whoosh'], [falla, 'boing'],
  [b(6.3), 'pajaros'], [hoyT, 'brillo'], [b(12.85), 'puerta'], [sale1 + 0.2, 'pasos'], [oreja, 'aviso'], [b(18.9), 'pasos'], [salta, 'tic'], [atrapa, 'palmada'], [suelo2, 'cuelga'],
  [b(23.3), 'pasos'], [frena, 'golpecito'], [choque, 'toc'], [b(25.7), 'publico'], [b(27.55), 'chof'], [P6 + 0.1, 'burbujas'], [clava, 'boom'], [pierde + 0.28, 'chof'], [posa, 'toc'],
  [oido, 'golpecito'], [fondo, 'brillo'], [pasa - 0.35, 'maquina'], [pasa + 0.1, 'boing'], [mete, 'chof'], [encaja, 'cerrojo'], [encaja + 0.15, 'arranque'], [arriba, 'pop'], [alto, 'tapestop'],
  [c(43.85), 'golpecito'], [c(44.35), 'golpecito'], [c(44.85), 'golpecito'], [parte + 0.2, 'pasos'], [paraA + 0.1, 'vapor']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año: (t) => (t < P2 || t >= P10 ? null : t < P7 ? 1520 : t < P8 ? 2026 : 1990) });
''')
