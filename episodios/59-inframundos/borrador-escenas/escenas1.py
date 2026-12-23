E = {}

# ayudas que comparten las dos escenas (van dentro de cada cuerpo)
AYUDAS = r'''
const K = hex('#1a1424'), BL = hex('#ffffff');
const ease = (u) => u * u * (3 - 2 * u);
const mez = (a, b, f) => { let r = 0; for (const s of [0, 8, 16]) r |= (Math.round(((a >>> s) & 255) * (1 - f) + ((b >>> s) & 255) * f) & 255) << s; return (0xff000000 | r) >>> 0; };
const azar = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], tr4 = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
// anda de x0 a x1 entre a y b: [x, ¿anda?]
const paseo = (t, a, b, x0, x1) => { const u = tramo(t, a, b); return [Math.round(lerp(x0, x1, u)), u > 0 && u < 1]; };
// un resplandor tramado que se suma
const brilla = (cx, cy, rx, ry, c, f) => { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g > 0 && g * f * 1.5 > tr4(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.62, g * f))); } };
// el haz de una linterna, de (x0, y0) a (x1, y1), con el borde tramado
const haz = (x0, y0, x1, y1, w1, f, c = hex('#fff2c0')) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; const X0 = Math.max(0, Math.min(x0, x1) - w1), X1 = Math.min(319, Math.max(x0, x1) + w1), Y0 = Math.max(0, Math.min(y0, y1) - w1), Y1 = Math.min(179, Math.max(y0, y1) + w1);
  for (let y = Math.floor(Y0); y <= Y1; y++) for (let x = Math.floor(X0); x <= X1; x++) { const a = (x - x0) * ux + (y - y0) * uy, b = Math.abs((x - x0) * -uy + (y - y0) * ux); if (a < 1 || a > L) continue; const w = 1.4 + (w1 - 1.4) * a / L; if (b > w) continue; const g = f * (1 - a / L * 0.55) * (b < w * 0.55 ? 1 : 0.55); if (g > tr4(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.5, g * 0.62))); } };
// el farol de Atom colgado de su mano
const farol = (m, t, s = 0.6, en1 = 1, suelo = 999, o = {}) => T.c_gagIN(R, Math.round(m[0]), Math.round(Math.min(m[1], suelo - 17 * s)), t, { tipo: 'farol', cuelga: true, escala: s, encendido: en1, ...o });
// una linterna de mano de 8 px que apunta hacia dir
const linternaMano = (m, dir) => { const x = Math.round(m[0]), y = Math.round(m[1]); R.rect(x - 3, y - 2, x + 3, y + 1, K); R.rect(x - 2, y - 1, x + 2, y, hex('#d03a3a')); R.rect(x - 2, y - 1, x + 2, y - 1, hex('#f07a6a')); const a = x + 4 * dir; R.rect(Math.min(a, a + dir * 2), y - 3, Math.max(a, a + dir * 2), y + 2, K); R.rect(a, y - 2, a, y + 1, hex('#ffe89a')); R.pset(a + dir, y - 1, BL); R.pset(a + dir, y, BL); return [a + dir * 2, y]; };
// el bocadillo con un símbolo, que sale con un salto
const globo = (x, y, icono, u, c = '#c8303a') => { if (u <= 0) return; const e = u < 1 ? Math.sin(u * 2.2) * 1.1 : 1, h = Math.round(17 * Math.min(1.1, e)), w = Math.round(9 * Math.min(1.1, e)); if (h < 5) return; const y0 = Math.round(y - h), X = Math.round(x);
  R.rect(X - w + 2, y0, X + w - 2, y - 3, K); R.rect(X - w, y0 + 2, X + w, y - 5, K); R.rect(X - w + 2, y0 + 1, X + w - 2, y - 4, hex('#fbf6e8')); R.rect(X - w + 1, y0 + 2, X + w - 1, y - 5, hex('#fbf6e8')); R.rect(X - w + 2, y - 5, X + w - 2, y - 4, hex('#dcd2bc'));
  R.rect(X - 2, y - 3, X + 2, y - 3, K); R.rect(X - 1, y - 4, X + 1, y - 3, hex('#dcd2bc')); R.rect(X - 1, y - 2, X + 1, y - 2, K); R.pset(X, y - 2, hex('#dcd2bc')); R.pset(X, y - 1, K); if (h >= 15) R.icono(icono, X - (icono === '!' ? 1 : 2), y0 + 4, hex(c), hex('#e8dcc4')); };
'''

