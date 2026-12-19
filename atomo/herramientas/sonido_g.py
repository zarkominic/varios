"""La G: el sonido que eligió el usuario de oído el 13/12/2026 con el 53 («Déjala para siguientes»), canon desde el 54.

Qué es (ver ESTANDAR.md, «Sonido», y atomo/plato/VOZ.md):
  - la voz española pedida a ZONOS3 más despacio, párrafo a párrafo, y el retiempo de sus silencios (locutar_frases.py
    y retiempo.py);
  - la mezcla de montar-largo.sh con la música a −7,7 dB (antes −9) y el compresor con release 2000 (antes 700), el
    alimiter de siempre a 192 kHz, y un final LINEAL: loudnorm en dos pasadas sobre la pista entera (una ganancia
    constante), en lugar del loudnorm de una pasada, que subía y bajaba la mezcla sola («para, arranca»).

Cómo sabe cada herramienta que un episodio va con la G (desde_episodio = DESDE):
  - locutar_frases.py la usa si guion.json lo pide: 'sonido': 'G' o 'B' a mano, o, si no lo dice, por su 'numero'
    (>= 54 → G). Así el 54 la lleva sin que nadie se acuerde, y el 53 y los anteriores (sin la clave y con un número
    menor) siguen igual. Escribe 'sonido': 'G' en linea.json (sin la G no escribe la clave: linea.json sale idéntico).
  - montar-largo.sh y short.py la leen de linea.json ('sonido', 'B' si no está), porque la voz y la mezcla van juntas;
    la variable de entorno SONIDO=G|B la fuerza (para pruebas).
  - producir.sh comprueba que linea.json y guion.json dicen lo mismo antes de renderizar.

Uso:
  python sonido_g.py guion <guion.json>       imprime G o B (lo que pide el guion)
  python sonido_g.py linea <linea.json>       imprime G o B (con qué se locutó)
  python sonido_g.py final <premezcla.wav> <salida.wav> [--tp -2] [--informe <json>]
      el final lineal: loudnorm I=-14 TP=-2 LRA=11 en dos pasadas con linear=true, comprobando en el JSON de la segunda
      que normalization_type es «linear». ffmpeg vuelve a dinámico sin avisar si el pico real pasaría de TP o si la LRA
      de la fuente pasa de la pedida: en ese segundo caso se sube LRA= solo lo justo. Si aun así sale dinámico, el
      respaldo es una ganancia fija (−14 − I medido, corregida con ebur128 si el limitador baja la sonoridad) y un
      limitador de pico real (alimiter a 192 kHz, sobremuestreo ×4, latency=true), y se avisa. Sale con 1 si no queda
      a −14 ±0,5 LUFS o con el pico real por encima de TP.
"""
import json, math, os, re, subprocess, sys

DESDE = 54          # primer episodio con la G
LUFS, LRA = -14.0, 11.0


def que_sonido(g):
    """'G' o 'B' para un guion.json (dict)."""
    s = g.get('sonido')
    if s in ('G', 'B'):
        return s
    if s is not None:
        raise ValueError(f"guion.json: 'sonido' tiene que ser 'G' o 'B', no {s!r}")
    return 'G' if int(g.get('numero') or 0) >= DESDE else 'B'


def sonido_linea(L):
    """'G' o 'B' para un linea.json (dict); el entorno SONIDO manda (pruebas)."""
    s = os.environ.get('SONIDO') or L.get('sonido') or 'B'
    if s not in ('G', 'B'):
        raise ValueError(f"sonido {s!r}: tiene que ser G o B")
    return s


