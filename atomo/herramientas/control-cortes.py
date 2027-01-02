"""Palabras cortadas en seco en una pista de voz: la voz pasa de sonar a silencio en menos de 15 ms, cosa que una boca no hace.
(Al revés no vale: tras un silencio, las P, T y C arrancan así.)
Uso (con el Python del entorno «hablante»): control-cortes.py <build> <es|en> [voz.wav] [linea.json]
Salen de pegar o recortar trozos a mitad de palabra (el cine, 31/12/2026: «escuché más, hay algunas cortadas también», el usuario)."""
import json, sys
import numpy as np, soundfile as sf
B, l = sys.argv[1:3]; f = sys.argv[3] if len(sys.argv) > 3 else f'voz-{l}.wav'; g = sys.argv[4] if len(sys.argv) > 4 else 'linea.json'
x, sr = sf.read(f'{B}/{f}', dtype='float32'); x = x if x.ndim == 1 else x[:, 0]; W = json.load(open(f'{B}/{g}'))['palabras'][l]; h = sr // 200   # 5 ms
n = len(x) // h; e = 20 * np.log10(np.sqrt(np.mean(x[:n * h].reshape(n, h) ** 2, 1)) + 1e-6); ref = np.percentile(e, 80); ini = np.array([w['i'] for w in W]); out = []
for modo, y in (('acaba', e),):
    for k in np.where((y[4:-4] > ref - 18) & (y[7:-1] < ref - 48))[0] + 4 if len(y) > 12 else []:
        # 40 ms de voz antes y 80 ms de silencio después
        if np.median(y[max(0, k - 8):k + 1]) > ref - 24 and y[k + 3:k + 19].max(initial=-120) < ref - 44:
            t = (k if modo == 'acaba' else n - 1 - k) * h / sr
            if not any(abs(t - q[0]) < .1 for q in out): out.append((t, modo, y[k] - ref))
out.sort(); print(f'{B.split("/")[-1]} {f}: {len(out)} cortes en seco')
for t, m, d in out: k = max(0, np.searchsorted(ini, t + .03) - 1); print(f'  {int(t // 60)}:{t % 60:05.2f} {m} en seco ({d:+.0f} dB): «{" ".join(w["p"] for w in W[max(0, k - 3):k + 2])}»')
