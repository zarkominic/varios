"""Los subtítulos otra vez, con los tiempos de linea.json (después de rehacer frases: cada una dura un poco distinto).
    python3 estilos/canal-nuevo/motor/subtitular.py <historia> <build>"""
import difflib, json, os, re, sys, unicodedata
H, B = sys.argv[1:3]; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, A + '/../../../atomo/herramientas')
from subtitulos import por_palabras, a_norma
G = json.load(open(f'{A}/../{H}/guion.json')); L = json.load(open(B + '/linea.json')); hms = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t // 60 % 60, t % 60, round(t % 1 * 1000) % 1000)
for l in ('es', 'en'):
    C = []
    for g, e in zip(G['escenas'], L['escenas']):
        W = [w for w in L['palabras'][l] if w['escena'] == e['id']]; k = 0
        for f in g['frases']:
            n = len(f[l].split()); w = W[k:k + n]; k += n; assert [x['p'] for x in w] == f[l].split(), (l, e['id'], f['es'][:40], [x['p'] for x in w][:6])
            c = por_palabras(f[l], w, w[-1]['f']); assert c, (l, e['id']); C += [list(q) for q in c]
        assert k == len(W), (l, e['id'], k, len(W))
    mov, mal = a_norma(C); s = f'{B}/subtitulos-{l}.srt'; viejo = open(s).read() if os.path.exists(s) else ''
    open(s, 'w').write('\n'.join(f'{i + 1}\n{hms(a)} --> {hms(b)}\n{t}\n' for i, (a, b, t) in enumerate(C)))
    print(l, len(C), 'subtítulos (antes', str(viejo.count('-->')) + '); movidos hasta', round(mov, 2), 's; fuera de norma', len(mal), '; el más rápido', round(max(len(t) / (b - a) for a, b, t in C), 1), 'car/s')
