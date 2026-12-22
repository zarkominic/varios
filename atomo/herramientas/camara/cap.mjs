// saca del gancho el dibujo de 320×180 (RGBA) por separado: mundo y barra del año
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const raiz='/home/user/varios', S='/tmp/claude-0/s/781917167846/scratchpad/camara';
const linea=JSON.parse(fs.readFileSync(raiz+'/atomo/build/largo/ep58/linea.json')); const e=linea.escenas[0], N=Math.round(e.duracion*30);
const cambia=(f,s)=>{
  if(f.endsWith('ag-comun.js')){ const a='    const año = typeof o.año', i=s.indexOf(a); if(i<0) throw 1; return s.slice(0,i)+'    window.__mundo = R.buf.slice();\n'+s.slice(i).replace('    R.presentar();','    window.__todo = R.buf.slice(); R.presentar();'); }
  if(f.endsWith('aa-gancho.html')) return s
    .replace("const { E, R, M }","import { platillo, haz, dia } from '/atomo/plato/escenas/aa-mini-ovni.js';\nconst { E, R, M }")
    .replace("  // él vuelve por la acera","  const vu = ease(tramo(t, -0.4, 1.5)), ox = Math.round(lerp(36, 122, vu)), oy = Math.round(lerp(60, 55, vu) + Math.sin(t * 1.7) * 2), hz = ease(tramo(t, 1.3, 2.4));\n  dia(R); if (hz > 0) haz(R, ox, oy + 8, 11, 160, 42, { f: hz * 0.6, elipse: 6 });\n  // él vuelve por la acera")
    .replace("  T.hotelDelante(R, t, o);\n};","  T.hotelDelante(R, t, o);\n  platillo(R, ox, oy, 34);\n};");
  return s; };
const tipos={'.html':'text/html','.js':'text/javascript','.json':'application/json'};
const sv=http.createServer((q,r)=>{const f=path.join(raiz,decodeURIComponent(q.url.split('?')[0])); if(!fs.existsSync(f)||fs.statSync(f).isDirectory()) return r.writeHead(404).end(); r.writeHead(200,{'Content-Type':tipos[path.extname(f)]??'application/octet-stream'}); r.end(/\.(js|html)$/.test(f)?cambia(f,fs.readFileSync(f,'utf8')):fs.readFileSync(f));});
await new Promise(r=>sv.listen(0,r));
const {chromium}=createRequire(execSync('npm root -g').toString().trim()+'/')('playwright');
const nav=await chromium.launch(); const D=Math.ceil(N/2), W=2;
const m=fs.openSync(S+'/mundo.raw','w'), h=fs.openSync(S+'/todo.raw','w');
await Promise.all([...Array(W).keys()].map(async w=>{
  const p=await nav.newPage({viewport:{width:640,height:360}}); p.on('pageerror',x=>console.log('ERROR',x.message));
  await p.addInitScript(x=>{window.ESCENA=x},{id:e.id,duracion:e.duracion,fps:30,marcas:e.marcas,voz:e.voz,cartela:null,frases:e.frases,energia:linea.energia.slice(0,N),n:null,veredicto:null,resultados:[]});
  await p.goto(`http://localhost:${sv.address().port}/atomo/plato/escenas/aa-gancho.html?captura`); await p.waitForFunction(()=>window.__listo===true);
  if(w==0) console.log(JSON.stringify(await p.evaluate(()=>window.__planos)));
  for(let k=Math.floor(D*w/W);k<Math.floor(D*(w+1)/W);k++){
    const [a,b]=await p.evaluate(t=>{window.__frame(t);const c=x=>{const u=new Uint8Array(x.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};return[c(window.__mundo),c(window.__todo)]},k/15);
    fs.writeSync(m,Buffer.from(a,'base64'),0,230400,k*230400); fs.writeSync(h,Buffer.from(b,'base64'),0,230400,k*230400);
  }}));
await nav.close(); sv.close(); console.log('listo',D);
