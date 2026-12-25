import re

E = {}

# Las marcas reales de la voz (atomo/plato/escenas/marcas-ep56.json): cada palabra se escribe @marca:segundo@ (tiempo de
# escena de linea.json) y aquí se pasa a en('marca', fracción).
MK = {'agentes': (1.5, 18.181), 'aaro': (18.581, 36.726), 'colorado': (37.126, 56.695), 'fijate': (0.2, 20.851)}


def marcas(src):
    def f(m):
        k, s = m.group(1), float(m.group(2))
        a, b = MK[k]
        return f"en('{k}', {(s - a) / (b - a):.4f})"
    return re.sub(r'@(\w+):([\d.]+)@', f, src)


# Lo común a las dos escenas: trama de Bayer, degradado tramado, nubes de tres tonos, estrellas.
COMUN = r'''
const K = hex, AT = T.AT;
const ease = (u) => u * u * (3 - 2 * u);
const h01 = (k) => { const s = Math.sin(k * 127.1 + 11.3) * 43758.5453; return s - Math.floor(s); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const tr = (x, y, f) => (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16 < f;
// degradado tramado por bandas: stops [[y, color], …] (los colores ya con hex)
const degradado = (R, y0, y1, st, x0 = 0, x1 = 319) => {
  for (let y = y0; y <= y1; y++) { let i = 0; while (i < st.length - 2 && y > st[i + 1][0]) i++;
    const [ya, ca] = st[i], [yb, cb] = st[i + 1], f = Math.max(0, Math.min(1, (y - ya) / Math.max(1, yb - ya)));
    for (let x = x0; x <= x1; x++) R.pset(x, y, tr(x, y, f) ? cb : ca); } };
// una nube de tres tonos (sombra, cuerpo, filo de luz), con la base plana
const nube = (R, cx, cy, w, ton, sem) => {
  const n = Math.max(3, Math.round(w / 7));
  R.recorte([0, 0, 319, Math.round(cy + 2)]);
  for (let i = 0; i < n; i++) { const u = i / (n - 1), px = cx - w / 2 + u * w, r = (w / 5.5) * (0.55 + 0.6 * Math.sin(u * Math.PI)) * (0.8 + 0.4 * h01(sem + i)), py = cy - r * 0.25;
    R.disco(px, py, r, (x, y) => { const dy = (y - py) / r, dx = (x - px) / r; return dy > 0.3 ? ton[0] : (dy < -0.5 || (dy < -0.2 && dx < -0.3)) ? ton[2] : ((x * 3 + y * 5) % 13 === 0 ? ton[0] : ton[1]); }); }
  R.recorte(null);
};
// capa de nubes que se desplaza a v px/s (con la vuelta), fuera de la zona de Atom y de la barra del año
const capaNubes = (R, t, lista, v, ton) => { for (const [x0, y, w, s] of lista) { const x = ((x0 + t * v) % 420 + 420) % 420 - 50; nube(R, x, y, w, ton, s); } };
const estrellas = (R, t, n, y0, y1, col, sem = 3) => { for (let k = 0; k < n; k++) { const x = Math.floor(h01(k + sem) * 320), y = Math.floor(y0 + h01(k * 7 + sem) * (y1 - y0));
  if ((x > 274 && y < 48) || (x < 174 && y < 22)) continue; const tw = Math.sin(t * (1.5 + h01(k * 3) * 3) + k) > 0.6; R.pset(x, y, tw && k % 3 === 0 ? K('#ffffff') : col); if (tw && k % 5 === 0) { R.pset(x - 1, y, col); R.pset(x + 1, y, col); } } };
'''

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-desierto'] = ('Los agentes del desierto', '''// UF-DESIERTO (frases 15–17), 2023, cartela «2023». Nueve planos, cortados en la palabra inglesa que abre cada uno:
// 1. [cartela–«Six»] INSERTO: la mesa del archivo (pared de bloques, estante, corcho, reloj, flexo, taza que humea): Atom,
//    de pie sobre la mesa, abre la primera caja en «go back», saca la carpeta, la arrastra y la abre en «story»; dentro,
//    la foto del desierto al anochecer con la luz naranja; en «first box» la señala y la foto se enciende.
// 2. [«Six»–«orange»] E4 de noche (las dos lomas y el valle, sin líneas): seis agentes en tres equipos; los dos del valle
//    llegan en «Six federal agents»; en «three teams» cada equipo enciende su linterna; en «watched» aparece la luz
//    naranja, todos se vuelven hacia ella y los haces suben.
// 3. [«orange»–«Ahroh»] E1, el camino al anochecer: la luz suelta las rojas en «releasing smaller red ones», otra tanda
//    en «not just once» y otra en «several times»; una agente apunta en su cuaderno, otro señala y el tercero llama por
//    teléfono al otro equipo.
// 4. [«Ahroh»–«and more than half»] H1, la sala del AARO: un analista entra con la carpeta y la deja en la mesa en
//    «cases»; en «analyzed» la analista de detrás la abre y señala las fotos de la pared, que se marcan una a una.
// 5. [«and more than half»–«but»] INSERTO: el cielo del anochecer sobre las mesetas: un avión militar cruza y en «flares»
//    suelta bengalas que cuelgan de sus paracaídas, iguales que las luces naranjas; dos agentes las miran y uno señala.
// 6. [«but»–«That same year»] H2, la pantalla del AARO: las tarjetas de bengala tapan la mayoría de las luces; en
//    «unexplained» las que quedan se marcan con un aro y laten; la analista se encoge; el analista levanta el informe en
//    «the document itself» y en «plainly» sale el «?».
// 7. [«That same year»–«those videos»] F1, la calle de Colorado de noche: aparecen las luces sobre los tejados en
//    «Colorado»; un policía las señala en «police» y la otra levanta el móvil y graba en «filmed».
// 8. [«those videos»–«A phone's»] el depósito del archivo (fondo propio): una archivera mete el móvil en la caja del
//    carro en «sixth batch», cierra la tapa en «released» y pega la etiqueta amarilla del «!» en «warning»; al fondo, un
//    archivero sube una caja a la estantería desde la escalera.
// 9. [«A phone's»–fin] F2, la pantalla del móvil en las manos del policía: en «autofocus» el punto se emborrona en un
//    disco con hueco, y en «movement» da saltos de lado a lado; el compañero se rasca la cabeza en «far away».''', marcas(COMUN + r'''
const P2 = @agentes:7.64@, P3 = @agentes:12.12@, P4 = @aaro:18.581@, P5 = @aaro:24.34@, P6 = @aaro:30.40@,
  P7 = @colorado:37.13@, P8 = @colorado:43.65@, P9 = @colorado:50.33@;

