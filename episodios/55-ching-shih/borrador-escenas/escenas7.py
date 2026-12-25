import re

E = {}

# Los instantes se escriben en el cuerpo como @(s) (segundos desde el principio de la escena, sacados de los tiempos
# de cada palabra de atomo/build/largo/ep55/linea.json) y aquí se pasan a en('marca', fracción) con las marcas reales
# de la voz (atomo/plato/escenas/marcas-ep55.json).
MARCAS = {
    'cs-rendicion': [('negra', 1.5, 19.77), ('residencia', 20.17, 40.582), ('perdon', 40.982, 56.313)],
    'cs-cuentas': [('fijate', 0.2, 23.647)],
}


def con_marcas(id_, cuerpo):
    ms = MARCAS[id_]

    def una(m):
        s = float(m.group(1))
        k = ms[0]
        for mk in ms:
            if s >= mk[1] - 0.2:
                k = mk
        f = (s - k[1]) / (k[2] - k[1])
        return f"en('{k[0]}', {f:.4f})"
    return re.sub(r'@\(([\d.]+)\)', una, cuerpo)


# lo común a las dos escenas: utilidades, sombras pegadas, el cielo tramado con nubes de tres tonos y el mar de los
# insertos, la lanza de los guardias, la silueta a contraluz y el recuadro que se vuelve a pintar por delante
COMUN = r'''
const K = hex('#141018');
const cl = (u) => Math.max(0, Math.min(1, u));
const ease = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
const hh = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const osc = (x, y, f, c2 = K) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c2, f)); };
// la sombra pegada bajo los pies (x: el x de R.actor)
const sombra = (x, suelo, w = 13, f = 0.4) => { const cx = Math.round(x) + 7, m = Math.floor(w / 2), s = Math.round(suelo);
  for (let i = -m; i <= m; i++) { osc(cx + i, s - 1, f * 0.8); if (Math.abs(i) < m - 1) osc(cx + i, s, f * 0.55); } };
const actor = (def, x, s, t, o = {}) => { if (o.sinSombra !== true) sombra(x, s + (o.salto ? o.salto : 0), def.altoCuerpo < 12 ? 11 : 13, o.salto ? 0.25 : 0.4); return R.actor(def, Math.round(x), Math.round(s), t, o); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const tr = (x, y) => (BAY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
// el cielo tramado y el mar de los insertos: luz 'dia' | 'gris' | 'tarde'; nubes de tres tonos a tres velocidades,
// pájaros, islas lejanas en la bruma, el mar en bandas tramadas con rizos que corren y el brillo del sol
const PALM = {
  dia: { cielo: ['#4a7ec8', '#6a98d6', '#8cb4e2', '#b8d4ee', '#dceaf4'], nube: ['#fbfbff', '#dfe6f0', '#b4bed0'], isla: ['#7a9aa0', '#9ab6b8'], mar: ['#9ccccc', '#5aa2aa', '#3a8494', '#2a6a80', '#1e5470'], luz: '#f4fcff', sol: [250, 30] },
  gris: { cielo: ['#6e7a86', '#7e8a94', '#929ca4', '#a8b0b6', '#bcc2c6'], nube: ['#d8dce0', '#b8bec4', '#8c949c'], isla: ['#8a9496', '#9ea6a8'], mar: ['#a4b0b2', '#7a8c92', '#5e7480', '#4a6070', '#3a4e5e'], luz: '#e0e6e8', sol: null },
};
const cieloMar = (t, o = {}) => {
  const P = PALM[o.luz ?? 'dia'], hor = o.hor ?? 100, cie = P.cielo.map(hex), nub = P.nube.map(hex), mar = P.mar.map(hex), isl = P.isla.map(hex), luz = hex(P.luz);
  for (let y = 0; y < hor; y++) { const f = y / hor * (cie.length - 1.01), i = Math.floor(f), r = f - i;
    for (let x = 0; x < 320; x++) R.pset(x, y, r > tr(x, y) ? cie[Math.min(cie.length - 1, i + 1)] : cie[i]); }
  if (P.sol && o.sol !== false) { const [sx, sy] = o.sol ?? P.sol; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i, j); if (d < 14 && sy + j < hor && (1 - d / 14) * 0.9 > tr(sx + i, sy + j)) R.pset(sx + i, sy + j, d < 5 ? hex('#fffbe8') : mez(R.pget(sx + i, sy + j), hex('#fff4c8'), 0.5)); } }
  // tres capas de nubes, cada una más rápida y más baja
  for (let L = 0; L < 3; L++) { const v = [1.6, 3.4, 6.2][L], yb = [18, 34, 54][L] * hor / 100, n = [3, 3, 2][L], sz = [0.7, 1, 1.35][L];
    for (let k = 0; k < n; k++) { const cx = ((hh(k, L, 1) * 400 + t * v) % 420) - 50, cy = yb + hh(k, L, 2) * 10, w = (22 + hh(k, L, 3) * 20) * sz, hgt = (6 + hh(k, L, 4) * 4) * sz;
      if (o.nubesHasta && cy > o.nubesHasta) continue;
      const bumps = [[0, 0, hgt], [-w * 0.35, hgt * 0.35, hgt * 0.75], [w * 0.38, hgt * 0.3, hgt * 0.8], [w * 0.15, -hgt * 0.35, hgt * 0.7], [-w * 0.6, hgt * 0.6, hgt * 0.5], [w * 0.65, hgt * 0.6, hgt * 0.5]];
      for (let y = Math.floor(cy - hgt * 1.2); y <= cy + hgt * 1.3; y++) { if (y < 0 || y >= hor) continue;
        for (let x = Math.floor(cx - w); x <= cx + w; x++) { if (x < 0 || x > 319) continue;
          let dentro = false; for (const [bx, by, br] of bumps) if (((x - cx - bx) / (br * 1.6)) ** 2 + ((y - cy - by) / br) ** 2 < 1) { dentro = true; break; }
          if (!dentro) continue; const f = (y - (cy - hgt)) / (hgt * 2.2);
          R.pset(x, y, f + (tr(x, y) - 0.5) * 0.25 < 0.35 ? nub[0] : f + (tr(x, y) - 0.5) * 0.25 < 0.72 ? nub[1] : nub[2]); } } } }
  // pájaros (gaviotas) que cruzan, con su aleteo
  for (let k = 0; k < (o.pajaros ?? 3); k++) { const x = Math.round(((hh(k, 5, 1) * 300 + t * (9 + k * 3)) % 360) - 20), y = Math.round(hor * (0.22 + hh(k, 5, 2) * 0.35) + Math.sin(t * 0.7 + k) * 3), a = Math.sin(t * 8 + k * 2) > 0 ? -1 : 0;
    if ((x > 16 && x < 172 && y < 24) || (x > 274 && y < 48)) continue;
    R.pset(x, y, K); R.pset(x - 1, y + a, K); R.pset(x + 1, y + a, K); R.pset(x - 2, y + a + 1, K); R.pset(x + 2, y + a + 1, K); }
  // islas lejanas en la bruma
  if (o.islas !== false) for (let k = 0; k < 4; k++) { const cx = 20 + hh(k, 7, 1) * 280, w = 26 + hh(k, 7, 2) * 40, hgt = 5 + hh(k, 7, 3) * 9; if (o.islasFuera && cx > o.islasFuera[0] && cx < o.islasFuera[1]) continue;
    for (let x = Math.floor(cx - w); x <= cx + w; x++) { if (x < 0 || x > 319) continue; const u = (x - cx) / w, y0 = Math.round(hor - hgt * (1 - u * u) * (0.8 + 0.2 * Math.sin(x * 0.4 + k)));
      for (let y = y0; y < hor; y++) R.pset(x, y, (y - y0) < 2 ? isl[1] : isl[0]); } }
  // el mar: bandas tramadas, más hondo cuanto más cerca
  for (let y = hor; y < 180; y++) { const f = (y - hor) / (180 - hor) * (mar.length - 1.01), i = Math.floor(f), r = f - i;
    for (let x = 0; x < 320; x++) R.pset(x, y, r > tr(x, y) ? mar[i + 1] : mar[i]); }
  // los rizos: crestas claras con su sombra, que corren, más largos cerca; y el camino del sol
  for (let y = hor + 2; y < 180; y += 2) { const f = (y - hor) / (180 - hor), n = 3 + Math.round(f * 7), l = 2 + Math.round(f * 7);
    for (let k = 0; k < n; k++) { const x0 = Math.round(((hh(k, y, 3) * 360 + t * (4 + f * 10) * (k % 2 ? 1 : 0.7)) % 360) - 20), on = Math.sin(t * 2 + k * 1.7 + y) > -0.4;
      if (!on) continue; for (let i = 0; i < l; i++) { R.pset(x0 + i, y, i === 0 || i === l - 1 ? mar[Math.max(0, Math.floor(f * 3))] : mar[0]); R.pset(x0 + i + 1, y + 1, mar[Math.min(mar.length - 1, Math.floor(f * 4) + 1)]); } }
    if (P.sol && o.sol !== false) { const sx = (o.sol ?? P.sol)[0], w = 4 + f * 26; for (let k = 0; k < 2 + f * 4; k++) { const x = Math.round(sx + (hh(k, y, Math.floor(t * 5)) - 0.5) * 2 * w); if (hh(k, y, Math.floor(t * 6) + 9) < 0.5) R.pset(x, y, luz); } } }
};
// una lanza de guardia con el asta en la mano (mx, my): ang 0 vertical, positivo inclinada hacia +x; la hoja de hierro
// y la borla roja que se mece
const lanza = (mx, my, ang, t, k = 0) => {
  const L = 34, ux = Math.sin(ang), uy = -Math.cos(ang), ax = mx - ux * 8, ay = my - uy * 8, bx = mx + ux * (L - 8), by = my + uy * (L - 8);
  R.linea(Math.round(ax), Math.round(ay), Math.round(bx), Math.round(by), hex('#4a2c16')); R.linea(Math.round(ax + 1), Math.round(ay), Math.round(bx + 1), Math.round(by), hex('#8a5a30'));
  const px = -uy, py = ux, tip = [bx + ux * 7, by + uy * 7];
  R.poligono([[bx + px * 2, by + py * 2], [tip[0], tip[1]], [bx - px * 2, by - py * 2], [bx - ux * 1.5, by - uy * 1.5]], hex('#c8ccd4'));
  R.linea(Math.round(bx), Math.round(by), Math.round(tip[0]), Math.round(tip[1]), hex('#f0f4f8'));
  const sw = Math.sin(t * 2.2 + k) * 1.2; for (let i = 0; i < 4; i++) { R.pset(Math.round(bx - ux * 2 + sw * i * 0.3 + (i % 2)), Math.round(by - uy * 2 + i), hex(i < 2 ? '#e0302a' : '#a01a1a')); R.pset(Math.round(bx - ux * 2 + sw * i * 0.3 - 1), Math.round(by - uy * 2 + i), hex('#c02222')); }
};
// pinta f y oscurece lo que ha cambiado en la caja (contraluz): u 0–1
const contraluz = (x0, y0, x1, y1, u, f, c = hex('#2a1e22')) => {
  if (u <= 0) return f(); const B = R.buf, w = x1 - x0 + 1, a = new Uint32Array(w * (y1 - y0 + 1));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) a[(y - y0) * w + x - x0] = B[y * 320 + x];
  const r = f(); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (B[i] !== a[(y - y0) * w + x - x0]) B[i] = mez(B[i], c, u); }
  return r;
};
// el ⏸ de la pausa, pequeño, abajo de la barra del año
const iconoPausa = (u) => { if (u <= 0) return; R.rect(7, 23, 12, 34, K); R.rect(14, 23, 19, 34, K); R.rect(8, 24, 11, 33, hex('#f4e8c8')); R.rect(15, 24, 18, 33, hex('#f4e8c8')); };
const voz = (t) => Math.min(1, (E.energia ? E.energia(t) : 0) * 1.4);
'''

