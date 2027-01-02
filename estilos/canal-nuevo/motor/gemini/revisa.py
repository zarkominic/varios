"""Paso 6 del protocolo, en el Mac: Gemini (el Chrome del usuario) oye y mira el vídeo MONTADO, en trozos de 2 minutos.

    caffeinate -d python3 revisa.py <carpeta con los archivos> <video> [cuántos trozos]

Corta <video>.mp4 (español, con imagen pequeña) y <video>-audio-en.mp3 (inglés, solo sonido), con 4 s de solape, en /tmp/qne_gem/<video>/.
Deja un .txt por trozo y los salta si ya están: se puede cortar y seguir. Una sola ventana, delante: con varias, las tapadas se duermen.
NUNCA se abre la lista de conversaciones ni ninguna que no haya creado este guion: son privadas del usuario (02/01/2027 abrí una por error).
Hace falta la pantalla del Mac abierta: cerrada, la página queda oculta y la respuesta no aparece. Si está cerrada, no empieza.
No se le dice dónde sospechamos. Cada aviso se comprueba después con oye.py o con el fotograma."""
import subprocess,json,time,base64,sys,os
F,V=sys.argv[1:3]; MAX=int(sys.argv[3]) if len(sys.argv)>3 else 999; D='/tmp/qne_gem/%s/'%V; os.makedirs(D,exist_ok=True)
def osa(*l):
    c=['osascript']
    for x in l: c+=['-e',x]
    r=subprocess.run(c,capture_output=True,text=True,timeout=120); return r.stdout.strip() if r.returncode==0 else 'ERR '+r.stderr.strip()[:300]
if '<true/>' in subprocess.run('ioreg -n Root -d1 -a | grep -A1 CGSSessionScreenIsLocked',shell=True,capture_output=True,text=True).stdout: sys.exit('PANTALLA CERRADA: no empiezo')
ID=osa('tell application "Google Chrome"','set w to make new window','set URL of active tab of w to "https://gemini.google.com/app"','activate','return (id of w as text) & "," & (id of active tab of w as text)','end tell'); print('ventana',ID,flush=True)
if ',' not in ID: sys.exit(1)
W,T=ID.split(','); time.sleep(8)
def js(c):
    open(D+'x.js','w').write(c)
    return osa('set j to read POSIX file "%sx.js" as «class utf8»'%D,'tell application "Google Chrome" to execute (first tab of (first window whose id is %s) whose id is %s) javascript j'%(W,T))
CAJA='document.querySelector(".ql-editor[contenteditable=true]")'
def nuevo():
    js('location.href="https://gemini.google.com/app";"ok"')
    for _ in range(20):
        time.sleep(2)
        if js('document.querySelectorAll(".ql-editor[contenteditable=true]").length+"/"+document.querySelectorAll("model-response").length')=='1/0': break
    time.sleep(2)
def pega(f):
    b=base64.b64encode(open(f,'rb').read()).decode(); n=os.path.basename(f); js('window.__b="";"ok"'); tipo='video/mp4' if f.endswith('.mp4') else 'audio/mpeg'
    for i in range(0,len(b),2000000): js('window.__b+="'+b[i:i+2000000]+'";"ok"')
    r=js('(function(){var s=atob(window.__b),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window.__b="";var d=new DataTransfer();d.items.add(new File([u],"'+n+'",{type:"'+tipo+'"}));var e='+CAJA+';e.focus();e.dispatchEvent(new ClipboardEvent("paste",{clipboardData:d,bubbles:true,cancelable:true}));return "pegado "+u.length})()')
    v='0'
    for _ in range(45):
        time.sleep(2)
        v=js('document.querySelectorAll("uploader-file-preview,.file-preview-container,.attachment-preview-wrapper,[data-test-id*=\'preview\']").length+""')
        if v!='0' and not v.startswith('ERR') and js('(document.querySelector("mat-progress-spinner,.loading,[role=progressbar]")?"1":"0")')=='0': break
    time.sleep(6); return r,v
def envia():
    for _ in range(30):
        time.sleep(3)
        r=js('(function(){var b=document.querySelector("button.send-button,button[aria-label*=\\"Enviar\\"],button[aria-label*=\\"Send\\"]");if(!b)return "sin boton";if(b.disabled||b.getAttribute("aria-disabled")=="true")return "desactivado";b.click();return "enviado"})()')
        if r=='enviado': break
    return r
