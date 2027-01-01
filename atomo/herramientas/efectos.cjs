// Uso: node herramientas/efectos.cjs <carpeta_linea> [--hasta segundos] [--ocupado %]
// Sintetiza los efectos de sonido de un episodio en <carpeta_linea>/efectos.wav (estéreo, 48 kHz, 32 bits).
// - Los instantes vienen de <carpeta_linea>/efectos.json, que escribe render-escenas.mjs con lo que declara cada escena.
// - Todo se genera en código con el motor de herramientas/sonido/: no hay muestras ni licencias de terceros.
// - Reglas de mezcla: los efectos son discretos. La voz de Kokoro habla a unos −19 dB RMS y cada efecto se normaliza al
//   nivel de NIVEL (dB RMS en su tramo de 0,4 s más fuerte): entre 10 y 14 dB por debajo de la voz.
// - montar-largo.sh los suma sin pasar por el compresor de la música.
const fs = require('fs');
const path = require('path');
const { SR, TAU, Bus, rng, SVF, OnePole } = require('./sonido/dsp.cjs');
const I = require('./sonido/instruments.cjs');
const MIX = require('./sonido/mix.cjs');

const dir = path.resolve(process.argv[2]);
const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const linea = JSON.parse(fs.readFileSync(path.join(dir, 'linea.json'), 'utf8'));
const lista = Object.values(JSON.parse(fs.readFileSync(path.join(dir, 'efectos.json'), 'utf8'))).flat();
const dur = Number(arg('--hasta', linea.duracion));
const buf = (s) => new Float32Array(Math.ceil(s * SR));

// el glugluteo del pavo: seis sílabas nasales que bajan de tono
function gluglu() {
  const out = buf(0.75), w = rng(5), bp = new SVF(), bp2 = new SVF();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, x = t / 0.75;
    ph += (560 - 180 * x) / SR;
    const saw = 2 * (ph % 1) - 1, sil = Math.pow(Math.max(0, Math.sin(Math.PI * 9 * t)), 2);
    const s = bp.bp(saw, 1250 - 300 * x, 2.5) + bp2.bp(saw, 2600, 4) * 0.4 + w() * 0.03;
    out[i] = s * sil * Math.min(1, t / 0.01) * (1 - x) * 1.6;
  }
  return out;
}

// bocina de coche de los cincuenta: dos notas cuadradas a la vez, filtradas
function claxon({ tono = 1 } = {}) {
  const out = buf(0.4), lp = new OnePole();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, sq = (f) => (Math.sin(TAU * f * tono * t) > 0 ? 1 : -1);
    const env = Math.min(1, t / 0.015) * Math.min(1, (0.4 - t) / 0.05);
    out[i] = lp.lp(sq(392) + sq(494), 1800) * env * 0.35;
  }
  return out;
}

// la bocina de una furgoneta vieja y medio enterrada: larga, ronca y desafinada, con la batería en las últimas. { dur, tono }
function bocina({ dur = 2, tono = 1 } = {}) {
  const out = buf(dur), w = rng(53), lp = new OnePole(), lp2 = new OnePole();
  let a = 0, b = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, cae = 1 - 0.035 * (1 - Math.exp(-t * 1.2)) - 0.012 * Math.sin(TAU * 5.3 * t) * Math.min(1, t), ron = lp2.lp(w(), 60) * 0.05;
    a += (208 * tono * cae * (1 + ron)) / SR;
    b += (253 * tono * cae * (1 - ron)) / SR; // entre la tercera mayor y la menor: desafinada
    const dien = (f) => 2 * (f % 1) - 1, x = Math.tanh((dien(a) + dien(b)) * 1.6) * (0.82 + 0.18 * Math.sin(TAU * 31 * t)) + w() * 0.05;
    out[i] = lp.lp(x, 1500) * Math.min(1, t / 0.03) * Math.min(1, (dur - t) / 0.16) * 0.4;
  }
  return out;
}

