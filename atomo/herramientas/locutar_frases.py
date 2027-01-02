"""Voz de un vídeo largo frase a frase, con control automático y el idioma principal marcando el ritmo.

Uso: python locutar_frases.py <guion.json> <salida> <carpeta_modelos> [--solo id1,id2] [--marcas <json>]

Sustituye a locutar_escenas.py + preparar_largo.py desde el episodio 3 (ver atomo/plato/VOZ.md):
  1. Cada frase de cada idioma es un clip propio (desde el 37: Supertonic 3 en inglés y ZONOS3-Mini en español; hasta
     el 36, Kokoro; desde el 61, Ming-3.0 en los dos; el motor lo dice guion.json «voces»). Nunca se corta una locución: las pausas
     solo van entre clips. Se locuta el texto «<idioma>_voz» si existe (cifras escritas como se
     dicen); los subtítulos usan el texto original.
  2. Control de cada clip con Whisper: palabras que faltan, sobran o se repiten, y huecos dentro de
     una palabra (como «cen…ter»). Un clip señalado se vuelve a sintetizar a otras velocidades; si
     ninguna sale limpia, se queda la mejor y va a la lista de <salida>/informe.json.
  3. Alineación por frases. Cada pareja de frases empieza a la vez en las dos pistas.
     - El idioma principal (guion «principal», inglés por defecto) va a su velocidad natural.
     - El otro se sintetiza a una velocidad que lo acerque (entre 0,85 y 1,10, para que siga sonando
       natural). Hasta el 15 se partía en las comas y se estiraba con rubberband hasta un 10 %; desde el 16 va entero
       y sin estirar (ENTERA), porque así sonaba entrecortado.
     - Si aun así es más largo, la frase ocupa lo que dure el más largo y el principal deja silencio
       detrás; si es más corto, el silencio lo deja él. Nunca se acelera una voz hasta que suene con prisa.
  4. Las marcas son el inicio de cada frase (con «_fin» al final de la frase principal), así caen
     igual en los dos idiomas.

Escribe en <salida>:
- linea.json: escenas con inicio, duración, voz, marcas y frases; palabras y energía;
- voz-en.wav, voz-es.wav, subtitulos-en.srt y subtitulos-es.srt;
- informe.json: cada clip con su velocidad, tempo y problemas;
- clips/: caché de síntesis y de Whisper.

Con --marcas, escribe además las marcas de cada escena para la vista previa del plató.

La G (canon desde el 54; el usuario, 13/12/2026, de oído con el 53: «Déjala para siguientes»; sonido_g.py dice cuándo
va: 'sonido' en guion.json o, si no está, su 'numero' >= 54). Con ZONOS3 en el idioma que no es el principal y cada
párrafo entero ('parrafo_entero'), el español ya no termina cada párrafo 5–8 s antes que el inglés:
  5. Cada párrafo se locuta primero como siempre (velocidad natural, ~18 bytes/s). Si dura menos que su inglés menos
     G_MARGEN, se pide a ZONOS3 más despacio con --speaking-rate en dos rondas (ritmo_g): la primera con la fórmula
     directa (bytes / (inglés − G_MARGEN), entre 15,5 y 18,2) y la segunda calibrada con lo que salió en la primera
     (Rodrigo habla 1,0–1,4 B/s más rápido de lo pedido y ZONOS3 solo tiene 30 casillas de ritmo, sacadas del gguf).
     Dos semillas por ronda (y una tercera si ninguna sale sin fallos nuevos). Vale una toma que no pase la duración
     inglesa y no vaya más rápida que la natural; entre las que valen, la de la segunda ronda sin fallos nuevos
     (los de la toma natural son del control, no de la voz), sin saltos de más de 3 dB del balance graves−medios entre
     oraciones y con el balance más cerca de la mediana del español del episodio (el «se acerca al micro» del 53); si
     ninguna vale, o todas las que valen tienen fallos nuevos, la natural. Nunca más despacio que 14,4 (lo más lento
     que se ha oído) ni más rápido que la natural.
     Si el español ya es más largo que el inglés, va como siempre. La línea de tiempo no cambia (manda el inglés).
     Con Ming (desde el 61) este paso no va: no tiene mando de velocidad.
  6. Retiempo de la pista ya nivelada (retiempo.py): el silencio que sobra al final de cada párrafo se reparte entre sus
     pausas de oración (hasta 1,1 s) y delante y detrás del párrafo. Las palabras de ese idioma siguen los tiempos
     nuevos y cada subtítulo empieza en su primera palabra (subtitulos.por_palabras), dentro de la norma. linea.json
     lleva 'sonido': 'G' (montar-largo.sh y short.py hacen entonces la mezcla G).
  informe.json lleva en cada clip español la «g»: natural, inglés, rondas y la toma elegida.
"""
import difflib, hashlib, json, os, re, subprocess, sys, tempfile, unicodedata
import numpy as np, soundfile as sf

args = sys.argv[1:]
opcion = lambda n: args.pop(args.index(n) + 1) if n in args else None
solo = opcion('--solo')
solo = solo.split(',') if solo else None
ruta_marcas = opcion('--marcas')
adelantar = opcion('--adelantar')     # --adelantar es: solo deja en la caché los clips de ese idioma (sus tomas) y acaba
args = [a for a in args if a not in ('--solo', '--marcas', '--adelantar')]
guion_path, salida, modelos = args[:3]

# Desde el 59 (el usuario, 23/12/2026: «Norma desde el 59»), 44,1 kHz, la frecuencia a la que generan Supertonic y ZONOS3;
# hasta el 58, 24 kHz, que corta todo lo que pasa de 12. Lo decide el 'numero' de guion.json; SR_VOZ lo fuerza. Los clips de cada frecuencia se guardan con su propia clave
FPS, SR = 30, int(os.environ.get('SR_VOZ') or (44100 if int(json.load(open(guion_path)).get('numero') or 0) >= 59 else 24000))
CLAVE_SR = '' if SR == 24000 else f'|sr{SR}'
ENTRADA, ENTRADA_CARTELA, SALIDA = 0.5, 1.5, 0.7    # s de escena antes de hablar (con cartela, más) y después
ENTRADA_ACTO = 1.4                                  # s de silencio antes de la primera frase de un acto (un «título»)
PAUSA = {'.': 0.8, '?': 0.9, '!': 0.85, ':': 0.6}   # silencio tras la frase (un punto y aparte) según su último signo
# Silencio dentro de una frase, entre trozos. Kokoro comprime la puntuación: en el episodio 8 había
# comas con 0 s de pausa. Como en el modo por cláusulas de PyKokoro, la frase se locuta en trozos
# partidos por los signos y la pausa se pone entre clips, así nunca cae dentro de una palabra.
PAUSA_DENTRO = {',': 0.3, ';': 0.42, ':': 0.42, '—': 0.32, '.': 0.6, '?': 0.65, '!': 0.6}
PAUSA_DENTRO['·'] = 0.32   # modo cuento: el respiro entre dos oraciones de un mismo párrafo
RAPIDO, LENTO = 1.10, 0.90                          # cuánto se puede estirar el idioma que se adapta
VEL_MIN, VEL_MAX = 0.85, 1.10                       # velocidades de síntesis que siguen sonando naturales
# Pronunciaciones que se corrigen en los fonemas. «Atom» en americano lleva una t blanda (ˈæɾəm) y
# suena «Adam»; con t de verdad y vocal llena (ˈætʌm) se entiende el nombre del canal.
FONEMAS = {'en': [('ˈæɾəm', 'ˈætʌm')], 'es': []}

g = json.load(open(guion_path))
PRINCIPAL = g.get('principal', 'en')
OTRO = 'es' if PRINCIPAL == 'en' else 'en'
IDIOMAS = (PRINCIPAL, OTRO)
VOCES = g['voces']
CLIPS = os.path.join(salida, 'clips')
os.makedirs(CLIPS, exist_ok=True)

_kokoro = _whisper = _chatterbox = None
def chatterbox():
    """Chatterbox multilingüe (Resemble AI, licencia MIT), en CPU. Solo se usó en el inglés del episodio 9: era más
    expresivo que Kokoro, pero el usuario oyó ruido de fondo en las pausas y desde el 10 se volvió a Kokoro (am_puck). En
    español se inventa frases y coge acento. Se queda por si se vuelve a probar; el canon no lo usa ni lo instala."""
    global _chatterbox
    if _chatterbox is None:
        import torch
        _carga = torch.load
        torch.load = lambda *a, **k: _carga(*a, **{**k, 'map_location': 'cpu'})   # los pesos vienen guardados para CUDA
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        _chatterbox = ChatterboxMultilingualTTS.from_pretrained(device=torch.device('cpu'))
    return _chatterbox
