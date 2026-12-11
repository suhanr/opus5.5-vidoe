const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+path.join(__dirname,'thumbs.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const id of ['t1','t2','t3'])await (await p.$('#'+id)).screenshot({path:`../final/thumb_${id.slice(1)}.png`});await b.close()})();
