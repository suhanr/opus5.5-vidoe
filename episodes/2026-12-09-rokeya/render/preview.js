// node preview.js out_dir [t ...]  (no t: start/mid/end of every scene) -> pngs + contact sheet list
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready);
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
let ts=process.argv.slice(3).map(Number);
if(!ts.length){const sc=await p.evaluate(()=>SC.map(s=>[s.a,s.b]));for(const [a,b2] of sc){ts.push(a+.35,(a+b2)/2,b2-.06)}}
for(const t of ts){try{await p.evaluate(t=>renderAt(t),t);}catch(e){errs.push(t+': '+e.message)}
 await p.waitForTimeout(30);await p.screenshot({path:`${out}/${t.toFixed(2).padStart(7,'0')}.png`});}
console.log('frames',ts.length,'errors',errs.slice(0,8));await b.close();})();