RENDICION_COM = r'''// CS-RENDICION (frases 21–23), abril de 1810, cartela «1810». Diez planos y la cartela:
// 1. «And yet, a few weeks later, the Confederation began to crack.» — el salón de un barco de flores de día, sin la mesa
//    de delante: Zhang Bao y el capitán de la Bandera Negra discuten de pie ante la mesa del fondo (se turnan la palabra,
//    el negro le apunta con el dedo); el músico toca la pipa junto al biombo; en «crack» la taza de porcelana de la mesa
//    se raja en dos y se derrama el té; todos se sobresaltan, el músico deja de tocar y el negro se da la vuelta y se va.
// 2. «The leader of the Black Flag fleet, Zhang Bao's rival, went over to the government and accepted a pardon.» — la
//    carta general con las seis flotas y el cerco imperial: Atom (escala chibi, de pie en el mar) señala la ficha negra
//    en «Black Flag»; en «went over» la ficha negra da un saltito y se va en arco junto a las imperiales; Atom la sigue
//    andando, sorprendido, y en «pardon» se queda pensativo, la mano en la barbilla.
// 3. «Qingxi understood that the moment had come to stop fighting and start negotiating,» — INSERTO: primero, a través de
//    su catalejo (el círculo de la lente), el junco negro arría su bandera junto a un barco imperial; en «stop fighting»
//    el círculo se abre y se ve la borda de su popa con su mano (manga roja oscura) que cierra el catalejo y lo guarda.
// 4. «while she was still strong. So, in April 1810 she did something no one expected.» — INSERTO: un sampán se aleja de
//    la flota de velas rojas (los juncos grandes detrás); ella va de pie delante del toldo con dos mujeres y un niño y
//    mira atrás a su flota; el niño dice adiós con la mano; en «something no one expected» ella se vuelve hacia delante y
//    señala adelante; el remero rema.
// 5. «She went in person to the residence of the viceroy, Bai Ling,» — la calle de Cantón de noche, con los faroles: ella
//    cruza a buen paso seguida de una mujer y dos niñas; los dos del puesto de fideos se vuelven a mirarla al pasar.
// 6. «in Canton, without her fleet accompanied only by women and children.» — el patio del virrey: las hojas de la
//    puerta se abren; en «without her fleet» ella cruza el umbral alto y baja los escalones; en «women and children»
//    entran detrás una mujer y un niño; los dos guardias bajan las lanzas y se miran («?»).
// 7. «Imagine the guards watching the most wanted pirate on the coast walk in through the door to talk.» — desde dentro
//    del zaguán, a contraluz: su silueta se acerca por el hueco quemado de luz con las mujeres detrás; los guardias la
//    miran; en «most wanted» al de la derecha le cae una gota de sudor y traga saliva; en «walk in» cruza el umbral y
//    entra en la luz de dentro (recobra el color); en «talk» sonríe.
// 8. «And she got almost everything she wanted, because the pirates who surrendered were pardoned,» — el salón de
//    audiencias: Bai Ling tras su mesa se inclina hacia delante para escucharla; ella habla de pie en la alfombra; el
//    escribiente toma nota en el estrado; en «pardoned» Bai Ling asiente despacio dos veces y ella hace una reverencia.
// 9. «many of them kept their money, and Zhang Bao was given a post in the Imperial Navy,» — la mesa de la firma: Bai
//    Ling, tras la mesa, estampa el sello de jade sobre el documento en «money», «Zhang Bao», «post» y «Navy», yendo de
//    un sitio a otro; ella mira desde la derecha y sonríe; el escribiente, a la izquierda, sostiene el rollo.
// 10. «with a fleet of his own, to hunt down the ones who were left.» — INSERTO: un junco de guerra imperial con Zhang
//    Bao de oficial (gorro con botón) en la popa alta; la tripulación iza las velas listón a listón; dos juncos imperiales
//    lo siguen; en «hunt» señala el horizonte, donde asoma una vela roja que huye.
'''

