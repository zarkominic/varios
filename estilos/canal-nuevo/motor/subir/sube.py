from pon import *
M=json.load(open(P+'manifiesto.json'))
def sube(k,t,d,mini=None,tags=None,vis='PRIVATE',tope=900,sigue=False):      # sigue: la ventana de subida ya está abierta y rellena; solo falta esperar y guardar
    V=ids()
    if k in V: return V[k]
    if not sigue:
        ve(CAN+'upload?d=ud')
        if not hasta('!!document.querySelector("ytcp-uploads-dialog input[type=file]")'): sys.exit('sin diálogo')
        print(mete(k+'.mp4','video/mp4'),archivo('ytcp-uploads-dialog input[type=file]',k+'.mp4'),flush=True); time.sleep(8)
        hasta('document.querySelectorAll("ytcp-uploads-dialog #textbox").length>=2')
        print(texto('ytcp-uploads-dialog',0,t)); time.sleep(1); print(texto('ytcp-uploads-dialog',1,d)); time.sleep(1)
        if mini: print(mete(mini,'image/jpeg'),archivo('ytcp-uploads-dialog input[accept="image/jpeg,image/png"]',mini)); time.sleep(5)
        print('niños no:',js('(function(){var r=document.querySelector("ytcp-uploads-dialog [name=VIDEO_MADE_FOR_KIDS_NOT_MFK]");r.click();return r.getAttribute("aria-checked")})()'),flush=True); time.sleep(2)
        if tags:
            js('(function(){var b=[].find.call(document.querySelectorAll("ytcp-uploads-dialog ytcp-button"),function(b){return /Mostrar más/.test(b.textContent)});if(b)b.click()})();1'); time.sleep(4)
            print('etiquetas',js('''(function(){var i=document.querySelector("ytcp-uploads-dialog #tags-container input, ytcp-uploads-dialog ytcp-form-input-container#tags-container input");if(!i)return "sin caja";i.focus();i.value=%s;i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",code:"Enter",keyCode:13,which:13,bubbles:true}));return "puesto"})()'''%json.dumps(tags+',',ensure_ascii=False))); time.sleep(3)
    x=None; a=time.time()
    while time.time()-a<tope:
        s=lee(b=40000); x=re.search(r'(?:youtu\.be/|shorts/)([\w-]{11})',s); f=s[-500:]
        if x and re.search(r'Subida completada|Subida de vídeos completada|Procesando|Procesamiento finalizado|Comprobaciones completadas',f) and not re.search(r'\d+ % subido|Subiéndose',f): break
        time.sleep(4)
    else: print('AÚN SUBE',f); sys.exit(1)
    v=x.group(1); V[k]=v; json.dump(V,open(P+'ids_v.json','w')); print('ID',v,round(time.time()-a),'s |',f[-200:],flush=True)
    for _ in range(3): js('document.querySelector("ytcp-uploads-dialog #next-button").click();1'); time.sleep(3)
    r=js('(function(){var r=document.querySelector("ytcp-uploads-dialog ytcp-video-visibility-select [name=%s]");if(!r)return "sin radio";r.click();return r.getAttribute("aria-checked")})()'%vis); time.sleep(1.5)
    if r!='true': sys.exit('visibilidad: '+r)
    js('document.querySelector("ytcp-uploads-dialog #done-button").click();1'); time.sleep(8); print(vis,'guardado',flush=True)
    return v
if __name__=='__main__':      # python3 sube.py <video>: el largo y sus dos Shorts, en privado
    k=sys.argv[1]; print(nueva(CAN+'upload')); time.sleep(12); m=M['video']
    print(sube(k,m['t'],m['d'],m['mini'],m['tags'],tope=6000))
    for s in M['m']: print(sube(s['k'],s['t'],s['d']))
    print('FIN SUBE',flush=True)
