"""Que la voz no se vuelva aguda por ratos (el usuario, 30/12/2026: «la voz se vuelve aguda por ratos, eso no debería pasar más»).
ZONOS3 y Supertonic se van subiendo de tono y de volumen dentro de un párrafo; el reconocedor de hablantes no lo ve, porque sigue siendo la misma voz.
Mide el tono (Praat) y lo baja con PSOLA donde la media corta se aleja de la de su pista; la entonación de cada frase se queda. NO cambia la duración
de nada: valen la misma línea de tiempo, los mismos subtítulos y la misma imagen. Lo que ya está bien sale intacto, muestra por muestra.
  nivelar-tono.py <entrada.wav> <linea.json> <idioma> <salida.wav>      corrige y mide
  nivelar-tono.py <entrada.wav> <linea.json> <idioma> --mide            solo mide; sale con 1 si alguna oración se va más de 3,5 semitonos (al nivelar, la media de la pista baja un poco)
Lo llama nivelar-tono.sh (entorno propio: praat-parselmouth, numpy, scipy, soundfile)."""
import json, re, sys
import numpy as np, soundfile as sf, parselmouth
from parselmouth.praat import call
from scipy.ndimage import gaussian_filter1d
from scipy.signal import resample_poly
ent, lin, l, sal = sys.argv[1:5]
LIBRE, RESTO, PASO = 1., .1, .01         # hasta 1 semitono por encima no se toca; de lo que pase de ahí se queda un 10 %
W = json.load(open(lin))['palabras'][l]; FIN = re.compile(r'[.!?…]["»”’)]*$')
ORA = []; a = 0
for i, w in enumerate(W):
    if FIN.search(w['p']) or i == len(W) - 1: ORA.append((W[a]['i'], w['f'], ' '.join(q['p'] for q in W[a:i + 1]))); a = i + 1
