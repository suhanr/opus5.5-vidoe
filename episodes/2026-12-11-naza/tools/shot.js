const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const list=JSON.parse(process.argv[2]);
for(const [name,url] of list){const p=await b.newPage({viewport:{width:1100,height:1400},deviceScaleFactor:2,userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36'});
try{const r=await p.goto(url,{timeout:45000,waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);
await p.screenshot({path:`assets/news/${name}.png`});console.log(name,r&&r.status(),await p.title());}catch(e){console.log(name,'ERR',e.message.slice(0,80))}await p.close();}
await b.close();})();