// ── 1 · INSERTO: la mesa del archivo, Atom saca la carpeta de la primera caja ─────────────────────────────────────────
let BM = null;
const mesaArchivo = (R) => {
  if (BM) { R.copiar(BM); return; }
  BM = R.nuevo(); const prev = R.usar(BM);
  // pared de bloques de hormigón pintados, con juntas, poros y la luz cálida del flexo por la derecha
  for (let y = 0; y < 88; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor(y / 11), bx = (x + (fila % 2) * 13) % 26, by = y % 11, luz = Math.max(0, 1 - Math.hypot(x - 290, (y - 96) * 1.6) / 150);
    let c = h01(x * 31 + y * 17) < 0.07 ? K('#7a877e') : tr(x, y, luz * 0.9) ? K('#a6ae96') : K('#8e9a8e');
    if (by === 0 || bx === 0) c = K('#647068'); else if (by === 1 || bx === 1) c = K('#a2ae9e');
    R.pset(x, y, c);
  }
  // zócalo y sombra de la mesa contra la pared
  R.rect(0, 84, 319, 87, K('#4a524a')); R.rect(0, 84, 319, 84, K('#6a746a'));
  // estante con carpetas de anillas, una caja pequeña y un potus que cuelga
  R.rect(6, 45, 122, 47, K('#5a4a36')); R.rect(6, 45, 122, 45, K('#8a7452')); R.rect(10, 48, 12, 53, K('#3a3a3a')); R.rect(114, 48, 116, 53, K('#3a3a3a'));
  T.c_caja(R, 22, 44, 0, { escala: 1.1, tono: 2 });
  const lomos = ['#2a3a6a', '#8a2a2a', '#2a5a3a', '#6a5a2a', '#3a3a4a', '#2a3a6a', '#7a3a5a'];
  lomos.forEach((c, i) => { const x = 40 + i * 7, h = 15 + (i % 3); R.rect(x, 44 - h, x + 5, 44, K(c)); R.rect(x + 1, 44 - h + 3, x + 4, 44 - h + 6, K('#d8d0b8')); R.rect(x + 2, 40, x + 3, 41, K('#e0e0e0')); R.pset(x, 44 - h, K('#ffffff')); });
  R.poligono([[94, 44], [106, 44], [104, 36], [96, 36]], K('#b0603a')); R.rect(95, 35, 105, 36, K('#c87448'));
  for (let k = 0; k < 14; k++) { const a = k / 14, lx = Math.round(98 + Math.sin(a * 9) * 6 + (k % 2 ? 4 : -4)), ly = Math.round(34 + (k % 7) * 3 + (k > 6 ? 18 : 0)); R.disco(lx, Math.min(ly, 70), 2, k % 3 ? K('#3a8a3a') : K('#5aaa4a')); R.pset(lx, Math.min(ly, 70) - 1, K('#8ad06a')); }
  // corcho con fotos, recortes y un hilo rojo (nada de letras)
  R.rect(138, 22, 232, 72, K('#5a3a22')); R.rect(140, 24, 230, 70, K('#c0905a'));
  for (let y = 24; y <= 70; y++) for (let x = 140; x <= 230; x++) if (h01(x * 13 + y * 7) < 0.22) R.pset(x, y, h01(x + y * 3) < 0.5 ? K('#a8784a') : K('#d4a46a'));
  const fotos = [[146, 28, 18, 13, 0], [170, 32, 14, 18, 1], [192, 27, 20, 14, 2], [214, 34, 12, 16, 3], [150, 48, 16, 16, 4], [198, 48, 22, 15, 5]];
  for (const [x, y, w, h, k] of fotos) { R.rect(x + 1, y + 1, x + w + 1, y + h + 1, K('#6a4a2a')); R.rect(x, y, x + w, y + h, K('#eeeae0'));
    if (k % 2 === 0) { R.rect(x + 2, y + 2, x + w - 2, y + h - 3, K('#4a3a6a')); R.rect(x + 2, y + h - 6, x + w - 2, y + h - 3, K('#8a5a3a')); R.pset(x + Math.round(w / 2), y + 4, K('#ffa040')); }
    else for (let yy = y + 3; yy < y + h - 1; yy += 2) R.linea(x + 2, yy, x + w - 2 - ((yy * 3) % 4), yy, yy % 4 === 1 ? K('#141418') : K('#a0a0a0'));
    R.disco(x + Math.round(w / 2), y + 1, 1.2, k % 2 ? K('#d83a2a') : K('#2a6ad8')); }
  R.linea(156, 29, 177, 33, K('#c82a2a')); R.linea(177, 33, 202, 28, K('#c82a2a')); R.linea(202, 28, 209, 49, K('#c82a2a'));
  // la mesa de nogal: vetas, nudos y el canto
  for (let y = 88; y < 158; y++) for (let x = 0; x < 320; x++) {
    const v = Math.sin(x * 0.045 + Math.sin(y * 0.35 + x * 0.008) * 2.2 + y * 0.9), n = h01(x * 7 + y * 131);
    const luz = Math.max(0, 1 - Math.hypot(x - 268, (y - 132) * 2.2) / 120);
    let c = v > 0.82 ? K('#4a2c18') : v > 0.2 ? K('#6a4226') : K('#5c381e');
    if (n < 0.04) c = K('#3e2414'); if (tr(x, y, luz * 0.8) && v < 0.82) c = K('#8a5a32');
    if ((y - 88) % 23 === 0) c = K('#2e1a0e');
    R.pset(x, y, c);
  }
  for (const [nx, ny] of [[58, 150], [210, 98], [300, 146]]) { R.disco(nx, ny, 3, K('#3e2414')); R.disco(nx, ny, 1.5, K('#5c381e')); }
  R.rect(0, 157, 319, 159, K('#a0703e')); R.rect(0, 160, 319, 179, K('#3e2414'));
  for (let x = 0; x < 320; x++) for (let y = 160; y < 180; y++) if (h01(x * 3 + y * 29) < 0.12) R.pset(x, y, K('#4e301a'));
  R.rect(110, 166, 210, 176, K('#2e1a0e')); R.rect(111, 167, 209, 175, K('#4a2c18')); R.rect(150, 169, 170, 171, K('#c8a050')); R.rect(150, 169, 170, 169, K('#f0d080'));
  // grapadora, clips y lápices
  R.poligono([[14, 150], [44, 148], [46, 152], [14, 154]], K('#2a2e3a')); R.linea(14, 149, 44, 147, K('#6a7080')); R.rect(16, 152, 44, 154, K('#14161e'));
  R.linea(64, 152, 92, 146, K('#e8b828')); R.linea(64, 153, 92, 147, K('#b88818')); R.pset(93, 146, K('#2a2a2a')); R.linea(62, 153, 64, 152, K('#f0a0a0'));
  R.linea(100, 155, 124, 153, K('#3a6ad8')); R.linea(100, 156, 124, 154, K('#2a4aa8'));
  for (const [cx, cy] of [[132, 150], [138, 152], [252, 152]]) { R.linea(cx, cy, cx + 4, cy, K('#c8ccd4')); R.linea(cx, cy + 2, cx + 4, cy + 2, K('#c8ccd4')); R.pset(cx + 5, cy + 1, K('#c8ccd4')); R.pset(cx - 1, cy + 1, K('#c8ccd4')); }
  // el flexo de banquero (pantalla verde) y su charco de luz
  R.rect(276, 124, 304, 128, K('#8a6a2a')); R.rect(278, 123, 302, 123, K('#d8b060')); R.rect(289, 104, 291, 123, K('#a88838')); R.pset(289, 104, K('#f0d080'));
  R.poligono([[270, 104], [310, 104], [306, 96], [274, 96]], K('#1e6a3a')); R.linea(274, 96, 306, 96, K('#4aa86a')); R.linea(270, 104, 310, 104, K('#0e3a1e'));
  for (let x = 272; x <= 308; x++) R.pset(x, 105, tr(x, 105, 0.5) ? K('#fff2b0') : K('#e8c870'));
  // la taza de café
  R.rect(116, 134, 128, 148, K('#e8e4dc')); R.rect(116, 134, 118, 148, K('#c8c0b4')); R.rect(117, 134, 127, 135, K('#4a2a14')); R.rect(129, 138, 131, 144, K('#c8c0b4')); R.pset(130, 139, K('#e8e4dc')); R.rect(115, 149, 129, 149, K('#2e1a0e'));
  R.rect(119, 140, 125, 142, K('#2a5aa8'));
  R.usar(prev); R.copiar(BM);
};
const p1 = (t) => {
  mesaArchivo(R);
  // vida: el reloj con su segundero, el vapor de la taza, motas en la luz del flexo, el potus que se mece
  { const cx = 256, cy = 54; R.disco(cx, cy, 10, K('#2a2a2a')); R.disco(cx, cy, 9, K('#f0ece0')); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(a) * 7), Math.round(cy + Math.sin(a) * 7), K('#3a3a3a')); }
    const s = (t * Math.PI * 2) / 60 - Math.PI / 2, m = 0.7; R.linea(cx, cy, Math.round(cx + Math.cos(m) * 5), Math.round(cy + Math.sin(m) * 5), K('#1a1a1a')); R.linea(cx, cy, cx - 1, cy - 4, K('#1a1a1a')); R.linea(cx, cy, Math.round(cx + Math.cos(s) * 7), Math.round(cy + Math.sin(s) * 7), K('#c82a2a')); }
  for (let k = 0; k < 6; k++) { const f = (t * 0.5 + k / 6) % 1, x = 122 + Math.sin(t * 2 + k * 1.7) * 3 * f, y = 132 - f * 24; if (f < 0.85) R.pset(Math.round(x), Math.round(y), f < 0.5 ? K('#f0f0f0') : K('#c8c8c0')); }
  for (let k = 0; k < 10; k++) { const x = 262 + ((k * 23 + t * 3 * (k % 3 + 1)) % 46), y = 108 + ((k * 13 + Math.sin(t + k) * 4 + t * 2) % 30); R.pset(Math.round(x), Math.round(y), K('#fff2c0')); }
  // la caja y la carpeta, y Atom que las mueve
  const abre = ease(tramo(t, @agentes:1.6@, @agentes:2.4@));
  const sube = ease(tramo(t, @agentes:2.6@, @agentes:3.2@)), lleva = ease(tramo(t, @agentes:3.3@, @agentes:4.6@)), abierta = t > @agentes:5.0@;
  T.c_caja(R, 70, 142, t, { escala: 4, abre, contenido: true, tono: 1 });
  // Atom: junto a la caja levanta la tapa, mete los brazos, saca la carpeta, la lleva a la derecha y la abre
  let ax = 120, pose = 'quieto', dir = -1, cara = 'sonrisa';
  if (t < @agentes:1.6@) { ax = Math.round(lerp(168, 120, ease(tramo(t, @agentes:0.4@, @agentes:1.5@)))); pose = t < @agentes:1.5@ ? 'camina' : 'quieto'; dir = -1; }
  else if (t < @agentes:2.5@) { pose = 'brazos'; }
  else if (t < @agentes:3.3@) { pose = 'sostiene'; }
  else if (t < @agentes:4.7@) { ax = Math.round(lerp(120, 262, lleva)); pose = lleva < 1 ? 'camina' : 'sostiene'; dir = 1; }
  else { ax = 262; dir = -1; pose = t > @agentes:6.0@ && t < @agentes:6.9@ ? 'senala' : t > @agentes:6.9@ ? 'saluda' : 'quieto'; cara = t > @agentes:6.0@ ? 'sorpresa' : 'sonrisa'; }
  // la carpeta: dentro de la caja hasta que sube; luego en las manos de Atom, delante de él; abierta en su sitio
  let fx = 70, fy = 104 - Math.round(sube * 20);
  if (t >= @agentes:3.3@) { fx = Math.round(lerp(70, 196, lleva)); fy = Math.round(lerp(84, 147, ease(tramo(t, @agentes:3.3@, @agentes:4.6@)))) - Math.round(Math.sin(lleva * Math.PI) * 10); }
  const ra0 = { mano: [ax - 10, 130] };
  if (sube > 0 && !abierta) T.c_carpeta(R, fx, fy, t, { escala: 4, semilla: 3 });
  const habla = t > @agentes:1.5@ && t < @agentes:3.0@ ? 0.5 + 0.5 * Math.sin(t * 14) : 0;
  if (abierta) {
    T.c_carpeta(R, 196, 147, t, { escala: 4.4, abierta: true, tachado: 0.7, semilla: 3 });
    // la foto del desierto, sujeta con un clip a la página derecha: el cielo del ocaso, la meseta y la luz naranja
    const X0 = 206, Y0 = 117, X1 = 240, Y1 = 141, brillo = tramo(t, @agentes:6.1@, @agentes:6.4@) * (1 - tramo(t, @agentes:7.2@, @agentes:7.6@));
    R.rect(X0 + 1, Y0 + 1, X1 + 1, Y1 + 1, K('#6a6050')); R.rect(X0, Y0, X1, Y1, K('#f4f0e6'));
    degradado(R, Y0 + 2, Y1 - 8, [[Y0 + 2, K('#3a2a5a')], [Y0 + 8, K('#7a3a6a')], [Y0 + 13, K('#d8683a')], [Y1 - 8, K('#f0a050')]], X0 + 2, X1 - 2);
    R.poligono([[X0 + 2, Y1 - 8], [X0 + 10, Y1 - 12], [X0 + 16, Y1 - 12], [X0 + 20, Y1 - 9], [X1 - 2, Y1 - 10], [X1 - 2, Y1 - 2], [X0 + 2, Y1 - 2]], K('#3a2232'));
    R.rect(X0 + 2, Y1 - 4, X1 - 2, Y1 - 2, K('#5a3a2a'));
    const ox = X0 + 22, oy = Y0 + 7, lat = 0.6 + 0.4 * Math.sin(t * 5);
    if (brillo > 0) R.halo(ox, oy, 4 + brillo * 7, [K('#ff8a2a'), K('#ffd27a')], 1 + brillo);
    R.disco(ox, oy, 1.6 + brillo * 0.8, K('#ffd27a')); R.pset(ox, oy, K('#ffffff')); if (lat > 0.7) { R.pset(ox - 2, oy, K('#ff8a2a')); R.pset(ox + 2, oy, K('#ff8a2a')); }
    R.pset(ox - 5, oy + 4, K('#ff3a2a')); R.pset(ox + 4, oy + 5, K('#ff3a2a')); R.pset(ox - 1, oy + 6, K('#ff3a2a'));
    R.rect(X0 + 8, Y0 - 3, X0 + 9, Y0 + 4, K('#c8ccd4')); R.rect(X0 + 11, Y0 - 3, X0 + 12, Y0 + 2, K('#c8ccd4')); R.linea(X0 + 8, Y0 - 3, X0 + 12, Y0 - 3, K('#e8ecf4'));
  }
  const ra = AT.atom(R, ax, 150, t, { s: 1.6, dir, pose, cara, habla });
  if (pose === 'senala' && Math.floor(t * 6) % 2 === 0) R.icono('!', ax - 6, 104, K('#ffe070'), K('#1a1020'), 1);
};

