E = {}

# ayudas que comparten las dos escenas (van dentro de cada cuerpo)
AYUDAS = r'''
import { figura, grado, halo } from '/atomo/plato/escenas/mini-chibi.js';
const K = hex('#1a1424'), BL = hex('#ffffff'), ORO = hex('#ffd76a'), bi = Math.round;
const ease = (u) => u * u * (3 - 2 * u);
const mez = (a, b, f) => { let r = 0; for (const s of [0, 8, 16]) r |= (Math.round(((a >>> s) & 255) * (1 - f) + ((b >>> s) & 255) * f) & 255) << s; return (0xff000000 | r) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], tr4 = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const voz = (t) => E.energia(t);
// anda de x0 a x1 entre a y b: [x, ¿anda?]
const paseo = (t, a, b, x0, x1) => { const u = tramo(t, a, b); return [bi(lerp(x0, x1, u)), u > 0 && u < 1]; };
// la sombra de contacto: una elipse tramada pegada a los pies
const sombra = (cx, y, rx = 8, f = 0.42) => { for (let j = -1; j <= 2; j++) for (let i = -rx; i <= rx; i++) { const d = (i / rx) ** 2 + ((j - 0.4) / 2) ** 2; if (d < 1) { const X = bi(cx + i), Y = bi(y + j); if (X >= 0 && X < 320 && Y < 180) R.pset(X, Y, mez(R.pget(X, Y), hex('#0c0e1e'), f * (d > 0.6 ? 0.6 : 1))); } } };
// un personaje con su sombra, y Atom con su capucha (o.cap 0–1: se la pone; sin ella, 1)
const pie = (d, x, y, t, o = {}) => { sombra(x + 7, y, o.rx ?? 8, o.fs); return R.actor(d, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1.5; if (o.sombra !== false) sombra(x, y, bi(7 * s), o.fs); if (o.cap != null && o.cap < 1) { const r = T.AT.atom(R, x, y, t, { ...o, s }); if (o.cap >= 0) T.c_gagVG(R, r.centro[0], r.centro[1] - 6 * s - (1 - o.cap) * 15, t, { pieza: 'capucha', escala: s, dir: o.dir ?? 1, anda: true, manos: [r.mano1, r.mano] }); return r; } return T.j_atomCapucha(R, x, y, t, { ...o, s }); };
// un resplandor tramado que se suma
const brilla = (cx, cy, rx, ry, c, f) => { if (f <= 0) return; for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > tr4(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.62, g * f))); } };
// un destello de cuatro puntas
const destello = (x, y, r, c = BL) => { x = bi(x); y = bi(y); r = bi(r); if (r < 0) return; R.linea(x - r, y, x + r, y, c); R.linea(x, y - r, x, y + r, c); R.pset(x, y, BL); };
// el bocadillo con un símbolo, que sale con un salto
const globo = (x, y, icono, u, c = '#c8303a') => { if (u <= 0) return; const e = u < 1 ? Math.sin(u * 2.2) * 1.1 : 1, h = bi(17 * Math.min(1.1, e)), w = bi(9 * Math.min(1.1, e)); if (h < 5) return; const y0 = bi(y - h), X = bi(x);
  R.rect(X - w + 2, y0, X + w - 2, y - 3, K); R.rect(X - w, y0 + 2, X + w, y - 5, K); R.rect(X - w + 2, y0 + 1, X + w - 2, y - 4, hex('#fbf6e8')); R.rect(X - w + 1, y0 + 2, X + w - 1, y - 5, hex('#fbf6e8')); R.rect(X - w + 2, y - 5, X + w - 2, y - 4, hex('#dcd2bc'));
  R.rect(X - 2, y - 3, X + 2, y - 3, K); R.rect(X - 1, y - 4, X + 1, y - 3, hex('#dcd2bc')); R.rect(X - 1, y - 2, X + 1, y - 2, K); R.pset(X, y - 2, hex('#dcd2bc')); R.pset(X, y - 1, K); if (h >= 15) R.icono(icono, X - (icono === '!' ? 1 : 2), y0 + 4, hex(c), hex('#e8dcc4')); };
// un cuervo que vuela
const cuervo = (x, y, t, k = 0, s = 1) => { x = bi(x); y = bi(y); const a = bi(Math.sin(t * 13 + k) * 3 * s), c = hex('#0e1018'), l = hex('#3a4258'); R.rect(x - 2, y, x + 2 * s, y + s, c); R.linea(x, y, x - 4 * s, y - a, c); R.linea(x, y + 1, x - 4 * s, y - a + 1, c); R.linea(x + 1, y, x + 4 * s, y - a, c); R.linea(x + 1, y + 1, x + 4 * s, y - a + 1, l); R.pset(x + 3 * s, y, hex('#8a8066')); };
'''

