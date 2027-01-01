"""Borrar un vídeo del canal, solo con permiso del usuario para ESE vídeo. Sin «--ya» abre el diálogo, lo enseña y lo cierra; con «--ya» borra.

    python3 borra.py <id> [--ya]

Se niega si el id es uno de los que se acaban de subir (ids_v.json). Probado el 01/01/2027 con el cine viejo."""
from pon import *
v=sys.argv[1]; ya='--ya' in sys.argv
if v in ids().values(): sys.exit('ese es uno de los nuevos: no')
if not os.path.exists(P+'ids') or js('1')!='1': print(nueva(CAN+'upload')); time.sleep(12)
ve('https://studio.youtube.com/video/%s/edit'%v,10)
print(v,'|',js('location.pathname'),'|',js('(document.querySelector("#textbox")||{}).textContent'),'|',js('(document.querySelector("ytcp-video-metadata-visibility")||{textContent:"?"}).textContent.replace(/\\s+/g," ").slice(0,60)'),flush=True)
if v not in js('location.pathname'): sys.exit('no es su página')
print('abre',js('(function(){var b=[].filter.call(document.querySelectorAll("#overflow-menu-button, ytcp-icon-button[aria-label=Opciones]"),function(b){return b.getClientRects().length})[0];if(!b)return "sin botón";(b.querySelector("button")||b).click();return b.id})()')); time.sleep(3)
print('menú',js('(function(){var e=[].filter.call(document.querySelectorAll("tp-yt-paper-item"),function(e){return /^Eliminar/.test(e.textContent.trim())&&e.getClientRects().length});if(e.length!=1)return "opciones "+e.length;e[0].click();return "eliminar"})()')); time.sleep(4)
DI='[].filter.call(document.querySelectorAll("ytcp-dialog,ytcp-confirmation-dialog,ytcp-video-delete-dialog,tp-yt-paper-dialog"),function(d){return d.getClientRects().length&&/Eliminar/.test(d.textContent)}).pop()'
s=lee(DI,0,900); print('diálogo:',s,'| lleva el id:',js('(function(){var d=%s;return !!d&&(d.innerHTML.indexOf("%s")>=0)})()'%(DI,v)),flush=True)
print('botones',js('(function(){var d=%s;return d?[].map.call(d.querySelectorAll("ytcp-button,ytcp-checkbox-lit,tp-yt-paper-checkbox"),function(b){return b.tagName+"#"+b.id+" «"+b.textContent.trim().replace(/\\s+/g," ").slice(0,60)+"» "+b.getAttribute("aria-disabled")}).join(" ; "):"-"})()'%DI))
if not ya: js('document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",keyCode:27,bubbles:true}));1'); ve(CAN+'upload',6); sys.exit('solo mirado: no se ha borrado nada')
print('casilla',js('(function(){var d=%s;var c=d.querySelector("ytcp-checkbox-lit,tp-yt-paper-checkbox");if(!c)return "sin casilla";(c.querySelector("#checkbox")||c).click();return c.getAttribute("aria-checked")||c.hasAttribute("checked")})()'%DI)); time.sleep(2)
B='[].filter.call((%s).querySelectorAll("ytcp-button"),function(b){return /^Eliminar/.test(b.textContent.trim())}).pop()'%DI
print('borrar',js('(function(){var b=%s;if(!b||b.getAttribute("aria-disabled")=="true")return "desactivado";(b.querySelector("button")||b).click();return "pulsado"})()'%B)); time.sleep(12)
ve('https://studio.youtube.com/video/%s/edit'%v,10); print('después:',lee('document.querySelector("ytcp-app")',0,300),flush=True)
