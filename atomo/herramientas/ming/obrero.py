"""Obrero de Ming-3.0-tts-0.5B (inclusionAI, MIT) para locutar_frases.py: carga el modelo una vez y atiende peticiones.

    <voz>/ming/venv/bin/python obrero.py <voz>/ming

Lee de la entrada una petición JSON por línea y contesta con otra: {"texto", "lang", "voz", "semilla", "salida"} →
{"ok": true, "dura": s, "calculo": s}. Va en su propio venv (torch) y en CPU (cpu.patch): unos 4–5 s de cálculo por segundo.

Las voces (voces/, muestras sintéticas nuestras). Ming saca dos cosas de una muestra: el TIMBRE (el vector de CampPlus) y la
ENTONACIÓN y el ritmo (la onda, que continúa). Se pueden coger de dos muestras distintas si dicen la misma frase:
- «rodrigo» (español): timbre y onda de Rodrigo de ZONOS3, elegida por el usuario a ciegas el 25/12/2026;
- «mezcla» (inglés): onda de M1 de Supertonic y timbre de am_michael de Kokoro. El usuario, 25/12/2026: «me gusta el audio 1
  pero me gusta la voz del 2»;
- «michael» y «michael-agil»: solo am_michael, leído a 0,95 y a 1,12.
"""
import ctypes, gc, json, os, sys, time
D = sys.argv[1]
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voces')
sys.path.insert(0, f'{D}/repo')
real, sys.stdout = sys.stdout, sys.stderr      # lo que imprime Ming no ensucia las respuestas
import soundfile as sf, torch
torch.set_num_threads(int(os.environ.get('MING_HILOS', 4)))
from ming_tts import MingTTS

EN = 'I spent that whole summer driving across Montana with my brother, and I still think about it.'
ES = 'Los vikingos de Groenlandia desaparecieron, y la última noticia que tenemos de ellos es una boda.'
VOCES = {'rodrigo': ('rodrigo', 'rodrigo', ES), 'mezcla': ('michael-m1', 'michael', EN), 'm1': ('m1', 'm1', EN),
         'michael': ('michael', 'michael', EN), 'michael-agil': ('michael-agil', 'michael-agil', EN)}   # onda, timbre, lo que dicen

m = MingTTS(f'{D}/modelo', device='cpu', text_normalization=False)
_preparar = m.prepare_prompt
def preparar(clave, use_spk_emb):
    onda, timbre, _ = VOCES[os.path.basename(clave)]
    torch.manual_seed(1895)                    # la onda se codifica siempre igual, sea cual sea la semilla de la toma
    latente, _ = _preparar(f'{V}/{onda}.wav', True)
    _, vector = _preparar(f'{V}/{timbre}.wav', True)
    return latente, (vector if use_spk_emb else None)
m.prepare_prompt = preparar

def responde(x):
    print(json.dumps(x, ensure_ascii=False), file=real, flush=True)
responde({'ok': True, 'listo': True})
for linea in sys.stdin:
    p = json.loads(linea)
    try:
        t = time.time()
        latente = m.prepare_prompt(p['voz'], True)      # antes de la semilla: que la primera toma no gaste azar de más
        guarda, m.prepare_prompt = m.prepare_prompt, lambda *a: latente
        torch.manual_seed(int(p['semilla']))
        try:
            w = m.synthesize(task='TTS' if p['lang'] == 'en' else 'MULTILINGUAL', language_id=None if p['lang'] == 'en' else p['lang'],
                             text=p['texto'], prompt_wav_path=p['voz'], prompt_text=VOCES[p['voz']][2], use_spk_emb=True, max_length=400)
        finally:
            m.prepare_prompt = guarda
        sf.write(p['salida'], w.reshape(-1).float().numpy(), m.sample_rate)
        dura = w.shape[-1] / m.sample_rate; del w, latente; gc.collect(); ctypes.CDLL('libc.so.6').malloc_trim(0)
        responde({'ok': True, 'dura': round(dura, 2), 'calculo': round(time.time() - t, 1)})
    except Exception as e:
        import traceback; traceback.print_exc()
        responde({'ok': False, 'error': f'{type(e).__name__}: {e}'})
