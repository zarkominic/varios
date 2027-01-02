"""Oye un aviso de control-letra: transcribe el trozo con Whisper, dos veces, y pone al lado el guion. El juez de letra se salta los números al final de frase
(peluches, 01/01/2027: «uno», «15», «29» y «39» salían como FALTA y se oían).
Uso (con el Python del entorno «venv» de la voz): oye.py <build> <es|en> <segundo> [<segundo> …]   (el segundo con que empieza la oración, el del aviso)"""
import json, re, sys
from math import gcd
import soundfile as sf
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
B, l = sys.argv[1:3]; W = json.load(open(B + '/linea.json'))['palabras'][l]; m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2); f = f'{B}/voz-{l}.wav'; sr = sf.info(f).samplerate
for t in map(float, sys.argv[3:]):
    a = min(range(len(W)), key=lambda i: abs(W[i]['i'] - t)); b = a
    while b < len(W) - 1 and not re.search(r'[.!?…]["»”’)]*$', W[b]['p']): b += 1
    b = min(b + 2, len(W) - 1); i, j = max(0, W[a]['i'] - .2), W[b]['f'] + .2   # con dos palabras de la siguiente: Whisper se come el final de un trozo cortado justo
    x, _ = sf.read(f, start=int(i * sr), frames=int((j - i) * sr), dtype='float32'); x = x if x.ndim == 1 else x[:, 0]; g = gcd(16000, sr); x = resample_poly(x, 16000 // g, sr // g).astype('float32')
    print(f'{int(t // 60)}:{t % 60:04.1f}\n  guion:', ' '.join(w['p'] for w in W[a:b + 1]))
    for n in (1, 5): print('  oye:  ', ' '.join(s.text.strip() for s in m.transcribe(x, language=l, beam_size=n, condition_on_previous_text=False)[0]))