// dos pitidos del silbato: uno corto y otro largo
function silbato() {
  const a = I.whistle(0.16), b = I.whistle(0.45), out = buf(0.3 + b.length / SR);
  out.set(a, 0);
  out.set(b, Math.round(0.3 * SR));
  return out;
}

// un caza que pasa: rugido de ruido rosa con el filtro que sube y baja (efecto Doppler) y un retumbo grave
function jet({ dur = 2.6 } = {}) {
  const out = buf(dur), w = rng(31), bp = new SVF(), lp = new OnePole();
  let p = 0;
  for (let i = 0; i < out.length; i++) {
    const x = i / out.length, env = Math.sin(Math.PI * x) ** 1.4;
    p = 0.98 * p + 0.02 * w();
    out[i] = (bp.bp(w(), 500 + 1300 * Math.sin(Math.PI * Math.min(1, x * 1.2)), 0.7) * 0.8 + lp.lp(w(), 160) * 1.5) * env;
  }
  return out;
}
// agua que hierve: burbujas graves cada vez más seguidas sobre un rumor de agua
function burbujas({ dur = 4 } = {}) {
  const out = buf(dur), w = rng(32), lp = new OnePole();
  for (let i = 0; i < out.length; i++) { const x = i / out.length; out[i] = lp.lp(w(), 700) * 0.5 * Math.min(1, x * 3) * Math.min(1, (1 - x) * 4); }
  for (let t = 0.05; t < dur - 0.1; t += 0.03 + 0.18 * (1 - t / dur) * Math.abs(w())) {
    const b = I.pop(260 + 500 * Math.abs(w()), 40 + Math.round(t * 100)), i0 = Math.round(t * SR);
    for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i] * 0.6;
  }
  return out;
}
// zumbido grave que sube, con un temblor leve: el objeto que se eleva
function zumbido() {
  const out = buf(2.4);
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, x = t / 2.4, f = 90 * Math.pow(3.2, x) * (1 + 0.01 * Math.sin(TAU * 6 * t));
    ph += f / SR;
    out[i] = (Math.sin(TAU * ph) + 0.3 * Math.sin(TAU * ph * 2.01)) * Math.min(1, t / 0.4) * Math.min(1, (2.4 - t) / 0.15) * 0.6;
  }
  return out;
}

