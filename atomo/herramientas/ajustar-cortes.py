"""Pasa los cortes y las acciones de un borrador de escenas de los tiempos ESTIMADOS a los de la voz real (desde el 60).

Los módulos de borrador-escenas/ se escriben mientras se locuta, y sus fracciones en('marca', f) salen de contar letras y
pausas. Con la voz ya hecha (linea.json), esta orden calcula, por marca, dónde cae de verdad cada palabra y cambia
`const a = (f) => en('marca', f)` por `en('marca', AJ('marca', f))`, con una tabla de puntos (estimado → real): los cortes y
todo lo que va entre ellos se mueve a su palabra, sin tocar nada más de la escena. Se puede repetir: sustituye la tabla.

Uso: python3 atomo/herramientas/ajustar-cortes.py atomo/build/largo/<ep>/linea.json <anclas.json> <carpeta borrador-escenas>
anclas.json: { "escenas2.py": { "vg-morsas": { "morsas": [[0.262, "to the beaches"], …] } } }: la fracción escrita de cada corte y
las palabras con las que empieza (en inglés, como están en el guion). Las marcas que no salgan no se tocan.
"""
import json, re, sys

LIM = lambda p: re.sub(r"[^a-z0-9']", '', p.lower().replace('’', "'"))


def palabras(linea, escena, m0, m1):
    ini = next(e['inicio'] for e in linea['escenas'] if e['id'] == escena)
    r = [(p['p'], p['i'] - ini, p['f'] - ini) for p in linea['palabras']['en'] if p['escena'] == escena]
    return sorted((p for p in r if m0 - 0.05 <= p[1] <= m1 + 0.05), key=lambda q: q[1])


def modelo(ps):
    pos, x = [], 0.0
    for p, _, _ in ps:
        pos.append(x); x += len(LIM(p)) + 1 + (5 if p[-1] in ',;:' else 9 if p[-1] in '.?!' else 0)
    fin = x - (9 if ps[-1][0][-1] in '.?!' else 0)
    return [v / fin for v in pos]


def busca(ps, frase):
    q = [LIM(w) for w in frase.split()]; w = [LIM(p[0]) for p in ps]
    r = [i for i in range(len(w) - len(q) + 1) if w[i:i + len(q)] == q]
    if len(r) != 1: raise SystemExit(f'«{frase}» sale {len(r)} veces en: {" ".join(p[0] for p in ps)}')
    return r[0]


def lin(tabla, x):
    if x <= tabla[0][0]: return tabla[0][1] + x - tabla[0][0]
    for (a, b), (c, d) in zip(tabla, tabla[1:]):
        if x <= c: return b + (d - b) * (x - a) / (c - a)
    return tabla[-1][1] + x - tabla[-1][0]


def simplifica(t, tol=0.003):
    if len(t) < 3: return t
    (a, b), (c, d) = t[0], t[-1]
    k, e = max(((i, abs(b + (d - b) * (x - a) / (c - a) - y)) for i, (x, y) in enumerate(t[1:-1], 1)), key=lambda q: q[1])
    return [t[0], t[-1]] if e < tol else simplifica(t[:k + 1], tol)[:-1] + simplifica(t[k:], tol)


def main():
    linea, anclas, carpeta = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3].rstrip('/')
    for archivo, escenas in anclas.items():
        s = open(f'{carpeta}/{archivo}').read()
        for escena, marcas in escenas.items():
            M = next(e['marcas'] for e in linea['escenas'] if e['id'] == escena)
            i = s.index(f"E['{escena}']"); j = s.find("\nE['", i + 5); j = len(s) if j < 0 else j; b = s[i:j]
            b = re.sub(r"\nconst AJ_T = .*\n", '\n', b); b = re.sub(r"AJ\('(\w+)', ((?:[^()]|\([^()]*\))*)\)", r'\2', b); T = {}
            for marca, cues in marcas.items():
                m0, m1 = M[marca], M[marca + '_fin']; ps = palabras(linea, escena, m0, m1); mod = modelo(ps); real = [(p[1] - m0) / (m1 - m0) for p in ps]
                # los cortes escritos por el agente mandan; entre dos, el modelo reparte
                guia = [(0.0, 0.0)] + [(mod[busca(ps, f)], v) for v, f in cues if 0.01 < v < 0.99] + [(1.0, 1.0)]
                t = [(0.0, real[0])] + [(round(lin(guia, m), 4), r) for m, r in zip(mod, real)][1:] + [(1.0, 1.0)]
                t = [t[0]] + [q for p, q in zip(t, t[1:]) if q[0] > p[0] and q[1] > p[1]]
                T[marca] = [[round(x, 3), round(y, 4)] for x, y in simplifica(t)]
                print(escena, marca, ' '.join(f'{f.split()[0]}…:{v:.3f}→{lin(t, v):.3f}' for v, f in cues))
                n = b.count(f"en('{marca}', "); b = re.sub(rf"en\('{marca}', ((?:[^()]|\([^()]*\))*)\)", rf"en('{marca}', AJ('{marca}', \1))", b)
                if not n: raise SystemExit(f'{escena}: no usa la marca {marca}')
            fun = f"\nconst AJ_T = {json.dumps(T)}, AJ = (m, x) => {{ const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; }};   // estimado → voz real (ajustar-cortes.py)\n"
            k = min(b.index(f"en('{m}', AJ(") for m in marcas); k = b.rindex('\n', 0, k); b = b[:k] + fun + b[k + 1:]
            s = s[:i] + b + s[j:]
        open(f'{carpeta}/{archivo}', 'w').write(s)


main()
