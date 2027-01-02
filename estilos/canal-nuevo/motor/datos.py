#!/usr/bin/env python3
"""Tiempos de cada palabra del guion español por capítulo -> datos.js (window.VOZ[n] = {dur, p:[{i,f,w:[[palabra,i,f]…]}…]}).
Uso: python3 datos.py <guion.json> <salida.js> [linea.json]   (sin linea.json, tiempos provisionales por letras)"""
import json, sys, re, difflib, unicodedata
g, L = (json.load(open(sys.argv[1])), json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None) if __name__ == '__main__' else (None, None)
nor = lambda s: re.sub(r'[^a-z0-9ñ]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.combining(c)))
def alinear(texto, oid, a, b):
    """[[palabra del guion, i, f]…] a partir de lo que oyó Whisper [(palabra normal, i, f)…] entre a y b"""
    W = texto.split(); q = [nor(w) for w in W]; pos = [None] * len(W); H = [o for o in oid if a - .05 <= (o[1] + o[2]) / 2 <= b + .3]
    for x in difflib.SequenceMatcher(None, q, [h[0] for h in H], autojunk=False).get_matching_blocks():
        for i in range(x.size): pos[x.a + i] = (H[x.b + i][1], H[x.b + i][2])
    i = 0; ult = a   # lo que no casa se reparte por letras entre lo que sí
    while i < len(W):
        if pos[i]: ult = pos[i][1]; i += 1; continue
        j = i
        while j < len(W) and not pos[j]: j += 1
        sig = pos[j][0] if j < len(W) else b; tot = sum(len(w) + 1 for w in W[i:j]); c = ult
        for k in range(i, j): d = (sig - ult) * (len(W[k]) + 1) / tot; pos[k] = (c, c + d); c += d
        i = j; ult = sig
    return [[w, x[0], x[1]] for w, x in zip(W, pos)]
sal = {}
for n, e in enumerate(g['escenas'] if __name__ == '__main__' else []):
    if L:
        z = L['escenas'][n]; assert z['id'] == e['id']; dur = z['duracion']; t0 = z['inicio']
        tr = [(z['marcas'][f['marca']], z['marcas'][f['marca'] + '_fin']) for f in e['frases']]
        oid = [(nor(w['p']), w['i'] - t0, w['f'] - t0) for w in L['palabras']['es'] if w['escena'] == e['id']]
    else:
        t = e.get('entrada', .3); tr = []
        for k, f in enumerate(e['frases']):
            d = len(f['es']) / 17.6; tr.append((t, t + d)); t += d + f.get('pausa', .55)
        dur = t - e['frases'][-1].get('pausa', .55) + e.get('salida', .5)
    P = []
    for (a, b), f in zip(tr, e['frases']):
        W = alinear(f['es'], oid if L else [], a, b)
        P.append({'i': round(a, 3), 'f': round(b, 3), 'w': [[w, round(i, 2), round(z, 2)] for w, i, z in W]})
    sal[n] = {'dur': round(dur, 3), 'p': P}
if __name__ == '__main__': open(sys.argv[2], 'w').write('window.VOZ=' + json.dumps(sal, ensure_ascii=False, separators=(',', ':')) + ';\n')
if __name__ == '__main__': print('total', round(sum(s['dur'] for s in sal.values()) / 60, 1), 'min', [round(s['dur']) for s in sal.values()])
