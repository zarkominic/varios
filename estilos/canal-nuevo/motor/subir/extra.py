from pon import *
REL='document.querySelector("ytcp-shorts-content-links-picker").textContent.replace(/\\s+/g," ").trim().slice(-90)'
def rel(v,relt,vid=""):      # vid: el vídeo bueno, si hay otro con el mismo título (la miniatura de la tarjeta lleva su id)
    ve('https://studio.youtube.com/video/%s/edit'%v,9); hasta('!!document.querySelector("#linked-video-editor-link")')
    js('document.querySelector("#linked-video-editor-link").click();1'); time.sleep(6)
    print(js('(function(){var c=[].filter.call(document.querySelectorAll("ytcp-video-pick-dialog-contents ytcp-entity-card"),function(c){return c.textContent.indexOf(%s)>=0&&(!%s||c.innerHTML.indexOf(%s)>=0)});if(c.length!=1)return "tarjetas "+c.length;c[0].click();return "elegido"})()'%(json.dumps(relt,ensure_ascii=False),json.dumps(vid),json.dumps(vid)))); time.sleep(3)
    if relt[:40] not in js(REL): return print('SIN ENLAZAR',js(REL))
    js('document.querySelector("ytcp-button#save").click();1'); time.sleep(7)
    print('enlace:',js(REL),'| guardado',js('document.querySelector("ytcp-button#save").getAttribute("aria-disabled")'),flush=True)
FILA='[].filter.call(document.querySelectorAll("ytgn-video-translations-list tr#row-container button, ytgn-video-translation-row button"),function(b){return b.textContent.trim()=="Inglés"})[0]'
def tabla():
    s=lee('document.querySelector("ytcp-app")',0,14000); i=s.find('Idioma del vídeo'); return s[i:i+40]+' … '+s[s.find('Tabla que')+110:][:200]
def ingles(v,te,de,aud=None,tipo=None,mini=None):      # sin audio: solo título, descripción y miniatura; el audio se añade luego
    ve('https://studio.youtube.com/video/%s/translations'%v,9); hasta('!!document.querySelector("#add-translations-button button")'); time.sleep(2)
    if js('!!('+FILA+')')=='true': js(FILA+'.click();1')
    else:
        js('document.querySelector("#add-translations-button button").click();1'); time.sleep(3)
        print('añadir',js('''(function(){var e=document.querySelector("tp-yt-paper-item[test-id=\\"en\\"]");if(!e)return "sin en";var l=e.closest("tp-yt-paper-listbox");l&&l.focus&&l.focus();e.focus();["keydown","keyup"].forEach(function(t){e.dispatchEvent(new KeyboardEvent(t,{key:"Enter",code:"Enter",keyCode:13,which:13,bubbles:true,composed:true}))});return "en"})()'''))
    if not hasta('document.querySelectorAll("ytgn-language-dialog #textbox").length>=2',10,2): return print('SIN DIÁLOGO DE INGLÉS')
    time.sleep(3); print(texto('ytgn-language-dialog',0,te)); time.sleep(1); print(texto('ytgn-language-dialog',1,de)); time.sleep(1)
    if mini: print(mete(mini,'image/jpeg'),archivo('ytgn-language-dialog input#file-loader, input#file-loader',mini)); time.sleep(6)
    if aud:
        print(mete(aud,tipo)); js('document.querySelector("#language-details-text-button-audio button").click();1'); time.sleep(4)
        print('audio',archivo('input#audio-file-loader',aud),flush=True)
        print('listo',hasta('(function(){var b=document.querySelector("ytgn-audio-upload-dialog #publish-button");return !!b&&b.getAttribute("aria-disabled")!="true"})()',100,3)); time.sleep(5)
        js('document.querySelector("ytgn-audio-upload-dialog #publish-button button").click();1'); time.sleep(10)
    A='[].filter.call(document.querySelectorAll("ytgn-language-dialog ytcp-button"),function(b){return /^(Actualizar|Publicar)/.test(b.textContent.trim())})[0]'
    print('activo',hasta('(function(){var b=%s;return !!b&&b.getAttribute("aria-disabled")!="true"})()'%A,60,3))
    print('actualizar',js('(function(){var b=%s;if(!b)return "no está";b.querySelector("button").click();return b.textContent.trim()})()'%A)); time.sleep(10)
    ve('https://studio.youtube.com/video/%s/translations'%v,10); print(tabla(),flush=True)
