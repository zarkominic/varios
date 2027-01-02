#!/usr/bin/env python3
"""La banda sonora de un vídeo largo del canal nuevo: varias partes (cada una con su tono, su tempo y su solista, el mismo motivo), un ánimo por párrafo.
Uso: python3 musica.py <musica.json> <guion.json> <linea.json> <carpeta de trabajo> <salida.wav> [montaje.json] [--solo n]
Cada parte la toca atomo/herramientas/banda.cjs; aquí se cruzan (3 s) y la música se calla en «callar» y baja en los golpes de la pared (montaje.json)."""
import json, os, subprocess, sys, re, unicodedata
from concurrent.futures import ThreadPoolExecutor
import numpy as np, soundfile as sf
a = [x for x in sys.argv[1:] if not x.startswith('--')]; solo = int(sys.argv[sys.argv.index('--solo') + 1]) if '--solo' in sys.argv else None
if solo is not None: a.remove(str(solo))
P, G, L = (json.load(open(f)) for f in a[:3]); TR, SAL = a[3], a[4]; MON = json.load(open(a[5])) if len(a) > 5 else []
BANDA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../atomo/herramientas/banda.cjs'); X = 3.0
esc = L['escenas']; FIN = L['duracion']; ini = {}
for n, (e, g) in enumerate(zip(esc, G['escenas'])):
    for k, f in enumerate(g['frases']): ini[n, k] = e['inicio'] if k == 0 else e['inicio'] + e['marcas'][f['marca']] - .2
    assert len(P['animos'][str(n)]) in (1, len(g['frases'])), f'cap {n}: {len(P["animos"][str(n)])} ánimos y {len(g["frases"])} párrafos'
T = sorted((t, P['animos'][str(n)][min(k, len(P['animos'][str(n)]) - 1)]) for (n, k), t in ini.items())
cor = [ini[tuple(p['desde'])] for p in P['partes']] + [FIN]
def parte(i):
    A, B = max(0, cor[i] - X / 2), min(FIN, cor[i + 1] + X / 2); d = os.path.join(TR, f'parte{i}'); os.makedirs(d, exist_ok=True)
    tr = [(max(t, A), m) for j, (t, m) in enumerate(T) if (T[j + 1][0] if j + 1 < len(T) else FIN) > A + X and t < B - X]
    E = [{'id': f's{j}', 'inicio': round(t - A, 3), 'duracion': round((tr[j + 1][0] if j + 1 < len(tr) else B) - t, 3), 'marcas': {}} for j, (t, m) in enumerate(tr)]
    lin, plan = {'duracion': round(B - A, 3), 'escenas': E}, {'banda': P['partes'][i]['banda'], 'escenas': [{'id': f's{j}', 'animo': m} for j, (t, m) in enumerate(tr)]}
    json.dump(lin, open(d + '/linea.json', 'w')); json.dump(plan, open(d + '/escenas.json', 'w'))
    r = subprocess.run(['node', BANDA, d, d + '/escenas.json'], capture_output=True, text=True); print(f'parte {i}: {A:.0f}–{B:.0f} s ·', (r.stdout + r.stderr)[-300:].strip(), flush=True)
    assert r.returncode == 0; return A, B, d + '/musica.wav'
with ThreadPoolExecutor(2) as ex: H = list(ex.map(parte, [solo] if solo is not None else range(len(P['partes']))))
if solo is not None: sys.exit()
SR = sf.info(H[0][2]).samplerate; Z = np.zeros((int(FIN * SR) + 1, 2), np.float32)
for A, B, f in H:
    x, r = sf.read(f, dtype='float32', always_2d=True); assert r == SR; i = int(round(A * SR)); m = min(len(x), len(Z) - i); x = x[:m]; w = int(X * SR); k = np.sin(np.linspace(0, np.pi / 2, w))[:, None].astype(np.float32)
    if A > 0: x[:w] *= k
    if B < FIN: x[-w:] *= k[::-1]
    Z[i:i + m] += x
nor = lambda s: re.sub(r'[^a-z0-9ñ ]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.combining(c))).split()
def busca(n, p, frase, fin):
    f = G['escenas'][n]['frases'][p]; a0, b0 = (esc[n]['inicio'] + esc[n]['marcas'][f['marca'] + q] for q in ('', '_fin')); W = [(nor(w['p']), w['i'], w['f']) for w in L.get('palabras', {}).get('es', []) if a0 - .1 <= w['i'] <= b0 + .2]; q = nor(frase)
    v = [w[0][0] if w[0] else '' for w in W]
    for i in range(len(v) - len(q) + 1):
        if v[i:i + len(q)] == q: return W[i + len(q) - 1][2] if fin else W[i][1]
    t = f['es']; j = t.find(frase); assert j >= 0, f'«{frase}» no está en {n}.{p}'; j += len(frase) if fin else 0
    print(f'aviso: «{frase}» por letras'); return a0 + (b0 - a0) * j / len(t)
t = np.arange(len(Z)) / SR; g = np.ones(len(Z), np.float32)
def baja(t0, t1, db, sube=2.0, cae=.5):   # de 1 a db entre t0-cae y t0; vuelve entre t1 y t1+sube
    i, j = max(0, int((t0 - cae) * SR)), min(len(Z), int((t1 + sube) * SR)); u = t[i:j]; k = np.clip(np.minimum((u - t0 + cae) / cae, (t1 + sube - u) / sube), 0, 1); g[i:j] = np.minimum(g[i:j], 10 ** (db * (3 * k ** 2 - 2 * k ** 3) / 20))
for n, p, f1, d1, f2, d2 in P['callar']: baja(busca(n, p, f1, 0) + d1, busca(n, p, f2, 1) + d2, -60)
c = 0
for m in MON:
    for q in m['son']:
        o = q[2] if len(q) > 2 else {}
        if q[1] == 'golpes3': t0 = m['inicio'] + q[0]; baja(t0 - .15, t0 + o.get('n', 3) * o.get('paso', .42) + .3, -16); c += 1
Z *= g[:, None]; sf.write(SAL, Z, SR, subtype='FLOAT')
json.dump({'animos': [m for _, m in T], 'golpes': []}, open(os.path.join(os.path.dirname(SAL) or '.', 'musica-banda.json'), 'w')); print(f'{SAL}: {FIN / 60:.1f} min, {len(H)} partes, {len(P["callar"])} silencios, {c} golpes de pared, pico {np.abs(Z).max():.2f}')
