"""Las frases que suenan distintas del resto, aunque ya no suenen agudas (el usuario, 30/12/2026). Lo llama rehacer-frases.sh.
control-voz.py se salta lo que dura menos de 1,3 s y usa un listón fijo; aquí cada oración se compara con las de SU MISMA duración.
  rehacer-frases.py <build> <idioma> mide [--lista]             (entorno hablante) escribe raras-<idioma>.json: z < -2,5, o el tono +30 Hz durante 2 s
  rehacer-frases.py <build> <idioma> tomas <guion.json> [n]     (entorno voz) n tomas de cada una, dicha detrás de la oración anterior y recortada
  rehacer-frases.py <build> <idioma> pone                       (entorno hablante) elige la que más se parece a la voz normal y a sus vecinas, y la
                                                                pone en su sitio, sin mover nada de lo demás; si ninguna mejora, se queda la que hay
Lo que había se guarda en rehechas-<idioma>.npz. Oraciones de más: segundos separados por comas en la variable MAS."""
import difflib, json, os, re, subprocess, sys, tempfile, unicodedata
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
B, l, paso, *R = sys.argv[1:]; VOZ = os.path.expanduser('~/.cache/ask-atom/voz'); D = f'{B}/tomas-{l}'; FIN = re.compile(r'[.!?…]["»”’)]*$')
L = json.load(open(B + '/linea.json')); W = L['palabras'][l]; T = []; a = 0
for i, w in enumerate(W):
    if FIN.search(w['p']) or i == len(W) - 1: T.append((a, i)); a = i + 1
ini = [W[a]['i'] for a, b in T]; fin = [W[b]['f'] for a, b in T]; txt = [' '.join(w['p'] for w in W[a:b + 1]) for a, b in T]; N = len(T)
hm = lambda s: f'{int(s // 60)}:{s % 60:04.1f}'
def norm(t): return ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if c.isalnum())