RENDICION = COMUN + r'''
// ── 1 · el barco de flores: la taza que se raja ─────────────────────────────────────────────
const taza = (x, y, t, cr) => {
  const por = hex('#f4f2ec'), porS = hex('#c8ccd8'), azul = hex('#3a5aa8'), te = hex('#a8702a');
  // el platillo
  R.rect(x - 6, y, x + 6, y + 1, K); R.rect(x - 5, y, x + 5, y, por); R.pset(x - 5, y + 1, porS);
  const ab = cr < 0 ? 0 : Math.min(3, cr * 8), sh = cr < 0 ? 0 : Math.round(ab);
  for (const lado of [-1, 1]) { const dx = lado * sh, inc = cr < 0 ? 0 : lado;
    // media taza: de x a x±4, alto 5
    for (let j = 0; j < 5; j++) for (let i = 0; i <= 4; i++) { const px = x + lado * i + dx, py = y - 1 - j + (i > 2 && inc ? (j > 3 ? 1 : 0) : 0); if (i === 4 || j === 4 || j === 0) R.pset(px, py, K); else R.pset(px, py, j === 2 ? azul : i === 3 ? porS : por); }
    if (lado < 0) R.pset(x - 5 + dx, y - 3, K); else { R.pset(x + 5 + dx, y - 3, K); R.pset(x + 6 + dx, y - 3, K); R.pset(x + 6 + dx, y - 2, K); } }
  if (cr >= 0) { // la raja en zigzag, el té que se sale y la mancha que crece
    for (let j = 0; j < 5; j++) R.pset(x + ((j & 1) ? 1 : -1) * (sh > 0 ? 0 : 1), y - 1 - j, K);
    const m = Math.min(1, cr * 1.5); for (let i = -Math.round(8 * m); i <= Math.round(8 * m); i++) { R.pset(x + i, y + 1, i % 3 ? te : hex('#7a4a1a')); if (Math.abs(i) < 6 * m) R.pset(x + i, y + 2, hex('#7a4a1a')); }
    if (cr < 0.4) for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, r = 4 + cr * 22; R.pset(Math.round(x + Math.cos(a) * r), Math.round(y - 3 + Math.sin(a) * r * 0.6), hex('#ffffff')); }
  } else { R.pset(x - 1, y - 4, te); R.pset(x, y - 4, te); R.pset(x + 1, y - 4, te); }
};
// la taza al doble de tamaño (para que se lea), con el vapor y las esquirlas pintados en la pantalla
const tazaGrande = (X, Y, t, cr) => {
  T.AT.escalado(R, () => taza(9, 7, t, cr), 19, 10, X - 18, Y - 14, 2);
  if (cr < 0) for (let k = 0; k < 6; k++) { const u = ((t * 0.45 + k / 6) % 1), yy = Y - 14 - u * 20, xx = X + Math.sin(u * 6 + t + k) * 3; osc(xx, yy, 0.4 * (1 - u), hex('#ffffff')); }
  else if (cr < 0.7) for (let k = 0; k < 7; k++) { const a = -Math.PI * (0.15 + k / 7 * 0.7), r = 6 + cr * 30; R.pset(Math.round(X + Math.cos(a) * r), Math.round(Y - 8 + Math.sin(a) * r * 0.7 + cr * cr * 30), hex(k % 2 ? '#ffffff' : '#c8ccd8')); }
};
const pipa = (hx, hy, t) => { // el laúd del músico, con la mano en las cuerdas
  const m = hex('#8a4a22'), mL = hex('#c07a3a'); R.disco(hx + 3, hy + 2, 4, K); R.disco(hx + 3, hy + 2, 3, m); R.pset(hx + 2, hy + 1, mL); R.pset(hx + 4, hy + 3, hex('#5a2a12'));
  R.linea(hx + 1, hy - 1, hx - 5, hy - 11, K); R.linea(hx + 2, hy - 1, hx - 4, hy - 11, hex('#6a3a1a')); R.pset(hx - 6, hy - 12, K); R.pset(hx - 4, hy - 12, K); R.pset(hx - 5, hy - 13, hex('#c8a040'));
};
const p1 = (t) => {
  T.canton(R, t, { encuadre: 'rio', camara: 'cerca', hora: 'dia', mesa: false });
  const cr = @(4.78), toca = t < cr + 0.1, susto = t > cr && t < cr + 0.9;
  // el músico junto al biombo
  { const x = 44, s = 158, sy = toca ? Math.round(Math.sin(t * 11) * 0.8) : 0, r = actor(EL.musicoCS, x, s, t, { dir: 1, sostiene: [x + 17, 146 + sy], sorpresa: susto, sonrisa: toca && t > 2 });
    pipa(r.mano[0], r.mano[1], t); if (toca && Math.sin(t * 5) > 0.2) { R.pset(x + 24, 134 - Math.round((t * 6) % 6), hex('#f4e8c8')); R.pset(x + 25, 133 - Math.round((t * 6) % 6), hex('#f4e8c8')); } }
  // la taza en la mesa del fondo, entre los dos
  tazaGrande(236, 142, t, t < cr ? -1 : t - cr);
  // los dos capitanes discuten
  const sale = cl((t - (cr + 0.45)) / 0.8), xn = 208 - sale * 26;
  const hablaN = (t > 1.3 && t < 2.5) || (t > 3.5 && t < cr), hablaZ = t > 2.5 && t < 3.5;
  actor(EL.capitanNegroCS, xn, 158, t, { dir: sale > 0 ? -1 : 1, anda: sale > 0 && sale < 1, enfado: !susto, sorpresa: susto, habla: hablaN && voz(t) > 0.2, dedo: t > 3.6 && t < cr });
  actor(EL.zhangbaoCS, 248, 158, t, { dir: -1, enfado: !susto && t < cr + 1, sorpresa: susto, habla: hablaZ && voz(t) > 0.2, dedo: t > 2.6 && t < 3.4 });
  T.cantonDelante(R, t, { encuadre: 'rio', camara: 'cerca', hora: 'dia', mesa: false });
  if (susto) R.icono('!', 52, 120, hex('#fff4c8'));
};

// ── 2 · la carta: la ficha negra se pasa al gobierno ─────────────────────────────────────────
const p2 = (t) => {
  const v0 = @(9.52), v1 = @(11.20), u = ease((t - v0) / (v1 - v0));
  const g = T.carta(R, t, { flotas: 1, cerco: 1, negra: u });
  const neg = g.tramos.negra, roja = g.tramos.roja, fx = lerp(neg[0], g.negraVa[0], u);
  // el rastro de tinta del salto: un arco de puntos desde su sitio hasta las imperiales
  if (u > 0) for (let i = 0; i <= 40 * u; i++) { const q = i / 40, x = lerp(neg[0], g.negraVa[0], q), y = lerp(neg[1], g.negraVa[1], q) - Math.sin(q * Math.PI) * 26 - 8; if (i % 3 === 0) { R.rect(Math.round(x), Math.round(y), Math.round(x) + 1, Math.round(y) + 1, K); R.pset(Math.round(x), Math.round(y) - 1, hex('#f8f4e8')); } }
  // Atom en el mar pintado: señala la negra, luego la roja, la sigue andando y se queda pensativo
  const anda = cl((t - (v0 + 0.15)) / 1.3), ax = 246 - anda * 26, sigue = t > v0;
  const pose = t > @(11.56) ? 'piensa' : sigue && anda < 1 ? 'camina' : (t > @(6.6) && t < @(7.6)) || (t > @(8.0) && t < @(8.9)) ? 'senala' : 'quieto';
  const mira = t > @(8.0) && t < @(8.9) ? (roja[0] < ax ? -1 : 1) : (fx < ax ? -1 : 1);
  sombra(ax - 7, 153, 11, 0.35);
  T.AT.atom(R, ax, 153, t, { pose, dir: mira, cara: t > v0 && t < @(11.56) ? 'sorpresa' : t > @(11.56) ? 'triste' : 'normal', habla: 0 });
  T.cartaDelante(R, t, { flotas: 1, cerco: 1, negra: u });
  if (t > v1 && t < v1 + 0.6) R.icono('!', ax - 3, 118, hex('#fff4c8'));
};

// ── 3 · el catalejo: lo que ve y la mano que lo guarda ─────────────────────────────────────
const BL = R.nuevo();
const borda = (t) => { // la borda de la popa: barandilla lacada, balaustres, cubierta de tablas, el rollo de cabo y el farol
  const la = hex('#8a2a22'), laL = hex('#c04a34'), laS = hex('#5a1614'), te = hex('#7a5032'), teL = hex('#a87a4e'), teS = hex('#4a2e1a');
  for (let y = 158; y < 180; y++) for (let x = 0; x < 320; x++) { const p = Math.floor((x + (y - 158) * 3) / 26), n = hh(p, Math.floor(x / 3), 3); R.pset(x, y, (x + (y - 158) * 3) % 26 === 0 ? teS : n > 0.85 ? teL : n < 0.12 ? teS : te); }
  for (let x = 0; x < 320; x += 1) { R.pset(x, 158, teS); }
  for (let x = 6; x < 320; x += 22) { R.rect(x, 136, x + 5, 158, K); R.rect(x + 1, 137, x + 4, 157, la); R.rect(x + 1, 137, x + 1, 157, laL); R.rect(x + 4, 137, x + 4, 157, laS); R.rect(x, 146, x + 5, 147, hex('#d8a838')); }
  R.rect(0, 128, 319, 136, K); R.rect(0, 129, 319, 135, la); R.rect(0, 129, 319, 130, laL); R.rect(0, 134, 319, 135, laS);
  for (let x = 0; x < 320; x += 1) if (hh(x >> 2, 1, 9) > 0.86) R.pset(x, 132, laS);
  for (let x = 2; x < 320; x += 44) { R.rect(x, 130, x + 2, 133, hex('#d8a838')); }
  // el rollo de cabo sobre la cubierta
  for (let r = 9; r >= 2; r -= 2) R.anillo(46, 170, r, r % 4 === 1 ? hex('#c8a868') : hex('#8a7040'));
  // el farol rojo de papel colgado del cuerno, que se mece
  const sw = Math.sin(t * 1.6) * 2; R.linea(30, 100, Math.round(30 + sw), 112, K);
  R.disco(Math.round(30 + sw), 120, 7, K); R.disco(Math.round(30 + sw), 120, 6, hex('#d83a24')); R.rect(Math.round(28 + sw), 113, Math.round(32 + sw), 114, hex('#d8a838')); R.rect(Math.round(28 + sw), 126, Math.round(32 + sw), 127, hex('#d8a838'));
  for (let j = -4; j <= 4; j += 2) R.linea(Math.round(24 + sw), 120 + j, Math.round(36 + sw), 120 + j, hex('#a8281a')); R.pset(Math.round(27 + sw), 117, hex('#ff9a6a'));
  for (let k = 0; k < 3; k++) R.pset(Math.round(29 + sw + k), 128 + k, hex('#e0302a'));
};
const p3 = (t) => {
  const a0 = @(12.84), cierra = @(15.36), abre = ease((t - cierra + 0.05) / 0.45);
  const arria = ease((t - @(13.42)) / 1.6);
  // lo que ve por el catalejo (en un búfer): el junco negro arría su bandera junto al imperial
  const prev = R.usar(BL);
  cieloMar(t, { hor: 104, luz: 'dia', sol: [270, 26], islasFuera: [60, 260], pajaros: 2 });
  T.c_barcoImperial(R, 224, 136, t, { escala: 1.0, dir: -1, velas: 'medias', luz: 'dia', estela: 0, gente: true });
  T.c_junco(R, 94, 140, t, { escala: 1.0, dir: -1, bandera: 'negra', arria, velas: arria > 0.5 ? 'medias' : 'llenas', luz: 'dia', gente: true });
  R.usar(prev);
  // la borda de su popa, con la mar y la flota lejos
  cieloMar(t, { hor: 108, luz: 'dia', sol: [270, 28], pajaros: 3 });
  for (let k = 0; k < 6; k++) T.c_junco(R, 20 + k * 30, 110 + (k % 2), t, { escala: 0.2 + (k % 3) * 0.03, dir: 1, luz: 'dia', lejos: 0.4, gente: false, cabecea: 0.5, k });
  T.c_barcoImperial(R, 228, 109, t, { escala: 0.2, dir: -1, luz: 'dia', lejos: 0.5, velas: 'medias', gente: false });
  T.c_junco(R, 206, 109, t, { escala: 0.2, dir: 1, bandera: 'negra', arria: 1, velas: 'medias', luz: 'dia', lejos: 0.5, gente: false });
  borda(t);
  // el catalejo y la mano: se cierra en «stop fighting» y la mano lo baja y lo guarda
  const ex = 1 - ease((t - cierra - 0.25) / 0.7), baja = ease((t - cierra - 1.2) / 1.1), ang = -0.32 + baja * 0.9;
  const hx = 262 + baja * 40, hy = 142 + baja * 46, L = 24 * 4 * (0.55 + 0.45 * ex);
  const cx = hx - Math.cos(ang) * L / 2 - 4, cy = hy + Math.sin(ang) * L / 2;
  if (t > cierra - 0.1) {
    T.c_gagCS(R, cx, cy, t, { tipo: 'catalejo', escala: 4, dir: -1, angulo: ang, extiende: ex });
    T.brazo(R, hx + 34, hy + 52, hx + 2, hy + 4, '#6a1a22', -1, { codo: [hx + 26, hy + 18] });
  }
  // el círculo de la lente, que se abre en «stop fighting»
  const rad = 76 + abre * 260, ccx = 160, ccy = 90, B = R.buf, J = Math.round(Math.sin(t * 7) * 0.8);
  if (abre < 1) for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - ccx, y - ccy);
    if (d < rad) { if (abre <= 0) { const sx = Math.min(319, Math.max(0, x + J)); B[y * 320 + x] = BL[y * 320 + sx]; if (d > rad - 6 && (rad - d) / 6 < tr(x, y)) B[y * 320 + x] = mez(B[y * 320 + x], K, 0.6); } }
    else B[y * 320 + x] = d < rad + 2 ? hex('#3a2a14') : mez(B[y * 320 + x], hex('#0a0a10'), 0.94); }
  if (abre <= 0) { R.anillo(ccx, ccy, rad, hex('#d8a840')); R.anillo(ccx, ccy, rad + 1, hex('#8a5a1e')); const b = Math.sin(t * 3) > 0.3; if (b) { R.pset(ccx - 30, ccy - 34, hex('#ffffff')); R.pset(ccx - 29, ccy - 35, hex('#ffffff')); } }
};

// ── 4 · el sampán que se aleja de la flota ──────────────────────────────────────────────────
const p4 = (t) => {
  const t0 = @(17.88), gira = @(22.07);
  cieloMar(t, { hor: 96, luz: 'dia', sol: [60, 30], pajaros: 4, islasFuera: [100, 320] });
  // la flota roja detrás, grande y fuerte
  T.c_junco(R, 238, 112, t, { escala: 0.62, dir: -1, luz: 'dia', lejos: 0.15, k: 1 });
  T.c_junco(R, 300, 116, t, { escala: 0.75, dir: -1, luz: 'dia', lejos: 0.1, k: 2 });
  T.c_junco(R, 168, 106, t, { escala: 0.4, dir: -1, luz: 'dia', lejos: 0.3, k: 3 });
  T.c_junco(R, 122, 103, t, { escala: 0.3, dir: -1, luz: 'dia', lejos: 0.4, k: 4 });
  const x = 96 + (t - t0) * 7, agua = 154;
  const s = T.c_sampan(R, x, agua, t, { escala: 2, dir: 1, luz: 'dia', estela: 0.7, rema: true });
  const pie = (px) => s.sueloEn ? s.sueloEn(px) : s.centro[1];
  // el remero en la popa
  { const rx = s.popa[0] - 7; actor(EL.pescadorCS, rx, s.popa[1], t, { dir: 1, sostiene: s.remo, sinSombra: true }); }
  // ella, dos mujeres y el niño delante del toldo
  const vuelve = t > gira, sen = t > gira + 0.3 && t < gira + 2.4;
  actor(EL.mujerFlotaCS, x - 18, pie(x - 11), t, { dir: -1, sinSombra: true, triste: !vuelve });
  actor(EL.chingCS, x - 4, pie(x + 3), t, { dir: vuelve ? 1 : -1, sinSombra: true, dedo: sen, habla: sen && voz(t) > 0.3 });
  actor(EL.ninoPirataCS, x + 11, pie(x + 18), t, { dir: -1, sinSombra: true, brazos: !vuelve && Math.sin(t * 6) > -0.2, sonrisa: true });
  actor(EL.pescadoraCS, x + 24, pie(x + 31), t, { dir: vuelve ? 1 : -1, sinSombra: true });
};

// ── 5 · la calle de Cantón, de noche: va a casa del virrey ─────────────────────────────────
const p5 = (t) => {
  const t0 = @(24.67);
  T.despues(R, t, { encuadre: 'calle' });
  const u = (t - t0), xc = 36 + u * 34;
  // los del puesto de fideos se vuelven al pasar ella
  const vuelve1 = xc > 170, vuelve2 = xc > 196;
  actor(EL.campesinoCS, 247, 140, t, { dir: vuelve1 ? -1 : 1, sorpresa: vuelve1 && xc < 230, habla: !vuelve1 && Math.sin(t * 3) > 0 });
  actor(EL.mercader2CS, 290, 140, t, { dir: vuelve2 ? -1 : 1, sorpresa: vuelve2, sostiene: vuelve2 ? undefined : true });
  // el grupo: ella delante, la mujer y las dos niñas detrás (las niñas, más cerca)
  actor(EL.mujerFlotaCS, xc - 34, 150, t, { dir: 1, anda: true });
  actor(EL.ninaPirataCS, xc - 20, 158, t, { dir: 1, anda: true });
  actor(EL.nina2CS, xc - 46, 160, t, { dir: 1, anda: true, sonrisa: true });
  actor(EL.chingCS, xc, 153, t, { dir: 1, anda: true });
  T.despuesDelante(R, t, { encuadre: 'calle' });
};

// ── 6 · el patio del virrey: entra sin flota, con mujeres y niños ───────────────────────────
const p6 = (t) => {
  const abre = ease((t - @(29.10)) / 1.2), entra = @(30.45), mujeres = @(33.11);
  T.residencia(R, t, { encuadre: 'patio', camara: 'general', abre });
  // quien entra: por el hueco de la puerta (los pies tras el umbral alto) y luego baja los escalones
  const camino = (u) => u < 0.25 ? 123 + u / 0.25 * 5 : u < 0.55 ? 128 + (u - 0.25) / 0.3 * 12 : 140 + (u - 0.55) / 0.45 * 10;
  const entrar = (def, x, t1, dur, o = {}) => { const u = cl((t - t1) / dur); if (t < t1) return; const s = camino(u), clip = s < 128.5;
    if (clip) R.recorte([131, 60, 189, 127]); actor(def, x, s, t, { dir: 1, anda: u < 1, sinSombra: clip, ...o }); if (clip) R.recorte(null); };
  entrar(EL.mujerFlotaCS, 140, mujeres, 3.2);
  entrar(EL.ninoPirataCS, 160, mujeres + 0.35, 3.0);
  entrar(EL.chingCS, 152, entra, 3.0, { sonrisa: t > entra + 2.6 });
  // los guardias: la miran, bajan las lanzas y se miran entre sí
  const baja = ease((t - entra - 0.6) / 0.6), se = t > mujeres + 0.3;
  for (const [x, d, k] of [[80, 1, 0], [226, -1, 1]]) { const r = actor(EL.guardiaCS, x, 154, t, { dir: d, sostiene: [x + (d > 0 ? 15 : 0) + d * 2, 139], sorpresa: t > entra && t < entra + 1.4 });
    lanza(r.mano[0], r.mano[1], d * (0.05 + baja * 0.9) * (se ? 0.6 : 1), t, k); }
  if (se && t < mujeres + 1.6) R.icono('?', 86, 116, hex('#fff4c8'));
  if (t > mujeres + 0.9) R.icono('?', 232, 116, hex('#fff4c8'));
  T.residenciaDelante(R, t, { encuadre: 'patio', camara: 'general', abre });
};

// ── 7 · el zaguán: su silueta en el hueco de luz ─────────────────────────────────────────────
const p7 = (t) => {
  const g = T.residencia(R, t, { encuadre: 'patio', camara: 'cerca', abre: 1 });
  const cruza = @(38.27), w = @(36.51);
  // las mujeres y un niño detrás, a contraluz, más lejos (los pies tras el umbral)
  R.recorte([97, 30, 223, 141]);
  const tras = cl((t - @(35.6)) / 3.5);
  contraluz(96, 30, 224, 150, 0.72, () => { actor(EL.mujerFlotaCS, 112 + tras * 8, 137, t, { dir: 1, sinSombra: true, anda: tras > 0 && tras < 1 }); actor(EL.ninaPirataCS, 184 - tras * 6, 138, t, { dir: -1, sinSombra: true, anda: tras > 0 && tras < 1 }); actor(EL.pescadoraCS, 200 - tras * 6, 136, t, { dir: -1, sinSombra: true, anda: tras > 0 && tras < 1 }); });
  R.recorte(null);
  // ella: se acerca por el hueco y en «walk in» salta el umbral y entra en la luz de dentro
  const u = cl((t - @(34.8)) / (cruza - @(34.8))), v = ease((t - cruza) / 1.0), s = u < 1 ? 134 + u * 7 : 141 + v * 19, sombraU = 0.85 * (1 - v);
  // su sombra larga, que entra por el suelo hacia nosotros
  if (v < 1) { const sx = 159, s0 = Math.round(s); for (let y = s0; y < 180; y++) { const w = 3 + (y - s0) * 0.12, a = 0.45 * (1 - v) * (1 - (y - s0) / (180 - s0 + 4)); for (let i = -w; i <= w; i++) if (a > tr(sx + i, y) * 0.6) osc(sx + i + (y - s0) * 0.1, y, a); } }
  const clip = false;
  contraluz(130, 100, 190, 170, sombraU, () => actor(EL.chingCS, 152, s, t, { dir: 1, anda: (u > 0 && u < 1) || (v > 0 && v < 1), salto: v > 0 && v < 0.6 ? Math.round(Math.sin(v / 0.6 * Math.PI) * 3) : 0, sinSombra: clip, sonrisa: t > @(39.9), habla: t > @(39.9) && voz(t) > 0.3 }));
  if (clip) R.recorte(null);
  // los guardias: la miran, uno traga saliva en «most wanted», se miran entre sí
  const mira = t > @(35.35), sudor = t > w && t < w + 1.8, entreSi = t > @(37.3) && t < cruza;
  { const x = 56, r = actor(EL.guardiaCS, x, 160, t, { dir: 1, sostiene: [x + 17, 143], sorpresa: entreSi }); lanza(r.mano[0], r.mano[1], 0.04, t, 0); }
  { const x = 250, r = actor(EL.guardiaCS, x, 160, t, { dir: -1, sostiene: [x - 2, 143], sorpresa: mira && !entreSi, triste: sudor, salto: sudor && (t - w) % 0.9 < 0.15 ? 1 : 0 }); lanza(r.mano[0], r.mano[1], -0.04, t, 1);
    if (sudor) { const yy = 136 + Math.round(((t - w) * 6) % 6); R.pset(x + 3, yy, hex('#a8d8ff')); R.pset(x + 3, yy + 1, hex('#6aa8e8')); } }
  if (entreSi) R.icono('!', 61, 120, hex('#fff4c8'));
  T.residenciaDelante(R, t, { encuadre: 'patio', camara: 'cerca', abre: 1 });
};

// ── 8 · el salón de audiencias: Bai Ling la escucha ──────────────────────────────────────────
const p8 = (t) => {
  const g = T.residencia(R, t, { encuadre: 'salon', camara: 'general' });
  const par = @(45.66), inclina = ease((t - @(41.3)) / 0.8) * (1 - ease((t - @(45.0)) / 0.5));
  const asiente = t > par && t < par + 1.3 ? ((t - par) % 0.65 < 0.3 ? 1 : 0) : 0;
  // el escribiente en el estrado, a la izquierda de la mesa
  { const x = 112, r = actor(EL.escribienteCS, x, 140, t, { dir: 1, sostiene: [x + 16, 133 + (Math.sin(t * 7) > 0 ? 1 : 0)] }); R.linea(r.mano[0], r.mano[1], r.mano[0] + 2, r.mano[1] - 5, hex('#3a2a20')); }
  // Bai Ling tras la mesa: se inclina hacia ella y asiente en «pardoned»
  actor(EL.bailingCS, 153 - Math.round(inclina * 2), 133 + Math.round(inclina) + asiente, t, { dir: -1, sinSombra: true, habla: t > @(43.54) && t < par && voz(t) > 0.3, dedo: t > @(44.0) && t < @(45.2), sonrisa: t > par + 0.6 });
  // un criado cruza al fondo con la bandeja del té (por detrás del guardia)
  { const u = cl((t - @(41.6)) / 2.4), xc = lerp(-14, 38, ease(u)); if (u > 0) { const r = actor(EL.cocineraCS, xc, 150, t, { dir: 1, anda: u < 1, sostiene: [xc + 17, 141] }); T.c_gagCS(R, r.mano[0] + 2, r.mano[1] + 1, t, { tipo: 'te', escala: 0.5 }); } }
  T.residenciaDelante(R, t, { encuadre: 'salon', camara: 'general' });
  // ella en la alfombra: habla y, tras el sí, hace una reverencia
  const rev = t > par + 1.0 && t < par + 2.6 ? 1 : 0;
  const llega = cl((t - @(40.98)) / 1.3), xch = lerp(112, 138, ease(llega));
  actor(EL.chingCS, xch, 172 + rev, t, { dir: 1, anda: llega > 0 && llega < 1, habla: t > @(41.6) && t < @(43.4) && voz(t) > 0.3, sonrisa: t > par + 0.4 });
  // los guardias a los lados
  for (const [x, d, k] of [[66, 1, 0], [242, -1, 1]]) { const r = actor(EL.guardiaCS, x, 156, t, { dir: d, sostiene: [x + (d > 0 ? 17 : -2), 140] }); lanza(r.mano[0], r.mano[1], 0, t, k); }
};

// ── 9 · la mesa de la firma: los cuatro sellos ──────────────────────────────────────────────
const sellosT = [@(47.80), @(48.78), @(50.46), @(51.54)];
const SITIOS = [[176, 140, 1], [188, 143, 1], [132, 145, -1], [160, 146, 1]];
const selloJade = (x, y) => { R.rect(x - 3, y - 6, x + 3, y, K); R.rect(x - 2, y - 5, x + 2, y - 1, hex('#4aa07a')); R.rect(x - 2, y - 5, x - 2, y - 1, hex('#8ad0a8')); R.rect(x - 2, y - 1, x + 2, y - 1, hex('#c02a2a')); R.disco(x, y - 8, 2, K); R.pset(x, y - 8, hex('#6ac08a')); R.pset(x - 1, y - 9, hex('#8ad0a8')); };
const p9 = (t) => {
  const sl = sellosT.reduce((a, tk) => a + cl((t - tk) / 0.5), 0) / 4;
  T.residencia(R, t, { encuadre: 'salon', camara: 'cerca', sellos: sl, selloEnMesa: false });
  // a qué sello va: el siguiente que toca (y entre uno y otro, se desplaza)
  let k = 0; while (k < 3 && t > sellosT[k] + 0.35) k++;
  const prevK = Math.max(0, k - 1), dest = SITIOS[k], orig = SITIOS[prevK], mv = k === 0 ? 1 : ease((t - sellosT[prevK] - 0.35) / 0.45);
  const xb = (s) => s[2] > 0 ? s[0] - 16 : s[0] - 4;
  const x = Math.round(lerp(xb(orig), xb(dest), mv)), d = mv < 0.5 ? orig[2] : dest[2];
  const dt = t - sellosT[k], alto = dt > -0.25 && dt < 0.12 ? (dt < 0 ? Math.round(-dt * 24) : 0) : 6;
  const hand = [dest[0], dest[1] - alto];
  const o = { dir: d, sinSombra: true, sostiene: hand, sonrisa: t > sellosT[3] + 0.3, anda: mv > 0 && mv < 1 };
  actor(EL.bailingCS, x, 142, t, o);
  // ella a la derecha, el escribiente a la izquierda con el rollo
  actor(EL.chingCS, 278, 164, t, { dir: -1, sonrisa: t > sellosT[0] + 0.2, habla: false });
  { const r = actor(EL.escribienteCS, 30, 164, t, { dir: 1, sostiene: [50, 150] }); R.rect(r.mano[0] - 1, r.mano[1] - 6, r.mano[0] + 1, r.mano[1] + 4, hex('#f0e8d0')); R.rect(r.mano[0] - 1, r.mano[1] - 7, r.mano[0] + 1, r.mano[1] - 7, hex('#8a5a30')); R.rect(r.mano[0] - 1, r.mano[1] + 5, r.mano[0] + 1, r.mano[1] + 5, hex('#8a5a30')); }
  T.residenciaDelante(R, t, { encuadre: 'salon', camara: 'cerca', sellos: sl, selloEnMesa: false });
  // por delante de la mesa, solo su brazo con el sello (lo demás del cuerpo queda tras el tablero)
  const bx0 = d > 0 ? x + 15 : x - 14, bx1 = d > 0 ? x + 30 : x - 1;
  const ga = globalThis.__actores; globalThis.__actores = null;
  R.recorte([bx0, 128, bx1, 156]); actor(EL.bailingCS, x, 142, t, { ...o, sinSombra: true }); R.recorte(null); globalThis.__actores = ga;
  const hm = R.actor ? hand : hand; selloJade(Math.round(hm[0]), Math.round(hm[1] + 3));
};

// ── 10 · Zhang Bao, oficial de la armada imperial ───────────────────────────────────────────
const p10 = (t) => {
  const t0 = @(52.54), hunt = @(54.38);
  cieloMar(t, { hor: 108, luz: 'dia', sol: [40, 34], islasFuera: [200, 330] });
  // al fondo, la vela roja que huye por el horizonte
  T.c_junco(R, 276 + (t - t0) * 3, 110, t, { escala: 0.22, dir: 1, luz: 'dia', lejos: 0.4, gente: false });
  // los dos juncos imperiales que lo siguen
  T.c_barcoImperial(R, 44, 118, t, { escala: 0.42, dir: 1, luz: 'dia', lejos: 0.2, k: 2 });
  T.c_barcoImperial(R, 260, 122, t, { escala: 0.5, dir: 1, luz: 'dia', lejos: 0.15, k: 3 });
  const pliega = 1 - ease((t - t0 - 0.2) / 2.0);
  const b = T.c_barcoImperial(R, 150, 160, t, { escala: 1.2, dir: 1, luz: 'dia', pliega, estela: 0.5, k: 1 });
  const [px, py] = b.popaAlta, sen = t > hunt;
  actor(EL.zhangbaoImperialCS, px - 7, py, t, { dir: 1, dedo: sen, habla: t > t0 + 0.3 && t < hunt && voz(t) > 0.3, sinSombra: true });
  // la tripulación iza las velas: tiran de la driza
  for (const [cx, k] of [[b.libre[0] + 6, 0], [b.libre[0] + 34, 1]]) { const tira = pliega > 0.02, yy = Math.round(Math.sin(t * 7 + k * 2) * 2);
    const r = actor(k ? EL.pirata3CS : EL.pirataCS, cx, b.sueloEn(cx + 7), t, { dir: -1, sostiene: tira ? [cx + 2, b.sueloEn(cx + 7) - 20 + yy] : undefined, brazos: !tira && sen, sinSombra: true });
    if (tira) R.linea(r.mano[0], r.mano[1], Math.round(b.tope[0]), Math.round(b.tope[1] + 8), hex('#c8a868')); }
};

T.rodar(E, R, [[0, p1], [@(5.92), p2], [@(12.84), p3], [@(17.88), p4], [@(24.67), p5], [@(29.05), p6], [@(34.73), p7], [@(40.98), p8], [@(46.72), p9], [@(52.54), p10]], {
  cartela: '1810', año: 1810,
  efectos: [[@(4.80), 'golpecito'], [@(9.60), 'whoosh'], [@(11.15), 'pop'], [@(15.45), 'whoosh'], [@(15.95), 'tic'], [@(18.6), 'ola'], [@(22.2), 'pasos'],
    [@(26.0), 'pasos'], [@(29.15), 'puerta'], [@(31.3), 'pasos'], [@(36.6), 'masca'], [@(38.3), 'pasos'], [@(45.7), 'golpecito'],
    [@(47.80), 'sello'], [@(48.78), 'sello'], [@(50.46), 'sello'], [@(51.54), 'sello'], [@(53.0), 'rafaga'], [@(54.40), 'campana']],
});
'''

