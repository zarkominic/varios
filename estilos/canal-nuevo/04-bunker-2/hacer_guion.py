"""guion.json de la segunda parte del búnker a partir de los dos textos (es y en, mismo número de párrafos). Uso: python3 hacer_guion.py
Cada «## N · …» es una escena (capítulo) y cada párrafo, una toma de voz. PAUSA: segundos de silencio tras un párrafo, donde suena algo."""
import json, re, os
A = os.path.dirname(os.path.abspath(__file__))
def lee(f):
    c, t = [], []
    if not os.path.exists(f): return None, None
    for b in open(f).read().split('## Cuentas')[0].split('\n\n'):
        b = ' '.join(b.split())
        if b.startswith('## '): t.append(re.sub(r'^## \d+ · ', '', b)); c.append([])
        elif c and b: c[-1].append(b)
    return t, c
te, es = lee(A + '/../historias/04-bunker-2-guion.md'); tn, en = lee(A + '/guion-en.md')
if not en: tn, en = te, es
assert [len(c) for c in es] == [len(c) for c in en], [(i, len(a), len(b)) for i, (a, b) in enumerate(zip(es, en)) if len(a) != len(b)]
# el capítulo 0 se parte: entre las dos frases suenan los tres golpes
def parte0(c, corte):
    x = c[0][0]; i = x.index(corte); c[0] = [x[:i].strip(), x[i:]]
parte0(es, 'En tu calle, cada noche'); parte0(en, 'On your street,')
PAUSA = {(0, 0): 1.5, (1, 0): 1.7, (1, 3): .7, (3, 0): 1.0, (3, 1): 1.0, (3, 2): 1.4, (4, 1): .9, (4, 3): .9, (5, 0): 1.1, (5, 3): .7, (7, 0): .9, (7, 1): .7, (8, 1): .8, (8, 2): 1.5, (8, 3): .7,
         (9, 2): .7, (9, 4): .9, (10, 0): .8, (10, 3): 1.0, (11, 3): .9, (12, 3): 1.2, (13, 0): .8, (13, 1): 1.8, (13, 2): 1.8, (13, 3): 1.4, (14, 1): 1.1, (14, 2): .9, (14, 3): .8,
         (15, 0): 1.0, (15, 1): 1.5, (15, 2): 1.2, (15, 3): 1.1, (16, 0): 1.0, (16, 3): 1.5, (17, 0): .8, (17, 2): 1.4, (17, 3): 1.2}
SALIDA = {0: 1.4, 1: 1.8, 2: 1.4, 3: 1.4, 4: 1.4, 5: 1.4, 6: 2.0, 7: 1.6, 8: 2.0, 9: 1.4, 10: 1.4, 11: 2.2, 12: 1.8, 13: 1.4, 14: 1.8, 15: 2.4, 16: 1.6, 17: 14}
ENTRADA = {0: .25, 1: .3}
voz = lambda t: re.sub(r'[«»“”]', '', t)
vozen = voz
E, n = [], 0
for i, (a, b) in enumerate(zip(es, en)):
    fr = []
    for k, (x, y) in enumerate(zip(a, b)):
        n += 1; f = {'n': n, 'marca': f'p{k}', 'es': x, 'en': y, 'es_voz': voz(x), 'en_voz': vozen(y)}
        if (i, k) in PAUSA: f['pausa'] = PAUSA[i, k]
        fr.append(f)
    E.append({'id': f'c{i:02d}', 'estilo': 'noche', 'titulo': {'es': te[i], 'en': tn[i]}, 'entrada': ENTRADA.get(i, 2.3), 'salida': SALIDA.get(i, 1.0), 'frases': fr})
g = {'serie': 'Canal nuevo', 'numero': 104, 'principal': 'es', 'narracion': 'cuento', 'parrafo_entero': True, 'misma_voz': True, 'pausas': {'respiro': .15, 'parrafo': .45, 'acto': .5, 'entrada': .25, 'salida': .6},
     'voces': {'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es', 'controles': {'mood.valence': .4, 'mood.arousal': .3}, 'headroom': 3}, 'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': .95}}, 'escenas': E}
json.dump(g, open(A + '/guion.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'capítulos', n, 'párrafos', sum(len(f['es'].split()) for e in E for f in e['frases']), 'palabras es', sum(len(f['en'].split()) for e in E for f in e['frases']), 'en')