if paso == 'tomas':
    g = json.load(open(R[0])); n = int(R[1]) if len(R) > 1 else 8; V = g['voces'][l]; M = VOZ + '/modelos'; os.makedirs(D, exist_ok=True)
    # el texto que se locuta (es_voz, con la pronunciación) de cada oración, por orden
    dicho = {}; k = 0; par = {}
    for e in g['escenas']:
        for f in e['frases']:
            vis = [x for x in re.findall(r'\S.*?[.!?…]["»”’)]*(?=\s|$)|\S.*$', f[l])]; voz = [x for x in re.findall(r'\S.*?[.!?…]["»”’)]*(?=\s|$)|\S.*$', f.get(l + '_voz', f[l]))]
            for q, v in enumerate(vis):
                if k < N and difflib.SequenceMatcher(None, norm(v), norm(txt[k])).ratio() > .7: dicho[k] = voz[q] if len(voz) == len(vis) else v; par[k] = f['n']
                else: sys.exit(f'no casa la oración {k}: guion «{v[:60]}», línea «{txt[k][:60] if k < N else "—"}»')
                k += 1
    from faster_whisper import WhisperModel
    wh = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('HILOS', 4))); st = None
    if V['motor'] == 'supertonic':
        from supertonic import TTS
        st = TTS(model='supertonic-3', model_dir=f'{M}/supertonic3', auto_download=False)
    VE = {i['frase']: i['velocidad'] for i in json.load(open(B + '/informe.json')) if i['idioma'] == l}      # a la velocidad con la que se dijo su párrafo
    def toma(t, s, ve, n0=9):
        if st:
            np.random.seed(9000 + s); y, _ = st.synthesize(t, voice_style=st.get_voice_style(voice_name=V['voz']), lang='en', total_steps=V.get('pasos', 8), speed=ve * (1, 1.04, 1.08)[s % 3]); return np.asarray(y, float).squeeze(), st.sample_rate
        with tempfile.TemporaryDirectory() as d:
            o = [f'{VOZ}/zonos3/repo/servers/ggml/build/zonos3-cli', f'{M}/zonos3/backbone-ptq.gguf', '--cpu', '--tts', t, f'{d}/z.wav', '--speaker-embedding', f"{M}/zonos3/voces/{V['voz']}.embedding.npy", '--seed', str(9000 + s), '--headroom-db', str(V.get('headroom', 3)), '--max', '1500']
            if s >= n0 and s % 2: o += ['--speaking-rate', f'{min(22, len(t.encode()) / ve):.1f}']      # segunda vuelta: la mitad, un poco más deprisa, para que quepa
            for c, x in sorted(V.get('controles', {}).items()): o += ['--control', f'{c}={x}']
            r = subprocess.run(o, check=True, capture_output=True, text=True); y, sr = sf.read(f'{d}/z.wav'); return (y if y.ndim == 1 else y.mean(1)), sr
    X = json.load(open(f'{B}/raras-{l}.json')); RE = json.load(open(D + '/tomas.json')) if os.path.exists(D + '/tomas.json') else {}
    for r in X:
        k = r['k']; S = RE.setdefault(str(k), []); antes = k > 0 and par.get(k - 1) == par[k]; otra = k - 1 if antes else k + 1 if par.get(k + 1) == par[k] else None
        if os.environ.get('SOLO') and k not in json.load(open(f'{B}/quedan-{l}.json')): continue
        for s in range(len(S), n):
            solo = otra is None or (s % 4 == 3 and len(dicho[k]) > 25); t = dicho[k] if solo else f'{dicho[k - 1]} {dicho[k]}' if antes else f'{dicho[k]} {dicho[k + 1]}'
            if t.endswith(('!', '!"', '!»')) and s % 2: t = t.replace('!', '.')      # la exclamación es lo que la dispara
            y, sr = toma(t, s, VE.get(par[k], 1) if st else (fin[k] - ini[k]) * len(t.encode()) / len(dicho[k].encode()) + .3 * (not solo)); q = resample_poly(np.r_[np.zeros(int(.3 * sr)), y, np.zeros(int(.3 * sr))], 160, sr // 100) if sr % 100 == 0 else None
            sg, _ = wh.transcribe(q.astype('float32'), language=l, beam_size=5, word_timestamps=True); P = [(w.word, w.start - .3, w.end - .3) for z in sg for w in z.words]; c0, c1 = 0, len(P); m = norm(dicho[k])
            if not solo and len(P) > 1:      # el corte entre las dos oraciones que mejor deja la de aquí
                f = lambda c: difflib.SequenceMatcher(None, norm(''.join(p[0] for p in (P[c:] if antes else P[:c]))), m, False).ratio() + difflib.SequenceMatcher(None, norm(''.join(p[0] for p in (P[:c] if antes else P[c:]))), norm(dicho[otra]), False).ratio()
                c = max(range(1, len(P)), key=f); c0, c1 = (c, len(P)) if antes else (0, c)
            oye = ''.join(p[0] for p in P[c0:c1]).strip(); i, j = 0, len(y)
            h = int(.01 * sr); en = np.convolve(y ** 2, np.ones(3 * h), 'same')[::h]
            if not solo and len(P) > 1:
                p, u = P[c - 1][2], P[c][1]; z0, z1 = max(0, int((min(p, u) - .15) * 100)), int((max(p, u) + .15) * 100); z = (z0 + int(np.argmin(en[z0:z1]))) * h; i, j = (z, len(y)) if antes else (0, z)
            y = y[i:j]; e = np.convolve(y ** 2, np.ones(2 * h) / (2 * h), 'same') ** .5; v = np.where(e > .012 * e.max())[0]; y = y[max(0, v[0] - 2 * h):v[-1] + 5 * h].copy(); b = h; y[:b] *= np.linspace(0, 1, b); y[-3 * b:] *= np.linspace(1, 0, 3 * b)
            sf.write(f'{D}/{k}-{s}.wav', y, sr, subtype='FLOAT'); S.append({'s': s, 'solo': bool(solo), 'dur': len(y) / sr, 'oye': oye, 'bien': difflib.SequenceMatcher(None, norm(oye), m, False).ratio()}); json.dump(RE, open(D + '/tomas.json', 'w'), ensure_ascii=False)
        print(f'{l} {hm(ini[k])} «{txt[k][:50]}»: {len(S)} tomas, {sum(z["bien"] > .9 for z in S)} con las palabras bien', flush=True)
    sys.exit()

import sherpa_onnx as so, parselmouth
E = so.SpeakerEmbeddingExtractor(so.SpeakerEmbeddingExtractorConfig(model=VOZ + '/hablante/wespeaker_en_voxceleb_resnet34_LM.onnx', num_threads=2))
def huella(y):
    s = E.create_stream(); s.accept_waveform(16000, y.astype('float32')); s.input_finished(); v = np.array(E.compute(s)); return v / np.linalg.norm(v)
def a16(y, sr): g = np.gcd(sr, 16000); return resample_poly(y, 16000 // g, sr // g)
def tono(y):
    P = parselmouth.Sound(y, 16000).to_pitch_ac(time_step=.01, pitch_floor=60, pitch_ceiling=300, voicing_threshold=.5, octave_cost=.003, octave_jump_cost=.8); f = P.selected_array['frequency']; f[f <= 0] = np.nan
    c = np.array([np.nanmedian(f[max(0, i - 60):i + 61]) if np.isfinite(f[i]) else np.nan for i in range(len(f))]); f[f > c * 1.65] /= 2; return P.xs(), f
def subida(t, f, i, j):      # el tramo de 2 s más alto, en Hz sobre la media (control-tono.py: a más de +30 suena a que se dispara)
    return max((np.median(q) for z in np.arange(i, max(i + .01, j - 1.9), .25) for q in [f[(t >= z) & (t < z + 2) & np.isfinite(f)]] if len(q) > 60), default=M0) - M0
FW = f'{B}/voz-{l}.wav'; x, SR = sf.read(FW); x = x if x.ndim == 1 else x[:, 0]; y16 = a16(x, SR); t, f = tono(y16); M0 = np.nanmedian(f); D_ = np.array(fin) - np.array(ini)
tr = lambda i, j: y16[int(i * 16000):int(j * 16000)]
V = np.array([huella(tr(i, j)) if j - i >= .5 else np.zeros(256) for i, j in zip(ini, fin)]); G = D_ >= 1.6; c = V[G].mean(0)
for _ in range(3): p = V[G] @ (c / np.linalg.norm(c)); c = V[G][p >= np.percentile(p, 20)].mean(0)
c /= np.linalg.norm(c); p = V @ c; U = np.where(D_ >= .5)[0]
def z_de(q, d): s = U[np.argsort(abs(D_[U] - d))[:81]]; m = np.median(p[s]); return (q - m) / (1.4826 * np.median(abs(p[s] - m)))
def st(ff): ff = ff[np.isfinite(ff)]; return 12 * np.log2(np.median(ff) / M0) if len(ff) > 12 else np.nan
en = lambda i, j: (t >= i) & (t <= j)
Z = np.array([z_de(p[k], D_[k]) if D_[k] >= .5 else 0 for k in range(N)]); SB = np.array([subida(t, f, ini[k], fin[k]) for k in range(N)])
if paso == 'mide':
    mas = [int(np.argmin(abs(np.array(ini) - float(q)))) for q in os.environ.get('MAS', '').split(',') if q]
    K = sorted({k for k in range(N) if Z[k] < -2.5 or SB[k] > 30} | set(mas)); json.dump([{'k': k, 'i': ini[k], 'z': float(Z[k]), 'p': float(p[k]), 'sube': float(SB[k]), 't': txt[k]} for k in K], open(f'{B}/raras-{l}.json', 'w'), ensure_ascii=False, indent=1)
    print(f'{l}: {N} oraciones; suenan distintas {(Z < -2.5).sum()} (muy distintas, z < -4: {(Z < -4).sum()}); con el tono más de +30 Hz durante 2 s: {(SB > 30).sum()}' + (f'; añadidas a mano {len(mas)}; en total {len(K)}' if mas else ''))
    if '--lista' in R:
        for k in sorted(K, key=lambda k: Z[k]): print(f'  z {Z[k]:+.1f}  parecido {p[k]:.2f}  sube {SB[k]:+.0f} Hz  {hm(ini[k])}  «{txt[k][:70]}»')
    sys.exit()

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from nivelar_voz import AJUSTE, nivelar
RE = json.load(open(D + '/tomas.json')); viejo = {}; n = 0; H = []
def nivel(y, sr): h = int(.02 * sr); e = np.sqrt(np.mean(y[:len(y) // h * h].reshape(-1, h) ** 2, 1)); return np.median(e[e > .1 * e.max()])
def aprieta(y, sr, d):      # quita d segundos de las pausas de dentro (nunca menos de 0,09 s cada una); si no llega, la deja como está
    h = int(.01 * sr); e = np.sqrt(np.mean(y[:len(y) // h * h].reshape(-1, h) ** 2, 1)); m = e < .035 * np.percentile(e, 95); P = []; a = None
    for n_, q in enumerate(np.r_[m, False]):
        if q and a is None: a = n_
        if not q and a is not None:
            if n_ - a > 9 and a > 3 and n_ < len(m) - 3: P.append((a, n_))
            a = None
    s_ = sum(b - a - 9 for a, b in P) * .01
    if s_ < d: return None
    o = []; u = 0; w = int(.004 * sr)
    for a, b in P:
        q = int((b - a - 9) * .01 * d / s_ * sr); c = (a + b) * h // 2; i, j = c - q // 2, c - q // 2 + q; A_ = y[u:i].copy(); A_[-w:] *= np.linspace(1, 0, w); y = y.copy(); y[j:j + w] *= np.linspace(0, 1, w); o.append(A_); u = j
    return np.concatenate(o + [y[u:]])
def suena(i, j):      # casillas de 10 ms con voz entre i y j segundos
    q = x[int(i * SR):int(j * SR)]; h = SR // 100; return np.sqrt(np.mean(q[:len(q) // h * h].reshape(-1, h) ** 2, 1)) > .004
def vecinas(k): return [q for q in (k - 2, k - 1, k + 1, k + 2) if 0 <= q < N and str(q) not in RE and D_[q] >= 1 and abs(ini[q] - ini[k]) < 20]
for K, S in RE.items():
    k = int(K); i, j = ini[k], fin[k]; e = np.sqrt(np.convolve(x[int(i * SR):int(j * SR)] ** 2, np.ones(882) / 882, 'same')); q = np.where(e > .06 * e.max())[0][0] / SR
    if q > .25: i += q - .03      # Whisper cuenta el silencio de antes como parte de la primera palabra
    elif k and i - fin[k - 1] < .05:      # la cola de la oración de antes, metida en la primera palabra de esta: se respeta
        v = suena(i, min(i + 1, j)); c0 = next((n_ for n_ in range(min(35, len(v))) if not v[n_:n_ + 8].any()), None)
        if c0 is not None and v[c0:].any(): i += (c0 + int(np.argmax(v[c0:]))) * .01 - .03
    sig = ini[k + 1] if k + 1 < N else j + 1; hueco = max(sig - max(.1, min(.3, (sig - j) * .5)), j) - i; ve = vecinas(k); cv = V[ve].mean(0) if ve else c; cv = cv / np.linalg.norm(cv); sv = np.nanmedian([st(f[en(ini[q], fin[q])]) for q in ve]) if ve else 0
    def nota(v, h, ff, sub): return v @ c + .7 * (v @ cv) - .05 * max(0, abs(h - sv) - 1) - .08 * max(0, abs(h) - 1.5) - .01 * max(0, sub - 25)
    n0 = nota(V[k] if D_[k] >= .5 else huella(tr(i, j)), st(f[en(i, j)]), None, SB[k]); C = []; no = []
    for s in S:
        m_ = 'palabras' if s['bien'] < .85 and not re.search(r'\d', s['oye']) else 'corta' if s['dur'] < (.72 if j - i > 2 else .5) * (j - i) else ''
        if m_: no.append(m_); continue
        y, sr = sf.read(f'{D}/{k}-{s["s"]}.wav'); de = s['dur'] - .05 - hueco; y = aprieta(y, sr, de + .01) if de > 0 else y
        if y is None: no.append(f'larga {de:+.2f}'); continue
        y = nivelar(y, sr, *AJUSTE[l]); g = np.gcd(sr, SR); y = resample_poly(y, SR // g, sr // g); q = a16(y, SR); tt, ff = tono(q); h = st(ff)
        if not np.isfinite(h): continue
        v = huella(q); C.append((nota(v, h, ff, subida(tt, ff, 0, len(q) / 16000)), z_de(v @ c, len(q) / 16000), v @ c, h, subida(tt, ff, 0, len(q) / 16000), y, s))
    no += [f'sube {q[4]:.0f}' if q[4] > 28 else f'z {q[1]:.1f}' if q[1] <= -2 else f'tono {q[3] - sv:+.1f}' for q in C if q[4] > 28 or q[1] <= -2 or abs(q[3] - sv) >= 3]
    C = [q for q in C if q[4] <= 28 and q[1] > -2 and abs(q[3] - sv) < 3]; C.sort(key=lambda q: -q[0])
    if not C or C[0][0] < n0 + .03: H.append((k, Z[k], None, f'{len(C)}; hueco {hueco:.2f}, nota {n0:.2f} → ' + (f'{C[0][0]:.2f}' if C else '—') + '; ' + ', '.join(no))); continue
    q = C[0]; y = q[5]; a, b = int((i - .03) * SR), int(min(sig - .02, max(j, i + len(y) / SR) + .06) * SR)
    v = suena(b / SR, sig - .02); c0 = next((n_ for n_ in range(len(v)) if not v[n_:n_ + 6].any()), len(v)); b += c0 * SR // 100      # si la frase vieja acababa después de lo que dice Whisper, no queda ni un resto
    if k + 1 < N and suena(sig - .06, sig + .02).all():      # Whisper adelanta la palabra siguiente: la cola vieja sigue sonando en «sig» («esperando… ando», cine 3:16)
        v = suena(sig, sig + .7); c0 = next((n_ for n_ in range(len(v)) if not v[n_:n_ + 6].any()), None)
        if c0 is not None and v[c0:].any(): b = max(b, int((sig + c0 * .01) * SR))
    viejo[f'{a}'] = x[a:b].astype('float32'); y = y * min(nivel(x[int(i * SR):int(j * SR)], SR) / nivel(y, SR), .9 / np.abs(y).max()) if D_[k] > .4 else y
    seg = np.zeros(b - a); w = int(.008 * SR); seg[:w] = x[a:a + w] * np.linspace(1, 0, w); seg[-w:] = x[b - w:b] * np.linspace(0, 1, w); o = int(.01 * SR); y = y[:len(seg) - o]; seg[o:o + len(y)] += y; x[a:b] = seg; n += 1
    r = (len(y) / SR - .05) / (j - i); A, Bf = T[k]; W[A]['i'] = max(W[A]['i'], i)
    for w_ in W[A:Bf + 1]: w_['i'], w_['f'] = round(i + (w_['i'] - i) * r, 3), round(i + (w_['f'] - i) * r, 3)
    H.append((k, Z[k], q, len(C)))
json.dump([h[0] for h in H if h[2] is None], open(f'{B}/quedan-{l}.json', 'w'))
if 'ensayo' not in R: np.savez_compressed(f'{B}/rehechas-{l}.npz', **viejo); json.dump(L, open(f'{B}/linea-{l}.json', 'w'), ensure_ascii=False); sf.write(FW, x, SR, subtype='PCM_16')
print(f'{l}: {n} de {len(RE)} oraciones rehechas')
for k, z, q, m in H: print(f'  {hm(ini[k])} z {z:+.1f} → ' + (f'{q[1]:+.1f}, parecido {p[k]:.2f} → {q[2]:.2f}, tono {q[3]:+.1f} st, {D_[k]:.2f} → {len(q[5]) / SR:.2f} s' if q else 'se queda la que hay') + f' ({m} válidas) «{txt[k][:45]}»')