E['vg-gancho'] = ('Gancho', '''// VG-GANCHO (frases 1–3), sin cartela. Diez planos (la barra: null, 1408, 1408, 1424, null, null, 1200, 1723, null, 1723):
// 1. LA MINIATURA, viva: el vikingo enorme ya se deshace por abajo delante de la iglesia vacía; en «vanished» se lo lleva
//    el viento y, en «a wedding», la ventana se enciende con las siluetas de dos novios;
// 2. la pradera, 1408: una vecina llama a Atom, él se cala la capucha (le queda grande) y va con todos hacia la puerta;
// 3. dentro, los novios ante el altar y los vecinos de fiesta; GAG 1: la capucha le tapa los ojos, choca con la pila y la
//    saluda; en «cold» la abuela señala los primeros copos en la ventana;
// 4. la carta, 1424: una mano repasa los renglones, que se encienden; los anillos brillan: solo cuentan una boda;
// 5. la puerta en el hielo: las velas del camino se apagan una a una; Atom protege la última y también se apaga;
// 6. el estudio, la maqueta: las dos luces de la costa se apagan, y Atom se queda a oscuras delante;
// 7. la puerta de la granja, 1200: el abuelo, el padre con el pan, la madre en el telar y el niño con su oveja;
// 8. 1723: la silueta de Egede llega bajo la ventana de la iglesia sin tejado, y en «empty» salen volando los cuervos;
// 9. el estudio: Atom coge el farol y la manta, abre la puerta a la noche y nos invita;
// 10. la iglesia en ruinas: Egede mira el mapa y señala lejos; bajo sus pies se encienden las huellas doradas de la boda.''', AYUDAS + r'''
// instantes por palabra: segundos del clip inglés / duración del clip = fracción de la frase
const a = (s) => en('promesa', s / 4.25), b = (s) => en('boda', s / 26.4), c = (s) => en('busca', s / 22.6);
const P2 = b(0), P3 = b(6.92), P4 = b(13.33), P5 = b(19.25), P6 = b(23.15), P7 = c(-0.34), P8 = c(4.2), P9 = c(10.25), P10 = c(16.15);

// ── 1 · la miniatura, viva ──
const van = a(1.16), boda = a(3.75);
const p1 = (t) => {
  const U = t < van ? lerp(0.1, 0.27, ease(tramo(t, 0, van))) : lerp(0.27, 1, tramo(t, van, van + 1.35));
  const luz = lerp(1, 0.5, ease(tramo(t, van + 0.2, van + 1.4))) + 0.5 * ease(tramo(t, boda - 0.5, boda));
  R.recorte(null);
  fondoZoom(R, () => T.iglesia(R, t, { encuadre: 'hielo', luz, nieve: 0.4, aurora: 1 }), { cx: 222, cy: 92, s: 1.6, tinte: '#2a4a7c', f: 0.1, oscuro: 0 });
  halo(R, 262, 98, 70, 60, '#ffb050', 0.5 * luz + 0.12 * tramo(t, boda - 0.3, boda));
  // los novios, dos siluetas que se acercan dentro de la ventana y se dan la mano (solo se pintan sobre la luz)
  const w = ease(tramo(t, boda - 0.9, boda)); if (w > 0) { const S = hex('#4a2016'), S2 = hex('#7a3a1e'), luzP = (x, y) => { const q = R.pget(x, y); return (q & 255) > 170 && ((q >> 8) & 255) > 95; }, ps = (x, y, k) => { x = bi(x); y = bi(y); if (x > 226 && x < 249 && y > 84 && y < 138 && luzP(x, y)) R.pset(x, y, k); };
    const G = lerp(224, 232, w), N = lerp(252, 242, w), bob = Math.sin(t * 3) > 0.3 ? 1 : 0;
    const persona = (cx, y0, ves) => { for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j - 3) < 3.4) ps(cx + i, y0 + j, S); for (let j = 7; j < 30; j++) { const an = ves ? 2.4 + (j - 7) * 0.2 : 3.2 - (j > 16 ? 0.4 : 0); for (let i = -Math.ceil(an); i <= an; i++) if (Math.abs(i) <= an) ps(cx + i, y0 + j, i > an - 1 ? S2 : S); } if (ves) for (const i of [-3, -1, 1, 3]) ps(cx + i, y0 - 1, S2); };
    persona(G, 108 - bob, false); persona(N, 109 - (1 - bob), true); if (w > 0.9) for (let i = 0; i <= N - G; i++) ps(G + i, 121 + (i > 2 && i < N - G - 2 ? 1 : 0), S); }
  T.vaho(R, (r) => grande(r, EL.vikingoVG, 6, 206, t, { dir: 1, sorpresa: true, parpadea: t > 0.62 && t < 0.72 }, 7, { canto: '#eaf6ff', luz: '#ffc070', dirLuz: 1, f: 0.4 }), t, U, { grano: 3 });
  // la ventisca cruza el cuadro por delante, y más cuando se lo lleva
  const ra = 0.45 + 0.55 * tramo(t, van, van + 0.4) * (1 - 0.6 * tramo(t, van + 1.6, van + 2.6));
  for (let k = 0; k < 46 * ra; k++) { const v = 70 + azar(k, 1) * 120, x = ((azar(k, 2) * 360 + t * v) % 360) - 20, y = azar(k, 3) * 176 + Math.sin(t * 1.6 + k) * 5 - 6 * ra, l = v > 140 ? 4 : v > 100 ? 2 : 1; R.linea(bi(x), bi(y), bi(x - l), bi(y + l * 0.3), k % 3 ? hex('#cfe4f2') : BL); }
  grado(R, { cx: 175, cy: 88, rx: 215, ry: 130, desde: 0.66, max: 0.5 });
};

// ── 2 · la pradera, 1408 ──
const p2 = (t) => {
  const o = { encuadre: 'fuera', epoca: '1408' }; T.iglesia(R, t, o);
  const pone = tramo(t, b(0.55), b(1.15)), sale = b(2.3);
  // los que ya van llegando a la puerta
  const [x1, a1] = paseo(t, P2, b(5.4), 176, 84); pie(EL.vecino1VG, x1, 145, t, { dir: -1, anda: a1 });
  const [x2, a2] = paseo(t, P2, b(5.5), 196, 104); pie(EL.vecino4VG, x2, 147, t, { dir: a2 ? -1 : 1, anda: a2, sonrisa: true, habla: Math.sin(t * 7) > 0.3 && t < b(3) });
  // la niña, que corre con un ramo y salta
  const un = tramo(t, b(0.9), b(4.6)), xn = bi(lerp(270, 134, un)), sn = un > 0 && un < 1 ? bi(Math.abs(Math.sin(t * 8)) * 4) : 0, N = pie(EL.ninaVG, xn, 153, t, { dir: -1, anda: un > 0 && un < 1, salto: sn, sostiene: true, sonrisa: true }); T.c_gagVG(R, N.mano[0], N.mano[1], t, { pieza: 'hierba', dir: -1, escala: 0.7 });
  // la vecina que llama a Atom y echa a andar delante de él
  const [xv, av] = paseo(t, b(1.6), b(6.6), 196, 110); pie(EL.vecino2VG, xv, 160, t, { dir: av ? -1 : 1, anda: av, brazos: !av && t > P2 + 0.2 && Math.sin(t * 7) > -0.3, sonrisa: true });
  const [xa, aa] = paseo(t, sale, b(7.0), 238, 168); const f = ease(tramo(t, b(1.15), b(1.35))) * (1 - ease(tramo(t, b(1.75), b(2.1))));
  atom(xa, 169, t, { dir: -1, cap: pone, caida: f * 0.95, pose: pone < 1 ? 'brazos' : aa ? 'camina' : f > 0.3 ? 'brazos' : 'saluda', cara: 'sonrisa' });
  // el abuelo llega por la senda
  const [xg, ag] = paseo(t, P2, b(6.5), 4, 44); pie(EL.ancianoVG, xg, bi(lerp(176, 164, (xg - 4) / 40)), t, { dir: 1, anda: ag });
  T.iglesiaDelante(R, t, o);
};

// ── 3 · dentro, la boda ──
const cae = b(7.7), choca = b(9.0), ve = b(10.75), frio = b(11.2);
const p3 = (t) => {
  const o = { encuadre: 'dentro', epoca: '1408', copos: ease(tramo(t, b(9.7), b(11.6))) }, g = T.iglesia(R, t, o);
  const rie = t > choca + 0.25 && t < ve + 0.6;
  pie(EL.curaVG, 196, 127, t, { dir: -1, habla: t < choca && Math.sin(t * 7) > 0, dedo: t > b(7.2) && t < b(8.6) });
  pie(EL.thorsteinVG, 146, 128, t, { dir: 1, sonrisa: true }); pie(EL.sigridVG, 168, 128, t, { dir: -1, sonrisa: true, sorpresa: false });
  const G = [['vecino3VG', 62, 140, 1], ['vecino2VG', 89, 140, 1], ['vecino4VG', 216, 140, -1], ['ancianaVG', 243, 140, -1], ['vecino1VG', 76, 150, 1], ['vecino6VG', 101, 150, 1], ['vecino5VG', 204, 150, -1], ['remeroVG', 229, 150, -1], ['ninaVG', 115, 160, 1], ['ninoVG', 190, 160, -1], ['ancianoVG', 254, 160, -1]];
  G.forEach(([k, x, y, d], i) => { const nino = k === 'ninaVG' || k === 'ninoVG', mira = rie && (nino || k === 'vecino1VG'), senala = k === 'ancianaVG' && t > frio;
    pie(EL[k], x, y, t, { dir: mira ? -1 : d, sonrisa: mira || i % 3 === 1, dedo: senala || (k === 'ninaVG' && rie && t < choca + 1.1), sorpresa: t > frio + 0.25 && (k === 'vecino5VG' || k === 'vecino4VG'), habla: (k === 'vecino6VG' || (senala && t > frio + 0.2)) && Math.sin(t * 8 + i) > 0, salto: mira && nino ? bi(Math.abs(Math.sin(t * 9)) * 2) : 0 }); });
  // GAG 1: Atom entra saludando, la capucha le cae, choca con la pila y la saluda
  const [xa, aa] = paseo(t, P3, choca, 158, 46), ca = ease(tramo(t, cae, cae + 0.2)) * (1 - ease(tramo(t, ve - 0.2, ve))), gol = t > choca && t < choca + 0.25 ? 2 : 0, vuelta = t > ve + 0.35;
  atom(xa + gol, 177, t, { dir: vuelta ? 1 : -1, caida: ca, pose: aa ? 'camina' : t < ve - 0.3 ? 'saluda' : t < ve + 0.35 ? 'brazos' : 'saluda', cara: t > ve - 0.1 && t < ve + 0.5 ? 'sorpresa' : 'sonrisa' });
  if (t > choca && t < choca + 0.35) for (const [i, j] of [[-6, -6], [-8, 0], [-5, 5]]) R.linea(31 + i, 152 + j, 31 + bi(i * 1.7), 152 + bi(j * 1.7), ORO);
  T.iglesiaDelante(R, t, o);
};

// ── 4 · la carta ──
const p4 = (t) => {
  const o = { encuadre: 'cartas', camara: 'cerca', sellos: 1 }; T.barco(R, t, o); T.barcoDelante(R, t, o);
  // la mano repasa tres renglones; la tinta que ya ha leído se enciende
  const L = [[111, b(13.7), b(15.0), 76, 206], [118, b(15.2), b(16.5), 76, 206], [124, b(16.7), b(17.9), 76, 196]];
  let fx = 262, fy = 150;
  L.forEach(([y, t0, t1, x0, x1], i) => { const u = tramo(t, t0, t1); if (u > 0) { const X = lerp(x0, x1, u), q = 1 - 0.45 * tramo(t, t1 + 0.6, t1 + 1.6);
      for (let yy = y - 3; yy <= y + 2; yy++) for (let x = x0 - 4; x < X; x++) { const p = R.pget(x, yy), l = (p & 255) + ((p >> 8) & 255) + ((p >> 16) & 255); if (l < 420) R.pset(x, yy, mez(p, hex('#d8541e'), 0.85 * q)); else if (((x + yy) & 1) === 0) R.pset(x, yy, mez(p, hex('#ffd060'), 0.35 * q)); }
      fx = X; fy = y; if (i < 2 && t > t1) { const v = ease(tramo(t, t1, L[i + 1][1])); fx = lerp(x1, L[i + 1][3], v); fy = lerp(y, L[i + 1][0], v) - Math.sin(v * Math.PI) * 5; } } });
  // los anillos de la viñeta brillan: solo cuentan una boda
  const br = tramo(t, b(17.6), b(18.1)) * (1 - tramo(t, b(19.0), b(19.5))); brilla(86, 71, 30, 26, ORO, 0.42 * br);
  if (br > 0) for (const [x, y, k] of [[78, 64, 0], [95, 66, 2], [86, 80, 4]]) destello(x, y, 1 + 3 * br * Math.abs(Math.sin(t * 5 + k)), hex('#fff0b0'));
  const ent = ease(tramo(t, P4, b(13.75))), sal = ease(tramo(t, b(18.0), b(18.7))), hx = lerp(lerp(262, fx, ent), 268, sal), hy = lerp(lerp(172, fy, ent), 196, sal);
  if (sal < 1) T.brazo(R, hx + 50, 188 + sal * 20, hx + 14, hy + 7, '#6a4a3a', -1, { codo: [hx + 41, hy + 36] });
};

// ── 5 · las velas del camino ──
const VEL = [[86, 174, b(20.14)], [110, 167, b(20.55)], [133, 160, b(20.96)], [188, 160, b(21.35)], [207, 167, b(21.75)], [226, 174, b(22.25)]];
const vela = (x, y, t, off) => { const on = t < off, q = 1 - tramo(t, off, off + 0.25);
  if (q > 0) { brilla(x, y - 1, 28, 10, hex('#ffb050'), 0.7 * q); brilla(x, y - 15, 17, 17, hex('#ffc870'), 0.6 * q); }
  sombra(x, y, 6, 0.45); R.rect(x - 4, y - 1, x + 4, y + 1, hex('#dceaf4')); R.rect(x - 3, y - 12, x + 3, y, K); R.rect(x - 2, y - 11, x + 2, y - 1, hex('#f0e2c0')); R.rect(x + 1, y - 11, x + 2, y - 1, hex('#c0a880')); R.rect(x - 2, y - 11, x - 1, y - 10, BL); R.rect(x - 2, y - 8, x - 2, y - 5, BL); R.rect(x, y - 14, x, y - 12, K);
  if (q > 0) { const f = Math.sin(t * 11 + x) * 1.1, h = bi(9 * q + Math.sin(t * 9 + x)); for (let j = 0; j < h; j++) { const v = j / h, w = v < 0.15 ? 1 : v < 0.55 ? 2 : v < 0.8 ? 1 : 0, X = bi(x + f * v); R.rect(X - w, y - 14 - j, X + w, y - 14 - j, v < 0.6 ? hex('#ffb040') : hex('#ff8a30')); if (w > 1) R.rect(X - 1, y - 14 - j, X + 1, y - 14 - j, hex('#fff2b0')); } }
  else if (t < off + 1.6) { const u = (t - off) / 1.6; for (let k = 0; k < 12; k++) { const j = k * 2 + u * 10, X = bi(x + Math.sin(t * 4 + k * 0.7) * (1 + k * 0.3) + u * 6); if (azar(k, x) > u * 0.8) R.rect(X, bi(y - 15 - j), X + 1, bi(y - 14 - j), hex(k % 2 ? '#c4d4e4' : '#98acc4')); } } };
const p5 = (t) => {
  const fin = b(22.25), luz = 1 - 0.18 * VEL.filter((v) => t > v[2]).length * 0.8 - 0.14 * ease(tramo(t, fin, fin + 0.5));
  T.iglesia(R, t, { encuadre: 'hielo', camara: 'cerca', luz: Math.max(0.03, luz), nieve: 0.8 });
  for (const v of VEL.slice(1, 5)) vela(...[v[0], v[1], t, v[2]]);
  vela(VEL[0][0], VEL[0][1], t, VEL[0][2]);
  // Atom corre a proteger la última con las manos
  const corre = b(20.7), llega = b(21.7), [xa, aa] = paseo(t, corre, llega, 284, 252), tr = t > fin + 0.1;
  atom(xa, 173, t, { dir: -1, pose: aa ? 'camina' : t < corre ? 'senala' : tr ? 'quieto' : 'sostiene', cara: tr ? 'triste' : t > b(20.2) ? 'sorpresa' : 'normal' });
  vela(VEL[5][0], VEL[5][1], t, VEL[5][2]);
};

// ── 6 · las dos luces ──
const SIN = ['cerebro', 'reloj', 'cesta', 'lupa'];
const p6 = (t) => {
  const l1 = 1 - tramo(t, b(24.34), b(24.6)), l2 = 1 - tramo(t, b(25.45), b(25.75)), osc = ease(tramo(t, b(24.34), b(26.0)));
  const o = { camara: 'mesa', sin: SIN, lampara: 1 - 0.75 * osc }; T.estudio(R, t, o);
  const m = T.c_groenlandia(R, 112, 170, t, { escala: 1.8, luces: { oeste: l1 * (t > b(24.1) ? 0.6 + 0.4 * Math.sin(t * 40) : 1), este: l2 * (t > b(25.2) ? 0.6 + 0.4 * Math.sin(t * 40) : 1) } });
  if (osc > 0) { const B = R.buf, N = hex('#0a1024'); for (let i = 0; i < 57600; i++) B[i] = mez(B[i], N, 0.4 * osc); }
  for (const [q, p, t0] of [[l1, m.oeste, b(24.6)], [l2, m.este, b(25.75)]]) { if (q > 0) brilla(p[0], p[1] - 2, 15, 13, hex('#ffc060'), 0.45 * q); else if (t < t0 + 1) for (let k = 0; k < 6; k++) R.pset(bi(p[0] + Math.sin(t * 5 + k) * 2), bi(p[1] - 6 - k * 2 - (t - t0) * 8), hex('#a8b8cc')); }
  const s1 = t > b(24.45), s2 = t > b(25.6), xa = bi(lerp(252, 236, ease(tramo(t, b(24.7), b(25.3)))));
  atom(xa, 172, t, { s: 2, dir: -1, pose: s2 ? 'piensa' : t > b(24.7) && t < b(25.3) ? 'camina' : s1 ? 'brazos' : 'senala', cara: s2 ? 'triste' : s1 ? 'sorpresa' : 'normal', habla: s1 ? 0 : voz(t) });
  T.estudioDelante(R, t, o);
};

// ── 7 · tres generaciones en la puerta ──
const p7 = (t) => {
  const o = { encuadre: 'granja', camara: 'cerca', teje: 0.35 + 0.4 * tramo(t, P7, P8) }; T.fiordo(R, t, o);
  // la madre teje: la mano sube y baja con la lanzadera
  const hy = 128 + Math.sin(t * 6) * 5, M = pie(EL.colonaVG, 198, 158, t, { dir: 1, sostiene: [222, hy], sonrisa: true }); R.rect(bi(M.mano[0]), bi(M.mano[1]) - 1, bi(M.mano[0]) + 5, bi(M.mano[1]), hex('#e8d0a0'));
  // el padre sale con el pan
  const [xp, ap] = paseo(t, P7 + 0.1, c(1.1), 137, 126), da = t > c(2.55), D = pie(EL.vecino1VG, xp, bi(lerp(152, 158, tramo(t, P7 + 0.1, c(1.1)))), t, { dir: 1, anda: ap, sostiene: true, sonrisa: true, habla: !da && !ap && Math.sin(t * 8) > 0 });
  // el abuelo, junto al banco, que se ríe con el bastón
  pie(EL.ancianoVG, 98, 160, t, { dir: 1, sonrisa: true, habla: t > c(0.8) && Math.sin(t * 7) > 0.2, dedo: t > c(2.7) });
  // el niño llega corriendo con su oveja detrás, y el pan pasa a su mano
  const [xn, an] = paseo(t, P7, c(2.2), 262, 156), Ni = pie(EL.ninoVG, xn, 167, t, { dir: -1, anda: an, sostiene: da ? true : [xn - 6, 150], sonrisa: true, salto: da && t < c(3.3) ? bi(Math.abs(Math.sin((t - c(2.55)) * 7)) * 4) : 0 });
  const uo = tramo(t, P7 + 0.2, c(3.2)), tope = t > c(3.2) ? bi(Math.abs(Math.sin((t - c(3.2)) * 6)) * 3) : 0; T.c_oveja(R, bi(lerp(300, 184, uo)) - tope, 169, t, { dir: -1, anda: uo > 0 && uo < 1, bala: t > c(3.2) });
  const pan = (x, y) => { x = bi(x); y = bi(y); R.rect(x - 4, y - 4, x + 4, y + 1, K); R.rect(x - 3, y - 3, x + 3, y, hex('#c88a44')); R.rect(x - 3, y - 3, x + 2, y - 2, hex('#e8b46a')); R.pset(x - 1, y - 1, hex('#8a5424')); R.pset(x + 2, y - 1, hex('#8a5424')); };
  const v = ease(tramo(t, c(2.35), c(2.55))); pan(lerp(D.mano[0], Ni.mano[0], v), lerp(D.mano[1], Ni.mano[1], v));
  T.fiordoDelante(R, t, o);
};

// ── 8 · la silueta de Egede bajo la ventana ──
const silueta = (f, u, c1 = '#0c1018') => { const A = R.buf.slice(); f(); const B = R.buf, N = hex(c1); for (let i = 0; i < 57600; i++) if (B[i] !== A[i]) { const cie = i > 319 && i < 57599 && (B[i - 320] === A[i - 320] || B[i + 1] === A[i + 1]); B[i] = cie ? hex('#a8b8c8') : mez(B[i], N, (B[i] & 255) + ((B[i] >> 8) & 255) + ((B[i] >> 16) & 255) > 640 ? u * 0.5 : u); } };
const vacia = c(8.55);
const p8 = (t) => {
  const o = { encuadre: 'fuera', camara: 'cerca', epoca: '1723' }; T.iglesia(R, t, o);
  // los cuervos salen por la ventana cuando se asoma
  for (let k = 0; k < 6; k++) { const u = tramo(t, vacia + k * 0.09, vacia + 1.7 + k * 0.12); if (u > 0 && u < 1) { const d = k % 2 ? 1 : -1; cuervo(138 + d * u * (60 + k * 22), 104 - u * (64 + (k * 17) % 40) + Math.sin(u * 7 + k) * 6, t, k * 2, u > 0.25 ? 2 : 1); } }
  const [xe, ae] = paseo(t, P8, c(6.7), -14, 100), aso = ease(tramo(t, c(8.0), c(8.4))), sus = t > vacia + 0.1;
  sombra(xe + 7 + aso * 8, 160, 9, 0.5);
  silueta(() => { const q = R.actor(EL.egedeVG, xe + bi(aso * 8) - (sus ? bi(ease(tramo(t, vacia, vacia + 0.3)) * 6) : 0), 160, t, { dir: t > c(6.8) && t < c(7.35) ? -1 : 1, anda: ae, dedo: t > c(7.0) && t < c(7.8), sorpresa: sus }), [cx, cy] = q.cabeza; R.rect(bi(cx) - 10, bi(cy), bi(cx) + 10, bi(cy) + 1, K); R.rect(bi(cx) - 5, bi(cy) - 4, bi(cx) + 5, bi(cy), K); }, 0.93);
  // hojas y briznas que cruzan con el viento
  for (let k = 0; k < 9; k++) { const x = ((azar(k, 5) * 340 + t * (50 + k * 6)) % 340) - 10, y = 138 + azar(k, 6) * 34 + Math.sin(t * 5 + k) * 4; R.pset(bi(x), bi(y), hex('#b8a868')); R.pset(bi(x) + 1, bi(y) - (Math.sin(t * 12 + k) > 0 ? 1 : 0), hex('#8a7a44')); }
  T.iglesiaDelante(R, t, o);
};

// ── 9 · ven conmigo ──
const manta = (x, y) => { x = bi(x); y = bi(y); R.rect(x - 8, y - 6, x + 8, y + 1, K); for (let i = -7; i <= 7; i++) for (let j = -5; j <= 0; j++) R.pset(x + i, y + j, hex((i + 8) % 5 < 2 ? (j < -3 ? '#e8d8b0' : '#c8b488') : j < -3 ? '#d86a4a' : '#a8402c')); R.rect(x - 8, y - 4, x - 6, y - 1, hex('#8a3020')); R.pset(x - 7, y - 3, hex('#e8d8b0')); };
// la pizarra, con lo que se va a contar en tiza: la iglesia, el barco, los anillos y la pregunta
const tiza = (R2, t2) => { const W = hex('#c4d4c6'), A2 = hex('#e8c878'), l = (...p) => { for (let i = 0; i + 3 < p.length; i += 2) R2.linea(p[i], p[i + 1], p[i + 2], p[i + 3], W); };
  l(122, 84, 122, 66, 133, 54, 144, 66, 144, 84, 122, 84); l(133, 54, 160, 54, 171, 66, 171, 84, 144, 84); l(130, 84, 130, 74, 136, 74, 136, 84); l(152, 78, 152, 70, 158, 70, 158, 78, 152, 78);
  l(178, 62, 182, 68, 196, 68, 200, 60); l(189, 68, 189, 44); l(181, 47, 198, 47, 196, 60, 183, 60, 181, 47); for (let x = 176; x < 201; x++) R2.pset(x, bi(72 + Math.sin(x * 0.8 + t2 * 2)), W);
  for (let k = 0; k < 40; k++) { const q = k / 40 * 6.283; R2.pset(bi(145 + Math.cos(q) * 5), bi(42 + Math.sin(q) * 5), A2); R2.pset(bi(152 + Math.cos(q) * 5), bi(42 + Math.sin(q) * 5), A2); }
  l(177, 88, 184, 77, 188, 83, 192, 79, 199, 88, 177, 88); l(184, 77, 185, 88); };
const coge = c(10.95), abre = c(12.75);
const p9 = (t) => {
  const o = { camara: 'general', pizarra: tiza }; T.estudio(R, t, o);
  // la puerta se abre a la noche: el cielo con aurora, la nieve y el monte (recortado al hueco)
  const u = ease(tramo(t, abre, abre + 0.5)); if (u > 0) { const x0 = bi(lerp(38, 13, u)); R.recorte([x0, 72, 38, 126]);
    for (let y = 72; y <= 126; y++) for (let x = x0; x <= 38; x++) { const e = Math.sin(x * 0.3 + t * 0.7) * 4, au = Math.max(0, 1 - Math.abs(y - 88 - e) / 9), mo = 108 - Math.abs(((x * 0.7 + 3) % 16) - 8) * 1.1; let k = y > 118 + Math.sin(x * 0.4) ? hex((x + y) % 5 ? '#c4d8e8' : '#94b0cc') : y > mo ? hex(y < mo + 3 ? '#dceaf4' : '#4a6488') : hex(y > 98 ? '#26406a' : '#14244a'); if (y < mo && au * 0.8 > tr4(x, y)) k = hex('#4ac890'); R.pset(x, y, k); }
    for (let k = 0; k < 14; k++) R.pset(bi(13 + (azar(k, 7) * 26 + t * 7) % 26), bi(72 + (azar(k, 8) * 54 + t * (12 + k)) % 54), BL);
    R.recorte(null); R.rect(x0 - 5, 71, x0 - 1, 127, K); R.rect(x0 - 4, 72, x0 - 2, 126, hex('#5c3420')); R.rect(x0 - 4, 72, x0 - 4, 126, hex('#8a5432'));
    // la luz fría de la noche y los copos que entran al suelo
    brilla(40, 134, 50 * u, 13, hex('#a8d0f0'), 0.5 * u); for (let k = 0; k < 16; k++) { const v = (t * 0.5 + azar(k, 9)) % 1; if (u > 0.5) R.pset(bi(34 + v * 62), bi(82 + azar(k, 10) * 34 + v * 22 + Math.sin(t * 3 + k) * 2), hex('#e8f4ff')); } }
  const [x1, a1] = paseo(t, P9 + 0.15, coge, 236, 216), [x2, a2] = paseo(t, coge + 0.45, abre - 0.05, 0, -128), xa = x1 + x2, tiene = t > coge + 0.1, gira = t > c(13.6);
  const gu = t > c(14.7) && t < c(15.5);
  if (!tiene) { sombra(196, 160, 7); T.c_gagVG(R, 196, 160, t, { pieza: 'farol' }); sombra(178, 161, 9); manta(178, 160); }
  const an = a1 || a2; if (tiene) manta(xa + (gira ? 17 : 15), 156 - (an ? bi(Math.abs(Math.sin(t * 9))) : 0));
  const r = atom(xa, 162, t, { dir: gira ? 1 : -1, pose: an ? 'camina' : gira ? 'saluda' : tiene && t < abre + 0.4 && t > abre - 0.1 ? 'senala' : 'sostiene', cara: gu ? 'guino' : gira || t < coge ? 'sonrisa' : 'normal', habla: gira && !gu ? voz(t) : 0, extra: gira });
  if (tiene) { const pf = gira ? r.mano1 : r.mano; brilla(pf[0], pf[1] + 8, 26, 22, hex('#ffc060'), 0.4); T.c_gagVG(R, bi(pf[0]) + (gira ? -3 : -2), Math.min(bi(pf[1]), 145), t, { pieza: 'farol', mano: true }); }
  T.estudioDelante(R, t, o);
};

// ── 10 · justo debajo de sus pies ──
// tres hileras de pasos que vienen de la puerta y el corro del baile alrededor de los novios: [x, y, escala, ángulo en el suelo]
const PISADAS = []; { const AP = 0.5, pon = (x, y, an, n) => { const e = lerp(0.62, 1.25, (y - 118) / 56), l = (n % 2 ? 3.4 : -3.4) * e; PISADAS.push([x - Math.sin(an) * l, y + Math.cos(an) * l * AP, e, an]); };
  const hilera = (...P) => { let d = 4, n = 0; for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], L = Math.hypot(x1 - x0, (y1 - y0) / AP), an = Math.atan2((y1 - y0) / AP, x1 - x0); for (; d < L; d += lerp(9, 17, (lerp(y0, y1, d / L) - 118) / 56)) pon(lerp(x0, x1, d / L), lerp(y0, y1, d / L), an, n++); d -= L; } };
  hilera([161, 120], [161, 146]); hilera([154, 126], [118, 135], [88, 150], [60, 172]); hilera([168, 126], [204, 134], [238, 147], [272, 166]); for (let k = 0; k < 14; k++) { const q = k / 14 * 6.283 + 0.2; pon(161 + Math.cos(q) * 47, 158 + Math.sin(q) * 14, Math.atan2(Math.cos(q) * 14 / AP, -Math.sin(q) * 47), k); } }
const huella = (x, y, e, an, q, f) => { const S = hex('#3a5a24'), G = f > 0.5 ? hex('#fff4b8') : hex('#ffd04a'), G2 = hex('#f0a020'), co = Math.cos(an), se = Math.sin(an), W = Math.ceil(8 * e);
  for (let j = -W; j <= W; j++) for (let i = -W; i <= W; i++) { const u = (i * co + j / 0.5 * se) / e, v = (-i * se + j / 0.5 * co) / e, a1 = Math.hypot((u - 2.2) / 3.5, v / 2.1), a2 = Math.hypot((u + 4) / 1.8, v / 1.7), m = Math.min(a1, a2), X = bi(x + i), Y = bi(y + j); if (X < 1 || X > 318 || Y > 178 || q <= tr4(X, Y)) continue; if (m <= 1) R.pset(X, Y, v > 0.9 ? G2 : G); else if (m <= 1.35) R.pset(X, Y, mez(R.pget(X, Y), S, 0.75)); } };
const pies = c(18.75), brillan = c(20.1);
const p10 = (t) => {
  const o = { encuadre: 'dentro', camara: 'cerca', epoca: 'ruina' }; T.iglesia(R, t, o);
  // las huellas de los invitados: se encienden en parejas, desde los pies de Egede hacia fuera
  const fu = tramo(t, brillan, brillan + 0.5);
  PISADAS.forEach(([x, y, e, an]) => { const d = Math.hypot(x - 161, (y - 158) * 1.6) / 120, q = tramo(t, pies + d * 1.3, pies + d * 1.3 + 0.35); if (q <= 0) return; brilla(x, y, 10 * e, 6 * e, hex('#ffc040'), (0.3 + 0.35 * fu) * q); });
  PISADAS.forEach(([x, y, e, an]) => { const d = Math.hypot(x - 161, (y - 158) * 1.6) / 120, q = tramo(t, pies + d * 1.3, pies + d * 1.3 + 0.35); if (q > 0) huella(x, y, e, an, q, Math.max(0, Math.sin(t * 3 - d * 5)) * fu); });
  if (t > pies) for (let k = 0; k < 26; k++) { const [x, y] = PISADAS[k % PISADAS.length], v = (t * (0.35 + azar(k, 3) * 0.3) + azar(k, 4)) % 1, vis = tramo(t, pies + 0.6, pies + 1.6); if (azar(k, 5) < vis) { const X = bi(x + 3 + Math.sin(t * 2 + k) * 4), Y = bi(y - v * 26); if (((k + bi(t * 6)) % 4) > 0) R.pset(X, Y, v < 0.5 ? hex('#ffe48a') : hex('#e8a030')); } }
  // Egede entra por la puerta, despliega el mapa, mira y señala lejos
  const [ue, ae] = [tramo(t, P10, c(18.3)), t < c(18.3)], y = bi(lerp(121, 158, ue)), mira = t > c(18.5), senala = t > c(20.95);
  if (t > pies) brilla(161, 158, 26, 9, hex('#ffd060'), 0.5 * tramo(t, pies, pies + 0.6) + 0.3 * fu);
  const Eg = pie(EL.egedeVG, 153, y, t, { dir: senala || (mira && Math.floor((t - c(18.5)) / 0.9) % 2 === 0) || !mira ? 1 : -1, anda: ae, tocado: 'capotain', sostiene: !senala, dedo: senala, habla: senala && Math.sin(t * 8) > 0 });
  const ab = ease(tramo(t, c(17.6), c(18.4))); if (!senala) T.c_gagVG(R, bi(Eg.mano[0]) + bi((Eg.mano[0] < 160 ? -5 : 5) * ab), bi(Eg.mano[1]) + bi(lerp(3, 11, ab)), t, { pieza: 'mapa', escala: 0.6, abierto: ab, dir: 1 });
  // Atom lo sigue con el farol, ve las huellas y se queda con la boca abierta
  const [xa, aa] = paseo(t, c(16.4), c(18.6), 292, 236), vio = t > pies + 0.7;
  const A = atom(xa, 169, t, { dir: -1, pose: aa ? 'camina' : vio && t > c(21.3) ? 'brazos' : 'sostiene', cara: vio ? 'sorpresa' : 'normal' }); if (!(vio && t > c(21.3))) { brilla(A.mano[0] - 2, A.mano[1] + 8, 24, 18, hex('#ffc060'), 0.4); T.c_gagVG(R, bi(A.mano[0]) - 2, Math.min(bi(A.mano[1]), 152), t, { pieza: 'farol', mano: true }); } else { sombra(xa - 20, 170, 6); T.c_gagVG(R, xa - 20, 170, t, { pieza: 'farol' }); }
  T.iglesiaDelante(R, t, o);
};
const año = (t) => t < P2 ? null : t < P4 ? 1408 : t < P5 ? 1424 : t < P7 ? null : t < P8 ? 1200 : t < P9 ? 1723 : t < P10 ? null : 1723;
const efectos = [[0.1, 'viento'], [van, 'rafaga'], [boda, 'campana'], [b(0.75), 'pop'], [b(2.4), 'pasos'], [b(5.4), 'aldea'], [cae, 'pop'], [choca, 'toc'], [frio, 'viento'], [b(13.8), 'papel'], [b(17.7), 'brillo'],
  [VEL[0][2], 'viento'], [VEL[3][2], 'vapor'], [VEL[5][2], 'vapor'], [b(24.4), 'interruptor'], [b(25.6), 'interruptor'], [c(0.3), 'pasos'], [c(4.4), 'viento'], [vacia, 'pajaros'],
  [coge, 'golpecito'], [coge + 0.6, 'pasos'], [abre, 'puerta'], [c(16.5), 'pasos'], [c(17.7), 'papel'], [brillan, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año });
'''.replace("const van = a(1.16)", "const van = a(1.16)"))