CUENTAS_COM = r'''// CS-CUENTAS (frase 24): LA PAUSA «fíjate», en el estudio de Atom. Cinco planos:
// 1. «And notice this, because the empire had its reasons.» — el estudio entero (⏸ al empezar): Atom junto a la pizarra
//    dibuja a tiza el sombrero de un funcionario (el gorro con su botón y su pluma) y en «reasons» se lleva la mano a la
//    barbilla y le sale un «!».
// 2. «Fighting the fleet cost a fortune and kept failing. The coast was too long to guard.» — la mesa del estudio a doble
//    escala: GAG 7: Atom mueve las cuentas del ábaco, cada vez más deprisa («cost», «failing», «long»), y en «guard» las
//    cuentas salen volando, girando; Atom se encoge con los brazos arriba.
// 3. «And for every pirate they hanged another fisherman with no work took his place,» — INSERTO gris, con bruma: un
//    sampán vacío a la deriva con la red recogida; en «fisherman» otro sampán entra por la derecha con un pescador sin
//    trabajo; en «took his place» salta al sampán vacío y coge la pértiga. Nada de horca.
// 4. «so it was cheaper to buy peace and turn the strongest pirate into the hunter of the rest.» — la carta de cerca: la
//    balanza baja del cielo, se asienta y en «peace» se inclina hacia el rollo sellado; Atom la mira; en «hunter» la
//    ficha roja se da la vuelta hacia las otras fichas, da un saltito y brilla.
// 5. «And that wasn't weakness, it was arithmetic.» — INSERTO sobre el tablero de nogal: llueven las cuentas una a una
//    en su varilla del ábaco grande; Atom, de pie en la mesa, coloca la última en «arithmetic»: clic y destello.
'''