// ── 2 · E4 de noche: tres equipos en tres sitios (la loma de la cámara, el valle y la loma del radar) ────────────────────
const p2 = (t) => {
  const mira = @agentes:11.76@, luz = ease(tramo(t, mira - 0.5, mira + 0.3));
  const o = { encuadre: 'sensores', camara: 'general', hora: 'noche', orbe: luz };
  const r = T.desierto(R, t, o);
  const LX = 170, LY = 50;
  // los seis agentes: dos en la loma de la izquierda, dos que llegan al valle en «Six», dos en la loma de la derecha;
  // cada equipo enciende su linterna en «three teams» y en «watched» todos miran a la luz
  const pk = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, K(v)]));
  const var1 = pk({ H: '#1c1424', h: '#3a3046', C: '#4a3a26', W: '#5a4a30', J: '#4a3a26', j: '#5a4a30' }), var2 = pk({ H: '#c8a060', h: '#e0c080', C: '#2a4a2a', W: '#3a5a3a' }), var3 = pk({ H: '#8a3a1a', h: '#a85a28', C: '#5a5a64', W: '#6a6a76', o: '#3a3a44' });
  const equipo = [
    [EL.agente3UF, 22, 132, 0, null, @agentes:9.40@], [EL.agente1UF, 38, 132, 0, var1, null],
    [EL.agente2UF, 128, 156, 1, null, @agentes:9.64@], [EL.agente1UF, 176, 156, 1, null, null],
    [EL.agente3UF, 226, 126, 0, var2, null], [EL.agente2UF, 241, 126, 0, var3, @agentes:9.9@],
  ];
  equipo.forEach(([def, xf, suelo, llega, pal, linterna], i) => {
    const u = llega ? ease(tramo(t, P2 + 0.05 + (i % 2) * 0.3, P2 + 1.4 + (i % 2) * 0.3)) : 1, x = Math.round(llega ? lerp(xf - 40, xf, u) : xf);
    const mirando = t > mira - 0.1, dir = mirando ? (x < LX ? 1 : -1) : (llega && u < 1 ? 1 : (i % 2 ? -1 : 1));
    const op = { dir, anda: u > 0 && u < 1, pal: pal || undefined, sorpresa: mirando && (i === 1 || i === 4) && t < mira + 0.9, habla: !mirando && i % 2 === 1 && t > @agentes:10.0@ && Math.sin(t * 12) > 0 };
    if (linterna && t > linterna) op.sostiene = [x + (dir > 0 ? 13 : 2), suelo - 14];
    if (mirando && i === 3) op.dedo = true;
    if (llega && u <= 0) return;
    const ra = R.actor(def, x, suelo, t, op);
    if (op.sostiene) { const [hx, hy] = ra.mano; R.rect(hx - 1, hy - 1, hx + 1, hy, K('#2a2a30'));
      // el haz de la linterna: barre el suelo y, en «watched», sube hacia la luz
      const ang = mirando ? Math.atan2(LY - hy, LX - hx) : (dir > 0 ? 0.35 : Math.PI - 0.35) + Math.sin(t * 1.4 + i) * 0.25;
      for (let d = 2; d < 30; d++) { const px = Math.round(hx + Math.cos(ang) * d), py = Math.round(hy + Math.sin(ang) * d); if (px > 272 && py < 48) break; if (d % 2 === 0 || d < 8) R.pset(px, py, d < 10 ? K('#fff2a0') : d < 20 ? K('#c8c090') : K('#7a7a6a')); }
      R.pset(hx + (dir > 0 ? 1 : -1), hy, K('#ffffe0')); }
  });
  T.desiertoDelante(R, t, o);
};

// ── 3 · E1: el camino al anochecer; la luz suelta las rojas una y otra vez ──────────────────────────────────────────────
const p3 = (t) => {
  const tandas = [@agentes:13.72@, @agentes:16.0@, @agentes:17.1@];
  let k = 0; for (let i = 0; i < 3; i++) if (t >= tandas[i] - 0.05) k = i;
  const rojas = t < tandas[0] - 0.05 ? 0 : tramo(t, tandas[k], tandas[k] + (k === 2 ? 1.9 : 2.3));
  const o = { encuadre: 'colinas', camara: 'general', orbe: 1, rojas, tanda: k + 3 };
  const r = T.desierto(R, t, o);
  // la agente del cuaderno, el que señala y el que llama al otro equipo (la luz está arriba, en x 200)
  const apunta = t > @agentes:14.6@;
  const a1 = R.actor(EL.agente3UF, 112, r.suelo, t, { dir: 1, sostiene: [128, 140], sorpresa: t > @agentes:13.8@ && t < @agentes:14.5@ });
  { const [hx, hy] = a1.mano; R.rect(hx - 1, hy - 4, hx + 4, hy + 2, K('#f0ead8')); R.rect(hx + 4, hy - 4, hx + 4, hy + 2, K('#8a2a2a'));
    for (let yy = hy - 3; yy <= hy + 1; yy += 2) R.linea(hx, yy, hx + 3, yy, K('#9aa0b0'));
    if (apunta) { const pz = Math.round(Math.sin(t * 9) * 2); R.linea(hx + 1 + pz, hy - 1, hx - 2 + pz, hy - 5, K('#e8b828')); R.pset(hx + 1 + pz, hy, K('#2a2a2a')); } }
  R.actor(EL.agente1UF, 156, r.suelo, t, { dir: 1, dedo: t > @agentes:14.3@ && t < @agentes:16.9@, sorpresa: t > @agentes:16.0@ && t < @agentes:16.8@, habla: t > @agentes:15.4@ && t < @agentes:16.0@ && Math.sin(t * 13) > 0 });
  const llama = t > @agentes:16.9@;
  const a3 = R.actor(EL.agente2UF, 236, r.suelo, t, { dir: -1, sostiene: llama ? [240, 134] : false, habla: llama && Math.sin(t * 11) > 0, enfado: llama });
  if (llama) { const [hx, hy] = a3.mano; R.rect(hx - 1, hy - 4, hx + 1, hy + 1, K('#14161e')); R.pset(hx, hy - 3, K('#5a8ad8')); if (Math.floor(t * 4) % 2) R.icono('!', hx + 3, hy - 16, K('#ffe070'), K('#1a1020'), 1); }
  T.desiertoDelante(R, t, o);
};

// ── 4 · H1: la sala del AARO, la carpeta llega a la mesa ───────────────────────────────────────────────────────────────
const p4 = (t) => {
  const r = T.analisis(R, t, { camara: 'general' });
  const deja = @aaro:21.74@, abre = @aaro:22.8@;
  // la analista de detrás de la mesa: espera, abre la carpeta y señala la pared
  R.actor(EL.analistaAaro2UF, 176, 143, t, { dir: t > abre ? -1 : -1, dedo: t > abre + 0.3, habla: t > abre && t < abre + 1.2 && Math.sin(t * 12) > 0, sonrisa: t > deja && t < abre });
  T.analisisDelante(R, t, { camara: 'general', mesa: true });
  // la carpeta: en la mano del analista, sobre la mesa desde «cases», abierta desde «analyzed»
  const u = ease(tramo(t, P4 + 0.15, deja - 0.35)), x = Math.round(lerp(-14, 126, u));
  if (t > deja) T.c_carpeta(R, 152, 131, t, { escala: t > abre ? 1.2 : 1.4, abierta: t > abre, tachado: 0.5, semilla: 6 });
  const ra = R.actor(EL.analistaAaroUF, x, r.suelo, t, { dir: 1, anda: u > 0 && u < 1, sostiene: t < deja ? [x + 14, 132] : false, sonrisa: t > deja + 0.2, habla: t > deja + 0.3 && t < abre && Math.sin(t * 11) > 0 });
  if (t < deja) { const [hx, hy] = ra.mano; T.c_carpeta(R, hx + 3, hy + 3, t, { escala: 1, semilla: 6 }); }
  // en «analyzed» se marcan las fotos de la pared, una a una (un marco amarillo que parpadea)
  const fotos = (r.fotos || []).filter((f) => f[4] === false || f[4] === 0).slice(0, 4);
  fotos.forEach(([fx, fy, fw, fh], i) => { const t0 = abre + 0.4 + i * 0.35; if (t > t0 && Math.floor((t - t0) * 6) % 3 !== 2) { R.linea(fx - 2, fy - 2, fx + fw + 1, fy - 2, K('#ffe040')); R.linea(fx - 2, fy + fh + 1, fx + fw + 1, fy + fh + 1, K('#ffe040')); R.linea(fx - 2, fy - 2, fx - 2, fy + fh + 1, K('#ffe040')); R.linea(fx + fw + 1, fy - 2, fx + fw + 1, fy + fh + 1, K('#ffe040')); } });
};

