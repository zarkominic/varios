#!/usr/bin/env python3
"""Línea de tiempo del canal nuevo: manda el español. Los párrafos españoles van seguidos, con la pausa que pide el guion, y el inglés
(que dura más) se coloca oración a oración detrás del suyo; solo se alarga una pausa española si el inglés se quedaría a más de D s.
Uso: python3 tiempos.py <guion.json> <carpeta build> [--simula] [--d 1.5]
Lee linea-0.json, voz-es-0.wav y voz-en-0.wav (si no están, los copia de linea.json, voz-es.wav y voz-en.wav, recién locutados) y
escribe linea.json, voz-es.wav, voz-en.wav y los dos SRT. No estira ni acelera la voz: solo corta en los silencios."""
import json, os, re, shutil, sys
import numpy as np, soundfile as sf
A = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [A, A + '/../../../atomo/herramientas']
from datos import alinear, nor
from subtitulos import por_palabras, a_norma
G = json.load(open(sys.argv[1])); B = sys.argv[2]; SIM = '--simula' in sys.argv; D = float(sys.argv[sys.argv.index('--d') + 1]) if '--d' in sys.argv else 1.5
for a, b in (('voz-en.wav', 'voz-en-0.wav'), ('voz-es.wav', 'voz-es-0.wav'), ('linea.json', 'linea-0.json')):
    if not os.path.exists(f'{B}/{b}'): shutil.copy(f'{B}/{a}', f'{B}/{b}')
L = json.load(open(B + '/linea-0.json')); X = {}
for l in ('es', 'en'): X[l], SR = sf.read(f'{B}/voz-{l}-0.wav')
def finales(l):   # ZONOS3 a veces acaba el párrafo con la última letra aún sonando (11 en el cine, 01/01/2027, −4…−17 dB): los últimos 70 ms se apagan
    x = X[l]; m = x if x.ndim == 1 else x[:, 0]; h = SR // 200; n = len(m) // h; e = 20 * np.log10(np.sqrt(np.mean(m[:n * h].reshape(n, h) ** 2, 1)) + 1e-6); ref = np.percentile(e, 80); c = 0
    for k in np.where((e[:-45] > ref - 24) & (e[3:-42] < ref - 44))[0]:
        if e[k + 3:k + 43].max() > ref - 44 or np.median(e[max(0, k - 8):k + 1]) < ref - 24: continue   # 200 ms callados detrás
        j = (k + 3) * h; r = int(.07 * SR); w = np.cos(np.linspace(0, np.pi / 2, r)) ** 2; x[j - r:j] = (x[j - r:j].T * w).T; c += 1
    print(f'{l}: {c} finales secos apagados')
if G.get('tono_parejo'):
    for l in X: finales(l)
ABR = re.compile(r'(^|\W)(Mr|Mrs|Ms|Dr|St|Sr|Sra)\.$'); ORA = re.compile(r'[.!?…]+[»"”’)]*$'); GAP, GAPP, MAXP, PARR = .28, .4, 1.5, G['pausas'].get('parrafo', .45) + .1
oid = {l: [(nor(w['p']), w['i'], w['f']) for w in L['palabras'][l]] for l in X}
def oraciones(w):
    S, s = [], 0
    for i, q in enumerate(w):
        # «Mr.» no acaba la oración, ni «…?» si sigue en minúscula («he asks»)
        if i == len(w) - 1 or (ORA.search(q[0]) and not ABR.search(q[0]) and not w[i + 1][0].lstrip('«"“¿¡(')[:1].islower()): S.append((s, i + 1)); s = i + 1
    return S
def casar(A, B):   # si un idioma parte en dos una oración del otro, se unen las dos que mejor cuadran por longitud
    while len(A) != len(B):
        L, M = (A, B) if len(A) > len(B) else (B, A); mal = lambda Q: sum(abs(x[1] / Q[-1][1] - y[1] / M[-1][1]) for x, y in zip(Q, M))
        ops = [L[:i] + [(L[i][0], L[i + 1][1])] + L[i + 2:] for i in range(len(L) - 1)]; L[:] = min(ops, key=mal) if len(L) - 1 == len(M) else min(ops, key=lambda Q: mal(Q[:len(M)]))
    return A, B
