// node clip4.mjs T.json salida.mp4 parte/partes | --ver t1 t2 … (hoja)
import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright'); import {spawn} from 'child_process'; import fs from 'fs'; import {pathToFileURL} from 'url';
const [,,tj,sal,pp,...ts]=process.argv, T=JSON.parse(fs.readFileSync(tj)), R=24; const b=await chromium.launch(), p=await b.newPage({viewport:{width:1920,height:1080}}); p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(pathToFileURL(process.cwd()+'/minuto.html').href); await p.waitForFunction(()=>document.title==='listo'); await p.evaluate(T=>{window.T=T;prueba(.02,T);prueba(.02,T)},T);
if(pp==='ver'){ for(const t of ts){await p.evaluate(t=>prueba(t,T),+t);await p.screenshot({path:`${sal}-${(+t).toFixed(2)}.jpg`,type:'jpeg',quality:85})} await b.close(); process.exit(0) }
const [i,n]=pp.split('/').map(Number), N=Math.round(T.fin*R), a=Math.floor(N*i/n), z=Math.floor(N*(i+1)/n); const f=spawn('ffmpeg',['-v','error','-y','-threads','1','-f','image2pipe','-c:v','mjpeg','-r',''+R,'-i','-','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p',sal],{stdio:['pipe','inherit','inherit']}); const t0=Date.now();
for(let k=a;k<z;k++){ await p.evaluate(t=>prueba(t,T),k/R); const im=await p.screenshot({type:'jpeg',quality:94}); if(!f.stdin.write(im)) await new Promise(r=>f.stdin.once('drain',r)) }
f.stdin.end(); await new Promise(r=>f.on('close',r)); console.log(sal,z-a,'imágenes',((Date.now()-t0)/(z-a)).toFixed(0),'ms'); await b.close();