// ── 5 · INSERTO: el cielo del anochecer, el avión y sus bengalas ────────────────────────────────────────────────────────
let BC = null;
const ocaso = (R) => {
  if (BC) { R.copiar(BC); return; }
  BC = R.nuevo(); const prev = R.usar(BC);
  degradado(R, 0, 122, [[0, K('#1e1a3e')], [22, K('#2e2452')], [44, K('#4a2e62')], [66, K('#7a3a6a')], [86, K('#b84e5e')], [102, K('#e07848')], [116, K('#f4a850')], [122, K('#fcd080')]]);
  // las mesas lejanas en dos capas
  const perfil = (y0, amp, sem, col, filo) => { for (let x = 0; x < 320; x++) { const m = Math.sin(x * 0.02 + sem) * amp + Math.sin(x * 0.07 + sem * 2) * amp * 0.4, mesa = (x > 40 + sem * 30 && x < 100 + sem * 30) || (x > 190 && x < 236 - sem * 10) ? -amp * 1.6 : 0, y = Math.round(y0 + m + mesa);
    for (let yy = y; yy <= 140; yy++) R.pset(x, yy, yy === y ? filo : col); } };
  perfil(114, 3, 1.2, K('#7a4a6a'), K('#c87a6a'));
  perfil(124, 4, 0.4, K('#4a2a4a'), K('#a85a5a'));
  // el desierto de delante: arena tramada, matas y piedras, la valla
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h01(x * 17 + y * 3); R.pset(x, y, n < 0.08 ? K('#2a1a22') : tr(x, y, (y - 132) / 60) ? K('#4a2e2e') : K('#5e3a32')); }
  for (let k = 0; k < 22; k++) { const x = Math.floor(h01(k * 5) * 320), y = 136 + Math.floor(h01(k * 9) * 40), w = 3 + (k % 4); R.disco(x, y, w * 0.6, K('#2e2a22')); R.pset(x, y - Math.round(w * 0.6), K('#6a6a4a')); }
  for (let x = 120; x < 320; x += 22) { R.linea(x, 146 + (x % 3), x, 160, K('#2a1a14')); R.pset(x, 146 + (x % 3), K('#8a6a5a')); } R.linea(120, 149, 319, 147, K('#5a4a3a')); R.linea(120, 153, 319, 152, K('#5a4a3a'));
  // el camino de tierra que sube hacia las mesas, con sus rodadas
  R.poligono([[150, 180], [214, 180], [178, 133], [170, 133]], (x, y) => (x + y * 3) % 11 === 0 ? K('#9a6a4a') : tr(x, y, (y - 133) / 50) ? K('#7a5240') : K('#6a4636'));
  for (let y = 134; y < 180; y += 1) { const u = (y - 133) / 47; R.pset(Math.round(lerp(172, 164, u)), y, K('#4a3028')); R.pset(Math.round(lerp(177, 200, u)), y, K('#4a3028')); }
  // la camioneta de los agentes, aparcada junto al camino, con el piloto ámbar; dos árboles de Josué en silueta
  R.rect(226, 146, 262, 158, K('#1a1a22')); R.poligono([[230, 146], [236, 139], [256, 139], [260, 146]], K('#1e1e28')); R.rect(238, 141, 246, 145, K('#c87a6a')); R.rect(248, 141, 255, 145, K('#a85a5a')); R.linea(236, 139, 256, 139, K('#6a5a6a'));
  for (const wx of [234, 256]) { R.disco(wx, 158, 3.5, K('#0e0e12')); R.pset(wx, 158, K('#5a5a5a')); } R.rect(224, 162, 264, 162, K('#2a1618'));
  const josue = (x, y, h) => { R.rect(x, y - h, x + 1, y, K('#2a1a1e')); R.linea(x, y - h + 6, x - 7, y - h - 2, K('#2a1a1e')); R.linea(x + 1, y - h + 4, x + 8, y - h - 4, K('#2a1a1e')); R.linea(x - 7, y - h - 2, x - 7, y - h - 6, K('#2a1a1e'));
    for (const [px, py] of [[x - 7, y - h - 7], [x + 8, y - h - 5], [x, y - h - 1]]) { R.disco(px, py, 2.2, K('#3a3a2a')); R.pset(px, py - 2, K('#8a8a5a')); } };
  josue(132, 150, 18); josue(292, 172, 26); josue(100, 139, 9);
  for (let k = 0; k < 14; k++) { const x = 130 + Math.floor(h01(k * 13) * 190), y = 160 + Math.floor(h01(k * 3 + 1) * 18); R.rect(x, y, x + 3, y + 1, K('#7a5a48')); R.pset(x, y, K('#b0846a')); R.rect(x, y + 2, x + 3, y + 2, K('#3a2224')); }
  R.usar(prev); R.copiar(BC);
};
const p5 = (t) => {
  ocaso(R);
  // nubes de tres tonos a tres velocidades
  capaNubes(R, t, [[20, 30, 70, 1], [230, 38, 50, 2]], 0.6, [K('#3a2a5a'), K('#5a3a6a'), K('#9a5a7a')]);
  capaNubes(R, t, [[120, 70, 60, 3], [330, 78, 44, 4]], 1.4, [K('#7a3a5a'), K('#b8586a'), K('#f09070')]);
  capaNubes(R, t, [[60, 96, 40, 5], [260, 100, 52, 6]], 2.4, [K('#a8505a'), K('#e07a5a'), K('#ffc080')]);
  estrellas(R, t, 26, 4, 46, K('#a8a0c8'));
  // el avión militar: cruza de izquierda a derecha con sus luces de navegación
  const fl = @aaro:27.30@, u = tramo(t, P5 + 0.1, P5 + 5.9), jx = Math.round(lerp(-36, 352, u)), jy = Math.round(64 - u * 6);
  const avion = (x, y) => { const G = K('#3a3e4a'), L = K('#7a8090'), S = K('#22242c'), q = (pts) => pts.map(([a, b]) => [x + a * 1.7, y + b * 1.7]);
    R.poligono(q([[-14, 0], [12, -1], [16, 1], [12, 2.4], [-14, 2.4]]), G); R.linea(x - 23, y, x + 20, y - 2, L);
    R.poligono(q([[-2, 1], [4, 1], [-6, 7], [-9, 7]]), S); R.poligono(q([[-2, 0], [3, 0], [-5, -4], [-8, -4]]), G);
    R.poligono(q([[-14, 0], [-10, 0], [-15, -6], [-17, -6]]), G); R.poligono(q([[8, -1], [12, -1], [11, 0.5], [8, 0.5]]), K('#8ab0d8')); R.pset(x + 16, y - 1, K('#e8f4ff'));
    if (Math.floor(t * 3) % 2) R.disco(x - 12, y + 12, 1, K('#ff3a2a')); else R.disco(x - 13, y - 7, 1, K('#3aff6a')); if (Math.floor(t * 5) % 5 === 0) { R.pset(x - 28, y - 10, K('#ffffff')); R.pset(x - 27, y - 10, K('#c8d0ff')); }
    for (let k = 1; k < 12; k++) if ((k + Math.floor(t * 8)) % 3) R.pset(x - 25 - k * 2, y + 2, k < 5 ? K('#ffd09a') : K('#c89a7a')); };
  avion(jx, jy);
  // las bengalas: salen del avión en «flares», cuelgan de sus paracaídas y bajan despacio con su humo
  for (let i = 0; i < 5; i++) { const t0 = fl + i * 0.2; if (t < t0) continue;
    const u0 = tramo(t0, P5 + 0.1, P5 + 5.9), x0 = lerp(-36, 352, u0) - 12, y0 = 64 - u0 * 6 + 3, dt = t - t0;
    const x = Math.min(258, Math.round(x0 + Math.min(dt, 0.4) * 14 + Math.sin(t * 0.8 + i) * 2 - i * 4)), y = Math.round(y0 + 6 + Math.min(dt, 0.4) * 30 + dt * 4);
    for (let k = 1; k < 18; k++) { const sy = y - k * 2, sx = x + Math.round(Math.sin(k * 0.6 + i) * 1.5 + k * 0.4); if (sy < y0 || (sx > 274 && sy < 48)) break; if ((k + i) % 2) R.pset(sx, sy, k < 8 ? K('#d8c0b8') : K('#a88a9a')); }
    const enc = Math.min(1, dt * 3);
    R.halo(x, y, 5 + enc * 6 + Math.sin(t * 9 + i) * 0.8, [K('#ff8a2a'), K('#ffd27a')], 1.3);
    R.disco(x, y, 2.1, K('#ffd27a')); R.pset(x, y, K('#ffffff'));
    if (dt > 0.5) { R.linea(x - 3, y - 5, x + 3, y - 5, K('#d8d0c8')); R.pset(x - 2, y - 6, K('#f0ece4')); R.pset(x + 2, y - 6, K('#f0ece4')); R.pset(x - 1, y - 7, K('#f0ece4')); R.pset(x, y - 7, K('#f0ece4')); R.pset(x + 1, y - 7, K('#f0ece4')); R.linea(x - 3, y - 5, x, y - 2, K('#9a9090')); R.linea(x + 3, y - 5, x, y - 2, K('#9a9090')); }
  }
  // dos agentes de espaldas a nosotros miran desde la loma de delante; uno señala en «flares»
  R.actor(EL.agente2UF, 40, 170, t, { dir: 1, dedo: t > fl + 0.2 && t < fl + 2.4, sorpresa: t > fl && t < fl + 0.8 });
  R.actor(EL.agente1UF, 62, 172, t, { dir: 1, sostiene: t > fl + 0.6 ? [76, 152] : false, sonrisa: t > @aaro:29.4@ });
  for (let x = 0; x < 120; x++) { const y = 172 + Math.round(Math.sin(x * 0.12) * 2); for (let yy = y; yy < 180; yy++) R.pset(x, yy, (x + yy) % 5 === 0 ? K('#3a2228') : K('#2a1a1e')); }
  for (let k = 0; k < 7; k++) { const x = 6 + k * 16, sw = Math.round(Math.sin(t * 2 + k) * 1.5); R.linea(x, 178, x + sw, 170, K('#5a5a3a')); R.linea(x + 2, 178, x + 3 + sw, 172, K('#7a7a4a')); }
};

