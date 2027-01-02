#!/usr/bin/env python3
"""Efectos de sonido de un vídeo del canal nuevo: los del búnker (hechos aquí) y los de atomo/herramientas/efectos.cjs.
Uso: python3 sonido.py <montaje.json> <carpeta de trabajo> <salida.wav>
montaje.json lo escribe `node vista.mjs --montaje`: [{cap, inicio, dur, son:[[t, receta, {opciones}]…]}…], t en segundos del capítulo."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; AQUI = os.path.dirname(os.path.abspath(__file__)); EFE = os.path.join(AQUI, '../../../atomo/herramientas/efectos.cjs')
R = np.random.default_rng(11); N = lambda s: int(s * SR); T = lambda s: np.arange(N(s)) / SR
def banda(x, a, b, o=2):
    if a and b: return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
    return sosfilt(butter(o, b or a, 'low' if b else 'high', fs=SR, output='sos'), x)
ruido = lambda s: R.standard_normal(N(s)); exp = lambda t, k: np.exp(-t * k)
def env(s, a=.05, r=.15): t = T(s); return np.clip(t / a, 0, 1) * np.clip((s - t) / r, 0, 1)
def eco(x, L, cola=.4):
    y = np.concatenate([x, np.zeros(N(cola))])
    for d, g in L: k = N(d); y[k:k + len(x)] += x * g
    return y
CUARTO = ((.031, .32), (.057, .24), (.093, .17), (.141, .11), (.21, .07))
def pon(L, dur):  # suma [(t, señal)…]
    y = np.zeros(N(dur) + 1)
    for t, x in L: i = N(t); e = min(len(y), i + len(x)); y[i:e] += x[:e - i] if e > i else 0
    return y
def golpe(lejos=0):
    t = T(.9); f = 62 + 58 * exp(t, 38); g = np.sin(2 * np.pi * np.cumsum(f) / SR) * exp(t, 11)
    x = g + np.convolve(ruido(.9), np.ones(40) / 40, 'same') * exp(t, 60) * 2.2 * (1 - .8 * lejos) + np.sin(2 * np.pi * 182 * t) * exp(t, 34) * .5 * (1 - lejos)
    x = eco(x, CUARTO); return (banda(x, None, 900 - 640 * lejos) if lejos else x) / np.max(np.abs(x))
def golpes3(o):
    n, p = int(o.get('n', 3)), o.get('paso', .42); return pon([(i * p, golpe(o.get('lejos', 0)) * R.uniform(.92, 1)) for i in range(n)], n * p + 1.2)
def cucharon(o):
    n, p = int(o.get('n', 3)), o.get('paso', .4)
    def uno(): t = T(.5); return sum(np.sin(2 * np.pi * h * t) * exp(t, k) * g for h, k, g in ((1130, 26, .5), (2480, 38, .32), (3900, 60, .2))) + golpe()[:N(.5)] * .7 + banda(ruido(.5), 1500, 6000) * exp(t, 160) * .6
    return pon([(i * p, uno()) for i in range(n)], n * p + .6)
def manivela(o):
    v, d = o.get('vueltas', 3), o.get('dur', 3.); per = d / v; L = []
    for i in range(int(np.ceil(v))):
        q = per * .46; t = T(q); k = R.uniform(.95, 1.05); f = k * (760 + 520 * np.sin(np.pi * t / q) ** 1.4 + 18 * np.sin(2 * np.pi * 31 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
        L.append((i * per + per * .1, (np.sin(ph) + .5 * np.sin(2 * ph) + .28 * np.sin(3 * ph) + .12 * np.sin(5 * ph)) * np.sin(np.pi * t / q) ** .8 * (.7 + .3 * np.sin(2 * np.pi * 47 * t)) * .5))
        for j in range(3): t = T(.08); L.append((i * per + per * (.62 + j * .13), (np.sin(2 * np.pi * (300 + 90 * j) * t) * exp(t, 70) + banda(ruido(.08), 900, 3500) * exp(t, 90) * .5) * .5))
    x = pon(L, d + .3); aire = banda(ruido(d + .3), 180, 900) * .05 * env(d + .3, .5, .4); m = min(len(x), len(aire)); return eco(x[:m] + aire[:m], CUARTO[:3])
def sirena(o):
    d, l = o.get('dur', 3.), o.get('lejos', 0); t = T(d); per = 5.2; u = (t % per) / per
    hz = 210 + 250 * np.where(u < .42, np.sin(np.clip(u / .42, 0, 1) * np.pi / 2) ** 1.2, np.where(u < .7, 1, np.cos(np.clip((u - .7) / .3, 0, 1) * np.pi / 2) ** 1.1)); ph = 2 * np.pi * np.cumsum(hz) / SR
    x = sum(np.sin(ph * m * r + m) * g for r in (1, 1.2) for m, g in ((1, 1), (2, .5), (3, .34), (4, .16), (5, .1))) * env(d, .1, .25); x = eco(x, ((.11, .4), (.23, .3), (.37, .2)), .5); return banda(x, None, 3200 - 2500 * l)
def retumbo(o):
    d = o.get('dur', 4.); t = T(d); x = banda(ruido(d), 22, 95, 2) * 4 * (.7 + .3 * np.sin(2 * np.pi * .7 * t + 1)) + banda(ruido(d), 90, 320) * .5; return x * env(d, min(1.2, d * .25), d * .4)
def agua(o):
    d = o.get('dur', 3.); t = T(d); x = banda(ruido(d), 500, 5200) * (.7 + .3 * banda(ruido(d), None, 9) * 20) * .5; L = []
    for i in range(int(d * 16)): q = R.uniform(.03, .08); tt = T(q); f = R.uniform(380, 1300); L.append((R.uniform(0, d - .1), np.sin(2 * np.pi * (f * tt + f * 3 * tt ** 2)) * np.sin(np.pi * tt / q) * R.uniform(.2, .7)))
    y = pon(L, d); return (x + y[:len(x)]) * env(d, .08, .25)
def gota(o):
    t = T(.22); f = 620 + 900 * (t / .22) ** 1.5; return eco(np.sin(2 * np.pi * np.cumsum(f) / SR) * exp(t, 26) * np.clip(t / .004, 0, 1), ((.06, .35), (.13, .22), (.22, .12)), .5)
def metal(o):
    t = T(.6); k = o.get('tono', R.uniform(.9, 1.15)); return eco(sum(np.sin(2 * np.pi * h * k * t) * exp(t, q) * g for h, q, g in ((880, 14, .5), (1725, 18, .45), (2610, 24, .3), (4120, 34, .2))) + banda(ruido(.6), 2000, 8000) * exp(t, 180) * .5, CUARTO[:3])
def lata(o):  # una lata hueca que toca otra: más fina, más aguda y más corta que «metal»
    r = np.random.default_rng(int(o.get('n', 0)) + 23); t = T(.42); f0 = r.uniform(760, 980); x = sum(a * np.sin(2 * np.pi * f0 * k * t + r.uniform(0, 6)) * np.exp(-t * d) for k, a, d in ((1, .8, 26), (1.83, .7, 19), (2.94, .5, 24), (4.27, .3, 34)))
    c = r.normal(size=len(t)) * np.exp(-t * 190) * .5; return eco((x + c) * np.clip(t / .0012, 0, 1), CUARTO, .35)
def roce(o):
    d = o.get('dur', 2.); t = T(d); f = o.get('ritmo', 2.6); a = np.abs(np.sin(np.pi * f * t)) ** .7; return (banda(ruido(d), 1300, 5200) * .8 + banda(ruido(d), 300, 900) * .6) * (.15 + .85 * a) * (1 + .5 * banda(ruido(d), None, 60) * 6) * env(d, .04, .12)
def tiza(o):
    d = o.get('dur', 1.); L = []; q = 0
    while q < d - .12: s = R.uniform(.09, .24); s = min(s, d - q); x = banda(ruido(s), 2300, 7500) * env(s, .012, .04); t = T(.03); x[:len(t)] += np.sin(2 * np.pi * 1700 * t[:len(x)]) * exp(t[:len(x)], 200) * 1.5; L.append((q, x)); q += s + R.uniform(.03, .1)
    return pon(L, d + .1)
def pala(o):
    t = T(.42); return (banda(ruido(.42), 250, 2600) * np.sin(np.pi * np.clip(t / .26, 0, 1)) ** .6 * exp(t, 5) + np.sin(2 * np.pi * (95 - 60 * t) * t) * exp(t, 22) * .8 + banda(ruido(.42), 1800, 6000) * exp(np.abs(t - .06), 40) * .35)
def tierra(o):
    d = o.get('dur', .8); t = T(d); return (banda(ruido(d), 200, 1800) * (.4 + .6 * np.abs(banda(ruido(d), None, 26)) * 14)) * env(d, .03, d * .6)
def crujido(o):
    d = o.get('dur', 1.4); L = []; q = 0
    while q < d - .1: s = R.uniform(.03, .12); t = T(s); f = R.uniform(240, 520); L.append((q, (np.sign(np.sin(2 * np.pi * f * t * (1 + .3 * t / s))) * .3 + np.sin(2 * np.pi * f * 1.9 * t) * .4) * np.sin(np.pi * t / s) * R.uniform(.4, 1))); q += s * R.uniform(.5, 1.5)
    return eco(banda(pon(L, d + .1), 160, 2400), CUARTO)
def derrumbe(o):
    d = o.get('dur', 2.8); t = T(d); x = banda(ruido(d), 28, 160) * 4 * exp(t, 1.6) * np.clip(t / .03, 0, 1) + banda(ruido(d), 200, 2400) * exp(t, 1.9) * .7; L = [(R.uniform(0, .9) ** 1.5 * d * .6, golpe(.3) * R.uniform(.2, .8)) for _ in range(9)]; return x + pon(L, d)[:len(x)]
def cristal(o):  # un vidrio que revienta y los trozos que caen
    d = o.get('dur', 1.8); t = T(d); L = [(0, golpe(.2)[:N(.5)] * .5)]
    for i in range(int(46 * d)):
        q = R.uniform(.08, .32); u = T(q); f = R.uniform(2100, 7600); L.append((R.uniform(0, 1) ** 2.2 * (d - .35), (np.sin(2 * np.pi * f * u) + .5 * np.sin(2 * np.pi * f * 1.47 * u) + .3 * np.sin(2 * np.pi * f * 2.09 * u)) * exp(u, R.uniform(14, 40)) * R.uniform(.08, .5)))
    x = banda(ruido(d), 2500, 11000) * exp(t, 11) * .9 + banda(ruido(d), 900, 3200) * exp(t, 24) * .8; return eco(x + pon(L, d)[:len(x)], CUARTO[:3])
def latido(o):
    n = int(o.get('n', 3)); L = []
    for i in range(n):
        for k, g in ((0, 1), (.2, .7)): t = T(.25); L.append((i * .92 + k, np.sin(2 * np.pi * (52 - 40 * t) * t) * exp(t, 16) * g))
    return pon(L, n * .92 + .4)
def voz(d, f0, F, a, r=.05, soplo=.25):  # vocal sintética sin palabras
    t = T(d); f = f0(t); ph = np.cumsum(f) / SR; s = 2 * (ph % 1) - 1 + ruido(d) * soplo; return sum(banda(s, c * .88, c * 1.12) * g for c, g in F) * env(d, a, r)
def risa(o):
    l = o.get('lejos', .7); L = [(i * .2 + .02 * i, voz(.15, lambda t, i=i: 178 - i * 7 - 90 * t, ((640, 1), (1080, .8), (2400, .25)), .015, .08) * (1 - i * .1)) for i in range(int(o.get('n', 6)))]; x = eco(pon(L, 1.7), CUARTO); return banda(x, 90, 1500 - 1150 * l)
def tos(o):
    l = o.get('lejos', .4); L = []
    for k, d, g in ((0, .16, 1), (.3, .13, .8), (.95, .2, 1), (1.3, .3, .9)): L.append((k, (voz(d, lambda t: 150 - 200 * t, ((520, 1), (1150, .9), (2300, .5)), .006, .06, 1.6) + banda(ruido(d), 400, 3000) * exp(T(d), 16) * .8) * g))
    return banda(eco(pon(L, 1.9), CUARTO), 90, 3600 - 2700 * l)
def radio(o):
    d = o.get('dur', 3.); t = T(d); x = banda(ruido(d), 700, 3400) * (.5 + .3 * np.sin(2 * np.pi * .6 * t)); f = 900 + 500 * np.sin(2 * np.pi * .23 * t); x += np.sin(2 * np.pi * np.cumsum(f) / SR) * .12; c = R.random(N(d)) > .9996; x += np.convolve(c * 1., exp(T(.004), 900), 'same') * 3; return x * env(d, .05, .2)
def rueda(o):
    d = o.get('dur', .9); t = T(d); f = 190 + 60 * np.sin(np.pi * t / d); ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sin(ph) + .6 * np.sin(2.7 * ph) + .4 * np.sin(5.1 * ph)) * (.4 + .6 * np.abs(np.sin(np.pi * 9 * t))) * env(d, .08, .2) * .5; y = eco(x, CUARTO); y[N(d * .92):N(d * .92) + N(.3)] += metal({'tono': .42})[:N(.3)] * .7; return y
def raya(o):
    d = o.get('dur', .5); return banda(ruido(d), 500, 2600) * env(d, .05, .2) * .8
def respira(o):
    d = o.get('dur', 2.4); t = T(d); return banda(ruido(d), 350, 2200) * np.sin(np.pi * np.clip(t / (d * .42), 0, 1)) ** 2 + banda(ruido(d), 250, 1300) * np.sin(np.pi * np.clip((t - d * .5) / (d * .5), 0, 1)) ** 2
def lluviaB(o):
    d = o.get('dur', 5.); l = o.get('lejos', 0); x = banda(ruido(d), 900, 7000) * .5 + banda(ruido(d), 200, 900) * .3; L = [(R.uniform(0, d - .05), np.sin(2 * np.pi * R.uniform(700, 2400) * T(.03)) * exp(T(.03), 130) * R.uniform(.1, .5)) for _ in range(int(d * 40))]; return banda((x + pon(L, d)[:len(x)]) * env(d, .5, .6), None, 9000 - 8300 * l)
# Peluches: la musiquilla del tiovivo (melodía propia, vals en re menor). `tararea`: el Cazador, boca cerrada, grave y sin prisa; `organillo`: el tiovivo, tubos suaves, nada de campanitas
VALS = ((62, 2), (65, 1), (69, 2), (67, 1), (65, 1), (64, 1), (65, 1), (62, 3), (58, 2), (62, 1), (65, 2), (64, 1), (61, 1), (64, 1), (67, 1), (62, 3))
def tararea(o):
    d = o.get('dur', 6.); p = o.get('paso', .46); k = int(o.get('nota', 0)); t0 = .05; f = []; a = []
    while t0 < d:
        m, n = VALS[k % len(VALS)]; k += 1; L = n * p; f.append((t0, L, 440 * 2 ** ((m - 12 - 69) / 12))); t0 += L
    t = T(d); F = np.zeros(len(t)); A = np.zeros(len(t))
    for a0, L, h in f: i, e = N(a0), min(len(t), N(a0 + L)); F[i:e] = h; u = np.arange(max(0, e - i)) / SR; A[i:e] = np.clip(u / .09, 0, 1) * (1 - .55 * np.clip(u / L, 0, 1)) * np.clip((L - u) / .07, 0, 1)
    F[F == 0] = f[0][2]; g = N(.05); F = np.convolve(np.pad(F, g // 2, 'edge'), np.ones(g) / g, 'same')[g // 2:g // 2 + len(t)] * (1 + .006 * np.sin(2 * np.pi * 4.7 * t))
    ph = 2 * np.pi * np.cumsum(F) / SR; x = sum(np.sin(h * ph) * w for h, w in ((1, 1), (2, .5), (3, .2), (4, .09), (5, .05))) * A + banda(ruido(d), 180, 900) * A * .1
    return banda(eco(x * env(d, .1, .3), CUARTO), 70, 1500 - 1000 * o.get('lejos', 0))
def organillo(o):
    d = o.get('dur', 8.); p = o.get('paso', .3); L = []; t0 = 0; k = 0
    def tubo(m, s, g): t = T(s); f = 440 * 2 ** ((m - 69) / 12); ph = 2 * np.pi * f * t + .05 * np.sin(2 * np.pi * 5.6 * t); return (np.sin(ph) + .28 * np.sin(2 * ph) + .22 * np.sin(3 * ph) + banda(ruido(s), f, f * 3) * .03) * env(s, .035, .06) * g
    while t0 < d:
        m, n = VALS[k % len(VALS)]; k += 1; L.append((t0, tubo(m, n * p * .96, .8))); t0 += n * p
    for b, r in enumerate(range(int(d / (3 * p)) + 1)):
        q = (38, 38, 34, 38, 34, 38, 33, 38)[b % 8]; L += [(r * 3 * p, tubo(q + 12, p * .9, .5))] + [(r * 3 * p + i * p, tubo(q + 24 + z, p * .5, .18)) for i in (1, 2) for z in (0, 3 if q in (38,) else 4, 7)]
    return banda(eco((lambda z: z * env(len(z) / SR + .01, .2, .6)[:len(z)])(pon([(a, x) for a, x in L if a < d], d)), CUARTO), 80, 3200 - 2500 * o.get('lejos', .4))
def puntada(o):   # el hilo que entra en la tela y se aprieta solo: toque seco, roce que sube y tirón
    a = T(.03); t = T(.26); z = banda(ruido(.26), 900, 3800) * np.sin(np.pi * t / .26) ** 2 * (.5 + .5 * np.sin(2 * np.pi * (60 + 260 * t) * t) ** 2); q = T(.12)
    return pon([(0, banda(ruido(.03), 500, 2600) * exp(a, 140) * 2), (.03, z), (.27, np.sin(2 * np.pi * (190 - 500 * q) * q) * exp(q, 42) * .9)], .42)
def gancho(o):   # un gancho de hierro que se suelta y la barra que cimbra; con cae:1, el golpe blando de algo grande de tela
    t = T(.9); x = sum(np.sin(2 * np.pi * h * t) * exp(t, k) * g for h, k, g in ((410, 9, .5), (1030, 15, .35), (1710, 26, .2))) + np.concatenate([banda(ruido(.02), 800, 5000), np.zeros(N(.9) - N(.02))]); L = [(0, x * .7)]
    if o.get('cae'): L.append((.42, blando({})))
    return eco(pon(L, 1.5), CUARTO)
def blando(o):   # un cuerpo de peluche que cae o pisa
    t = T(.35); return np.sin(2 * np.pi * (74 - 60 * t) * t) * exp(t, 15) + banda(ruido(.35), 120, 900) * exp(t, 22) * .9
MIAS = dict(tararea=(tararea, -27, .1), organillo=(organillo, -33, 0), puntada=(puntada, -26, 0), gancho=(gancho, -28, 0), blando=(blando, -27, 0),
            golpes3=(golpes3, 'pico', .72), cucharon=(cucharon, 'pico', .5), manivela=(manivela, -32, 0), sirena=(sirena, -29, 0), retumbo=(retumbo, -25, 0), agua=(agua, -32, 0), gota=(gota, -31, .1), metal=(metal, -31, .1), lata=(lata, -32, .1), roce=(roce, -31, 0), tiza=(tiza, -33, -.15), pala=(pala, -29, 0), tierra=(tierra, -31, 0),
            crujido=(crujido, -29, 0), derrumbe=(derrumbe, -22, 0), latido=(latido, -28, 0), cristal=(cristal, -24, .1), tos=(tos, -25, .2), risa=(risa, -28, .25), radio=(radio, -34, .1), rueda=(rueda, -30, -.1), raya=(raya, -34, 0), respira=(respira, -33, 0), lluvia=(lluviaB, -34, 0))
def nivel(x, r, o):
    _, v, _p = MIAS[r]
    if v == 'pico': return x / np.max(np.abs(x)) * _p * (1 - .45 * o.get('lejos', 0)) * o.get('g', 1)
    n = min(len(x), N(.4)); c = np.cumsum(np.concatenate([[0], x ** 2])); m = np.max((c[n:] - c[:-n])[::N(.02)]) / n; return x * 10 ** (v / 20) / np.sqrt(m + 1e-12) * o.get('g', 1)
if __name__ == '__main__':
    M = json.load(open(sys.argv[1])); W = sys.argv[2]; os.makedirs(W, exist_ok=True); fin = max(m['inicio'] + m['dur'] for m in M); Y = np.zeros((N(fin) + SR, 2), np.float32); cuenta = {}; malas = set()
    conocidas = open(EFE).read()
    for m in M:
        i0 = N(m['inicio']); otros = []
        for t, r, o in m['son']:
            cuenta[r] = cuenta.get(r, 0) + 1
            if r in MIAS:
                x = nivel(MIAS[r][0](o), r, o); p = 0 if MIAS[r][1] == 'pico' else MIAS[r][2]; p = o.get('pan', p); i = i0 + N(max(0, t)); e = min(len(Y), i + len(x)); assert np.isfinite(x).all(), (r, o)
                Y[i:e, 0] += (x[:e - i] * min(1, 1 - p)).astype(np.float32); Y[i:e, 1] += (x[:e - i] * min(1, 1 + p)).astype(np.float32)
            elif r + ':' in conocidas or r + ',' in conocidas: otros.append([max(0, t), r, o])
            else: malas.add(r)
        d = os.path.join(W, f"cap{m['cap']:02d}"); os.makedirs(d, exist_ok=True); json.dump({'duracion': m['dur']}, open(d + '/linea.json', 'w')); json.dump({'x': otros}, open(d + '/efectos.json', 'w'))
        if otros:
            q = subprocess.run(['node', EFE, d], capture_output=True, text=True); assert q.returncode == 0, q.stderr[-600:]
            a, sr = sf.read(d + '/efectos.wav', dtype='float32', always_2d=True); assert sr == SR; e = min(len(Y), i0 + len(a)); Y[i0:e] += a[:e - i0]; os.remove(d + '/efectos.wav')
    if malas: print('RECETAS QUE NO EXISTEN:', malas)
    pico = float(np.abs(Y).max()); sf.write(sys.argv[3], Y, SR, subtype='FLOAT'); print('efectos', sum(cuenta.values()), 'pico', round(pico, 2), 'min', round(fin / 60, 1), dict(sorted(cuenta.items(), key=lambda q: -q[1])))
