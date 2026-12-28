E = {}

COMUN = r'''
import { figura } from '/atomo/plato/escenas/mini-chibi.js';
const C = T.C, K = C.k, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const mezcla = (x, y, c, u) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < 320 && y < 180) R.pset(x, y, mz(R.pget(x, y), c, u)); };
// quien habla abre y cierra la boca entre los instantes p y q
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// un salto de a píxeles que empieza en t0 y dura d
const bote = (t, t0, d = 0.32, a = 5) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * a : 0; };
// un paseo: [[instante, x], …] → [x, anda, dir]
const paseo = (t, L) => { if (t <= L[0][0]) return [L[0][1], false, 0]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const [t0, x0] = L[i - 1], [t1, x1] = L[i]; return [Math.round(lerp(x0, x1, (t - t0) / (t1 - t0))), x0 !== x1, Math.sign(x1 - x0)]; } return [L[L.length - 1][1], false, 0]; };
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0, f = 0.42) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) mezcla(x + i, y + j, K, f / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// la cabeza gacha: el mismo personaje con la cabeza n píxeles más hundida
const GA = new Map(), gacha = (def, n = 2) => { if (n < 1) return def; if (!GA.has(def)) GA.set(def, {}); return (GA.get(def)[n] ??= { ...def, altoCab: def.altoCab - n }); };
// el cuerpo mira hacia un lado (y señala) y la cara, hacia el otro: el cuerpo se pinta de la cintura del cuello para abajo y la cabeza aparte (es un solo personaje:
// la segunda pasada no se apunta en __actores, para que el control de solapes no lo cuente dos veces)
const vuelta = (def, x, y, t, dc, df, o = {}) => { const yC = y - def.altoCuerpo - Math.round(o.salto ?? 0); sombra(x + 7, y, 8, o.salto ?? 0); R.recorte([0, yC, 319, 179]); const r = R.actor(def, x, y, t, { ...o, dir: dc, quieto: true }); R.recorte([0, 0, 319, yC - 1]); const G = globalThis.__actores; globalThis.__actores = undefined; R.actor(def, x, y, t, { ...o, sostiene: undefined, dedo: undefined, dir: df, quieto: true }); globalThis.__actores = G; R.recorte(null); return r; };
// polvo que salta de los pies
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#f0dcb0', '#c8a878']) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (5 + hs(i, k, 4) * 12) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 1.7 * f; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (a * a + b * b <= r * r) R.pset(Math.round(X + a), Math.round(Y + b), hex(col[i & 1])); } };
// un destello de cuatro puntas entre t0 y t0 + 0,6
const destello = (x, y, t, t0, n = 5, c = C.oroL) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; const r = Math.sin(u * Math.PI) * n; x = Math.round(x); y = Math.round(y); for (let i = -Math.floor(r); i <= r; i++) { R.pset(x + i, y, Math.abs(i) < r * 0.6 ? C.blanco : c); R.pset(x, y + i, Math.abs(i) < r * 0.6 ? C.blanco : c); } if (r > 2) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) R.pset(x + i, y + j, c); };
// pinta f en un búfer aparte y lo pega con pega(x, y, color) → [x, y, color] o null
const TMP = R.nuevo(), VAC = 0x01020304, capa = (f, pega) => { const prev = R.usar(TMP); TMP.fill(VAC); f(); R.usar(prev); for (let i = 0; i < 57600; i++) { const c = TMP[i]; if (c !== VAC) pega(i % 320, Math.floor(i / 320), c); } };
// una cadena de oro de cuentas: cuelga de (x − w/2, y) a (x + w/2, y) con h de caída; med: el medallón de abajo
const cadena = (x, y, w, h, t, med = true) => { const P = []; const n = Math.max(6, Math.round((w + h * 1.6) * 1.1)); for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1; P.push([Math.round(x + u * w / 2), Math.round(y + h * (1 - u * u))]); }
  for (const [a, b] of P) for (const [i, j] of [[-1, 0], [1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]]) R.pset(a + i, b + j, C.oroSS); P.forEach(([a, b], i) => R.pset(a, b, (i + Math.floor(t * 4)) % 5 === 0 ? C.blanco : i % 2 ? C.oroL : C.oro));
  if (med) { const Y = Math.round(y + h + 2), X = Math.round(x); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot(i, j); if (d <= 2.5) R.pset(X + i, Y + j, d > 1.7 ? C.oroSS : i + j < 0 ? C.oroLL : C.oro); } } };
'''