E['in-gancho'] = ('Gancho', '''// IN-GANCHO (frases 1–3), sin cartela. Ocho planos:
// 1. LA MINIATURA: el sacerdote y el emperador, cada uno en su orilla del río de mercurio, con la luz en alto; una gota cae
//    del techo, en «mercury» el metal se enciende y su anillo cruza los dos reflejos (golpe);
// 2. Teotihuacán, hacia el 250: el sacerdote vierte la plata en los lagos de la sala del fondo y se va; las piedras cierran
//    el túnel detrás de él y la plata se queda brillando sola;
// 3. el cronista cuenta la tumba china: a oscuras, y en «made it flow like rivers» los ríos se encienden;
// 4. la colina de hoy, cerrada: Atom llega a la verja y prueba el candado; el guarda le dice que no;
// 5. el estudio: Atom se ajusta la cuerda, enciende el farol y va hacia la maqueta de la tierra;
// 6. la escalera a oscuras: baja y su farol abre camino, escalón a escalón;
// 7. sobre la maqueta: se asoma al agujero, mira a cámara con la pregunta y se descuelga;
// 8. el mundo en corte: una mujer de Teotihuacán y un médico chino, de espaldas, que no se conocen, y debajo de los dos
//    el mismo mundo encendido; Atom baja por su cuerda entre ellos.''', r'''
import { figura, grado, halo } from '/atomo/plato/escenas/mini-chibi.js';
''' + AYUDAS + r'''
const a = (f) => en('promesa', f), b = (f) => en('cerrada', f), c = (f) => en('pregunta', f);
const mercurio = a(0.468), ambos = a(0.726);                                   // «mercury», «both»
const P2 = 5.86, P3 = b(0.313), P4 = b(0.72), P5 = c(-0.019), P6 = c(0.204), P7 = c(0.427), P8 = c(0.775);
const sellado = b(0.092), fluye = b(0.565), cerrado = b(0.925), cuestion = c(0.487), porque = c(0.58), bajo = c(0.895);

// ── 1 · la miniatura, viva ──
const alza = (d, dir, k) => { const sh = -(d.dxCuerpo ?? 0), sx = dir > 0 ? 72 + sh : 62 - sh, yC = 90 - d.altoCuerpo; return [sx + 7 * dir, yC + 5 - k]; };
const GOTA = [182, 34], CAE = [182, 161];
const p1 = (t) => {
  const sube = ease(tramo(t, mercurio - 0.35, mercurio + 0.1)), k = Math.round(sube * 3), luzY = 84 - 3 * k;
  const o = { encuadre: 'rio', camara: 'general', antorcha: [96, luzY], farol: [224, luzY + 4] };
  T.gruta(R, t, o);
  const S = 3, y = 142, pasmo = t > mercurio && t < mercurio + 1.5;
  const sac = (r) => figura(r, EL.sacerdoteIN, 62, y, t, { dir: 1, quieto: false, sorpresa: pasmo, sostiene: alza(EL.sacerdoteIN, 1, k), cosa: (q, m) => T.a_antorchaMano(q, m[0], m[1], t) }, S);
  const emp = (r) => figura(r, EL.emperadorIN, 258, y, t, { dir: -1, quieto: false, sorpresa: pasmo, sostiene: alza(EL.emperadorIN, -1, k), cosa: (q, m) => T.a_farolMano(q, m[0], m[1], t) }, S);
  T.reflejar(R, 4, 140, y, t, sac); T.reflejar(R, 180, 316, y, t, emp);
  // el metal se enciende del fondo hacia nosotros
  const w = tramo(t, mercurio, mercurio + 0.9), B = R.buf, FR = lerp(84, 196, w);
  if (w > 0) for (let yy = 88; yy < 180; yy++) { const d = FR - yy; if (d < 0) break; const g = d < 26 ? 0.55 * (1 - d / 26) + 0.12 : 0.12; const mw = yy >= 142 ? 400 : yy > 120 ? lerp(32, 50, (yy - 120) / 22) : yy > 106 ? lerp(20, 32, (yy - 106) / 14) : 11, cx = yy >= 142 ? 160 : yy > 120 ? lerp(177, 160, (yy - 120) / 22) : yy > 106 ? lerp(160, 177, (yy - 106) / 14) : 152;
    for (let x = Math.max(0, Math.round(cx - mw)); x < Math.min(320, cx + mw); x++) { const i = yy * 320 + x, q = B[i], l = ((q & 255) + ((q >> 8) & 255) + ((q >> 16) & 255)) / 765; B[i] = mez(q, hex('#e8f2ff'), g * (0.25 + l)); } }
  // la gota: se hincha en la punta de la estalactita, cae y suelta sus anillos
  const hin = tramo(t, 0.5, mercurio - 0.45), cae = tramo(t, mercurio - 0.45, mercurio);
  if (cae < 1) { const gy = lerp(GOTA[1], CAE[1], cae * cae), r = cae > 0 ? 2 : 1 + Math.round(hin); for (let j = -r - 2; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j * 0.8); if (d < r + 1.2) R.pset(GOTA[0] + i, Math.round(gy) + j, d > r + 0.1 ? K : i + j < -1 ? BL : i > 0 ? hex('#8a98ac') : hex('#d0dcea')); } if (cae > 0.15) for (let j = 4; j < 12; j++) R.pset(GOTA[0], Math.round(gy) - j, hex('#a8b8cc')); }
  const copia = B.slice();
  for (const [r0, v, gx, gy] of [[0, 78, ...CAE], [0.32, 78, ...CAE], [0.7, 74, ...CAE], [ambos - mercurio, 34, 92, 166], [ambos - mercurio + 0.35, 34, 92, 166], [ambos - mercurio + 0.15, 34, 268, 166], [ambos - mercurio + 0.5, 34, 268, 166]]) { const u = t - mercurio - r0; if (u <= 0 || u > 3.2) continue; const rx = 4 + u * v, ry = rx * 0.2, f = Math.max(0, 1 - u / 3.2);
    for (let yy = 143; yy < 180; yy++) for (let x = 0; x < 320; x++) { const d = (Math.hypot((x - gx) / rx, (yy - gy) / ry) - 1) * ry; if (Math.abs(d) > 3.2) continue; const i = yy * 320 + x, sy = Math.min(179, Math.max(143, yy + (d > 0 ? 3 : -3))); let q = copia[sy * 320 + Math.min(319, x + 2)]; if (Math.abs(d) < 0.75) q = mez(q, BL, 0.35 + 0.6 * f); else if (d > 0 && d < 2) q = mez(q, hex('#101424'), 0.45 * f + 0.1); B[i] = q; } }
  const sal = tramo(t, mercurio, mercurio + 0.55); if (sal > 0 && sal < 1) for (let i = 0; i < 9; i++) { const d = (i - 4) * 5 * sal, yy = CAE[1] - Math.sin(sal * 3.14) * (15 - Math.abs(i - 4) * 2.4); R.rect(Math.round(CAE[0] + d), Math.round(yy), Math.round(CAE[0] + d) + 1, Math.round(yy) + 1, i % 2 ? BL : hex('#c8d4de')); }
  halo(R, 96, luzY, 74, 66, '#ffb060', 0.5 + 0.1 * sube); halo(R, 224, luzY + 12, 66, 60, '#ffd890', 0.4 + 0.12 * sube);
  sac(R); emp(R);
  T.grutaDelante(R, t, o);
  grado(R, { cx: 160, cy: 96, rx: 210, ry: 130, desde: 0.62, max: 0.55 });
};

// ── 2 · el final del túnel sellado ──
const TAP = [112, 88, 204, 153];
const p2 = (t) => {
  const vete = sellado - 0.35, [x, anda] = paseo(t, vete, vete + 2.9, 184, 34), vierte = t < vete - 0.25;
  const hg = 0.25 + 0.75 * tramo(t, P2, vete), llama = [x + (vierte ? 17 : -3), 112];
  const o = { encuadre: 'corte', camara: 'cerca', epoca: 'viva', hg, avance: (llama[0] + 14) / 276 };
  // las piedras caen y cierran el túnel cuando él ya ha pasado
  const cierra = tramo(t, vete + 1.62, vete + 2.1), B = R.buf; let lleno = null;
  if (cierra > 0) { T.teotihuacan(R, t, { ...o, epoca: undefined }); lleno = B.slice(); }
  T.teotihuacan(R, t, { ...o, tapon: false }); const base = lleno && B.slice();
  const m = R.actor(EL.sacerdoteIN, x, 150, t, { dir: vierte ? 1 : -1, anda, sostiene: true }).mano;
  if (vierte) { // el cuenco de barro y el hilo de plata que cae en el lago
    const [mx, my] = m; for (let j = 0; j < 6; j++) R.rect(mx - 1 + (j >> 1), my - 3 + j, mx + 8 - (j >> 1), my - 3 + j, j === 0 ? K : j === 1 ? hex('#e07a4a') : j === 5 ? K : hex('#a8482a')); R.rect(mx, my - 4, mx + 8, my - 4, hex('#dce8f2'));
    for (let j = 0; j < 151 - my; j++) { const X = mx + 8 + Math.sqrt(j / (151 - my)) * (229 - mx - 8); R.pset(Math.round(X), my - 3 + j, (j + Math.floor(t * 22)) % 5 ? hex('#e8f0f8') : hex('#9aa8b8')); R.pset(Math.round(X) + 1, my - 3 + j, hex('#c8d4de')); }
  } else T.a_antorchaMano(R, m[0], m[1], t);
  T.teotihuacanDelante(R, t, { ...o, tapon: false });
  if (lleno) { const cu = cierra * cierra, alto = Math.round((1 - cu) * 58); for (let y = 152; y >= 92; y--) for (let X = TAP[0]; X < TAP[2]; X++) { const sy = y + alto; if (sy > 152) continue; const i = sy * 320 + X, q = lleno[i]; if (q !== base[i]) B[y * 320 + X] = q; } }
  // la plata se queda sola, brillando en lo oscuro
  const solo = tramo(t, vete + 1.8, vete + 2.8); if (solo > 0) { brilla(256, 148, 54, 20, hex('#cfe4ff'), 0.5 * solo + 0.1 * Math.sin(t * 5) * solo); for (let k = 0; k < 5; k++) { const X = 222 + k * 17, f = Math.sin(t * 4 + k * 1.9); if (f > 0.3) { R.rect(X - 1, 150, X + 1, 150, BL); R.pset(X, 149, BL); R.pset(X, 151, BL); } } }
  const polvo = tramo(t, vete + 2.05, vete + 3); if (polvo > 0 && polvo < 1) for (let k = 0; k < 26; k++) { const s = k % 2 ? 1 : -1; R.pset(Math.round(158 + s * (22 + polvo * (8 + azar(k) * 24))), Math.round(150 - azar(k, 2) * 26 * polvo), hex('#c8a878')); }
};

// ── 3 · la tumba del emperador, como la cuenta el cronista ──
const p3 = (t) => {
  const os = 0.62 * (1 - ease(tramo(t, fluye - 0.1, fluye + 1.1))), o = { encuadre: 'sala', camara: 'general', oscuro: os };
  T.qin(R, t, o);
  brilla(52, 136, 62, 40, hex('#ffb860'), 0.4);
  const [x, anda] = paseo(t, P3 - 0.2, P3 + 1.6, 2, 52), habla = t > P3 + 1.6 && t < fluye, abre = t > fluye;
  const s = R.actor(EL.simaIN, x, 150, t, { dir: 1, anda, habla, sostiene: !abre, brazos: abre && t < fluye + 1.7, dedo: t >= fluye + 1.7, sonrisa: abre });
  if (!abre) { const [mx, my] = s.mano; R.rect(mx - 1, my - 5, mx + 7, my + 3, K); for (let i = 0; i < 4; i++) R.rect(mx + i * 2, my - 4, mx + i * 2, my + 2, hex(i % 2 ? '#e8d4a0' : '#c8a868')); R.rect(mx, my - 2, mx + 6, my - 2, hex('#a83428')); }
  const [xa, an] = paseo(t, P3 - 0.2, P3 + 1.5, -26, 28), A = T.AT.atom(R, xa, 152, t, { dir: 1, pose: an ? 'camina' : abre ? 'brazos' : 'sostiene', cara: abre ? 'sorpresa' : 'normal' });
  farol(abre && !an ? A.mano1 : A.mano, t, 0.6, 1, 152);
  T.qinDelante(R, t, o);
};

// ── 4 · la colina de hoy: la verja y su candado ──
const p4 = (t) => {
  const o = { encuadre: 'hoy', camara: 'general', hora: 'dia' };
  T.colina(R, t, o);
  const [xp, ap] = paseo(t, P4 - 1.2, P5 + 1.5, 24, 146); R.actor(EL.paseanteIN, xp, 162, t, { dir: 1, anda: ap }); R.actor(EL.paseante2IN, xp - 19, 162, t, { dir: 1, anda: ap, habla: Math.sin(t * 7) > 0 });
  const no = t > cerrado - 0.1; R.actor(EL.guardiaIN, 182, 166, t, { dir: 1, dedo: no, habla: no && Math.sin(t * 9) > 0 });
  T.colinaDelante(R, t, o);
  // Atom llega, tira del candado y no se abre
  const [xa, an] = paseo(t, P4 - 0.3, cerrado - 0.55, 312, 271), tira = t > cerrado - 0.45 && t < cerrado + 0.5, dx = tira ? Math.round(Math.sin(t * 26)) : 0;
  const A = T.AT.atom(R, xa + dx, 178, t, { s: 1.5, dir: -1, pose: an ? 'camina' : tira ? 'senala' : 'sostiene', cara: tira ? 'normal' : t > cerrado + 0.5 ? 'triste' : 'sonrisa' }); farol(tira ? A.mano1 : A.mano, t, 0.85, 0.9, 178);
  if (tira) { const X = 250 + dx * 2; for (const [i, j] of [[-6, -6], [6, -6], [-8, 0], [8, 0]]) R.linea(X + i, 162 + j, X + i * 1.5, 162 + j * 1.5, BL); }
};

// ── 5 · el estudio: la cuerda y el farol ──
const cincha = (A, t, s, parte) => T.c_gagIN(R, A[0], A[1], t, { tipo: 'cuerda', escala: s, parte, desde: [A[0], A[1] - 13 * s] });
const p5 = (t) => {
  const o = { camara: 'general', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] };
  T.estudio(R, t, o);
  const enc = tramo(t, c(0.1), c(0.115));
  const M1 = T.c_tierra(R, 212, 134, t, { pisos: 0 });
  // los cuatro agujeros respiran una luz cuando se enciende el farol
  M1.agujeros.forEach(([x, y], k) => { const f = tramo(t, c(0.12) + k * 0.12, c(0.12) + k * 0.12 + 0.3); if (f > 0) { for (let j = 0; j < 17 * f; j++) { const w = 2 + j * 0.12; for (let i = -Math.round(w); i <= w; i++) if ((1 - j / 18) * 0.95 > tr4(x + i, y - j)) R.pset(x + i, y - 1 - j, mez(R.pget(x + i, y - 1 - j), hex('#ffe89a'), 0.75)); } brilla(x, y - 3, 11, 10, hex('#ffe08a'), 0.7 * f * (0.8 + 0.2 * Math.sin(t * 6 + k))); for (let j = 0; j < 3; j++) { const q = (t * 0.9 + j / 3 + k * 0.2) % 1; R.pset(x + Math.round(Math.sin(q * 6 + k) * 2), Math.round(y - 2 - q * 10), hex('#fff0b0')); } } });
  const [x, anda] = paseo(t, c(0.125), c(0.19), 112, 150), ata = t < c(0.05), S = 1.8, y = 166;
  // la cuerda: del cinturón al rollo del suelo, y el rollo
  for (let k = 0; k < 3; k++) for (let q = 0; q < 6.3; q += 0.07) R.pset(Math.round(84 + Math.cos(q) * (12 - k * 2)), Math.round(166 - k * 2 + Math.sin(q) * 4), Math.floor(q * 9 + k) % 3 ? hex('#e0c080') : hex('#8a6430'));
  const cin = [x - 10, y - 8]; for (let k = 0; k <= 40; k++) { const u = k / 40, X = Math.round(lerp(92, cin[0], u)), Y = Math.round(lerp(162, cin[1], u) + Math.sin(u * 3.14) * (ata ? 5 - 3 * Math.abs(Math.sin(t * 7)) : 6)); R.rect(X, Y - 1, X, Y + 1, K); R.pset(X, Y, k % 3 ? hex('#e0c080') : hex('#a07838')); }
  const pose = ata ? 'sostiene' : anda ? 'camina' : t < c(0.1) ? 'saluda' : t < c(0.125) ? 'sostiene' : 'senala';
  const op = { s: S, dir: 1, pose, cara: 'sonrisa', habla: ata || t < c(0.09) ? 0.8 : 0 };
  R.disco(x, y, 0.1, K); for (let i = -12; i <= 12; i++) R.pset(x + i, y + 1, mez(R.pget(x + i, y + 1), K, 0.4));
  const A = T.AT.atom(R, x, y, t, op); cincha(A.centro, t, S, 'delante');
  if (enc > 0 && t < c(0.16)) brilla(A.mano1[0], A.mano1[1] + 10, 34, 30, hex('#ffc860'), 0.55 * enc);
  farol(pose === 'saluda' || pose === 'senala' ? A.mano1 : A.mano, t, 1.1, enc, y + 1);
  T.estudioDelante(R, t, o);
};

// ── 6 · la escalera a oscuras ──
const p6 = (t) => {
  const u = tramo(t, P6 - 0.1, P7 + 0.2), q = Math.pow(u, 0.8), y = Math.round(lerp(178, 131, q)), s = lerp(1.9, 1, q), x = Math.round(160 + Math.sin(t * 2.4) * 4 * s);
  const pisada = Math.floor(t * 3.2) % 2, luz = [x + 13 * s, y - 10 * s];
  const o = { encuadre: 'escalera', camara: 'cerca', farol: luz, alcance: 1.5 + 8.5 * ease(tramo(t, P6 + 0.3, P7 - 0.3)), lamparas: 0 };
  T.derinkuyu(R, t, o);
  // lo que el farol todavía no alcanza se queda casi a oscuras
  { const al = lerp(44, 78, tramo(t, P6, P7)) * s, B = R.buf, N = hex('#120d18'); for (let yy = 0; yy < 180; yy++) for (let xx = 0; xx < 320; xx++) { const d = Math.hypot((xx - luz[0]) / 1.25, yy - luz[1]) / al, f = d < 0.75 ? 0 : Math.min(0.74, Math.round(((d - 0.75) * 0.95 + (tr4(xx, yy) - 0.5) * 0.12) * 9) / 9); if (f > 0) { const i = yy * 320 + xx; B[i] = mez(B[i], N, f); } } }
  brilla(luz[0], luz[1], 42 * s, 36 * s, hex('#ffb850'), 0.42);
  for (let j = 0; j < 3; j++) for (let i = -Math.round(9 * s); i <= 9 * s; i++) if (tr4(x + i, y + j) < 0.8 - Math.abs(i) / (12 * s)) R.pset(x + i, y + j, mez(R.pget(x + i, y + j), K, 0.5));
  const mira = t > c(0.27) && t < c(0.345);
  const A = T.AT.atom(R, x, y - pisada, t, { s, dir: mira ? -1 : 1, pose: mira ? 'saluda' : 'camina', cara: mira ? 'guino' : 'normal' });
  farol(mira ? A.mano1 : A.mano, t, 0.62 * s, 1, y + 1);
  T.derinkuyuDelante(R, t, o);
};

// ── 7 · la pregunta, al borde del agujero ──
const p7 = (t) => {
  const o = { camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] };
  T.estudio(R, t, o);
  const M1 = T.c_tierra(R, 158, 164, t, { escala: 2, pisos: 0 }), [hx, hy] = M1.agujeros[0];
  const cae = tramo(t, P8 - 0.95, P8 + 0.1), salta = cae > 0, sx = salta ? lerp(hx - 22, hx, Math.min(1, cae * 2.2)) : hx - 22, sue = salta ? hy + 1 - Math.sin(Math.min(1, cae * 2.2) * 3.14) * 12 + Math.max(0, cae - 0.45) * 62 : hy + 1;
  const asoma = t < cuestion - 0.45, X = Math.round(sx + (asoma ? 3 + Math.sin(t * 3) : 0));
  const largo = ease(tramo(t, porque + 0.2, porque + 0.75)), y0 = 27; if (largo > 0) { const fin = lerp(y0, hy + 1, largo); for (let y = y0; y < fin; y++) { const xx = Math.round(hx + Math.sin(t * 2.6 + y * 0.07) * (salta ? 0.5 : 1.6) * (y - y0) / 40); R.pset(xx - 1, y, K); R.pset(xx + 1, y, K); R.pset(xx, y, y % 3 ? hex('#e8c888') : hex('#a07838')); } R.rect(hx - 3, y0 - 3, hx + 3, y0 + 1, K); R.rect(hx - 2, y0 - 2, hx + 2, y0, hex('#d8dce8')); R.rect(hx - 1, y0 - 1, hx + 1, y0 - 1, hex('#8a90a0')); }
  if (salta) R.recorte([0, 0, 319, hy + 1]);
  const izq = t > c(0.63) && t < c(0.69), der = t > c(0.69) && t < c(0.75), A = T.AT.atom(R, X, Math.round(sue), t, { s: 1.8, dir: izq || (t > cuestion - 0.45 && t < porque) ? -1 : 1, pose: salta ? 'brazos' : asoma ? 'piensa' : izq || der ? 'senala' : t > cuestion - 0.45 && t < porque ? 'saluda' : 'sostiene', cara: salta ? 'sonrisa' : asoma ? 'sorpresa' : 'normal', habla: !asoma && !salta ? 0.8 : 0 });
  cincha(A.centro, t, 1.8, 'delante'); farol(izq || der || !(asoma || t >= porque) ? A.mano1 : [A.mano[0] - (asoma ? 14 : 0), A.mano[1]], t, 0.9, 1, salta ? 999 : sue);
  R.recorte(null);
  // la luz del farol en la boca del agujero
  brilla(hx, hy - 4, 16, 14, hex('#ffe08a'), asoma ? 0.55 : 0.3);
  if (!salta) globo(X + 2, Math.round(sue) - 37, '?', tramo(t, cuestion - 0.1, cuestion + 0.2));
};

// ── 8 · el mismo mundo debajo de los dos ──
const p8 = (t) => {
  const u = ease(tramo(t, P8, E.duracion)), o = { encuadre: 'ocaso', camara: 'cerca', dia: lerp(0.3, 0.56, u) };
  T.gruta(R, t, o);
  const mira = t > bajo - 0.5;
  // el hueco por el que baja Atom con su cuerda
  const x0 = 150, yf = Math.round(lerp(66, 112, ease(tramo(t, P8 - 0.2, bajo + 0.5))));
  for (let y = 57; y < yf + 9; y++) { const w = Math.round((11 + Math.sin(y * 0.5) * 1.4 + Math.sin(y * 0.23)) * Math.sqrt(Math.min(1, (yf + 9 - y) / 9))); for (let x = x0 - w; x <= x0 + w; x++) { const e = Math.abs(x - x0) / w; R.pset(x, y, e > 0.93 ? hex('#8a6a5a') : mez(R.pget(x, y), hex('#140f20'), 0.72 - 0.12 * tr4(x, y))); } }
  R.linea(141, 56, 146, 38, K); R.linea(142, 56, 147, 38, hex('#c8965a')); R.linea(143, 56, 148, 38, K); R.linea(159, 56, 154, 38, K); R.linea(158, 56, 153, 38, hex('#a87840')); R.linea(157, 56, 152, 38, K); R.rect(144, 37, 156, 40, K); R.rect(145, 38, 155, 39, hex('#e0b070'));
  for (let y = 40; y < yf - 14; y++) { const X = x0 + Math.round(Math.sin(t * 1.8 + y * 0.05) * 1); R.pset(X - 1, y, K); R.pset(X + 1, y, K); R.pset(X, y, y % 3 ? hex('#e8c888') : hex('#a07838')); }
  brilla(x0 + 8, yf - 6, 30, 26, hex('#ffb850'), 0.6);
  const A = T.AT.atom(R, x0, yf, t, { dir: Math.floor(t * 0.9) % 2 ? 1 : -1, pose: 'senala', cara: 'sorpresa' }); cincha(A.centro, t, 1, 'delante'); farol(A.mano, t, 0.6, 1, yf + 2);
  R.actor(EL.teotihuacanaIN, 126, 56, t, { dir: -1, sorpresa: mira });
  R.actor(EL.medicoQinIN, 166, 56, t, { dir: 1, sorpresa: mira });
};

const año = (t) => t >= P2 && t < P3 ? 250 : t >= P3 && t < P4 ? -210 : t >= P4 && t < P5 ? 2020 : null;
const efectos = [[mercurio, 'campana'], [mercurio + 0.05, 'burbujas'], [P2 + 0.1, 'burbujas'], [sellado + 1.7, 'avalancha'], [fluye, 'brillo'], [fluye + 0.6, 'ola'], [cerrado - 0.4, 'cerrojo'], [P5 + 0.2, 'golpecito'], [c(0.1), 'interruptor'], [P6 + 0.2, 'pasos'], [P6 + 1.9, 'pasos'], [cuestion - 0.1, 'pop'], [P8 - 0.7, 'whoosh'], [bajo, 'campana']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { efectos, año });
''')

