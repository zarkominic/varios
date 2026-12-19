"""Retiempo de los silencios de una pista de voz ya nivelada (parte de la G, canon desde el episodio 54; el usuario,
13/12/2026, de oído: «Déjala para siguientes»). Lo usa locutar_frases.py con la voz española de la G; también va como
orden suelta.

Recoloca las oraciones de la pista para repartir el silencio que sobra al final de cada párrafo. No estira ni toca la
voz: solo la corta en las pausas de fin de oración que tienen silencio de verdad y mueve los trozos.

Regla (muestra B del ep53, 13/12/2026; en la G va sobre la voz ya pedida más despacio a ZONOS3):
  - Párrafos = las frases de linea.json (inicio de escena + [t0, t1]). Su hueco = desde que acaba su voz hasta que empieza
    el párrafo siguiente, sin pasar del fin de su escena.
  - Oraciones = palabras que acaban en . ? ! (del texto del guion alineado con palabras.<idioma> si se da el guion, porque
    Whisper pierde puntos y pone alguno falso, «a .C.»; si no, la puntuación de palabras.<idioma>).
  - Solo se corta en una frontera de oración con un silencio de >= min_silencio s (0,30) por debajo de
    mediana − umbral_db (35) dB (marcos de 10 ms; mediana de los marcos > −60 dB de la pista entera). Nunca en la voz:
    el corte va en el centro de ese silencio, con fundido de 8 ms de entrada y 40 ms de salida.
  - El hueco se reparte: primero se alargan esas pausas hacia pausa_max (1,1 s), en proporción a lo que le falta a cada
    una; lo que sobre, mitad antes del párrafo (sin empezar antes de que acabe el anterior + separacion, 0,4 s) y
    mitad al final.
  Medido en el 53 (P12–P16): huecos de 3,25 / 1,86 / 2,65 s en vez de 7,8 / 3,4 / 5,1 / 8,4 [Seguro].

Uso como orden (la misma del prototipo de la muestra):
  python retiempo.py --voz voz-es.wav --linea linea.json [--guion guion.json] [--idioma es] [--tramo 366 462] \
      [--min-silencio 0.30] [--umbral-db 35] [--pausa-max 1.1] [--separacion 0.4] \
      --salida voz-retiempada.wav --mapa mapa.json [--seco]   (--seco: solo calcula y escribe el mapa)
  Sin --tramo, el episodio entero; con --tramo, solo los párrafos que lo tocan (los demás quedan igual).

El mapa (JSON) trae: parametros; parrafos (antes/después, hueco, lo que se reparte, cortes); fronteras (cada fin de
oración dentro de un párrafo: pausa antes/después y si se cortó o por qué no); segmentos (trozos movidos:
orig [a, b] -> desplazamiento en s); huecos (silencio entre párrafos seguidos, antes/después); palabras (palabras del
idioma con i/f recolocados, cada una entera con el trozo de su centro, para subtítulos). mapear(t, segmentos) lleva un
tiempo original al nuevo; mapear_palabra(i, f, segmentos), una palabra.
"""
import argparse, bisect, difflib, json, re, unicodedata
import numpy as np, soundfile as sf

CIERRE = '"\'»”’)]'
POR_OMISION = {'min_silencio': 0.30, 'umbral_db': 35.0, 'pausa_max': 1.1, 'separacion': 0.4,
               'fundido_entrada': 0.008, 'fundido_salida': 0.040}


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return ''.join(c for c in w if c.isalnum() and unicodedata.category(c) != 'Mn')


def fin_oracion(tok):
    return tok.rstrip(CIERRE).endswith(('.', '?', '!', '…'))


def parrafos_de(L):
    P = []
    esc = L['escenas']
    for ie, e in enumerate(esc):
        fin_esc = e['inicio'] + e['duracion']
        for k, (a, b) in enumerate(e['frases']):
            P.append({'escena': e['id'], 'k': k, 'ini': round(e['inicio'] + a, 3), 'fin_en': round(e['inicio'] + b, 3),
                      'fin_escena': round(fin_esc, 3)})
    for j, p in enumerate(P):
        sig = P[j + 1]['ini'] if j + 1 < len(P) else p['fin_escena']
        p['limite'] = round(min(sig, p['fin_escena']), 3)
    return P