def callado(a, b):   # centro del silencio más largo entre a y b en el inglés; None si no hay 0,1 s
    x = X['en']; m = np.arange(a, b, .01); r = np.array([np.sqrt(np.mean(x[int(t * SR):int(t * SR) + int(.01 * SR)] ** 2) + 1e-12) for t in m]) < .004; mej, i = (0, 0), 0
    while i < len(r):
        j = i
        while j < len(r) and r[j]: j += 1
        mej = max(mej, (j - i, i)); i = j + 1
    return m[mej[1]] + mej[0] * .005 if mej[0] >= 10 else None
Y = {l: [] for l in X}; W2 = {l: [] for l in X}; C = {l: [] for l in X}; ini_cap = 0.; juntas = 0; TAR = []; HUE = []; EXT = []; nuevas = []
for n, (e, g) in enumerate(zip(L['escenas'], G['escenas'])):
    P = []; F = g['frases']; fin0 = e['inicio'] + e['duracion']
    for k, f in enumerate(F):   # las oraciones de cada párrafo, en los tiempos de antes
        a, b = (e['inicio'] + e['marcas'][f['marca'] + q] for q in ('', '_fin')); sig = e['inicio'] + e['marcas'][F[k + 1]['marca']] if k + 1 < len(F) else fin0
        es, en = (alinear(f[l], oid[l], a, max(w[2] for w in oid[l] if a - .1 <= w[1] < sig - .05) + .05) for l in ('es', 'en')); Se, Si = casar(oraciones(es), oraciones(en)); assert len(Se) == len(Si), (n, k)
        U, izq = [], a - .1
        for s, (p, q) in enumerate(Si):
            c = callado(max(en[q - 1][2] - .25, en[p][1]), en[q][1] + .1) if q < len(en) else sig - .02
            if U and U[-1]['der'] is None: U[-1].update(q=q, der=c)
            else: U.append(dict(p=p, q=q, es=es[Se[s][0]][1] - a, der=c))
            if c is None: juntas += 1
        for u in U: u['i'], u['f'] = en[u['p']][1], en[u['q'] - 1][2]; u['izq'], izq = izq, u['der']
        P.append(dict(a=a, sig=sig, es=es, en=en, U=U, dur=es[-1][2] - a, pausa=f.get('pausa', PARR)))
    t0 = P[0]['a'] - e['inicio']; z = -9.; A1 = []   # t0 = la entrada del capítulo
    for k, p in enumerate(P):
        t = t0 if k == 0 else A1[-1] + P[k - 1]['dur'] + P[k - 1]['pausa']; falta = max(0, z + GAPP - t - D)
        if k: EXT.append(falta)
        A1.append(t + falta)
        for s, u in enumerate(p['U']):
            q = max(A1[k] + u['es'], z + (GAP if s else GAPP))
            if s: q = min(q, max(z + MAXP, z + GAP))
            u['t'] = q; z = q + u['f'] - u['i']; TAR.append(q - A1[k] - u['es'])
    sal = P[-1]; fines = A1[-1] + sal['dur'] + g.get('salida', G['pausas']['salida']); dur = max(fines, z + .35); HUE.append(dur - fines)
    dur = round(dur * 24) / 24
    nuevas.append((dur, A1, P))
print(f'total {sum(d for d, _, _ in nuevas) / 60:.1f} min (antes {L["duracion"] / 60:.1f}); pausas españolas alargadas {sum(x > .05 for x in EXT)}, suma {sum(EXT):.1f} s, la mayor {max(EXT):.2f}; finales alargados: suma {sum(HUE):.1f}, el mayor {max(HUE):.2f}')
T = np.array(TAR); print(f'inglés detrás del español: mediana {np.median(T):.2f} s, p90 {np.percentile(T, 90):.2f}, peor {T.max():.2f}; adelantado hasta {T.min():.2f}')
if SIM: sys.exit()
TOT = sum(d for d, _, _ in nuevas); N = int(round(TOT * SR)); Y = {l: np.zeros((N,) + X[l].shape[1:]) for l in X}; largas = []
def pon(l, i, j, t):   # el trozo i–j de la voz de antes, en t, con los bordes suavizados
    q = X[l][max(0, int(i * SR)):int(j * SR)].copy(); r = int(.012 * SR); q[:r] = (q[:r].T * np.linspace(0, 1, r)).T; q[-r:] = (q[-r:].T * np.linspace(1, 0, r)).T
    z = int(round(t * SR)); m = min(len(q), N - z); assert z >= 0; Y[l][z:z + m] += q[:m]
