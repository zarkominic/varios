"""¿Una toma de voz cambia de narrador a mitad? Lo llama locutar_frases.py cuando el guion lleva «misma_voz».
  misma-voz.py <modelo.onnx> --media <voz.wav> <linea.json> <idioma> <salida.npy>   la voz media de una pista ya buena
  misma-voz.py <modelo.onnx> <media.npy> <clip.wav> <clip.whisper2.json>            [[parecido, segundo, texto]…] por oración
Umbral: 0,55, el mismo de control-voz.py (lo normal es 0,85; los finales con otra voz del búnker dieron 0,30–0,47)."""
import json, re, sys
import numpy as np, sherpa_onnx as so, soundfile as sf
from scipy.signal import resample_poly
m, *r = sys.argv[1:]; E = so.SpeakerEmbeddingExtractor(so.SpeakerEmbeddingExtractorConfig(model=m, num_threads=2))
def lee(f):
    x, sr = sf.read(f, dtype='float32'); x = x if x.ndim == 1 else x[:, 0]; g = np.gcd(sr, 16000); return resample_poly(x, 16000 // g, sr // g).astype('float32')
def trozos(W):
    a = 0
    for i, w in enumerate(W):
        if re.search(r'[.!?…]["»”’)]*$', w[0]) or (re.search(r'[:;,]["»”’)]*$', w[0]) and w[2] - W[a][1] > 1.6) or i == len(W) - 1:
            if W[i][2] - W[a][1] >= 1.3: yield W[a][1], W[i][2], ' '.join(q[0] for q in W[a:i + 1])
            a = i + 1
def huella(x, t0, t1):
    s = E.create_stream(); s.accept_waveform(16000, x[int(t0 * 16000):int(t1 * 16000)]); s.input_finished(); v = np.array(E.compute(s)); return v / np.linalg.norm(v)
if r[0] == '--media':
    x = lee(r[1]); W = [(w['p'], w['i'], w['f']) for w in json.load(open(r[2]))['palabras'][r[3]]]; V = np.array([huella(x, a, b) for a, b, _ in trozos(W)]); c = V.mean(0)
    for _ in range(3): p = V @ (c / np.linalg.norm(c)); c = V[p >= np.percentile(p, 20)].mean(0)
    np.save(r[4], c / np.linalg.norm(c)); print(len(V), 'trozos; parecido mediano', round(float(np.median(V @ (c / np.linalg.norm(c)))), 2))
else:
    c = np.load(r[0]); x = lee(r[1]); print(json.dumps([[round(float(huella(x, a, b) @ c), 3), round(a, 1), t] for a, b, t in trozos(json.load(open(r[2])))], ensure_ascii=False))