_supertonic = None
# Supertonic no deja tocar fonemas: «Atom» sale «Adam» (la t blanda americana, como en Kokoro). Escrito «Ah-tom», Whisper oye
# «Atom» (probado el 16/11/2026 frente a «Attom», «Atum», «Ahtom» y «At-tom»). Solo cambia lo que se sintetiza; el control
# compara con el texto original.
# El 17/11/2026 el usuario eligió de oído «At-um» (muestra C) frente a «Atom», «Ah-tom» (la del 37) y «Attom».
TEXTO_SUPERTONIC = [(re.compile(r'\bAtom\b'), 'At-um')]
NIVELADOR_ES = 'dynaudnorm=f=300:g=11:p=0.5:m=4:r=0.1'
def texto_supertonic(t):
    for x, y in TEXTO_SUPERTONIC:
        t = x.sub(y, t)
    return t
def supertonic():
    """Supertonic 3 (Supertone, OpenRAIL-M: la voz hay que declararla sintética), la voz inglesa desde el 37 (M1, elegida a
    ciegas por el usuario el 16/11/2026). Los pesos los baja preparar-voz.sh a <modelos>/supertonic3."""
    global _supertonic
    if _supertonic is None:
        from supertonic import TTS
        _supertonic = TTS(model='supertonic-3', model_dir=f'{modelos}/supertonic3', auto_download=False)
    return _supertonic

# Los motores que no tienen velocidad fiable: cada intento es otra toma (otra semilla), no otra velocidad.
TOMAS = ('chatterbox', 'zonos3', 'ming')
ZONOS3_CLI = os.path.join(os.path.dirname(os.path.abspath(modelos)), 'zonos3/repo/servers/ggml/build/zonos3-cli')

