const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
for(const f of process.argv.slice(3)){await p.goto('file://'+path.resolve('style.html')+'?f='+f+(process.env.SAFE?'&safe=1':''));await p.evaluate(()=>window.READY);await p.waitForTimeout(300);await p.screenshot({path:`${process.argv[2]}/sf${f}.png`});console.log('sf'+f)}
await b.close()})();
