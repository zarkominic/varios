#!/usr/bin/env python3
"""La puerta de la voz: sin ella cerrada, producir.py no monta, no mezcla y no renderiza (PROTOCOLO.md, paso 3).
  cerrar-voz.py <build>                      pasa los controles en los dos idiomas y deja control-voz.txt (~12 min; nunca junto a ZONOS3)
  cerrar-voz.py <build> --cerrar «nota»      la cierra: la nota dice qué se ha hecho con cada aviso y quién la ha escuchado
  cerrar-voz.py <build> --mira               ¿está cerrada? Sale con 1 si no, o si la voz ha cambiado desde que se cerró"""
import hashlib, json, os, subprocess, sys, time
A = os.path.dirname(os.path.abspath(__file__)); B = os.path.abspath(sys.argv[1]); INF, CER = B + '/control-voz.txt', B + '/voz-cerrada.json'
FS = [f'{B}/voz-{l}.wav' for l in ('es', 'en')]
def huella(): return [hashlib.sha1(open(f, 'rb').read()).hexdigest() for f in FS]
def mira():
    if not os.path.exists(CER): return 'la voz no está cerrada: cerrar-voz.py <build>, escucharla y --cerrar (PROTOCOLO.md, paso 3)'
    if json.load(open(CER))['huella'] != huella(): return 'la voz ha cambiado desde que se cerró: hay que controlarla y cerrarla otra vez'
if __name__ == '__main__':
    if '--mira' in sys.argv: m = mira(); print(m or 'voz cerrada: ' + json.load(open(CER))['nota']); sys.exit(bool(m))
    if '--cerrar' in sys.argv:
        nota = ' '.join(sys.argv[sys.argv.index('--cerrar') + 1:]).strip(); h = huella()
        if not nota: sys.exit('falta la nota')
        if not os.path.exists(INF) or open(INF).readline().split() != h: sys.exit('control-voz.txt falta o es de otra voz: pasa antes los controles')
        json.dump({'huella': h, 'nota': nota, 'fecha': time.strftime('%F %T')}, open(CER, 'w'), ensure_ascii=False, indent=1); print('cerrada'); sys.exit()
    PY = os.path.expanduser(os.environ.get('ASK_ATOM_VOZ', '~/.cache/ask-atom/voz')) + '/hablante/venv/bin/python'; h = huella(); S = [' '.join(h)]
    # control-voz sale con 1 cuando encuentra algo; cualquier otro fallo (o un informe vacío) no puede pasar por «sin avisos»
    for n, c, vale in [('LETRA', ['bash', A + '/control-letra.sh', B, 'es', 'en'], (0,)), ('MISMA VOZ', ['bash', A + '/control-voz.sh', B, 'es', 'en'], (0, 1))] + [(f'CORTES {l}', [PY, A + '/control-cortes.py', B, l], (0,)) for l in ('es', 'en')] + [(f'AGUDOS {l}', [PY, A + '/control-agudos.py', B, l], (0, 1)) for l in ('es', 'en')]:
        r = subprocess.run(c, capture_output=True, text=True)
        if r.returncode not in vale or 'Traceback' in r.stderr or not r.stdout.strip(): sys.exit(f'FALLA {n} ({r.returncode})\n{(r.stdout + r.stderr)[-1500:]}')
        S.append(f'=== {n}\n{r.stdout.strip()}'); print(S[-1], flush=True)
    open(INF, 'w').write('\n'.join(S) + '\n')