def lee():
    try: return json.loads(js('(function(){var r=document.querySelectorAll("model-response");var x=r.length?r[r.length-1]:null;return JSON.stringify([r.length,x?(x.querySelector("message-content")||x).innerText:"",!!document.querySelector("button.stop,button[aria-label*=\\"Detener\\"],button[aria-label*=\\"Stop\\"]")])})()'))
    except Exception as e: return [-1,str(e),True]
def pregunta(f,p,mx=300):
    nuevo(); r,v=pega(f)
    if v=='0' or v.startswith('ERR'): return 'SIN TERMINAR: el archivo no entró '+r
    js('(function(){var e='+CAJA+';e.focus();document.execCommand("insertText",false,'+json.dumps(p)+');return "ok"})()'); print(os.path.basename(f),r,v,envia(),flush=True)
    t0=time.time(); a=''; k=0
    while time.time()-t0<mx:
        time.sleep(4); n,t,s=lee(); k=k+1 if n>0 and t and t==a and not s else 0; a=t
        if k>=3: return t
    return 'SIN TERMINAR: '+a
SON='1) se repita, sobre o falte una sílaba o una palabra, o se corte su final; 2) la voz cambie de golpe de tono, de timbre, de velocidad o de volumen respecto a la frase de al lado, como si fuera otra toma u otra persona; 3) la entonación no cuadre (una afirmación que acaba como pregunta, una frase que se va al agudo); 4) una palabra o un nombre esté mal pronunciado; 5) la música o un efecto tape la voz'
FIN=' Da el minuto y segundo del trozo y escribe literalmente lo que suena o lo que se ve. El principio y el final del trozo están cortados a propósito: no los cuentes. Ordena por gravedad y di cuánto se nota de 1 a 5. Si no estás seguro, dilo. Si no hay fallos, di que no los hay; no inventes. Responde en español, breve.'
PV='Mira y escucha entero este trozo de un vídeo de terror narrado en español, hecho con dibujos. Eres quien lo revisa antes de publicarlo. SONIDO: dime cada sitio donde '+SON+'. IMAGEN: dime cada sitio donde algo esté roto: un fotograma en blanco o a medio dibujar, algo que parpadea o salta, un personaje deformado, un texto cortado o mal escrito, o una imagen que contradice lo que dice la voz en ese momento.'+FIN
PA='Escucha entero este trozo de la narración en inglés de un vídeo de terror, con música y efectos. Eres el técnico de sonido que la revisa antes de publicarla. Dime cada sitio donde '+SON+'.'+FIN
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',F+'/'+V+'.mp4'],capture_output=True,text=True).stdout)
L=[]
for k in range(int(dur//120)+1):
    a=max(0,k*120-4)
    if dur-a>8: L+=[('es',k,a),('en',k,a)]
L.sort(key=lambda x:(x[0]!='es',x[1])); mal=0
for l,k,a in L[:MAX]:
    n='%s%s-%02d'%(D,l,k); f=n+('.mp4' if l=='es' else '.mp3')
    if os.path.exists(n+'.txt'): continue
    if l=='es': c=['-hwaccel','videotoolbox','-ss',str(a),'-t','124','-i',F+'/'+V+'.mp4','-vf','scale=640:360','-r','12','-c:v','h264_videotoolbox','-b:v','450k','-c:a','aac','-ac','1','-b:a','96k','-movflags','+faststart']
    else: c=['-ss',str(a),'-t','124','-i',F+'/'+V+'-audio-en.mp3','-vn','-ac','1','-b:a','96k']
    subprocess.run(['ffmpeg','-v','error','-y',*c,f],check=True)
    for i in range(2):
        try: r=pregunta(f,PV if l=='es' else PA)
        except Exception as e: r='SIN TERMINAR: '+repr(e)[:200]
        if not r.startswith('SIN TERMINAR'): break
    os.remove(f); print('=====',l,k,'empieza en el segundo',a,'\n'+r,flush=True)
    if r.startswith('SIN TERMINAR'):
        mal+=1
        if mal>=3: print('PARO: tres trozos seguidos sin respuesta',flush=True); break
    else: mal=0; open(n+'.txt','w').write('%d\n'%a+r)
osa('tell application "Google Chrome" to close (first window whose id is %s)'%W); print('FIN REVISA',flush=True)