def calla(l, j, tope):   # la hora en que Whisper da por acabada la palabra puede adelantarse 0,4 s («treinta y nueve», peluches 15:42, 01/01/2027): se sigue hasta que la voz calla de verdad
    while j < tope and np.sqrt(np.mean(X[l][int(j * SR):int((j + .02) * SR)] ** 2) + 1e-12) > .0025: j += .01
    return min(j + .03, tope)
T0 = 0.; esc = []
for (dur, A1, P), e, g in zip(nuevas, L['escenas'], G['escenas']):
    M = {}
    for k, (p, f) in enumerate(zip(P, g['frases'])):
        t = T0 + A1[k]; d = t - p['a']; cola = calla('es', min(p['sig'] - .02, p['es'][-1][2] + .3), p['sig'] - .02); pon('es', p['a'] - .1, cola, t - .1)
        for w in p['es']: w[1] += d; w[2] += d
        for u in p['U']:
            v = T0 + u['t'] - u['i']; pon('en', u['izq'], calla('en', min(u['der'], u['f'] + .35), u['der']), u['izq'] + v)
            for w in p['en'][u['p']:u['q']]: w[1] += v; w[2] += v
        M[f['marca']], M[f['marca'] + '_fin'] = round(A1[k], 3), round(A1[k] + p['dur'], 3)
        for l in ('es', 'en'):
            w = p[l]; W2[l] += [{'p': q[0], 'i': round(q[1], 3), 'f': round(q[2], 3), 'escena': e['id']} for q in w]
            c = por_palabras(f[l], [{'p': q[0], 'i': q[1], 'f': q[2]} for q in w], w[-1][2]); assert c, (e['id'], k, l); C[l] += [list(q) for q in c]
    esc.append({'id': e['id'], 'estilo': e.get('estilo'), 'inicio': round(T0, 4), 'duracion': round(dur, 4), 'marcas': M}); T0 += dur
for l in Y: sf.write(f'{B}/voz-{l}.wav', Y[l], SR)
json.dump({'fps': 24, 'duracion': round(TOT, 4), 'fotogramas': round(TOT * 24), 'principal': 'es', 'escenas': esc, 'palabras': W2, 'sonido': L['sonido']}, open(B + '/linea.json', 'w'), ensure_ascii=False)
hms = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t // 60 % 60, t % 60, round(t % 1 * 1000) % 1000)
for l in C:
    mov, mal = a_norma(C[l]); open(f'{B}/subtitulos-{l}.srt', 'w').write('\n'.join(f'{i + 1}\n{hms(a)} --> {hms(b)}\n{t}\n' for i, (a, b, t) in enumerate(C[l])))
    print(l, len(C[l]), 'subtítulos; más rápido', round(max(len(t) / (b - a) for a, b, t in C[l]), 1), 'car/s; más corto', round(min(b - a for a, b, _ in C[l]), 2), 's; movidos hasta', round(mov, 2), 's; fuera de norma', len(mal))
    x = np.abs(Y[l] if Y[l].ndim == 1 else Y[l][:, 0]); h = int(.1 * SR); s = x[:len(x) // h * h].reshape(-1, h).max(1) < .01; k = m = 0; R = []
    for i, c in enumerate(list(s) + [False]):
        if c: k += 1
        else:
            if k >= 25: R.append((round((i - k) / 10), round(k / 10, 1)))
            k = 0
    print('  silencios de más de 2,5 s (segundo, duración):', R)
