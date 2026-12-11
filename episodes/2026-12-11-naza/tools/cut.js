const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const list=JSON.parse(process.argv[2]);
for(const [name,url,extra] of list){const p=await b.newPage({viewport:{width:1000,height:1400},deviceScaleFactor:2,userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36'});
try{await p.goto(url,{timeout:45000,waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);
await p.evaluate(()=>{for(const e of document.querySelectorAll('*')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='sticky')&&e.tagName!=='HTML'&&e.tagName!=='BODY')e.remove()}document.querySelectorAll('[id*=cookie],[class*=cookie],[id*=consent],[class*=consent],iframe').forEach(e=>e.remove())});
const h=await p.$('h1');const bb=await h.boundingBox();
const top=Math.max(0,bb.y-60);await p.screenshot({path:`assets/news/cut_${name}.png`,clip:{x:Math.max(0,bb.x-40),y:top,width:Math.min(1000-Math.max(0,bb.x-40),bb.width+80),height:bb.height+60+(extra||300)},fullPage:true});console.log(name,'ok',bb);}catch(e){console.log(name,'ERR',e.message.slice(0,100))}await p.close();}
await b.close();})();