CUENTAS = COMUN + r'''
// ── 1 · el estudio: el sombrero del funcionario en la pizarra ───────────────────────────────
// el trazo del sombrero, punto a punto (ala, copa, botón y pluma de pavo real)
const TRAZO = [];
for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2; TRAZO.push((cx, cy) => [cx + Math.cos(a) * 30, cy + Math.sin(a) * 6]); }
for (let i = 0; i < 44; i++) { const a = Math.PI + i / 44 * Math.PI; TRAZO.push((cx, cy) => [cx + Math.cos(a) * 17, cy - 4 + Math.sin(a) * 17]); }
for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; TRAZO.push((cx, cy) => [cx + Math.cos(a) * 4, cy - 25 + Math.sin(a) * 4]); }
for (let i = 0; i < 30; i++) { const u = i / 30; TRAZO.push((cx, cy) => [cx + 4 + u * 30, cy - 24 - Math.sin(u * 2.6) * 9]); }
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; TRAZO.push((cx, cy) => [cx + 33 + Math.cos(a) * 3, cy - 20 + Math.sin(a) * 3]); }
let PUNTA = null, CENTRO = null;
const p1 = (t) => {
  const raz = @(2.42), dib = cl((t - 0.3) / 2.0);
  let PZ = null; PUNTA = null;
  const g = T.estudio(R, t, { encuadre: 'estudio', camara: 'general', pizarra: (R2, t2, rc) => { PZ = rc;
    const [x0, y0, x1, y1] = rc, cx = Math.round((x0 + x1) / 2), cy = Math.round(y0 + (y1 - y0) * 0.66), ti = hex('#f0f0e4'), ti2 = hex('#b8c8b8');
    // el ala del gorro (elipse), la copa redonda, el botón y la pluma: se dibujan con el trazo grueso de la tiza
    const pasos = Math.round(TRAZO.length * dib);
    for (let i = 0; i < pasos; i++) { const [px, py] = TRAZO[i](cx, cy); R.pset(Math.round(px), Math.round(py), i % 7 === 3 ? ti2 : ti); R.pset(Math.round(px) + 1, Math.round(py), ti2); }
    PUNTA = pasos > 0 && pasos < TRAZO.length ? TRAZO[pasos - 1](cx, cy) : null; CENTRO = [cx, cy];
    // a la izquierda, el junco de tiza de otra pausa, medio borrado
    for (let i = 0; i < 16; i++) if (hh(i, 3, 1) > 0.4) R.pset(x0 + 8 + i, y1 - 10 + Math.round(Math.abs(i - 8) / 4), ti2);
  } });
  T.estudioDelante(R, t, { encuadre: 'estudio', camara: 'general' });
  // Atom, luciérnaga, vuela con la tiza por la pizarra (la tiza va donde va él); en «reasons» se aparta y le sale un «!»
  const pz = PZ ?? g.pizarra, cen = CENTRO ?? [(pz[0] + pz[2]) / 2, pz[1] + 40];
  let lx, ly; if (PUNTA) { lx = PUNTA[0] + 5; ly = PUNTA[1] - 5; } else if (t < 0.3) { lx = lerp(cen[0] - 70, cen[0] + 30, t / 0.3); ly = cen[1] + 10; } else { const u = ease((t - 2.3) / 0.5); lx = lerp(cen[0] + 37, cen[0] + 52, u); ly = lerp(cen[1] - 15, cen[1] - 28, u) + Math.sin(t * 3) * 1.5; }
  T.AT.luciernaga(R, lx, ly, t, { cara: t > raz ? 'sonrisa' : 'normal', dir: -1 });
  if (PUNTA) { R.pset(Math.round(PUNTA[0]) + 1, Math.round(PUNTA[1]) - 1, hex('#ffffff')); R.pset(Math.round(PUNTA[0]) + 2, Math.round(PUNTA[1]) - 2, hex('#ffffff')); R.pset(Math.round(PUNTA[0]) + 3, Math.round(PUNTA[1]) - 3, hex('#e8e8dc')); }
  if (t > raz + 0.1 && t < raz + 1.7) R.icono('!', Math.round(lx) - 3, Math.round(ly) - 22, hex('#fff4c8'));
  iconoPausa(t < 1.2 ? 1 : 0);
};

// ── 2 · GAG 7: el ábaco que se dispara ──────────────────────────────────────────────────────
// los toques del ábaco, cada vez más seguidos: el ritmo sube de 1,2 a 9 por segundo hasta «guard»
const T2 = @(4.38), G = @(9.18);
const toques = (t) => { const u = cl((t - T2) / (G - T2)); return (G - T2) * (1.2 * u + (9 - 1.2) * u * u / 2) / 1; };
const p2 = (t) => {
  const g = T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' });
  const m = g.mesa, cx = Math.round((m[0] + m[2]) / 2) + 18, base = m[3];
  const n = toques(t), cu = []; for (let i = 0; i < 9; i++) { const veces = Math.floor((n - i) / 9) + 1, f = ((n - i) / 9) % 1; cu.push(n < i ? 0 : (veces % 2 ? cl(f * 4) : 1 - cl(f * 4))); }
  const vuelan = ease((t - G) / 1.0);
  const ab = T.c_gagCS(R, cx, base, t, { tipo: 'abaco', cuentas: cu, vuelan });
  // Atom a escala 2 a la izquierda del ábaco: la mano en las cuentas, cada vez más rápida; en «guard» se encoge
  const vol = t > G, vib = !vol && Math.floor(n * 2) % 2 ? 1 : 0;
  const ax = cx - 27 - 24, pose = vol ? 'brazos' : 'senala';
  T.AT.atom(R, ax, base + (vol ? 3 : 0), t, { s: 2, pose, dir: 1, cara: vol ? 'sorpresa' : t > @(6.6) ? 'sorpresa' : 'normal', habla: vol ? 0 : voz(t) * 0.6 });
  if (!vol && t > T2) { const vx = ab.varillas[Math.floor(n) % 9]; for (let k = 0; k < 3; k++) R.pset(vx + 3 + k, base - 30 - vib - k, hex('#fff4c8')); }
  if (vol && t < G + 1.2) R.icono('!', ax - 3, base - 62, hex('#fff4c8'));
};

// ── 3 · el sampán vacío y el pescador sin trabajo ───────────────────────────────────────────
const BRUMA = hex('#c8d0d2');
const red = (x, y) => { for (let i = -6; i <= 6; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0 && Math.abs(i) < 7 - j) R.pset(x + i, y - j, j === 3 ? hex('#5a5040') : hex('#8a8068')); R.pset(x, y - 4, hex('#c83a2a')); };
const p3 = (t) => {
  const t0 = @(10.30), fis = @(12.44), toma = @(13.84);
  cieloMar(t, { hor: 92, luz: 'gris', pajaros: 2 });
  // la aldea de pilotes al fondo, en la bruma
  for (let k = 0; k < 5; k++) { const x = 168 + k * 24, w = 16, y = 82 - (k % 2) * 3; R.poligono([[x - 2, y], [x + w / 2, y - 7], [x + w + 2, y]], hex('#7e888c')); R.rect(x, y, x + w, y + 6, hex('#8e989a')); for (let p = 0; p < 3; p++) R.linea(x + 2 + p * 6, y + 6, x + 2 + p * 6, 92, hex('#7a8486')); }
  // las estacas de las trampas de peces y la bruma que pasa
  for (let k = 0; k < 9; k++) { const x = 18 + k * 33 + (k % 2) * 7, y0 = 104 + (k % 3) * 6; R.linea(x, y0, x, y0 + 14, hex('#4a4a44')); R.pset(x, y0 + 15, hex('#8a9496')); }
  // el sampán vacío a la deriva (gira y se mece despacio), con la red recogida y la pértiga
  const xa = 108 - (t - t0) * 1.5, s = T.c_sampan(R, xa, 150, t, { escala: 2.4, dir: 1, luz: 'gris', rema: false, farol: false, estela: 0 });
  red(Math.round(xa + 18), Math.round(s.sueloEn ? s.sueloEn(xa + 18) : 141));
  // el otro sampán entra por la derecha en «fisherman» y se abarloa
  const ent = ease((t - fis + 0.3) / 1.2), xb = 360 - ent * 140, s2 = T.c_sampan(R, xb, 160, t, { escala: 2, dir: -1, luz: 'gris', rema: ent < 1, farol: false, estela: ent < 1 ? 0.5 : 0 });
  // el pescador: rema de pie en su sampán y en «took his place» salta al vacío y coge la red
  const sal = cl((t - toma) / 0.55), pa = [s.sitios ? s.sitios[2][0] : xa + 20, s.sueloEn ? s.sueloEn(xa + 26) : 142];
  if (sal <= 0) actor(EL.pescadorCS, s2.popa[0] - 7, s2.popa[1], t, { dir: -1, sostiene: ent < 1 ? s2.remo : undefined, triste: true, sinSombra: true, anda: false });
  else { const x0 = s2.popa[0] - 7, y0 = s2.popa[1], x1 = pa[0] + 2, y1 = pa[1], xx = lerp(x0, x1, ease(sal)), yy = lerp(y0, y1, sal) - Math.sin(sal * Math.PI) * 14;
    actor(EL.pescadorCS, xx, yy, t, { dir: -1, sinSombra: sal < 1, sostiene: sal >= 1 ? [x1 + 1, y1 - 6] : undefined, sonrisa: sal >= 1 }); }
  // jirones de bruma que pasan por delante
  for (let k = 0; k < 3; k++) { const bx = ((k * 140 + t * (6 + k * 3)) % 460) - 70, by = 118 + k * 18; for (let j = -5; j <= 5; j++) for (let i = -40; i <= 40; i++) { const q = 1 - (i / 40) ** 2 - (j / 5) ** 2; if (q > 0 && q * 0.5 > tr(bx + i, by + j)) osc(bx + i, by + j, 0.35, BRUMA); } }
};

// ── 4 · la balanza en la carta ──────────────────────────────────────────────────────────────
const p4 = (t) => {
  const t0 = @(15.14), paz = @(16.46), cazador = @(19.08);
  const bal = t < paz ? 0.45 * ease((t - t0 - 0.05) / 1.1) : 0.45 + 0.55 * ease((t - paz) / 0.9);
  const g = T.carta(R, t, { camara: 'cerca', balanza: bal });
  // las otras fichas sueltas, a la izquierda, y la roja que se vuelve hacia ellas
  const otras = [['verde', 62, 124], ['azul', 92, 116], ['blanca', 44, 138], ['amarilla', 112, 132]];
  for (const [c, x, y] of otras) T.c_ficha(R, x, y, t, { color: c, escala: 1.6 * g.escala(y), dir: 1, salto: t > cazador + 0.6 ? cl(Math.sin((t - cazador - 0.6 + x * 0.01) * 9) * 0.3) : 0 });
  const gira = t > cazador, sal = gira && t < cazador + 0.5 ? Math.sin((t - cazador) / 0.5 * Math.PI) : 0;
  const va = ease((t - cazador - 0.5) / 1.0), rx = lerp(168, 146, va), ry = lerp(150, 144, va);
  T.c_ficha(R, rx, ry, t, { color: 'roja', escala: 1.7 * g.escala(ry), dir: gira ? -1 : 1, salto: sal, brillo: gira ? cl(1 - (t - cazador) / 1.2) : 0 });
  if (va > 0 && va < 1) for (let k = 1; k < 4; k++) R.pset(Math.round(rx + 8 + k * 3), Math.round(ry - 3), hex('#3a3a44'));
  // Atom, de pie en el mar pintado, mira bajar la balanza y asiente en «peace»
  const ax = 206, ps = t > paz && t < paz + 1.6 ? 'senala' : t > cazador ? 'piensa' : 'quieto';
  sombra(ax - 7, 151, 11, 0.35);
  T.AT.atom(R, ax, 150, t, { pose: ps, dir: t > cazador - 0.3 ? -1 : 1, cara: t > paz ? 'sonrisa' : 'sorpresa', habla: 0 });
  T.cartaDelante(R, t, { camara: 'cerca', balanza: bal });
};

// ── 5 · INSERTO: las cuentas que vuelven al ábaco ───────────────────────────────────────────
const TAB = R.nuevo(); let tabHecho = false;
const tablero = () => { // el tablero de nogal desde arriba: vetas, nudos, la piedra de tinta, pinceles, el papel con sello y monedas
  const prev = R.usar(TAB);
  const n0 = hex('#4a2a16'), n1 = hex('#6a3c20'), n2 = hex('#8a5230'), n3 = hex('#a86a3e');
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const w = y + Math.sin(x * 0.021 + Math.floor(y / 45) * 1.7) * 6 + Math.sin(x * 0.07 + y * 0.01) * 1.5, v = Math.sin(w * 1.3 + hh(0, Math.floor(w / 3), 1) * 3), n = hh(x >> 2, y, 2);
    R.pset(x, y, v > 0.93 ? n3 : v > 0.55 ? n2 : v < -0.9 ? n0 : (n > 0.93 ? n2 : n < 0.05 ? n0 : n1)); }
  for (let k = 0; k < 4; k++) { const cx = 20 + hh(k, 1, 4) * 280, cy = 10 + hh(k, 1, 5) * 160; for (let r = 5; r > 0; r--) R.anillo(cx, cy, r, r % 2 ? n0 : n1); }
  for (let y = 0; y < 180; y += 45) R.linea(0, y, 319, y, n0);
  // la piedra de tinta con su barra, arriba a la izquierda
  R.rect(222, 24, 266, 50, K); R.rect(223, 25, 265, 49, hex('#3e3e44')); R.rect(223, 25, 265, 25, hex('#5a5a62')); R.rect(227, 29, 261, 45, hex('#2a2a30')); R.rect(232, 33, 256, 41, hex('#141418'));
  R.poligono([[226, 54], [230, 51], [252, 62], [248, 65]], hex('#1a1a1e'));
  // los pinceles en su apoyo, abajo a la izquierda
  for (let k = 0; k < 3; k++) { const y = 170 + k * 4; R.linea(8 + k * 30, y, 70 + k * 30, y - 3, hex('#c8a868')); R.linea(8 + k * 30, y + 1, 70 + k * 30, y - 2, hex('#8a7040')); R.rect(70 + k * 30, y - 5, 76 + k * 30, y - 1, K); R.pset(78 + k * 30, y - 3, K); }
  // el papel con columnas de trazos y el sello rojo (sin caracteres), arriba a la derecha
  R.poligono([[214, 106], [258, 102], [262, 152], [218, 156]], hex('#3a2010')); R.poligono([[216, 104], [258, 100], [260, 150], [220, 154]], hex('#f0e8d0'));
  for (let c = 0; c < 4; c++) for (let s = 0; s < 6; s++) if (hh(c, s, 7) > 0.3) R.rect(224 + c * 9, 108 + s * 6, 225 + c * 9, 111 + s * 6, hex('#2a2420'));
  R.rect(240, 136, 252, 148, hex('#c02a2a')); R.rect(242, 138, 250, 146, hex('#e05a4a')); R.rect(244, 140, 248, 144, hex('#c02a2a'));
  // las monedas de plata con su agujero cuadrado, abajo a la derecha
  for (let k = 0; k < 4; k++) { const x = 222 + k * 14, y = 170 - (k % 2) * 3; R.disco(x, y + 1, 7, n0); R.disco(x, y, 7, K); R.disco(x, y, 6, hex('#c8ccd4')); R.disco(x - 1, y - 1, 4, hex('#e8ecf0')); R.rect(x - 2, y - 2, x + 2, y + 2, n1); R.rect(x - 1, y - 1, x + 1, y + 1, n0); }
  R.usar(prev); tabHecho = true;
};
const p5 = (t) => {
  const t0 = @(20.64), ar = @(22.84);
  if (!tabHecho) tablero();
  R.copiar(TAB);
  // la luz cálida de la lámpara que tiembla sobre el tablero
  const fl = 0.08 + Math.sin(t * 7) * 0.02; for (let y = 0; y < 180; y += 1) for (let x = (y & 1); x < 320; x += 2) { const d = Math.hypot(x - 150, (y - 80) * 1.3); if (d < 150 && (1 - d / 150) * fl * 4 > tr(x, y)) osc(x, y, 0.25, hex('#ffd890')); }
  // la taza de té con su vapor
  { const x = 236, y = 80; R.disco(x, y + 2, 12, hex('#3a2010')); R.disco(x, y, 12, K); R.disco(x, y, 11, hex('#f4f2ec')); R.anillo(x, y, 9, hex('#3a5aa8')); R.disco(x, y, 7, hex('#a8702a')); R.pset(x - 3, y - 3, hex('#d8a858'));
    for (let k = 0; k < 7; k++) { const u = ((t * 0.4 + k / 7) % 1), yy = y - 6 - u * 30, xx = x + Math.sin(u * 5 + t * 1.3 + k) * (2 + u * 4); osc(xx, yy, 0.4 * (1 - u), hex('#ffffff')); osc(xx + 1, yy, 0.3 * (1 - u), hex('#ffffff')); } }
  // el ábaco grande, a escala 3, vacío de cuentas (salieron volando): se pinta a escala 1 y se agranda
  const S = 3, AX = 18, AY = 38, W = 60, H = 40;
  for (let y = 150; y < 160; y++) for (let x = AX + 6; x < AX + 172; x++) if ((x + y) & 1) osc(x + 4, y, 0.45);
  T.AT.escalado(R, () => { T.c_gagCS(R, 30, 37, t, { tipo: 'abaco', vuelan: 1 });
    // la sombra que pinta el ábaco se mezcla con el fondo del recuadro: fuera (la pinto yo en el tablero)
    for (let y = 36; y < 40; y++) for (let x = 0; x < W; x++) { const c = R.pget(x, y), g2 = (c >>> 8) & 255, r2 = c & 255, b2 = (c >>> 16) & 255; if (g2 > r2 + 40 && g2 > b2 + 40) R.pset(x, y, 0xff00ff01 >>> 0); } }, W, H, AX, AY, S);
  // las cuentas que caen una a una en su sitio (el sitio de cada una, en las coordenadas del ábaco a escala 1)
  const X0 = 3, Y = 37, y0 = Y - 34, yv = Y - 22, cuen = [hex('#3a120c'), hex('#7a2a1a'), hex('#b0502e'), hex('#e8906a')];
  const sitios = []; for (let i = 0; i < 9; i++) { const vx = X0 + 5 + Math.round(i * 5.5); sitios.push([vx, y0 + 4], [vx, y0 + 7]); for (let b = 0; b < 5; b++) sitios.push([vx, Y - 4 - b * 3]); }
  const orden = sitios.map((s, i) => [hh(i, 2, 9), i]).sort((a, b) => a[0] - b[0]).map((a) => a[1]);
  const ultI = 8 * 7 + 6, ord2 = orden.filter((i) => i !== ultI); ord2.push(ultI); orden.length = 0; orden.push(...ord2);
  const N = orden.length, ult = orden[N - 1];
  const bola = (bx, by) => { for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) { if (Math.abs(i) === 2 && j !== 0) continue; const c = j === -1 ? cuen[2] : j === 1 ? cuen[0] : cuen[1];
      R.rect(Math.round(bx + i * S), Math.round(by + j * S), Math.round(bx + i * S + S - 1), Math.round(by + j * S + S - 1), c); } R.rect(Math.round(bx - S), Math.round(by - S), Math.round(bx - 1), Math.round(by - S + 1), cuen[3]); };
  for (let q = 0; q < N - 1; q++) { const i = orden[q], tq = t0 + 0.1 + q / (N - 1) * (ar - t0 - 0.45), u = cl((t - tq) / 0.32);
    const [lx, ly] = sitios[i], sx = AX + (lx - 0) * S, sy = AY + ly * S; if (u <= 0) continue;
    const yy = u < 1 ? lerp(sy - 70, sy, u * u) : sy - (t - tq - 0.32 < 0.12 ? 3 : 0); bola(sx, yy); }
  // Atom, de pie en el tablero a la derecha del ábaco, coloca la última en «arithmetic»
  const [lx, ly] = sitios[ult], sx = AX + lx * S, sy = AY + ly * S, pon = ease((t - ar + 0.5) / 0.5);
  const ax = 288, as = 166, cae = t > ar;
  sombra(ax - 7 - 10, as + 1, 34, 0.4);
  const ra = T.AT.atom(R, ax, as, t, { s: 3, pose: cae ? 'saluda' : 'sostiene', dir: -1, cara: cae ? 'sonrisa' : 'normal', habla: 0 });
  const bx = cae ? sx : lerp(ra.mano[0], sx, pon), by = cae ? sy : lerp(ra.mano[1], sy, pon) - Math.sin(pon * Math.PI) * 10;
  bola(bx, by);
  if (cae && t < ar + 0.9) { const u = (t - ar) / 0.9; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = 4 + u * 16; R.pset(Math.round(sx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), hex(k % 2 ? '#fff4c8' : '#ffe080')); } }
};

T.rodar(E, R, [[0, p1], [@(4.38), p2], [@(10.30), p3], [@(15.14), p4], [@(20.64), p5]], {
  año: 1810,
  efectos: [[@(1.0), 'lapiz'], [@(2.45), 'brillo'], [@(5.42), 'tic'], [@(6.86), 'tic'], [@(8.0), 'tic'], [@(8.74), 'tic'], [@(9.20), 'boing'], [@(9.6), 'whoosh'],
    [@(11.0), 'ola'], [@(12.6), 'chof'], [@(13.9), 'chof'], [@(15.6), 'whoosh'], [@(16.0), 'golpecito'], [@(16.5), 'brillo'], [@(19.10), 'pop'],
    [@(21.2), 'tic'], [@(22.0), 'tic'], [@(22.84), 'tic'], [@(22.95), 'brillo']],
});
'''

E['cs-rendicion'] = ('La rendición', RENDICION_COM, con_marcas('cs-rendicion', RENDICION))
E['cs-cuentas'] = ('Las cuentas del imperio', CUENTAS_COM, con_marcas('cs-cuentas', CUENTAS))