// ── 6 · H2: la pantalla del AARO, las tarjetas de bengala y las luces que quedan ────────────────────────────────────────
const p6 = (t) => {
  const iconos = ease(tramo(t, P6 + 0.05, P6 + 1.4)), unex = @aaro:32.08@, doc = @aaro:33.72@, plano = @aaro:35.96@;
  const r = T.analisis(R, t, { camara: 'cerca', iconos });
  // las luces que siguen sin explicar: un aro amarillo que late, recortado a la pantalla
  if (t > unex - 0.2) { R.recorte([60, 20, 260, 120]); (r.luces || []).filter((l) => !l[2]).forEach(([lx, ly], i) => { const f = tramo(t, unex - 0.2 + i * 0.15, unex + 0.3 + i * 0.15), rr = 5 + Math.round(Math.sin(t * 6 + i) * 1); if (f > 0) R.anillo(lx, ly, rr * f + 1, K('#ffe040')); }); R.recorte(null); }
  if (t > plano - 0.1) { const p = Math.min(1, (t - plano + 0.1) * 4); R.icono('?', 154, 34, K('#ff5a4a'), K('#2a0a0a'), p > 0.5 ? 3 : 2); }
  // la analista señala las luces mientras caen las tarjetas y luego se encoge; el analista levanta el informe
  R.actor(EL.analistaAaro2UF, 108, r.suelo, t, { dir: 1, dedo: t < unex - 0.1, triste: t > unex + 0.2 && t < doc, sorpresa: t > unex - 0.1 && t < unex + 0.2, brazos: t > unex + 0.2 && t < unex + 1.1 });
  const levanta = t > doc;
  const ra = R.actor(EL.analistaAaroUF, 214, r.suelo, t, { dir: -1, sostiene: levanta ? [204, 140 - Math.round(ease(tramo(t, doc, doc + 0.5)) * 6)] : true, habla: t > @aaro:34.1@ && t < plano && Math.sin(t * 12) > 0, enfado: t > plano });
  { const [hx, hy] = ra.mano; R.rect(hx - 5, hy - 7, hx + 1, hy + 1, K('#f4f0e4')); R.rect(hx - 5, hy - 7, hx - 5, hy + 1, K('#c8beac')); for (let yy = hy - 5; yy <= hy - 1; yy += 2) R.linea(hx - 4, yy, hx, yy, yy === hy - 3 ? K('#141418') : K('#9aa0b0')); if (t > plano) { R.rect(hx - 3, hy - 6, hx - 1, hy - 4, K('#d83a2a')); } }
  T.analisisDelante(R, t, { camara: 'cerca' });
};

// ── 7 · F1: la calle de Colorado, los policías graban las luces ────────────────────────────────────────────────────────
const p7 = (t) => {
  const luces = ease(tramo(t, @colorado:37.6@, @colorado:38.9@)), poli = @colorado:39.59@, graba = @colorado:40.23@;
  const o = { luces };
  const r = T.calle(R, t, o);
  // el policía sale de junto al coche y señala las luces; la policía levanta el móvil y graba
  const u = ease(tramo(t, P7 + 0.1, P7 + 1.8)), x1 = Math.round(lerp(112, 140, u));
  R.actor(EL.policiaUF, x1, r.suelo, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > poli - 0.1, sorpresa: t > poli - 0.1 && t < poli + 0.7, habla: t > poli + 0.7 && t < graba + 1.2 && Math.sin(t * 12) > 0 });
  const sube = ease(tramo(t, graba - 0.2, graba + 0.4));
  const ra = R.actor(EL.policia2UF, 196, r.suelo, t, { dir: 1, sostiene: sube > 0 ? [206, Math.round(lerp(138, 124, sube))] : false, sonrisa: t > @colorado:42.4@ });
  if (sube > 0) { const [hx, hy] = ra.mano; T.c_movil(R, hx + 1, hy + 1, t, { escala: 0.6, desenfoque: 0.6 }); }
  T.calleDelante(R, t, o);
};

// ── 8 · el depósito del archivo: el móvil entra en la caja y la caja sale con su aviso ──────────────────────────────────
let BD = null;
const deposito = (R) => {
  if (BD) { R.copiar(BD); return; }
  BD = R.nuevo(); const prev = R.usar(BD);
  // techo de placas con las juntas, la pared del fondo y el suelo de losetas con el brillo de los tubos
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x % 40 === 0 || y === 10) ? K('#5a6066') : h01(x * 5 + y * 41) < 0.1 ? K('#6a7076') : K('#747a80'));
  R.rect(0, 20, 319, 21, K('#3a3e44'));
  for (let y = 22; y < 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, h01(x * 3 + y * 7) < 0.05 ? K('#5a6258') : K('#6a7268'));
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const lx = (x + (y - 140) * 0.6) % 30, ly = (y - 140) % 13; let c = (lx < 1 || ly === 0) ? K('#5a5a52') : (x + y) % 9 === 0 ? K('#8a8a7e') : K('#7a7a6e'); if (Math.abs(x - 200) < 26 && tr(x, y, 0.35 - Math.abs(x - 200) / 80)) c = K('#a8a89a'); R.pset(x, y, c); }
  // tres cuerpos de estantería metálica llenos de cajas, con sus montantes perforados
  const caja = (x, base, i) => T.c_caja(R, x, base, 0, { escala: 1.7, tono: i % 6, cinta: i % 3 === 0, escudo: i % 7 === 3 ? 'pentagono' : undefined });
  let n = 0;
  for (const [bx0, bx1] of [[4, 92], [98, 186], [192, 266]]) {
    for (const y of [50, 84, 118]) { R.rect(bx0, y + 1, bx1, y + 3, K('#4a5a52')); R.rect(bx0, y + 1, bx1, y + 1, K('#9aaaa2'));
      R.rect(bx0 + 1, y - 30, bx1 - 1, y, K('#2e3430'));
      for (let x = bx0 + 14; x < bx1 - 6; x += 30) { if (h01(n * 3 + 1) < 0.18) { n++; continue; } caja(x, y, n++); } }
    for (const xx of [bx0, bx1]) { R.rect(xx - 1, 22, xx + 1, 139, K('#5a6a62')); R.rect(xx - 1, 22, xx - 1, 139, K('#9aaaa2')); for (let y = 24; y < 138; y += 4) R.pset(xx, y, K('#2a302c')); }
  }
  // la pared de la derecha: el extintor y la puerta (fuera de la zona de Atom: debajo de y 48)
  R.rect(270, 22, 319, 139, K('#7a8076')); for (let y = 22; y < 140; y += 12) R.linea(270, y, 319, y, K('#6a7066'));
  R.rect(282, 58, 312, 139, K('#5a4a3a')); R.rect(284, 60, 310, 139, K('#7a6044')); R.rect(288, 66, 306, 88, K('#9ab4c0')); R.rect(288, 66, 306, 66, K('#d0e4ec')); R.rect(304, 100, 306, 103, K('#d8b050'));
  R.rect(273, 104, 279, 122, K('#c82a2a')); R.rect(274, 101, 278, 103, K('#2a2a2a')); R.pset(274, 106, K('#f08080')); R.rect(272, 98, 280, 99, K('#3a3a3a'));
  R.usar(prev); R.copiar(BD);
};
const p8 = (t) => {
  deposito(R);
  // los tubos fluorescentes (uno titila)
  for (const [x, k] of [[60, 0], [180, 1]]) { const on = k === 0 || Math.sin(t * 37) > -0.6 || Math.floor(t * 3) % 4; R.rect(x - 22, 8, x + 22, 11, K('#4a4e54')); R.rect(x - 20, 9, x + 20, 10, on ? K('#f4fcf8') : K('#9aa4a0')); }
  for (let k = 0; k < 12; k++) { const x = 150 + ((k * 29 + t * 4) % 110), y = 30 + ((k * 17 + t * 3) % 100); R.pset(Math.round(x), Math.round(y), K('#c8d0c4')); }
  // al fondo, el archivero en la escalera sube una caja al estante de arriba
  const sube = ease(tramo(t, P8 + 0.6, P8 + 3.4));
  R.rect(212, 60, 214, 139, K('#8a6a3a')); R.rect(232, 60, 234, 139, K('#8a6a3a')); for (let y = 66; y < 139; y += 10) R.rect(212, y, 234, y + 1, K('#a8844a'));
  const re = R.actor(EL.empleado2005UF, 216, 106, t, { dir: -1, sostiene: [206, Math.round(lerp(92, 78, sube))], sonrisa: sube >= 1 });
  if (sube < 1) { const [hx, hy] = re.mano; T.c_caja(R, hx - 4, hy + 6, t, { escala: 1.2, tono: 4 }); } else T.c_caja(R, 206, 84, t, { escala: 1.2, tono: 4 });
  // el carro con la caja y la archivera
  const lote = @colorado:44.75@, cierra = @colorado:46.6@, aviso = @colorado:48.73@;
  R.rect(96, 142, 206, 145, K('#8a949c')); R.rect(96, 142, 206, 142, K('#d0d8de')); R.rect(98, 146, 100, 166, K('#5a646c')); R.rect(202, 146, 204, 166, K('#5a646c')); R.rect(98, 158, 204, 160, K('#6a747c'));
  R.rect(92, 122, 94, 144, K('#5a646c')); R.rect(88, 120, 96, 122, K('#2a2e34'));
  for (const wx of [102, 200]) { R.disco(wx, 169, 3, K('#1a1c20')); R.pset(wx, 169, K('#8a8a8a')); R.rect(wx - 4, 173, wx + 4, 173, K('#3e3e38')); }
  R.rect(110, 136, 138, 141, K('#a88a5a')); R.rect(110, 136, 138, 136, K('#d8bc8a'));
  const abre = 1 - ease(tramo(t, cierra, cierra + 0.6));
  // el móvil cae dentro de la caja (se recorta al borde de la caja)
  const cae = tramo(t, lote - 0.3, lote + 0.15);
  const llega = ease(tramo(t, P8 + 0.05, P8 + 1.1)), mx = Math.round(lerp(300, 222, llega));
  const rM = R.actor(EL.empleada2005UF, mx, 170, t, { dir: -1, anda: llega > 0 && llega < 1, sostiene: t < lote - 0.3 ? [Math.round(lerp(mx - 8, 184, ease(tramo(t, P8 + 1.1, lote - 0.4)))), Math.round(lerp(150, 116, ease(tramo(t, P8 + 1.1, lote - 0.4))))] : (t > aviso - 0.6 && t < aviso + 0.15 ? [184, 128] : false), sonrisa: t > aviso + 0.2, habla: t > @colorado:46.47@ && t < aviso - 0.6 && Math.sin(t * 12) > 0 });
  T.c_caja(R, 160, 141, t, { escala: 3, abre, contenido: true, tono: 0, cinta: false });
  const movil = (x, y) => { for (let yy = 0; yy < 15; yy++) for (let xx = 0; xx < 8; xx++) { const c = xx === 0 || xx === 7 || yy === 0 || yy === 14 ? K('#14161e') : yy < 9 ? K('#2a4a8a') : K('#1a2a4a'); R.pset(x + xx, y + yy, c); } R.pset(x + 4, y + 4, K('#ffb04a')); R.pset(x + 5, y + 4, K('#ff8a2a')); R.pset(x + 2, y + 11, K('#e83a2a')); };
  if (t < lote - 0.3) { const [hx, hy] = rM.mano; movil(hx - 4, hy - 14); }
  else if (cae < 1) { R.recorte([0, 0, 319, 112]); movil(156, Math.round(lerp(100, 118, cae))); R.recorte(null); }
  // la etiqueta del aviso: la archivera la pega en «warning» y se queda colgando del asa
  if (t > aviso - 0.6) {
    const pega = ease(tramo(t, aviso - 0.6, aviso)), [hx, hy] = rM.mano, bal = t > aviso ? Math.sin((t - aviso) * 7) * Math.exp(-(t - aviso) * 1.5) * 4 : 0;
    const tx = Math.round(t > aviso ? 160 + bal : lerp(hx - 2, 160, pega)), ty = Math.round(t > aviso ? 124 : lerp(hy - 4, 124, pega));
    if (t > aviso) { R.linea(160, 113, tx, ty - 6, K('#2a2a2a')); }
    R.rect(tx - 7, ty - 6, tx + 7, ty + 7, K('#1a1a1a')); R.rect(tx - 6, ty - 5, tx + 6, ty + 6, K('#ffd21a'));
    for (let k = -6; k <= 6; k += 3) R.pset(tx + k, ty - 5, K('#1a1a1a'));
    R.icono('!', tx - 2, ty - 4, K('#1a1a1a'), K('#ffd21a'), 1);
    if (t > aviso && t < aviso + 0.4) for (const [dx, dy] of [[-10, -8], [10, -8], [-11, 4], [11, 4]]) R.pset(tx + dx, ty + dy, K('#ffffff'));
  }
};

