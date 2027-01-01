"""Lleva archivos al Mac por GitHub, SIEMPRE cifrados (el repositorio es público).

    python3 estilos/canal-nuevo/motor/subir/pasar.py <video> <rama tmp-…> <carpeta de trabajo> archivo…

Junta los archivos y manifiesto.json (textos de la ficha y de shorts/tramos.json, y la suma de cada archivo) en un tar cifrado,
en trozos de 80 MiB, y los sube a la rama. Escribe <carpeta>/baja.py: se copia al Mac, baja, comprueba, descifra y deja todo en su sitio.
La rama se borra después desde el Mac (desde aquí, el borrado está cerrado)."""
import hashlib, json, os, re, secrets, subprocess, sys, tarfile, time
V, RAMA, T, *F = sys.argv[1:]; R = os.path.abspath('.'); assert RAMA.startswith('tmp-'); os.makedirs(T, exist_ok=True)
p = open([d for d in __import__('glob').glob(f'estilos/canal-nuevo/*-{V}/publicacion.md')][0]).read(); S = json.load(open('estilos/canal-nuevo/shorts/tramos.json')).get(V, [])
sec = lambda a, b: p.split(a)[1].split(b)[0].strip()
def suma(f):
    h = hashlib.sha256()
    with open(f, 'rb') as x:
        while b := x.read(1 << 22): h.update(b)
    return h.hexdigest()
d = {'video': {'t': re.search(r'- ES: `(.+?)`', p)[1], 'te': re.search(r'- EN: `(.+?)`', p)[1], 'd': sec('## Descripción ES', '## Descripción EN'), 'de': sec('## Descripción EN', '## Etiquetas'), 'tags': p.split('## Etiquetas')[1].strip().split('\n')[0]},
     'm': [{'k': f"{V}-short{s['n']}", 't': s['titulo'], 'd': s['desc'], 'te': s['titulo_en'], 'de': s['desc_en']} for s in S], 'sha': {os.path.basename(f): suma(f) for f in F}}
for l, q in (('mini', f'{V}-miniatura-D.jpg'), ('mini_en', f'{V}-miniatura-D-en.jpg')): d['video'][l] = q if q in d['sha'] else None
json.dump(d, open(f'{T}/manifiesto.json', 'w'), ensure_ascii=False, indent=1)
clave = secrets.token_hex(24); open(f'{T}/clave', 'w').write(clave); os.chmod(f'{T}/clave', 0o600)
c = subprocess.Popen(['openssl', 'enc', '-aes-256-cbc', '-pbkdf2', '-salt', '-pass', f'file:{T}/clave'], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
import threading
def llena():
    with tarfile.open(fileobj=c.stdin, mode='w|') as t:
        for f in [*F, f'{T}/manifiesto.json']: t.add(f, os.path.basename(f))
    c.stdin.close()
threading.Thread(target=llena).start()
G = f'{T}/paso'; subprocess.run(['git', 'init', '-q', G], check=True); url = subprocess.run(['git', '-C', R, 'remote', 'get-url', 'origin'], capture_output=True, text=True).stdout.strip()
def g(*a, i=None): return subprocess.run(['git', '-C', G, '-c', 'core.compression=0', '-c', 'http.postBuffer=157286400', '-c', 'user.name=Claude', '-c', 'user.email=noreply@anthropic.com', *a], input=i, capture_output=True)
arbol, idx, padre, k = [], [], None, 0
while True:
    b = b''
    while len(b) < 80 << 20 and (x := c.stdout.read((80 << 20) - len(b))): b += x
    if not b: break
    o = g('hash-object', '-w', '--stdin', i=b).stdout.decode().strip(); arbol.append(f'100644 blob {o}\tv.{k:02d}'); idx.append(hashlib.sha256(b).hexdigest()); k += 1
    t = g('mktree', i=('\n'.join(arbol) + '\n').encode()).stdout.decode().strip(); padre = g('commit-tree', t, *(['-p', padre] if padre else []), '-m', 'temporal').stdout.decode().strip()
    for i in range(5):
        r = g('push', url, f'+{padre}:refs/heads/{RAMA}')
        if r.returncode == 0: break
        time.sleep(2 ** i * 2)
    else: sys.exit(r.stderr.decode()[-400:])
    print(k, len(b) >> 20, 'MiB', flush=True)
assert c.wait() == 0
base = re.sub(r'.*?([\w.-]+/[\w.-]+?)(\.git)?$', r'\1', url)
open(f'{T}/baja.py', 'w').write(f"""import hashlib,json,os,subprocess,sys,tarfile
from concurrent.futures import ThreadPoolExecutor
I={idx!r}; U='https://raw.githubusercontent.com/{base}/{padre}/v.%02d'; W='/tmp/qne_sh/paso/'; D=os.path.expanduser('~/Documents/Claude/Projects/Que No Entren/'); os.makedirs(W,exist_ok=True)
def b(k):
    for _ in range(4):
        subprocess.run(['curl','-fsSL','--retry','3','-o',W+'v%02d'%k,U%k])
        if os.path.exists(W+'v%02d'%k) and hashlib.sha256(open(W+'v%02d'%k,'rb').read()).hexdigest()==I[k]: print('trozo',k,'bien',flush=True); return True
    return False
with ThreadPoolExecutor(3) as e:
    if not all(e.map(b,range(len(I)))): sys.exit('Error: la descarga no coincide')
c=subprocess.Popen(['openssl','enc','-d','-aes-256-cbc','-pbkdf2','-pass','pass:{clave}'],stdin=subprocess.PIPE,stdout=open(W+'t.tar','wb'))
for k in range(len(I)): c.stdin.write(open(W+'v%02d'%k,'rb').read()); os.remove(W+'v%02d'%k)
c.stdin.close(); assert c.wait()==0
t=tarfile.open(W+'t.tar'); N=[m.name for m in t]; assert not [n for n in N if '/' in n]
for n in N:
    with t.extractfile(n) as f, open(('/tmp/qne_sh/' if n=='manifiesto.json' else D)+n,'wb') as s:
        while x:=f.read(1<<22): s.write(x)
t.close(); os.remove(W+'t.tar'); m=json.load(open('/tmp/qne_sh/manifiesto.json'))
mal=[n for n,h in m['sha'].items() if hashlib.sha256(open(D+n,'rb').read()).hexdigest()!=h]; print('FIN',len(N),'archivos','Error '+str(mal) if mal else 'todos iguales')
""")
subprocess.run(['rm', '-r', G]); print('listo', padre, RAMA)