_ming = None
def ming(peticion, reintento=False):
    """Ming-3.0-tts (inclusionAI, MIT), las dos voces desde el 61: un proceso aparte con su venv (ming/obrero.py), que carga el
    modelo una vez y atiende una petición por línea."""
    global _ming
    if _ming is None:
        d = os.path.join(os.path.dirname(os.path.abspath(modelos)), 'ming')
        _ming = subprocess.Popen([f'{d}/venv/bin/python', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ming/obrero.py'), d],
                                 stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=open(f'{salida}/ming.log', 'w'), text=True)
        if not json.loads(_ming.stdout.readline() or '{}').get('listo'):
            sys.exit(f'Ming no arrancó: mira {salida}/ming.log')
    try:
        _ming.stdin.write(json.dumps(peticion, ensure_ascii=False) + '\n'); _ming.stdin.flush()
        r = json.loads(_ming.stdout.readline() or '{"error": "se cerró"}')
    except BrokenPipeError:
        r = {'error': 'se cerró'}
    if r.get('error') == 'se cerró' and not reintento:
        _ming.wait(); _ming = None
        print('  Ming se cerró (¿memoria?): lo abro otra vez', flush=True)
        return ming(peticion, True)
    if not r.get('ok'):
        raise RuntimeError(f"Ming: {r.get('error')} (mira {salida}/ming.log)")
    # va guardando memoria de una petición a otra: en el 61, a los siete párrafos pasó de 8,7 a 12,6 GB y el sistema lo cerró
    gb = next(int(x.split()[1]) for x in open(f'/proc/{_ming.pid}/status') if x.startswith('VmRSS')) / 2**20
    if gb > 9.8:
        _ming.stdin.close(); _ming.wait(); _ming = None
    return r

def a_sr(a, sr):
    """Pasa un clip a SR (24 kHz) con un filtro polifásico (44,1 kHz → 24 kHz es 80/147), sin el aliasing de np.interp."""
    if sr == SR:
        return a
    from math import gcd
    from scipy.signal import resample_poly
    k = gcd(SR, sr)
    return resample_poly(a, SR // k, sr // k)

def kokoro():
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(f'{modelos}/kokoro-v1.0.onnx', f'{modelos}/voices-v1.0.bin')
    return _kokoro

def whisper():
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel
        _whisper = WhisperModel('small', device='cpu', compute_type='int8')
    return _whisper

def recortar(a):
    """Quita el silencio de los bordes del clip, dejando 10 ms antes y 20 ms después."""
    e = np.abs(a)
    i = np.where(e > 0.01 * e.max())[0]
    return a[max(0, i[0] - int(0.01 * SR)):i[-1] + int(0.02 * SR)] if len(i) else a

def limpiar(a):
    """Bordes de un clip de Chatterbox: un afftdn ligero contra el siseo, recorte por la envolvente (a 32 dB del pico; los
    restos de menos de 40 ms, como chasquidos y respiraciones, no cuentan) y entrada y salida suaves. Sin esto, cada clip
    acaba con una cola de siseo que corta en seco al silencio (se oía como ruido de fondo en las pausas)."""
    with tempfile.TemporaryDirectory() as d:
        sf.write(f'{d}/a.wav', a, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/a.wav', '-af', 'afftdn=nf=-45:nr=12', f'{d}/b.wav'], check=True)
        a, _ = sf.read(f'{d}/b.wav')
    h = int(SR * 0.01); n = len(a) // h
    env = np.array([np.sqrt(np.mean(a[i * h:(i + 1) * h] ** 2)) for i in range(n)])
    voz = env > np.percentile(env, 95) * 10 ** (-32 / 20)
    idx = np.flatnonzero(np.diff(np.r_[0, voz.astype(int), 0])); tr = [(i, j) for i, j in zip(idx[::2], idx[1::2]) if j - i >= 4]
    if not tr:
        return a
    a = a[max(0, tr[0][0] * h - int(0.02 * SR)):min(len(a), tr[-1][1] * h + int(0.06 * SR))].copy()
    fi, fo = int(0.012 * SR), int(0.05 * SR)
    a[:fi] *= np.linspace(0, 1, fi); a[-fo:] *= np.linspace(1, 0, fo) ** 2
    return a

def sintetizar(texto, l, vel, ritmo=None):
    """ritmo: solo con zonos3, el --speaking-rate de esta toma (la G); sin él, el de la voz si lo tiene."""
    v = VOCES[l]
    if v.get('motor') == 'chatterbox':
        # «vel» es aquí el número de intento: cada intento es otra toma (otra semilla), no otra velocidad
        ref = os.path.join(os.path.dirname(os.path.abspath(__file__)), v['ref'])
        clave = hashlib.sha1(f"cb|{v['ref']}|{v.get('exag', 0.6)}|{v.get('cfg', 0.4)}|{vel}|{texto}".encode()).hexdigest()[:16]
        f = f'{CLIPS}/{l}-{clave}.wav'
        if not os.path.exists(f):
            import torch
            torch.manual_seed(int(vel * 1000) + 7)
            m = chatterbox()
            w = m.generate(texto, language_id=l, audio_prompt_path=ref, exaggeration=v.get('exag', 0.6), cfg_weight=v.get('cfg', 0.4))
            a = w.squeeze().numpy()
            if m.sr != SR:
                a = np.interp(np.linspace(0, len(a) - 1, int(len(a) * SR / m.sr)), np.arange(len(a)), a)
            sf.write(f, limpiar(a), SR)
        a, _ = sf.read(f)
        return a, f
    if v.get('motor') == 'zonos3':
        # ZONOS3-Mini (Zyphra, Apache-2.0), la voz española desde el 37: Rodrigo con media emoción (mood.valence y
        # mood.arousal a 0,5, elegido de oído por el usuario el 17/11/2026: a 1, la emoción constante se acumula en las
        # oraciones largas y el tono sube hasta el grito; en el 37, 18 de 31 frases). «vel» es el número de toma.
        ctl = sorted(v.get('controles', {}).items())
        # v['ritmo'] (desde el 44): la velocidad de habla en bytes UTF-8 por segundo (--speaking-rate de ZONOS3); Rodrigo
        # habla a ~18 por su cuenta, y el usuario la pidió un 10 % más rápida (20/11/2026). Sin ritmo, la clave de la
        # caché es la de siempre
        # La G pasa el ritmo de cada toma aquí: la clave es la misma que con v['ritmo'] (|r<valor>)
        r_ = ritmo if ritmo is not None else v.get('ritmo')
        ritmo = f"|r{r_}" if r_ else ''
        clave = hashlib.sha1(f"z3m|{v['voz']}|{ctl}|{v.get('headroom', 3)}{ritmo}|{vel}|{texto}{CLAVE_SR}".encode()).hexdigest()[:16]   # z3m: con --max 1500 (desde el 45)
        f = f'{CLIPS}/{l}-{clave}.wav'
        if not os.path.exists(f):
            with tempfile.TemporaryDirectory() as d:
                orden = [ZONOS3_CLI, f'{modelos}/zonos3/backbone-ptq.gguf', '--cpu', '--tts', texto, f'{d}/z.wav',
                         '--speaker-embedding', f"{modelos}/zonos3/voces/{v['voz']}.embedding.npy",
                         '--seed', str(1 + int(vel)), '--headroom-db', str(v.get('headroom', 3))]
                for c, dosis in ctl:
                    orden += ['--control', f'{c}={dosis}']
                if r_:
                    orden += ['--speaking-rate', str(r_)]
                # --max: ZONOS3 genera como mucho 450 tramas (~29 s) por omisión y corta ahí SIN avisar (eos_frame=-1):
                # así se perdió el «-to» de «a propósito» en el 44 y el final de 13 párrafos en la primera voz del 45.
                # Con 1500 tramas (~100 s) los párrafos acaban solos; si aun así no llega al final, es un fallo
                # (desde la nieve, 01/01/2027: el tope sigue al largo del texto, 15,6 tramas/s y 14 letras/s, con un 70 % de
                # margen; una toma que no encuentra el final gastaba las 1500 tramas, 15 minutos, antes de descartarse)
                orden += ['--max', str(min(1500, max(450, int(len(texto) / 14 * 1.7 * 15.6))))]
                r = subprocess.run(orden, check=True, capture_output=True, text=True)
                if 'eos_frame=-1' in (r.stderr + r.stdout):
                    raise RuntimeError(f'ZONOS3 no llegó al final del texto (eos_frame=-1): {texto[:60]}…')
                a, sr = sf.read(f'{d}/z.wav')
            sf.write(f, recortar(a_sr(a, sr)), SR)
        a, _ = sf.read(f)
        return a, f
    if v.get('motor') == 'ming':
        # «vel» es el número de toma (la semilla). La versión de la clave cambia si cambian las muestras o el obrero
        # Ming corta el audio hacia los 20 s (512 posiciones para el texto y el audio juntos): en el 61 se comió el final de
        # dos párrafos de 428 y 449 letras. Uno de más de 400 se locuta en dos mitades, partidas en el punto más centrado
        mitades = [texto]
        puntos = [m.end() for m in re.finditer(r'[.!?…]\s+', texto)]
        if len(texto) > 400 and puntos:
            c = min(puntos, key=lambda x: abs(x - len(texto) / 2)); mitades = [texto[:c].strip(), texto[c:].strip()]
        clave = hashlib.sha1(f"ming1|{v['voz']}|{int(vel)}|{'|'.join(mitades)}{CLAVE_SR}".encode()).hexdigest()[:16]
        f = f'{CLIPS}/{l}-{clave}.wav'
        if not os.path.exists(f):
            partes = []
            for trozo in mitades:
                with tempfile.TemporaryDirectory() as d:
                    ming({'texto': trozo, 'lang': v.get('lang', l), 'voz': v['voz'], 'semilla': 1895 + int(vel), 'salida': f'{d}/m.wav'})
                    a, sr = sf.read(f'{d}/m.wav')
                partes += ([np.zeros(int(0.3 * SR))] if partes else []) + [recortar(a_sr(a, sr))]
            sf.write(f, np.concatenate(partes), SR)
        a, _ = sf.read(f)
        return a, f
    if v.get('motor') == 'supertonic':
        # «vel» es la velocidad de Supertonic (1,05 por omisión); la semilla del ruido inicial se fija para que el mismo
        # texto a la misma velocidad dé siempre el mismo clip
        clave = hashlib.sha1(f"st3b|{v['voz']}|{v.get('pasos', 8)}|{vel:.3f}|{texto}{CLAVE_SR}".encode()).hexdigest()[:16]
        f = f'{CLIPS}/{l}-{clave}.wav'
        if not os.path.exists(f):
            m = supertonic()
            np.random.seed(int(round(vel * 1000)))
            a, _ = m.synthesize(texto_supertonic(texto), voice_style=m.get_voice_style(voice_name=v['voz']), lang=v.get('lang', 'en')[:2],
                                total_steps=v.get('pasos', 8), speed=vel)
            sf.write(f, recortar(a_sr(np.asarray(a, dtype=np.float64).squeeze(), m.sample_rate)), SR)
        a, _ = sf.read(f)
        return a, f
    clave = hashlib.sha1(f"{v['voz']}|{v['lang']}|{vel:.3f}|{texto}|{FONEMAS[l]}".encode()).hexdigest()[:16]
    f = f'{CLIPS}/{l}-{clave}.wav'
    if not os.path.exists(f):
        fon = kokoro().tokenizer.phonemize(texto, v['lang'])
        for x, y in FONEMAS[l]:
            fon = fon.replace(x, y)
        a, sr = kokoro().create(fon, voice=v['voz'], speed=vel, lang=v['lang'], is_phonemes=True)
        assert sr == SR
        sf.write(f, recortar(a), SR)
    a, _ = sf.read(f)
    return a, f

def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))

def oir(f, l):
    """Palabras que oye Whisper en el clip: [(palabra, inicio, fin)], en caché."""
    cache = f[:-4] + '.whisper2.json'
    if os.path.exists(cache):
        return [tuple(x) for x in json.load(open(cache))]
    a, _ = sf.read(f)
    # Con 0,3 s de silencio alrededor: si el clip empieza en seco, Whisper oye mal la primera palabra.
    a = np.concatenate([np.zeros(int(0.3 * SR)), a, np.zeros(int(0.3 * SR))])
    a16 = np.interp(np.linspace(0, len(a) - 1, int(len(a) * 16000 / SR)), np.arange(len(a)), a).astype(np.float32)
    segs, _ = whisper().transcribe(a16, language=l, beam_size=5, word_timestamps=True)
    p = [(w.word.strip(), round(max(0.0, w.start - 0.3), 3), round(max(0.0, w.end - 0.3), 3)) for s in segs for w in s.words]
    json.dump(p, open(cache, 'w'), ensure_ascii=False)
    return p

# Letras deletreadas («a de ene» = ADN): Whisper las escribe juntas.
LETRAS = {'a': 'a', 'be': 'b', 'ce': 'c', 'de': 'd', 'e': 'e', 'efe': 'f', 'ge': 'g', 'hache': 'h', 'i': 'i',
          'jota': 'j', 'ka': 'k', 'ele': 'l', 'eme': 'm', 'ene': 'n', 'o': 'o', 'pe': 'p', 'cu': 'q', 'erre': 'r',
          'ese': 's', 'te': 't', 'u': 'u', 'uve': 'v', 'equis': 'x', 'zeta': 'z'}

def misma(e, o):
    """Si dos trozos son lo mismo dicho de otra forma: «light-day»/«light day», «mediría»/«me diría»,
    «a de ene»/«ADN», o palabras que solo cambian en una letra («you've»/«you», «our»/«are»)."""
    if ''.join(e) == ''.join(o) or ''.join(LETRAS.get(x, '?') for x in e) == ''.join(o):
        return True
    return len(e) == len(o) and all(difflib.SequenceMatcher(a=x, b=y).ratio() >= 0.6 for x, y in zip(e, o))

def suena_es(p):
    """Cómo suena en español de México, sin espacios: «Noa ya» y «no allá» son el mismo sonido, y «tan bien» y «también»."""
    s = ''.join(p)
    for a, b in (('ch', '#'), ('h', ''), ('ll', 'y'), ('v', 'b'), ('nb', 'mb'), ('z', 's'), ('ce', 'se'), ('ci', 'si'), ('qu', 'k'), ('c', 'k'), ('w', 'u')):
        s = s.replace(a, b)
    return s

def problemas(texto, a, oidas, l=''):
    """Lo que falla en un clip comparado con su texto: (fallos, avisos), listas de textos legibles."""
    out = []
    esp = [norm(w) for w in texto.replace('-', ' ').split() if norm(w)]
    oid = [norm(x) for w, _, _ in oidas for x in w.replace('-', ' ').split() if norm(x)]
    sm = difflib.SequenceMatcher(a=esp, b=oid, autojunk=False)
    for op, a0, a1, b0, b1 in sm.get_opcodes():
        if op == 'equal':
            continue
        e, o = esp[a0:a1], oid[b0:b1]
        if any(re.search(r'\d', x) for x in o):          # cifras: Whisper escribe «12» por «twelve»
            continue
        if op == 'replace' and (misma(e, o) or (l == 'es' and g.get('tono_parejo') and suena_es(e) == suena_es(o))):
            continue
        if op == 'insert' and all(x in esp[max(0, a0 - 2):a0 + 2] for x in o):
            out.append(f"repite «{' '.join(o)}»")
        elif op == 'insert':
            out.append(f"sobra «{' '.join(o)}»")
        elif op == 'delete':
            out.append(f"falta «{' '.join(e)}»")
        else:
            out.append(f"«{' '.join(e)}» suena «{' '.join(o)}»")
    # Huecos dentro de una palabra con voz a los dos lados (al menos 80 ms). Las oclusiones de
    # consonantes («exacto», «mercurio») duran hasta ~0,17 s con esta voz, así que solo es fallo
    # (y se vuelve a sintetizar) un hueco de más de 0,2 s; entre 0,16 y 0,2 s queda como aviso para
    # escucharlo. Una palabra partida de verdad («cen…ter») suele salir además en el texto, porque
    # Whisper la oye como dos palabras.
    h, w = int(SR * 0.0025), int(SR * 0.01)
    n = max(1, (len(a) - w) // h)
    rms = np.sqrt(np.array([np.mean(a[i * h:i * h + w] ** 2) for i in range(n)]))
    umbral = 0.08 * np.percentile(rms, 95)
    avisos = []
    for pal, s, e in oidas:
        if e - s < 0.3 or re.search(r'\d', pal):   # «26,000» son varias palabras dichas
            continue
        i0, i1 = int((s + 0.06) * SR / h), int((e - 0.06) * SR / h)
        bajo = rms[i0:i1] < umbral
        k, largo = 0, 0.0
        for j, b in enumerate(bajo):
            k = k + 1 if b else 0
            if k and (~bajo[:j - k + 1]).sum() * h / SR >= 0.08 and (~bajo[j + 1:]).sum() * h / SR >= 0.08:
                largo = max(largo, k * h / SR)
        if largo > 0.2:
            out.append(f"hueco de {largo:.2f} s dentro de «{pal}»")
        elif largo > 0.16:
            avisos.append(f"escuchar «{pal}» (hueco de {largo:.2f} s)")
    # Final cortado (desde el 45: en el 44, ZONOS3 dijo «a propósi(to)» y nadie lo vio, porque Whisper completa la palabra
    # por el contexto y misma() la da por buena). Dos señales: la última palabra oída es un trozo más corto de la última
    # escrita, o el clip acaba en seco (sus últimos 40 ms aún con un 30 % de la energía de la voz; un final limpio da 0,02–0,08). Es fallo: otra toma.
    if esp and oid and oid[-1] != esp[-1] and len(oid[-1]) <= len(esp[-1]) - 2 and esp[-1].startswith(oid[-1][:max(2, len(oid[-1]) - 1)]):
        out.append(f"final cortado: «{esp[-1]}» suena «{oid[-1]}»")
    cola = int(SR * 0.04)
    if len(a) > 4 * cola and np.sqrt(np.mean(a[-cola:] ** 2)) > 0.3 * np.percentile(rms, 95):
        out.append('acaba en seco (final cortado)')
    return out, avisos

def otra_voz(f, l):
    """Con «misma_voz» en el guion (canal nuevo, desde el 02): las oraciones del clip que suenan a otro narrador (misma-voz.py).
    ZONOS3 cambia a veces de voz en la última oración de un párrafo largo y Whisper no lo nota (el búnker, 29/12/2026)."""
    if not g.get('misma_voz') or VOCES[l].get('motor') != 'zonos3': return []
    C = os.path.join(os.path.dirname(os.path.abspath(modelos)), 'hablante'); c = f[:-4] + '.voz.json'
    if not os.path.exists(c):
        s = subprocess.run([C + '/venv/bin/python', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'misma-voz.py'), C + '/wespeaker_en_voxceleb_resnet34_LM.onnx',
                            f"{C}/{VOCES[l]['voz']}.npy", f, f[:-4] + '.whisper2.json'], check=True, capture_output=True, text=True).stdout
        open(c, 'w').write(s)
    return [f"otra voz ({q:.2f}) en «{t[:50]}»" for q, _, t in json.load(open(c)) if q < .55 and len(t.split()) > 2]

def pareja(texto, f, l, ya):
    """Con «tono_parejo» en el guion (canal nuevo, desde la voz nueva del cine, 31/12/2026): el párrafo entero se vuelve a decir si una oración se dispara
    de tono, si salta frente a la de al lado o si se oye una sílaba de más («esperando… ando»). Así no hay que retocar ni pegar nada después, como en Atom."""
    if not g.get('tono_parejo'): return []
    C = os.path.join(os.path.dirname(os.path.abspath(modelos)), 'hablante'); c = f[:-4] + '.pareja4.json'; v = f[:-4] + '.pareja3.json'; r = json.load(open(c)) if os.path.exists(c) else {}
    if not r and os.path.exists(v):      # las medidas de antes siguen valiendo, menos el volumen, que ahora se mide ya nivelado
        r = json.load(open(v)); r = {} if any('salto de volumen' in x for x in r['tono']) else r
    if 'agudo' not in r:      # medio segundo con la voz disparada no mueve la mediana de la oración: se mira aparte (cine, 30:14, 01/01/2027)
        r['agudo'] = json.loads(subprocess.run([C + '/venv/bin/python', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'control-agudos.py'), '--clip', f, str(g['tono_parejo'][l])], check=True, capture_output=True, text=True).stdout)
        json.dump(r, open(c, 'w'), ensure_ascii=False)
    if r['agudo']: return r['agudo']
    for q in ['tono'] + (['letra'] if not ya else []):
        if q == 'letra' and r['tono']: break      # escribir letra a letra es lo lento: solo si lo demás está bien
        if q not in r:
            r[q] = json.loads(subprocess.run([C + '/venv/bin/python', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'medir-toma.py'), q, l, f, f[:-4] + '.whisper2.json', str(g['tono_parejo'][l]), texto],
                                             check=True, capture_output=True, text=True).stdout); json.dump(r, open(c, 'w'), ensure_ascii=False)
    return r['tono'] + r.get('letra', [])