// motor de avioneta de hélice: zumbido grave con el pulso de las palas, constante y muy bajo (ambiente)
function motor({ dur = 10 } = {}) {
  const out = buf(dur), w = rng(33), lp = new OnePole();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR; ph += 38 / SR;
    const pulso = 0.6 + 0.4 * Math.sin(TAU * ph * 2) ** 2;
    out[i] = (lp.lp(w(), 220) * 2 + Math.sin(TAU * 76 * t) * 0.25) * pulso * Math.min(1, t / 1.5, (dur - t) / 1.5);
  }
  return out;
}
// ambientes con duración (desde el 13: «motor», que es una avioneta, hacía de cortacésped, coche y sopladora). Todos con
// entrada y salida suaves de 0,4 s y { dur } en segundos.
const suave = (t, dur, f = 0.4) => Math.min(1, t / f, (dur - t) / f);
// público de estadio: murmullo de muchas voces (ruido en la banda de la voz, con vaivén lento) y algún «¡oh!» que crece
function publico({ dur = 3, ola = 0 } = {}) {
  const out = buf(dur), w = rng(41), bp1 = new SVF(), bp2 = new SVF(), lp = new OnePole();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, n = w(), vaiven = 0.75 + 0.25 * Math.sin(TAU * 0.7 * t) * Math.sin(TAU * 1.9 * t + 1);
    const oh = ola ? Math.exp(-((t - dur * 0.55) ** 2) / 0.18) * ola : 0;
    out[i] = (bp1.bp(n, 520, 1.2) * 0.9 + bp2.bp(n, 1400 + 300 * oh, 1.6) * (0.4 + oh) + lp.lp(n, 180) * 0.3) * (vaiven + oh) * suave(t, dur);
  }
  return out;
}
// máquina de taller (coser, cortar, cinta): traqueteo regular de golpecitos metálicos sobre un zumbido de motor eléctrico
function maquina({ dur = 3, ritmo = 9 } = {}) {
  const out = buf(dur), w = rng(43), bp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, f = (t * ritmo) % 1, golpe = Math.exp(-f * 38);
    out[i] = (bp.bp(w(), 2400, 3) * golpe * 1.4 + Math.sin(TAU * 100 * t) * 0.12 + Math.sin(TAU * 200 * t) * 0.05) * suave(t, dur, 0.15);
  }
  return out;
}
// coche que pasa o avanza: motor de explosión grave (diente de sierra filtrado) con el ralentí que tiembla
function coche({ dur = 3, rpm = 1 } = {}) {
  const out = buf(dur), w = rng(45), lp = new OnePole(), lp2 = new OnePole();
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR; ph += (34 * rpm + 3 * Math.sin(TAU * 2.3 * t)) / SR;
    const saw = 2 * (ph % 1) - 1;
    out[i] = (lp.lp(saw, 260) * 1.2 + lp2.lp(w(), 400) * 0.5) * suave(t, dur, 0.6);
  }
  return out;
}
// viento continuo en exteriores: ruido rosa que silba entre 300 y 800 Hz con rachas lentas (no es la «rafaga» corta)
function viento({ dur = 4 } = {}) {
  const out = buf(dur), w = rng(47), bp = new SVF();
  let rosa = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR; rosa = rosa * 0.97 + w() * 0.03;
    const racha = 0.6 + 0.4 * Math.sin(TAU * 0.31 * t) * Math.sin(TAU * 0.17 * t + 2);
    out[i] = bp.bp(rosa, 380 + 300 * racha, 1.4) * racha * 4 * suave(t, dur, 0.8);
  }
  return out;
}
// destello al sol: tres campanitas agudas que se desvanecen
function brillo() {
  const out = buf(1.6);
  [96, 100, 103].forEach((m, k) => { const b = I.bell(440 * 2 ** ((m - 69) / 12), 0.25), i0 = Math.round(k * 0.09 * SR); for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i] * 0.5; });
  return out;
}
// lápiz que garabatea y palmada en la frente
const lapiz = () => I.scribble(1.0);
const palmada = () => I.thud(180, 0.04);

// la camioneta que arranca: tres petardeos y el motor que se aleja
function arranque() {
  const out = buf(2.2), m = motor({ dur: 2.2 });
  for (let i = 0; i < out.length; i++) out[i] = m[i] * Math.max(0, 1 - i / out.length) * 1.6;
  [0.05, 0.18, 0.3].forEach((t0) => { const b = I.thud(70, 0.05), i0 = Math.round(t0 * SR); for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i]; });
  return out;
}
// la oveja que mastica papel de aluminio: crujidos cortos
function masca() { const out = buf(1.2), w = rng(41); for (let k = 0; k < 6; k++) { const i0 = Math.round(k * 0.18 * SR); for (let i = 0; i < 0.05 * SR; i++) out[i0 + i] += w() * Math.exp(-i / (0.012 * SR)) * 0.8; } return out; }
// flash de cámara de los cuarenta: chasquido y el zumbido agudo que se carga
function flash() { const out = buf(0.8), w = rng(42); let ph = 0; for (let i = 0; i < out.length; i++) { const t = i / SR; ph += (2000 + 3000 * t) / SR; out[i] = (t < 0.02 ? w() : 0) + Math.sin(TAU * ph) * 0.08 * Math.min(1, t / 0.1) * Math.exp(-t * 3); } return out; }

