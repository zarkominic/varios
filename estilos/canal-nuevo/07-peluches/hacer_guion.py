"""guion.json de los peluches a partir de los dos textos (es y en, mismo número de párrafos). Uso: python3 hacer_guion.py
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
te, es = lee(A + '/../historias/07-peluches-guion.md'); tn, en = lee(A + '/guion-en.md')
if not en: tn, en = te, es
assert [len(c) for c in es] == [len(c) for c in en], [(i, len(a), len(b)) for i, (a, b) in enumerate(zip(es, en)) if len(a) != len(b)]
PAUSA, SALIDA, ENTRADA = {}, {}, {0: .25, 1: 2.3}   # se ponen con los dibujos; no cambian las tomas de voz
voz = lambda t: re.sub(r'[«»“”]', '', t).replace('Iris', 'Íris')   # sin tilde, ZONOS3 dice «Airis» 3 de cada 4 veces (01/01/2027)
vozen = lambda t: re.sub(r'[«»“”]', '', t).replace('Beto', 'Béto')   # sin tilde, la voz inglesa dice «Bito» (01/01/2027); «Gael» suena «Gale» siempre igual
E, n = [], 0
for i, (a, b) in enumerate(zip(es, en)):
    fr = []
    for k, (x, y) in enumerate(zip(a, b)):
        n += 1; f = {'n': n, 'marca': f'p{k}', 'es': x, 'en': y, 'es_voz': voz(x), 'en_voz': vozen(y)}
        if (i, k) in PAUSA: f['pausa'] = PAUSA[i, k]
        fr.append(f)
    E.append({'id': f'c{i:02d}', 'estilo': 'noche', 'titulo': {'es': te[i], 'en': tn[i]}, 'entrada': ENTRADA.get(i, 2.3), 'salida': SALIDA.get(i, 1.0), 'frases': fr})
g = {'serie': 'Canal nuevo', 'numero': 107, 'principal': 'es', 'narracion': 'cuento', 'parrafo_entero': True, 'misma_voz': True, 'tono_parejo': {'es': 121, 'en': 126}, 'pausas': {'respiro': .15, 'parrafo': .45, 'acto': .5, 'entrada': .25, 'salida': .6},
     'voces': {'es': {'motor': 'zonos3', 'voz': 'Rodrigo_es_M_1', 'lang': 'es', 'controles': {'mood.valence': .4, 'mood.arousal': .3}, 'headroom': 3}, 'en': {'motor': 'supertonic', 'voz': 'M1', 'lang': 'en', 'velocidad': .95}}, 'escenas': E}
json.dump(g, open(A + '/guion.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'capítulos', n, 'párrafos', sum(len(f['es'].split()) for e in E for f in e['frases']), 'palabras es', sum(len(f['en'].split()) for e in E for f in e['frases']), 'en')