def peso(p):
    """Cuánto pesa lo que falla en una toma: una frase comida entera no puede valer lo mismo que una letra mal oída (peluches, párrafo 42, 01/01/2027)."""
    return sum(1 + max(0, len(x.split()) - 4) * x.startswith(('falta «', 'sobra «', 'repite «')) for x in p)

def clip_limpio(texto, l, velocidades):
    """El primer clip sin problemas entre las velocidades dadas; si no hay, el que menos tenga."""
    mejor = None
    # En la voz nueva del cine, de 46 párrafos que no salieron en 6 tomas solo 7 salieron con las 10 siguientes, y se fue el 42 % del tiempo
    # (31/12/2026). Lo que no sale en 6 se reescribe; el listón es el mismo. TOMAS=16 para lo que no se pueda reescribir
    if g.get('tono_parejo'): velocidades = velocidades[:int(os.environ.get('TOMAS', 6))]
    # una toma que no encuentra el final no para la locución: se apunta (para no repetirla al seguir) y se prueba la siguiente
    sf_ = f'{salida}/clips/sin-final.json'; malas = json.load(open(sf_)) if os.path.exists(sf_) else []
    for vel in velocidades:
        if f'{l}|{vel}|{texto}' in malas: continue
        try:
            a, f = sintetizar(texto, l, vel)
        except RuntimeError as e_:
            if 'eos_frame' not in str(e_): raise
            print(f'   sin final, toma {vel}: {texto[:50]}…', flush=True); malas.append(f'{l}|{vel}|{texto}'); json.dump(malas, open(sf_, 'w'), ensure_ascii=False); continue
        p, av = problemas(texto, a, oir(f, l), l)
        p += [x for x in otra_voz(f, l) for _ in range(3)]   # pesa más que una palabra mal oída
        p += pareja(texto, f, l, bool(p))
        if os.environ.get('VER_TOMAS'): print('   ', texto[:30], vel, p, flush=True)
        if mejor is None or peso(p) < peso(mejor[3]):
            mejor = (a, f, vel, p, av)
        if not p:
            break
    if mejor is None: raise RuntimeError(f'ninguna toma llega al final del texto: {texto[:60]}…')
    return mejor

# Corte tras un signo seguido de espacio. No se corta tras una inicial con punto («B.C.», «a. C.»).
CORTE = re.compile(r'(?<![\s.][A-Za-z]\.)(?<=[,;:.?!])\s+|\s+—\s+')

def trozos_voz(texto):
    """[(trozo, signo final)] de una frase, partida por sus signos; el último trozo lleva signo ''."""
    out, i = [], 0
    for m in CORTE.finditer(texto):
        t = texto[i:m.start()].strip()
        if t:
            out.append([t, '—' if '—' in m.group() else t[-1]])
        i = m.end()
    out.append([texto[i:].strip(), ''])
    # Un trozo de una sola palabra suena cortado (y Whisper lo oye mal): se pega al siguiente si acaba en coma
    # o dos puntos («So,», «Piénsalo:»), y al anterior si cierra la frase («persas.»).
    k = 0
    while len(out) > 1 and k < len(out):
        if len(out[k][0].split()) >= 2:
            k += 1
        elif k + 1 < len(out) and (out[k][1] in ',:' or k == 0):
            out[k + 1][0] = out[k][0] + ' ' + out[k + 1][0]; out.pop(k)
        else:
            out[k - 1][0] += ' ' + out[k][0]; out[k - 1][1] = out[k][1]; out.pop(k)
    return [tuple(x) for x in out]

def cuento(texto):
    """Modo cuento (desde el 21, elegido por el usuario de oído el 05/11/2026, la muestra «B»): la frase (un párrafo) se
    locuta por oraciones enteras, sin cortar en las comas, con un respiro corto entre una y otra (PAUSA_CUENTO). Partida
    en las comas, la entonación volvía a empezar en cada trozo y el inglés sonaba «a robot, a frases sueltas»."""
    p = [x for x in re.split(r'(?<=[.?!])\s+', texto) if x.strip()]
    junt = []
    for x in p:   # «J. K. Rowling»: una inicial con punto no cierra oración
        if junt and re.search(r'(^|\s)[A-ZÁÉÍÓÚ]\.$', junt[-1]):
            junt[-1] += ' ' + x
        else:
            junt.append(x)
    return [(x, '·' if k + 1 < len(junt) else '') for k, x in enumerate(junt)]