// pitido de radar, teléfono de los cincuenta, golpecito en el cristal, cerrojo, avalancha de papel, interruptor de la luz
const bip = () => { const out = buf(0.18); for (let i = 0; i < out.length; i++) { const t = i / SR; out[i] = Math.sin(TAU * 1320 * t) * Math.exp(-t * 18) * 0.6; } return out; };
function ring() { const out = buf(0.9); for (let i = 0; i < out.length; i++) { const t = i / SR; out[i] = (Math.sin(TAU * 900 * t) + Math.sin(TAU * 1100 * t)) * (Math.sin(TAU * 22 * t) > 0 ? 0.4 : 0.1) * Math.min(1, (0.9 - t) / 0.05); } return out; }
const toc = () => I.woodTick(2.2);
function cerrojo() { const out = buf(0.4), a = I.thud(300, 0.03), b = I.woodTick(1.6); out.set(a.subarray(0, Math.min(a.length, out.length))); const i0 = Math.round(0.12 * SR); for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i]; return out; }
function avalancha() { const out = buf(1.4), w = rng(43); for (let k = 0; k < 14; k++) { const f = I.paperFwip(0.6 + 0.4 * Math.abs(w()), 50 + k), i0 = Math.round(k * 0.06 * SR); for (let i = 0; i < f.length && i0 + i < out.length; i++) out[i0 + i] += f[i] * 0.7; } const d = I.thud(90, 0.12), i0 = Math.round(0.6 * SR); for (let i = 0; i < d.length && i0 + i < out.length; i++) out[i0 + i] += d[i]; return out; }
const interruptor = () => I.tvClick();

// café que salpica y teléfono que se cuelga
function chof() { const out = buf(0.6), w = rng(44), lp = new OnePole(); for (let i = 0; i < out.length; i++) { const t = i / SR; out[i] = lp.lp(w(), 1800) * Math.exp(-t * 9) * (t > 0.25 ? 0.4 : 1); } return out; }
function cuelga() { const out = buf(0.5), a = I.thud(140, 0.05), b = I.woodTick(0.8); out.set(a.subarray(0, Math.min(a.length, out.length))); const i0 = Math.round(0.06 * SR); for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i] * 0.6; return out; }

// el periódico que golpea el suelo del porche, un sello de goma y un maullido corto
const golpecito = () => I.thud(160, 0.04);
const sello = () => I.thud(110, 0.06);
function miau() { const out = buf(0.7); let ph = 0; for (let i = 0; i < out.length; i++) { const t = i / SR, x = t / 0.7, f = 500 + 450 * Math.sin(Math.PI * Math.min(1, x * 1.3)); ph += f / SR; const e = Math.sin(Math.PI * x); out[i] = (Math.sin(TAU * ph) * 0.6 + Math.sin(TAU * ph * 2) * 0.25 + Math.sin(TAU * ph * 3) * 0.1) * e * 0.7; } return out; }

// tecleo de máquina de escribir: golpes secos irregulares y una campanilla al final de línea
function tecleo({ dur = 3 } = {}) { const out = buf(dur), w = rng(45); for (let t = 0.05; t < dur - 0.1; t += 0.07 + 0.08 * Math.abs(w())) { const b = I.woodTick(1.6 + 0.3 * w()), i0 = Math.round(t * SR); for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i] * 0.7; } const c = I.bell(2600, 0.3), i0 = Math.round((dur - 0.4) * SR); for (let i = 0; i < c.length && i0 + i < out.length; i++) out[i0 + i] += c[i] * 0.4; return out; }

// timbre de bicicleta (dos toques), la puerta de casa que se abre (crujido grave y el pestillo), la firma con pluma y el
// aviso de descarga del ordenador
function timbre() { const out = buf(0.9); for (const t0 of [0, 0.16]) { const b = I.bell(2350, 0.12, 1.6, 1.5), i0 = Math.round(t0 * SR); for (let i = 0; i < b.length && i0 + i < out.length; i++) out[i0 + i] += b[i] * 0.7; } return out; }
function puerta() { const out = buf(1.1), w = rng(46), lp = new OnePole(); let ph = 0; for (let i = 0; i < out.length; i++) { const t = i / SR; ph += (95 + 40 * Math.sin(t * 9) + 30 * t) / SR; out[i] = (Math.sin(TAU * ph) * 0.5 + lp.lp(w(), 700) * 0.4) * Math.sin(Math.PI * Math.min(1, t / 0.9)) * (Math.sin(TAU * 31 * t) > -0.2 ? 1 : 0.5); }
  const c = I.woodTick(1.4); for (let i = 0; i < c.length && i < out.length; i++) out[i] += c[i] * 0.8; return out; }
