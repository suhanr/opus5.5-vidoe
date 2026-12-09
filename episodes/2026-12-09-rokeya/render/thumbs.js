const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+path.join(__dirname,'thumbs.html'));await p.evaluate(()=>window.ready);
for(let i=0;i<3;i++){await p.evaluate(i=>draw(i),i);await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));await p.waitForTimeout(300);await p.screenshot({path:process.argv[2]+`/thumb_${i+1}.png`});}
console.log('errors',e);await b.close();})();