def medir(path):
    """(I, pico real, LRA) del primer audio del archivo según ffmpeg ebur128 (la medida del control)."""
    r = subprocess.run(['ffmpeg', '-nostats', '-hide_banner', '-i', path, '-map', '0:a:0', '-af',
                        'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = TP = L = None
    for ln in r[r.rfind('Summary:'):].splitlines():
        s = ln.strip()
        if s.startswith('I:'):
            I = float(s.split()[1])
        if s.startswith('Peak:'):
            TP = float(s.split()[1])
        if s.startswith('LRA:'):
            L = float(s.split()[1])
    return I, TP, L


def _json_loudnorm(stderr):
    a, b = stderr.rfind('{'), stderr.rfind('}')
    return json.loads(stderr[a:b + 1])


def final_lineal(pre, fin, tp=-2.0, lra=LRA):
    """El final de la G sobre una premezcla (wav): escribe fin (pcm_f32le, 48 kHz) y devuelve el informe (dict)."""
    info = {'tp_pedido': tp}
    r1 = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', pre, '-af',
                         f'loudnorm=I={LUFS:g}:TP={tp:g}:LRA={lra:g}:print_format=json', '-f', 'null', '-'],
                        capture_output=True, text=True)
    if r1.returncode:
        raise RuntimeError(r1.stderr[-3000:])
    j1 = _json_loudnorm(r1.stderr); info['pasada1'] = j1
    mI, mTP, mLRA, mth, off = (float(j1[k]) for k in ('input_i', 'input_tp', 'input_lra', 'input_thresh', 'target_offset'))
    info['ganancia_prevista_db'] = round(LUFS - mI, 2)
    info['pico_real_tras_ganancia'] = round(mTP + (LUFS - mI), 2)
    if mLRA > lra:   # ffmpeg volvería a dinámico por la LRA: se sube LRA= solo para esto
        lra = min(50.0, math.ceil(mLRA * 10 + 1) / 10)
        info['lra_subida_a'] = lra
    r2 = subprocess.run(['ffmpeg', '-y', '-hide_banner', '-nostats', '-i', pre, '-af',
                         f'loudnorm=I={LUFS:g}:TP={tp:g}:LRA={lra:g}:measured_I={mI}:measured_TP={mTP}:measured_LRA={mLRA}'
                         f':measured_thresh={mth}:offset={off}:linear=true:print_format=json',
                         '-ar', '48000', '-c:a', 'pcm_f32le', fin], capture_output=True, text=True)
    if r2.returncode:
        raise RuntimeError(r2.stderr[-3000:])
    j2 = _json_loudnorm(r2.stderr); info['pasada2'] = j2
    info['normalizacion'] = j2.get('normalization_type')
    if info['normalizacion'] != 'linear':
        # respaldo: ganancia fija y limitador de pico real a 192 kHz (latency=true: sin retraso). La ganancia sigue siendo
        # una sola para toda la pista, pero se corrige con la medida del control (ebur128) si el limitador se come
        # sonoridad: con golpes fuertes sobre una mezcla baja, −14 − I dejaba la pista en −14,7 LUFS (prueba del 14/12/2026)
        G0 = LUFS - mI; techo = tp - 0.3; intentos = []
        for _ in range(6):
            lim = 10 ** (techo / 20)
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', pre, '-af',
                            f'volume={G0:.4f}dB,aresample=192000,alimiter=limit={lim:.6f}:attack=1:release=50:level=false'
                            f':latency=true,aresample=48000', '-c:a', 'pcm_f32le', fin], check=True)
            I_, TP_, _ = medir(fin)
            intentos.append({'ganancia_db': round(G0, 3), 'techo_dbfs_192k': round(techo, 2), 'I': I_, 'TP': TP_})
            if TP_ <= tp and abs(I_ - LUFS) <= 0.2:
                break
            if TP_ > tp:
                techo -= (TP_ - tp) + 0.05
            if abs(I_ - LUFS) > 0.2:
                G0 += LUFS - I_
        info['respaldo'] = {'ganancia_fija_db': intentos[-1]['ganancia_db'], 'intentos': intentos}
    I_, TP_, L_ = medir(fin)
    info['final'] = {'I': I_, 'TP': TP_, 'LRA': L_}
    return info


def limitar_pico(wav, salida, techo_db):
    """Un limitador de pico real (alimiter a 192 kHz, latency=true) con el techo dado, sobre un wav ya final."""
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af',
                    f'aresample=192000,alimiter=limit={10 ** (techo_db / 20):.6f}:attack=1:release=50:level=false'
                    f':latency=true,aresample=48000', '-c:a', 'pcm_f32le', salida], check=True)


def linea_final(info):
    f = info['final']
    t = f"final lineal: {info['normalizacion']}"
    if info['normalizacion'] == 'linear':
        t += f" (ganancia constante {info['ganancia_prevista_db']:+.2f} dB)"
    else:
        t += f" → RESPALDO: ganancia fija {info['respaldo']['ganancia_fija_db']:+.2f} dB y limitador de pico real"
    return t + f"; {f['I']} LUFS, pico real {f['TP']} dBTP, LRA {f['LRA']}"


def main():
    a = sys.argv[1:]
    if len(a) >= 2 and a[0] == 'guion':
        print(que_sonido(json.load(open(a[1]))))
    elif len(a) >= 2 and a[0] == 'linea':
        print(sonido_linea(json.load(open(a[1]))))
    elif len(a) >= 3 and a[0] == 'final':
        tp = float(a[a.index('--tp') + 1]) if '--tp' in a else -2.0
        inf = final_lineal(a[1], a[2], tp)
        if '--informe' in a:
            json.dump(inf, open(a[a.index('--informe') + 1], 'w'), ensure_ascii=False, indent=1)
        print(('  ' if inf['normalizacion'] == 'linear' else '  AVISO: ') + linea_final(inf))
        f = inf['final']
        if f['I'] is None or abs(f['I'] - LUFS) > 0.5 or f['TP'] > tp:
            sys.exit(f"ERROR: el final no queda a −14 ±0,5 LUFS con el pico real ≤ {tp} dBTP: {f}")
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main()