// ── 9 · F2: la pantalla del móvil en las manos del policía ─────────────────────────────────────────────────────────────
const p9 = (t) => {
  const desenfoque = ease(tramo(t, @colorado:50.6@, @colorado:52.4@)), salta = tramo(t, @colorado:54.4@, @colorado:54.7@);
  const r = T.calle(R, t, { camara: 'cerca', desenfoque: 0.15 + desenfoque * 0.85, salta });
  // el compañero, a la izquierda, mira el móvil, señala el cielo y se rasca la cabeza en «far away»
  const lejos = @colorado:55.47@;
  R.actor(EL.policiaUF, 56, r.suelo, t, { dir: 1, dedo: t > @colorado:53.3@ && t < lejos, sorpresa: t > @colorado:54.5@ && t < lejos, triste: t > lejos, sostiene: t > lejos ? [66, 146] : false });
  // las manos del policía sujetan el móvil por los cantos (el brazo canónico desde abajo)
  T.brazo(R, 78, 196, 104, 158, '#24304a', 1, { codo: [86, 182] });
  T.brazo(R, 242, 196, 214, 160, '#24304a', -1, { codo: [234, 184] });
  T.calleDelante(R, t, { camara: 'cerca' });
};

const efectos = [
  [@agentes:1.6@, 'papel'], [@agentes:2.7@, 'papel'], [@agentes:3.4@, 'pasos'], [@agentes:5.0@, 'papel'], [@agentes:6.1@, 'brillo'],
  [@agentes:7.8@, 'pasos'], [@agentes:9.42@, 'interruptor'], [@agentes:11.6@, 'zumbido'],
  [@agentes:13.75@, 'brillo'], [@agentes:14.7@, 'lapiz'], [@agentes:16.0@, 'brillo'], [@agentes:16.95@, 'bip'],
  [@aaro:18.8@, 'pasos'], [@aaro:21.74@, 'papel'], [@aaro:23.2@, 'tic'],
  [@aaro:24.6@, 'jet'], [@aaro:27.30@, 'flash'],
  [@aaro:30.5@, 'papel'], [@aaro:32.08@, 'brillo'], [@aaro:33.8@, 'papel'], [@aaro:35.96@, 'pop'],
  [@colorado:37.3@, 'pasos'], [@colorado:40.25@, 'bip'],
  [@colorado:44.8@, 'golpecito'], [@colorado:46.65@, 'papel'], [@colorado:48.75@, 'aviso'],
  [@colorado:50.8@, 'bip'], [@colorado:54.5@, 'tic'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, cartela: '2023', año: 2023 });
'''))

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['uf-movil'] = ('Fíjate: el móvil', '''// UF-MOVIL (frase 18), pausa «fíjate», sin cartela; barra del año 2023. Cuatro planos:
// 1. [0–«When»] J1, el estudio: Atom entra con el móvil enorme en su trípode apuntando a una bombilla colgada al otro lado;
//    en «point of light» tira de la cadenita y la bombilla se enciende; en «no shape» señala la pizarra (un punto, una
//    flecha y un disco con hueco de tiza) y le sale el «?».
// 2. [«When»–«and the stabilizer»] INSERTO sobre el estudio en penumbra: la pantalla del móvil enorme a la izquierda y la
//    bombilla de verdad a la derecha; en «can't focus» el punto se emborrona, en «blurry disc» es un disco y en «hole» le
//    sale el hueco; Atom, en el suelo, lo señala y se lleva las manos a la cabeza.
// 3. [«and the stabilizer»–«That's how»] J2, la mesa: GAG 5: Atom se hace una foto con el móvil en su trípode; el flash, y
//    en la pantalla sale un platillo borroso que salta de lado a lado en «jump from side to side»; Atom se queda pasmado.
// 4. [«That's how»–fin] INSERTO: el cielo de noche sobre los tejados: un avión cruza con sus luces de navegación; abajo a
//    la derecha, una mano levanta el móvil y en la pantalla el avión es un platillo que da tirones en «saucer».''', marcas(COMUN + r'''
const Q2 = @fijate:4.54@, Q3 = @fijate:11.44@, Q4 = @fijate:16.04@;

