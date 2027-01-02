"""guion.json del hotel a partir de los dos textos (es y en, mismo número de párrafos). Uso: python3 hacer_guion.py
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
te, es = lee(A + '/../historias/03-hotel-guion.md'); tn, en = lee(A + '/guion-en.md')
if not en: tn, en = te, es
assert [len(c) for c in es] == [len(c) for c in en], [(i, len(a), len(b)) for i, (a, b) in enumerate(zip(es, en)) if len(a) != len(b)]
PAUSA = {(1, 4): 1.0, (2, 0): .8, (2, 3): 1.0, (2, 4): .8, (4, 1): .8, (5, 0): .9, (5, 3): 1.0, (6, 1): 1.0, (8, 1): 1.2, (8, 3): .9, (9, 0): 1.8, (9, 2): 1.0, (10, 6): 1.2, (11, 4): .9, (12, 1): .8,
         (13, 0): .8, (14, 0): .9, (14, 1): 1.0, (14, 2): 2.4, (15, 0): 1.2, (15, 3): 1.2, (15, 5): 1.4, (16, 3): 1.0, (16, 4): 1.4, (17, 2): 1.2, (17, 3): 1.6, (17, 5): 1.4, (17, 6): 1.0, (18, 1): 2.2, (18, 2): 1.4, (18, 4): 1.0, (18, 5): .9}
SALIDA = {0: 1.4, 1: 1.6, 4: 1.2, 7: 1.4, 9: 1.8, 12: 1.6, 14: 1.4, 16: 1.6, 17: 2.2, 18: 14}
ENTRADA = {0: .25, 1: .3}
HAB = {'101': ('ciento uno', 'one oh one'), '106': ('ciento seis', 'one oh six'), '108': ('ciento ocho', 'one oh eight'), '110': ('ciento diez', 'one ten'), '205': ('doscientos cinco', 'two oh five'), '207': ('doscientos siete', 'two oh seven'),
       '208': ('doscientos ocho', 'two oh eight'), '209': ('doscientos nueve', 'two oh nine'), '304': ('trescientos cuatro', 'three oh four'), '310': ('trescientos diez', 'three ten'), '401': ('cuatrocientos uno', 'four oh one'),
       '408': ('cuatrocientos ocho', 'four oh eight'), '409': ('cuatrocientos nueve', 'four oh nine'), '410': ('cuatrocientos diez', 'four ten')}
hab = lambda t, k: re.sub(r'\b\d{3}\b', lambda m: HAB[m.group()][k], re.sub(r'[«»“”]', '', t))
voz = lambda t: hab(t, 0)
vozen = lambda t: hab(t, 1).replace('Elías', 'Elias').replace('Iván', 'Ivan').replace('Doña', 'Donya')
E, n = [], 0
for i, (a, b) in enumerate(zip(es, en)):
    fr = []
    for k, (x, y) in enumerate(zip(a, b)):
        n += 1; f = {'n': n, 'marca': f'p{k}', 'es': x, 'en': y, 'es_voz': voz(x), 'en_voz': vozen(y)}
        if (i, k) in PAUSA: f['pausa'] = PAUSA[i, k]
        fr.append(f)
    E.append({'id': f'c{i:02d}', 'estilo': 'noche', 'titulo': {'es': te[i], 'en': tn[i]}, 'entrada': ENTRADA.get(i, 2.3), 'salida': SALIDA.get(i, 1.0), 'frases': fr})
g = {'serie': 'Canal nuevo', 'numero': 103, 'principal': 'es', 'narracion': 'cuento', 'parrafo_entero': True, 'misma_voz': True, 'pausas': {'respiro': .15, 'parrafo': .45, 'acto': .5, 'entrada': .25, 'salida': .6},
     'voces': {'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es', 'controles': {'mood.valence': .4, 'mood.arousal': .3}, 'headroom': 3}, 'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': .95}}, 'escenas': E}
json.dump(g, open(A + '/guion.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'capítulos', n, 'párrafos', sum(len(f['es'].split()) for e in E for f in e['frases']), 'palabras es', sum(len(f['en'].split()) for e in E for f in e['frases']), 'en')
