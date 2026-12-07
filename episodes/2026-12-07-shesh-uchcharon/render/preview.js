// node preview.js out_dir t1 t2 ...  -> out_dir/<t>.jpg
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready);
const out=process.argv[2];
for(const t of process.argv.slice(3)){const t0=Date.now();await p.evaluate(t=>renderAt(+t),t);
await p.screenshot({path:`${out}/${(+t).toFixed(2).padStart(7,'0')}.jpg`,type:'jpeg',quality:80});}
console.log('errors',errs.slice(0,5));await b.close();})();