// ── 1 · J1: el estudio, el trípode y la bombilla ────────────────────────────────────────────────────────────────────────
const tiza = (R, t, [x0, y0, x1, y1]) => {
  const C1 = K('#e8ece4'), C2 = K('#a8b4a8'), cy = Math.round((y0 + y1) / 2) + 2;
  R.disco(x0 + 14, cy, 1.5, C1);
  R.linea(x0 + 22, cy, x0 + 38, cy, C2); R.linea(x0 + 35, cy - 3, x0 + 38, cy, C2); R.linea(x0 + 35, cy + 3, x0 + 38, cy, C2);
  R.anillo(x0 + 58, cy, 14, C1); R.anillo(x0 + 58, cy, 11, C2, 3); R.anillo(x0 + 58, cy, 5, C1);
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, rr = 8 + (k % 2); R.pset(Math.round(x0 + 58 + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), C2); }
  if (t > @fijate:3.42@) R.icono('?', x1 - 14, y0 + 6, C1, K('#2c4a3a'), 2);
};
const p1 = (t) => {
  const o = { camara: 'general', pizarra: tiza };
  T.estudio(R, t, o);
  // la bombilla colgada del techo: se balancea; Atom tira de la cadenita en «light» y se enciende del todo
  const enc = @fijate:2.88@, on = t > enc;
  const bx = 212 + Math.round(Math.sin(t * 1.3) * (on ? 2 : 0.5)), by = 104;
  R.linea(212, 0, bx, by - 4, K('#2a2420')); R.rect(bx - 1, by - 4, bx + 1, by - 2, K('#8a8a8a'));
  if (on) R.halo(bx, by, 14 + Math.sin(t * 7) * 0.6, [K('#ffb050'), K('#fff0b0')], 1.3);
  R.disco(bx, by, 2.4, on ? K('#fff8d0') : K('#a89a70')); R.pset(bx - 1, by - 1, K('#ffffff'));
  const cad = [bx + 2, by - 2];
  // el trípode y el móvil enorme, a la izquierda, apuntando a la bombilla
  const tx = 92; R.linea(tx, 126, tx - 14, 160, K('#2a2a30')); R.linea(tx, 126, tx + 14, 160, K('#2a2a30')); R.linea(tx, 126, tx + 2, 158, K('#3a3a44')); R.linea(tx + 1, 126, tx + 15, 160, K('#5a5a66'));
  R.rect(tx - 3, 122, tx + 3, 126, K('#1a1a20')); for (const px of [tx - 14, tx + 14, tx + 2]) R.rect(px - 1, 159, px + 1, 160, K('#101014'));
  T.c_movil(R, tx, 122, t, { escala: 3.6, fondo: 'oscuro', color: 'blanca', desenfoque: on ? 0.05 : 0, luz: [0.7, 0.42], graba: true });
  // Atom entra, va hasta la bombilla, tira de la cadenita y luego señala la pizarra
  const e1 = ease(tramo(t, 0.15, @fijate:2.2@)), ax = Math.round(lerp(40, 196, e1));
  const tira = t > @fijate:2.4@ && t < enc + 0.35, senala = t > @fijate:3.3@;
  const ra = AT.atom(R, ax, 160, t, { s: 1.3, dir: senala ? -1 : 1, pose: e1 > 0 && e1 < 1 ? 'camina' : tira ? 'sostiene' : senala ? 'senala' : 'quieto', cara: senala ? 'sorpresa' : 'sonrisa', habla: t > 0.2 && t < 1.0 ? 0.6 : 0 });
  const [mx, my] = tira ? [ra.mano[0], ra.mano[1] + (t > enc ? 2 : 0)] : [cad[0], cad[1] + 16];
  R.linea(cad[0], cad[1], mx, my, K('#c8a058')); R.disco(mx, my + 1, 1.2, K('#d8b060'));
  T.estudioDelante(R, t, o);
};

// ── 2 · INSERTO: la pantalla del móvil enorme sobre el estudio en penumbra ──────────────────────────────────────────────
const p2 = (t) => {
  T.estudio(R, t, { camara: 'general', lampara: 0.35 });
  // penumbra: se oscurece la habitación con una trama (la bombilla queda como única luz)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const c = R.pget(x, y), r = (c & 0xff) * 0.62, g = ((c >> 8) & 0xff) * 0.62, b = ((c >> 16) & 0xff) * 0.72; R.pset(x, y, ((0xff << 24) | (Math.round(b) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0); }
  // la bombilla, nítida y pequeña, a la derecha
  const bx = 236 + Math.round(Math.sin(t * 1.3) * 2), by = 86;
  R.linea(236, 0, bx, by - 4, K('#2a2420')); R.rect(bx - 1, by - 4, bx + 1, by - 2, K('#8a8a8a'));
  R.halo(bx, by, 16, [K('#ffb050'), K('#fff0b0')], 1.3); R.disco(bx, by, 2.4, K('#fff8d0')); R.pset(bx - 1, by - 1, K('#ffffff'));
  // el móvil enorme, en su rótula: el punto se emborrona en «can't focus», es un disco en «disc» y saca el hueco en «hole»
  const dz = ease(tramo(t, @fijate:5.3@, @fijate:8.1@)) * 0.75 + ease(tramo(t, @fijate:9.7@, @fijate:10.4@)) * 0.25;
  R.rect(90, 166, 108, 179, K('#1a1a20')); R.rect(92, 166, 106, 166, K('#4a4a56'));
  const rm = T.c_movil(R, 99, 168, t, { escala: 9.4, fondo: 'oscuro', color: 'blanca', desenfoque: dz, luz: [0.62, 0.36], graba: true });
  // la línea de mira del móvil a la bombilla, de puntos que avanzan
  for (let k = 0; k < 22; k++) { const f = (k / 22 + t * 0.15) % 1, x = Math.round(lerp(140, bx - 8, f)), y = Math.round(lerp(60, by, f)); if (k % 2 === 0) R.pset(x, y, K('#e8d070')); }
  // Atom en el suelo, entre el móvil y la bombilla: señala el disco y, en «hole», se lleva las manos a la cabeza
  const hole = @fijate:9.88@;
  AT.atom(R, 196, 170, t, { s: 1.2, dir: -1, pose: t > hole && t < hole + 1.0 ? 'brazos' : t > @fijate:7.6@ ? 'senala' : 'quieto', cara: t > hole ? 'sorpresa' : 'normal', habla: t > @fijate:7.7@ && t < @fijate:8.6@ ? 0.6 : 0 });
  if (t > hole && t < hole + 1.2) R.icono('!', 192, 124, K('#ffe070'), K('#1a1020'), 1);
};

// ── 3 · J2, la mesa: GAG 5, Atom se hace una foto y sale como un platillo borroso ──────────────────────────────────────
const p3 = (t) => {
  const r = T.estudio(R, t, { camara: 'mesa' });
  const foto = @fijate:12.3@, salta = @fijate:13.40@, pasma = @fijate:14.64@;
  // el trípode pequeño y el móvil, a la derecha del tablero, mirando a Atom
  const tx = 196, ty = 146;
  R.linea(tx, ty - 22, tx - 10, ty, K('#2a2a30')); R.linea(tx, ty - 22, tx + 10, ty, K('#2a2a30')); R.linea(tx + 1, ty - 22, tx + 11, ty, K('#5a5a66')); R.rect(tx - 2, ty - 26, tx + 2, ty - 22, K('#1a1a20'));
  const rm = T.c_movil(R, tx, ty - 25, t, { escala: 4.2, fondo: 'oscuro', desenfoque: 0, graba: false });
  // en la pantalla: Atom de vista previa; tras el flash, un platillo borroso con hueco que salta de lado a lado
  const [sx0, sy0, sx1, sy1] = rm.pantalla, pcx = (sx0 + sx1) / 2, pcy = sy0 + (sy1 - sy0) * 0.45;
  if (t > foto + 0.15) {
    for (let y = sy0; y <= sy1; y++) for (let x = sx0; x <= sx1; x++) R.pset(x, y, h01(x * 13 + y * 7 + Math.floor(t * 12)) < 0.12 ? K('#3a4258') : K('#2a3044'));
    const seg = Math.floor(t / 0.42), j = t > salta ? (h01(seg) - 0.5) * 10 : 0, jy = t > salta ? (h01(seg * 3) - 0.5) * 3 : 0;
    const dx = Math.round(pcx + j), dy = Math.round(pcy + jy);
    R.recorte([sx0, sy0, sx1, sy1]);
    if (t > salta) { const j0 = (h01(seg - 1) - 0.5) * 10; for (let k = -6; k <= 6; k++) R.pset(Math.round(pcx + j0 + k), dy, K('#4a5a7a')); }
    // el platillo: un disco ancho de anillos con la cúpula y el hueco en medio
    for (let y = -7; y <= 7; y++) for (let x = -11; x <= 11; x++) { const d = Math.hypot(x / 11, y / 4.5), dc = Math.hypot(x / 5, (y + 4) / 4);
      if (d <= 1 || (dc <= 1 && y < -1)) { const ring = Math.floor((d < 1 ? d : dc) * 4); let c = ring >= 3 ? K('#5a7ab8') : ring === 2 ? K('#8aa8e8') : ring === 1 ? K('#c0d4ff') : K('#e8f0ff'); if (Math.hypot(x / 3, y / 1.6) < 1) c = K('#3a4a7a'); R.pset(dx + x, dy + y, c); } }
    for (let k = -9; k <= 9; k += 3) R.pset(dx + k, dy + 1, K('#ffb04a'));
    R.recorte(null);
    // el recuadro amarillo del enfoque que no se fija
    const q = 6 + Math.round(Math.sin(t * 7) * 2); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { R.linea(pcx + a * q, pcy + b * q, pcx + a * (q - 3), pcy + b * q, K('#ffd21a')); R.linea(pcx + a * q, pcy + b * q, pcx + a * q, pcy + b * (q - 3), K('#ffd21a')); }
  }
  // Atom: llega, posa delante del móvil (saluda), el flash, y se acerca a mirar la pantalla y se queda pasmado
  const e = ease(tramo(t, Q3 + 0.05, foto - 0.6)), mira = ease(tramo(t, foto + 0.5, foto + 1.1));
  const ax = Math.round(mira > 0 ? lerp(140, 168, mira) : lerp(112, 140, e));
  AT.atom(R, ax, 146, t, { s: 2, dir: mira > 0 ? 1 : -1, pose: (e > 0 && e < 1) || (mira > 0 && mira < 1) ? 'camina' : t < foto + 0.4 ? 'saluda' : t > pasma ? 'brazos' : 'senala', cara: t < foto + 0.4 ? 'sonrisa' : t > salta ? 'sorpresa' : 'normal' });
  if (t > pasma && t < pasma + 1.3) R.icono('?', ax - 4, 82, K('#ffe070'), K('#1a1020'), 2);
  // el flash
  const fl = 1 - tramo(t, foto, foto + 0.35);
  if (t > foto && fl > 0) { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (tr(x, y, fl * 0.7)) R.pset(x, y, K('#fffcf0')); R.disco(tx - 6, ty - 50, 4 + fl * 4, K('#ffffff')); }
};

