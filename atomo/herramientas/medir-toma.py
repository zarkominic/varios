"""Un párrafo recién locutado, ¿aguanta sin retoques? Lo llama locutar_frases.py cuando el guion lleva «tono_parejo».
  medir-toma.py tono  <idioma> <clip.wav> <clip.whisper2.json> <Hz de la voz> <texto>   oraciones que se disparan, saltos con la de al lado, volumen
  medir-toma.py letra <idioma> <clip.wav> <clip.whisper2.json> <Hz de la voz> <texto>   sílabas de más o comidas, con dos reconocedores que no corrigen
El listón sale de Atom (ep59–63, de los que el usuario no se queja): la oración más aguda, +1,4 a +1,7 semitonos en el p90, y el salto, 1,4 a 2,0; en la
primera voz del cine, 5,5 y 5,4. Escribe una lista de fallos; los graves salen repetidos, para que pesen más al elegir la menos mala."""
import difflib, glob, json, os, re, sys, unicodedata
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
que, l, f, w, hz, texto = sys.argv[1:7]; P = json.load(open(w)); x, sr = sf.read(f, dtype='float32'); x = x if x.ndim == 1 else x[:, 0]
g = np.gcd(sr, 16000); y = resample_poly(x, 16000 // g, sr // g).astype('float32'); O, a = [], 0
for i, q in enumerate(P):
    if re.search(r'[.!?…]["»”’)]*$', q[0]) or i == len(P) - 1: O.append((P[a][1], q[2], ' '.join(z[0] for z in P[a:i + 1]))); a = i + 1
out = []
if que == 'tono':
    import parselmouth
    p = parselmouth.Sound(y.astype(float), 16000).to_pitch_ac(time_step=.01, pitch_floor=60, pitch_ceiling=300, voicing_threshold=.5, octave_cost=.003, octave_jump_cost=.8); t = p.xs(); h = p.selected_array['frequency']; h[h <= 0] = np.nan
    c = np.array([np.nanmedian(h[max(0, i - 60):i + 61]) if np.isfinite(h[i]) else np.nan for i in range(len(h))]); h[h > c * 1.65] /= 2; s = 12 * np.log2(h / float(hz)); R = []
    for i, j, q in O:
        k = (t >= i) & (t <= j) & np.isfinite(s); e = np.sqrt(np.mean(y[int(i * 16000):int(j * 16000)][:max(1, int((j - i) * 50)) * 320].reshape(-1)[: int((j - i) * 16000) // 320 * 320].reshape(-1, 320) ** 2, 1)) if j - i > .3 else np.array([1e-6])
        if k.sum() >= 30: R.append((np.median(s[k]), 20 * np.log10(np.median(e[e > .1 * e.max()]) + 1e-6), q))
    # palabras que acaban en seco, casi siempre la última del párrafo: ZONOS3 corta la grabación a mitad de sílaba («las tuya|», 14 en el cine; en Atom, 0 o 1 por vídeo)
    v = np.concatenate([y, np.zeros(3200, 'float32')]); v = 20 * np.log10(np.sqrt(np.mean(v[:len(v) // 80 * 80].reshape(-1, 80) ** 2, 1)) + 1e-6); r = np.percentile(v[:-40], 80)
    for n in range(12, len(v) - 19):
        if v[n] > r - 18 and v[n + 3] < r - 48 and np.median(v[n - 8:n + 1]) > r - 24 and v[n + 3:n + 19].max() < r - 44:
            out += [f'acaba en seco a los {n * .005:.1f} s: «{" ".join([q[0] for q in P if q[1] <= n * .005 + .03][-3:])}»'] * 3
    def malo(d, tope, t_): out.extend([t_] * int(np.ceil(d - tope)) if d > tope else [])
    for n, (m, v, q) in enumerate(R):
        malo(m, 2.0, f'aguda {m:+.1f} st en «{q[:40]}»'); malo(-m, 3.2, f'grave {m:+.1f} st en «{q[:40]}»')
        if n: malo(abs(m - R[n-1][0]), 2.6, f'salto de tono {m - R[n-1][0]:+.1f} st en «{q[:40]}»'); malo(abs(v - R[n-1][1]), 3.0, f'salto de volumen {v - R[n-1][1]:+.1f} dB en «{q[:40]}»')
else:
    import sherpa_onnx as so
    C = os.path.expanduser('~/.cache/ask-atom/voz/hablante/ctc'); o = glob.glob(C + '/sherpa-onnx-omnilingual*')[0]; d = glob.glob(f'{C}/sherpa-onnx-nemo-fast-conformer-ctc-{l}-*')[0]
    J = so.OfflineRecognizer.from_omnilingual_asr_ctc(model=o + '/model.int8.onnx', tokens=o + '/tokens.txt', num_threads=4); N = so.OfflineRecognizer.from_nemo_ctc(model=d + '/model.onnx', tokens=d + '/tokens.txt', num_threads=4)
    def S(s):
        s = re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
        for a, b in (('ch', '#'), ('h', ''), ('#', 'ch'), ('v', 'b'), ('gue', 'ge'), ('gui', 'gi'), ('z', 's'), ('ce', 'se'), ('ci', 'si'), ('ll', 'y'), ('qu', 'k'), ('c', 'k'), ('x', 's'), ('w', 'u')) if l == 'es' else (): s = s.replace(a, b)
        return s
    T = []; i0 = 0.      # trozos de 5 a 10 s, cortados en mitad del silencio entre oraciones
    for n, (i, j, q) in enumerate(O):
        fin = (j + O[n + 1][0]) / 2 if n + 1 < len(O) else len(y) / 16000
        if fin - i0 >= 5 or n + 1 == len(O): T.append((i0, fin)); i0 = fin
    def oye(R, i, j): z = np.zeros(4800, 'float32'); s = R.create_stream(); s.accept_waveform(16000, np.concatenate([z, y[int(i * 16000):int(j * 16000)], z])); R.decode_stream(s); return s.result.text
    t = S(texto); D = {}
    for k, R in (('J', J), ('N', N)): D[k] = [(op, t[a:b], q[c:e], a) for q in [S(' '.join(oye(R, *z) for z in T))] for op, a, b, c, e in difflib.SequenceMatcher(None, t, q, False).get_opcodes() if op != 'equal']
    for op, u, v, a in D['J']:
        n = [z for z in D['N'] if abs(z[3] - a) <= 4]; cerca = t[max(0, a - 8):a + len(u) + 8]
        if len(v) - len(u) >= 3 and (n and max(len(z[2]) - len(z[1]) for z in n) >= 2 or (len(v) >= 4 and v in cerca)): out += [f'sobra «{v}» junto a «{cerca}»'] * 3
        if len(u) - len(v) >= 4 and n and max(len(z[1]) - len(z[2]) for z in n) >= 3: out += [f'se come «{u}» en «{cerca}»'] * 3
print(json.dumps(out, ensure_ascii=False))
