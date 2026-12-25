// Saca de cada escena el dibujo de 320×180 (RGBA) en dos capas: el mundo (sin la barra del año) y todo. Es lo que
// necesita comp.py para mover la cámara sin mover la barra.
// Los fundidos entre planos se guardan aparte (<id>-fundidos.raw: los dos planos enteros y la máscara), para que cada
// plano siga con su propia cámara mientras se funde con el otro.
// Uso: node cap.mjs <dir de linea.json> <dir de salida> [id,id]   (deja <id>-mundo.raw, -todo.raw, -fundidos.raw y planos.json)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
const [dir, S, solo] = process.argv.slice(2);
const L = JSON.parse(fs.readFileSync(dir + '/linea.json')); fs.mkdirSync(S, { recursive: true });
L.escenas.forEach((e, i, T) => { e.f0 = Math.round(e.inicio * 30); e.f1 = i + 1 < T.length ? Math.round(T[i + 1].inicio * 30) : L.fotogramas; });
const cambia = (f, s) => {
  if (f.endsWith('kits/pixel-retro.js')) {
    const l = "      fundido(bufA, bufB, (t - t0) / fx, modo ?? o.modo ?? 'bayer');"; if (!s.includes(l)) throw Error('pixel-retro.js ha cambiado: no encuentro el fundido');
    return s.replace(l, "      { const m = modo ?? o.modo ?? 'bayer', cero = new Uint32Array(W * H), uno = new Uint32Array(W * H).fill(1); fundido(cero, uno, (t - t0) / fx, m); window.__fundido = { i, a: bufA.slice(), b: bufB.slice(), m: PANT.slice() }; }\n" + l);
  }
  if (!f.endsWith('ag-comun.js')) return s;
  const i = s.indexOf("    const año = typeof o.año"); if (i < 0) throw Error('ag-comun.js ha cambiado: no encuentro la barra');
  return s.slice(0, i) + '    window.__mundo = R.buf.slice();\n' + s.slice(i).replace('    R.presentar();', '    window.__todo = R.buf.slice(); R.presentar();');
};
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css' };
const sv = http.createServer((q, r) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end(); r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] ?? 'application/octet-stream' }); r.end(/\.js$/.test(f) ? cambia(f, fs.readFileSync(f, 'utf8')) : fs.readFileSync(f)); });
await new Promise((r) => sv.listen(0, r));
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const nav = await chromium.launch(), planos = fs.existsSync(S + '/planos.json') ? JSON.parse(fs.readFileSync(S + '/planos.json')) : {}; let mal = 0;
const cola = L.escenas.filter((e) => !solo || solo.split(',').includes(e.id));
const una = async (e) => {
  const N = e.f1 - e.f0, D = Math.ceil(N / 2), p = await nav.newPage({ viewport: { width: 640, height: 360 } });
  p.on('pageerror', (x) => { mal++; console.log('ERROR', e.id, x.message); });
  await p.addInitScript((x) => { window.ESCENA = x; }, { id: e.id, duracion: e.duracion, fps: 30, marcas: e.marcas, voz: e.voz ?? null, cartela: e.cartela ?? null, frases: e.frases ?? null, energia: L.energia.slice(e.f0, e.f1), n: e.n ?? null, veredicto: null, resultados: [] });
  await p.goto(`http://localhost:${sv.address().port}/atomo/plato/escenas/${e.id}.html?captura`); await p.waitForFunction(() => window.__listo === true, null, { timeout: 120000 });
  planos[e.id] = { t: await p.evaluate(() => window.__planos), n: N, f0: e.f0, cartela: !!e.cartela };
  const m = fs.openSync(`${S}/${e.id}-mundo.raw`, 'w'), h = fs.openSync(`${S}/${e.id}-todo.raw`, 'w'), g = fs.openSync(`${S}/${e.id}-fundidos.raw`, 'w'), fun = [];
  for (let k = 0; k < D; k++) {
    const [a, b, fu] = await p.evaluate((t) => { window.__fundido = null; window.__frame(t); const c = (x) => { const u = new Uint8Array(x.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }; const q = window.__fundido; return [c(window.__mundo), c(window.__todo), q && [q.i, c(q.a), c(q.b), c(q.m)]]; }, Math.floor((k * 2) / 30 / (1 / 15) + 1e-6) / 15);
    if (fu) { fun.push([k, fu[0]]); for (const x of fu.slice(1)) fs.writeSync(g, Buffer.from(x, 'base64')); }
    fs.writeSync(m, Buffer.from(a, 'base64')); fs.writeSync(h, Buffer.from(b, 'base64'));
  }
  planos[e.id].fundidos = fun; fs.closeSync(m); fs.closeSync(h); fs.closeSync(g); await p.close(); console.log(e.id, D);
};
await Promise.all([0, 1, 2].map(async () => { while (cola.length) await una(cola.shift()); }));
fs.writeFileSync(S + '/planos.json', JSON.stringify(planos)); await nav.close(); sv.close(); process.exit(mal ? 1 : 0);
