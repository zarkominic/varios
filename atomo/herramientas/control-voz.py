"""Lo llama control-voz.sh: parecido de cada oración con la voz media de la pista. OTRA VOZ por debajo de 0,55; de 0,55 a 0,62, para escuchar."""
import json, re, sys
import numpy as np, sherpa_onnx as so, soundfile as sf
from scipy.signal import resample_poly
modelo, B, l = sys.argv[1:]; W = json.load(open(B + '/linea.json'))['palabras'][l]; x, sr = sf.read(f'{B}/voz-{l}.wav', dtype='float32'); x = x if x.ndim == 1 else x[:, 0]
g = np.gcd(sr, 16000); x = resample_poly(x, 16000 // g, sr // g).astype('float32'); E = so.SpeakerEmbeddingExtractor(so.SpeakerEmbeddingExtractorConfig(model=modelo, num_threads=2))
T = []; a = 0
for i, w in enumerate(W):   # trozos: oraciones, y sus partes entre comas si pasan de 1,6 s
    if re.search(r'[.!?…]["»”’)]*$', w['p']) or (re.search(r'[:;,]["»”’)]*$', w['p']) and w['f'] - W[a]['i'] > 1.6): T.append((a, i)); a = i + 1
V = []; R = []
for a, b in T:
    t0, t1 = W[a]['i'], W[b]['f']
    if t1 - t0 < 1.3: continue   # tan corto no se mide bien
    s = E.create_stream(); s.accept_waveform(16000, x[int(t0 * 16000):int(t1 * 16000)]); s.input_finished(); v = np.array(E.compute(s)); V.append(v / np.linalg.norm(v)); R.append((t0, t1, ' '.join(w['p'] for w in W[a:b + 1])))
V = np.array(V); c = V.mean(0)
for _ in range(3): p = V @ (c / np.linalg.norm(c)); c = V[p >= np.percentile(p, 20)].mean(0)
p = V @ (c / np.linalg.norm(c)); mal = (p < .55) & np.array([len(r[2].split()) > 2 for r in R])   # una o dos palabras sueltas engañan al reconocedor: solo «escuchar»
S = [f'{l}: {len(R)} trozos, parecido mediano {np.median(p):.2f}, el peor {p.min():.2f}: ' + (f'{mal.sum()} con OTRA VOZ' if mal.any() else 'la voz no cambia')]
S += [f"  {'OTRA VOZ' if m else 'escuchar'} {q:.2f}  {r[0] // 60:.0f}:{r[0] % 60:04.1f}  «{r[2][:110]}»" for q, r, m in zip(p, R, mal) if q < .62]
print('\n'.join(S)); sys.exit(1 if mal.any() else 0)
