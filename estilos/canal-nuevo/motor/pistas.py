#!/usr/bin/env python3
"""Encaja la voz inglesa oración a oración con la española (la imagen va cortada con las palabras españolas) y escribe los dos SRT por palabras.
Uso: python3 pistas.py <guion.json> <carpeta build>    (lee linea.json, voz-es.wav y voz-en.wav; la inglesa de antes queda en voz-en-0.wav, sus palabras en linea-0.json)
No estira ni toca la voz: solo la corta en los silencios de fin de oración y mueve los trozos."""
import json, os, re, shutil, sys
import numpy as np, soundfile as sf
A = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [A, A + '/../../../atomo/herramientas']
from datos import alinear, nor
from subtitulos import por_palabras, a_norma
G = json.load(open(sys.argv[1])); B = sys.argv[2]
for a, b in (('voz-en.wav', 'voz-en-0.wav'), ('linea.json', 'linea-0.json')):
    if not os.path.exists(f'{B}/{b}'): shutil.copy(f'{B}/{a}', f'{B}/{b}')
L = json.load(open(B + '/linea-0.json')); x, SR = sf.read(B + '/voz-en-0.wav'); y = np.zeros_like(x); ORA = re.compile(r'[.!?…]+[»"”’)]*$'); GAP, MAXP = .28, 1.5
oid = {l: [(nor(w['p']), w['i'], w['f']) for w in L['palabras'][l]] for l in ('es', 'en')}; W2 = {'es': [], 'en': []}; C = {'es': [], 'en': []}; des = []; largo = []; juntas = 0
nivel = lambda a, b: np.sqrt(np.mean(x[int(a * SR):max(int(a * SR) + 1, int(b * SR))] ** 2) + 1e-12)
def oraciones(w):
    S, s = [], 0
    for i, q in enumerate(w):
        if ORA.search(q[0]) or i == len(w) - 1: S.append((s, i + 1)); s = i + 1
    return S
def callado(a, b):   # centro del silencio más largo entre a y b; None si no hay 0,1 s
    m = np.arange(a, b, .01); r = np.array([nivel(t, t + .01) for t in m]) < .004; mej, i = (0, 0), 0
    while i < len(r):
        j = i
        while j < len(r) and r[j]: j += 1
        mej = max(mej, (j - i, i)); i = j + 1
    return m[mej[1]] + mej[0] * .005 if mej[0] >= 10 else None
for n, (e, g) in enumerate(zip(L['escenas'], G['escenas'])):
    for k, f in enumerate(g['frases']):
        a, b = (e['inicio'] + e['marcas'][f['marca'] + q] for q in ('', '_fin')); sig = e['inicio'] + e['marcas'][g['frases'][k + 1]['marca']] if k + 1 < len(g['frases']) else e['inicio'] + e['duracion']
        es, en = alinear(f['es'], oid['es'], a, max(b, sig - .3)), alinear(f['en'], oid['en'], a, max(b, sig - .3)); Se, Si = oraciones(es), oraciones(en); assert len(Se) == len(Si), (n, k)
        T = []   # trozos ingleses: [t0, t1, palabras, inicio español]
        cor = [a - .1]
        for s, (p, q) in enumerate(Si):
            c = callado(max(en[q - 1][2] - .25, en[p][1]), en[q][1] + .1) if q < len(en) else sig - .02
            if c is None: juntas += 1
            T.append([p, q, es[Se[s][0]][1], c])
        U = []   # une las que no tienen silencio
        for t in T:
            if U and U[-1][3] is None: U[-1][1], U[-1][3] = t[1], t[3]
            else: U.append(t)
        ini = [en[u[0]][1] for u in U]; fin = [en[u[1] - 1][2] for u in U]; lim = sig - .35; dur = [f1 - i1 for i1, f1 in zip(ini, fin)]
        tarde = [0] * len(U); z = lim
        for s in range(len(U) - 1, -1, -1): tarde[s] = z - dur[s]; z = tarde[s] - GAP
        z = a - .3; izq = a - .1
        for s, u in enumerate(U):
            t = min(max(u[2], z + GAP if s else a), tarde[s]); t = min(t, z + MAXP) if s else max(a, t); t = max(t, z + .12) if s else t
            i0, i1 = int(izq * SR), int(min(u[3], len(x) / SR) * SR); q = x[i0:i1].copy(); r = int(.012 * SR); q[:r] *= np.linspace(0, 1, r); q[-r:] *= np.linspace(1, 0, r); d = t - ini[s]; j = int(round((izq + d) * SR))
            if j < 0: q = q[-j:]; j = 0
            m = min(len(q), len(y) - j); y[j:j + m] += q[:m]; des.append(t - u[2])
            for w in en[u[0]:u[1]]: w[1] += d; w[2] += d
            z = t + dur[s]; izq = u[3]
        if z > lim + .05: largo.append((n, k, round(z - lim, 2)))
        for l, w, fx in (('es', es, f['es']), ('en', en, f['en'])):
            W2[l] += [{'p': q[0], 'i': round(q[1], 3), 'f': round(q[2], 3), 'escena': e['id']} for q in w]
            c = por_palabras(fx, [{'p': q[0], 'i': q[1], 'f': q[2]} for q in w], w[-1][2]); assert c, (n, k, l); C[l] += [list(q) for q in c]
sf.write(B + '/voz-en.wav', y, SR); L['palabras']['en'] = W2['en']; json.dump(L, open(B + '/linea.json', 'w'), ensure_ascii=False)
hms = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t // 60 % 60, t % 60, round(t % 1 * 1000) % 1000)
for l in C:
    mov, mal = a_norma(C[l]); open(f'{B}/subtitulos-{l}.srt', 'w').write('\n'.join(f'{i + 1}\n{hms(a)} --> {hms(b)}\n{t}\n' for i, (a, b, t) in enumerate(C[l])))
    print(l, len(C[l]), 'subtítulos; más rápido', round(max(len(t) / (b - a) for a, b, t in C[l]), 1), 'car/s; más corto', round(min(b - a for a, b, _ in C[l]), 2), 's; movidos hasta', round(mov, 2), 's; fuera de norma', len(mal))
des = np.array(des); print(f'inglés: {len(des)} oraciones, desfase con la española: mediana {np.median(des):+.2f} s, p10 {np.percentile(des, 10):+.2f}, p90 {np.percentile(des, 90):+.2f}, peor {des[np.argmax(np.abs(des))]:+.2f}; sin silencio para cortar {juntas}; párrafos que no caben {largo}')