MO='ytve-captions-editor-modal'
def lista(): return js('(function(){var t=[].map.call(document.querySelectorAll("%s textarea"),function(e){return e.value});return t.length+" cajas: "+t.slice(0,2).join(" / ")})()'%MO)
def primera(f): return open(D+f,encoding='utf-8-sig').read().split('\n\n')[0].split('\n')[2][:25]
def pone(f):
    D1='[].filter.call(document.querySelectorAll("ytcp-dialog,ytve-captions-editor-upload-dialog"),function(d){return d.querySelector("tp-yt-paper-radio-button")&&/Con tiempos/.test(d.textContent)&&!d.querySelector("ytve-editor")}).pop()'
    hasta('!!(%s)'%D1,6,1)
    a=js('(function(){var d=%s;if(!d)return "sin diálogo";var r=[].filter.call(d.querySelectorAll("tp-yt-paper-radio-button"),function(r){return /Con tiempos/.test(r.textContent)})[0];r.click();return r.getAttribute("aria-checked")})()'%D1); time.sleep(1)
    js('(function(){var d=%s;if(!d)return "-";[].filter.call(d.querySelectorAll("ytcp-button"),function(b){return /Continuar/.test(b.textContent)})[0].click()})();1'%D1); time.sleep(3)
    for t in range(3):
        archivo('ytve-captions-editor-upload-dialog > input[type=file]',f); time.sleep(8)
        if primera(f) in lista(): break
    print(f,a,'|',lista())
    if primera(f) not in lista(): return print('NO COINCIDE: no publico')
    print(js('(function(){var b=document.querySelector("%s #publish-button");if(!b||b.getAttribute("aria-disabled")=="true")return "Hecho desactivado";b.querySelector("button").click();return "publicado"})()'%MO)); print('cerrado',hasta('!document.querySelector("%s")'%MO,10,2),flush=True)
def arranca(f):
    if js('!!document.querySelector("%s #choose-upload-file")'%MO)=='true': js('(function(){var b=document.querySelector("%s #choose-upload-file");(b.querySelector("button")||b).click()})();1'%MO)
    else:
        js('document.querySelector("%s #more-actions-menu").click();1'%MO); time.sleep(3)
        print(js('(function(){var e=[].slice.call(document.querySelectorAll("tp-yt-paper-item[test-id=upload]")).pop();if(!e)return "sin menú";e.click();return "menú"})()'))
    time.sleep(3); pone(f)
def subs(v,fes,fen):
    ve('https://studio.youtube.com/video/%s/edit'%v,8); hasta('!!document.querySelector("#subtitles-editor-link")'); time.sleep(2); mete(fes,'application/x-subrip')
    js('document.querySelector("#subtitles-editor-link").click();1'); hasta('!!document.querySelector("%s")'%MO,10,2); time.sleep(6); arranca(fes)
    ve('https://studio.youtube.com/video/%s/translations'%v,9); hasta('!!('+FILA+')'); time.sleep(1); mete(fen,'application/x-subrip')
    js(FILA+'.click();1'); hasta('!!document.querySelector("#language-details-text-button-subtitles button")',8,2); time.sleep(3)
    js('document.querySelector("#language-details-text-button-subtitles button").click();1'); hasta('!!document.querySelector("%s")'%MO,10,2); time.sleep(4)
    arranca(fen); ve('https://studio.youtube.com/video/%s/translations'%v,9); print(tabla(),flush=True)
def publica(v):
    ve('https://studio.youtube.com/video/%s/edit'%v,10)
    js('document.querySelector("ytcp-video-metadata-visibility #select-button").click();1'); time.sleep(4)
    print(js('(function(){var r=document.querySelector("ytcp-video-visibility-edit-popup [name=PUBLIC]");r.click();return "público "+r.getAttribute("aria-checked")})()')); time.sleep(2)
    js('document.querySelector("ytcp-video-visibility-edit-popup #save-button").click();1'); time.sleep(3)
    js('document.querySelector("ytcp-button#save").click();1'); time.sleep(8)
    print(v,js('document.querySelector("ytcp-video-metadata-visibility").textContent.replace(/\\s+/g," ").slice(0,60)'),flush=True)
IM='''JSON.stringify([].map.call(document.querySelectorAll("ytcp-video-thumbnail-editor img"),function(i){return i.src.slice(0,60)+" "+i.naturalWidth+"x"+i.naturalHeight}))'''
def vertical(v,f):      # la miniatura de un Short, en su página de edición
    ve('https://studio.youtube.com/video/%s/edit'%v,12); print(mete(f,'image/jpeg'),archivo('ytcp-thumbnail-uploader input#file-loader',f)); time.sleep(9)
    js('document.querySelector("ytcp-button#save").click();1'); time.sleep(10); ve('https://studio.youtube.com/video/%s/edit'%v,12); print('miniatura',js(IM),flush=True)