def textos_guion(G, L, idioma):
    esc = {e['id']: e for e in G['escenas']}; T = []
    for e in L['escenas']:
        for f in esc[e['id']]['frases']:
            T.append(f.get(f'{idioma}_voz', f[idioma]))
    return T


def fines_por_guion(texto, ws):
    """Índices de ws (palabras de Whisper del párrafo) que acaban oración según el texto del guion."""
    g = texto.split(); gn = [norm(x) for x in g]; wn = [norm(w['p']) for w in ws]
    m = {}
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, gn, wn, autojunk=False).get_opcodes():
        if op == 'equal':
            for d in range(i2 - i1):
                m[i1 + d] = j1 + d
        elif op == 'replace':
            for d in range(i2 - i1):
                m[i1 + d] = j1 + min(j2 - j1 - 1, int(round(d * (j2 - j1) / max(1, i2 - i1))))
            m[i2 - 1] = j2 - 1
        elif op == 'delete':
            for d in range(i2 - i1):
                m[i1 + d] = max(0, j1 - 1)
    out = sorted({m[i] for i, t in enumerate(g[:-1]) if fin_oracion(t) and i in m})
    return [j for j in out if j < len(ws) - 1]


def mapear(t, segmentos):
    """Tiempo original -> nuevo con la lista de segmentos del mapa ([a, b, desplazamiento], ordenados)."""
    a = [s[0] for s in segmentos]; i = bisect.bisect_right(a, t) - 1
    if i >= 0 and t <= segmentos[i][1]:
        return t + segmentos[i][2]
    return t


def mapear_palabra(i, f, segmentos):
    """(i, f) de una palabra en el tiempo nuevo, entera en el trozo de su centro. Si Whisper la hiciera empezar antes de un
    corte (en el silencio de la pausa) o antes del trozo de su párrafo, sus dos bordes irían con desplazamientos distintos
    y la palabra (y el subtítulo que empieza en ella) saldría antes que su voz: el borde que se sale se recorta al trozo."""
    a = [s[0] for s in segmentos]

    def trozo(t):
        k = bisect.bisect_right(a, t) - 1
        return k if k >= 0 and t <= segmentos[k][1] else None
    k = next((x for x in (trozo((i + f) / 2), trozo(i), trozo(f)) if x is not None), None)
    if k is None:                        # fuera de los trozos movidos: como mapear()
        return mapear(i, segmentos), mapear(f, segmentos)
    s0, s1, d = segmentos[k]             # dentro del trozo, lo mismo que mapear()
    return max(i, s0) + d, min(f, s1) + d