E['mz-huida'] = ('La noche del reparto', '''// MZ-HUIDA (frases 9 y 10). Once planos, en 1520 (el 10, sin año: es lo que Bernal recuerda):
//  1. la loma: una madre y su niño llevan flores a la fiesta; desde «gold» suben las columnas de humo, en «everything» el
//     niño señala y en «wrong» a ella se le cae la canasta; las canoas dan media vuelta y los dos echan a correr hacia la ciudad;
//  2. la playa: Cortés pone una cadena de oro al primero de Cuba en «win over»; el segundo se la arranca de la mano y se la
//     prueba de cinta en la cabeza, y en «Cuba» se le resbala hasta los ojos;
//  3. la fiesta: en «left in the city» el capitán levanta la mano y los soldados empujan las hojas; en «attacked» se paran los
//     tambores y la rueda; el tamborcito de un niño rueda solo hasta las botas del capitán. Nada más;
//  4. la ciudad desde arriba: el aro de antorchas se cierra en «rose up» y en «Cortés got back» entra él a caballo, con su fila
//     de cascos, por el último hueco, y la puerta se cierra;
//  5. la cocina: uno, metido en la olla, rasca el fondo y en «almost nothing» sale con el cucharón y cae una gota; el ratón se va con su maletita y le dicen
//     adiós; en «to eat» Atom ofrece una mazorca pelada;
//  6. el trono vacío: en «died» todos bajan la cabeza, Bernal se quita el casco y una mujer deja flores al pie del trono; en «blamed» los dos bandos se señalan sin
//     mirarse, y en «for it» bajan la mano;
//  7. el patio a medianoche: cargan un caballo negro en silencio; en «set the king's gold aside» Cortés empuja el cofre del rey
//     hasta la cuerda y le dice que no con el dedo al que se le acercaba;
//  8. el reparto: Cortés señala el montón en «told the soldiers», abre los brazos en «whatever» y todos corren a la vez; el
//     montón baja; Bernal, en su rincón, no se mueve de su cajita;
//  9. los de Cuba, de cerca: uno mete una barra en la bota y otra en el sombrero y da un paso que suena entero; el otro tira de
//     una más grande que él y se le doblan las rodillas;
// 10. la mano de Moctezuma baja la cuenta de jade por su cordón hasta el cojín; en «worth two loads» el jade se enciende y las
//     dos cargas de oro se apagan;
// 11. las cuatro piedritas verdes, una por palabra, pasan de la palma al algodón, y un golpecito encima.''', COMUN + r'''
// los instantes van en segundos de ESTA escena según linea.json, y a() y b() los convierten en la fracción de su frase
const a = (s) => en('encierro', (s - 0.5) / 32.733), b = (s) => en('medianoche', (s - 33.633) / 24.01);
// los cortes: «because Cortés had left», «and one of the captains», «The whole city», «they were all», «Montezuma died», «They
// decided», «and told the soldiers», «The men from Cuba», «but Bernal Díaz», «and he tucked»
const P2 = a(6.5), P3 = a(12.94), P4 = a(19.64), P5 = a(24.52), P6 = a(28.82), P7 = b(33.51), P8 = b(39.31), P9 = b(44.13), P10 = b(47.65), P11 = b(54.27);

// ── 1 ── la loma y el humo
const CAE = a(4.3), VAN = a(5.25), FLOR = ['#ff9a2a', '#ffc83a', '#f25a9a', '#ff7a1a', '#fff0d0'];
const flor = (x, y, k) => { x = Math.round(x); y = Math.round(y); const c = hex(FLOR[k % 5]); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { R.pset(x + i * 2, y + j * 2, hex('#5a2a3a')); R.pset(x + i, y + j, c); } R.pset(x, y, mz(c, hex('#7a3a10'), 0.45)); };
const canasta = (x, y, llena) => { x = Math.round(x); y = Math.round(y); if (llena) for (let k = 0; k < 6; k++) flor(x - 6 + k * 2.4, y - 8 - (k % 2) * 2 - (k > 1 && k < 4 ? 1 : 0), k); for (let j = 0; j < 7; j++) { const w = 7 - Math.floor(j / 3); for (let i = -w; i <= w; i++) R.pset(x + i, y - 6 + j, Math.abs(i) === w || j === 6 ? K : j === 0 ? C.petate : (i + j * 2) % 4 < 2 ? C.petateS : hex('#c49a54')); } };
const p1 = (t) => {
  const O = { encuadre: 'lago', hora: 'tarde', humo: 0.08 + 0.92 * tramo(t, a(1.9), a(4.5)), vuelta: suave(tramo(t, a(3.2), a(6.0))) }; T.ciudad(R, t, O);
  // las canoas y el lago ya los mueve el decorado; aquí, los que iban a la fiesta con sus flores
  const [xm, am] = paseo(t, [[0, 26], [a(1.9), 62], [VAN + 0.25, 62], [a(7.2), 140]]), [xn, an, dn] = paseo(t, [[0, 52], [a(1.6), 92], [VAN, 92], [VAN + 0.1, 92], [a(7.2), 186]]);
  if (t >= CAE + 0.3) { canasta(76, 170, false); R.base(68, 163, 84, 171, 'la canasta caída'); }
  const sm = t > a(3.98) && t < VAN + 0.2, m = act(EL.vecina2MZ, xm, 166, t, { dir: 1, anda: am, sorpresa: sm, triste: t > VAN, salto: bote(t, a(4.0), 0.3, 3), sostiene: t < CAE ? [xm + 22, 160] : undefined, dedo: false });
  if (t < CAE) canasta(xm + 21, 162 - (am ? Math.floor(t * 5) % 2 : 0), true); else { const u = clamp((t - CAE) / 0.3); if (u < 1) canasta(lerp(83, 76, u), lerp(162, 170, u * u), true); }
  // las flores que salen rodando
  if (t > CAE) for (let k = 0; k < 13; k++) { const u = clamp((t - CAE - 0.1) / (0.55 + hs(k, 1) * 0.4)); if (u <= 0) continue; const x = 78 + (hs(k, 2) - 0.35) * 46 * u, y = 162 + (8 + hs(k, 3) * 7) * u * u - Math.sin(u * 3.14) * 8; flor(x, y, k); }
  act(EL.ninoMZ, xn, 170, t, { dir: 1, anda: an, dedo: t > a(2.75) && t < VAN, sorpresa: t > a(2.95) && t < a(3.9), habla: hab(t, a(3.9), VAN), triste: t > VAN, salto: bote(t, a(2.85), 0.28, 4) });
  T.ciudadDelante(R, t, O);
};

// ── 2 ── las cadenas de oro
const DA1 = a(8.45), DA2 = a(10.95), PESA = a(11.75);
const p2 = (t) => {
  const O = { encuadre: 'cuba' }; T.costa(R, t, O);
  // Cortés, detrás de la mesa: coge una cadena del montón, se arrima y la cuelga
  const [xc, ac, dc] = paseo(t, [[P2, 176], [a(7.35), 144], [a(9.0), 144], [a(9.6), 170], [a(10.05), 170], [a(10.65), 144]]);
  const t1 = t > P2 && t < DA1, t2 = t > a(9.9) && t < DA2, alza = suave(tramo(t, DA1 - 0.55, DA1 - 0.15)) * (t < DA1 ? 1 : 0) + suave(tramo(t, DA2 - 0.35, DA2 - 0.1)) * (t2 ? 1 : 0);
  const cor = act(EL.cortesMZ, xc, 146, t, { sombra: false, dir: t > a(9.0) && t < a(10.05) ? 1 : -1, anda: ac, habla: hab(t, a(7.4), a(8.3)) || hab(t, a(11.2), a(12.6)), sonrisa: t > DA1, sostiene: t1 || t2 ? [xc - 12, 134 - alza * 10] : t > a(9.6) && t < a(9.95) ? [xc + 24, 142] : undefined });
  if (t1 || t2) { const [mx, my] = cor.mano; cadena(mx - 2, my, 7, 11, t); }
  // el tercero, que espera su turno
  act(EL.cubano2MZ, 48, 160, t, { dir: 1, sorpresa: t > a(9.9) && t < a(10.7), sonrisa: t > a(10.7), dedo: t > a(10.0) && t < a(10.9), brazos: t > a(12.0), salto: bote(t, a(12.0), 0.3, 5) + bote(t, a(12.4), 0.3, 5) });
  // el segundo: no se puede esperar, llega, la agarra y se la prueba en la cabeza
  const [x2, a2] = paseo(t, [[P2, 84], [a(9.35), 84], [a(10.2), 118]]), pe = suave(tramo(t, PESA, PESA + 0.16)) * (1 - suave(tramo(t, PESA + 0.4, PESA + 0.55)));
  const s2 = act(gacha(EL.marineroMZ, Math.round(pe * 2)), x2, 160, t, { dir: 1, anda: a2, sorpresa: t > PESA + 0.1 && t < a(12.2), sonrisa: t > a(9.3), sostiene: t > DA2 - 0.25 && t < DA2 + 0.12 ? [x2 + 24, 142] : undefined, brazos: t > a(12.2), salto: bote(t, a(7.7), 0.28, 4) + bote(t, a(8.1), 0.28, 3) + bote(t, a(12.25), 0.3, 4) });
  if (t > DA2) { const u = clamp((t - DA2) / 0.32), yh = s2.cabeza[1] + 1 + pe * 4; if (u < 1) cadena(lerp(136, x2 + 7, u), lerp(126, yh, u) - Math.sin(u * 3.14) * 7, lerp(7, 17, u), lerp(11, 3, u), t); else cadena(x2 + 7, yh, 17, 2, t, false); }
  // el primero: agacha la cabeza, la recibe y se va a presumirla
  const [x1, a1] = paseo(t, [[P2, 104], [a(7.2), 118], [a(9.05), 118], [a(10.5), 72]]), g1 = Math.round(2 * suave(tramo(t, DA1 - 0.5, DA1 - 0.2)) * (1 - suave(tramo(t, DA1 + 0.3, DA1 + 0.55)))), y1 = Math.round(lerp(160, 168, suave(tramo(t, a(9.0), a(9.5)))));
  const s1 = act(gacha(EL.cubano1MZ, g1), x1, y1, t, { dir: t > a(9.05) ? -1 : 1, anda: a1, sonrisa: t > DA1 + 0.2, habla: hab(t, a(10.6), a(11.8)) });
  if (t > DA1) { const u = clamp((t - DA1) / 0.32), luce = t > a(10.6) ? Math.abs(Math.sin((t - a(10.6)) * 5)) * 2 : 0; if (u < 1) cadena(lerp(136, x1 + 7, u), lerp(124, y1 - 12, u) - Math.sin(u * 3.14) * 6, lerp(7, 13, u), lerp(11, 8, u), t); else cadena(x1 + 7, y1 - 12 - luce, 13, 8, t); }
  destello(x1 + 7, y1 - 2, t, DA1 + 0.35, 6); destello(x1 + 7, y1 - 4, t, a(10.8), 5); destello(x2 + 7, 136, t, DA2 + 0.35, 6);
  T.costaDelante(R, t, O);
};

// ── 3 ── la fiesta que se queda en silencio
const MANO = a(14.35), PARA = a(15.4), CAET = a(15.75), LLEGAT = a(17.55);
const tamborcito = (x, y, ang) => { x = Math.round(x); y = Math.round(y);
  for (const [r, c] of [[8, 1], [7, 0]]) for (let k = 7; k >= 0; k--) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.hypot(i, j) <= r + 0.3) { const q = ((Math.atan2(j, i) - ang) / 6.283 * 10 % 1 + 1) % 1; R.pset(x + i + k, y + j - Math.round(k * 0.5), c ? K : k === 6 || k === 2 ? hex('#f0c050') : q < 0.5 ? hex('#a8442c') : hex('#7e2c20')); }   // el cuerpo de madera pintada
  for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const d = Math.hypot(i, j); if (d > 7.3) continue; const u = i * Math.cos(ang) + j * Math.sin(ang), v = -i * Math.sin(ang) + j * Math.cos(ang); R.pset(x + i, y + j, d > 6.3 ? hex('#6a3a1e') : Math.abs(v) < 1 && u > 1.5 ? hex('#8a6a44') : Math.hypot(u + 3, v - 2) < 1.5 ? hex('#c0a070') : i + j < -4 ? C.calL : i + j > 5 ? hex('#cdb48a') : hex('#ecdcb8')); } };   // el parche de cuero, con sus manchas, que giran
const p3 = (t) => {
  const ci = suave(tramo(t, MANO + 0.2, a(16.7))), O = { encuadre: 'fiesta', cierra: ci, para: PARA, frena: 0.9, rueda: false }; T.llegada(R, t, O);
  // los dos que empujan las hojas
  const em = t > MANO + 0.2 && t < a(16.7), xi = Math.round(lerp(176, 198, ci)), xd = Math.round(lerp(243, 218, ci));
  act(EL.soldado2MZ, xi, 119, t, { dir: 1, anda: em, sostiene: em ? [xi + 24, 109] : undefined, enfado: em }); act(EL.soldado3MZ, xd, 119, t, { dir: -1, anda: em, sostiene: em ? [xd - 9, 109] : undefined, enfado: em });
  T.ruedaFiesta(R, t, O);
  // la madre, que da palmas; el niño del tamborcito; el capitán
  const toca = t < PARA, [xm, am] = paseo(t, [[P3, 112], [a(18.1), 112], [a(18.7), 127]]);
  act(EL.vecina2MZ, xm, 163, t, { dir: 1, anda: am, brazos: toca && Math.sin(t * 13) > 0, sonrisa: toca, sorpresa: t > PARA + 0.15 && t < a(17.2), triste: t > a(17.2), salto: toca ? Math.abs(Math.sin(t * 6.5)) * 3 : 0, sostiene: t > a(18.7) ? [xm + 24, 158] : undefined });
  const [xk, ak] = paseo(t, [[P3, 150], [a(18.65), 150], [a(19.2), 146]]);
  act(EL.capitanS4, ...(() => { const [x, an] = paseo(t, [[P3, 272], [a(13.3), 272], [a(14.2), 240]]); return [x, 165, t, { dir: -1, anda: an, dedo: t > MANO && t < a(16.2), habla: hab(t, MANO, MANO + 0.7), enfado: t > MANO }]; })());
  const u = clamp((t - CAET) / (LLEGAT - CAET)), f = 1 - (1 - u) * (1 - u), xt = lerp(172, 228, f), golpe = toca ? Math.abs(Math.sin(t * 13)) * 2 : 0;
  const nk = act(EL.ninoMZ, xk, 168, t, { dir: 1, anda: ak, sostiene: t < CAET + 0.1 ? [xk + 23, toca ? 154 - golpe * 2 : 156] : undefined, sonrisa: toca, sorpresa: t > PARA + 0.1 && t < a(18), triste: t >= a(18), salto: 0 });
  sombra(xt, 170, 7); tamborcito(xt, 162 - (t < CAET ? golpe * 0.4 : Math.abs(Math.sin(f * 9)) * 2 * (1 - f)), (xt - 172) / 8);
  if (t < PARA) { const q = (t * 4.14) % 1; for (const d of [-1, 1]) { const X = Math.round(172 + d * (9 + q * 4)), Y = Math.round(152 - q * 4); mezcla(X, Y, C.calL, 1 - q); mezcla(X, Y + 1, C.calL, 1 - q); mezcla(X + d, Y - 1, C.calL, (1 - q) * 0.8); } }
  T.llegadaDelante(R, t, O);
};

// ── 4 ── la ciudad entera alrededor del palacio
const JIN = [['...ff....', '..fXXX...', '..kXwXk..', '..kCCCk..', '..kCCCk..', '.kHHCHHk.', '.kHHnHHk.', '.kHhnhHk.', '..kHnHk..', '..k.n.k..', '..k......'], ['...ff....', '...XXXf..', '..kXwXk..', '..kCCCk..', '..kCCCk..', '.kHHCHHk.', '.kHHnHHk.', '.kHhnhHk.', '..kHnHk..', '..k.n.k..', '......k..']];
const JPAL = { k: K, f: hex('#ff5a4a'), X: hex('#dfe8f4'), w: C.blanco, C: hex('#d8443a'), H: hex('#c07a44'), h: hex('#8a5028'), n: hex('#3a2014') };
const p4 = (t) => {
  const ent = tramo(t, a(21.85), a(24.5)), O = { encuadre: 'cerco', cierra: tramo(t, P4 - 0.2, a(23.0)), entran: ent, puerta: ent <= 0 || ent >= 1 ? 1 : ent < 0.5 ? 1 - suave(tramo(ent, 0.08, 0.26)) : suave(tramo(ent, 0.84, 1)) }, g = T.ciudad(R, t, O);
  // los cascos de la fila, con su brillo, y Cortés a caballo delante de todos
  if (ent > 0 && ent < 1) {
    R.recorte([149, 121, 171, 179]);
    // la luz de las antorchas que llevan, sobre las losas del pasillo
    const fj = clamp(ent * 1.42 + 0.1), yj = Math.round(lerp(192, 133, fj)); for (let j = -30; j <= 34; j++) for (let i = -11; i <= 11; i++) { const d = Math.hypot(i / 11, (j - 6) / 30); if (d < 1 && (1 - d) > by(160 + i, yj + j + 200) * 0.8) mezcla(160 + i, yj + j, C.fuegoL, 0.34); }
    for (let k = 5; k >= 0; k--) { const f = clamp(ent * 1.42 - 0.12 - Math.floor(k / 2) * 0.17), y = Math.round(lerp(192, 131, f)), x = 160 + (k % 2 ? 5 : -5), q = Math.sin(t * 16 + k * 2) > 0 ? 1 : 0; if (f <= 0 || f >= 1) continue; sombra(x, y, 4); R.dibujo(q ? ['..kkk..', '.kXwXk.', 'kkkkkkk', '.kHHHk.', '.kBBBk.', 'kSBBBk.', '.kBBbk.', '.kLk.k.', '.kk....'] : ['..kkk..', '.kXwXk.', 'kkkkkkk', '.kHHHk.', '.kBBBk.', '.kBBBSk', '.kbBBk.', '.k.kLk.', '....kk.'], x - 3, y - 8, 1, { k: K, X: hex('#c8d4e4'), w: C.blanco, H: hex('#6a4428'), S: hex('#f0b888'), L: hex('#4a3428'), B: hex(['#d8b878', '#7a94c8', '#c87a5a'][Math.floor(k / 2)]), b: hex(['#a88a50', '#566ea0', '#985a40'][Math.floor(k / 2)]) }); }
    if (fj < 1) { sombra(160, yj, 6); R.dibujo(JIN[Math.floor(t * 9) % 2], 156, yj - 11, 1, JPAL); }
    R.recorte(null);
  }
  // detrás de las cifras del año, el canal con sus antorchas queda en penumbra
  for (let y = 0; y < 30; y++) for (let x = 0; x < 58; x++) { const d = Math.max(Math.abs(x - 23) / 34, Math.abs(y - 15) / 15); if (d < 1) mezcla(x, y, C.noche1, 0.72 * Math.min(1, (1 - d) * 3)); }
  T.ciudadDelante(R, t, O);
};

// ── 5 ── la olla vacía
const SACA = a(26.25), GOTA = a(26.95), OFRE = a(27.1);
const cucharon = (x0, y0, x1, y1, boca) => { for (const c of [K, 0]) for (let q = -1; q <= 1; q++) { if (!c && q) continue; R.linea(Math.round(x0 + q), Math.round(y0), Math.round(x1 + q), Math.round(y1), c || hex('#d8a468')); if (c) R.linea(Math.round(x0), Math.round(y0 + q), Math.round(x1), Math.round(y1 + q), c); } const X = Math.round(x1), Y = Math.round(y1); for (let j = -4; j <= 4; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i / 5, j / 4); if (d > 1 || j * boca < -1.5) continue; R.pset(X + i, Y + j, d > 0.78 ? K : j * boca < 0 ? hex('#5e3418') : i < 0 ? hex('#d8a468') : hex('#a8703c')); } };
const jicara = (x, y) => { x = Math.round(x); y = Math.round(y); for (let j = 0; j <= 5; j++) { const w = [6, 6, 6, 5, 4, 2][j]; for (let i = -w; i <= w; i++) R.pset(x + i, y + j, Math.abs(i) === w || j === 5 ? K : j === 0 ? hex('#5e2a14') : j === 2 ? (i % 3 ? hex('#f2e2c0') : hex('#c8303a')) : i < -1 ? hex('#e08a4a') : hex('#b8622e')); } };
const mazorca = (x, y, ang) => { const c = Math.cos(ang), s = Math.sin(ang), P = (i, j, col) => { R.pset(Math.round(x + c * i - s * j), Math.round(y + s * i + c * j), col); }; for (let i = -9; i <= 9; i += 0.5) for (let j = -3; j <= 3; j += 0.5) { const w = 2.6 - Math.max(0, (i - 3) * 0.28); if (Math.abs(j) <= w + 0.8) P(i, j, Math.abs(j) > w || i > 8.4 ? hex('#5a3a1a') : (Math.round(i) + Math.round(j)) % 2 ? hex('#e8d0a0') : hex('#b8905a')); } for (const d of [-1, 1]) for (let i = 0; i < 8; i += 0.5) { P(-7 - i, d * (1.5 + i * 0.55), hex('#4a7a34')); P(-7 - i, d * (0.6 + i * 0.45), hex('#8ab04a')); } };
const p5 = (t) => {
  const O = { encuadre: 'cocina', raton: tramo(t, P5 - 0.6, a(29.2)) }; T.aposentos(R, t, O);
  // el del cajón, con su jícara lista
  const cae = t > GOTA + 0.3, j1 = act(EL.soldado1MZ, 112, 141, t, { dir: 1, sostiene: [135, 129 - (t > SACA && !cae ? 2 : 0)], sonrisa: t > a(24.9) && t < GOTA, triste: t > GOTA + 0.6, sorpresa: cae && t < GOTA + 0.6, salto: bote(t, SACA + 0.15, 0.26, 3) }); 
  T.aposentosDelante(R, t, O); jicara(j1.mano[0] + 4, j1.mano[1] - 4);
  // el que está metido en la olla: rasca el fondo y sale con el cucharón
  const sube = suave(tramo(t, SACA, SACA + 0.35)), ra = Math.sin(t * 10), so = Math.round(lerp(134 + Math.abs(ra) * 3, 125, sube)), vx = suave(tramo(t, GOTA - 0.25, GOTA - 0.05)), borde = (x) => Math.abs(x - 160.5) > 19 ? 111 : 115.5 + 3.4 * Math.sqrt(1 - ((x - 160.5) / 20) ** 2);
  capa(() => { const r = R.actor(EL.soldado2MZ, 153, so, t, { dir: sube > 0.3 ? -1 : 1, quieto: true, enfado: sube < 0.5, sorpresa: sube > 0.6 && t < GOTA + 0.35, triste: t > GOTA + 0.35, sostiene: sube > 0.3 ? [140, so - 16] : undefined });
    if (sube > 0.3) cucharon(r.mano[0], r.mano[1], lerp(150, 141, sube), 98 + vx * 2, vx > 0.5 ? -1 : 1); else cucharon(166 + ra * 6, 126, 174 + ra * 11, 90 + Math.abs(ra) * 2, 1); }, (x, y, c) => { if (y <= borde(x)) R.pset(x, y, c); });
  if (t > GOTA - 0.25 && t < GOTA + 0.3) { const u = clamp((t - GOTA) / 0.3), y = Math.round(lerp(106, 124, u * u)); for (const [i, j, c] of [[0, -2, 0], [-1, -1, 0], [0, -1, 1], [1, -1, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]]) R.pset(140 + i, y + j, c ? hex('#ffe0a0') : hex('#d88a3a')); }
  if (sube < 0.05 && Math.abs(ra) > 0.85) for (const [i, j] of [[-12, -14], [-15, -10], [16, -12], [19, -8]]) { mezcla(160 + i, 110 + j, C.calL, 0.9); mezcla(161 + i, 109 + j, C.calL, 0.6); }
  // el que le dice adiós al ratón
  act(EL.cubano1MZ, 62, 160, t, { dir: t < a(25.4) ? 1 : -1, sorpresa: t > a(25.4) && t < a(26.0), triste: t >= a(26.0), dedo: t > a(26.2) && Math.sin(t * 9) > -0.3, salto: bote(t, a(25.4), 0.28, 4) });
  // Atom trae lo único que queda; al otro se le va la sonrisa
  const [xa, aa] = paseo(t, [[P5, 268], [a(25.0), 268], [a(26.5), 226]]);
  act(EL.soldado3MZ, 192, 163, t, { dir: 1, triste: t < a(26.2) || t > a(27.75), sonrisa: t > a(26.2) && t < OFRE + 0.1, sorpresa: t > OFRE + 0.1 && t < a(27.75), salto: bote(t, a(26.35), 0.28, 3) });
  const of = suave(tramo(t, OFRE - 0.15, OFRE + 0.2)), A = T.AT.atom(R, xa, 170, t, { dir: -1, pose: aa ? 'camina' : 'sostiene', cara: t < a(27.8) ? 'sonrisa' : 'normal' });
  const [mx, my] = A.mano; mazorca(mx - 3 - of * 5, my - 2 - of * 3 + Math.sin(t * 8) * (of > 0.9 ? 0.6 : 0), 3.14 + 0.35 + of * 0.25);
};

// ── 6 ── el trono vacío
const MUERE = a(29.4), CULPA = a(31.6), BAJAN = a(32.85);
const p6 = (t) => {
  const O = { encuadre: 'trono', incienso: 0.75 - 0.45 * tramo(t, P6, P7) }; T.aposentos(R, t, O);
  const g = Math.round(2 * suave(tramo(t, MUERE, MUERE + 0.35)) * (1 - suave(tramo(t, a(30.85), a(31.15))))), cu = suave(tramo(t, CULPA, CULPA + 0.2)) * (1 - suave(tramo(t, BAJAN, BAJAN + 0.45))), se = t > CULPA - 0.1 && t < BAJAN + 0.5;
  const uno = (def, x, y, dentro, o = {}) => { if (se && !o.no) vuelta(def, x, y, t, dentro, -dentro, { salto: Math.round(bote(t, CULPA + (x % 3) * 0.05, 0.28, 4) + bote(t, CULPA + 0.55 + (x % 3) * 0.05, 0.24, 2)), sostiene: [dentro > 0 ? x + 32 : x - 18, y - 6 - cu * 8], enfado: t < BAJAN + 0.15, triste: t >= BAJAN + 0.15 }); else return act(gacha(def, g), x, y, t, { dir: t > a(31.1) && !se ? -dentro : dentro, triste: true, habla: hab(t, a(31.1), CULPA) && o.habla, ...o }); };
  // los españoles
  uno(EL.soldado2MZ, 20, 158, 1); uno(EL.cortesMZ, 74, 157, 1, { habla: hab(t, a(31.1), CULPA) });
  const des = t > MUERE + 0.1, be = act(gacha(des ? EL.bernalSinCascoMZ : EL.bernalMZ, g), 46, 165, t, { dir: 1, triste: true, sostiene: t > MUERE - 0.25 ? [66, t < MUERE + 0.1 ? 146 : Math.round(lerp(146, 158, suave(tramo(t, MUERE + 0.1, MUERE + 0.5))))] : undefined });
  if (des) { const [mx, my] = be.mano; R.dibujo(['....kkk....', '..kkXwXkk..', '.kXXwwXXXk.', '.kXwwXXXxk.', 'kkkkkkkkkkk', 'kxxXXXXxxxk', '.kkkkkkkkk.'], mx - 4, my - 3, 1, { k: K, X: hex('#a8b0c0'), w: hex('#eef4fc'), x: hex('#6a7488') }); }
  // los mexicas; ella deja unas flores al pie del trono
  uno(EL.guerreroAguilaMZ, 234, 157, -1); uno(EL.enviado2MZ, 288, 158, -1);
  T.aposentosDelante(R, t, O);
  const DEJA = a(30.35), [xf, af] = paseo(t, [[P6, 246], [a(30.0), 186], [a(30.75), 186], [a(31.65), 254]]), bj = suave(tramo(t, DEJA - 0.25, DEJA)) * (1 - suave(tramo(t, DEJA + 0.15, DEJA + 0.35)));
  const fl = act(gacha(EL.aguadoraMZ, Math.round(bj * 2)), xf, 169, t, { dir: t > a(30.75) && t < a(31.65) ? 1 : -1, anda: af, triste: true, sinObjeto: true, sostiene: t < DEJA + 0.1 ? [xf - 9, 157 + bj * 6] : undefined });
  const ramo = (x, y) => { R.linea(x + 5, y + 5, x, y, hex('#3a7a3a')); R.linea(x + 6, y + 4, x + 2, y - 1, hex('#5fa048')); for (const [i, j, k] of [[-3, -3, 0], [2, -5, 1], [-4, 2, 2], [0, 0, 0], [4, -1, 4]]) flor(x + i, y + j, k); };
  if (t < DEJA) ramo(fl.mano[0] - 2, fl.mano[1] - 3); else ramo(175, 163);
};

// ── 7 ── el patio a medianoche
const EMP = b(37.31), TOPE = b(38.65);
const saco = (x, y, r = 6) => { x = Math.round(x); y = Math.round(y); for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i / (r + 1), j / r); if (d > 1) continue; R.pset(x + i, y + j, d > 0.84 ? K : (i + j) % 4 === 0 ? hex('#7a623c') : i + j < -2 ? hex('#cbb07a') : i + j < 4 ? hex('#a88c58') : hex('#80683e')); } R.rect(x - 2, y - r - 3, x + 2, y - r, K); R.rect(x - 1, y - r - 2, x + 1, y - r - 1, hex('#cbb07a')); R.rect(x - 1, y - r, x + 1, y - r, C.rojo); };
const cofre = (x, y, t) => { x = Math.round(x); y = Math.round(y); sombra(x, y, 14); for (const [i, j, g] of [[-6, -15, -0.3], [5, -16, 0.35], [0, -17, 0]]) T.barraOro(R, x + i, y + j, 13, t, { ang: g, alto: 5, brillo: 0.8 }); R.rect(x - 12, y - 14, x + 12, y, K); for (let j = -13; j < 0; j++) for (let i = -11; i <= 11; i++) R.pset(x + i, y + j, j === -13 ? hex('#c08a50') : (j + 13) % 4 === 0 ? hex('#5a3a20') : hs(i >> 2, j, 7) > 0.5 ? hex('#8e5c34') : hex('#7c4e2c')); for (const i of [-9, 9]) { R.rect(x + i - 1, y - 14, x + i + 1, y, hex('#3a4256')); R.rect(x + i, y - 13, x + i, y - 1, hex('#8a96b0')); }
  R.rect(x - 4, y - 11, x + 4, y - 4, hex('#8e1e24')); R.rect(x - 3, y - 11, x + 3, y - 5, hex('#c8303a')); for (const [i, j] of [[-3, -9], [0, -10], [3, -9], [-3, -8], [-2, -8], [0, -9], [0, -8], [2, -8], [3, -8], [-3, -7], [-2, -7], [-1, -7], [0, -7], [1, -7], [2, -7], [3, -7]]) R.pset(x + i, y + j, C.oroL); };
const p7 = (t) => {
  const O = { encuadre: 'medianoche' }; T.aposentos(R, t, O);
  // el caballo negro, al que van echando sacos sin hacer ruido
  const S1 = b(34.45), S2 = b(35.75), L = [[172, 124], [181, 123]];
  const cab = T.caballoCortes(R, 152, 157, t, { k: 2, dir: 1, silla: false }); R.base(154, 118, 192, 157, 'el caballo negro');
  const on = (q, t0) => { const u = clamp((t - t0) / 0.4); return u <= 0 ? null : [lerp(147, L[q][0], u), lerp(134, L[q][1], u) - Math.sin(u * 3.14) * 12]; };
  // la frazada y los sacos ya echados
  R.poligono([[165, 127], [183, 127], [184, 140], [164, 140]], K); R.poligono([[166, 128], [182, 128], [183, 139], [165, 139]], (x, y) => ((x + y) % 6 < 2 ? C.oroS : y % 5 === 0 ? hex('#5a1624') : hex('#8a2838')));
  for (const [q, t0] of [[0, S1], [1, S2]]) { const p = on(q, t0); if (p && t > t0 + 0.4) saco(...p); }
  const tiene = t < S1 ? 1 : t > b(35.0) && t < S2 ? 2 : 0, [xs, as, ds] = paseo(t, [[P7, 139], [S1 + 0.1, 139], [b(34.75), 134], [b(35.05), 134], [b(35.4), 139]]);
  const s = act(EL.soldado2MZ, xs, 158, t, { dir: 1, anda: as, sostiene: tiene ? [xs + 22, 146] : undefined, brazos: (t >= S1 && t < S1 + 0.35) || (t >= S2 && t < S2 + 0.35), enfado: tiene > 0 }); if (tiene) saco(s.mano[0], s.mano[1] - 3);
  for (const [q, t0] of [[0, S1], [1, S2]]) { const p = on(q, t0); if (p && t <= t0 + 0.4) saco(...p); }
  // el que quería meter la mano en lo del rey
  const [xu, au] = paseo(t, [[P7, 222], [b(35.6), 222], [b(36.7), 184], [EMP + 0.35, 184], [TOPE - 0.1, 152], [TOPE + 0.12, 152], [b(39.3), 164]]);
  const cu = act(EL.cubano1MZ, xu, 176, t, { dir: -1, anda: au, sonrisa: t > b(35.8) && t < TOPE, sorpresa: t > TOPE + 0.05, sostiene: t > b(36.5) && t < TOPE + 0.1 ? [xu - 9, 165] : undefined, salto: bote(t, TOPE + 0.1, 0.25, 4) });
  // Cortés: manda callar, empuja el cofre del rey hasta la cuerda y dice que no
  const e = suave(tramo(t, EMP, TOPE)), xk = lerp(146, 106, e), [xc, ac] = paseo(t, [[P7, 168], [b(35.9), 168], [b(36.6), 159]]), xx = t > EMP - 0.2 ? Math.round(xk + 13) : xc;
  const yk = Math.round(lerp(176, 173, e)); cofre(xk, yk, t); R.base(Math.round(xk) - 12, yk - 14, Math.round(xk) + 12, yk, 'el cofre del rey');
  act(EL.cortesMZ, xx, yk + 1, t, { dir: t > TOPE + 0.05 || (t > b(34.6) && t < b(35.2)) ? 1 : -1, anda: ac || (e > 0 && e < 1), habla: hab(t, b(33.7), b(34.6)) || hab(t, TOPE + 0.05, b(39.3)), dedo: (t > b(34.55) && t < b(35.5)) || t > TOPE + 0.05, enfado: t > EMP - 0.2, sostiene: t > EMP - 0.25 && t <= TOPE + 0.05 ? [xx - 8, yk - 9] : undefined });
  if (e > 0 && e < 1) for (let k = 0; k < 6; k++) mezcla(xk + 14 + hs(k, Math.floor(t * 12)) * 12, yk - 1 - hs(k, 3, Math.floor(t * 12)) * 3, hex('#8a9ab0'), 0.8);
  T.aposentosDelante(R, t, O);
};

// ── 8 ── todos al montón
const ABRE = b(41.0), CORRE = b(41.45);
const BANDA = [['cubano1MZ', 232, 166, 108, 0.12, 0], ['soldado3MZ', 252, 162, 134, 0.05, 1], ['cubano2MZ', 270, 168, 160, 0, 2], ['soldado1MZ', 288, 163, 186, 0.1, 3], ['marineroMZ', 304, 167, 212, 0.2, 4]];
const p8 = (t) => {
  const O = { encuadre: 'reparto', queda: 1 - 0.62 * suave(tramo(t, b(42.0), b(44.4))) }; T.tesoro(R, t, O);
  // Bernal, en su rincón, con la vela y la cajita
  act(EL.bernalMZ, 24, 158, t, { dir: t > b(41.7) && t < b(42.8) ? 1 : -1, sorpresa: t > b(41.7) && t < b(42.4), sostiene: t > b(42.8) ? [18, Math.round(lerp(152, 144, suave(tramo(t, b(43.0), b(43.4)))))] : undefined, sonrisa: t > b(43.2) }); destello(17, 142, t, b(43.35), 6, C.jadeL);
  const D = BANDA.map(([d, x0, y, x1, re, k]) => { const p = CORRE + re, ll = p + 0.72, u = tramo(t, p, ll), x = Math.round(lerp(x0, x1, u)), en_ = t > p && t < ll; return { d, x, y, k, u, en_, ll }; });
  for (const { d, x, y, k, u, en_, ll } of [...D].sort((p, q) => p.y - q.y)) {
    const w = (t - ll) * 2.1 + k * 0.23, f = w % 1, coge = t > ll, sal = en_ ? Math.abs(Math.sin(u * 9.4)) * 7 : bote(t, b(40.35) + k * 0.09, 0.25, 3) + bote(t, ABRE + k * 0.05, 0.3, 4);
    const r = act(EL[d], x, y, t, { dir: coge ? (k % 2 ? 1 : -1) : -1, anda: en_, salto: sal, sorpresa: t > b(40.6) && t < CORRE, sonrisa: t >= CORRE, habla: false, sostiene: coge && f < 0.62 ? [x + (k % 2 ? 24 : -9), y - 4 - Math.sin(f / 0.62 * 1.57) * 13] : undefined, brazos: en_ });
    if (coge) { if (f < 0.62) T.barraOro(R, r.mano[0] + (k % 2 ? 2 : -2), r.mano[1] - 2, 18, t, { ang: k % 2 ? -0.3 : 0.3, brillo: 1 }); else { const q = (f - 0.62) / 0.38, s = k % 2 ? 1 : -1; T.barraOro(R, x + 7 + s * lerp(12, -3, q), y - 17 - Math.sin(q * 3.14) * 14 + q * 8, 16, t, { ang: q * 5 * -s, brillo: 1 }); } if (w > 1) T.barraOro(R, x + 7, y - 7, 13, t, { ang: 0.12 }); if (w > 2) T.barraOro(R, x + 7, y - 11, 13, t, { ang: -0.1 }); }
  }
  for (const { x, y, k, ll } of D) polvo(x + 7, y, t, ll, 9, k, 0.9);
  act(EL.cortesMZ, 52, 163, t, { dir: 1, habla: hab(t, P8 + 0.1, b(41.7)), dedo: t > b(39.9) && t < ABRE, brazos: t >= ABRE && t < b(42.0), sonrisa: t > b(42.0), salto: bote(t, ABRE, 0.3, 3), sorpresa: false });
  T.tesoroDelante(R, t, O);
};

// ── 9 ── los de Cuba, de cerca
const BOTA = b(45.3), GORRO = b(46.1), PASO = b(46.72), TIRA = b(46.0);
const p9 = (t) => {
  const O = { encuadre: 'reparto', camara: 'cerca' }; T.tesoro(R, t, O);
  // el segundo tira de una barra más grande que él
  const sac = clamp((t - TIRA) / 0.25), ja = t < TIRA ? Math.sin(t * 16) * 1.6 : 0, x2 = Math.round(lerp(162 + ja, 154, suave(sac))), hun = Math.round(8 * suave(tramo(t, b(46.35), b(46.75)))), y2 = 172;
  sombra(x2 + 15, y2, 17); R.recorte([0, 0, 319, y2]);
  figura(R, gacha(EL.cubano2MZ, t < TIRA ? 1 : Math.round(hun / 5)), x2, y2 + hun, t, { dir: 1, quieto: false, enfado: t < TIRA, sorpresa: t >= TIRA && t < b(46.5), triste: t >= b(46.5), sostiene: [84, t < TIRA ? 77 : 81], cosa: (r, m) => T.barraOro(R, m[0] + (t < TIRA ? 9 : 1), m[1] - 1, 25, t, { ang: t < TIRA ? 0.12 : 0.05 + Math.sin(t * 14) * 0.03, brillo: 1 }) }, 2);
  R.recorte(null);
  // el primero: una barra a la bota, otra al sombrero, y el paso que suena entero
  const baja = suave(tramo(t, BOTA - 0.35, BOTA)), f2 = suave(tramo(t, GORRO - 0.4, GORRO)), anda = t > PASO, x1 = Math.round(66 + (anda ? Math.sin((t - PASO) * 11) * 2 - (t - PASO) * 5 : 0)), en1 = t < BOTA + 0.12, en2 = t > GORRO - 0.45 && t < GORRO + 0.05;
  const def = t > GORRO + 0.05 ? EL.cubanoCargado1MZ : EL.cubano1MZ;
  sombra(x1 + 15, 172, 17);
  figura(R, def, x1, 172, t, { dir: 1, quieto: false, anda, enfado: t < BOTA, sonrisa: t >= BOTA && t < PASO, sorpresa: anda, salto: bote(t, GORRO, 0.25, 3), sostiene: en1 ? [82, lerp(71, 81, baja)] : en2 ? [78, lerp(82, 68, f2)] : undefined,
    cosa: (r, m) => { if (en1) { R.recorte([0, 0, 319, 74]); T.barraOro(R, m[0] + 3, m[1] - 2, 15, t, { ang: 1.45, brillo: 1 }); R.recorte(null); } else if (en2) T.barraOro(R, m[0], m[1] - 3, 15, t, { ang: 0.2, brillo: 1 }); else if (t >= GORRO + 0.05) { const h = 68 - (anda ? Math.floor(t * 5) % 2 : 0); T.barraOro(R, 67, h, 25, t, { ang: 0.06, brillo: 1 }); } } }, 2);
  // las que se le salen con el paso
  if (anda) for (let k = 0; k < 4; k++) { const u = (t - PASO - k * 0.16) / 0.42; if (u <= 0) continue; const q = Math.min(1, u), X = x1 + 14 + (k % 2 ? 1 : -1) * (12 + q * (10 + k * 3)), Y = lerp(140, 171, q * q) - Math.sin(q * 3.14) * 9; T.barraOro(R, X, Y, 17, t, { ang: q * (k % 2 ? 3.3 : -2.9), brillo: 1 }); }
  if (t > BOTA - 0.05) destello(120, 134, t, BOTA - 0.05, 7);
  if (anda) for (const [i, j] of [[-9, -46], [38, -48], [-12, -26], [42, -30]]) if (Math.sin(t * 24 + i) > 0) { mezcla(x1 + i, 172 + j, C.oroLL, 0.95); mezcla(x1 + i + (i > 0 ? 2 : -2), 172 + j - 2, C.oroLL, 0.95); mezcla(x1 + i + (i > 0 ? 4 : -4), 172 + j - 3, C.oroL, 0.8); }
  T.tesoroDelante(R, t, O);
};

// ── 10 ── la cuenta de jade
const POSA = b(51.0), SUELTA = b(51.55), GANA = b(52.35);
// el decorado siempre pinta la cuenta en su sitio (238, 98): mientras cuelga del cordón se apartan sus píxeles y se vuelven a pintar bajo la mano
{ const prev = R.usar(R.nuevo()); T.inserto(R, 0, { encuadre: 'jade' }); R.usar(prev); }   // las capas fijas, hechas antes con el R de siempre
const RJ = Object.create(R), JAD = new Map(), enC = (x, y) => x > 236 && x < 288 && y > 94 && y < 142;
let hilo = false;
RJ.pset = (x, y, c) => { if (hilo) { hilo = false; return; } x = Math.round(x); y = Math.round(y); if (Math.hypot(x - 238, y - 98) <= 19.6) JAD.set(y * 320 + x, c); else R.pset(x, y, c); };
RJ.pget = (x, y) => JAD.get(Math.round(y) * 320 + Math.round(x)) ?? R.pget(x, y);
RJ.rect = (x0, y0, x1, y1, c) => { if (x1 - x0 < 4 && y1 - y0 < 4 && enC(x0, y0)) { hilo = true; return; } hilo = false; R.rect(x0, y0, x1, y1, c); };
const PIEL = hex('#f6c290'), PIELS = hex('#d48a5a'), MOR = hex('#c8946a'), MORS = hex('#a06a44');
const p10 = (t) => {
  const cuelga = t < SUELTA; JAD.clear(); T.inserto(cuelga ? RJ : R, t, { encuadre: 'jade', gana: tramo(t, GANA, b(53.75)) });
  // la mano (la canónica, al doble) entra por la derecha con la cuenta colgada del cordón, la baja al cojín, suelta y se va
  const entra = suave(tramo(t, b(47.7), b(49.3))), ba = suave(tramo(t, b(49.6), POSA)), va = suave(tramo(t, SUELTA + 0.2, b(52.5))), mece = Math.sin((t - b(49.2)) * 3.6) * 7 * (1 - ba) * (0.5 + 0.5 * entra);
  const mx = lerp(352, 250, entra) + va * 100, my = lerp(36, 62, ba) - va * 10 + (cuelga ? 0 : -3), cx = mx - 12 + mece, cy = my + 36;
  if (cuelga) {
    const dx = Math.round(cx) - 238, dy = Math.round(cy) - 98;
    for (const [i, c] of JAD) { const x = i % 320, y = Math.floor(i / 320); if (Math.hypot(x - 238, y - 98) <= 18.4 && x + dx < 320 && x + dx >= 0) R.pset(x + dx, y + dy, c); }
    for (const f of [1, 0]) for (let i = 0; i <= 60; i++) { const u = i / 60, X = Math.round(lerp(cx, mx + 5, u) + Math.sin(u * 3.14) * (2 + ba * 3)), Y = Math.round(lerp(cy - 1, my, u)); if (f) R.rect(X - 1, Y - 1, X + 2, Y + 2, K); else { R.rect(X, Y, X + 1, Y + 1, (i >> 1) % 2 ? hex('#e8505a') : hex('#8e1e2c')); R.pset(X, Y, hex('#ff9a9a')); } }
  }
  if (va < 1) capa(() => T.brazo(R, 208, 122, 160, 92, '#22a6b0', -1, { codo: [188, 112], puno: '#f6c842', sombra: false }), (x, y, c) => { const X = Math.round(mx + (x - 148) * 2), Y = Math.round(my + (y - 92) * 2), q = c === PIEL ? MOR : c === PIELS ? MORS : c; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) if (X + i >= 0 && X + i < 320 && Y + j >= 0 && Y + j < 180) R.pset(X + i, Y + j, q); });
  if (t > POSA) for (const [q, n] of [[0, 1], [0.14, 0.7]]) { const u = (t - POSA - q) / 0.7; if (u > 0 && u < 1) for (let i = 0; i < 90; i++) { const an = i / 90 * 6.283, X = 238 + Math.cos(an) * (20 + u * 26), Y = 112 + Math.sin(an) * (6 + u * 12); if (by(Math.round(X), Math.round(Y)) > u * 0.9) mezcla(X, Y, C.jadeL, n * (1 - u)); } }
};

// ── 11 ── las cuatro piedritas
const p11 = (t) => {
  const g = tramo(t, b(54.12), b(57.35)); T.inserto(R, t, { encuadre: 'piedras', guarda: g });
  for (const [k, t0] of [[0, 57.3], [1, 57.36], [2, 57.42], [3, 57.48]]) destello([190, 226, 188, 224][k], [116, 116, 142, 138][k], t, b(t0), 6, C.jadeL);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], {
  año: (t) => (t >= P10 && t < P11 ? null : 1520),
  efectos: [[0.2, 'pasos'], [a(2.6), 'viento'], [CAE + 0.2, 'chof'], [VAN + 0.1, 'pasos'],
    [P2 + 0.1, 'ola'], [DA1 + 0.3, 'brillo'], [DA2 + 0.28, 'brillo'], [PESA, 'boing'],
    [P3 + 0.1, 'golpecito'], [a(13.5), 'golpecito'], [a(14.0), 'golpecito'], [a(14.7), 'golpecito'], [MANO + 0.3, 'puerta'], [CAET + 0.05, 'toc'], [a(16.65), 'cerrojo'], [LLEGAT, 'toc'],
    [P4 + 0.2, 'publico'], [a(22.1), 'pasos'], [a(24.35), 'cerrojo'],
    [P5 + 0.2, 'lapiz'], [a(25.4), 'boing'], [a(25.75), 'lapiz'], [GOTA + 0.3, 'tic'], [MUERE, 'viento'], [a(30.35), 'chof'], [CULPA, 'whoosh'],
    [b(34.85), 'chof'], [b(36.15), 'chof'], [EMP, 'carro'], [TOPE, 'toc'],
    [ABRE, 'palmada'], [CORRE, 'pasos'], [b(42.3), 'publico'], [b(43.35), 'brillo'],
    [BOTA, 'toc'], [GORRO, 'golpecito'], [PASO + 0.05, 'cerrojo'], [b(46.98), 'toc'], [b(47.25), 'cerrojo'],
    [POSA, 'toc'], [GANA + 0.1, 'brillo'], [b(55.2), 'pop'], [b(55.7), 'pop'], [b(56.2), 'pop'], [b(56.7), 'pop'], [b(57.4), 'golpecito']],
});
''')
# el capitán que se quedó en la ciudad: rubio, con barba (el soldado del peto, con otro pelo)
E['mz-huida'] = (E['mz-huida'][0], E['mz-huida'][1], E['mz-huida'][2].replace(
    '// ── 3 ── la fiesta que se queda en silencio',
    "// ── 3 ── la fiesta que se queda en silencio\n// el capitán que dejó Cortés: el soldado del peto, con la barba rubia\nEL.capitanS4 = { ...EL.soldado1MZ, ceja: hex('#a8642a'), pal: { ...EL.soldado1MZ.pal, H: hex('#d8923a'), h: hex('#f0b860'), C: hex('#8a2a34') } };"))