const firma = () => I.scribble(1.1, 47);
// un ladrido corto y alegre: armónicos que caen de tono, con un soplo de ruido al principio
function guau() { const out = buf(0.3), w = rng(48), lp = new OnePole(); let ph = 0; for (let i = 0; i < out.length; i++) { const t = i / SR, f = 560 - 900 * Math.min(0.25, t); ph += f / SR; let v = 0; for (let k = 1; k <= 6; k++) v += Math.sin(TAU * ph * k) / k * (k === 3 || k === 4 ? 1.6 : 1); out[i] = (v * 0.5 + lp.lp(w(), 2500) * (t < 0.03 ? 0.6 : 0.1)) * Math.min(1, t / 0.006) * Math.exp(-t * 14); } return out; }
const aviso = () => I.ting(88);
// desde el episodio 12 (huracanes): el trueno (un golpe grave con el chasquido de ruido que se apaga), la ráfaga de
// viento, un golpe de lluvia y una ola que rompe (cortos: con colas largas el episodio pasaba del 65 % de tiempo con
// efectos)
function trueno() {
  const out = buf(1.5), a = I.subBoom(1.5, 55, 24), b = I.noiseSweep(1.3, 1500, 250, { q: 0.6, pink: true, seed: 37, shape: (x) => Math.exp(-3 * x) * (1 - x) });
  for (let i = 0; i < out.length; i++) out[i] = (a[i] ?? 0) + (b[i] ?? 0) * 0.8;
  return out;
}
const rafaga = () => I.noiseSweep(1.1, 300, 900, { q: 0.6, pink: true, seed: 31, shape: (x) => Math.pow(Math.sin(Math.PI * x), 1.5) });
const lluvia = () => I.noiseSweep(1.5, 4200, 3600, { q: 0.4, seed: 33, shape: (x) => Math.min(1, x * 4) * Math.min(1, (1 - x) * 4) });
const ola = () => I.noiseSweep(1.1, 600, 2400, { q: 0.5, pink: true, seed: 35, shape: (x) => (x < 0.3 ? x / 0.3 : Math.exp(-(x - 0.3) * 4)) });

// Desde el 17 (aprobadas por el usuario el 31/10/2026): una campana de iglesia y un carro de madera, que faltaban para el
// patio del Temple, la catedral de Valencia y los carros de los hospitalarios.
// campana: los parciales de una campana de bronce (hum, prima, tercera menor, quinta, nominal…) con caídas largas y un
// poco de batido; o.nota (midi, 57 por omisión), o.lejos (true: más apagada y con menos ataque)
function campana({ nota = 57, lejos = false } = {}) {
  const len = 3.2, out = buf(len), f = 440 * 2 ** ((nota - 69) / 12);
  const P = [[0.5, 0.55, 2.6], [1, 0.8, 2.0], [1.2, 0.5, 1.6], [1.5, 0.35, 1.3], [2, 0.45, 1.1], [2.5, 0.22, 0.7], [3, 0.18, 0.5], [4.2, 0.1, 0.3]];
  for (const [r, a, d] of P) {
    if (lejos && r > 2.6) continue;
    const fr = f * r, b = 0.6 + r * 0.3;
    for (let i = 0; i < out.length; i++) { const t = i / SR; out[i] += a * Math.exp(-t / d) * Math.sin(2 * Math.PI * fr * t) * (1 + 0.08 * Math.sin(2 * Math.PI * b * t)); }
  }
  const ataque = lejos ? 0.02 : 0.004;
  for (let i = 0; i < out.length; i++) out[i] *= Math.min(1, i / SR / ataque) * (lejos ? 0.6 : 1);
  return out;
}
// carro: el rodar de unas ruedas de madera sobre piedra (ruido grave que tiembla), los golpes de las juntas del empedrado
// y el chirrido del eje; o.largo (s, 1,6 por omisión)
function carro({ largo = 1.6 } = {}) {
  const out = buf(largo), rodar = I.noiseSweep(largo, 180, 140, { q: 0.5, pink: true, seed: 41, shape: (x) => Math.min(1, x * 5) * Math.min(1, (1 - x) * 5) });
  for (let i = 0; i < out.length; i++) out[i] = (rodar[i] ?? 0) * (0.7 + 0.3 * Math.sin(2 * Math.PI * 7 * i / SR));
  for (let t = 0.08, k = 0; t < largo - 0.15; t += 0.21 + 0.05 * Math.sin(k * 1.7), k++) {
    const g = I.woodTick(0.55 + 0.1 * (k % 3)), i0 = Math.round(t * SR);
    for (let i = 0; i < g.length && i0 + i < out.length; i++) out[i0 + i] += g[i] * 0.55;
  }
  const chirrido = I.noiseSweep(0.35, 1800, 2300, { q: 6, seed: 43, shape: (x) => Math.sin(Math.PI * x) });
  const i1 = Math.round(largo * 0.45 * SR);
  for (let i = 0; i < chirrido.length && i1 + i < out.length; i++) out[i1 + i] += chirrido[i] * 0.25;
  return out;
}