E['vg-gancho'] = (E['vg-gancho'][0], E['vg-gancho'][1], "import { fondoZoom, grande } from '/atomo/plato/escenas/mini-grande.js';\n" + E['vg-gancho'][2])

E['vg-erik'] = ('Erik el Rojo', '''// VG-ERIK (frases 4–5), cartela «985». Diez planos (la barra: 982, 982, 982, 985, 985, 985, 985, 1000, null, 1729):
// 1. el salón de Islandia: los vecinos le señalan la puerta y Erik recoge su manta y se va;
// 2. el barco: Erik mira por última vez a Islandia, que se encoge, y se agarra al timón; Atom, mareado en la borda;
// 3. la proa entre dos paredes de hielo, que se abren como un telón: hierba al fondo;
// 4. GAG 2: Erik enseña un puñado de hierba como un tesoro y tapa con el pie el trozo de hielo; Atom lo ve todo;
// 5. la playa: suben familias por la pasarela; la vaca no quiere, Atom la empuja y se cae de bruces;
// 6. la cubierta en mar gruesa (crónica): la familia arropada, y una oveja se come la punta de la capucha de Atom;
// 7. la flota desde el acantilado (crónica): once barcos se borran en la niebla y a Atom se le cae la mano;
// 8. la granja, hacia 1000: levantan un muro de turba, tepe a tepe;
// 9. el estudio, la maqueta: se enciende la luz de arriba y luego la de abajo; Atom señala la segunda y guiña;
// 10. siglos después, 1729: los hombres suben por el hielo, miran desde arriba y no hay nadie: los engañó un nombre.''', AYUDAS + r'''
const a = (s) => en('erik', s / 18.72), b = (s) => en('barcos', s / 24.48);
const P2 = a(3.65), P3 = a(8.0), P4 = a(12.15), P5 = b(-0.45), P6 = b(3.8), P7 = b(8.4), P8 = b(12.2), P9 = b(16.0), P10 = b(20.95);
// el fardo de lana de Erik
const fardo = (x, y) => { x = bi(x); y = bi(y); R.rect(x - 7, y - 8, x + 7, y, K); R.rect(x - 8, y - 6, x + 8, y - 2, K); for (let i = -7; i <= 7; i++) for (let j = -7; j <= -1; j++) if (Math.abs(i) < 7 || (j > -6 && j < -2)) R.pset(x + i, y + j, hex(i % 4 === 0 ? '#5e2418' : j < -5 ? '#d8785a' : j < -2 ? '#b0482e' : '#8a3420')); R.linea(x - 3, y - 8, x - 3, y - 1, hex('#e8d8b0')); R.linea(x + 3, y - 8, x + 3, y - 1, hex('#e8d8b0')); };

// ── 1 · ya no lo quieren ──
const p1 = (t) => {
  const o = { encuadre: 'verde', camara: 'cerca' }; T.fiordo(R, t, o);
  const echa = a(1.1), coge = a(1.75), va = a(2.05);
  // Erik: explica, se encoge, recoge su fardo y va a la puerta
  const [x, an] = paseo(t, va, P2 + 0.2, 112, 42), y = bi(lerp(156, 146, tramo(t, va, P2 + 0.2))), lleva = t > coge + 0.15;
  if (!lleva) { sombra(101, 157, 9); fardo(101, 157); }
  const r = pie(EL.erikVG, x, y, t, { dir: t > coge - 0.2 ? -1 : 1, anda: an, triste: t > echa + 0.3, habla: t < echa && Math.sin(t * 8) > 0, brazos: t < echa - 0.2 && t > 1.5, sostiene: lleva || (t > coge - 0.2) ? true : null }); if (lleva) fardo(r.mano[0], r.mano[1] + 5);
  // los vecinos dan un paso hacia él y le señalan la puerta
  const [d1] = paseo(t, echa, echa + 0.5, 0, -8);
  [['islandes1VG', 188], ['islandesa2VG', 212], ['islandes3VG', 236]].forEach(([k, xv], i) => { const m = t > echa + i * 0.22; pie(EL[k], xv + d1, 156 + (i % 2) * 2, t, { dir: -1, anda: t > echa && t < echa + 0.5, enfado: true, dedo: m, habla: !m ? Math.sin(t * 6 + i * 2) > 0.4 : i === 0 && Math.sin(t * 9) > 0 }); });
  globo(188, 126, '!', tramo(t, echa + 0.1, echa + 0.35) * (1 - tramo(t, a(2.9), a(3.0))));
  T.fiordoDelante(R, t, o);
};

// ── 2 · Islandia se encoge ──
const p2 = (t) => {
  const o = { encuadre: 'cabo', lejos: ease(tramo(t, P2, P3)) }, g = T.fiordo(R, t, o);
  const vira = a(6.2), tim = t > vira + 0.2;
  R.actor(EL.erikVG, 88, g.en(90), t, { dir: t < vira ? -1 : 1, triste: t < vira, sostiene: tim ? g.cana : null, dedo: t > a(4.3) && t < a(5.1) });
  // un marinero que tira de la escota: se echa atrás y vuelve
  const ti = Math.sin(t * 2.6), xm = 128 + bi(ti * 2), M = R.actor(EL.remero2VG, xm, g.en(xm), t, { dir: -1, sostiene: [xm - 4, g.en(xm) - 16] }); R.linea(bi(M.mano[0]), bi(M.mano[1]), 106, 84, hex('#c8a870'));
  // Atom mareado: se tambalea, verdoso, y en cada ola se asoma por la borda
  const ola = Math.sin(t * 2.2), as = t > a(6.6) && t < a(7.5) ? 1 : 0, xa = 188 + bi(ola * 2) + as * 4, ya = g.en(188) + as * 5, A0 = R.buf.slice();
  const A = atom(xa, ya, t, { dir: 1, sombra: false, pose: as ? 'sostiene' : 'piensa', cara: 'triste' }), B = R.buf;
  for (let i = 0; i < 57600; i++) if (B[i] !== A0[i]) { const r = B[i] & 255, gg = (B[i] >> 8) & 255, bb = (B[i] >> 16) & 255; if (r > 200 && gg > 150 && bb < 120) B[i] = mez(B[i], hex('#8cc850'), 0.6); }
  for (let k = 0; k < 3; k++) { const q = t * 3.4 + k * 2.1, X = bi(A.centro[0] + Math.cos(q) * 13), Y = bi(A.centro[1] - 14 + Math.sin(q) * 3); R.pset(X, Y, ORO); R.pset(X + 1, Y, ORO); R.pset(X - 1, Y, ORO); R.pset(X, Y - 1, ORO); R.pset(X, Y + 1, ORO); }
  T.fiordoDelante(R, t, o);
};

// ── 3 · el telón de hielo ──
const hierba = a(10.34);
const p3 = (t) => {
  const o = { encuadre: 'cabo', camara: 'cerca', abre: ease(tramo(t, a(8.3), a(10.6))) }, g = T.fiordo(R, t, o), y = g.en ? g.en(130) : g.suelo;
  const ve = t > hierba - 0.3; pie(EL.erikVG, 126, y, t, { dir: 1, sorpresa: ve && t < hierba + 0.7, brazos: t > hierba + 0.7, dedo: ve && t < hierba + 0.7, sonrisa: t > hierba + 0.7, salto: t > hierba + 0.7 && t < hierba + 1.5 ? bi(Math.abs(Math.sin((t - hierba) * 8)) * 4) : 0 });
  const [xa, aa] = paseo(t, P3 + 0.3, a(9.4), 218, 188); atom(xa, y + 3, t, { dir: -1, pose: aa ? 'camina' : ve ? 'brazos' : 'quieto', cara: ve ? 'sorpresa' : 'normal' });
  T.fiordoDelante(R, t, o);
};

// ── 4 · el puñado de hierba ──
const nombra = a(12.72), pisa = a(13.7);
const p4 = (t) => {
  const o = { encuadre: 'verde', hielo: false }; T.fiordo(R, t, o); sombra(206, 155, 13); T.c_gagVG(R, 206, 156, t, { pieza: 'hielito', escala: 1.5 }); if (t < pisa) destello(211, 146, 1.5 + 2 * Math.abs(Math.sin(t * 4)));
  // los vecinos se acercan, encantados
  const [d, an] = paseo(t, a(14.3), a(16.6), 0, 44), mar = t > a(16.3);
  pie(EL.islandes3VG, 74 + d, 153, t, { dir: 1, anda: an, sorpresa: !mar && t > nombra + 0.4, sonrisa: mar, habla: mar && Math.sin(t * 7) > 0 });
  pie(EL.islandes1VG, 96 + d, 157, t, { dir: 1, anda: an, sorpresa: t > nombra + 0.2 && t < a(15), sonrisa: true, brazos: t > a(17.6) });
  pie(EL.islandesa2VG, 118 + d, 154, t, { dir: 1, anda: an, sorpresa: t > nombra && t < a(14.6), sonrisa: true, dedo: t > a(16.8) });
  // Erik: levanta la hierba como un tesoro y pone el pie encima del hielo
  const [x, ae] = paseo(t, pisa, pisa + 0.35, 220, 200), sube = ease(tramo(t, nombra - 0.2, nombra + 0.15)), agit = t > a(16.2) ? bi(Math.sin(t * 7) * 2) : 0;
  { const cx = x - 7, cy = 130 - sube * 8 + agit - 11; brilla(cx, cy, 30, 25, hex('#fff2a8'), 0.95 * sube); if (sube > 0) for (let k = 0; k < 12; k++) { const q = k / 12 * 6.283 + t * 0.5, l0 = 17, l1 = 17 + (k % 2 ? 5 : 9) * sube * (0.8 + 0.2 * Math.sin(t * 6 + k)); R.linea(bi(cx + Math.cos(q) * l0), bi(cy + Math.sin(q) * l0), bi(cx + Math.cos(q) * l1), bi(cy + Math.sin(q) * l1), hex(k % 2 ? '#fff6c8' : '#ffd84a')); } }
  const r = pie(EL.erikVG, x, 154, t, { dir: -1, anda: ae, sostiene: [x - 8, 138 - sube * 8 + agit], sonrisa: true, habla: t > a(14.4) && t < a(17.6) && Math.sin(t * 9) > 0 });
  T.c_gagVG(R, bi(r.mano[0]), bi(r.mano[1]), t, { pieza: 'hierba', escala: 1.5, dir: -1 });
  if (sube > 0.9) for (let k = 0; k < 3; k++) { const q = (t * 0.9 + k / 3) % 1; destello(r.mano[0] + [-13, 10, -3][k], r.mano[1] + [-10, -14, -25][k], Math.sin(q * Math.PI) * 3, hex('#fff6c0')); }
  // Atom, detrás, ve el hielo, lo señala, y Erik le hace que no
  const ve = t > pisa + 0.5, [xa, aa] = paseo(t, pisa + 0.1, pisa + 0.5, 254, 240); atom(xa, 164, t, { dir: -1, pose: aa ? 'camina' : ve && t < a(16.4) ? 'senala' : t > a(16.4) ? 'piensa' : 'quieto', cara: ve && t < a(16.4) ? 'sorpresa' : t > a(17.4) ? 'guino' : 'normal' });
  globo(240, 128, '?', tramo(t, pisa + 0.6, pisa + 0.85) * (1 - tramo(t, a(16.2), a(16.3))));
  T.fiordoDelante(R, t, o);
};

// ── 5 · embarcan ──
const empuja = b(1.5), arranca = b(2.75);
// de bruces: se dibuja de pie, se recoge y se vuelca un cuarto de vuelta exacto hacia la izquierda (el píxel queda limpio)
const deBruces = (x, y, dib) => { const B = R.buf, A = B.slice(); dib(); const L = []; for (let j = Math.max(0, y - 60); j < 180; j++) for (let i = Math.max(0, x - 40); i < Math.min(320, x + 40); i++) { const k = j * 320 + i; if (B[k] !== A[k]) L.push([i - x, j - y, B[k]]); } B.set(A); let m = 0; for (const q of L) m = Math.max(m, -q[0]);
  for (const [dx, dy, c] of L) { const X = x + dy, Y = y - dx - m; if (X >= 0 && X < 320 && Y >= 0 && Y < 180) B[Y * 320 + X] = c; } };
const p5 = (t) => {
  const o = { encuadre: 'playa' }; T.barco(R, t, o);
  const ram = (u) => [lerp(150, 90, u), lerp(156, 128, u)];
  // Erik los llama desde cubierta
  R.actor(EL.erikVG, 50, 128, t, { dir: 1, brazos: Math.sin(t * 5) > -0.2, sonrisa: true, habla: Math.sin(t * 8) > 0 }); R.actor(EL.remeroVG, 16, 128, t, { dir: 1, dedo: t > b(1.4) });
  T.barcoDelante(R, t, o);
  // por la pasarela, la familia
  [['colonaVG', 0.42, 'pan'], ['colonoNinoVG', 0.12, null]].forEach(([k, u0, ces]) => { const u = Math.min(0.9, u0 + tramo(t, P5, P6) * 0.55), [cx, cy] = ram(u); const q = R.actor(EL[k], bi(cx - 7), bi(cy), t, { dir: -1, anda: u < 0.9, sostiene: !!ces, sonrisa: true }); if (ces) T.c_gagVG(R, bi(q.mano[0]), bi(q.mano[1]) + 8, t, { pieza: 'cesta', con: 'pan', escala: 0.8 }); });
  // la vaca no quiere: el hombre tira, Atom empuja, y de pronto echa a andar
  const v = ease(tramo(t, arranca, P6 + 0.3)), xv = bi(lerp(204, 172, v) + (t > empuja && t < arranca ? Math.sin(t * 16) * 1 : 0)), tira = t < arranca ? bi(Math.abs(Math.sin(t * 4)) * 2) : 0;
  const H = pie(EL.colonoVG, bi(xv - 47 - tira), 162, t, { dir: 1, anda: v > 0, sostiene: true, enfado: t < arranca, sonrisa: t > arranca });
  const V = T.c_vaca(R, xv, 163, t, { dir: -1, pal: 0, anda: v > 0, mira: t < empuja, mastica: t < arranca }); R.linea(bi(H.mano[0]), bi(H.mano[1]), bi(V.boca[0]), bi(V.boca[1]), hex('#d8b878'));
  const caeA = tramo(t, arranca + 0.1, arranca + 0.4), xa = bi(lerp(lerp(243, 230, tramo(t, P5, empuja)), 232, caeA)), an = t < empuja;
  if (caeA < 0.6) atom(xa, 169 + bi(caeA * 3), t, { dir: -1, pose: an ? 'camina' : 'senala', cara: caeA > 0 ? 'sorpresa' : t > empuja ? 'triste' : 'normal' });
  else { sombra(xa - 13, 174, 17, 0.45); deBruces(xa, 175, () => atom(xa, 175, t, { dir: -1, pose: 'brazos', cara: 'sorpresa', sombra: false })); for (let k = 0; k < 8; k++) { const q = tramo(t, arranca + 0.35, arranca + 1.0); if (q < 1) R.disco(xa - 14 + bi((k - 3.5) * 5 * (0.6 + q)), 173 - bi(Math.sin(q * 3.1) * 4 + (k % 3)), 2 * (1 - q) + 0.4, hex(k % 2 ? '#b8a888' : '#94866c')); } }
};

// ── 6 · la cubierta, en mar gruesa ──
const muerde = b(6.6);
const p6 = (t) => {
  const o = { encuadre: 'flota', camara: 'cerca' }, g = T.fiordo(R, t, o);
  g.familia.forEach(([x, y], i) => R.actor(EL[['colonoVG', 'colonoNinoVG', 'colonaVG'][i]], bi(x), bi(y), t, { dir: i === 2 ? -1 : 1, triste: i !== 1 && t < b(6.2), sorpresa: i === 1 && t > muerde && t < muerde + 1.2, dedo: i === 1 && t > muerde + 0.1, habla: i === 2 && Math.sin(t * 7) > 0.3, sonrisa: t > b(6.4) }));
  // la oveja le ha cogido la punta de la capucha: tira ella, tira él
  const ti = t > muerde ? Math.sin((t - muerde) * 7) * 2.5 : 0, xa = bi(286 - (t > muerde ? 0 : 0) + ti), y = g.en(280) - 4;
  const Ov = T.c_oveja(R, bi(246 + (t > muerde ? ti * 0.6 : lerp(-8, 0, tramo(t, P6, muerde)))), bi(y + 1), t, { dir: 1, escala: 1.3, anda: t < muerde, bala: false, come: false });
  const At = atom(xa, bi(y), t, { dir: 1, sombra: false, pose: t > muerde ? 'brazos' : t < b(5.6) ? 'saluda' : 'quieto', cara: t > muerde ? 'sorpresa' : 'sonrisa', caida: t > muerde + 0.2 ? 0.14 + 0.14 * Math.sin(t * 7) : 0 });
  // la punta de la capucha, estirada desde donde cuelga hasta la boca de la oveja
  if (t > muerde) { const A = R.buf.slice(), [x0, y0] = T.c_gagVG(R, At.centro[0], At.centro[1] - 6, t, { pieza: 'capucha', escala: 1, dir: 1, caida: 0.14 + 0.14 * Math.sin(t * 7) }).punta; R.buf.set(A); const [x1, y1] = Ov.boca, n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 2); for (const [c, w] of [[K, 3], [hex('#8e3f22'), 2], [hex('#c86a42'), 1]]) for (let k = 0; k <= n; k++) { const u = k / n; if (w > 2.5 && u < 0.35) continue; R.disco(bi(lerp(x0 - 8, x1, u)), bi(lerp(y0 - 1, y1 + 1, u) + Math.sin(u * Math.PI) * (1.5 - ti * 0.6) - (w < 2 ? 1 : 0)), w * (1 - 0.3 * u), c); } }
  if (t > muerde) globo(290, 94, '!', tramo(t, muerde, muerde + 0.25) * (1 - tramo(t, muerde + 1.1, muerde + 1.2)));
  T.fiordoDelante(R, t, o); T.sueno(R, t, 0.6);
};

// ── 7 · solo llegan catorce ──
const p7 = (t) => {
  const o = { encuadre: 'flota', pierde: tramo(t, b(8.7), b(11.5)) }; T.fiordo(R, t, o);
  const mal = t > b(10.6); pie(EL.islandes3VG, 32, 171, t, { dir: 1, dedo: t < b(10.2), habla: t < b(10.2) && Math.sin(t * 8) > 0, triste: mal });
  atom(72, 173, t, { dir: 1, pose: mal ? 'quieto' : t < b(9.6) ? 'saluda' : 'senala', cara: mal ? 'triste' : t < b(9.6) ? 'sonrisa' : 'sorpresa' });
  T.fiordoDelante(R, t, o); T.sueno(R, t, 0.6);
};

// ── 8 · el muro de turba ──
const tepe = (x, y, k) => { x = bi(x); y = bi(y); const v = azar(k, 2); R.rect(x, y - 6, x + 9, y, hex('#2e2014')); R.rect(x + 1, y - 5, x + 8, y - 1, hex(v < 0.4 ? '#7a5a38' : '#8a6842')); R.rect(x + 1, y - 5, x + 8, y - 5, hex('#8ab84a')); R.rect(x + 1, y - 4, x + 8, y - 4, hex('#5c8a34')); R.pset(x + 3, y - 6, hex('#9cc85a')); R.pset(x + 7, y - 6, hex('#7aa842')); for (let i = 0; i < 4; i++) R.pset(x + 2 + i * 2, y - 2 + (i % 2), hex('#543a22')); };
const p8 = (t) => {
  const o = { encuadre: 'granja' }; T.fiordo(R, t, o);
  // cuatro hiladas de siete tepes: en la voz se ponen las dos últimas
  const N = 28, pone = 15 + 13 * tramo(t, P8 + 0.2, b(15.7)), n = Math.floor(pone), f = pone - n, X = (k) => 74 + (k % 7) * 9 + (Math.floor(k / 7) % 2 ? 3 : 0), Y = (k) => 156 - Math.floor(k / 7) * 6;
  sombra(108, 157, 38, 0.4); for (let k = 0; k < n; k++) tepe(X(k), Y(k), k);
  // Erik los coloca detrás del muro; el colono se los pasa desde el montón
  for (let k = 0; k < 5 - Math.floor(4 * tramo(t, P8, P9)); k++) tepe(36 + (k % 2) * 8 - Math.floor(k / 2) * 1, 160 - Math.floor(k / 2) * 6, k + 40);
  const C0 = [56, 150], k = Math.min(N - 1, n), xe = bi(Math.min(140, X(k) + 12)), alza = Math.sin(f * Math.PI);
  pie(EL.colonoVG, 50, 163, t, { dir: 1, sostiene: true, anda: false, sonrisa: true }); const D = [64, 148];
  const Er = pie(EL.erikVG, 146, 159, t, { dir: -1, sostiene: true, dedo: false, habla: t > b(14.2) && Math.sin(t * 8) > 0, sonrisa: true, salto: n >= N ? bi(Math.abs(Math.sin(t * 7)) * 4) : 0 });
  if (n < N) { const v = ease(f); tepe(lerp(D[0], X(k), v), lerp(D[1], Y(k), v) - Math.sin(v * Math.PI) * 14, k); }
  // la colona trae agua y un niño corre con el cordero
  const [xc, ac] = paseo(t, P8, b(14.6), 222, 192); const q = pie(EL.colonaVG, xc, 156, t, { dir: -1, anda: ac, sostiene: true, sonrisa: true }); T.c_gagVG(R, bi(q.mano[0]), bi(q.mano[1]) + 8, t, { pieza: 'cesta', con: 'pan', escala: 0.8 });
  const [xn, an] = paseo(t, P8 + 0.2, b(15.6), 316, 222); pie(EL.colonoNinoVG, xn, 168, t, { dir: -1, anda: an, sonrisa: true, brazos: !an }); T.c_oveja(R, xn + 32, 169, t, { dir: -1, anda: an, escala: 0.8 });
  T.fiordoDelante(R, t, o);
};

// ── 9 · dos luces en la maqueta ──
const p9 = (t) => {
  const o = { camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] }; T.estudio(R, t, o);
  const l1 = tramo(t, b(16.2), b(16.6)), l2 = tramo(t, b(17.75), b(18.15)), ojo = t > b(19.3);
  const m = T.c_groenlandia(R, 176, 170, t, { escala: 1.8, luces: { oeste: l1, este: l2 }, late: ojo ? 'este' : t < b(17.6) && l1 > 0 ? 'oeste' : l2 > 0 ? 'este' : undefined });
  brilla(m.oeste[0], m.oeste[1] - 2, 16, 14, hex('#ffc060'), 0.45 * l1 * (ojo ? 0.5 : 1)); brilla(m.este[0], m.este[1] - 2, ojo ? 22 : 16, ojo ? 19 : 14, hex('#ffc060'), 0.5 * l2);
  const [xa, an] = paseo(t, b(16.9), b(17.6), 54, 74), gu = t > b(19.95) && t < b(20.8);
  atom(xa, 172, t, { s: 2, dir: 1, pose: an ? 'camina' : 'senala', cara: gu ? 'guino' : l2 > 0 ? 'sonrisa' : 'normal', habla: gu ? 0 : voz(t) });
  if (ojo) { const u = tramo(t, b(19.3), b(19.9)); T.AT.anillo(R, m.este[0], m.este[1] - 3, 15, 12, t, u); }
  T.estudioDelante(R, t, o);
};

// ── 10 · a todo el mundo ──
const p10 = (t) => {
  const o = { encuadre: 'caballos', camara: 'cerca' }, g = T.egede(R, t, o), Es = g.escalones;
  const sube = (i, t0) => { const u = tramo(t, t0, t0 + 0.55), [x0, y0] = Es[i], [x1, y1] = Es[i + 1] ?? [276, 96]; return [bi(lerp(x0, x1, u)) - 7, bi(lerp(y0, y1, ease(u)) - Math.sin(u * Math.PI) * 7), u > 0 && u < 1]; };
  // tres subidas: el primero llega arriba y mira con el catalejo; no hay nadie
  const t1 = b(21.3), arriba = t1 + 1.3, nada = b(23.1);
  const [x1, y1, m1] = t < t1 + 0.7 ? sube(2, t1) : [Es[3][0] - 7 + bi(tramo(t, t1 + 0.7, arriba) * 20), Es[3][1], t < arriba];
  const mira = t > arriba && t < nada, dirM = mira && t > arriba + 0.7 ? -1 : 1;
  const [x2, y2, m2] = t < b(22.2) ? sube(1, b(21.5)) : (([X, Y, m]) => [X - bi(tramo(t, b(22.5), b(22.9)) * 8), Y, m])(sube(2, b(22.5))), [x3, y3, m3] = sube(0, b(22.0));
  const [xa, aa] = paseo(t, P10, b(22.0), 62, 90);
  pie(EL.soldado2VG, x3 + (t < b(22.0) ? 24 : 0), t < b(22.0) ? Es[0][1] : y3, t, { dir: 1, anda: m3 });
  pie(EL.soldado2VG, x2, y2, t, { dir: 1, anda: m2, triste: t > nada + 0.3, pal: { H: hex('#c8883a'), h: hex('#e8b060') } });
  const r = pie(EL.soldado1VG, x1, y1, t, { dir: t > nada ? -1 : dirM, anda: m1, sostiene: t > arriba, sorpresa: t > nada && t < nada + 0.6, triste: t > nada + 0.6 }); if (t > arriba) T.c_gagVG(R, bi(r.mano[0]), mira ? bi(y1 - 20) : bi(r.mano[1]), t, { pieza: 'catalejo', dir: t > nada ? -1 : dirM, ang: mira ? Math.sin(t * 2) * 0.1 : 0.6 });
  globo(x1 + 7, y1 - 34, '?', tramo(t, nada, nada + 0.25));
  T.egedeDelante(R, t, o);
  atom(xa, 160, t, { dir: 1, pose: aa ? 'camina' : t > nada ? 'piensa' : 'senala', cara: t > nada + 0.3 ? 'guino' : 'normal' });
};
const año = (t) => t < P4 ? 982 : t < P8 ? 985 : t < P9 ? 1000 : t < P10 ? null : 1729;
const efectos = [[a(1.2), 'golpecito'], [a(2.5), 'pasos'], [P2 + 0.1, 'ola'], [a(6.6), 'burbujas'], [a(8.4), 'avalancha'], [hierba + 0.75, 'pop'], [nombra, 'brillo'], [pisa + 0.3, 'toc'], [P5 + 0.2, 'aldea'], [arranca, 'carro'], [arranca + 0.4, 'chof'],
  [P6 + 0.1, 'ola'], [muerde, 'boing'], [b(9.0), 'viento'], [b(11.0), 'rafaga'], [b(12.6), 'golpecito'], [b(14.4), 'golpecito'], [b(15.7), 'pop'], [b(16.3), 'interruptor'], [b(17.85), 'interruptor'], [b(19.4), 'brillo'], [b(21.3), 'pasos'], [b(22.0), 'viento']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, cartela: '985', año });
''')
