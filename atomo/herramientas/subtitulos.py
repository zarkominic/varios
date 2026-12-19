"""Cortes de subtítulo legibles, en español y en inglés (desde el episodio 10).

Una frase larga se parte en trozos de como mucho `maximo` caracteres. Se prefiere cortar en un signo (coma, punto y coma,
dos puntos) cerca de la mitad; si no lo hay, en un espacio delante de una palabra que abre oración («que», «y», «hasta»,
«that», «until»…), y nunca detrás de una palabra que pide la siguiente («de», «la», «hacia», «the», «his»…), para que no
quede «mira hacia / abajo».

    from subtitulos import trozos
    trozos('un piloto de caza de la Marina mira hacia abajo y descubre que el mar está hirviendo,')

Con la G (desde el 54) la voz española va retiempada y sus letras ya no van parejas con el tiempo: locutar_frases.py
coloca cada trozo en su primera palabra con por_palabras() y lo deja en norma con a_norma().

Uso como programa: python3 herramientas/subtitulos.py <entrada.srt> [<salida.srt>]
Vuelve a partir un SRT ya hecho con locutar_frases.py: junta los trozos de cada frase (van pegados, sin hueco entre
ellos) y los reparte otra vez, con el tiempo de cada trozo proporcional a sus letras. No para el SRT español de un
episodio con la G: perdería la colocación por palabras.
"""
import difflib
import math
import re
import sys
import unicodedata

ABRE = set('que y e o u pero hasta para porque donde cuando mientras aunque sino como según sin con desde '
           'that and or but until to where when while because which who whose as if so since though with without from'.split())
PIDE = set('de del al la el los las lo un una unos unas a en por su sus mi tu nuestro nuestra hacia sobre entre ante '
           'muy más tan cada este esta estos estas ese esa aquel aquella se le les me te nos y e o que ni '
           'the a an of in on at to for by his her its their our my your this that these those and or with from very '
           'more most as into onto than every own one two three four five six seven eight nine ten dos tres siete nueve '
           "saucer u-2's hundred according across ve es hasta".split())


def _limpia(w):
    return re.sub(r'[^\wáéíóúüñ]', '', w.lower())


def _coste(texto, c):
    """Coste de cortar en la posición c (justo después de un espacio): distancia a la mitad más penalizaciones."""
    antes, despues = texto[:c].split(), texto[c:].split()
    if not antes or not despues:
        return float('inf')
    coste = abs(c - len(texto) / 2) / len(texto)
    if re.search(r'[.?!]$', antes[-1]):
        coste -= 0.6
    elif re.search(r'[,:;]$', antes[-1]):
        coste -= 0.35
    if _limpia(antes[-1]) in PIDE:
        coste += 1.0
    if _limpia(despues[0]) in ABRE:
        coste -= 0.3
    if min(len(texto[:c].strip()), len(texto[c:].strip())) < 18:
        coste += 0.6
    return coste


def trozos(texto, maximo=84):
    texto = texto.strip()
    if len(texto) <= maximo:
        return [texto]
    cortes = [m.end() for m in re.finditer(r' ', texto)]
    c = min(cortes, key=lambda x: _coste(texto, x))
    return trozos(texto[:c], maximo) + trozos(texto[c:], maximo)


def _norma(w):
    """Para casar el texto del subtítulo con lo que oyó Whisper: minúsculas, sin tildes ni signos."""
    w = unicodedata.normalize('NFD', w.lower())
    return ''.join(c for c in w if c.isalnum() and unicodedata.category(c) != 'Mn')


def primeras_palabras(partes, palabras):
    """El índice en `palabras` (las de Whisper de la frase, [{'p', 'i', 'f'}]) de la primera palabra de cada trozo,
    casando el texto del subtítulo con lo oído (difflib: el subtítulo dice «333» y la voz «trescientos treinta y tres»).
    None si no hay al menos una palabra por trozo."""
    tok = [(k, _norma(t)) for k, p in enumerate(partes) for t in p.split() if _norma(t)]
    if not tok or len(palabras) < len(partes):
        return None
    m = {}
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [t for _, t in tok], [_norma(w['p']) for w in palabras],
                                                     autojunk=False).get_opcodes():
        for d in range(i2 - i1):
            # replace: en proporción dentro del tramo; delete (lo que Whisper no oyó): la palabra que viene detrás
            m[i1 + d] = j1 + d if op == 'equal' else j1 + d * (j2 - j1) // (i2 - i1) if op == 'replace' else j1
    primero = {}
    for n, (k, _) in enumerate(tok):
        primero.setdefault(k, n)
    out = [0]   # el primer trozo, con la primera palabra de la frase (aunque Whisper oiga algo de más delante)
    for k in range(1, len(partes)):
        j = m[primero[k]] if k in primero else out[-1] + 1
        out.append(min(max(j, out[-1] + 1), len(palabras) - (len(partes) - k)))
    return out


def por_palabras(texto, palabras, fin, cola=0.25, maximo=84):
    """Los trozos de una frase con sus tiempos sacados de sus palabras (la G): cada trozo empieza en su primera palabra
    y dura hasta que empieza el siguiente; el último, hasta `fin` (el final del clip, o el de su última palabra si es más
    tarde) más `cola`, como los de siempre. [(inicio, fin, trozo)], o None si las palabras no casan con el texto."""
    partes = trozos(texto, maximo)
    k = primeras_palabras(partes, palabras)
    if k is None:
        return None
    t = [palabras[j]['i'] for j in k]
    if any(b <= a for a, b in zip(t, t[1:])):
        return None
    fin = max(fin, palabras[-1]['f']) + cola
    return [(t[n], t[n + 1] if n + 1 < len(t) else fin, p) for n, p in enumerate(partes)]