// ── desde el 43 ──
// la pausa: una cinta que se frena (un acorde que baja de tono y se apaga en 0,55 s)
function tapestop() {
  const L = 0.55, out = buf(L), lp = new OnePole();
  let ph = [0, 0, 0];
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, x = t / L, v = Math.pow(1 - x, 1.6);
    let s = 0;
    [220, 277, 330].forEach((f, k) => { ph[k] += f * v / SR; s += Math.sin(TAU * ph[k]) + 0.3 * Math.sin(TAU * 2 * ph[k]); });
    out[i] = lp.lp(s / 3, 0.25 + 0.5 * v) * Math.min(1, t / 0.01) * (1 - x * x);
  }
  return out;
}
// pasos suaves en tierra: n golpes sordos de ruido grave
function pasos({ n = 4, ritmo = 0.36 } = {}) {
  const out = buf(n * ritmo + 0.2), w = rng(11), bp = new SVF();
  for (let k = 0; k < n; k++) {
    const i0 = Math.round((k * ritmo + 0.02 * Math.sin(k * 2.3)) * SR), L = Math.round(0.09 * SR), a = k % 2 ? 0.8 : 1;
    for (let i = 0; i < L && i0 + i < out.length; i++) { const x = i / L; out[i0 + i] += bp.bp(w(), 380 + 120 * (k % 2), 1.4) * Math.exp(-x * 5) * a; }
  }
  return out;
}
// el graznido de una oca: dos «honk» nasales
function oca({ n = 2 } = {}) {
  const out = buf(n * 0.28 + 0.1), bp = new SVF(), bp2 = new SVF(), w = rng(7);
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, k = Math.floor(t / 0.28), u = (t % 0.28) / 0.2;
    if (k >= n || u > 1) { out[i] = 0; continue; }
    ph += (330 + 60 * Math.sin(Math.PI * u) - 40 * k) / SR;
    const saw = 2 * (ph % 1) - 1, s = bp.bp(saw, 1100, 3) + bp2.bp(saw, 2300, 5) * 0.5 + w() * 0.04;
    out[i] = s * Math.sin(Math.PI * u) * 1.4;
  }
  return out;
}
// pájaros que pían a lo lejos: gorjeos cortos que suben
function pajaros({ n = 4 } = {}) {
  const out = buf(n * 0.22 + 0.2), r = rng(23);
  for (let k = 0; k < n; k++) {
    const i0 = Math.round((k * 0.22 + 0.05 * r()) * SR), L = Math.round(0.08 * SR), f0 = 3200 + 500 * r();
    let ph = 0;
    for (let i = 0; i < L && i0 + i < out.length; i++) { const x = i / L; ph += (f0 + 1400 * x) / SR; out[i0 + i] += Math.sin(TAU * ph) * Math.sin(Math.PI * x) * 0.6; }
  }
  return out;
}

