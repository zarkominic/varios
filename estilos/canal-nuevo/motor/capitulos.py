#!/usr/bin/env python3
"""Rellena {CAPITULOS_ES} y {CAPITULOS_EN} de publicacion.md con el minuto de cada capítulo, sacado de datos.js (los tiempos reales).
Uso: python3 capitulos.py <historia> [--ver]   · con --ver solo los enseña. Repetible: también cambia una lista ya rellena."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)) + '/../' + sys.argv[1]
G = json.load(open(H + '/guion.json')); s = open(H + '/datos.js').read()
D = json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
t, L = 0, {'es': [], 'en': []}
for i, e in enumerate(G['escenas']):
    m = int(t + .999)
    for l in L: L[l].append(f"{m // 60}:{m % 60:02d} {e['titulo'][l]}")
    t += D[str(i)]['dur']
if '--ver' in sys.argv: print('\n'.join(L['es'] + ['', *L['en'], '', f'total {t:.1f} s'])); sys.exit()
f = H + '/publicacion.md'; p = open(f).read()
for l, cab in (('es', 'CAPÍTULOS'), ('en', 'CHAPTERS')):
    p, n = re.subn(cab + r'\n(\{CAPITULOS_\w\w\}|(?:\d+:\d\d .*\n?)+?)(?=\n\n|\n*\Z)', lambda _: cab + '\n' + '\n'.join(L[l]), p); assert n == 1, (l, n)
open(f, 'w').write(p); print(f'{len(L["es"])} capítulos, total {t:.1f} s')