def pista(x, sr):
    g = np.gcd(sr, 16000); y = resample_poly(x, 16000 // g, sr // g); s = parselmouth.Sound(y, 16000)
    P = s.to_pitch_ac(time_step=PASO, pitch_floor=60, pitch_ceiling=300, voicing_threshold=.5, octave_cost=.003, octave_jump_cost=.8); f = P.selected_array['frequency']; f[f <= 0] = np.nan
    c = np.array([np.nanmedian(f[max(0, i - 60):i + 61]) if np.isfinite(f[i]) else np.nan for i in range(len(f))]); d = f > c * 1.65; f[d] /= 2   # la voz rasgada engaña al medidor: lee una octava de más
    n = int(PASO * 16000); e = np.sqrt(np.convolve(y ** 2, np.ones(3 * n) / (3 * n), 'same')); return P.xs(), f, 20 * np.log10(np.interp(P.xs(), np.arange(len(y)) / 16000, e) + 1e-6)
def medir(t, f, e, M, E):
    R = []
    for i, j, q in ORA:
        k = (t >= i) & (t <= j) & np.isfinite(f)
        if k.sum() >= 25: R.append((12 * np.log2(np.median(f[k]) / M), 12 * np.log2(np.percentile(f[k], 90) / M), np.percentile(e[k], 70) - E, i, j, q))
    return R
def di(R, q):
    s = np.array([r[0] for r in R]); print(f'{l} {q}: {len(R)} oraciones; se van más de 2 semitonos {np.mean(s > 2):.1%}, más de 3 {(s > 3).sum()}, la peor {s.max():+.1f}; volumen de más: {np.sum([r[2] > 3 for r in R])} de más de 3 dB')
x, SR = sf.read(ent); x = x if x.ndim == 1 else x[:, 0]; t, f, e = pista(x, SR); v = np.isfinite(f); M = np.median(f[v]); E = np.median([np.percentile(e[(t >= i) & (t <= j)], 70) for i, j, _ in ORA])
R = medir(t, f, e, M, E); print(f'{l}: tono medio {M:.0f} Hz'); di(R, 'antes')
if sal == '--mide':
    for r in sorted(R, reverse=True)[:12]:
        if r[0] > 2.5: print(f'  {r[0]:+.1f}  {r[3] // 60:.0f}:{r[3] % 60:04.1f}  «{r[5][:90]}»')
    sys.exit(1 if any(r[0] > 3.5 for r in R) else 0)
# la media corta: mediana del tono en ±0,8 s sin salirse de la oración, y suavizada
st = 12 * np.log2(f / M); lento = np.full(len(t), np.nan); H = int(.8 / PASO)
for i, j, _ in ORA:
    k = np.where((t >= i - .05) & (t <= j + .05))[0]
    if not len(k): continue
    k0, k1 = k[0], k[-1] + 1; s = st[k0:k1]
    if np.isfinite(s).sum() < 6: continue
    m = np.array([np.nanmedian(s[max(0, q - H):q + H + 1]) if np.isfinite(s[max(0, q - H):q + H + 1]).sum() > 4 else np.nan for q in range(len(s))]); ok = np.isfinite(m); m = np.interp(np.arange(len(m)), np.where(ok)[0], m[ok]); lento[k0:k1] = gaussian_filter1d(m, .2 / PASO, mode='nearest')
exc = np.nan_to_num(np.clip(lento - LIBRE, 0, None)); baja = -exc * (1 - RESTO)
alto = np.nan_to_num(st + baja); baja -= np.clip(np.clip(alto - 6, 0, None) * .6, 0, 2.5)      # y las puntas sueltas, a más de 6 semitonos
liso = gaussian_filter1d(baja, .03 / PASO)
gan = np.zeros(len(t))                                                        # el volumen: lo que pase de +2 dB se queda en un 30 %
for i, j, _ in ORA:
    k = (t >= i - .05) & (t <= j + .05); d = np.percentile(e[k], 70) - E if k.any() else 0
    if d > 2: gan[k] = -(d - 2) * .7
gan = gaussian_filter1d(gan, .06 / PASO)
# trozos entre silencios que necesitan arreglo; lo demás no se toca
piso = E - 28; T = []; hab = np.zeros(len(t), bool)
for i, j, _ in ORA: hab |= (t >= i - .08) & (t <= j + .12)
q = 0
while q < len(t):
    if not hab[q]: q += 1; continue
    r = q
    while r < len(t) and hab[r]: r += 1
    c = q                                                                     # dentro, se parte en los silencios de verdad
    for z in range(q, r + 1):
        if z == r or (z - c > 80 and np.all(e[max(0, z - 3):z + 4] < piso)):
            if np.max(np.abs(baja[c:z]), initial=0) > .4: T.append((t[c], t[min(z, len(t) - 1)]))
            c = z
    q = r
y = x.copy(); seg = 0.
for i, j in T:
    m = .06; p, q = max(0, int((i - m) * SR)), min(len(x), int((j + m) * SR)); s = parselmouth.Sound(x[p:q], SR); t0 = p / SR
    man = call(s, 'To Manipulation', PASO, 60, 300); viejo = call(man, 'Extract pitch tier'); tier = call('Create PitchTier', 'n', 0, s.xmax); n = call(viejo, 'Get number of points')
    if n < 3: continue
    for z in range(1, n + 1):   # el tono que él mismo mide, por la bajada: así lo que lee mal se queda como estaba
        h = call(viejo, 'Get time from index', z); call(tier, 'Add point', h, call(viejo, 'Get value at index', z) * 2 ** (np.interp(h + t0, t, liso) / 12))
    call([tier, man], 'Replace pitch tier'); o = call(man, 'Get resynthesis (overlap-add)').values[0]; o = np.pad(o, (0, max(0, q - p - len(o))))[:q - p]
    w = np.ones(q - p); b = int(m * .8 * SR); w[:b] = np.linspace(0, 1, b); w[-b:] = np.linspace(1, 0, b); y[p:q] = y[p:q] * (1 - w) + o * w; seg += j - i
y *= 10 ** (np.interp(np.arange(len(y)) / SR, t, gan) / 20)
sf.write(sal, y.astype('float32') if np.abs(y).max() < 1 else y / np.abs(y).max() * .99, SR, subtype='PCM_16')
t2, f2, e2 = pista(y, SR); di(medir(t2, f2, e2, M, E), 'después'); print(f'  retocados {seg:.0f} s de {len(x) / SR:.0f}; la mayor bajada {-baja.min():.1f} semitonos')