def retiempo(x, sr, L, textos=None, idioma='es', tramo=None, oraciones=None, min_silencio=0.30, umbral_db=35.0,
             pausa_max=1.1, separacion=0.4, fundido_entrada=0.008, fundido_salida=0.040):
    """x: la pista (float64, mono o (n, c)); L: linea.json (escenas y palabras); textos: el texto de locución de cada
    párrafo en el orden de L (textos_guion), o None para usar la puntuación de palabras.<idioma>. Devuelve (salida, mapa).
    Lanza un error si la salida pasara de 1 (dos trozos solapados)."""
    W = L['palabras'][idioma]
    mono = x if x.ndim == 1 else x[:, 0]
    h = int(0.01 * sr); nfr = len(mono) // h
    E = 20 * np.log10(np.sqrt(np.mean(mono[:nfr * h].reshape(nfr, h) ** 2, axis=1)) + 1e-10)
    ref = float(np.median(E[E > -60])); thr = ref - umbral_db; sil = E < thr
    P = parrafos_de(L)
    T = textos

    # todos los silencios de la pista, enteros: [ini, fin) en s
    d_ = np.diff(np.r_[0, sil.astype(np.int8), 0]); ii = np.flatnonzero(d_ == 1); ff = np.flatnonzero(d_ == -1)
    RUNS = [(a * 0.01, b * 0.01) for a, b in zip(ii, ff)]
    RUN_INI = [r[0] for r in RUNS]

    def corridas(t0, t1):
        """Silencios (enteros, sin recortar) que se solapan con [t0, t1]."""
        k = max(0, bisect.bisect_right(RUN_INI, t0) - 1); out = []
        while k < len(RUNS) and RUNS[k][0] < t1:
            if RUNS[k][1] > t0: out.append(RUNS[k])
            k += 1
        return out

    # palabras por párrafo
    for j, p in enumerate(P):
        hasta = P[j + 1]['ini'] - 0.3 if j + 1 < len(P) else 1e9
        p['w'] = [k for k, w in enumerate(W) if p['ini'] - 0.3 <= w['i'] < hasta]
    sel = [j for j, p in enumerate(P) if not tramo or (p['limite'] > tramo[0] and p['ini'] < tramo[1])]
    discrepancias = []
    out = x.copy(); trozos = []; segmentos = []; fronteras = []; pinfo = []
    fin_nuevo = {}   # fin de voz nuevo de cada párrafo (o el original)
    voz_ext = {}
    for j, p in enumerate(P):
        i0, i1 = int(max(0, p['ini'] - 0.2) / 0.01), min(nfr, int(p['limite'] / 0.01))
        v = np.where(~sil[i0:i1])[0]
        voz_ext[j] = (round((i0 + v[0]) * 0.01, 3), round((i0 + v[-1] + 1) * 0.01, 3)) if len(v) else None
    # región de audio de cada párrafo (sin solaparse con la del vecino): de su voz −0,1 s a su voz +0,3 s como mucho
    region = {}
    for j in voz_ext:
        if voz_ext[j] is None: continue
        v0, v1 = voz_ext[j]
        ant = voz_ext.get(j - 1); sig_ = voz_ext.get(j + 1)
        a = v0 - 0.1 if not ant else max(v0 - 0.1, min(ant[1] + 0.3, max(ant[1], (ant[1] + v0) / 2)))
        b = v1 + 0.3 if not sig_ else min(v1 + 0.3, max(v1, (v1 + sig_[0]) / 2))
        region[j] = (max(0.0, a), min(len(mono) / sr, b))
    for j, p in enumerate(P):
        if voz_ext[j] is None or j not in sel:
            if voz_ext[j]: fin_nuevo[j] = voz_ext[j][1]
            continue
        v0, v1 = voz_ext[j]; ws = [W[k] for k in p['w']]
        fw = [i for i in range(len(ws) - 1) if fin_oracion(ws[i]['p'])]
        fg = fines_por_guion(T[j], ws) if T is not None else []
        modo = oraciones or ('guion' if T is not None else 'palabras')
        fines = sorted(set(fg) | set(fw)) if modo == 'ambas' else (fg if modo == 'guion' else fw)
        fuente = modo
        for i in sorted(set(fg) ^ set(fw)):
            discrepancias.append({'parrafo': j, 'tras': ws[i]['p'], 't': ws[i]['f'], 'solo_en': 'guion' if i in fg else 'palabras'})
        cortes = []
        for i in fines:
            a, b = ws[i], ws[i + 1]
            runs = [(s, e) for s, e in corridas(a['f'] - 0.25, b['i'] + 0.25) if v0 < s and e < v1]
            runs = [(s, e) for s, e in runs if a['i'] < (s + e) / 2 < b['f']]
            d = max([e - s for s, e in runs], default=0.0)
            fr = {'parrafo': j, 'w': p['w'][i], 'tras': a['p'], 'antes_de': b['p'], 't': round(a['f'], 3), 'pausa': round(d, 3),
                  'fuente': fuente}
            if d >= min_silencio - 1e-9:
                s, e = max(runs, key=lambda r: r[1] - r[0]); fr['corte'] = round((s + e) / 2, 3); cortes.append(fr)
            else:
                fr['motivo'] = f'silencio {d:.2f} s < {min_silencio}'
            fronteras.append(fr)
        S = p['limite'] - v1
        prev_fin = fin_nuevo.get(j - 1, None)
        info = {'parrafo': j, 'escena': p['escena'], 'ini_slot': p['ini'], 'limite': p['limite'], 'voz': [v0, v1],
                'hueco_final': round(S, 3), 'n_oraciones': len(fines) + 1, 'n_cortes': len(cortes)}
        if S <= 0:
            for fr in cortes: fr['pausa_nueva'] = fr['pausa']
            fin_nuevo[j] = v1; info.update(desplazamiento=0, voz_nueva=[v0, v1], sobra=round(S, 3)); pinfo.append(info); continue
        D = [max(0.0, pausa_max - fr['pausa']) for fr in cortes]; Ds = sum(D)
        al = min(1.0, S / Ds) if Ds > 0 else 0.0
        dl = [al * d for d in D]; R = S - sum(dl)
        sig = R / 2
        if prev_fin is not None:
            sig = max(sig, prev_fin + separacion - v0)
        sig = float(np.clip(sig, 0, max(R, 0)))
        # trozos: [p0, c1], [c1, c2], ..., [cn, p1]
        p0, p1 = region[j]
        bordes = [p0] + [fr['corte'] for fr in cortes] + [p1]
        acum = sig; desp = []
        for k in range(len(bordes) - 1):
            if k > 0:
                acum += dl[k - 1]
            desp.append(acum)
        for k in range(len(bordes) - 1):
            trozos.append((bordes[k], bordes[k + 1], desp[k], k == 0, k == len(bordes) - 2))
            segmentos.append([round(bordes[k], 4), round(bordes[k + 1], 4), round(desp[k], 4)])
        for fr, d in zip(cortes, dl):
            fr['añadido'] = round(d, 3); fr['pausa_nueva'] = round(fr['pausa'] + d, 3)
        fin_nuevo[j] = v1 + desp[-1]
        info.update(desplazamiento=round(sig, 3), voz_nueva=[round(v0 + sig, 3), round(v1 + desp[-1], 3)],
                    añadido_pausas=round(sum(dl), 3), sobra=round(R, 3), alfa=round(al, 3))
        pinfo.append(info)
    # aplicar: primero borrar los trozos en su sitio, luego sumarlos en el nuevo
    fi, fo = int(fundido_entrada * sr), int(fundido_salida * sr)
    for a, b, d, _, _ in trozos:
        out[int(round(a * sr)):int(round(b * sr))] = 0
    for a, b, d, primero, ultimo in trozos:
        ia, ib = int(round(a * sr)), int(round(b * sr)); seg = x[ia:ib].copy(); n = len(seg)
        env = np.ones(n); env[:min(fi, n)] = np.linspace(0, 1, min(fi, n)); env[n - min(fo, n):] = np.linspace(1, 0, min(fo, n))
        seg = seg * (env if seg.ndim == 1 else env[:, None])
        k = ia + int(round(d * sr)); k1 = min(len(out), k + n)
        out[k:k1] += seg[:k1 - k]
    segmentos.sort()
    # huecos entre párrafos seguidos (antes y después)
    huecos = []
    for j in range(len(P) - 1):
        if voz_ext.get(j) and voz_ext.get(j + 1) and (j in sel or j + 1 in sel):
            ni = mapear(voz_ext[j + 1][0], segmentos); nf = fin_nuevo.get(j, voz_ext[j][1])
            huecos.append({'entre': [j, j + 1], 'antes': [voz_ext[j][1], voz_ext[j + 1][0]],
                           'hueco_antes': round(voz_ext[j + 1][0] - voz_ext[j][1], 3),
                           'despues': [round(nf, 3), round(ni, 3)], 'hueco_despues': round(ni - nf, 3),
                           'cambio_escena': P[j]['escena'] != P[j + 1]['escena']})
    pal = [dict(w, i=round(n[0], 3), f=round(n[1], 3)) for w in W for n in [mapear_palabra(w['i'], w['f'], segmentos)]]
    parametros = {'idioma': idioma, 'tramo': tramo, 'oraciones': oraciones, 'min_silencio': min_silencio,
                  'umbral_db': umbral_db, 'pausa_max': pausa_max, 'separacion': separacion,
                  'fundido_entrada': fundido_entrada, 'fundido_salida': fundido_salida}
    mapa = {'parametros': parametros, 'ref_db': round(ref, 2), 'umbral_db_abs': round(thr, 2),
            'parrafos': pinfo, 'fronteras': fronteras, 'discrepancias_oraciones': discrepancias, 'segmentos': segmentos,
            'huecos': huecos, 'palabras': pal}
    pk = np.max(np.abs(out))
    if pk > 1:
        raise RuntimeError(f'retiempo: pico {pk:.3f} > 1: solapamiento inesperado')
    return out, mapa


