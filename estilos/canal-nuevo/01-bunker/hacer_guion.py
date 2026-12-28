"""guion.json del búnker a partir de los dos textos (es y en, mismo número de párrafos). Uso: python3 hacer_guion.py
Cada «## N · …» es una escena (capítulo) y cada párrafo, una toma de voz. PAUSA: segundos de silencio tras un párrafo, donde suena algo."""
import json, re, os
A = os.path.dirname(os.path.abspath(__file__))
def lee(f):
    c, t = [], []
    if not os.path.exists(f): return None, None
    for b in open(f).read().split('\n\n'):
        b = ' '.join(b.split())
        if b.startswith('## '): t.append(re.sub(r'^## \d+ · ', '', b)); c.append([])
        elif c and b: c[-1].append(b)
    return t, c
te, es = lee(A + '/../historias/01-bunker-guion.md'); tn, en = lee(A + '/guion-en.md')
# el capítulo 0 se parte: entre las dos frases suenan los golpes
def parte0(c, corte):
    x = c[0][0]; i = x.index(corte); c[0] = [x[:i].strip(), x[i:]]
parte0(es, 'Y detrás de esa pared')
if en: parte0(en, 'And behind that wall')
else: tn, en = te, es
assert [len(c) for c in es] == [len(c) for c in en], [(i, len(a), len(b)) for i, (a, b) in enumerate(zip(es, en)) if len(a) != len(b)]
PAUSA = {(0, 0): 1.3, (2, 4): 1.0, (3, 4): 3.4, (4, 3): 1.9, (4, 4): .8, (5, 4): .8, (6, 1): .7, (6, 4): 1.2, (7, 4): 3.6, (8, 1): .7, (9, 4): .6, (13, 3): .6, (14, 3): 2.6, (15, 1): .7, (16, 2): .8}
SALIDA = {0: .5, 1: .7, 3: .5, 9: 2.6, 13: 1.6, 14: 2.6, 15: 2.6, 16: 14}
ENTRADA = {0: .25, 1: .3}
voz = lambda t: re.sub(r'[«»]', '', t)
E, n = [], 0
for i, (a, b) in enumerate(zip(es, en)):
    fr = []
    for k, (x, y) in enumerate(zip(a, b)):
        n += 1; f = {'n': n, 'marca': f'p{k}', 'es': x, 'en': y, 'es_voz': voz(x), 'en_voz': voz(y)}
        if (i, k) in PAUSA: f['pausa'] = PAUSA[i, k]
        fr.append(f)
    E.append({'id': f'c{i:02d}', 'estilo': 'noche', 'titulo': {'es': te[i], 'en': tn[i]}, 'entrada': ENTRADA.get(i, 2.3), 'salida': SALIDA.get(i, 1.0), 'frases': fr})
g = {'serie': 'Canal nuevo', 'numero': 101, 'principal': 'es', 'narracion': 'cuento', 'parrafo_entero': True, 'pausas': {'respiro': .15, 'parrafo': .45, 'acto': .5, 'entrada': .25, 'salida': .6},
     'voces': {'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es', 'controles': {'mood.valence': .4, 'mood.arousal': .3}, 'headroom': 3}, 'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': .95}}, 'escenas': E}
json.dump(g, open(A + '/guion.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'capítulos', n, 'párrafos', sum(len(f['es'].split()) for e in E for f in e['frases']), 'palabras es', sum(len(f['en'].split()) for e in E for f in e['frases']), 'en')
