#!/usr/bin/env python3
"""¿Se vuelve aguda la voz de golpe, aunque sea medio segundo? El 1/01/2027 el usuario lo oyó en el cine ya publicado, 30:14 («Como ya no tiene que
disimular…»): la voz subía de 120 a 330 Hz en las tres primeras palabras. medir-toma.py lo daba por bueno por dos motivos: mira la MEDIANA de cada oración
(medio segundo entre cuatro no la mueve) y divide por dos los picos, creyendo que son errores de octava. Aquí se mira cada tramo de 0,16 s, sin tope, y
se comprueba en el espectro que el pico es de verdad (si hubiera energía en la mitad de la frecuencia, sería un error de medida).
  control-agudos.py <build> <idioma>            la pista entera (voz-<l>.wav, con su minuto y su frase); sale con 1 si hay alguna
  control-agudos.py --clip <clip.wav> <Hz>      una toma: lista JSON de fallos (lo llama locutar_frases.py)
Listón: +14,5 semitonos durante 0,15 s. El del cine, +23; el segundo del cine, +14,6; laberinto, 12,7 como mucho; Atom 61 y 63 (sin quejas), de 12,8 a 15,4."""
import json, os, sys, concurrent.futures as cf
import numpy as np, soundfile as sf, parselmouth
from scipy.signal import resample_poly
TOPE, DUR = 14.5, .15
def lee(f): x, sr = sf.read(f, dtype='float32'); return (x if x.ndim == 1 else x[:, 0]), sr
def agudos(x, sr, ref=None, tope=TOPE, dur=DUR):
    g = np.gcd(sr, 16000); y = resample_poly(x, 16000 // g, sr // g).astype(float)
    if len(y) < 3200: return ref, []
    p = parselmouth.Sound(y, 16000).to_pitch_ac(time_step=.01, pitch_floor=60, pitch_ceiling=500, voicing_threshold=.45, octave_cost=.01, octave_jump_cost=.5)
    t, h = p.xs(), p.selected_array['frequency'].copy()
    if not (h > 0).any(): return ref, []
    ref = ref or float(np.median(h[h > 0])); W = 1024; win = np.hanning(W); z = np.pad(y, W)
    for i in np.where(h > ref * 1.35)[0]:       # con energía en f/2 o en 3f/2, la voz de verdad es la octava de abajo
        c = int(t[i] * 16000) + W; S = np.abs(np.fft.rfft(z[c - W // 2:c + W // 2] * win, 8192)); f = h[i]
        e = lambda q: S[int((q - 12) * 8192 / 16000):int((q + 12) * 8192 / 16000) + 1].max() + 1e-9
        if max(e(f / 2) / e(f), e(1.5 * f) / max(e(f), e(2 * f))) > .5: h[i] /= 2
    s = np.where(h > 0, 12 * np.log2(np.maximum(h, 1) / ref), np.nan); m = np.full(len(s), np.nan)
    for k in range(len(s)):
        v = s[max(0, k - 8):k + 9]; v = v[np.isfinite(v)]
        if len(v) >= 11: m[k] = np.median(v)
    out, i = [], 0
    while i < len(m):
        if m[i] > tope:
            a = b = i
            while a > 0 and m[a - 1] > tope - 2: a -= 1
            while b + 1 < len(m) and m[b + 1] > tope - 2: b += 1
            if t[b] - t[a] >= dur: out.append((float(t[a]), float(t[b]), float(np.nanmax(m[a:b + 1]))))
            i = b + 1
        else: i += 1
    return ref, out
CLIP = 13.8      # en una toma suelta, algo más estricto: la nieve (13:16, 02/01/2027) pasaba por décimas en la toma y fallaba en la pista entera
def trozo(a): f, i, j, ref = a; x, sr = sf.read(f, start=i, stop=j, dtype='float32'); return i / sr, agudos(x if x.ndim == 1 else x[:, 0], sr, ref)[1]
if __name__ == '__main__':
    if sys.argv[1] == '--clip':
        f = sys.argv[2]; x, sr = lee(f); w = f[:-4] + '.whisper2.json'; P = json.load(open(w)) if os.path.exists(w) else []
        print(json.dumps([f"se vuelve aguda de golpe a los {a:.1f} s ({m:+.0f} st): «{' '.join(q[0] for q in P if q[2] > a - .2 and q[1] < b + .2)}»" for a, b, m in agudos(x, sr, float(sys.argv[3]), CLIP)[1] for _ in range(3)], ensure_ascii=False)); sys.exit()
    d, l = sys.argv[1:3]; f = f'{d}/voz-{l}.wav'; I = sf.info(f); sr, N = I.samplerate, I.frames
    x, _ = sf.read(f, stop=min(N, 240 * sr), dtype='float32'); ref, _ = agudos(x if x.ndim == 1 else x[:, 0], sr)
    T = [(f, int(a), min(N, a + 61 * sr), ref) for a in range(0, N, 60 * sr)]
    with cf.ProcessPoolExecutor(int(os.environ.get('HILOS', 2))) as E: R = sorted({(round(i0 + a, 1), round(b - a, 2), round(m, 1)) for i0, r in E.map(trozo, T) for a, b, m in r})
    q = lambda t: sum(float(v) * k for v, k in zip(t.replace(',', '.').split(':'), (3600, 60, 1))); S = []
    if os.path.exists(s := f'{d}/subtitulos-{l}.srt'): S = [(*map(q, z[1].split(' --> ')), ' '.join(z[2:])) for z in (b.strip().split('\n') for b in open(s).read().split('\n\n')) if len(z) > 2]
    for a, u, m in R: print(f"  AGUDA {int(a // 60)}:{a % 60:04.1f} ({u:.2f} s, {m:+.0f} st sobre {ref:.0f} Hz) «{next((t for i, j, t in S if i - .4 <= a <= j), '')[:80]}»")
    print(f'{l}: {len(R)} subidas de golpe'); sys.exit(bool(R))