def oraciones(texto):
    """Para Chatterbox, que hace bien sus comas: solo se parte por oraciones (y dos puntos)."""
    p = [x for x in re.split(r'(?<=[.?!:])\s+', texto) if x.strip()]
    return [(x, x[-1] if k + 1 < len(p) else '') for k, x in enumerate(p)]

# Desde el 16 (el usuario, de oído, eligió la «B» el 30/10/2026): el idioma que no es el principal se locuta con la frase
# entera de una vez y sin estirarla con rubberband. Partida en las comas, la entonación volvía a empezar en cada trozo y
# se oía entrecortada; estirada, algunas palabras sonaban raras. Si no cabe, se ajusta solo la velocidad de Kokoro.
ENTERA = {PRINCIPAL: False, OTRO: True}
CUENTO = g.get('narracion') == 'cuento'
if CUENTO:   # pausas de narración seguida, no de lista: entre párrafos medio segundo, al empezar un acto menos de un segundo
    PAUSA = {'.': 0.5, '?': 0.55, '!': 0.5, ':': 0.45}
    ENTRADA_ACTO = 0.9
# guion «pausas» (opcional, para probar otro ritmo sin tocar el canon): {'respiro': s entre oraciones de un párrafo,
# 'parrafo': s tras un párrafo, 'acto': s antes de un acto}
_pz = g.get('pausas') or {}
if 'respiro' in _pz: PAUSA_DENTRO['·'] = float(_pz['respiro'])
if 'parrafo' in _pz: PAUSA = {k: float(_pz['parrafo']) + (0.05 if k == '?' else 0) for k in PAUSA}
if 'acto' in _pz: ENTRADA_ACTO = float(_pz['acto'])
# desde el 44 (el usuario, 20/11/2026: «que no haya esas pausas largas de silencio entre escenas; que siga siendo
# narrada»): la entrada y la salida de cada escena también se ajustan desde el guion (en el 43 había 1,2–1,7 s de
# silencio en cada cambio de escena)
if 'entrada' in _pz: ENTRADA = float(_pz['entrada'])
if 'salida' in _pz: SALIDA = float(_pz['salida'])
# guion «parrafo_entero» (opcional, prueba del 20/11/2026): cada párrafo se locuta de una sola vez, sin partirlo en
# oraciones, para que la entonación siga de una oración a la siguiente como en un relato hablado
PARRAFO_ENTERO = bool(g.get('parrafo_entero'))

# La G (desde el 54; ver el docstring, sonido_g.py y retiempo.py)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sonido_g import que_sonido
SONIDO = que_sonido(g)
G_VOZ = SONIDO == 'G' and VOCES[OTRO].get('motor') == 'zonos3'
# Ming (desde el 61) no tiene mando de velocidad: de la G lleva solo el retiempo de los silencios (paso 6), no el ritmo (5)
G_RETIEMPO = G_VOZ or (SONIDO == 'G' and VOCES[OTRO].get('motor') == 'ming')
if SONIDO == 'G' and not G_RETIEMPO:
    print(f"la G: la voz pausada va con ZONOS3 en el idioma que no es el principal; aquí ({OTRO}: "
          f"{VOCES[OTRO].get('motor', 'kokoro')}) solo cambia la mezcla", flush=True)
if G_VOZ and (not PARRAFO_ENTERO or VOCES[OTRO].get('ritmo') or VOCES[OTRO].get('ritmo_base')):
    sys.exit("la G calibra el ritmo de cada párrafo entero: guion.json necesita 'parrafo_entero': True y la voz "
             f"{OTRO} sin 'ritmo' (el canon desde el 45); o 'sonido': 'B' para locutar como hasta el 53")
G_MARGEN = 1.5             # s: el objetivo de cada párrafo español es su inglés menos esto (lo que dejó la D del 53)
G_PEDIDO = (15.5, 18.2)    # bytes/s de la primera ronda (la fórmula directa de la D)
G_MAS_LENTO = 14.4         # bytes/s pedidos: lo más lento que se ha oído (P16 del 53, en la G); nunca por debajo
G_SALTO = 3.0              # dB: salto máximo del balance graves−medios entre dos oraciones seguidas de una toma
_casillas = None
def casillas_ritmo():
    """Los bordes de las 30 casillas de --speaking-rate de ZONOS3 (bytes UTF-8/s), del gguf: ZONOS3 toma
    bisect_right(bordes, ritmo), así que dos ritmos de la misma casilla dan la misma toma."""
    global _casillas
    if _casillas is None:
        import struct
        with open(f'{modelos}/zonos3/backbone-ptq.gguf', 'rb') as fh:
            assert fh.read(4) == b'GGUF'
            fh.read(4); _, nkv = struct.unpack('<QQ', fh.read(16))
            TIPO = {0: 'B', 1: 'b', 2: 'H', 3: 'h', 4: 'I', 5: 'i', 6: 'f', 7: '?', 10: 'Q', 11: 'q', 12: 'd'}
            def cadena():
                n, = struct.unpack('<Q', fh.read(8)); return fh.read(n).decode('utf-8', 'replace')
            def valor(t):
                if t == 8: return cadena()
                if t == 9:
                    it, = struct.unpack('<I', fh.read(4)); n, = struct.unpack('<Q', fh.read(8))
                    return [valor(it) for _ in range(n)]
                c = TIPO[t]; return struct.unpack('<' + c, fh.read(struct.calcsize(c)))[0]
            for _ in range(nkv):
                k = cadena(); t, = struct.unpack('<I', fh.read(4)); v = valor(t)
                if k == 'zonos3.condition.edges.speaking_rate':
                    _casillas = [float(x) for x in v]
                    break
        if not _casillas:
            sys.exit('la G: el gguf de ZONOS3 no trae las casillas de --speaking-rate')
    return _casillas
def casilla(r):
    import bisect
    return bisect.bisect_right(casillas_ritmo(), r)
def ritmo_de_casilla(k):
    """El ritmo que se pide para la casilla k: su centro con un decimal (así la caché no guarda dos veces la misma toma)."""
    b = casillas_ritmo(); c = (b[k - 1] + b[k]) / 2
    v = round(c, 1)
    return v if casilla(v) == k else round(c, 2)

def balance_voz(a, sents):
    """Balance graves (60–250 Hz) − medios (1–4 kHz) en dB, del clip entero y de cada oración [(i, f)], en los marcos con
    voz (a menos de 25 dB del p95). Medido así en el diagnóstico del 53 («parece que se acerca al micro»)."""
    from scipy.signal import stft
    fr, t, Z = stft(a, SR, nperseg=round(1024 * SR / 24000), noverlap=round(512 * SR / 24000))
    P = np.abs(Z) ** 2
    lo = P[(fr >= 60) & (fr < 250)].sum(0); mid = P[(fr >= 1000) & (fr < 4000)].sum(0); lvl = 10 * np.log10(P[fr >= 60].sum(0) + 1e-20)
    db10 = lambda x: 10 * np.log10(x + 1e-20)
    act = lvl > np.percentile(lvl, 95) - 25
    tot = float(db10(lo[act].sum()) - db10(mid[act].sum()))
    por = []
    for i, f_ in sents:
        m = (t >= i) & (t <= f_) & act
        por.append(float(db10(lo[m].sum()) - db10(mid[m].sum())) if m.sum() >= 10 else None)
    return tot, por

def oraciones_de(texto, ws):
    """[(inicio, fin)] de cada oración del clip: fines del texto del guion alineado con las palabras de Whisper."""
    from retiempo import fines_por_guion
    ws = [w if isinstance(w, dict) else {'p': w[0], 'i': w[1], 'f': w[2]} for w in ws]
    if not ws:
        return []
    fines = fines_por_guion(texto, ws)
    out, k0 = [], 0
    for j in fines + [len(ws) - 1]:
        out.append((ws[k0]['i'], ws[j]['f'])); k0 = j + 1
    return out

def frase_voz(texto, l, velocidades):
    """La frase en trozos limpios unidos con su pausa: (audio, oídas, velocidad, fallos, avisos)."""
    partes, oidas, prob, av, vels, t = [], [], [], [], [], 0.0
    cb = VOCES[l].get('motor') == 'chatterbox'
    for trozo, signo in ([(texto, '')] if PARRAFO_ENTERO else cuento(texto) if CUENTO else [(texto, '')] if ENTERA[l] else oraciones(texto) if cb else trozos_voz(texto)):
        a, f, vel, p, v = clip_limpio(trozo, l, velocidades)
        oidas += [(w, s + t, x + t) for w, s, x in oir(f, l)]
        prob += p; av += v; vels.append(vel)
        partes.append(a)
        t += len(a) / SR
        if signo:
            sil = np.zeros(int(PAUSA_DENTRO[signo] * SR))
            partes.append(sil)
            t += len(sil) / SR
    return np.concatenate(partes), oidas, float(np.mean(vels)), prob, av