def a_norma(cues, tope=0.5, minimo=1.0, cps=20.0):
    """La norma de ESTANDAR.md sobre [[inicio, fin, texto]] en orden, cambiados en su sitio (en ms enteros): ninguno pisa
    al siguiente, dura menos de `minimo` s ni se lee a más de `cps` caracteres por segundo. Los pegados al siguiente (los
    trozos de una frase) siguen pegados; el último de cada frase se alarga, si le hace falta, en el hueco hasta la frase
    siguiente. Si con eso no basta (un trozo dicho más deprisa que 20 car/s), los inicios se mueven lo menos posible, en
    pasos de 10 ms hasta `tope` s (antes mejor que después: se adelanta el trozo y, si no, se retrasa el siguiente); si ni
    así cabe, la norma manda y se retrasan lo que haga falta. Devuelve (lo más que se movió un inicio, en s, e índices de
    los que siguen fuera de norma)."""
    n = len(cues)
    if not n:
        return 0.0, []
    w = [int(round(c[0] * 1000)) for c in cues]
    E = [int(round(c[1] * 1000)) for c in cues]
    # +1 ms: producir.sh mide con los segundos del SRT en coma flotante (46,68 − 44,78 = 1,8999…: 38 letras saldrían
    # a 20,000…01 car/s)
    need = [max(int(round(minimo * 1000)), math.ceil(len(c[2]) * 1000 / cps - 1e-6)) + 1 for c in cues]
    pegado = [k + 1 < n and E[k] >= w[k + 1] for k in range(n)]

    def antes(h):
        """Los inicios más tempranos que dejan a cada uno su duración, sin moverse más de h ms (None si no cabe). Nunca
        antes de 0: un primer trozo a 0,3 s adelantado 0,4 s daría un SRT con «-1:59:59,9…»."""
        L = [max(0, w[0] - h)]
        for k in range(1, n):
            L.append(max(w[k] - h, L[-1] + need[k - 1]))
        return L if all(L[k] <= w[k] + h for k in range(n)) else None

    h, L = 0, antes(0)
    while L is None and h < tope * 1000:
        h += 10
        L = antes(h)
    if L is None:   # ni con el tope: la norma manda y los inicios se retrasan lo que haga falta
        L = [w[0]]
        for k in range(1, n):
            L.append(max(w[k], L[-1] + need[k - 1]))
        s = L
    else:           # de atrás adelante: cada inicio en su palabra si cabe; si no, lo más cerca posible
        s = [0] * n
        for k in range(n - 1, -1, -1):
            hi = w[k] + h if k == n - 1 else min(w[k] + h, s[k + 1] - need[k])
            s[k] = min(max(w[k], L[k]), hi)
    e = []
    for k in range(n):
        if k == n - 1:
            e.append(max(E[k], s[k] + need[k]))
        elif pegado[k]:
            e.append(s[k + 1])
        else:
            e.append(min(max(E[k], s[k] + need[k]), s[k + 1]))
    fuera = [k for k in range(n) if e[k] - s[k] < need[k] or (k + 1 < n and e[k] > s[k + 1])]
    for k, c in enumerate(cues):
        c[0], c[1] = s[k] / 1000, e[k] / 1000
    return max(abs(a - b) for a, b in zip(s, w)) / 1000, fuera


def _seg(t):
    h, m, s = t.replace(',', '.').split(':')
    return int(h) * 3600 + int(m) * 60 + float(s)


def _hms(x):
    h, r = divmod(int(round(x * 1000)), 3600000); m, r = divmod(r, 60000); s, ms = divmod(r, 1000)  # en ms enteros: 59,9996 s no da «,1000»
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def repartir(entrada, salida):
    bloques = [b.split('\n') for b in open(entrada, encoding='utf-8').read().strip().split('\n\n')]
    cues = [(_seg(b[1].split(' --> ')[0]), _seg(b[1].split(' --> ')[1]), ' '.join(b[2:])) for b in bloques]
    frases, actual = [], None
    for ini, fin, txt in cues:
        if actual and abs(ini - actual[1]) < 0.002:   # pegado al anterior: la misma frase
            actual = [actual[0], fin, actual[2] + ' ' + txt]
        else:
            if actual:
                frases.append(actual)
            actual = [ini, fin, txt]
    frases.append(actual)
    k, out = 0, []
    for ini, fin, txt in frases:
        partes = trozos(txt)
        fin_voz = fin - 0.25   # locutar_frases.py le da 0,25 s de cola al último trozo de cada frase
        total, t0 = sum(len(p) for p in partes), ini
        for p in partes:
            t1 = t0 + (fin_voz - ini) * len(p) / total
            k += 1
            out.append(f"{k}\n{_hms(t0)} --> {_hms(t1 + (0.25 if p is partes[-1] else 0))}\n{p}\n")
            t0 = t1
    open(salida, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    return len(frases), k


if __name__ == '__main__':
    e = sys.argv[1]
    n, k = repartir(e, sys.argv[2] if len(sys.argv) > 2 else e)
    print(f'{n} frases, {k} subtítulos')
