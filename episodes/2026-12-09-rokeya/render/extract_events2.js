// node extract_events2.js  -> events_v2.json (new timeline, as rendered) + cuts_v2.json (transition kinds/times)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready);
const r=await p.evaluate(()=>{const EV=new Map();
 const spec={stamp:5,clip:5,photo:6,ring:5,label:4,typeT:5,uline:4,mk:2,hlBox:2,ringBox:2};const orig={};
 for(const [fn,ai] of Object.entries(spec)){orig[fn]=window[fn];window[fn]=function(){const t0=arguments[ai];
   if(typeof t0==='number'&&isFinite(t0)&&window.__S&&t0>=__S.a-.6&&t0<__S.b){
    let k=fn;if(fn==='mk')k=(arguments[3]&&arguments[3].type)||'hl';if(fn==='uline')k=(arguments[5]&&arguments[5].th>=8)?'strike':'uline';
    const key=k+'@'+t0.toFixed(3);if(!EV.has(key))EV.set(key,[k,+t0.toFixed(3),String(arguments[0]).slice(0,40)])}
   return orig[fn].apply(this,arguments)}}
 for(const s of SC){window.__S=s;for(let t=s.a;t<s.b;t+=1/15){try{s.f(t)}catch(e){}}}
 for(const [fn] of Object.entries(spec))window[fn]=orig[fn];
 const ev=[...EV.values()].filter(e=>e[1]>=0).sort((a,b)=>a[1]-b[1]);
 return {ev,cuts:CUTS,punch:PUNCH}});
fs.writeFileSync(path.join(__dirname,'events_v2.json'),JSON.stringify(r.ev));
fs.writeFileSync(path.join(__dirname,'cuts_v2.json'),JSON.stringify(r.cuts));
const c={};r.ev.forEach(e=>c[e[0]]=(c[e[0]]||0)+1);console.log(r.ev.length,c,'cuts',r.cuts.length);await b.close()})();