E['in-tunel'] = ('El túnel', '''// IN-TUNEL (frases 4–6), 2003, cartela «2003». Once planos:
// 1. la tormenta de noche sobre la Ciudadela: el vigilante corre con su farol, un rayo cae en «hit», y el charco que hay
//    delante del templo se vacía de golpe: el suelo se ha hundido;
// 2. la mañana: Gómez y su equipo llegan al agujero; tira una piedra y Atom escucha cuánto tarda; señala el templo;
// 3. el pozo en corte: a Gómez lo bajan a tirones; GAG 1: Atom baja en la misma cuerda girando como una peonza;
// 4. el fondo: enciende la linterna y descubre las piedras enormes a un lado y al otro; Atom aterriza mareado;
// 5. el túnel en corte: hacia el 250 lo llenan de piedras; en «emptying» pasan los años y el equipo lo vacía;
// 6. la pared: la mano de Gómez acerca la linterna y el polvo mineral empieza a brillar;
// 7. EL ASOMBRO: Atom apaga su farol y la bóveda se enciende como un cielo de estrellas;
// 8. el final: Gómez se asoma y su linterna recorre el paisaje en miniatura, las montañas y los valles;
// 9. a ras del paisaje: el mercurio llena los lagos y corre por los ríos; la mano enorme de Gómez los señala;
// 10. Teotihuacán viva: llega una litera, se abre la cortina y no hay nadie dentro; nadie sabe cómo se llamaba la ciudad;
// 11. hacia 1400: dos mexicas llegan por la calzada en ruinas, se quedan mirando y le ponen nombre.''', r'''
''' + AYUDAS + r'''
const a = (f) => en('lluvia', f), b = (f) => en('estrellas', f), c = (f) => en('paisaje', f);
const P2 = a(0.2595), P3 = a(0.506), P4 = a(0.744), P5 = b(-0.008), P6 = b(0.379), P7 = b(0.673), P8 = c(-0.008), P9 = c(0.212), P10 = c(0.4745), P11 = c(0.743);
const rayo = a(0.143), hunde = a(0.215), agujero = a(0.304), serpiente = a(0.427), ata = a(0.585), baja = a(0.665), toca = a(0.784), luzOn = a(0.809), lado1 = a(0.888), lado2 = a(0.956);
const cerro = b(0.03), vacia = b(0.204), paredes = b(0.505), techo = b(0.543), mineral = b(0.68), antorcha = b(0.794), cielo = b(0.9);
const halla = c(0.036), mini = c(0.08), montes = c(0.139), valles = c(0.174), hg = c(0.24), lagos = c(0.374), rios = c(0.4), rey = c(0.527), nadie = c(0.583), nombre = c(0.7), nombra = c(0.845), dieron = c(0.885), ruina = c(0.965);
const AM = '#f0c020';   // la manga del impermeable de Gómez

// ── 1 · la tormenta ──
const p1 = (t) => {
  const td = t < rayo ? 7.4 - (rayo - t) * 0.775 : 7.4 + t - rayo, fl = td % 3.7, claro = fl < 0.09 || (fl > 0.18 && fl < 0.3) ? 1 : fl < 0.5 ? 0.4 : 0;
  const o = { encuadre: 'ciudadela', camara: 'general', lluvia: 1, tripode: false, cuerda: false, tapa: false };
  T.teotihuacan(R, td, o);
  // el charco que tapa el sitio del agujero; en «Teotihuacan» se lo traga la tierra
  const u = tramo(t, hunde, hunde + 0.9), rx = lerp(25, 15.5, ease(u)), ry = lerp(9.5, 5, ease(u)), cy = 156.5;
  if (u < 1 || t < hunde + 1.1) for (let y = 145; y <= 168; y++) for (let x = 117; x <= 173; x++) { const d = Math.hypot((x - 145) / 25, (y - cy) / 9.5), e = Math.hypot((x - 145) / rx, (y - cy) / ry); if (d > 1) continue; const dentro = Math.hypot((x - 145) / (16 * u + 0.01), (y - cy) / (5.2 * u + 0.01)) < 1; if (dentro) continue;
    const an = Math.atan2(y - cy, (x - 145) * 0.4), on = u > 0 ? Math.sin(e * 8 + an * 2 + t * 14) : Math.sin(y * 1.9 + Math.sin(x * 0.16 + t * 1.7) * 1.6), bo = 0.94 + Math.sin(an * 3 + 1) * 0.06; let gt = 0; if (u <= 0) for (let k = 0; k < 4; k++) { const q = (t * 1.7 + k * 0.27) % 1, n = Math.floor(t * 1.7 + k * 0.27), gx = 128 + azar(n, k) * 34, gy = 152 + azar(n, k + 9) * 9; if (Math.abs(Math.hypot(x - gx, (y - gy) * 2.4) - q * 8) < 0.7) gt = 1; } if (e < bo && u < 0.92) R.pset(x, y, e > bo - 0.07 ? hex('#8fa0b8') : gt ? hex('#d0dcec') : on > 0.82 ? hex('#93a8c2') : on > 0.1 ? hex('#5c6e88') : hex('#4a5b74')); else if (u <= 0) continue; else R.pset(x, y, [hex('#5a4030'), hex('#6e5038'), hex('#4a3428')][Math.floor(azar(x, y) * 3)]); }
  // la noche: todo azul, salvo en el relámpago
  T.tinte(R, 0, 179, [14, 18, 46], 0.36 * (1 - claro * 0.8));
  brilla(44, 131, 38, 20, hex('#ffc060'), 0.6); R.rect(43, 128, 45, 130, hex('#fff0b0'));
  // el vigilante corre a la caseta con su farol; el viento se lleva unos papeles
  const [xv, an] = paseo(t, 1.3, hunde - 0.9, 296, 172), susto = t > hunde;
  const [xa, an2] = paseo(t, 1.6, rayo + 0.4, -20, 84);
  brilla(xv - 4, 152, 34, 26, hex('#ffc860'), 0.6);
  const g = R.actor(EL.ayudante3IN, xv, 164, t, { dir: -1, anda: an, sorpresa: susto, sostiene: true }); farol([g.mano[0], g.mano[1]], t, 0.62, 1, 165);
  brilla(xa + 8, 160, 30, 24, hex('#ffc860'), 0.55);
  const A = T.AT.atom(R, xa, 169, t, { dir: 1, s: 1.2, pose: an2 ? 'camina' : susto ? 'brazos' : 'sostiene', cara: susto || (t > rayo && t < rayo + 1) ? 'sorpresa' : 'normal' }); farol(susto && !an2 ? A.mano1 : A.mano, t, 0.62, 1, 170);
  for (let k = 0; k < 3; k++) { const q = ((t - 1.3) * 0.42 + k * 0.33) % 1, X = Math.round(300 - q * 330), Y = Math.round(118 + Math.sin(q * 11 + k * 2) * 12 + k * 6), f = Math.floor(t * 9 + k) % 2; R.rect(X - 3, Y - (f ? 2 : 1), X + 3, Y + (f ? 1 : 2), K); R.rect(X - 2, Y - (f ? 1 : 0), X + 2, Y + (f ? 0 : 1), hex('#d8dce8')); }
  // los terrones y la salpicadura del hundimiento
  const s = tramo(t, hunde + 0.1, hunde + 0.95); if (s > 0 && s < 1) for (let k = 0; k < 16; k++) { const an3 = azar(k) * 6.28, d = 8 + s * 22 * azar(k, 3), X = 145 + Math.cos(an3) * d, Y = cy + Math.sin(an3) * d * 0.35 - Math.sin(s * 3.14) * (6 + azar(k, 5) * 14); R.rect(Math.round(X), Math.round(Y), Math.round(X) + 1, Math.round(Y) + 1, k % 2 ? hex('#a8bcd4') : hex('#6e5038')); }
  T.teotihuacanDelante(R, td, { ...o, sombra: false });
};

// ── 2 · la mañana: el agujero ──
const p2 = (t) => {
  const o = { encuadre: 'ciudadela', camara: 'cerca', tripode: false, cuerda: false, tapa: false };
  T.teotihuacan(R, t, o);
  const llega = agujero - 0.1, [xg, ag] = paseo(t, P2 - 0.2, llega, 262, 176), [x1, a1] = paseo(t, P2, llega + 0.5, 300, 214), [x2, a2] = paseo(t, P2 + 0.3, llega + 1.1, 334, 246);
  const tira = llega + 0.75, vuelo = tramo(t, tira, tira + 0.55), templo = t > serpiente - 0.5;
  R.actor(EL.ayudante1IN, x1, 150, t, { dir: -1, anda: a1, sorpresa: t > llega + 0.6 && t < tira + 1.4, dedo: templo && t < serpiente + 1.4 });
  const c2 = R.actor(EL.ayudante2IN, x2, 153, t, { dir: -1, anda: a2, sostiene: true, habla: templo && Math.sin(t * 8) > 0 }).mano;
  for (let k = 0; k < 3; k++) for (let q = 0; q < 6.3; q += 0.16) R.pset(Math.round(c2[0] - 1 + Math.cos(q) * (4 - k * 0.6)), Math.round(c2[1] + 3 + Math.sin(q) * (5 - k * 0.6)), k === 0 ? K : Math.floor(q * 5) % 2 ? hex('#e0c080') : hex('#a07838'));
  R.actor(EL.gomezIN, xg, 148, t, { dir: -1, anda: ag, sorpresa: t > llega && t < tira - 0.2, sostiene: t > tira - 0.2 && vuelo <= 0, dedo: templo, habla: templo && Math.sin(t * 9) > 0 });
  if (t > tira - 0.2 && vuelo < 1) { const X = lerp(168, 118, vuelo), Y = lerp(132, 142, vuelo) - Math.sin(vuelo * 3.14) * 22; R.disco(Math.round(X), Math.round(Y), 2.4, K); R.disco(Math.round(X), Math.round(Y), 1.4, hex('#c8ccd4')); }
  const oye = tramo(t, tira + 1.25, tira + 1.8); if (oye > 0 && oye < 1) for (const w of [0, 0.3]) { const q = oye - w; if (q > 0) for (let an = 0; an < 6.28; an += 0.09) if (Math.floor(an * 6) % 2) R.pset(Math.round(115 + Math.cos(an) * (6 + q * 34)), Math.round(137 + Math.sin(an) * (3 + q * 12)), hex('#fff4d0')); }
  // Atom, al otro lado, pone la oreja en el borde
  const [xa, aa] = paseo(t, P2 - 0.1, llega + 0.2, 30, 92), A = T.AT.atom(R, xa, 174, t, { s: 1.4, dir: 1, pose: aa ? 'camina' : vuelo > 0 && oye <= 0 ? 'piensa' : templo ? 'senala' : 'sostiene', cara: oye > 0 && !templo ? 'sorpresa' : 'normal' }); farol(vuelo > 0 && oye <= 0 ? [xa - 17, 175] : A.mano, t, 0.8, 0.5, 175);
  T.teotihuacanDelante(R, t, o);
};

// ── 3 · la cuerda y la peonza ──
const cincha = (A, t, s, op) => T.c_gagIN(R, A[0], A[1], t, { tipo: 'cuerda', escala: s, ...op });
const p3 = (t) => {
  // a tirones: baja un poco, se para, baja otro poco
  const n = 6, q = tramo(t, ata - 0.5, P4 - 0.1) * n, k = Math.floor(q), pasos = (k + ease(Math.min(1, (q - k) * 1.7))) / n;
  const yg = Math.round(lerp(92, 160, Math.min(1, pasos))), ya = yg - 41;
  const o = { encuadre: 'pozo', camara: 'general', cuerda: yg - 14, gira: q > 0 && (q - k) * 1.7 < 1 ? 5 : 0, linterna: null };
  T.teotihuacan(R, t, o);
  const v = tramo(t, P3 + 1.1, ata + 0.7), giro = Math.pow(Math.max(0, t - P3 - 1.1), 1.5) * 2.7, cen = [160 + Math.round(Math.sin(giro) * 1.5), ya - 13];
  brilla(160, ya - 6, 30, 26, hex('#ffc050'), 0.45);
  const G = cincha(cen, t, 1.3, { parte: 'detras', giro, vel: v, desde: [160, 24] });
  const A = T.AT.atom(R, cen[0], ya, t, { s: 1.3, dir: G.dir, pose: v > 0.5 ? 'brazos' : 'sostiene', cara: v > 0.25 ? 'sorpresa' : 'sonrisa' }); cincha(cen, t, 1.3, { parte: 'delante', giro, vel: v, desde: [160, 24] });
  farol(v > 0.5 ? [cen[0] + Math.cos(giro) * 15, ya - 15] : A.mano, t, 0.6, 1);
  // las rayitas del giro
  if (v > 0.5) for (const [r, dy] of [[17, -18], [20, -10], [16, -2]]) for (let i = 0; i < 16; i++) { const an = giro * 1.3 + dy + i * 0.13; if (Math.sin(an) > -0.1) R.pset(Math.round(cen[0] + Math.cos(an) * r), Math.round(ya + dy + Math.sin(an) * 3), i > 9 ? BL : hex('#f4e6c8')); }
  R.actor(EL.gomezIN, 153, yg + (Math.floor(t * 3) % 2 ? 0 : 0), t, { dir: Math.floor((t - P3) / 2.1) % 2 ? -1 : 1, sostiene: [161, yg - 22], sorpresa: v > 0.6 && t > baja && t < baja + 1.1 });
  // terrones que se sueltan a cada tirón
  for (let j = 0; j < 5; j++) { const f = (q - k) * 1.4 - j * 0.1; if (q > 0 && q < n && f > 0 && f < 1) R.rect(j % 2 ? 143 + j : 178 - j, Math.round(yg - 20 + f * f * 60), (j % 2 ? 143 + j : 178 - j) + 1, Math.round(yg - 20 + f * f * 60) + 1, hex('#b8865a')); }
  T.teotihuacanDelante(R, t, o);
};

// ── 4 · el fondo: piedras a los dos lados ──
const p4 = (t) => {
  const pone = tramo(t, P4 - 0.1, toca), yg = Math.round(lerp(128, 168, ease(pone))), on = t > luzOn, izq = t < lado2 - 0.25;
  const L0 = [104, 118], L1 = [44, 112], L2 = [278, 112], u1 = ease(tramo(t, luzOn + 0.5, lado1 + 0.3)), u2 = ease(tramo(t, lado2 - 0.45, lado2 + 0.25));
  const lx = lerp(lerp(L0[0], L1[0], u1), L2[0], u2) + Math.sin(t * 1.7) * 3, ly = lerp(118, 104, u1) + Math.sin(t * 2.3) * 5 - Math.sin(u2 * 3.14) * 26;
  const o = { encuadre: 'pozo', camara: 'cerca', linterna: on ? [lx, ly] : null, cuerda: pone < 1 ? yg - 14 : 134 };
  T.teotihuacan(R, t, o);
  // Atom aterriza detrás, todavía dando vueltas, y se sienta mareado
  const llegaA = tramo(t, toca + 0.7, toca + 1.7), ya = Math.round(lerp(60, 165, ease(llegaA))), giro = 9 * Math.pow(1 - tramo(t, toca + 0.7, lado1 + 0.4), 2) * 3;
  const cx = llegaA < 1 ? 172 : 172 + Math.round(18 * ease(tramo(t, toca + 1.7, toca + 2.5)) + Math.sin(t * 3) * 1.5);
  if (llegaA > 0) { const suel = llegaA < 1 ? ya : 165, A = T.AT.atom(R, cx, suel, t, { s: 1.2, dir: Math.cos(giro) >= 0 ? 1 : -1, pose: llegaA < 1 ? 'brazos' : 'quieto', cara: t < lado2 ? 'sorpresa' : 'normal' }); farol(A.mano1, t, 0.65, 1, llegaA < 1 ? 999 : 166); if (llegaA < 1) for (let y = 0; y < suel - 28; y++) { R.pset(cx, y, y % 3 ? hex('#e0c080') : hex('#a07838')); R.pset(cx + 1, y, hex('#6a4a24')); }
    if (llegaA >= 1 && t < lado2 + 0.2) for (let k = 0; k < 4; k++) { const an = t * 5 + k * 1.57, X = Math.round(cx + Math.cos(an) * 12), Y = Math.round(suel - 27 + Math.sin(an) * 3); R.rect(X - 1, Y, X + 1, Y, hex('#ffe08a')); R.rect(X, Y - 1, X, Y + 1, hex('#fff6c8')); } }
  const xg = Math.round(146 - 6 * tramo(t, toca + 0.2, toca + 0.6)), m = R.actor(EL.gomezIN, xg, yg, t, { dir: izq ? -1 : 1, quieto: pone < 1, sostiene: pone < 1 ? [xg + 14, yg - 22] : [izq ? xg - 8 : xg + 22, yg - 15 - (u1 > 0.4 ? 2 : 0)], sorpresa: (t > lado1 - 0.1 && t < lado1 + 0.9) || t > lado2 }).mano;
  if (pone >= 1) { const p = linternaMano(m, izq ? -1 : 1); if (on) haz(p[0], p[1], lx, ly, 26, 0.75); }
  const polvo = tramo(t, toca, toca + 0.7); if (polvo > 0 && polvo < 1) for (let k = 0; k < 20; k++) R.pset(Math.round(153 + (k % 2 ? 1 : -1) * (8 + polvo * 20 * azar(k))), Math.round(168 - azar(k, 4) * 10 * polvo), hex('#d8b888'));
  T.teotihuacanDelante(R, t, o);
};

// ── 5 · dieciocho siglos: cerrarlo y vaciarlo ──
let otro = null;
const p5 = (t) => {
  const o1 = { encuadre: 'corte', camara: 'general', sellar: ease(tramo(t, P5 - 0.2, vacia - 0.35)) }, o2 = { encuadre: 'corte', camara: 'general', avance: ease(tramo(t, vacia + 0.4, P6 - 0.2)) }, B = R.buf;
  const w = tramo(t, vacia - 0.3, vacia + 0.35);   // el paso del tiempo barre de izquierda a derecha
  if (w > 0 && w < 1) { T.teotihuacan(R, t, o1); otro = B.slice(); }
  T.teotihuacan(R, t, w > 0 ? o2 : o1);
  if (w > 0 && w < 1) { const X = w * 340 - 10; for (let y = 0; y < 180; y++) { const xb = X + Math.sin(y * 0.09 + t * 6) * 5; for (let x = Math.max(0, Math.round(xb)); x < 320; x++) { const d = x - xb; B[y * 320 + x] = d < 2 ? hex('#fff2c0') : d < 9 && tr4(x, y) > d / 9 ? hex('#f0c870') : otro[y * 320 + x]; } } }
  if (w > 0) { // los años: las noches que pasan y el montón de tierra que crece junto al pozo
    const T0 = t - vacia - 0.35, noche = T0 > 0 ? Math.max(0, Math.sin(T0 * 4.6 - 1.2)) : 0; if (noche > 0) for (let y = 0; y < 92; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; B[i] = mez(B[i], hex('#161c48'), 0.6 * noche); if (noche > 0.5 && y < 60 && azar(x, y) > 0.9965) B[i] = hex('#e8ecff'); }
    const h = tramo(t, vacia + 0.2, P6), al = 5 + h * 15, an = 12 + h * 16, cx = 118; for (let i = -Math.round(an); i <= an; i++) { const H = al * Math.pow(1 - Math.abs(i) / an, 0.7) + azar(i, 3) * 1.8; for (let j = 0; j < H; j++) { const lu = (j / al) * 1.4 - i / an * 0.8 + azar(cx + i, j) * 1.1; R.pset(cx + i, 90 - j, H - j < 1.2 ? hex('#d8a878') : lu > 1 ? hex('#c08a5a') : lu > 0.4 ? hex('#9a6a44') : hex('#704a32')); } }
    // el equipo, con cascos de colores, lleva los cubos del pozo al montón y vuelve
    for (let k = 0; k < 2; k++) { const q = (t * 0.42 + k * 0.55) % 1, va = q < 0.5, X = Math.round(lerp(62, cx - an * 0.8, va ? q * 2 : 2 - q * 2)), pa = Math.floor(t * 8 + k) % 2, c1 = ['#f0c020', '#d03a3a', '#e8702a', '#2a7a8a'][k], c2 = ['#f4f2ea', '#3a7ac8', '#f0c020', '#e8702a'][k];
R.rect(X - 1, 79, X + 1, 79, hex(c2)); R.rect(X - 1, 80, X + 1, 82, hex('#c08a5a')); R.rect(X - 1, 83, X + 1, 86, hex(c1)); R.pset(X + (va ? 2 : -2), 85, hex(c1)); R.rect(X - 1 - pa, 87, X - 1 - pa, 90, hex('#3a4a6a')); R.rect(X + 1 + pa, 87, X + 1 + pa, 90, hex('#3a4a6a')); const cu = X + (va ? 4 : -4); R.rect(cu - 1, 86, cu + 1, 88, hex('#c0503a')); R.rect(cu - 1, 88, cu + 1, 88, hex('#7a2c20')); if (va) R.rect(cu - 1, 85, cu + 1, 85, hex('#d8a878')); } }
  T.teotihuacanDelante(R, t, w > 0 ? o2 : o1);
};

// ── 6 · la pared ──
const p6 = (t) => {
  const u = ease(tramo(t, P6, paredes)), v = ease(tramo(t, techo - 0.35, techo + 0.3)), z = ease(tramo(t, P7 - 1.5, P7 - 0.4));
  const lz = [lerp(lerp(lerp(236, 176, u), 142, v), 190, z), lerp(lerp(lerp(140, 104, u), 44, v), 84, z)], es = 0.36 * tramo(t, P7 - 1.35, P7);
  const o = { encuadre: 'tunel', camara: 'cerca', antorcha: lz, estrellas: es, fuerza: 1.1 };
  T.teotihuacan(R, t, o);
  // Atom mira la pared con las manos en alto
  const [xa, an] = paseo(t, P6 - 0.2, paredes, 20, 92), A = T.AT.atom(R, xa, 173, t, { s: 1.5, dir: 1, pose: an ? 'camina' : z > 0.4 ? 'brazos' : v > 0.3 ? 'senala' : 'sostiene', cara: z > 0.2 ? 'sorpresa' : 'normal' }); farol(an || (v <= 0.3 && z <= 0.4) ? A.mano : A.mano1, t, 0.8, 0.9, 174);
  // el polvo mineral que se suelta de la pared y cae brillando
  for (let k = 0; k < 26; k++) { const q = ((t * 0.55 + azar(k)) % 1), X = lz[0] + (azar(k, 2) - 0.5) * 70 + Math.sin(q * 5 + k) * 3, Y = lz[1] + 6 + q * (150 - lz[1]) * 0.8; if (z > 0.15 && Math.sin(t * 9 + k) > -0.2) { R.pset(Math.round(X), Math.round(Y), k % 3 ? hex('#ffe08a') : BL); } }
  T.teotihuacanDelante(R, t, { ...o, sombra: false });
  // la mano de Gómez con la linterna
  const hx = lerp(300, 282, u) - 5 * v + 3 * z + Math.sin(t * 1.9), hy = lerp(156, 130, u) - 14 * v + 8 * z + Math.sin(t * 2.6), d = Math.hypot(lz[0] - hx, lz[1] - hy), ux = (lz[0] - hx) / d, uy = (lz[1] - hy) / d;
  haz(hx - 14 + ux * 8, hy + uy * 8, lz[0], lz[1], 40, 0.5);
  T.brazo(R, 330, hy + 44, hx, hy, AM, -1, { codo: [318, hy + 14] });
  for (let i = -5; i <= 11; i++) for (let j = -4; j <= 4; j++) { const X = Math.round(hx - 12 + ux * i - uy * j), Y = Math.round(hy + uy * i + ux * j), w = i > 6 ? 4 : 2.5; if (Math.abs(j) > w) continue; R.pset(X, Y, Math.abs(j) > w - 1 || i === -5 ? K : i >= 10 ? BL : i > 6 ? hex('#c8ccd8') : j < 0 ? hex('#f07a6a') : hex('#c0302c')); }
};

// ── 7 · el cielo de estrellas ──
const p7 = (t) => {
  const apaga = antorcha - 0.15, en1 = 1 - tramo(t, apaga, apaga + 0.25), es = 0.34 * tramo(t, P7 - 0.3, apaga) + 0.66 * ease(tramo(t, apaga + 0.1, cielo + 0.5));
  const [xg, ag] = paseo(t, P7 - 0.2, P7 + 1.3, 118, 92), yL = Math.round(140 - 2 * Math.sin(t * 1.4)), mano = [xg - 6, yL - 3];
  const o = { encuadre: 'tunel', camara: 'general', antorcha: [mano[0], mano[1] - 14], estrellas: es, tierra: 0, fuerza: 1 - 0.35 * tramo(t, apaga, cielo) };
  T.teotihuacan(R, t, o);
  if (en1 > 0) brilla(204, 148, 46, 34, hex('#ffb850'), 0.6 * en1);
  const g = R.actor(EL.gomezIN, xg, 160, t, { dir: -1, anda: ag, sostiene: mano, sorpresa: t > cielo - 0.6 }); T.a_antorchaMano(R, g.mano[0], g.mano[1], t);
  const [x2, a2] = paseo(t, P7 + 0.2, antorcha, 292, 238); R.actor(EL.ayudante2IN, x2, 162, t, { dir: -1, anda: a2, sorpresa: t > antorcha + 0.6, dedo: t > cielo - 0.2 });
  const op = t > cielo - 0.5, A = T.AT.atom(R, 190, 168, t, { s: 1.5, dir: t > antorcha + 0.9 && t < cielo - 0.5 ? -1 : 1, pose: op ? 'brazos' : t > apaga - 0.5 && t < apaga + 0.5 ? 'piensa' : 'sostiene', cara: t > apaga + 0.5 ? 'sorpresa' : 'normal' }); farol(op ? A.mano1 : A.mano, t, 0.85, en1, 169);
  T.teotihuacanDelante(R, t, o);
};

// ── 8 · el paisaje en miniatura ──
const p8 = (t) => {
  const p = [[P8, 74, 132], [halla, 84, 126], [mini + 0.35, 190, 118], [montes, 232, 104], [valles - 0.1, 262, 120], [valles + 0.5, 188, 152], [P9, 176, 150]]; let lz = [p[0][1], p[0][2]]; for (let k = 1; k < p.length; k++) if (t >= p[k - 1][0]) { const u = ease(tramo(t, p[k - 1][0], p[k][0])); lz = [lerp(p[k - 1][1], p[k][1], u), lerp(p[k - 1][2], p[k][2], u)]; }
  const o = { encuadre: 'paisaje', camara: 'general', linterna: lz, hg: 0.1, estrellas: 0.5 };
  T.teotihuacan(R, t, o);
  const [xg, ag] = paseo(t, P8 - 0.2, halla + 0.5, -4, 62), [xa, an] = paseo(t, halla + 0.4, mini + 0.9, -14, 40), pas = t > mini && t < montes;
  const A = T.AT.atom(R, xa, 160, t, { s: 1.3, dir: 1, pose: an ? 'camina' : t > montes ? 'senala' : 'sostiene', cara: t > mini + 0.6 ? 'sorpresa' : 'normal' }); farol(t > montes && !an ? A.mano1 : A.mano, t, 0.7, 1, 161);
  const m = R.actor(EL.gomezIN, xg, 156, t, { dir: 1, anda: ag, sorpresa: pas, habla: t > valles && Math.sin(t * 8) > 0, sostiene: [xg + 24, 156 - 15 + (lz[1] - 118) * 0.12] }).mano, q = linternaMano(m, 1);
  haz(q[0], q[1], lz[0], lz[1], 24, 0.62);
  T.teotihuacanDelante(R, t, o);
};

// ── 9 · los lagos y los ríos del inframundo ──
const p9 = (t) => {
  const o = { encuadre: 'paisaje', camara: 'cerca', hg: 0.08 + 0.92 * ease(tramo(t, hg, hg + 1.7)) };
  T.teotihuacan(R, t, o);
  // un destello que corre por el río hasta los lagos del fondo
  const r = tramo(t, rios - 0.15, P10 - 0.2), CAM = [[200, 139], [168, 132], [140, 124], [128, 117], [150, 113], [180, 109], [204, 107]]; if (r > 0) for (let k = 0; k < 26; k++) { const q = Math.min(0.999, Math.max(0, r * 1.25 - k * 0.012)) * (CAM.length - 1), i = Math.floor(q), f = q - i, X = lerp(CAM[i][0], CAM[i + 1][0], f), Y = lerp(CAM[i][1], CAM[i + 1][1], f); if (k < 3) brilla(X, Y, 14, 6, BL, 0.5); R.pset(Math.round(X), Math.round(Y), BL); R.pset(Math.round(X) + 1, Math.round(Y), hex('#cfe4ff')); }
  const [xa, an] = paseo(t, P9 - 0.2, hg + 0.7, 30, 92), toca1 = hg + 1.15, mira = t > toca1 && t < lagos - 0.4;
  // las ondas del dedo de Atom en la plata
  for (const d of [0, 0.4, 0.9, 1.5]) { const u = t - toca1 - d; if (u > 0 && u < 2.4) for (let q = 0; q < 6.28; q += 0.02) { const X = Math.round(134 + Math.cos(q) * u * 46), Y = Math.round(143 + Math.sin(q) * u * 9), p0 = R.pget(X, Y), l = ((p0 & 255) + ((p0 >> 8) & 255) + ((p0 >> 16) & 255)) / 765; if (X > 122 && X < 278 && Y > 129 && Y < 151 && l > 0.42) R.pset(X, Y, BL); } }
  const A = T.AT.atom(R, xa, 172, t, { s: 1.6, dir: 1, pose: an ? 'camina' : mira ? 'senala' : t > lagos - 0.4 && t < lagos + 1 ? 'brazos' : 'sostiene', cara: mira || t > lagos - 0.4 ? 'sorpresa' : 'sonrisa' }); farol(an || pose9(t, toca1) ? A.mano : A.mano1, t, 0.85, 1, 173);
  T.teotihuacanDelante(R, t, o);
  // la mano enorme de Gómez: lo que para Atom es un país, para él es una maqueta
  const e = ease(tramo(t, lagos - 0.75, lagos - 0.1)), f = ease(tramo(t, rios + 1, P10 + 0.3)); if (e > 0) { const mx = lerp(340, 288, e) + 40 * f - 6 * tramo(t, rios - 0.1, rios + 0.4) , my = 112 + Math.sin(t * 5) * 1.5 * (1 - f) - 6 * tramo(t, rios - 0.1, rios + 0.4); T.brazo(R, 334, my + 34, mx, my, AM, -1, { codo: [324, my + 8], sombra: false }); }
};
const pose9 = (t, u) => t <= u || t >= lagos + 1;

// ── 10 · la litera vacía ──
const p10 = (t) => {
  const o = { encuadre: 'calzada', camara: 'cerca', epoca: 'viva' };
  T.teotihuacan(R, t, o);
  const para = rey + 0.1, [xl, an] = paseo(t, P10 - 0.3, para, -34, 92), bo = an ? Math.floor(t * 5) % 2 : 0, abre = ease(tramo(t, nadie - 0.2, nadie + 0.35)), y0 = 158 - bo;
  // el pintor que da rojo al muro
  const pi = R.actor(EL.mexica2IN, 160, 160, t, { dir: 1, pal: { M: hex('#e8dcc0'), m: hex('#c0b090'), N: hex('#ffffff'), Q: hex('#c8303a') }, sostiene: [178, 144 + Math.round(Math.sin(t * 6) * 3)], sorpresa: t > nadie + 0.4 && t < nombre - 0.4 }); if (pi.mano) { const [x, y] = pi.mano; R.linea(x, y, x + 6, y - 4, K); R.linea(x, y - 1, x + 6, y - 5, hex('#c8965a')); R.rect(x + 6, y - 7, x + 9, y - 3, K); R.rect(x + 7, y - 6, x + 8, y - 4, hex('#d03a2a')); }
  // los porteadores y la litera: andas, asiento, dosel de plumas y cortina
  R.actor(EL.mexica2IN, xl - 36, 168, t, { dir: 1, anda: an, pal: { M: hex('#c8503a'), m: hex('#9a3828'), N: hex('#e87858'), Q: hex('#f0c040') } });
  const X = xl, W = 17; R.rect(X - 42, y0 - 1, X + 42, y0 + 2, K); R.rect(X - 41, y0, X + 41, y0, hex('#c8965a')); R.rect(X - 41, y0 + 1, X + 41, y0 + 1, hex('#8a5a30'));
  R.rect(X - W, y0 - 40, X + W, y0 + 5, K); R.rect(X - W + 2, y0 - 36, X + W - 2, y0 + 3, hex('#5a2430')); for (let y = y0 - 35; y < y0; y++) for (let x = X - W + 2; x <= X + W - 2; x++) if ((x + y) % 7 === 0 || (x - y + 700) % 7 === 0) R.pset(x, y, hex('#7a3440'));
  R.rect(X - 11, y0 - 24, X + 11, y0 - 3, K); R.rect(X - 10, y0 - 23, X + 10, y0 - 4, hex('#d8a848')); for (let k = 0; k < 4; k++) R.rect(X - 10, y0 - 20 + k * 5, X + 10, y0 - 20 + k * 5, hex('#a87828')); R.rect(X - 12, y0 - 6, X + 12, y0 + 2, K); R.rect(X - 11, y0 - 5, X + 11, y0 - 2, hex('#3ab08a')); R.rect(X - 11, y0 - 5, X + 11, y0 - 5, hex('#8ae0c0')); R.rect(X - 11, y0 - 1, X + 11, y0 + 1, hex('#c8303a'));
  // la mariposa que duerme en el asiento y se va
  const ma = tramo(t, nadie + 0.35, nombre + 1.2); if (abre > 0.3) { const mx = X + Math.sin(ma * 14) * 7 * Math.min(1, ma * 4) + ma * 46, my = y0 - 9 - ma * 62, f = ma > 0 ? Math.floor(t * 9) % 2 : 0, w1 = f ? 2 : 4; for (const d of [-1, 1]) { R.rect(Math.round(mx + (d < 0 ? -w1 : 1)), Math.round(my - 3), Math.round(mx + (d < 0 ? -1 : w1)), Math.round(my), hex('#f08a2a')); R.rect(Math.round(mx + (d < 0 ? -w1 + 1 : 1)), Math.round(my + 1), Math.round(mx + (d < 0 ? -1 : w1 - 1)), Math.round(my + 2), hex('#ffc850')); R.pset(Math.round(mx + d * w1), Math.round(my - 3), K); } R.rect(Math.round(mx), Math.round(my - 3), Math.round(mx), Math.round(my + 2), K); }
  const cw = Math.round(lerp(W - 2, 3, abre)); for (const d of [-1, 1]) for (let i = 0; i < cw; i++) for (let y = y0 - 36; y <= y0 + 3; y++) { const x = d < 0 ? X - W + 2 + i : X + W - 2 - i, p = Math.sin(i * 1.5 / Math.max(0.3, cw / 15) + Math.sin(t * 3 + y * 0.1) * 0.3); R.pset(x, y, y > y0 && y < y0 + 3 ? hex('#f0c040') : p > 0.4 ? hex('#e0563c') : p > -0.4 ? hex('#c8303a') : hex('#8e1e2a')); }
  R.rect(X - W - 3, y0 - 42, X + W + 3, y0 - 36, K); R.rect(X - W - 2, y0 - 41, X + W + 2, y0 - 37, hex('#f0c040')); for (let k = -4; k <= 4; k++) { R.rect(X + k * 4 - 1, y0 - 40, X + k * 4, y0 - 38, hex('#3ab08a')); const h = 11 - Math.abs(k) * 0.9 + Math.sin(t * 3 + k) * 0.8; for (let j = 0; j < h; j++) { const px = Math.round(X + k * 4 + k * j * 0.22); R.rect(px - 2, y0 - 43 - j, px + 1, y0 - 43 - j, K); R.rect(px - 1, y0 - 43 - j, px, y0 - 43 - j, j > h - 4 ? hex('#5ae0c0') : hex('#2a9a58')); } }
  R.actor(EL.mexica2IN, xl + 24, 170, t, { dir: t > nadie && !an ? -1 : 1, anda: an, sorpresa: t > nadie + 0.1 && t < nadie + 1.3, pal: { M: hex('#e0a030'), m: hex('#b07820'), N: hex('#ffd070'), Q: hex('#2a7a5a') } });
  // la mujer que se acerca a mirar y Atom, que se rasca la cabeza
  const [xm, am] = paseo(t, P10 + 0.4, rey + 0.5, 250, 206); R.actor(EL.teotihuacanaIN, xm, 172, t, { dir: -1, anda: am, sorpresa: t > nadie + 0.2 && t < nombre - 0.3, habla: t > nombre && Math.sin(t * 8) > 0, dedo: t > nombre });
  const [xa, aa] = paseo(t, P10, rey - 0.2, 12, 40), A = T.AT.atom(R, xa, 177, t, { s: 1.4, dir: 1, pose: aa ? 'camina' : t > nadie + 0.2 ? 'piensa' : 'sostiene', cara: t > nadie + 0.2 && t < nombre - 0.4 ? 'sorpresa' : 'normal', habla: t > nombre ? 0.7 : 0 }); farol(t > nadie + 0.2 ? [xa - 17, 178] : A.mano, t, 0.8, 0.8, 178);
  globo(xm + 6, 140, '?', tramo(t, nombre - 0.1, nombre + 0.2));
  T.teotihuacanDelante(R, t, o);
};

// ── 11 · los dos mexicas ──
const p11 = (t) => {
  const o = { encuadre: 'calzada', camara: 'general', epoca: 'ruina' };
  T.teotihuacan(R, t, o);
  const llega = nombra - 0.8, [x1, a1] = paseo(t, P11 - 0.5, llega, 122, 146), [x2, a2] = paseo(t, P11 - 0.4, llega + 0.5, 92, 114), y1 = Math.round(lerp(198, 165, tramo(t, P11 - 0.5, llega))), y2 = Math.round(lerp(206, 160, tramo(t, P11 - 0.4, llega + 0.5)));
  const di = t > nombra && t < dieron + 1.2;
  // una piedra que se suelta de la plataforma y rueda
  const ru = tramo(t, ruina - 0.7, ruina + 0.35); if (ru > 0) { const X = Math.round(78 + ru * 14), Y = Math.round(126 + ru * ru * 32 - Math.abs(Math.sin(ru * 9)) * 5 * (1 - ru)); R.disco(X, Y, 3.4, K); R.disco(X, Y, 2.4, hex('#a8a090')); R.pset(X - 1, Y - 1, hex('#e0dcd0')); for (let k = 0; k < 10; k++) R.pset(X + 4 + Math.round(azar(k) * 16), Y - Math.round(azar(k, 2) * 9), hex('#d8ccb0')); }
  const dos = () => R.actor(EL.mexica2IN, x2, y2, t, { dir: 1, anda: a2, sorpresa: t > llega + 0.6 && t < dieron, habla: t >= dieron && Math.sin(t * 8) > 0, brazos: t > dieron + 0.2 && t < dieron + 1.3 });
  if (y2 <= y1) dos(); R.actor(EL.mexicaIN, x1, y1, t, { dir: 1, anda: a1, sorpresa: t > llega && t < nombra, dedo: di, habla: di && Math.sin(t * 9) > 0 }); if (y2 > y1) dos();
  const A = T.AT.atom(R, 240, 163, t, { s: 1.2, dir: -1, pose: t > dieron ? 'saluda' : 'sostiene', cara: t > dieron ? 'sonrisa' : 'normal' }); farol(t > dieron ? A.mano1 : A.mano, t, 0.65, 0.8, 164);
  T.teotihuacanDelante(R, t, o);
};

const año = (t) => t >= P5 && t < vacia ? 250 : t >= P10 && t < P11 ? 250 : t >= P11 ? 1400 : 2003;
const efectos = [[1.4, 'lluvia'], [rayo, 'trueno'], [hunde, 'avalancha'], [hunde + 0.3, 'chof'], [P2 + 0.1, 'pajaros'], [agujero + 0.6, 'whoosh'], [agujero + 1.9, 'toc'], [ata, 'carro'], [baja - 0.6, 'whoosh'], [baja + 0.7, 'whoosh'], [toca, 'golpecito'], [luzOn, 'interruptor'], [lado1, 'toc'], [cerro + 0.3, 'avalancha'], [vacia - 0.2, 'rafaga'], [vacia + 1, 'pasos'], [paredes - 0.8, 'pasos'], [P7 - 1.2, 'brillo'], [antorcha - 0.1, 'interruptor'], [antorcha + 0.4, 'brillo'], [cielo, 'campana'], [P8 + 0.2, 'pasos'], [hg, 'burbujas'], [lagos, 'golpecito'], [P10, 'pasos'], [nadie, 'papel'], [nombre - 0.1, 'pop'], [P11, 'viento'], [ruina - 0.2, 'toc']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { cartela: '2003', efectos, año });
''')
