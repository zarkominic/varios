"""Chrome del usuario, en una ventana propia (osascript): teclear, pulsar y meter archivos en YouTube Studio. Va en el Mac, en /tmp/qne_sh."""
import subprocess,json,sys,time,base64,hashlib,os,re
P='/tmp/qne_sh/'; D=os.path.expanduser('~/Documents/Claude/Projects/Que No Entren/')
CAN='https://studio.youtube.com/channel/UCpJu2U07eWuXIXnCsVBN6_w/videos/'
def osa(*l):
    c=['osascript']
    for x in l: c+=['-e',x]
    r=subprocess.run(c,capture_output=True,text=True,timeout=90)
    return r.stdout.strip() if r.returncode==0 else 'ERR '+r.stderr.strip()[:300]
def nueva(u):
    ids=osa('tell application "Google Chrome"','set w to make new window',f'set URL of active tab of w to "{u}"','activate','return (id of w as text) & "," & (id of active tab of w as text)','end tell')
    open(P+'ids','w').write(ids); return ids
def js(c):
    W,T=open(P+'ids').read().split(',')
    open(P+'c.scpt','w').write('tell application "Google Chrome" to execute (first tab of (first window whose id is %s) whose id is %s) javascript %s'%(W,T,json.dumps(c,ensure_ascii=False)))
    r=subprocess.run(['osascript',P+'c.scpt'],capture_output=True,text=True,timeout=90)
    return r.stdout.strip() if r.returncode==0 else 'ERR '+r.stderr.strip()[:300]
def ve(u,s=12): js('location.href=%s;1'%json.dumps(u)); time.sleep(s)
def hasta(c,n=20,s=3):
    for _ in range(n):
        if js(c)=='true': return True
        time.sleep(s)
    return False
def mete(n,tipo,tr=3*1024*1024):
    W,T=open(P+'ids').read().split(','); p=P+'trozo.b64'
    js('window.__f=window.__f||{};window.__p=[];1'); h=hashlib.sha256(); i=0
    with open(D+n,'rb') as f:
        while True:
            b=f.read(tr)
            if not b: break
            h.update(b); open(p,'w').write(base64.b64encode(b).decode())
            r=osa('set b to read POSIX file "%s" as «class utf8»'%p,'tell application "Google Chrome" to execute (first tab of (first window whose id is %s) whose id is %s) javascript "window.__p.push(new Blob([Uint8Array.fromBase64(\\"" & b & "\\")]));String(window.__p.length)"'%(W,T)); i+=1
            if r!=str(i): sys.exit('fallo en el trozo %d: %s'%(i,r[:300]))
    js('window.__h="";window.__f[%s]=new File(window.__p,%s,{type:%s});window.__p=[];window.__f[%s].arrayBuffer().then(function(a){return crypto.subtle.digest("SHA-256",a)}).then(function(d){window.__h=new Uint8Array(d).toHex()}).catch(function(e){window.__h="ERR "+e});1'%tuple(json.dumps(x) for x in (n,n,tipo,n)))
    for _ in range(60):
        r=js('window.__h')
        if r: break
        time.sleep(1)
    if r!=h.hexdigest(): sys.exit(n+' DISTINTO '+r)
    return n+' identico'
def archivo(sel,n): return js('(function(){var i=[].slice.call(document.querySelectorAll(%s)).pop();if(!i)return "no está";var d=new DataTransfer();d.items.add(window.__f[%s]);i.files=d.files;i.dispatchEvent(new Event("change",{bubbles:true,composed:true}));return "ok"})()'%(json.dumps(sel),json.dumps(n)))
LEE='(function(){var d=%s;if(!d)return "no está";var o=[];(function f(n){if(n.nodeType==3){var t=n.data.trim();if(t)o.push(t)}else if(!/^(STYLE|SCRIPT|TEMPLATE)$/.test(n.nodeName)&&!(n.hasAttribute&&n.hasAttribute("hidden")))[].forEach.call(n.childNodes,f)})(d);return o.join(" · ").slice(%d,%d)})()'
def lee(sel='document.querySelector("ytcp-uploads-dialog")',a=0,b=6000): return js(LEE%(sel,a,b))
def texto(raiz,i,x): return js('(function(){var e=document.querySelectorAll(%s)[%d];if(!e)return "no está";e.focus();e.innerText=%s;e.dispatchEvent(new InputEvent("input",{bubbles:true,inputType:"insertText"}));return e.textContent.length+" "+e.textContent.slice(0,70)})()'%(json.dumps(raiz+' #textbox'),i,json.dumps(x,ensure_ascii=False)))
def ids(): return json.load(open(P+'ids_v.json')) if os.path.exists(P+'ids_v.json') else {}