// ── 4 · INSERTO: el avión de noche y el platillo del móvil ─────────────────────────────────────────────────────────────
let BN = null;
const noche = (R) => {
  if (BN) { R.copiar(BN); return; }
  BN = R.nuevo(); const prev = R.usar(BN);
  degradado(R, 0, 150, [[0, K('#0a0e22')], [30, K('#121a36')], [60, K('#1a2648')], [90, K('#24345a')], [112, K('#34466a')], [132, K('#4a5a7a')], [150, K('#5a6a86')]]);
  // la luna con su halo (lejos de la zona de Atom)
  R.halo(232, 36, 18, [K('#1e2a4c'), K('#34466e')], 1.1); R.disco(232, 36, 7, K('#e8ecd8')); R.disco(234, 34, 2, K('#c8ccb8')); R.disco(229, 39, 1.5, K('#c8ccb8')); R.pset(230, 33, K('#ffffff'));
  // las lomas del fondo con pinos, el depósito de agua y la torre de radio, los postes y sus cables
  for (let x = 0; x < 320; x++) { const y = Math.round(118 + Math.sin(x * 0.03) * 5 + Math.sin(x * 0.11) * 2); for (let yy = y; yy < 150; yy++) R.pset(x, yy, yy === y ? K('#3a4a6a') : (x + yy) % 7 === 0 ? K('#1e2840') : K('#1a2238')); if (x % 9 === 0) { R.poligono([[x - 3, y + 2], [x, y - 7], [x + 3, y + 2]], K('#141c30')); } }
  R.rect(270, 96, 271, 118, K('#141a2c')); R.rect(282, 96, 283, 118, K('#141a2c')); R.linea(270, 104, 283, 112, K('#141a2c')); R.linea(283, 104, 270, 112, K('#141a2c')); R.rect(266, 84, 287, 96, K('#1a2034')); R.poligono([[266, 84], [276, 78], [287, 84]], K('#1a2034')); R.linea(266, 84, 276, 78, K('#4a5a7a'));
  R.linea(36, 78, 36, 120, K('#141a2c')); for (let y = 82; y < 120; y += 6) R.linea(33 + (y % 12 ? 1 : 0), y, 39 - (y % 12 ? 1 : 0), y, K('#141a2c'));
  for (let k = 0; k < 2; k++) { const x0 = 196 + k * 60; R.rect(x0, 100, x0 + 1, 134, K('#10141e')); R.rect(x0 - 5, 102, x0 + 6, 103, K('#10141e')); }
  for (let x = 0; x < 320; x++) { const y = Math.round(104 + Math.pow((((x - 196) % 60) + 60) % 60 / 30 - 1, 2) * -4 + 4); if (x % 2 === 0) R.pset(x, y, K('#2a3048')); }
  // los tejados de un pueblo, en silueta, con ventanas encendidas, chimeneas, una antena y un árbol desnudo
  const casas = [[0, 132, 40], [36, 120, 46], [78, 128, 38], [112, 114, 50], [160, 126, 44], [200, 118, 34], [230, 130, 48], [276, 124, 50]];
  for (const [x, y, w] of casas) { R.poligono([[x - 2, y + 6], [x + w / 2, y - 8], [x + w + 2, y + 6]], K('#0e1220')); R.rect(x, y + 6, x + w, 179, K('#121626')); R.linea(x - 2, y + 6, x + w / 2, y - 8, K('#3a4870')); R.linea(x + w / 2, y - 8, x + w + 2, y + 6, K('#1a2034'));
    for (let ry = y + 1; ry < y + 6; ry += 2) for (let rx = x + 2; rx < x + w; rx += 4) if (Math.abs(rx - x - w / 2) < (ry - y + 8) * (w / 28)) R.pset(rx, ry, K('#181e30'));
    R.rect(x + w - 10, y - 10, x + w - 6, y, K('#0e1220')); R.rect(x + w - 11, y - 11, x + w - 5, y - 10, K('#2a3048'));
    for (let wy = y + 12; wy < 176; wy += 14) for (let wx = x + 5; wx < x + w - 6; wx += 12) if (h01(wx * 3 + wy) < 0.45) { R.rect(wx, wy, wx + 4, wy + 6, K('#e8b860')); R.rect(wx, wy, wx + 4, wy, K('#ffe0a0')); R.linea(wx + 2, wy, wx + 2, wy + 6, K('#7a5a30')); R.rect(wx, wy + 4, wx + 4, wy + 6, K('#c8904a')); } else { R.rect(wx, wy, wx + 4, wy + 6, K('#1e2640')); R.pset(wx + 1, wy + 1, K('#4a5a80')); } }
  R.linea(186, 112, 186, 94, K('#3a4058')); R.linea(180, 98, 192, 98, K('#3a4058')); R.linea(182, 103, 190, 103, K('#3a4058'));
  for (let k = 0; k < 11; k++) { const a = -2.2 + k * 0.4; R.linea(150, 150, Math.round(150 + Math.cos(a) * 30), Math.round(150 + Math.sin(a) * 26), K('#2a3250')); R.linea(Math.round(150 + Math.cos(a) * 18), Math.round(150 + Math.sin(a) * 16), Math.round(150 + Math.cos(a + 0.3) * 28), Math.round(150 + Math.sin(a + 0.3) * 25), K('#2a3250')); }
  R.rect(149, 150, 151, 179, K('#2a3250'));
  R.usar(prev); R.copiar(BN);
};
const p4 = (t) => {
  noche(R);
  estrellas(R, t, 70, 2, 100, K('#8a94c0'), 7);
  capaNubes(R, t, [[10, 28, 70, 1], [190, 22, 50, 2], [300, 44, 40, 9]], 0.6, [K('#141c38'), K('#202c4e'), K('#4a5a86')]);
  capaNubes(R, t, [[110, 56, 64, 3], [330, 64, 46, 4]], 1.4, [K('#1a2442'), K('#2c3c62'), K('#6a7aa6')]);
  capaNubes(R, t, [[60, 88, 50, 5], [250, 92, 56, 6]], 2.4, [K('#26324e'), K('#38486c'), K('#7a8ab0')]);
  // murciélagos que cruzan; la luz roja de la torre de radio que parpadea
  for (let k = 0; k < 2; k++) { const f = ((t * 0.12 + k * 0.5) % 1), x = Math.round(lerp(330, -10, f)), y = Math.round(84 + k * 10 + Math.sin(t * 3 + k) * 4), a = Math.floor(t * 8 + k) % 2; R.pset(x, y, K('#0a0c14')); R.pset(x - 1, y - a, K('#0a0c14')); R.pset(x + 1, y - a, K('#0a0c14')); R.pset(x - 2, y - 1 + a, K('#0a0c14')); R.pset(x + 2, y - 1 + a, K('#0a0c14')); }
  if (Math.floor(t * 1.5) % 2) { R.pset(36, 77, K('#ff3a2a')); R.pset(36, 76, K('#ff8a7a')); }
  // el avión de pasajeros cruza despacio: el fuselaje con sus ventanillas, las luces roja y verde, el destello blanco
  const u = tramo(t, Q4, Q4 + 5.2), px = Math.round(lerp(14, 200, u)), py = Math.round(66 - u * 8);
  R.poligono([[px - 16, py], [px + 14, py - 1], [px + 17, py + 1], [px + 14, py + 3], [px - 16, py + 3]], K('#56608a')); R.linea(px - 15, py, px + 14, py - 1, K('#a8b4d8')); R.linea(px - 15, py + 3, px + 14, py + 3, K('#2e3448'));
  R.poligono([[px - 2, py + 2], [px + 4, py + 2], [px - 8, py + 9], [px - 11, py + 9]], K('#3e4868')); R.poligono([[px - 15, py], [px - 11, py], [px - 16, py - 7], [px - 18, py - 7]], K('#56608a'));
  for (let k = -12; k < 12; k += 3) R.pset(px + k, py + 1, K('#ffe0a0'));
  R.disco(px - 9, py + 9, 1, K('#ff3a2a')); R.pset(px + 2, py - 2, Math.floor(t * 2) % 2 ? K('#ff3a2a') : K('#5a2a2a'));
  if (Math.floor(t * 2.5) % 2 === 0) { R.pset(px - 18, py - 7, K('#ffffff')); R.pset(px - 19, py - 7, K('#c8d0ff')); R.pset(px - 17, py - 7, K('#c8d0ff')); R.pset(px - 18, py - 8, K('#c8d0ff')); R.pset(px - 18, py - 6, K('#c8d0ff')); }
  for (let k = 0; k < 10; k++) if (k % 2 === 0) R.pset(px + 18 + k * 2, py + 2 + k, K('#8a8aa0'));
  // la mano levanta el móvil abajo a la derecha: en la pantalla, el avión es un platillo borroso que da tirones
  const sube = ease(tramo(t, Q4 + 0.2, Q4 + 1.2)), my = Math.round(lerp(240, 166, sube));
  T.c_movil(R, 244, my, t, { escala: 5, fondo: 'noche', desenfoque: 1, salta: t > @fijate:19.28@ ? 1 : 0.45, luz: [0.5, 0.35] });
  T.brazo(R, 322, 214, 268, my - 18, '#3a4a6a', -1, { codo: [300, 196] });
  // Atom luciérnaga: sigue al avión y luego vuela a la pantalla; en «saucer» abre la boca
  const v = ease(tramo(t, @fijate:18.4@, @fijate:19.2@));
  const ax = lerp(px + 26, 206, v), ay = lerp(py + 14, 108, v);
  AT.luciernaga(R, ax + Math.sin(t * 2) * 2, ay + Math.sin(t * 2.7) * 2, t, { dir: 1, cara: t > @fijate:19.28@ ? 'sorpresa' : 'sonrisa' });
  if (t > @fijate:19.28@ && t < @fijate:20.4@) R.icono('!', Math.round(ax) - 2, Math.round(ay) - 18, K('#ffe070'), K('#1a1020'), 1);
};

const efectos = [[0.3, 'pasos'], [@fijate:2.88@, 'interruptor'], [@fijate:3.42@, 'tic'],
  [@fijate:5.6@, 'bip'], [@fijate:9.88@, 'pop'],
  [@fijate:12.3@, 'flash'], [@fijate:13.45@, 'boing'], [@fijate:14.7@, 'tic'],
  [@fijate:16.3@, 'jet'], [@fijate:19.3@, 'brillo']];
T.rodar(E, R, [[0, p1], [Q2, p2], [Q3, p3], [Q4, p4]], { efectos, año: 2023 });
'''))