def estirar(a, tempo):
    if abs(tempo - 1) < 0.005:
        return a
    with tempfile.TemporaryDirectory() as d:
        sf.write(f'{d}/a.wav', a, SR)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{d}/a.wav', '-filter:a', f'rubberband=tempo={tempo:.5f}', f'{d}/b.wav'], check=True)
        b, _ = sf.read(f'{d}/b.wav')
    return b

def pausa_tras(f):
    if 'pausa' in f:
        return f['pausa']
    return PAUSA.get(f[PRINCIPAL].rstrip('»"\'')[-1:], 0.55)

escenas = [e for e in g['escenas'] if not solo or e['id'] in solo]
pistas = {l: [] for l in IDIOMAS}
palabras = {l: [] for l in IDIOMAS}
subtitulos = {l: [] for l in IDIOMAS}
lineas, informe, t_global = [], [], 0.0
v0 = {l: VOCES[l].get('velocidad', 1.0) for l in IDIOMAS}
TOMAS_P = list(range(16 if g.get('tono_parejo') else 8 if g.get('misma_voz') else 4))   # tomas de la voz principal lenta antes de quedarse con la menos mala
COMO = {}
if os.environ.get('COMO'):
    _v = {i['frase']: i['velocidad'] for i in json.load(open(os.environ['COMO'] + '/informe.json')) if i['idioma'] == PRINCIPAL}
    _m = {e_['id']: e_['marcas'] for e_ in json.load(open(os.environ['COMO'] + '/linea.json'))['escenas']}
    COMO = {f_['n']: (_v[f_['n']], _m[e_['id']][f_['marca'] + '_fin'] - _m[e_['id']][f_['marca']]) for e_ in g['escenas'] for f_ in e_['frases']}
escenas_col = []   # (colocados, muestras) de cada escena: las pistas se montan al final (la G cambia clips del otro idioma)
par_g = []         # con la G: cada párrafo, con dónde está su clip del otro idioma en colocados, palabras, subtítulos e informe
if adelantar:
    assert VOCES[adelantar].get('motor') in ('ming', 'zonos3'), '--adelantar es para las voces lentas (ming, zonos3)'
    sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../estilos/canal-nuevo/motor')); from datos import alinear, nor
    x_, w_, esc_, t_ = [], [], [], 0.0   # y, para controlarla y oírla sola (PROTOCOLO.md, paso 3): <salida>/solo-<idioma>/voz-<idioma>.wav y linea.json
    for e in escenas:
        ini_, m_ = t_, {}; ent_ = e.get('entrada', ENTRADA); x_.append(np.zeros(int(ent_ * SR))); t_ += len(x_[-1]) / SR
        for k_, f in enumerate(e['frases']):
            a_, o_, v_, prob_, av_ = frase_voz(f.get(f'{adelantar}_voz', f[adelantar]), adelantar, [0, 1, 2] if adelantar == OTRO else TOMAS_P)
            print(f"{adelantar} frase {f['n']}: {len(a_) / SR:.1f} s, toma {v_} {'; '.join(prob_ + av_)}", flush=True)
            # las palabras del guion, no las que oyó Whisper: si se come una frase, control-letra.py la echa en falta
            w_ += [{'p': w, 'i': round(t_ + s_, 3), 'f': round(t_ + z_, 3), 'escena': e['id'], 'n': f['n']} for w, s_, z_ in alinear(f[adelantar], [(nor(w), s_, z_) for w, s_, z_ in o_], 0., len(a_) / SR)]
            m_[f['marca']] = round(t_ - ini_, 3); m_[f['marca'] + '_fin'] = round(t_ - ini_ + len(a_) / SR, 3)
            x_ += [a_, np.zeros(int((pausa_tras(f) if k_ + 1 < len(e['frases']) else e.get('salida', SALIDA)) * SR))]; t_ += (len(a_) + len(x_[-1])) / SR
        esc_.append({'id': e['id'], 'inicio': round(ini_, 3), 'duracion': round(t_ - ini_, 3), 'marcas': m_})
    from nivelar_voz import nivelar_idioma
    d_ = f'{salida}/solo-{adelantar}'; os.makedirs(d_, exist_ok=True); voz = np.concatenate(x_)
    if VOCES[adelantar].get('motor') == 'zonos3':
        sf.write(f'{d_}/cruda.wav', voz, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d_}/cruda.wav', '-af', NIVELADOR_ES, '-c:a', 'pcm_s16le', f'{d_}/b.wav'], check=True)
        voz, _ = sf.read(f'{d_}/b.wav'); os.remove(f'{d_}/b.wav'); os.remove(f'{d_}/cruda.wav')
    sf.write(f'{d_}/voz-{adelantar}.wav', nivelar_idioma(voz, SR, adelantar), SR)
    json.dump({'duracion': round(t_, 3), 'principal': adelantar, 'escenas': esc_, 'palabras': {adelantar: w_}}, open(f'{d_}/linea.json', 'w'), ensure_ascii=False)
    print(f'{d_}: {t_ / 60:.1f} min')
    sys.exit()
for e in escenas:
    entrada = e.get('entrada', ENTRADA_CARTELA if e.get('cartela') else ENTRADA)   # 'entrada' y 'salida' propias de una escena: el canal nuevo
    if e['frases'][0].get('acto'):
        entrada = max(entrada, ENTRADA_ACTO)
    colocados, t = [], entrada
    marcas, frases = {}, []
    for k, f in enumerate(e['frases']):
        if k and f.get('acto'):
            t += ENTRADA_ACTO - pausa_tras(e['frases'][k - 1])
        texto = {l: f.get(f'{l}_voz', f[l]) for l in IDIOMAS}
        intentos_p = TOMAS_P if VOCES[PRINCIPAL].get('motor') in TOMAS else [v0[PRINCIPAL], v0[PRINCIPAL] - 0.03, v0[PRINCIPAL] + 0.03, v0[PRINCIPAL] + 0.05] + ([round(v0[PRINCIPAL] + k * .001, 3) for k in range(1, 15)] if g.get('tono_parejo') else [])
        # COMO=<carpeta de una locución anterior>: la misma toma del idioma principal y su misma duración, para rehacer la
        # voz (p. ej. con SR_VOZ=44100) de un episodio con las escenas ya hechas sin mover ni un fotograma
        if COMO:
            intentos_p = [COMO[f['n']][0]]
        a_p, oid_p, vel_p, prob_p, av_p = frase_voz(texto[PRINCIPAL], PRINCIPAL, intentos_p)
        if COMO:
            n_p = int(round(COMO[f['n']][1] * SR)); sobra = (len(a_p) - n_p) / SR
            if sobra > 0.12:
                sys.exit(f"COMO: la frase {f['n']} dura {sobra:.2f} s más que en la locución anterior")
            a_p = a_p[:n_p] if sobra > 0 else np.concatenate([a_p, np.zeros(n_p - len(a_p), a_p.dtype)])
        d_p = len(a_p) / SR
        if VOCES[OTRO].get('motor') in TOMAS:
            # ZONOS3 (el español desde el 37) no tiene una velocidad fiable: va a su ritmo, con otra toma si falla, y si
            # dura más que el inglés la frase ocupa lo suyo (el inglés deja silencio detrás, como siempre)
            # desde el 44, «ritmo»: «igualar»: cada frase española se locuta a la velocidad (bytes UTF-8 por segundo) que
            # la hace durar lo que la inglesa, entre 15,5 y 21; si no, el español (más corto) dejaba 2–5 s de silencio
            # detrás de cada frase y no sonaba narrado (el usuario, 20/11/2026)
            if VOCES[OTRO].get('ritmo_base') == 'igualar' or VOCES[OTRO].get('ritmo') == 'igualar':
                VOCES[OTRO]['ritmo_base'] = 'igualar'
                VOCES[OTRO]['ritmo'] = round(float(np.clip(len(texto[OTRO].encode()) / max(1.0, d_p - 0.15), 15.5, 21.0)), 1)
            a_o, oid_o, vel_o, prob_o, av_o = frase_voz(texto[OTRO], OTRO, list(range(16 if g.get('tono_parejo') else 3)))
        else:
            # El otro idioma: primero a su velocidad; si queda lejos, a la que lo acerca.
            a_o = frase_voz(texto[OTRO], OTRO, [v0[OTRO]])[0]
            r = len(a_o) / SR / d_p
            vel = v0[OTRO] if 0.95 <= r <= 1.05 else float(np.clip(v0[OTRO] * r / (1.03 if r > 1 else 0.98), VEL_MIN, VEL_MAX))
            # con Supertonic la semilla sale de la velocidad: una milésima arriba es otra toma al mismo paso
            a_o, oid_o, vel_o, prob_o, av_o = frase_voz(texto[OTRO], OTRO, [vel, max(VEL_MIN, vel - 0.04), min(VEL_MAX, vel + 0.04)] + ([round(vel + k * .001, 3) for k in range(1, 13)] if g.get('tono_parejo') else []))
        tempo = 1.0 if ENTERA[OTRO] else float(np.clip(len(a_o) / SR / d_p, LENTO, RAPIDO))
        oidas = {PRINCIPAL: oid_p, OTRO: [(w, s / tempo, x / tempo) for w, s, x in oid_o]}
        a_o = estirar(a_o, tempo)
        hueco = max(d_p, len(a_o) / SR)
        colocados.append((t, {PRINCIPAL: a_p, OTRO: a_o}))
        marcas[f['marca']] = round(t, 3)
        marcas[f['marca'] + '_fin'] = round(t + d_p, 3)
        frases.append([round(t, 3), round(t + hueco, 3)])
        p0 = len(palabras[OTRO])
        for l, a in ((PRINCIPAL, a_p), (OTRO, a_o)):
            ini = t_global + t
            for w, s, x in oidas[l]:
                palabras[l].append({'p': w, 'i': round(ini + s, 3), 'f': round(ini + x, 3), 'escena': e['id']})
            subtitulos[l].append((ini, ini + len(a) / SR, f[l]))
        if G_RETIEMPO:
            par_g.append({'escena': e['id'], 'n': f['n'], 'ini': ini, 'texto': texto[OTRO], 'sub': f[OTRO], 'd_p': d_p,
                          'a': a_o, 'oid': oid_o, 'prob': prob_o, 'av': av_o, 'vel': vel_o, 'colocados': colocados,
                          'k_col': len(colocados) - 1, 'pal': (p0, len(palabras[OTRO])), 'k_sub': len(subtitulos[OTRO]) - 1,
                          'k_inf': len(informe) + 1})
        for l, vel_, tempo_, prob, av in ((PRINCIPAL, vel_p, 1.0, prob_p, av_p), (OTRO, vel_o, tempo, prob_o, av_o)):
            informe.append({'escena': e['id'], 'frase': f['n'], 'idioma': l, 'velocidad': round(vel_, 3),
                            'tempo': round(tempo_, 3), 'duracion': round(len(a_p if l == PRINCIPAL else a_o) / SR, 2),
                            'texto': texto[l], 'problemas': prob, 'avisos': av})
            if prob or av:
                print(f"  {'⚠' if prob else '·'} {e['id']} frase {f['n']} {l}: {'; '.join(prob + av)}", flush=True)
        t += hueco + (pausa_tras(f) if k + 1 < len(e['frases']) else 0)
    fin_voz = t
    duracion = round(fin_voz + e.get('salida', SALIDA), 3)
    n = int(round(duracion * SR))
    escenas_col.append((colocados, n))
    linea = {'id': e['id'], 'estilo': e['estilo'], 'inicio': round(t_global, 3), 'duracion': duracion,
             'voz': [entrada, round(fin_voz, 3)], 'marcas': marcas, 'frases': frases}
    if e.get('cartela'):
        linea['cartela'] = e['cartela']
    lineas.append(linea)
    print(f"{e['id']:18s} {duracion:5.1f} s · {len(e['frases'])} frases", flush=True)
    t_global += duracion

