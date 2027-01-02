"""ep55 · borrador de escenas, grupo 8: cs-vejez, cs-leyenda, cs-cifras.

Los instantes se escriben en el cuerpo como @<segundos de escena> dentro de en('marca', @s): al cargar el módulo se
cambian por la fracción de la frase (en('marca', f), f = 0 empieza, 1 acaba), sacada de los tiempos de la voz inglesa.
"""
import re

FRASE = {'cs-vejez': (1.5, 22.106), 'cs-leyenda': (1.5, 19.729), 'cs-cifras': (0.2, 17.339)}


def _f(id_, cuerpo):
    a, b = FRASE[id_]
    return re.sub(r'@(\d+(?:\.\d+)?)', lambda m: '%.4f' % ((float(m.group(1)) - a) / (b - a)), cuerpo)


E = {}

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['cs-vejez'] = ('Vejez', '''// CS-VEJEZ (frase 25), cartela «1822». Cuatro planos:
// 1. «never went back to sea… with Zhang Bao in Fujian»: el patio de Fujian de día; por encima del muro pasa un junco de
//    velas rojas; ella lo mira un instante en «sea», le da la espalda y barre la veranda; Zhang Bao saca el cubo del pozo
//    y se lo lleva; en «Fujian» los dos se sonríen.
// 2. «where their son was born, and when he died she returned to Canton»: la puerta de la casa al atardecer; el niño
//    sale corriendo en «son» y ella le da la mano; en «died» ella baja la vista y el farol se apaga; en «returned to
//    Canton» un sampán con su farolillo se va por el mar hacia Cantón y ellos echan a andar.
// 3. «and the story goes, ran a gambling house. She died peacefully in 1844»: la casa de juego; ella, anciana, cuenta
//    fichas en la mesa del fondo; en «gambling» un jugador gana y levanta los brazos; una moza cruza con el té; en
//    «peacefully» ella deja de contar, sonríe y la luz se vuelve cálida; la barra corre hasta 1844.
// 4. «At about 69, something almost no pirate in history managed»: la mesa de contar de cerca; las pilas de fichas
//    crecen; Atom entra por la derecha y en «managed» le hace un saludo; ella le sonríe; brilla la moneda del biombo.''', _f('cs-vejez', r'''
const W = (f) => en('fujian', f);
const P2 = W(@7.18), P3 = W(@11.16), P4 = W(@17.62);
const mar = W(@3.20), nunca = W(@2.04), zb = W(@5.34), fujian = W(@6.22);
const hijo = W(@7.42), murio = W(@9.14), vuelve = W(@9.68), canton = W(@10.38);
const juego = W(@13.32), paz = W(@14.96), anyo = W(@15.92);
const sesenta = W(@18.02), logro = W(@21.42), historia = W(@21.12);
// un cubo de madera con su asa colgado de la mano (hx, hy)
const cubo = (hx, hy, lleno) => {
  R.linea(hx - 3, hy + 1, hx, hy - 1, T.C.k); R.linea(hx + 3, hy + 1, hx, hy - 1, T.C.k);
  R.rect(hx - 4, hy + 2, hx + 4, hy + 9, T.C.k); R.rect(hx - 3, hy + 3, hx + 3, hy + 8, T.C.teca); R.rect(hx - 3, hy + 3, hx - 2, hy + 8, T.C.tecaL);
  R.rect(hx - 3, hy + 5, hx + 3, hy + 5, T.C.tecaS); if (lleno) { R.rect(hx - 3, hy + 3, hx + 3, hy + 3, T.C.marCL); }
};
// la escoba de bambú: el palo desde la mano hasta el suelo y las ramitas abiertas
const escoba = (hx, hy, suelo, dir, k) => {
  const bx = hx + dir * (7 + k), by = suelo;
  R.linea(hx, hy - 3, bx, by - 5, T.C.k); R.linea(hx + 1, hy - 3, bx + 1, by - 5, T.C.bambuS); R.linea(hx, hy - 4, bx, by - 6, T.C.bambu);
  for (let i = -3; i <= 3; i++) R.linea(bx, by - 5, bx + i * 1.4 + dir * 2, by, i % 2 ? T.C.bambuS : T.C.bambu);
  R.linea(bx - 2, by - 4, bx + 2, by - 4, T.C.lacaS);
  for (let i = 0; i < 3; i++) { const u = ((k * 0.3 + i * 0.33 + 5) % 1); R.pset(Math.round(bx - dir * (2 + u * 8)), Math.round(by - u * 4), T.C.arenaS); }
};
const p1 = (t) => {
  T.despues(R, t, { encuadre: 'casa', camara: 'general', hora: 'dia' });
  // el junco que pasa por el mar, por encima del muro (de derecha a izquierda, fuera de la copa del ficus)
  const j = tramo(t, 1.4, P2 - 0.2); T.c_junco(R, Math.round(lerp(204, 112, j)), 69, t, { escala: 0.24, dir: -1, lejos: 0.15, gente: false });
  // Ching en la veranda: mira el junco hasta «sea», le da la espalda y barre hacia la izquierda; en «Fujian» se vuelve
  const barre = tramo(t, mar + 0.3, zb + 0.4), mira = t < mar + 0.3 || t > fujian - 0.2;
  const cx = Math.round(lerp(58, 38, barre)), k = barre > 0 && barre < 1 ? Math.sin(t * 9) * 3 : 0;
  const ch = R.actor(EL.chingCS, cx, 140, t, { dir: mira ? 1 : -1, sostiene: !mira || t < nunca ? [cx + (mira ? 17 : -3) + k, 131] : undefined, sonrisa: t > fujian, anda: barre > 0 && barre < 1 && Math.sin(t * 4.5) > 0.3, sorpresa: t > mar - 0.4 && t < mar + 0.3 });
  if (!mira || t < nunca) escoba(ch.mano[0], ch.mano[1], 140, mira ? 1 : -1, k);
  else { R.linea(cx - 6, 139, cx - 2, 123, T.C.bambuS); R.linea(cx - 7, 139, cx - 9, 140, T.C.bambu); }   // la escoba apoyada en la pared
  // Zhang Bao en el pozo: sube el cubo con el torno y, en «Zhang Bao», se lo lleva hasta el escalón de la veranda
  const lleva = tramo(t, zb, fujian + 0.2), zx = Math.round(lerp(164, 96, lleva));
  const gira = lleva === 0 ? Math.sin(t * 5) * 2 : 0;
  const z = R.actor(EL.zhangbaoCS, zx, 154, t, { dir: -1, anda: lleva > 0 && lleva < 1, sostiene: lleva > 0 ? [zx - 4, 141] : [zx - 5, 132 + gira], sonrisa: t > fujian - 0.3 });
  if (lleva > 0) cubo(z.mano[0], z.mano[1], true);
  else { R.linea(zx - 5, 132 + gira, zx - 5, 126, T.C.cafe ?? T.C.k); }   // la cuerda del torno, que sube con el cubo
  T.despuesDelante(R, t, { encuadre: 'casa', camara: 'general', hora: 'dia' });
};
const p2 = (t) => {
  T.despues(R, t, { encuadre: 'casa', camara: 'cerca', hora: 'atardecer' });
  // el farol de la puerta se apaga en «when he died»
  const apaga = tramo(t, murio, murio + 0.8);
  if (apaga > 0) for (let y = 58; y <= 84; y++) for (let x = 84; x <= 104; x++) {
    const c = R.pget(x, y), r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
    if (r > 150 && r - b > 70 && g < r * 0.8) { const f = 1 - 0.55 * apaga; R.pset(x, y, (0xff000000 | (Math.round(b * f) << 16) | (Math.round(g * f * 0.9) << 8) | Math.round(r * f)) >>> 0); }
  }
  // el sampán con su farolillo que se va por el mar hacia Cantón (a la izquierda), en «returned to Canton»
  const s = tramo(t, vuelve - 0.6, P3); if (s > 0 && s < 1) T.c_sampan(R, Math.round(lerp(286, 150, s)), 112, t, { escala: 0.5, dir: -1, luz: 'atardecer', lejos: 0.2 });
  // el niño sale por la puerta en «son» y le da la mano; en «returned» echan a andar hacia la terraza
  const sale = tramo(t, hijo, hijo + 1.1), anda = tramo(t, canton - 0.2, P3 + 0.3);
  const nx = Math.round(lerp(40, 72, sale) + anda * 40), cx = Math.round(54 + anda * 40);
  R.actor(EL.ninoPirataCS, nx, 160, t, { dir: t > murio && t < canton - 0.2 ? -1 : 1, anda: (sale > 0 && sale < 1) || (anda > 0 && anda < 1), sonrisa: sale >= 1 && t < murio, salto: sale > 0.7 && sale < 1 ? 1 : 0 });
  R.actor(EL.chingCS, cx, 160, t, { dir: 1, sostiene: sale > 0.85 ? [nx + 2, 152] : undefined, sonrisa: sale > 0.6 && t < murio, triste: t > murio && t < canton, anda: anda > 0 && anda < 1 });
  T.despuesDelante(R, t, { encuadre: 'casa', camara: 'cerca', hora: 'atardecer' });
};
const p3 = (t) => {
  T.despues(R, t, { encuadre: 'juego', camara: 'general' });
  // ella, anciana, en la mesa elevada del fondo: cuenta fichas hasta «peacefully», y entonces se queda quieta y sonríe
  const cuenta = t < paz;
  R.actor(EL.chingMayorCS, 153, 110, t, { dir: 1, sostiene: cuenta ? [170 + Math.round(Math.sin(t * 6) * 3), 99] : undefined, sonrisa: t > juego - 0.3, habla: false });
  // los jugadores tras las mesas; en «gambling» el de los dados gana y el de al lado se enfada
  const gana = t > juego && t < juego + 1.6;
  R.actor(EL.pescadorCS, 58, 156, t, { dir: 1, habla: Math.sin(t * 5) > 0.3 });
  R.actor(EL.mercader2CS, 90, 156, t, { dir: -1, dedo: t > juego + 1.5 && t < paz });
  R.actor(EL.mercaderCantonCS, 216, 156, t, { dir: 1, enfado: gana });
  R.actor(EL.campesinoCS, 250, 156, t, { dir: -1, brazos: gana, sonrisa: t > juego, salto: gana && Math.floor(t * 6) % 2 ? 2 : 0 });
  // la moza cruza el pasillo con el té
  const m = tramo(t, P3 + 0.6, P3 + 4.6), mx = Math.round(lerp(122, 190, m));
  const mo = R.actor(EL.cocineraCS, mx, 168, t, { dir: 1, anda: m > 0 && m < 1, sostiene: [mx + 17, 156] });
  T.c_gagCS(R, mo.mano[0] + 2, mo.mano[1] + 2, t, { tipo: 'te' });
  T.despuesDelante(R, t, { encuadre: 'juego', camara: 'general' });
  // en «peacefully» la luz se vuelve cálida y quieta
  const c = tramo(t, paz, paz + 1.2); if (c > 0) T.tinte(R, 22, 179, [255, 190, 110], 0.16 * c);
};
const p4 = (t) => {
  const fichas = lerp(0.5, 1, tramo(t, P4 + 0.3, logro));
  T.despues(R, t, { encuadre: 'juego', camara: 'cerca', fichas });
  // la moneda del biombo brilla en «managed»
  const b = tramo(t, logro - 0.1, logro + 0.6); if (b > 0 && b < 1) { const r = Math.round(2 + Math.sin(b * Math.PI) * 6); R.linea(153 - r, 62, 153 + r, 62, T.C.doradoL); R.linea(153, 62 - r, 153, 62 + r, T.C.doradoL); R.pset(153, 62, T.C.blanco); }
  // el humo del incensario sube por delante del biombo y se va con la corriente hacia la derecha
  for (let k = 0; k < 3; k++) for (let j = 0; j < 46; j++) {
    const u = ((t * 0.22 + k / 3) % 1), y = Math.round(146 - j * 2 - u * 10); if (y < 30) continue;
    const x = Math.round(112 + Math.sin(j * 0.21 + t * 1.3 + k * 2) * (3 + j * 0.25) + j * j * 0.012 + k * 3);
    if ((j + k) % 3 !== 0) R.pset(x, y, j < 20 ? hex('#d8d0c8') : hex('#b8a8a0'));
  }
  // cuenta fichas hasta «history»; entonces coge la taza y la levanta hacia Atom en «managed»
  const cuenta = t < historia, brinda = t > historia;
  const ch = R.actor(EL.chingMayorCS, 154, 158, t, { dir: 1, sostiene: cuenta ? [178 + Math.round(Math.sin(t * 5) * 3), 150] : [172, Math.round(lerp(150, 140, tramo(t, historia, logro)))], sonrisa: t > sesenta });
  T.despuesDelante(R, t, { encuadre: 'juego', camara: 'cerca', fichas });
  if (brinda) { const [hx, hy] = ch.mano; R.rect(hx - 2, hy - 5, hx + 3, hy, T.C.k); R.rect(hx - 1, hy - 4, hx + 2, hy - 1, T.C.blanco); R.pset(hx, hy - 3, hex('#3a5aa8')); R.pset(hx + 1, hy - 2, hex('#3a5aa8'));
    for (let k = 0; k < 2; k++) { const v = (t * 0.8 + k * 0.5) % 1; R.pset(Math.round(hx + Math.sin(v * 6 + k) * 1.5), Math.round(hy - 7 - v * 6), hex('#e8e4e0')); } }
  // el incensario de bronce sobre el mostrador
  R.rect(108, 150, 116, 155, T.C.k); R.rect(109, 151, 115, 154, hex('#8a6a3a')); R.rect(109, 151, 115, 151, T.C.dorado); R.rect(107, 155, 117, 156, T.C.k);
  R.linea(112, 149, 112, 144, hex('#6a3a2a')); R.pset(112, 143, Math.sin(t * 9) > 0 ? T.C.fuego : T.C.farolL);
  // Atom entra por la derecha por el suelo libre y saluda en «managed»
  const a = tramo(t, P4 + 1.0, P4 + 2.4), ax = Math.round(lerp(330, 292, a));
  T.AT.atom(R, ax, 172, t, { pose: a > 0 && a < 1 ? 'camina' : t > logro - 0.3 ? 'saluda' : 'quieto', dir: -1, cara: t > historia - 0.5 ? 'sonrisa' : 'normal' });
};
const efectos = [[mar - 0.6, 'ola'], [zb + 0.1, 'burbujas'], [hijo + 0.2, 'pasos'], [murio + 0.1, 'interruptor'], [juego + 0.1, 'palmada'], [paz + 0.1, 'campana'], [P4 + 1.1, 'pasos'], [logro, 'brillo']];
const año = (t) => t < P3 ? 1822 : Math.round(lerp(1822, 1844, tramo(t, P3 + 0.4, anyo)));
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { cartela: '1822', efectos, año });
'''))

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['cs-leyenda'] = ('Leyenda', '''// CS-LEYENDA (frase 26), cartela «1935». Cuatro planos:
// 1. «And then the legend grew… the Argentine writer Jorge Luis Borges»: la mesa de la biblioteca de Buenos Aires de
//    cerca; Borges entra con su bastón, se pone a la mesa y en «writer» empieza a escribir en el cuaderno del junco;
//    Atom, luciérnaga, baja de la ventana a la lupa y mira.
// 2. «told her story in The Widow Ching, Pirate»: el cuento, como en sueños, en tinta sepia: el mar en la niebla y los
//    tres juncos que salen uno tras otro en «told», «Widow» y «Pirate»; Atom, luciérnaga, se asusta con cada uno.
// 3. «and with the legend the numbers were repeated and grew»: Lantau de noche; la fila de siluetas sale y se alarga
//    deprisa; Atom, en las rocas, las va señalando y en «grew» se marea.
// 4. «Some say she commanded 1,800 ships and 80,000 pirates»: la biblioteca entera; del cuaderno sale el humo rojo y los
//    juncos de humo crecen hasta llenar la sala; Borges levanta la vista en «commanded» y en «pirates» da un paso atrás.''', _f('cs-leyenda', r'''
const L = (f) => en('borges', f);
const P2 = L(@6.70), P3 = L(@10.90), P4 = L(@14.52);
const crece = L(@2.20), escritor = L(@5.18), borges = L(@6.16);
const viuda = L(@8.68), pirata = L(@9.80), repite = L(@12.72), crecio = L(@13.56);
const manda = L(@15.40), barcos = L(@16.72), piratas = L(@18.84);
// Atom luciérnaga mareado: unas estrellitas que giran alrededor
const mareo = (x, y, t) => { for (let k = 0; k < 3; k++) { const a = t * 6 + k * 2.1, X = Math.round(x + Math.cos(a) * 9), Y = Math.round(y - 9 + Math.sin(a) * 3); R.pset(X, Y, T.C.doradoL); R.pset(X - 1, Y, T.C.dorado); R.pset(X + 1, Y, T.C.dorado); R.pset(X, Y - 1, T.C.dorado); R.pset(X, Y + 1, T.C.dorado); } };
const p1 = (t) => {
  const r = T.biblioteca(R, t, { encuadre: 'sala', camara: 'cerca' });
  // Borges entra con el bastón y se pone a escribir en «writer»
  const e = tramo(t, 1.5, crece + 1.6), bx = Math.round(lerp(-12, 124, e)), escribe = t > escritor;
  R.actor(EL.borgesCS, bx, 164, t, { dir: 1, anda: e > 0 && e < 1, sostiene: escribe ? [148 + Math.round(Math.sin(t * 7) * 2) + Math.round(tramo(t, escritor, P2) * 6), 147 + (Math.sin(t * 13) > 0 ? 1 : 0)] : undefined, habla: false });
  T.bibliotecaDelante(R, t, { encuadre: 'sala', camara: 'cerca' });
  // Atom luciérnaga: baja de la ventana a la lupa y mira el cuaderno
  const a = tramo(t, crece, borges - 0.3);
  T.AT.luciernaga(R, Math.round(lerp(238, 214, a)), Math.round(lerp(58, 128, a) + Math.sin(t * 3) * 2), t, { dir: -1, cara: t > borges ? 'sorpresa' : 'normal', brillo: 0.6 });
};
const p2 = (t) => {
  const u = t < viuda ? lerp(0, 0.36, tramo(t, P2, viuda)) : t < pirata ? lerp(0.36, 0.7, tramo(t, viuda, pirata)) : lerp(0.7, 1, tramo(t, pirata, P3 - 0.4));
  T.barcoIngles(R, t, { encuadre: 'niebla', juncos: u, sombra: 0 });
  T.barcoInglesDelante(R, t, { encuadre: 'niebla' });
  T.tinte(R, 22, 179, [170, 120, 70], 0.22);   // la tinta sepia del cuento
  // Atom luciérnaga en medio de la niebla: se vuelve hacia cada junco que sale, con un «!»
  const golpes = [P2 + 0.1, viuda, pirata], ult = golpes.filter((g) => t > g).length - 1;
  const hacia = [-1, 1, 1][Math.max(0, ult)], sx = ult >= 0 && t - golpes[ult] < 0.5 ? -hacia * 6 * (1 - (t - golpes[ult]) / 0.5) : 0;
  const ax = Math.round(160 + sx + Math.sin(t * 1.3) * 4), ay = Math.round(126 + Math.sin(t * 2.1) * 3);
  T.AT.luciernaga(R, ax, ay, t, { dir: hacia, cara: 'sorpresa', brillo: 0.7 });
  if (ult >= 0 && t - golpes[ult] < 0.7) R.icono('!', ax - 3, ay - 20, T.C.fuegoL, T.C.k);
};
const p3 = (t) => {
  const salen = Math.min(1, tramo(t, P3 - 0.2, crecio + 0.3) * 1.05);
  T.lantau(R, t, { encuadre: 'noche', camara: 'general', salen, fuego: 0, viento: 0.6 });
  // los farolillos de popa de la fila, que salen por la boca y se alargan hacia abajo a la izquierda: cada vez más
  const ruta = [[176, 101], [156, 112], [110, 130], [40, 160], [-20, 186]];
  const enRuta = (p) => { const q = Math.max(0, Math.min(0.999, p)) * (ruta.length - 1), i = Math.floor(q), f = q - i; return [lerp(ruta[i][0], ruta[i + 1][0], f), lerp(ruta[i][1], ruta[i + 1][1], f)]; };
  for (let i = 0; i < 18; i++) {
    const p = salen * 1.9 - i * 0.1; if (p <= 0 || p >= 1) continue;
    const [x, y] = enRuta(p), s = 0.4 + p * 1.6, X = Math.round(x), Y = Math.round(y - 6 * s);
    T.c_junco(R, X + Math.round(6 * s), Math.round(y), t, { escala: 0.07 + 0.2 * p, dir: -1, luz: 'noche', faroles: true, gente: false, k: i, lejos: 0.3 * (1 - p) });
    R.halo?.(X, Y, Math.round(3 + 3 * s), [T.C.fuego, T.C.farolL], 0.35);
    R.pset(X, Y, T.C.farolL); if (s > 1) { R.pset(X, Y + 1, T.C.farol); R.pset(X + 1, Y, T.C.fuego); }
    for (let k = 1; k <= Math.round(2 + 3 * s); k += 2) R.pset(X, Y + 4 + k, T.C.fuego);   // su reflejo en el agua
  }
  T.lantauDelante(R, t, { encuadre: 'noche', camara: 'general' });
  // Atom en las rocas: señala la fila uno a uno, cada vez más deprisa, y en «grew» se marea
  const mar = t > crecio;
  const ax = 294 + (mar ? Math.round(Math.sin(t * 8) * 2) : 0);
  T.AT.atom(R, ax, 168, t, { pose: mar ? 'quieto' : 'senala', dir: -1, cara: mar ? 'sorpresa' : 'normal' });
  if (mar) { mareo(ax, 152, t); R.icono('?', ax - 3, 126, T.C.blanco, T.C.k); }
};
const p4 = (t) => {
  const flota = tramo(t, P4 + 0.1, piratas + 0.6);
  const r = T.biblioteca(R, t, { encuadre: 'sala', camara: 'general', flota });
  // Borges escribe hasta «commanded», levanta la vista y en «pirates» da un paso atrás
  const atras = tramo(t, piratas - 0.3, piratas + 0.5), bx = Math.round(lerp(r.escritor[0], r.escritor[0] - 16, atras)), escribe = t < manda;
  R.actor(EL.borgesCS, bx, r.escritor[1], t, { dir: 1, sostiene: escribe ? [r.cuaderno[0] - 6 + Math.round(Math.sin(t * 7) * 2), r.cuaderno[1] - 1] : undefined, sorpresa: t > manda && t < piratas + 0.8, anda: atras > 0 && atras < 1, salto: t > barcos && t < barcos + 0.25 ? 1 : 0 });
  T.bibliotecaDelante(R, t, { encuadre: 'sala', camara: 'general' });
};
const efectos = [[1.7, 'pasos'], [escritor + 0.1, 'lapiz'], [P2 + 0.2, 'viento'], [viuda, 'ola'], [pirata, 'ola'], [repite, 'rafaga'], [crecio + 0.1, 'boing'], [P4 + 0.4, 'whoosh'], [barcos, 'brillo'], [piratas, 'whoosh']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { cartela: '1935', efectos, año: 1935 });
'''))

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['cs-cifras'] = ('Cifras', '''// CS-CIFRAS (frase 27), la pausa de las cifras: se cuentan viendo barcos y botes, sin números. Tres planos:
// 1. «And notice this, because those numbers come from the English prisoner»: el estudio; Atom entra con el catalejo,
//    mira la carta de la mesa y en «English prisoner» se vuelve a la pizarra, donde aparece a tiza un bicornio.
// 2. «who counted rowboats as ships and added up every colored fleet. Not just the red flag»: la carta; Glasspoole,
//    de pie en el mar, cuenta con el dedo una fila de juncos rojos; en «rowboats» se suman botecitos a la fila, en
//    «colored fleet» las fichas de todos los colores se apilan detrás; en «Not just» Atom entra y barre los botes y
//    las fichas de colores se van: queda la fila roja, que brilla en «red flag».
// 3. «but every source agrees it was the largest pirate force of its time, and that she was running it»: la mesa del
//    estudio de cerca; la fila roja, corta, sigue siendo la mayor de la mesa al lado de dos filitas de otras bandas;
//    Atom (a escala 2) abre los brazos en «largest», trae la ficha capitana y la pone en el centro en «running it»,
//    donde se ilumina bajo la lámpara.''', _f('cs-cifras', r'''
const K = (f) => en('fijate', f);
const P2 = K(@4.30), P3 = K(@11.24);
const cifras = K(@1.98), ingles = K(@3.06);
const botes = K(@4.82), barcos = K(@5.66), colores = K(@7.56), flota = K(@7.90), noSolo = K(@9.32), roja = K(@10.18);
const mayor = K(@13.22), fuerza = K(@14.04), ella = K(@16.24), lleva = K(@16.64);
// el bicornio a tiza en la pizarra (se dibuja con u 0–1)
const bicornio = (cx, cy, u, col) => {
  const pts = []; for (let i = 0; i <= 50; i++) { const a = Math.PI * i / 50; pts.push([cx - Math.cos(a) * 26, cy - Math.sin(a) * 14]); }
  const n = Math.floor(pts.length * Math.min(1, u * 1.4));
  for (let i = 1; i < n; i++) for (const d of [0, 1]) R.linea(Math.round(pts[i - 1][0]), Math.round(pts[i - 1][1]) + d, Math.round(pts[i][0]), Math.round(pts[i][1]) + d, col);
  if (u > 0.7) { const v = (u - 0.7) / 0.3; for (const d of [0, 1]) R.linea(cx - 26, cy + d, Math.round(cx - 26 + 52 * v), cy + d, col); }
  if (u > 0.95) { R.disco(cx + 9, cy - 6, 3, col); for (const d of [0, 1]) { R.linea(cx - 26, cy + d, cx - 31, cy - 5 + d, col); R.linea(cx + 26, cy + d, cx + 31, cy - 5 + d, col); } }
};
const p1 = (t) => {
  const tiza = tramo(t, ingles - 0.1, ingles + 0.9);
  const g = T.estudio(R, t, { encuadre: 'estudio', camara: 'general', pizarra: (R2, t2, r) => { if (tiza > 0) bicornio(Math.round((r[0] + r[2]) / 2), Math.round((r[1] + r[3]) / 2) + 4, tiza, T.C.blanco); } });
  // Atom entra con el catalejo, lo levanta en «numbers» y en «English prisoner» se vuelve a la pizarra y la señala
  const e = tramo(t, 0.1, 1.5), ax = Math.round(lerp(-14, 150, e)), pizarra = t > ingles - 0.4;
  const a = T.AT.atom(R, ax, g.suelo ?? 160, t, { pose: e < 1 ? 'camina' : pizarra ? 'senala' : 'sostiene', dir: pizarra ? -1 : 1, cara: pizarra ? 'sorpresa' : 'normal' });
  if (!pizarra) { const ext = tramo(t, cifras - 0.5, cifras); T.c_gagCS(R, a.mano[0] + 4, a.mano[1] - 2, t, { tipo: 'catalejo', angulo: -0.25, dir: 1, extiende: 0.3 + 0.7 * ext }); }
  T.estudioDelante(R, t, { encuadre: 'estudio', camara: 'general' });
};
// la fila del mar de la carta: juncos rojos grandes, los botes y las fichas de colores
const FILA = [130, 152, 174, 196];
const BOTES = [220, 238, 256, 274];
const COLS = [['negra', 168], ['blanca', 188], ['verde', 208], ['azul', 228], ['amarilla', 248]];
const p2 = (t) => {
  const r = T.carta(R, t, { camara: 'general' });
  const barre = tramo(t, noSolo, noSolo + 0.9), vanse = tramo(t, noSolo + 0.3, roja);
  // las fichas de colores, detrás: llegan en «colored fleet» y se van en «Not just» hacia su costa
  COLS.forEach(([c, x], i) => {
    const llega = tramo(t, colores - 0.4 + i * 0.12, colores + 0.1 + i * 0.12);
    if (llega <= 0 || vanse >= 1) return;
    const y = Math.round(lerp(96, 138, llega) - vanse * 46), xx = Math.round(lerp(x - 20 + i * 6, x, llega));
    T.c_ficha(R, xx, y, t, { color: c, escala: 0.9, salto: llega < 1 ? 1 - llega : 0 });
  });
  // la fila de juncos rojos grandes
  FILA.forEach((x, i) => T.c_ficha(R, x, 152, t, { color: 'roja', escala: 1.25, brillo: t > roja && t < roja + 0.9 ? 1 - (t - roja) / 0.9 : 0 }));
  // los botes que se suman a la fila en «rowboats» y que Atom barre hacia abajo en «Not just»
  BOTES.forEach((x, i) => {
    const sube = tramo(t, botes - 0.2 + i * 0.22, botes + 0.2 + i * 0.22); if (sube <= 0) return;
    const fuera = tramo(t, noSolo + 0.1 + i * 0.08, noSolo + 0.7 + i * 0.08); if (fuera >= 1) return;
    T.c_sampan(R, Math.round(x + fuera * 10), Math.round(lerp(176, 152, sube) + fuera * 30), t, { escala: 0.45, dir: -1, farol: false });
  });
  // Glasspoole, de pie en el mar de la carta, cuenta con el dedo
  const gx = 96;
  R.actor(EL.glasspooleCS, gx, 158, t, { dir: 1, dedo: t < noSolo && Math.floor(t * 3) % 2 === 0, habla: t < noSolo && Math.sin(t * 7) > 0, sorpresa: t > noSolo + 0.2 && t < roja + 0.6 });
  // Atom entra por la derecha y barre los botes con el brazo
  const a = tramo(t, noSolo - 0.9, noSolo), ax = Math.round(lerp(330, 286 - barre * 8, a));
  T.AT.atom(R, ax, 166, t, { pose: a < 1 ? 'camina' : barre > 0 && barre < 1 ? 'brazos' : 'senala', dir: -1, cara: t > roja ? 'sonrisa' : 'normal' });
  T.cartaDelante(R, t, { camara: 'general' });
};
const p3 = (t) => {
  const g = T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' });
  const m = g.mesa ?? [60, 60, 260, 150], y0 = m[3] ?? 150, cxm = Math.round((m[0] + m[2]) / 2);
  // la fila roja delante
  const xs = [-72, -48, -24, 24, 48, 72];
  xs.forEach((dx, i) => T.c_ficha(R, cxm + dx, y0, t, { color: 'roja', escala: 1.6, brillo: t > mayor && t < mayor + 0.6 ? 1 : 0 }));
  // la ficha capitana: Atom la trae desde la izquierda y la pone en el centro en «running it»
  const trae = tramo(t, fuerza + 0.4, lleva), puesta = t >= lleva;
  const ax = Math.round(lerp(m[0] + 18, cxm - 22, trae));
  const a = T.AT.atom(R, ax, y0 + 8, t, { s: 2, pose: t > mayor - 0.2 && t < mayor + 1.2 ? 'brazos' : puesta ? 'saluda' : 'sostiene', dir: 1, cara: t > mayor - 0.2 ? 'sonrisa' : 'normal', habla: t < fuerza ? 0.5 : 0 });
  const luz = tramo(t, lleva, lleva + 0.6);
  if (puesta) { R.halo?.(cxm, y0 - 14, 22, [T.C.farolL, T.C.dorado], 0.6 * luz); T.c_ficha(R, cxm, y0, t, { color: 'roja', escala: 2.2, brillo: luz < 1 ? luz : 0.4 + 0.3 * Math.sin(t * 4) }); }
  else if (!(t > mayor - 0.2 && t < mayor + 1.2)) T.c_ficha(R, Math.round(a.mano[0] + 4), Math.round(a.mano[1] + 10), t, { color: 'roja', escala: 2.2, salto: 0 });
};
const efectos = [[0.4, 'pasos'], [cifras - 0.3, 'whoosh'], [ingles, 'lapiz'], [botes, 'pop'], [colores, 'golpecito'], [noSolo + 0.1, 'whoosh'], [roja, 'brillo'], [mayor, 'pop'], [lleva, 'toc'], [lleva + 0.2, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3]], { efectos, año: 1809 });
'''))
