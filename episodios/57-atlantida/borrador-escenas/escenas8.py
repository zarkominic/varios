E = {}
E['af-cierre'] = ('El cierre', '''// AF-CIERRE (frases 26–28), sin cartela. Nueve planos:
// 1. B2 (la mesa de Platón de cerca): el brazo de Platón escribe en el rollo y la tinta dibuja la Atenas pequeña frente
//    al imperio («Remember Plato, writing…»); corta en «He used».
// 2. A2 (la cubierta de un barco atlante, en el canal): el rey entra hasta la proa; el otro rey saca una copa de oro del
//    cofre en «rich», el primero se ufana con los brazos en «arrogant» y señala al frente en «conquer everything».
// 3. INSERTO del rollo: los barcos de tinta del imperio avanzan, en «defeated» se dan la vuelta y huyen; los tres
//    hoplitas avanzan; en «just» se dibuja la balanza y en «ideal city» el templo se dora. Una hoja de olivo cae.
// 4. A1 de noche: la ola se levanta y en «swallowed» cubre la ciudad entera, de lejos; queda el mar con la luna.
// 5. D1 (la galería de Kircher, 1665): Kircher dibuja la isla en su mapa; un hermano entra con libros; en «the answer»
//    Kircher se aparta, y en «we're the ones who left them» señala su mapa, orgulloso.
// 6. INSERTO del mapa del Atlántico: las chinchetas caen por orden de época (el Atlántico de Kircher, Upsala, Santorini,
//    Bimini, Gela, el Sahara) unidas por una ruta de tinta; la barra del año corre de 1665 a 2026.
// 7. J2 (la mesa del estudio): Atom coge las pistas del montón y las pone en fila delante de la pecera hundida, cada una
//    cuando la voz la nombra: el lingote («ancient metal»), la roca de playa («cracked beach»), la piedra de anillos
//    («rings of rock») y la vasija de Akrotiri («a real city under the ash»).
// 8. J1 (el estudio entero): en la pizarra, los misterios en tiza; Atom va hacia ella, se vuelve a cámara en «let me ask
//    you», abre los brazos en «all these mysteries» (los dibujos se encienden uno a uno) y se queda pensando con su «?».
// 9. INSERTO de la pecera de cerca (gag 7): el pececito entra y nada alrededor del templo de la maqueta hundida; Atom,
//    apoyado en el cristal, se sorprende, sonrie y en «comments» mira a cámara con un guiño.''', r'''
import { equirect, mapaPapel, pintar, chincheta, PAPEL } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';
const ease = (u) => u * u * (3 - 2 * u);
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const K = T.C.k;
const a = (f) => en('acuerdas', f), r = (f) => en('respuesta', f), q = (f) => en('pregunta', f);
const P2 = a(0.196), P3 = a(0.540), P4 = a(0.869), P5 = r(0.0766), P6 = r(0.410), P7 = r(0.6588), P8 = r(0.9970), P9 = q(0.464);
const voz = (t) => ((t > r(0) && t < r(1)) || (t > q(0) && t < q(1))) ? 1 : 0;
// keyframes [t, x]: posición con ease entre claves; devuelve [x, moviéndose]
const pista = (ks, t) => { if (t <= ks[0][0]) return [ks[0][1], false]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [t0, x0] = ks[i - 1], [t1, x1] = ks[i], u = (t - t0) / (t1 - t0); return [x0 + (x1 - x0) * ease(u), x1 !== x0, x1 < x0 ? -1 : 1]; } return [ks[ks.length - 1][1], false]; };

// ── las cuatro pistas, dibujadas a su escala s (s 1 ≈ la de los chibis) ──
const ROCA = ['#d0c4a4', '#b8aa8a', '#9a8e70', '#7a6e56'].map(hex), CUAR = ['#8a5a40', '#6a4230', '#4a2c20', '#c08a60'].map(hex);
const VAS = ['#f2e4c4', '#dcc8a0', '#b8a07a'].map(hex), ROJO = hex('#9a3a22'), CENIZA = hex('#b8b0a2');
const sombra = (x, y, w) => { for (let i = -w; i <= w; i++) { const px = Math.round(x + i); R.pset(px, y + 1, hex('#2a1e16')); if (Math.abs(i) < w - 1) R.pset(px, y + 2, hex('#3a2a1e')); } };
// la roca de playa: una losa plana de arenisca de playa, partida en bloques, con conchas incrustadas
const roca = (x, y, s) => {
  const w = Math.round(6 * s), hgt = Math.round(3.2 * s); sombra(x, y, w + 1);
  for (let j = 0; j <= hgt; j++) for (let i = -w; i <= w; i++) {
    const v = j / hgt, borde = Math.abs(i) > w - 1 - (v > 0.8 ? 1 : 0) || j === hgt || j === 0;
    const grieta = (Math.abs(i - Math.round(w * 0.25) + Math.round(v * 2)) < 0.6) || (Math.abs(i + Math.round(w * 0.45) - Math.round(v)) < 0.6);
    const n = hh(i + 40, j, 3), cara = v > 0.62 ? 0 : 1;
    R.pset(Math.round(x + i), y - j, borde ? K : grieta ? ROCA[3] : n < 0.08 ? hex('#f6f2e6') : n < 0.2 ? ROCA[cara + 1] : ROCA[cara]);
  }
};
// la piedra del desierto: un canto de cuarcita oscura con bandas claras en anillos (los del Ojo del Sahara)
const piedra = (x, y, s) => {
  const rx = 4.4 * s, ry = 3.4 * s, cy = y - ry; sombra(x, y, Math.round(rx));
  for (let j = -Math.ceil(ry) - 1; j <= Math.ceil(ry); j++) for (let i = -Math.ceil(rx) - 1; i <= Math.ceil(rx) + 1; i++) {
    const d = Math.hypot(i / rx, j / ry); if (d > 1.06) continue;
    const anillo = Math.abs(((Math.hypot((i + 1.2 * s) / rx, (j + 0.8 * s) / ry) * 3.2) % 1) - 0.5) < 0.12;
    const luz = i + j < -rx * 0.6 ? 0 : i + j > rx * 0.5 ? 2 : 1;
    R.pset(Math.round(x + i), Math.round(cy + j), d > 0.9 ? K : anillo ? CUAR[3] : CUAR[luz]);
  }
  R.pset(Math.round(x - rx * 0.4), Math.round(cy - ry * 0.5), hex('#f0d0a8'));
};
// la vasija de Akrotiri: un jarro de pico de barro claro con bandas y puntos pintados de rojo, y polvo de ceniza abajo
const vasija = (x, y, s) => {
  const H = Math.round(9 * s); sombra(x, y, Math.round(3 * s));
  const rr = (v) => v < 0.76 ? s * (1.8 + 2.4 * Math.sin(Math.PI * Math.min(1, v / 0.76 * 0.92 + 0.08))) : v < 0.9 ? s * 1.3 : s * 1.9;
  for (let j = 0; j <= H; j++) { const v = j / H, w = rr(v), yy = y - j;
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { if (Math.abs(i) > w + 0.4) continue;
      const borde = Math.abs(i) > w - 0.6 || j === 0 || j === H;
      const banda = Math.abs(v - 0.36) < 0.05 || Math.abs(v - 0.6) < 0.04, punto = Math.abs(v - 0.48) < 0.04 && (i + 40) % 3 === 0;
      const ceniza = v < 0.22 && hh(i + 9, j, 7) < 0.4 - v;
      R.pset(Math.round(x + i), yy, borde ? K : ceniza ? CENIZA : banda || punto ? ROJO : VAS[i > w * 0.35 ? 2 : i < -w * 0.4 ? 0 : 1]); } }
  // el pico y el asa
  const ty = y - H; R.pset(Math.round(x - 2 * s), ty - 1, K); R.pset(Math.round(x - 2 * s) - 1, ty - 2, K); R.pset(Math.round(x - 2 * s), ty - 2, VAS[0]);
  for (let k = 0; k <= 6; k++) { const ang = Math.PI * (0.5 - k / 6), px = Math.round(x + 1.6 * s + Math.cos(ang) * 2.2 * s), py = Math.round(y - H * 0.78 + Math.sin(-ang) * 1.6 * s + k * 0.5); R.pset(px, py, K); R.pset(px - 1, py, VAS[2]); }
};
const pistaObj = (k, x, y, s, t) => k === 0 ? T.c_lingote(R, x, y, t, { escala: s * 0.9 }) : k === 1 ? roca(x, y, s) : k === 2 ? piedra(x, y, s) : vasija(x, y, s);

// ── 1 · el brazo de Platón escribe en su rollo (B2) ──
const p1 = (t) => {
  const g = T.atenas(R, t, { encuadre: 'academia', camara: 'cerca', rollo: 'atenas', trazo: lerp(0.42, 0.86, tramo(t, 0.5, P2 - 0.4)) });
  T.atenasDelante(R, t, { encuadre: 'academia', camara: 'cerca' });
  // la muñeca recorre el rollo de izquierda a derecha mientras escribe; en «Athens?» se alza un poco y mira lo escrito
  const entra = ease(tramo(t, 0, 0.6)), mira = tramo(t, a(0.143), a(0.16)) - tramo(t, a(0.178), a(0.19));
  const u = tramo(t, 0.5, P2 - 0.3), wx = Math.round(lerp(134, 214, u) + Math.sin(t * 9) * 2), wy = Math.round(lerp(196, 136, entra) + Math.abs(Math.sin(t * 13)) * 1.5 - mira * 6);
  T.brazo(R, wx + 22, wy + 66, wx, wy, '#e8e0cc', -1, { codo: [wx + 16, wy + 30], puno: '#2a5aa8' });
  // el cálamo entre los dedos, con la punta mojada sobre el papiro
  R.linea(wx - 5, wy - 9, wx - 10, wy + 4, K); R.linea(wx - 4, wy - 9, wx - 9, wy + 4, hex('#c8a060')); R.pset(wx - 10, wy + 5, hex('#1a1424'));
};
// ── 2 · el imperio: dos reyes en la cubierta, con el cofre de oro (A2) ──
const cofre = (x, y, t) => {
  for (let i = -12; i <= 12; i++) R.pset(x + i, y + 1, hex('#3a2a1a'));
  R.rect(x - 11, y - 18, x + 11, y - 11, K); R.rect(x - 10, y - 17, x + 10, y - 12, hex('#6a3a1e'));   // la tapa abierta, detrás
  R.rect(x - 11, y - 11, x + 11, y, K); R.rect(x - 10, y - 10, x + 10, y - 1, hex('#8a4e26'));
  for (const bx of [-7, 0, 7]) R.rect(x + bx, y - 10, x + bx + 1, y - 1, hex('#e0b440'));
  R.rect(x - 10, y - 6, x + 10, y - 6, hex('#5a3018')); R.rect(x - 1, y - 7, x + 1, y - 4, hex('#fff0a0'));
  for (let i = -9; i <= 9; i++) { const hy = Math.round(2 + Math.sin(i * 0.35) * 1.5 + hh(i, 1, 9) * 1.5); for (let j = 0; j <= hy; j++) R.pset(x + i, y - 11 - j, (i + j) % 3 ? hex('#e8b830') : hex('#c88a20')); }
  const b = Math.floor(t * 3) % 6; R.pset(x - 6 + b * 2, y - 14, hex('#ffffff')); R.pset(x - 6 + b * 2, y - 15, hex('#fff0a0'));
};
const galera = (x, y, t, k) => {
  x = Math.round(x);
  for (let i = -24; i <= 24; i++) { const fondo = Math.round(Math.abs(i) > 18 ? (Math.abs(i) - 18) * 0.7 : 0); for (let j = fondo; j <= 6; j++) R.pset(x + i, y - 6 + j, j === 6 || Math.abs(i) === 24 ? K : j === 2 || j === 3 ? hex('#a83a2a') : j < 2 ? hex('#7a4422') : hex('#5a3018')); }
  for (let j = 0; j < 6; j++) R.pset(x + 25 + Math.round(j * 0.3), y - 12 + j, K); R.pset(x + 26, y - 1, K); R.pset(x + 27, y - 1, K);
  for (let j = 0; j < 6; j++) R.pset(x - 25 - Math.round(j * 0.5), y - 11 + j, hex('#7a4422'));
  R.pset(x + 20, y - 4, hex('#f4f0e6')); R.pset(x + 21, y - 4, K);
  for (let k2 = 0; k2 < 7; k2++) { const ox = x - 15 + k2 * 5, sw = Math.round(Math.sin(t * 4 + k) * 2); R.linea(ox, y, ox - 3 + sw, y + 5, hex('#c8a060')); R.pset(ox - 3 + sw, y + 6, hex('#e8f4ff')); }
  R.rect(x, y - 24, x + 1, y - 6, hex('#3a2416'));
  const b = Math.round(Math.sin(t * 1.3 + k) * 1);
  for (let j = 0; j < 12; j++) for (let i = -8; i <= 8; i++) { const ix = i + (j > 2 && j < 10 ? b : 0); R.pset(x + ix, y - 22 + j, Math.abs(i) === 8 || j === 0 || j === 11 ? hex('#8a6a4a') : (Math.floor((i + 8) / 4) % 2) ? hex('#c83a2a') : hex('#f2e8d4')); }
};
const p2 = (t) => {
  const o = { encuadre: 'anillos', camara: 'cerca' };
  T.ciudad(R, t, o);
  const vg = tramo(t, P2, P3);
  galera(lerp(28, 92, vg), 151, t, 0); galera(lerp(236, 300, vg), 147, t, 2);
  const ux = tramo(t, P2 + 0.15, a(0.31)), x1 = Math.round(lerp(64, 128, ease(ux)));
  const rico = a(0.330), ufano = a(0.367), conquista = a(0.4627);
  cofre(232, 166, t);
  R.actor(EL.reyAtlanteAF, x1, 166, t, { dir: 1, anda: ux > 0 && ux < 1, sonrisa: t > ufano, brazos: t > ufano && t < conquista - 0.2, dedo: t > conquista });
  const sube = tramo(t, rico - 0.25, rico + 0.2) - tramo(t, a(0.43), a(0.45)) + tramo(t, conquista + 0.1, conquista + 0.4);
  const r2 = R.actor(EL.reyAtlante2AF, 206, 166, t, { dir: 1, sonrisa: t > rico, sostiene: sube > 0 ? [218, Math.round(150 - Math.min(1, sube) * 10)] : undefined });
  if (sube > 0 && r2.mano) { const [mx, my] = r2.mano; R.rect(mx - 3, my - 4, mx + 3, my - 3, K); R.rect(mx - 2, my - 4, mx + 2, my - 3, hex('#e8b830')); R.rect(mx - 1, my - 2, mx + 1, my - 1, hex('#c88a20')); R.pset(mx, my, K);
    if (Math.floor(t * 5) % 2) { R.pset(mx + 3, my - 7, hex('#ffffff')); R.pset(mx + 2, my - 7, hex('#fff0a0')); R.pset(mx + 4, my - 7, hex('#fff0a0')); R.pset(mx + 3, my - 8, hex('#fff0a0')); R.pset(mx + 3, my - 6, hex('#fff0a0')); } }
  T.ciudadDelante(R, t, o);
};
// ── 3 · INSERTO del rollo: la Atenas pequeña vence al imperio ──
const TINTA = hex('#2a1e18'), OCRE = hex('#a8402a'), DORADO = hex('#d8a020'), PAP = ['#f0e2b8', '#e8d8a8', '#dccb98', '#cdb987'].map(hex);
const MARM = ['#f2ece0', '#e4dccc', '#c8bea8'].map(hex);
const barco = (x, y, d, c) => { for (let i = -5; i <= 5; i++) R.pset(Math.round(x + i), Math.round(y + (Math.abs(i) > 3 ? -1 : 0)), c); for (let i = -3; i <= 3; i++) R.pset(Math.round(x + i), Math.round(y + 1), c);
  R.linea(Math.round(x), Math.round(y - 1), Math.round(x), Math.round(y - 9), c); R.rect(Math.round(x - 3), Math.round(y - 8), Math.round(x + 3), Math.round(y - 8), c); R.rect(Math.round(x - 3), Math.round(y - 4), Math.round(x + 3), Math.round(y - 4), c);
  R.linea(Math.round(x - 3), Math.round(y - 8), Math.round(x - 3), Math.round(y - 4), c); R.linea(Math.round(x + 3), Math.round(y - 8), Math.round(x + 3), Math.round(y - 4), c); R.pset(Math.round(x + d * 6), Math.round(y - 2), c); };
const hoplita = (x, y, c) => { R.disco(x, y - 13, 2, c); R.pset(x, y - 13, PAP[0]); R.linea(x, y - 11, x, y - 5, c); R.linea(x, y - 5, x - 2, y, c); R.linea(x, y - 5, x + 2, y, c);
  R.linea(x - 3, y - 18, x - 1, y + 1, c); R.disco(x + 3, y - 8, 4, c); R.disco(x + 3, y - 8, 3, OCRE); R.pset(x + 3, y - 8, c); };
const p3 = (t) => {
  // el mármol de la mesa, el rollo con sus fibras y los dos cilindros enrollados
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const v = Math.sin(x * 0.07 + y * 0.21 + Math.sin(y * 0.05) * 2) + Math.sin(x * 0.019 - y * 0.09) * 1.4;
    let c = Math.abs(v) < 0.06 ? MARM[2] : hh(x >> 1, y >> 1, 31) < 0.1 ? MARM[1] : MARM[0];
    if (x >= 28 && x <= 292 && y >= 24 && y <= 160) {
      const fh = hh(0, y, 5), fv = hh(x, 0, 6), n = hh(x, y, 7);
      c = PAP[(fh < 0.3 ? 1 : 0) + (fv < 0.12 ? 1 : 0) + (n < 0.05 ? 1 : 0)];
      if (y > 156 || x < 32 || x > 288) c = PAP[2];
      const luz = Math.hypot(x - 40, y - 40) / 260 - Math.sin(t * 7) * 0.01; if (luz > 0.82 && (x + y) % 2) c = PAP[Math.min(3, (c === PAP[0] ? 1 : 2) + 1)];
    } else if (y > 160 && y < 166 && x > 24 && x < 300) c = MARM[2];
    R.pset(x, y, c);
  }
  for (const [x0, x1] of [[16, 30], [290, 304]]) for (let y = 20; y <= 164; y++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), e = x === x0 || x === x1 || y === 20 || y === 164;
    R.pset(x, y, e ? hex('#5a4a30') : u < 0.3 ? PAP[0] : u < 0.65 ? PAP[1] : u < 0.85 ? PAP[2] : PAP[3]); }
  // el mar entre las dos ciudades: ondas de tinta
  for (let k = 0; k < 9; k++) { const wx = 138 + k * 17 + Math.round(Math.sin(t * 1.5 + k) * 2), wy = 146 + (k % 2) * 6; for (let i = -3; i <= 3; i++) R.pset(wx + i, wy - (Math.abs(i) === 3 ? 0 : Math.abs(i) < 2 ? 1 : 0), TINTA); }
  // la Atenas pequeña: la colina, el templo, el olivo
  R.poligono([[46, 140], [70, 108], [108, 106], [134, 140]], hex('#d8c48c'));
  R.linea(46, 140, 70, 108, TINTA); R.linea(70, 108, 108, 106, TINTA); R.linea(108, 106, 134, 140, TINTA); R.linea(46, 140, 134, 140, TINTA);
  for (let k = 0; k < 6; k++) R.linea(60 + k * 12, 132, 64 + k * 12, 126, hex('#b8a070'));
  const dora = tramo(t, a(0.756), a(0.79)), tc = dora > 0 && (Math.floor(t * 6) % 3) ? DORADO : TINTA;
  R.linea(76, 104, 102, 104, tc); R.linea(76, 103, 102, 103, tc); for (let k = 0; k < 5; k++) R.linea(78 + k * 5, 102, 78 + k * 5, 95, tc);
  R.linea(76, 94, 102, 94, tc); R.linea(76, 93, 89, 87, tc); R.linea(102, 93, 89, 87, tc);
  if (dora > 0) for (let k = 0; k < 10; k++) { const an = k / 10 * Math.PI * 2 + t * 0.6, r0 = 18, r1 = 18 + 6 * dora + Math.sin(t * 6 + k) * 1.5; R.linea(Math.round(89 + Math.cos(an) * r0), Math.round(96 + Math.sin(an) * r0 * 0.7), Math.round(89 + Math.cos(an) * r1), Math.round(96 + Math.sin(an) * r1 * 0.7), DORADO); }
  R.linea(56, 128, 56, 118, TINTA); R.disco(56, 114, 5, hex('#8a9a5a')); R.disco(56, 114, 4, hex('#6a7a3a')); R.pset(54, 112, hex('#a8b878'));
  // los tres hoplitas: avanzan cuando el imperio retrocede
  const av = Math.round(ease(tramo(t, a(0.5637), a(0.62))) * 10);
  for (const [k, hx] of [[0, 104], [1, 116], [2, 128]]) hoplita(hx + av, 152 - (k % 2), TINTA);
  // la balanza de lo justo, que se dibuja en «just»
  const bz = tramo(t, a(0.6832), a(0.72));
  if (bz > 0) { const cx = 89, cy = 50, inc = Math.sin(t * 2) * 1.2 * (1 - tramo(t, a(0.72), a(0.8)));
    R.linea(cx, cy + 22, cx, Math.round(cy + 22 - 20 * Math.min(1, bz * 2)), OCRE);
    if (bz > 0.5) { R.linea(cx - 14, Math.round(cy + 2 - inc), cx + 14, Math.round(cy + 2 + inc), OCRE); R.linea(cx - 6, cy + 22, cx + 6, cy + 22, OCRE); }
    if (bz > 0.8) for (const s of [-1, 1]) { const px = cx + s * 14, py = Math.round(cy + 2 + s * inc); R.linea(px, py, px - 4, py + 8, OCRE); R.linea(px, py, px + 4, py + 8, OCRE); for (let i = -4; i <= 4; i++) R.pset(px + i, py + 8 + (Math.abs(i) < 3 ? 1 : 0), OCRE); }
    R.disco(cx, cy, 1, OCRE); }
  // el imperio enorme: la ciudad de anillos y sus barcos
  for (const [rx, ry] of [[50, 24], [36, 17], [22, 10], [9, 4]]) for (let k = 0; k < 160; k++) { const an = k / 160 * Math.PI * 2; R.pset(Math.round(228 + Math.cos(an) * rx), Math.round(92 + Math.sin(an) * ry), TINTA); }
  R.linea(228, 96, 228, 118, TINTA); R.linea(230, 96, 230, 118, TINTA);
  for (let k = 0; k < 14; k++) { const an = k / 14 * Math.PI * 2, tx = Math.round(228 + Math.cos(an) * 43), ty = Math.round(92 + Math.sin(an) * 20.5); R.rect(tx - 1, ty - 3, tx + 1, ty, TINTA); }
  R.rect(224, 84, 232, 90, TINTA); R.rect(225, 85, 231, 89, OCRE); R.linea(223, 84, 228, 80, TINTA); R.linea(233, 84, 228, 80, TINTA);
  const vence = a(0.5637), ida = ease(tramo(t, P3, vence)), vuelta = ease(tramo(t, vence + 0.1, a(0.66)));
  for (let k = 0; k < 4; k++) { const x0 = 196 + (k % 2) * 16, y0 = 128 + k * 6, xa = x0 - 30 - k * 4;
    const x = vuelta > 0 ? lerp(xa, x0 + 40, vuelta) : lerp(x0, xa, ida), d = vuelta > 0 ? 1 : -1;
    if (vuelta < 0.95 || k < 2) barco(x + Math.sin(t * 2 + k) * 1, y0 + Math.round(Math.sin(t * 2.4 + k) * 0.7), d, TINTA); }
  // la hoja de olivo que cae de la rama sobre el rollo
  const hj = tramo(t, P3 + 0.8, P4 - 0.4); if (hj > 0 && hj < 1) { const lx = Math.round(260 - hj * 70 + Math.sin(hj * 9) * 10), ly = Math.round(-4 + hj * 170), d = Math.sin(hj * 9) > 0 ? 1 : -1;
    R.linea(lx - 3 * d, ly - 1, lx + 3 * d, ly + 1, hex('#3e4a22')); R.linea(lx - 2 * d, ly, lx + 2 * d, ly, hex('#8a9a5a')); R.pset(lx, ly - 1, hex('#6a7a3a')); }
  // las columnas de lo escrito: renglones de trazos ondulados (nunca letras), arriba
  for (const [x0, x1, y0, n] of [[40, 128, 30, 3], [150, 196, 30, 6], [206, 280, 30, 3]]) for (let k = 0; k < n; k++) { const y = y0 + k * 6; for (let x = x0; x <= x1; x++) { const w = Math.sin(x * 0.9 + k * 2.1) * 1.2 + Math.sin(x * 0.31 + k) * 0.6; if (hh(Math.floor(x / 9), k, 61) < 0.12) continue; R.pset(x, Math.round(y + w), TINTA); } }
  R.disco(140, 160, 1, TINTA); R.pset(144, 158, TINTA);
};
// ── 4 · A1 de noche: el mar se traga la ciudad ──
const p4 = (t) => {
  const traga = a(0.924), ola = t < traga ? 0.1 + 0.2 * ease(tramo(t, P4, traga)) : 0.3 + 0.7 * ease(tramo(t, traga, r(0.02)));
  const o = { encuadre: 'anillos', hora: 'noche', ola, mirador: false };
  T.ciudad(R, t, o); T.ciudadDelante(R, t, o);
};
// ── 5 · D1: Kircher dibuja su Atlántida (los que dejamos las pistas) ──
const p5 = (t) => {
  T.kircher(R, t, {});
  const aparta = tramo(t, r(0.2746), r(0.2746) + 0.5), kx = Math.round(lerp(96, 84, ease(aparta))), dibuja = aparta === 0, senala = t > r(0.3097);
  const mx = Math.round(114 + Math.sin(t * 4.3) * 5), my = Math.round(131 + Math.sin(t * 7.1) * 2);
  const rk = R.actor(EL.kircherAF, kx, 156, t, { dir: 1, sostiene: dibuja ? [mx, my] : undefined, dedo: senala, sonrisa: senala, anda: aparta > 0 && aparta < 1 });
  if (dibuja) { const px = mx + 2, py = my - 1; if (Math.floor(t * 8) % 2) { R.pset(px, py, hex('#fff6c0')); R.pset(px + 1, py, hex('#ffd34a')); R.pset(px, py - 1, hex('#ffd34a')); } }
  const fl = tramo(t, r(0.3097), r(0.3097) + 0.25) - tramo(t, r(0.37), r(0.40));
  if (fl > 0) for (let x = 120; x <= 208; x++) for (const y of [112, 143]) if ((x + Math.floor(t * 12)) % 4 < 2) { R.pset(x, y, hex('#ffd34a')); }
  if (fl > 0) for (let y = 112; y <= 143; y++) for (const x of [120, 208]) if ((y + Math.floor(t * 12)) % 4 < 2) R.pset(x, y, hex('#ffd34a'));
  if (dibuja && rk.mano) { const [hx, hy] = rk.mano; R.linea(hx, hy, hx - 4, hy - 7, hex('#f4f0e6')); R.linea(hx - 1, hy - 1, hx - 5, hy - 6, hex('#c8c4bc')); R.pset(hx + 1, hy + 1, K); }
  // el hermano que entra con los libros y se para a mirar
  const ue = tramo(t, P5 + 0.6, P5 + 2.6), bx = Math.round(lerp(300, 246, ease(ue)));
  const rb = R.actor(EL.monje1, bx, 160, t, { dir: -1, anda: ue > 0 && ue < 1, sostiene: true, sorpresa: t > r(0.3097) && t < r(0.36), sonrisa: t > r(0.36) });
  if (rb.mano) { const [hx, hy] = rb.mano; for (const [k, c] of [[0, '#7a2a1e'], [1, '#2a4a6a'], [2, '#5a6a2a']]) { R.rect(hx - 5, hy - 3 - k * 3, hx + 4, hy - 1 - k * 3, K); R.rect(hx - 4, hy - 3 - k * 3 + 1, hx + 3, hy - 2 - k * 3 + 1, hex(c)); } }
  T.kircherDelante(R, t, {});
};
// ── 6 · INSERTO: el mapa del Atlántico, las chinchetas de cada época ──
const PIN = [[r(0.4235), [-30, 33], 1665, '#c83a3a'], [r(0.4565), [17.6, 59.9], 1679, '#3a6ac8'], [r(0.488), [25.4, 36.4], 1967, '#e8a020'], [r(0.5175), [-79.3, 25.7], 1968, '#3aa86a'], [r(0.5468), [14.25, 37.07], 2015, '#a84ac8'], [r(0.5762), [-11.4, 21.1], 2026, '#e86a2a']];
const PM = equirect([8, 8, 312, 172], [-92, 42, 12, 70]);
const añoMapa = (t) => { if (t < PIN[0][0]) return 1665; for (let i = 1; i < PIN.length; i++) if (t < PIN[i][0]) { const u = tramo(t, PIN[i - 1][0], PIN[i][0]); return Math.round(lerp(PIN[i - 1][2], PIN[i][2], u * u)); } return 2026; };
const p6 = (t) => {
  mapaPapel(R, t, PM, { reticula: 10, rosa: [128, 58], mesa: 8 });
  pintar(R, PM, TIERRA, (x, y) => hh(x >> 1, y, 151) < 0.08 ? PAPEL.tierraS : PAPEL.tierra, { somera: PAPEL.somera });
  R.recorte([8, 8, 311, 171]);
  // el grano de la tierra (punteado de grabado junto a la costa y suelto tierra adentro) y las sierras en «^»
  for (let y = 8; y < 172; y++) for (let x = 8; x < 312; x++) { const c = R.pget(x, y); if (c === PAPEL.tierra && (hh(x, y, 77) < 0.05 || (hh(x >> 1, y >> 1, 78) < 0.3 && (R.pget(x - 2, y) === PAPEL.costa || R.pget(x + 2, y) === PAPEL.costa || R.pget(x, y - 2) === PAPEL.costa || R.pget(x, y + 2) === PAPEL.costa)))) R.pset(x, y, PAPEL.tierraS); }
  for (const [l0, a0, l1, a1, n] of [[6, 45.5, 15, 47, 5], [-1.5, 42.8, 2.5, 42.5, 3], [-8, 31, 3, 34.5, 5], [-83, 35, -74, 41.5, 5], [8, 60, 18, 67, 5], [20, 43, 26, 41.5, 3], [-5, 40, -2, 37.5, 2], [36, 38, 42, 39.5, 3]])
    for (let k = 0; k < n; k++) { const [x, y] = PM([lerp(l0, l1, k / Math.max(1, n - 1)), lerp(a0, a1, k / Math.max(1, n - 1))]).map(Math.round); R.linea(x - 2, y + 1, x, y - 2, hex('#8a7a5a')); R.linea(x, y - 2, x + 2, y + 1, hex('#b8a888')); }
  // dos naos de tinta que cruzan el océano
  for (const [l0, a0, l1, a1, d] of [[-62, 40, -44, 37, 1], [-22, 14, -38, 19, -1]]) { const u = tramo(t, P6, P7), [x, y] = PM([lerp(l0, l1, u), lerp(a0, a1, u)]).map(Math.round), bb = Math.round(Math.sin(t * 3) * 0.6);
    for (let i = -4; i <= 4; i++) R.pset(x + i, y + bb + (Math.abs(i) > 2 ? -1 : 0), hex('#4a3a2a')); R.linea(x, y + bb - 1, x, y + bb - 7, hex('#4a3a2a')); R.rect(x - 2, y + bb - 6, x + 2, y + bb - 3, hex('#f4ecd8')); R.pset(x + 3 * d, y + bb - 7, hex('#c83a3a')); for (let i = 1; i < 6; i++) if (i % 2) R.pset(x - d * (4 + i), y + bb + 1, hex('#e8f0f8')); }
  // la ruta de tinta que une las chinchetas, por orden, que se dibuja de una a otra
  for (let i = 1; i < PIN.length; i++) { const u = tramo(t, PIN[i - 1][0] + 0.1, PIN[i][0]); if (u <= 0) continue;
    const [ax, ay] = PM(PIN[i - 1][1]), [bx, by] = PM(PIN[i][1]), n = Math.round(Math.hypot(bx - ax, by - ay)), cx = (ax + bx) / 2, cy = (ay + by) / 2 - n * 0.18;
    for (let k = 0; k <= n * u; k++) { const s = k / n, x = (1 - s) * (1 - s) * ax + 2 * (1 - s) * s * cx + s * s * bx, y = (1 - s) * (1 - s) * ay + 2 * (1 - s) * s * cy + s * s * by; if (k % 4 < 2) R.pset(Math.round(x), Math.round(y), hex('#5a3a2a')); } }
  for (const [ti, ll, , c] of PIN) { const b = tramo(t, ti - 0.3, ti); if (b <= 0) continue; const [x, y] = PM(ll).map(Math.round); chincheta(R, x, y, t, hex(c), { baja: ease(b), pulso: t > r(0.6) }); }
  R.recorte(null);
  // la lupa que se pasea por el borde del mapa (la mesa del estudio)
  T.c_lupa(R, Math.round(lerp(40, 60, (Math.sin(t * 0.8) + 1) / 2)), 150, 1);
};
// ── 7 · J2: Atom pone las pistas en fila delante de la pecera ──
const SL = [180, 204, 228, 252], PILA = [[274, 143], [286, 146], [268, 148], [292, 144]];
const PON = [r(0.6959), r(0.7863), r(0.8524), r(0.9233)];
const KS = [[P7, 250], [PON[0] - 0.15, SL[0] + 8]], COGE = [-1];
for (let k = 1; k < 4; k++) { const vuelve = PON[k - 1] + 0.1 + Math.abs(SL[k - 1] + 8 - 270) / 110; COGE.push(vuelve); KS.push([PON[k - 1] + 0.1, SL[k - 1] + 8], [vuelve, 270], [vuelve + 0.2, 270], [PON[k] - 0.15, SL[k] + 8]); }
KS.push([PON[3] + 0.1, SL[3] + 8], [PON[3] + 0.7, 226]);
const p7 = (t) => {
  const o = { camara: 'mesa', sin: ['cesta', 'lupa', 'reloj'] };
  T.estudio(R, t, o);
  T.c_pecera(R, 122, 146, t, { escala: 2, hunde: 1, bomba: false });
  // el montón de pistas que quedan por poner, detrás
  for (let k = 3; k >= 0; k--) if (t < COGE[k] || k === 0 && t < P7) pistaObj(k, PILA[k][0], PILA[k][1], 2.2, t);
  const [ax, mueve, d] = pista(KS, t);
  let lleva = -1; for (let k = 0; k < 4; k++) if (t >= COGE[k] && t < PON[k]) { lleva = k; break; }
  const fin = t > PON[3] + 0.7;
  const ra = T.AT.atom(R, Math.round(ax), 148, t, { s: 2, dir: fin ? -1 : mueve ? d : (lleva >= 0 && t < PON[lleva] - 0.15 ? 1 : -1), pose: lleva >= 0 ? 'sostiene' : mueve ? 'camina' : fin ? 'brazos' : 'quieto', cara: fin ? 'sonrisa' : 'normal', habla: voz(t) });
  // las que ya están en la fila, delante de Atom; y la que lleva en la mano, que baja a su sitio
  for (let k = 0; k < 4; k++) if (t >= PON[k]) pistaObj(k, SL[k], 156, 2.2, t);
  if (lleva >= 0 && ra.mano) { const [mx, my] = ra.mano, u = tramo(t, PON[lleva] - 0.25, PON[lleva]); pistaObj(lleva, Math.round(lerp(mx, SL[lleva], u)), Math.round(lerp(my + 4, 156, u)), 2.2, t); }
  T.estudioDelante(R, t, o);
};
// ── 8 · J1: la pizarra de los misterios ──
const TIZA = hex('#e8ece0'), TIZA2 = hex('#a8b8a8');
const iconos = (R2, t, rect) => {
  const enc = (k) => { const u = (t - q(0.27)) / 0.13 - k; return u > 0 && u < 1.6; };   // se encienden uno a uno en «all these mysteries»
  const tz = (k) => enc(k) ? hex('#fff6b0') : TIZA;
  const L = (k, x0, y0, x1, y1) => R2.linea(x0, y0, x1, y1, tz(k));
  // 1 la ciudad de anillos
  for (const [rr, k0] of [[10, 0], [6, 1], [2, 2]]) for (let k = 0; k < 40; k++) { const an = k / 40 * Math.PI * 2; if ((k + k0) % 5) R2.pset(Math.round(130 + Math.cos(an) * rr), Math.round(46 + Math.sin(an) * rr * 0.7), tz(0)); }
  L(0, 130, 51, 130, 58);
  // 2 el lingote
  L(1, 150, 50, 166, 50); L(1, 152, 45, 164, 45); L(1, 150, 50, 152, 45); L(1, 166, 50, 164, 45); L(1, 155, 47, 159, 47);
  // 3 el mapa al revés: un papel con su isla y la flecha que gira
  L(2, 178, 39, 194, 39); L(2, 178, 53, 194, 53); L(2, 178, 39, 178, 53); L(2, 194, 39, 194, 53); R2.disco(186, 46, 2, tz(2));
  for (let k = 0; k < 12; k++) { const an = -0.4 + k / 12 * 3.6; R2.pset(Math.round(186 + Math.cos(an) * 10), Math.round(46 + Math.sin(an) * 9), tz(2)); } L(2, 192, 37, 195, 36); L(2, 192, 37, 193, 40);
  // 4 el túmulo de Upsala con su banderín
  for (let i = -10; i <= 10; i++) R2.pset(130 + i, Math.round(80 - Math.sqrt(Math.max(0, 100 - i * i)) * 0.7), tz(3)); L(3, 119, 80, 141, 80); L(3, 133, 73, 133, 64); L(3, 133, 64, 138, 66); L(3, 138, 66, 133, 68);
  // 5 la «carretera» de Bimini: losas en fila y una ola
  for (let k = 0; k < 5; k++) { const x = 147 + k * 5, y = 80 - k; L(4, x, y, x + 3, y); L(4, x, y - 3, x + 3, y - 3); L(4, x, y, x, y - 3); L(4, x + 3, y, x + 3, y - 3); }
  for (let i = 0; i < 22; i++) R2.pset(147 + i, Math.round(84 + Math.sin(i * 0.8) * 1.2), tz(4));
  // 6 el volcán de Santorini con su humo
  L(5, 176, 82, 182, 70); L(5, 182, 70, 190, 70); L(5, 190, 70, 196, 82); L(5, 174, 82, 198, 82);
  for (let k = 0; k < 3; k++) { const yy = 64 - k * 5 - Math.round((t * 3) % 5); R2.disco(186 + (k % 2) * 3 - 1, yy, 2, TIZA2); }
};
const p8 = (t) => {
  const o = { sin: ['cerebro', 'cesta'], pizarra: iconos };
  T.estudio(R, t, o);
  T.c_pecera(R, 245, 134, t, { escala: 0.8, hunde: 1 });
  const ue = tramo(t, P8 + 0.1, P8 + 1.2), ax = Math.round(lerp(276, 222, ease(ue))), vuelve = q(0.073), abre = q(0.229), piensa = q(0.38);
  const pose = ue > 0 && ue < 1 ? 'camina' : t < vuelve ? 'senala' : t < abre ? 'saluda' : t < piensa ? 'brazos' : 'piensa';
  T.AT.atom(R, ax, 162, t, { s: 2, dir: ue < 1 || (t > abre && t < piensa) ? -1 : 1, pose, cara: t > abre ? 'sonrisa' : 'normal', habla: voz(t) });
  T.estudioDelante(R, t, o);
  if (t > piensa) { const u = tramo(t, piensa, piensa + 0.3); R.icono('?', ax + 10, Math.round(104 - u * 6), hex('#fff6b0')); }
};
// ── 9 · INSERTO: el pececito nada por el templo hundido; Atom mira a cámara ──
const LAD = ['#4a2420', '#5a2c24', '#6a3428', '#7a3e2c', '#864a34'].map(hex), JUNTA = hex('#2e1c18'), MAD = ['#4a2e1a', '#5a3a22', '#6a4628', '#7a5432'].map(hex);
const p9 = (t) => {
  for (let y = 0; y < 180; y++) { const fila = Math.floor(y / 7), off = (fila % 2) * 9;
    for (let x = 0; x < 320; x++) {
      if (y < 140) {
        const bx = (x + off) % 18, junta = bx === 0 || y % 7 === 6, n = hh(Math.floor((x + off) / 18), fila, 41);
        const luz = Math.max(0, 1 - Math.hypot((x - 160) / 190, (y - 70) / 120)), calma = x > 270 && y < 50 ? 0.5 : 1;
        const i = Math.max(0, Math.min(4, Math.round(luz * 3 + (n - 0.5) * 1.6 * calma + (hh(x, y, 42) < 0.06 ? -1 : 0))));
        R.pset(x, y, junta ? JUNTA : LAD[i]);
      } else {
        const g = Math.sin(x * 0.045 + Math.sin(y * 0.8) * 1.5 + (y >> 3) * 2.1) + (hh(x >> 3, y >> 2, 43) - 0.5);
        const tabla = (x + (y >> 3) * 37) % 64 === 0;
        R.pset(x, y, y >= 172 ? (y === 172 ? MAD[3] : MAD[0]) : tabla ? JUNTA : MAD[g > 0.7 ? 3 : g > -0.2 ? 2 : 1]);
      }
    }
  }
  // en la pared: el cuadro de la ciudad de los anillos (marco dorado) y la balda con libros, un globo y una planta
  R.rect(30, 28, 104, 80, K); R.rect(31, 29, 103, 79, hex('#c89a3a')); R.rect(33, 31, 101, 77, hex('#8a6420')); R.rect(35, 33, 99, 75, hex('#2a4a6a'));
  for (let y = 34; y <= 74; y++) for (let x = 36; x <= 98; x++) { const d = Math.hypot((x - 67) / 28, (y - 56) / 15); const c = d < 0.18 ? hex('#e8e0c8') : d < 0.36 ? hex('#3a7ab8') : d < 0.58 ? hex('#6a8a4a') : d < 0.74 ? hex('#3a7ab8') : d < 0.98 ? hex('#5a7a3a') : y < 44 ? hex('#e8a060') : hex('#2a5a8a'); R.pset(x, y, c); }
  R.rect(64, 50, 70, 54, hex('#f4e8c0')); R.rect(65, 48, 69, 49, hex('#e8b830')); R.linea(67, 58, 67, 74, hex('#2a5a8a'));
  if (Math.floor(t * 2) % 3 === 0) R.pset(66, 49, hex('#ffffff'));
  R.rect(214, 86, 312, 89, K); R.rect(215, 86, 311, 88, hex('#7a5432')); R.rect(220, 89, 224, 94, hex('#4a2e1a')); R.rect(302, 89, 306, 94, hex('#4a2e1a'));
  for (let k = 0; k < 9; k++) { const x0 = 218 + k * 6, hgt = 14 + (k * 5) % 6; R.rect(x0, 86 - hgt, x0 + 4, 85, K); R.rect(x0 + 1, 87 - hgt, x0 + 3, 85, hex(['#7a2a1e', '#2a4a6a', '#5a6a2a', '#8a6a2a', '#4a3a6a'][k % 5])); R.pset(x0 + 2, 82 - hgt + 6, hex('#e8d8b0')); }
  R.disco(284, 76, 7, K); R.disco(284, 76, 6, hex('#3a7ab8')); R.poligono([[280, 72], [286, 70], [288, 78], [282, 80]], hex('#6a9a4a')); R.rect(283, 83, 285, 85, hex('#c8a040'));
  R.rect(296, 76, 308, 85, K); R.rect(297, 77, 307, 85, hex('#b8603a'));
  for (let k = 0; k < 5; k++) { const an = -1.9 + k * 0.45 + Math.sin(t * 1.2 + k) * 0.08; R.linea(302, 76, Math.round(302 + Math.cos(an) * 10), Math.round(76 + Math.sin(an) * 9), hex('#4a8a3a')); R.pset(Math.round(302 + Math.cos(an) * 10), Math.round(76 + Math.sin(an) * 9), hex('#7aba5a')); }
  // el reloj de pared, sin números: doce marcas y las agujas que andan
  R.disco(176, 42, 13, K); R.disco(176, 42, 12, hex('#c8a040')); R.disco(176, 42, 10, hex('#f2ead6'));
  for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; R.pset(Math.round(176 + Math.cos(an) * 8), Math.round(42 + Math.sin(an) * 8), hex('#5a4a3a')); }
  const am = t * 0.6, ah = t * 0.05 + 2; R.linea(176, 42, Math.round(176 + Math.cos(am) * 8), Math.round(42 + Math.sin(am) * 8), K); R.linea(176, 42, Math.round(176 + Math.cos(ah) * 5), Math.round(42 + Math.sin(ah) * 5), K); R.pset(176, 42, hex('#c83a2a'));
  // el reloj de arena y los libros en la mesa
  T.c_relojArena(R, 44, 160, 1.6, t);
  for (const [k, c] of [[0, '#7a2a1e'], [1, '#2a4a6a'], [2, '#5a6a2a'], [3, '#8a6a2a']]) { const y0 = 160 - k * 6; R.rect(262 + (k % 2) * 3, y0 - 6, 306 - (k % 2) * 2, y0, K); R.rect(263 + (k % 2) * 3, y0 - 5, 305 - (k % 2) * 2, y0 - 1, hex(c)); R.rect(263 + (k % 2) * 3, y0 - 4, 305 - (k % 2) * 2, y0 - 4, hex('#e8d8b0')); }
  const pez = tramo(t, P9 + 0.2, P9 + 1.6);
  T.c_pecera(R, 156, 168, t, { escala: 3.2, hunde: 1, pez, bomba: false });
  const sorpresa = q(0.5244), rie = q(0.70), mira = q(0.86);
  T.AT.atom(R, 236, 168, t, { s: 2, dir: t > mira ? 1 : -1, pose: t > mira ? 'saluda' : t > sorpresa && t < rie ? 'senala' : 'quieto', cara: t > mira + 0.4 ? 'guino' : t > rie ? 'sonrisa' : t > sorpresa ? 'sorpresa' : 'normal', habla: voz(t) });
};
const efectos = [[0.7, 'lapiz'], [a(0.11), 'lapiz'], [P2 + 0.3, 'pasos'], [a(0.33), 'brillo'], [a(0.4627), 'palmada'], [a(0.5637) + 0.1, 'whoosh'], [a(0.70), 'lapiz'], [a(0.756), 'brillo'],
  [P4 + 0.2, 'viento', { dur: 2 }], [a(0.924), 'ola'], [P5 + 0.4, 'lapiz'], [P5 + 0.8, 'pasos'], [r(0.3097), 'golpecito'],
  [PIN[0][0], 'golpecito'], [PIN[2][0], 'golpecito'], [PIN[5][0], 'golpecito'],
  [PON[0], 'toc'], [PON[1], 'toc'], [PON[2], 'toc'], [PON[3], 'toc'],
  [P8 + 0.15, 'pasos'], [q(0.229), 'brillo'], [P9 + 0.3, 'burbujas'], [q(0.88), 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, año: (t) => t < P5 ? -360 : t < P6 ? 1665 : t < P7 ? añoMapa(t) : 2026 });
''')