def toma_g(texto, ritmo, vel, conocidos, mediana):
    """Una toma de la G (ZONOS3 con --speaking-rate ritmo y la semilla de la toma vel) y sus medidas."""
    a, f = sintetizar(texto, OTRO, vel, ritmo)
    ws = oir(f, OTRO)
    prob, av = problemas(texto, a, ws)
    prob += [x for x in otra_voz(f, OTRO) for _ in range(3)]; prob += pareja(texto, f, OTRO, bool(prob))
    tot, por = balance_voz(a, oraciones_de(texto, ws))
    pv = [b for b in por if b is not None]
    return {'a': a, 'oid': [tuple(w) for w in ws], 'clip': os.path.basename(f), 'ritmo': ritmo, 'casilla': casilla(ritmo),
            'toma': vel, 'dur': len(a) / SR, 'bps': len(texto.encode()) / (len(a) / SR), 'problemas': prob, 'avisos': av,
            'nuevos': [x for x in prob if x not in conocidos or 'final' in x or 'seco' in x],
            'balance': tot, 'dist': abs(tot - mediana), 'salto': max([abs(u - v) for u, v in zip(pv, pv[1:])], default=0.0)}

def ronda_g(texto, ritmo, conocidos, mediana):
    """Las tomas 0 y 1 de un ritmo, y la 2 si ninguna sale sin fallos nuevos (como la tercera de clip_limpio)."""
    tomas = {v: toma_g(texto, ritmo, v, conocidos, mediana) for v in (0, 1)}
    for v in range(2, 8 if g.get('tono_parejo') else 3):
        if all(m['nuevos'] for m in tomas.values()):
            tomas[v] = toma_g(texto, ritmo, v, conocidos, mediana)
    return tomas

def escoger_g(tomas):
    """La de la D del 53: sin fallos nuevos, sin saltos de balance de más de G_SALTO y la más cerca de la mediana; si
    todas tienen fallos nuevos, la de menos (y luego la mediana). ritmo_g solo la llama con alguna sin fallos nuevos."""
    ok = [m for m in tomas if not m['nuevos']]
    ok3 = [m for m in ok if m['salto'] <= G_SALTO]
    if ok3 or ok:
        return min(ok3 or ok, key=lambda m: m['dist'])
    return min(tomas, key=lambda m: (len(m['nuevos']), m['dist']))

def ritmo_g(p, mediana):
    """La toma de la G de un párrafo (None: se queda la natural) y lo que se hizo, para informe.json."""
    texto, d_p, d_nat = p['texto'], p['d_p'], len(p['a']) / SR
    b = len(texto.encode()); obj = d_p - G_MARGEN
    info = {'ingles_s': round(d_p, 3), 'natural_s': round(d_nat, 3), 'natural_bps': round(b / d_nat, 2), 'objetivo_s': round(obj, 3)}
    if d_nat >= obj:
        info['eleccion'] = 'natural: ya dura lo del inglés (menos el margen) o más'
        return None, info
    conocidos = set(p['prob'])
    r1 = round(float(np.clip(b / obj, *G_PEDIDO)), 1)
    t1 = ronda_g(texto, r1, conocidos, mediana)
    q1 = float(np.mean([m['bps'] for m in t1.values()]))
    # segunda ronda: lo pedido, corregido en proporción a lo que salió (real = q1 con r1; se quiere b/obj)
    k2 = int(np.clip(casilla(r1 * (b / obj) / q1), casilla(G_MAS_LENTO), casilla(G_PEDIDO[1])))
    t2 = ronda_g(texto, ritmo_de_casilla(k2), conocidos, mediana) if k2 != casilla(r1) else {}
    vale = lambda m: d_nat <= m['dur'] <= d_p        # ni más larga que el inglés ni más rápida que la natural
    rondas = [[m for m in t.values() if vale(m)] for t in ((t2, t1) if t2 else (t1,))]
    # solo una toma sin fallos nuevos: una con un fallo nuevo (un final cortado, una palabra que falta o que se inventa)
    # sería peor que la natural, que ya pasó el control; entonces se queda la natural (el español, como hasta el 53)
    elegida = next((escoger_g(r) for r in rondas if any(not m['nuevos'] for m in r)), None)
    resumen = lambda m: {'ritmo': m['ritmo'], 'casilla': m['casilla'], 'toma': m['toma'], 'clip': m['clip'],
                         'dur': round(m['dur'], 3), 'bps': round(m['bps'], 2), 'balance': round(m['balance'], 2),
                         'salto': round(m['salto'], 2), 'problemas': m['problemas'], 'nuevos': m['nuevos'], 'vale': vale(m)}
    info['mediana_balance'] = round(mediana, 2)
    info['rondas'] = [[resumen(m) for m in t.values()] for t in ((t1, t2) if t2 else (t1,))]
    if elegida is None:
        info['eleccion'] = ('natural: las tomas más lentas que caben tienen fallos nuevos' if any(rondas) else
                            'natural: ninguna toma más lenta cabe sin pasar del inglés ni ir más rápida')
        return None, info
    info['eleccion'] = resumen(elegida)
    return elegida, info