const RECETAS = {
  tapestop, pasos, oca, pajaros,
  campana, carro,
  timbre, puerta, firma, aviso, guau,
  tecleo,
  golpecito, sello, miau,
  boom: () => I.subBoom(1.6, 60, 28),
  chof, cuelga,
  bip, ring, toc, cerrojo, avalancha, interruptor,
  jet, burbujas, zumbido, motor, brillo, lapiz, palmada, arranque, masca, flash, papel: () => I.paperFwip(0.8), tic: () => I.woodTick(1.3),
  gluglu,
  trueno, rafaga, lluvia, ola,
  publico, maquina, coche, viento,
  boing: () => I.boing(),
  claxon,
  bocina,
  silbato,
  vapor: () => I.noiseSweep(0.9, 5000, 2500, { q: 0.7, shape: (x) => Math.sin(Math.PI * Math.min(1, x * 3)) * (1 - x) }),
  pop: () => I.pop(1300),
  whoosh: () => I.noiseSweep(0.55, 250, 2200, { q: 0.9, pink: true }),
  // aldeas que se encienden: escala pentatónica que sube, nota a nota
  aldea: ({ k = 0 } = {}) => I.marimba(69 + [0, 2, 4, 7, 9][k % 5] + 12 * Math.floor(k / 5)),
};
// nivel (dB RMS) y posición (−1 izquierda, 1 derecha) de cada efecto; las aldeas se solapan, por eso van más bajas
const NIVEL = { guau: [-30, -0.1], timbre: [-31, -0.3], puerta: [-31, 0.2], firma: [-32, 0.1], aviso: [-33, 0.2], gluglu: [-30, 0.3], boing: [-29, -0.2], claxon: [-31, -0.5], bocina: [-27, -0.3], silbato: [-32, 0.1], vapor: [-34, 0.1],
  pop: [-28, 0], whoosh: [-32, 0], aldea: [-35, 0], jet: [-24, 0], burbujas: [-33, 0.1], zumbido: [-31, 0],
  motor: [-36, 0], tecleo: [-33, 0.2], golpecito: [-30, 0.2], sello: [-27, 0.3], miau: [-30, 0.2], boom: [-30, 0], chof: [-30, 0.3], cuelga: [-30, 0], bip: [-33, 0.4], ring: [-30, -0.3], toc: [-30, 0.3], cerrojo: [-29, 0.4], avalancha: [-26, 0], interruptor: [-30, 0], arranque: [-30, 0.4], masca: [-33, 0.1], flash: [-31, -0.3], papel: [-31, 0], brillo: [-30, 0.2], lapiz: [-32, 0.2], palmada: [-28, -0.2], tic: [-34, 0],
  trueno: [-28, 0], rafaga: [-33, 0], lluvia: [-36, 0], ola: [-33, 0],
  publico: [-37, 0], maquina: [-35, 0.2], coche: [-35, 0], viento: [-37, 0],
  campana: [-33, -0.2], carro: [-34, 0],
  tapestop: [-29, 0], pasos: [-36, 0], oca: [-33, 0.2], pajaros: [-38, -0.2] };
// nivel de un efecto: el RMS de su tramo de 0,4 s más fuerte (un caza que pasa empieza en silencio y luego ruge)
const rms = (b) => {
  const n = Math.min(b.length, Math.round(0.4 * SR)), c = new Float64Array(b.length + 1);
  for (let i = 0; i < b.length; i++) c[i + 1] = c[i] + b[i] * b[i];
  let m = 0; for (let i = 0; i + n <= b.length; i += Math.round(0.05 * SR)) m = Math.max(m, c[i + n] - c[i]);
  return 10 * Math.log10(m / n + 1e-20);
};