def resumen(mapa):
    fr = mapa['fronteras']; cs = [f for f in fr if 'corte' in f]
    lineas = [f"párrafos tocados {len(mapa['parrafos'])}, fronteras {len(fr)}, cortes {len(cs)}"]
    for i in mapa['parrafos']:
        lineas.append(f"  P{i['parrafo']:2d} {i['escena']:12s} voz {i['voz'][0]:7.2f}-{i['voz'][1]:7.2f} hueco {i['hueco_final']:5.2f} "
                      f"oraciones {i['n_oraciones']} cortes {i['n_cortes']} +pausas {i.get('añadido_pausas', 0):4.2f} "
                      f"delante {i['desplazamiento']:4.2f} -> voz {i['voz_nueva'][0]:7.2f}-{i['voz_nueva'][1]:7.2f}")
    for hh in mapa['huecos']:
        lineas.append(f"  hueco P{hh['entre'][0]}-P{hh['entre'][1]}{' (escena)' if hh['cambio_escena'] else ''}: "
                      f"{hh['hueco_antes']:.2f} -> {hh['hueco_despues']:.2f} s")
    return '\n'.join(lineas)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voz', required=True); ap.add_argument('--linea', required=True); ap.add_argument('--guion')
    ap.add_argument('--oraciones', choices=['guion', 'palabras', 'ambas'], default=None,
                    help='de dónde salen los fines de oración (por defecto: guion si se da --guion, si no palabras)')
    ap.add_argument('--idioma', default='es'); ap.add_argument('--tramo', nargs=2, type=float)
    ap.add_argument('--min-silencio', type=float, default=0.30); ap.add_argument('--umbral-db', type=float, default=35.0)
    ap.add_argument('--pausa-max', type=float, default=1.1); ap.add_argument('--separacion', type=float, default=0.4)
    ap.add_argument('--fundido-entrada', type=float, default=0.008); ap.add_argument('--fundido-salida', type=float, default=0.040)
    ap.add_argument('--salida'); ap.add_argument('--mapa', required=True); ap.add_argument('--seco', action='store_true')
    A = ap.parse_args()
    L = json.load(open(A.linea))
    x, sr = sf.read(A.voz, dtype='float64'); sub = sf.info(A.voz).subtype
    T = textos_guion(json.load(open(A.guion)), L, A.idioma) if A.guion else None
    out, mapa = retiempo(x, sr, L, T, A.idioma, A.tramo, A.oraciones, A.min_silencio, A.umbral_db, A.pausa_max,
                         A.separacion, A.fundido_entrada, A.fundido_salida)
    mapa['parametros'] = {k: v for k, v in vars(A).items()}
    json.dump(mapa, open(A.mapa, 'w'), ensure_ascii=False, indent=1)
    if not A.seco and A.salida:
        sf.write(A.salida, out, sr, subtype=sub)
    print(resumen(mapa))


if __name__ == '__main__':
    main()
