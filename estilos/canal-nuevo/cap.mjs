import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright'); import {dibujar} from './escena.mjs'; import fs from 'fs';
const b=await chromium.launch(), p=await b.newPage({viewport:{width:1920,height:1080}}); const que=process.argv.slice(2);
for(const e of ['plano','papel','tinta']) for(const c of ['general','cerca']){ if(que.length&&!que.includes(e)&&!que.includes(e+'-'+c)) continue; await p.setContent(`<body style="margin:0;background:#000">${dibujar(e,c)}</body>`); await p.waitForTimeout(150); await p.screenshot({path:`${e}-${c}.png`}); }
await b.close();