// Densidad: medir-sonido.py pide que algún efecto suene entre el 40 y el 65 % del tiempo (ventanas de 0,5 s por encima de
// −45 dB). Si se pasa de OCUPADO, se quitan efectos de relleno (los de QUITABLES, nunca los de un gag) uno a uno, por
// grupos: primero los golpes cortos, luego los ambientes y solo al final truenos y motores; dentro del grupo, el que más
// ventanas deja en silencio. Se avisa de cada uno.
const OCUPADO = Number(arg('--ocupado', 62)) / 100, VENT = 0.5, UMBRAL = 10 ** (-45 / 10);
const QUITABLES = [['pop', 'tic', 'golpecito', 'brillo', 'papel', 'lapiz', 'whoosh', 'toc', 'bip'],
  ['rafaga', 'ola', 'lluvia', 'vapor', 'burbujas', 'interruptor', 'flash', 'zumbido', 'tecleo', 'viento', 'publico', 'maquina', 'campana', 'carro', 'pasos', 'pajaros'], ['trueno', 'motor', 'coche']];
const eventos = lista.filter((e) => e[0] < dur).map(([t, nombre, o = {}]) => {
  if (!RECETAS[nombre]) throw new Error(`efecto desconocido: ${nombre}`);
  const [db, pan] = NIVEL[nombre], b = RECETAS[nombre](o), g = 10 ** ((db - rms(b)) / 20);
  // la energía que pone en cada ventana (en mono, como la mide medir-sonido.py)
  const w = Math.round(VENT * SR), i0 = Math.round(t * SR), en = new Map();
  for (let i = 0; i < b.length; i++) { const k = Math.floor((i0 + i) / w); en.set(k, (en.get(k) || 0) + (b[i] * g) ** 2 / w * 0.5); }
  const P = nombre === 'aldea' ? -0.6 + 0.1 * (o.k ?? 0) : o.pan ?? pan;
  // un NaN en un efecto (en el 14, la «aldea» sin o.k) estropea toda la pista y el montaje falla al final: se para aquí
  if (!Number.isFinite(g) || !Number.isFinite(P) || b.some((x) => !Number.isFinite(x))) throw new Error(`efecto con NaN: ${nombre} en t=${t} (${JSON.stringify(o)})`);
  return { t, nombre, o, b, g, pan: P, en, vivo: true };
});
const nV = Math.floor(dur / VENT), E = new Float64Array(nV + 64);
for (const e of eventos) for (const [k, v] of e.en) E[k] += v;
const ocupadas = () => { let n = 0; for (let k = 0; k < nV; k++) if (E[k] > UMBRAL) n++; return n; };
let llenas = ocupadas();
const quitados = [];
while (llenas / nV > OCUPADO) {
  let mejor = null, gana = 0;
  for (const grupo of QUITABLES) {
    for (const e of eventos) {
      if (!e.vivo || !grupo.includes(e.nombre)) continue;
      let g = 0; for (const [k, v] of e.en) if (k < nV && E[k] > UMBRAL && E[k] - v <= UMBRAL) g++;
      if (g > gana) { mejor = e; gana = g; }
    }
    if (mejor) break;
  }
  if (!mejor) break;
  mejor.vivo = false; for (const [k, v] of mejor.en) E[k] -= v; llenas -= gana; quitados.push(`${mejor.nombre} ${mejor.t.toFixed(2)}`);
}
if (quitados.length) console.log(`densidad: quito ${quitados.length} efectos de relleno: ${quitados.join(', ')}`);
console.log(`ocupado: ${(100 * llenas / nV).toFixed(0)} % (máximo ${OCUPADO * 100})`);

const bus = new Bus(Math.ceil(dur * SR));
for (const e of eventos) if (e.vivo) bus.addMono(e.b, e.t, e.g, e.pan);
MIX.writeWav(path.join(dir, 'efectos.wav'), bus);
console.log(`efectos.wav: ${eventos.filter((e) => e.vivo).length} efectos en ${dur.toFixed(1)} s`);
