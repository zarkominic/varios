"""Lo llama control-repes.sh: escribe lo que SUENA (reconocedor CTC, que no corrige como Whisper) y lo casa letra a letra con el texto."""
import glob, json, re, sys, unicodedata
import numpy as np, sherpa_onnx as so, soundfile as sf
from scipy.signal import resample_poly
C, B, l = sys.argv[1:4]
W = json.load(open(B + '/linea.json'))['palabras'][l]; x, sr = sf.read(f'{B}/voz-{l}.wav', dtype='float32'); x = x if x.ndim == 1 else x[:, 0]
g = np.gcd(sr, 16000); x = resample_poly(x, 16000 // g, sr // g).astype('float32')
d = glob.glob(f'{C}/sherpa-onnx-nemo-fast-conformer-ctc-{l}-*')[0]; R = so.OfflineRecognizer.from_nemo_ctc(model=d + '/model.onnx', tokens=d + '/tokens.txt', num_threads=2)
ABR = lambda s: re.sub(r'\bB\.? ?C\.?', 'before christ' if l == 'en' else 'antes de cristo', re.sub(r'\ba\. ?C\.', 'antes de cristo', s))
L = lambda s: re.sub(r'[^a-z0-9#]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
S = (lambda s: s.replace('h', '').replace('v', 'b').replace('z', 's').replace('ce', 'se').replace('ci', 'si').replace('ll', 'y').replace('qu', 'k').replace('c', 'k')) if l == 'es' else (lambda s: s)
def casa(t, o):   # letras de más en lo oído: [(posición en el texto, posición en lo oído, letras)]; el texto puede sobrar por los dos lados
    n, m = len(t), len(o); D = [[0] * (m + 1) for _ in range(n + 1)]; D[0] = list(range(m + 1))
    for i in range(1, n + 1):
        A, Z, c = D[i-1], D[i], t[i-1]
        u = 0 if c == '#' else 1   # «#» es un número: se oye con letras, y ahí cabe lo que sea
        for j in range(1, m + 1): Z[j] = min(A[j-1] + (0 if c == o[j-1] else 1.1 * u), A[j] + u, Z[j-1] + u)
    i = min(range(n + 1), key=lambda k: D[k][m]); j, E = m, []
    while j:
        u = 0 if i and t[i-1] == '#' else 1
        if not u and D[i][j] == D[i][j-1]: j -= 1
        elif i and D[i][j] == D[i-1][j-1] + (0 if t[i-1] == o[j-1] else 1.1 * u): i -= 1; j -= 1
        elif D[i][j] == D[i][j-1] + 1:
            j -= 1
            if E and E[-1][0] == i and E[-1][1] == j + 1: E[-1][1] = j; E[-1][2] = o[j] + E[-1][2]
            else: E.append([i, j, o[j]])
        else: i -= 1
    return E
I = np.array([w['i'] for w in W]); F = np.array([w['f'] for w in W]); FIN = len(x) / 16000
def oye(t0, d):   # [(segundo, letras de más, ¿repite lo de al lado?, lo oído)], sin contar los bordes de la ventana
    t1 = min(FIN, t0 + d); y = x[int(t0 * 16000):int(t1 * 16000)].copy(); k = min(800, len(y) // 2); y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k)
    s = R.create_stream(); s.accept_waveform(16000, np.concatenate([np.zeros(4800, 'float32'), y, np.zeros(4800, 'float32')])); R.decode_stream(s); r = s.result
    o = ''; T = []
    for k, q in zip(r.tokens, r.timestamps): k = S(L(k)); o += k; T += [t0 - .3 + q] * len(k)
    P = [w['p'] for w, i, f in zip(W, I, F) if f > t0 - 1.2 and i < t1 + 1.2]; t = S(L(re.sub(r'\d[\d.,:]*', '#', ABR(' '.join(P))))); V = []
    for i, j, e in casa(t, o):
        if len(e) < 3 or not t0 + .5 < T[j] < t1 - .35: continue
        antes, desp = t[max(0, i - 9):i], t[i:i + 9]; V.append((T[j], e, any(e[z:z + 3] in antes[-8:] or e[z:z + 3] in desp[:8] for z in range(len(e) - 2)), r.text))
    return V
C0 = []; t = 0
while t < FIN - 1:
    for v in oye(t, 5):
        if not C0 or v[0] - C0[-1][0] > .9: C0.append(v)
    t += 2.5
S1 = []
for q, e, rep, txt in sorted(C0):   # cada sospecha se escucha seis veces más, con otros cortes
    if S1 and q - S1[-1][0] < .9: continue
    N = [h for a, d in ((1, 2.4), (1.4, 3), (2, 3.4), (2.6, 4.6), (3.2, 5.4), (4, 7)) for h in [[z for z in oye(max(0, q - a), d) if abs(z[0] - q) < .9]] if h]
    S1.append((q, len(N), sum(any(z[2] for z in h) for h in N), max((z[1] for h in N for z in h), key=len, default=e), min((h[0][3] for h in N), key=len, default=txt)))
S1 = [s for s in S1 if s[1] >= 2]; mal = [s for s in S1 if s[2] >= 3]
print(f'{l}: {len(C0)} sospechas; {len(mal)} suenan REPETIDAS y {len(S1) - len(mal)} quedan para escuchar')
for s in S1: print(f"  {'REPITE  ' if s in mal else 'escuchar'} {s[1]} de 6  {int(s[0] // 60)}:{s[0] % 60:04.1f}  «{s[3]}»  suena: {s[4]}")
sys.exit(1 if mal else 0)
