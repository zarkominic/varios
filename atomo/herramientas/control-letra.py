"""Lo llama control-letra.sh. Oración a oración, lo que SUENA contra el guion, letra a letra, con dos reconocedores que no corrigen: Omnilingual (el juez) y
NeMo fast-conformer. Whisper escribe «esperando» aunque suene «esperando… ando» (cine, 31/12/2026, lo oyó el usuario) y NeMo, solo, se inventa sílabas dobles.
Cada diferencia se vuelve a escuchar con otros dos cortes; vale si sale en 2 de 3. FALLO = sobra o falta algo para el juez y NeMo también lo nota ahí, o el juez en los 3."""
import glob, json, os, re, sys, unicodedata, difflib
import numpy as np, sherpa_onnx as so, soundfile as sf
from scipy.signal import resample_poly
C, B, l, par, tot = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
W = json.load(open(B + '/linea.json'))['palabras'][l]; x, sr = sf.read(f'{B}/voz-{l}.wav', dtype='float32'); x = x if x.ndim == 1 else x[:, 0]
g = np.gcd(sr, 16000); x = resample_poly(x, 16000 // g, sr // g).astype('float32'); FIN = re.compile(r'[.!?…]["»”’)]*$')
o = glob.glob(C + '/sherpa-onnx-omnilingual*')[0]; O = so.OfflineRecognizer.from_omnilingual_asr_ctc(model=o + '/model.int8.onnx', tokens=o + '/tokens.txt', num_threads=1); N = None
L = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
def S(s):
    if l != 'es': return s
    for a, b in (('ch', '#'), ('h', ''), ('#', 'ch'), ('v', 'b'), ('gue', 'ge'), ('gui', 'gi'), ('z', 's'), ('ce', 'se'), ('ci', 'si'), ('ll', 'y'), ('qu', 'k'), ('c', 'k'), ('x', 's'), ('w', 'u')): s = s.replace(a, b)
    return s
def oye(R, i, j):
    q = x[max(0, int(i * 16000)):int(j * 16000)]; z = np.zeros(4800, 'float32'); s = R.create_stream(); s.accept_waveform(16000, np.concatenate([z, q, z])); R.decode_stream(s); return s.result.text.strip()
def difs(t, h, m=2): return [(op, t[p:q], h[r:s], p) for op, p, q, r, s in difflib.SequenceMatcher(None, t, h, False).get_opcodes() if op != 'equal' and max(q - p, s - r) >= m]
T = []; a = 0
for i, w in enumerate(W):
    if FIN.search(w['p']) or i == len(W) - 1: T.append((a, i)); a = i + 1
for k, (a, b) in enumerate(T):
    if k % tot != par: continue
    i, j = W[a]['i'], W[b]['f']; ant = W[a-1]['f'] if a else 0; sig = W[b+1]['i'] if b + 1 < len(W) else j + 1; t = S(L(' '.join(w['p'] for w in W[a:b+1])))
    cortes = ((max(ant, i - .25), sig - .02), (max((ant + i) / 2, i - .12), min(sig - .02, j + .3)), (max(ant, i - .4), min(sig, j + .5)))
    num = bool(re.search(r'\d', t)); h0 = oye(O, *cortes[0]); D = difs(t, S(L(h0)))
    if num: D = [d for d in D if not re.search(r'\d', d[1])]
    if not D: continue
    H = [D] + [difs(t, S(L(oye(O, *c)))) for c in cortes[1:]]
    if N is None: d = glob.glob(f'{C}/sherpa-onnx-nemo-fast-conformer-ctc-{l}-*')[0]; N = so.OfflineRecognizer.from_nemo_ctc(model=d + '/model.onnx', tokens=d + '/tokens.txt', num_threads=1)
    hn = oye(N, *cortes[0]); X = difs(t, S(L(hn)), 1); out = []
    for d in D:
        c = sum(any(abs(z[3] - d[3]) <= 3 for z in h) for h in H); n = any(abs(z[3] - d[3]) <= 3 for z in X)
        if c >= 2: out.append(('FALLO ' if (n or c == 3) and d[0] != 'replace' else 'mirar ', d, c, n))
    if out: print(f"{i:7.1f} {int(i // 60)}:{i % 60:04.1f} " + '; '.join(f"{q}{dict(insert='SOBRA', delete='FALTA', replace='CAMBIA')[d[0]]} «{d[1]}→{d[2]}» ({c} de 3{', y NeMo' if n else ''})" for q, d, c, n in out) + f" | guion: {' '.join(w['p'] for w in W[a:b+1])[:80]} | juez: {h0[:90]} | NeMo: {hn[:90]}", flush=True)
