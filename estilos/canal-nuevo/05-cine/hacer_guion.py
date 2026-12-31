"""guion.json del cine a partir de los dos textos (es y en, mismo número de párrafos). Uso: python3 hacer_guion.py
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
te, es = lee(A + '/../historias/05-cine-guion.md'); tn, en = lee(A + '/guion-en.md')
if not en: tn, en = te, es
assert [len(c) for c in es] == [len(c) for c in en], [(i, len(a), len(b)) for i, (a, b) in enumerate(zip(es, en)) if len(a) != len(b)]
# el capítulo 0 se parte: antes de «Esta noche salen unas manos» se oye arrancar el proyector
def parte0(c, corte):
    x = c[0][0]; i = x.index(corte); c[0] = [x[:i].strip(), x[i:]]
parte0(es, 'Esta noche salen'); parte0(en, 'Tonight what shows up')
PAUSA = {(0, 0): 1.4, (1, 1): .6, (1, 2): 1.5, (1, 3): 1.0, (2, 1): 1.2, (2, 2): .9, (2, 3): .8, (3, 0): .8, (3, 2): 1.0, (4, 0): 1.0, (4, 2): .8, (4, 4): .9, (5, 1): 1.0, (6, 1): .6, (6, 3): .9,
         (7, 0): .7, (7, 1): .9, (7, 2): 1.6, (8, 2): .8, (8, 3): 1.2, (9, 1): 1.0, (9, 2): .9, (10, 0): .9, (10, 1): .8, (10, 2): 1.6, (11, 1): 1.3, (11, 2): .9, (12, 1): 1.0, (12, 3): .8,
         (13, 0): 1.3, (13, 1): 1.6, (13, 2): 1.2, (14, 0): .7, (14, 2): .7, (15, 0): 1.1, (15, 1): 1.2, (15, 2): 1.0, (16, 0): .9, (16, 1): 1.2, (16, 2): 1.6, (16, 3): .8, (17, 0): 1.0, (17, 1): 1.6, (17, 2): 1.0, (17, 3): .8,
         (18, 0): 1.0, (18, 1): 1.4, (18, 2): .8, (19, 0): 1.0, (19, 1): .8, (20, 0): 1.4, (20, 1): 1.1, (20, 2): 1.1}
SALIDA = {0: 1.6, 1: 1.6, 2: 1.8, 3: 1.4, 4: 1.4, 5: 1.4, 6: 1.8, 7: 2.0, 8: 1.8, 9: 1.8, 10: 1.8, 11: 1.8, 12: 1.4, 13: 2.4, 14: 2.0, 15: 1.6, 16: 1.6, 17: 2.4, 18: 2.4, 19: 1.8, 20: 14}
ENTRADA = {0: .25, 1: 2.3}
voz = lambda t: re.sub(r'[«»“”]', '', t)
vozen = lambda t: re.sub(r'\bJulián\b', 'Julian', re.sub(r'\bNoa\b', 'Noah', re.sub(r'\bDani\b', 'Danny', voz(t))))
E, n = [], 0
for i, (a, b) in enumerate(zip(es, en)):
    fr = []
    for k, (x, y) in enumerate(zip(a, b)):
        n += 1; f = {'n': n, 'marca': f'p{k}', 'es': x, 'en': y, 'es_voz': voz(x), 'en_voz': vozen(y)}
        if (i, k) in PAUSA: f['pausa'] = PAUSA[i, k]
        fr.append(f)
    E.append({'id': f'c{i:02d}', 'estilo': 'noche', 'titulo': {'es': te[i], 'en': tn[i]}, 'entrada': ENTRADA.get(i, 2.3), 'salida': SALIDA.get(i, 1.0), 'frases': fr})
g = {'serie': 'Canal nuevo', 'numero': 105, 'principal': 'es', 'narracion': 'cuento', 'parrafo_entero': True, 'misma_voz': True, 'tono_parejo': {'es': 121, 'en': 126}, 'pausas': {'respiro': .15, 'parrafo': .45, 'acto': .5, 'entrada': .25, 'salida': .6},
     'voces': {'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es', 'controles': {'mood.valence': .4, 'mood.arousal': .3}, 'headroom': 3}, 'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': .95}}, 'escenas': E}
json.dump(g, open(A + '/guion.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'capítulos', n, 'párrafos', sum(len(f['es'].split()) for e in E for f in e['frases']), 'palabras es', sum(len(f['en'].split()) for e in E for f in e['frases']), 'en')
