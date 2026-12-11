// node still.js out_dir t1 t2 ...  (one PNG per time, for checking)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [dir,...ts]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const errs=[];p.on('pageerror',x=>errs.push(x.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready);
for(const t of ts){const e=await p.evaluate(async t=>{try{renderAt(+t)}catch(x){return x.message}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));return null},t);
 if(e)console.log('ERR',t,e);await p.screenshot({path:`${dir}/t${(+t).toFixed(1).padStart(6,'0')}.jpg`,type:'jpeg',quality:80});}
console.log('errors',errs.slice(0,8));await b.close();})();