if G_VOZ:
    # la mediana del balance graves−medios del otro idioma en el episodio, sobre las tomas naturales (oración a oración)
    todas = [b for p in par_g for b in balance_voz(p['a'], oraciones_de(p['texto'], p['oid']))[1] if b is not None]
    mediana_g = float(np.median(todas)) if todas else 0.0
    print(f"la G: voz {OTRO} pausada en los párrafos más cortos que su inglés (balance mediano {mediana_g:.2f} dB)", flush=True)
    for j, p in enumerate(par_g):
        m, info = ritmo_g(p, mediana_g)
        informe[p['k_inf']]['g'] = info
        if m is None:
            if 'rondas' in info:
                print(f"  G {p['escena']} frase {p['n']}: {info['eleccion']}", flush=True)
            continue
        p['a'], p['oid'] = m['a'], m['oid']
        t0, aa = p['colocados'][p['k_col']]
        p['colocados'][p['k_col']] = (t0, {PRINCIPAL: aa[PRINCIPAL], OTRO: m['a']})
        inf = informe[p['k_inf']]
        inf.update(velocidad=m['toma'], duracion=round(m['dur'], 2), problemas=m['problemas'], avisos=m['avisos'], ritmo=m['ritmo'])
        print(f"  {'⚠' if m['problemas'] else ' '} G {p['escena']} frase {p['n']}: {info['natural_s']:.1f} → {m['dur']:.1f} s "
              f"(inglés {p['d_p']:.1f}; {info['natural_bps']:.1f} → {m['bps']:.1f} B/s, pedido {m['ritmo']}, toma {m['toma']})"
              + (f": {'; '.join(m['problemas'] + m['avisos'])}" if m['problemas'] or m['avisos'] else ''), flush=True)
    # palabras y subtítulos del otro idioma con las tomas nuevas (los tiempos de cada párrafo, los de siempre)
    pal = []
    for p in par_g:
        k0 = len(pal)
        pal += [{'p': w, 'i': round(p['ini'] + s, 3), 'f': round(p['ini'] + x, 3), 'escena': p['escena']} for w, s, x in p['oid']]
        p['k_pal'] = (k0, len(pal))   # sus palabras en palabras[OTRO], para colocar sus subtítulos
        subtitulos[OTRO][p['k_sub']] = (p['ini'], p['ini'] + len(p['a']) / SR, p['sub'])
    palabras[OTRO] = pal

if G_RETIEMPO and not G_VOZ:
    for p in par_g:
        p['k_pal'] = p['pal']   # sin tomas nuevas, las palabras se quedan donde estaban

for colocados, n in escenas_col:
    for l in IDIOMAS:
        buf = np.zeros(n)
        for t0, a in colocados:
            i = int(round(t0 * SR))
            buf[i:i + len(a[l])] += a[l][:n - i]
        pistas[l].append(buf)

from nivelar_voz import nivelar_idioma
MAPA_G = None
energia = {}
for l in IDIOMAS:
    voz = np.concatenate(pistas[l])
    if VOCES[l].get('motor') == 'zonos3':
        # ZONOS3 con emoción sube el volumen dentro de las frases largas (el usuario lo oyó en el 37: «siguen habiendo
        # crecidas de volumen en las frases»). Un nivelador lento (ventana de ~3 s) baja lo que sobresale de la mediana
        # de 4,8 a 2,2 dB sin aplastar la voz; los silencios entre frases son ceros y no se suben.
        with tempfile.TemporaryDirectory() as d:
            sf.write(f'{d}/a.wav', voz, SR)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/a.wav', '-af', NIVELADOR_ES, '-c:a', 'pcm_s16le', f'{d}/b.wav'], check=True)
            voz, _ = sf.read(f'{d}/b.wav')
    # Desde el 41: el nivelador por voz (nivelar_voz.py) quita la caída de volumen al final de cada oración y el salto al
    # empezar la siguiente, en los dos idiomas (el usuario lo oyó en el 39 y el 40).
    voz = nivelar_idioma(voz, SR, l)
    sf.write(f'{salida}/voz-{l}.wav', voz, SR)
    if G_RETIEMPO and l == OTRO:
        # la G: el retiempo de los silencios, sobre la pista ya escrita en 16 bits (como en la muestra del 53)
        from retiempo import retiempo, textos_guion, resumen as resumen_retiempo
        x, _ = sf.read(f'{salida}/voz-{l}.wav', dtype='float64')
        voz, MAPA_G = retiempo(x, SR, {'escenas': lineas, 'palabras': palabras}, textos_guion(g, {'escenas': lineas}, l), l)
        sf.write(f'{salida}/voz-{l}.wav', voz, SR)
        palabras[l] = MAPA_G['palabras']
        json.dump({k: v for k, v in MAPA_G.items() if k != 'palabras'}, open(f'{salida}/retiempo-{l}.json', 'w'), ensure_ascii=False, indent=1)
        print('retiempo de la voz ' + l + ': ' + resumen_retiempo(MAPA_G).split('\n')[0], flush=True)
    v = SR // FPS
    nf = int(np.ceil(len(voz) / v))
    en = np.array([np.sqrt(np.mean(voz[i * v:(i + 1) * v] ** 2)) for i in range(nf)])
    energia[l] = np.clip(en / np.percentile(en[en > 0], 95), 0, 1)

def hms(x):
    h, r = divmod(int(round(x * 1000)), 3600000); m, r = divmod(r, 60000); s, ms = divmod(r, 1000)  # en ms enteros: 59,9996 s no da «,1000»
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

from subtitulos import trozos   # cortes legibles: en un signo o antes de «que», «y»…, nunca tras «de», «la», «the»…

for l in IDIOMAS:
    if MAPA_G is not None and l == OTRO:
        # la G: los mismos trozos, cada uno desde su primera palabra ya retiempada (palabras[l], que siguen a la voz
        # recolocada) hasta el siguiente; el último de cada frase, hasta el final de su clip más 0,25 s. Repartidos en
        # proporción a las letras, como en la B, el trozo que va detrás de una pausa alargada salía antes que su voz (1,25 s
        # en la prueba del 14/12/2026). Sin solapes y en norma (1 s, 20 car/s): un trozo dicho más deprisa que 20 car/s
        # toma lo que le falta adelantándose él o retrasando el siguiente unas centésimas (a_norma); se avisa si pasa de 0,12 s
        from retiempo import mapear
        from subtitulos import a_norma, por_palabras
        seg = MAPA_G['segmentos']; cues = []; rango = {p['k_sub']: p['k_pal'] for p in par_g}
        for k, (ini, fin, texto) in enumerate(subtitulos[l]):
            a_, b_ = rango.get(k, (0, 0))
            c = por_palabras(texto, palabras[l][a_:b_], mapear(fin, seg))
            if c is None:   # sin palabras que casen con el texto: en proporción a sus letras, llevado a la voz recolocada
                print(f"  ⚠ subtítulos {l}, frase {k + 1}: sus palabras no casan con el texto; repartidos por letras", flush=True)
                partes = trozos(texto); total = sum(len(p) for p in partes); t0 = ini; c = []
                for p in partes:
                    t1 = t0 + (fin - ini) * len(p) / total
                    c.append((mapear(t0, seg), mapear(t1, seg) + (0.25 if p is partes[-1] else 0), p))
                    t0 = t1
            cues += [[a, b, p] for a, b, p in c]
        corrido, fuera = a_norma(cues)
        if corrido > 0.12:
            print(f"  ⚠ subtítulos {l}: para la norma, algún inicio se movió {corrido:.2f} s de su palabra (más de 0,12)", flush=True)
        for n in fuera:
            a, b, p = cues[n]
            print(f"  ⚠ subtítulo {l} {n + 1} fuera de norma (1 s, 20 car/s): {b - a:.2f} s para {len(p)} caracteres: {p}", flush=True)
        with open(f'{salida}/subtitulos-{l}.srt', 'w') as fsrt:
            for k, (a, b, p) in enumerate(cues, 1):
                fsrt.write(f"{k}\n{hms(a)} --> {hms(b)}\n{p}\n\n")
        continue
    with open(f'{salida}/subtitulos-{l}.srt', 'w') as fsrt:
        k = 0
        for ini, fin, texto in subtitulos[l]:
            partes = trozos(texto)
            total = sum(len(p) for p in partes)
            t0 = ini
            for p in partes:
                t1 = t0 + (fin - ini) * len(p) / total
                k += 1
                fsrt.write(f"{k}\n{hms(t0)} --> {hms(t1 + (0.25 if p is partes[-1] else 0))}\n{p}\n\n")
                t0 = t1

nf = int(np.ceil(t_global * FPS))
comun = np.maximum(*(np.pad(energia[l], (0, max(0, nf - len(energia[l]))))[:nf] for l in IDIOMAS))
json.dump({'fps': FPS, 'duracion': round(t_global, 3), 'fotogramas': nf, 'principal': PRINCIPAL, 'escenas': lineas,
           'palabras': palabras, 'energia': [round(float(x), 3) for x in comun], **({'sonido': 'G'} if SONIDO == 'G' else {})},
          open(f'{salida}/linea.json', 'w'), ensure_ascii=False)
json.dump(informe, open(f'{salida}/informe.json', 'w'), ensure_ascii=False, indent=1)
json.dump({l: [0, 0] for l in IDIOMAS}, open(f'{salida}/nivelado.json', 'w'))   # nivelar_voz.py no la vuelve a nivelar
if ruta_marcas:
    json.dump({x['id']: {'duracion': x['duracion'], 'marcas': x['marcas'], 'voz': x['voz'], 'fps': FPS, 'frases': x['frases'],
                         **({'cartela': x['cartela']} if 'cartela' in x else {})} for x in lineas},
              open(ruta_marcas, 'w'), ensure_ascii=False, indent=1)
senalados = [x for x in informe if x['problemas']]
avisados = [x for x in informe if x['avisos'] and not x['problemas']]
print(f"total {t_global:.1f} s ({int(t_global // 60)}:{int(t_global % 60):02d}), {nf} fotogramas; "
      f"{len(senalados)} de {len(informe)} clips con fallos y {len(avisados)} para escuchar (ver informe.json)")
