// node thumbs.js srcdir outdir : 1280x720 thumbnails from real frames
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const F=n=>fs.readFileSync(path.join(__dirname,'fonts',n+'.woff2')).toString('base64');
const [src,out]=process.argv.slice(2);
const T=[
 {img:'0025.15.png',y:-180,l1:'আটজন মানুষ,',l2:'একটা নামও নাই',c2:'#ffb24a',bg:'#0b0e13'},
 {img:'0073.75.png',y:-180,l1:'মানুষ',l2:'দুইবার মরে',c2:'#ffc145',bg:'#1b1426'},
 {img:'0256.00.png',y:-160,l1:'আপনার বাবার',l2:'দাদার নাম কী?',c2:'#ffb24a',bg:'#080b10'},
];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
for(const [i,t] of T.entries()){
 const data=fs.readFileSync(path.join(src,t.img)).toString('base64');
 await p.setContent(`<html><head><style>@font-face{font-family:H;src:url(data:font/woff2;base64,${F('Shadhinata2')})}@font-face{font-family:B;src:url(data:font/woff2;base64,${F('AlinurTatsama')})}
 body{margin:0;width:1280px;height:720px;overflow:hidden;background:${t.bg};position:relative;font-family:H}
 img{position:absolute;right:0;top:${t.y}px;width:720px}
 .fade{position:absolute;left:540px;top:0;width:200px;height:720px;background:linear-gradient(90deg,${t.bg},transparent)}
 .t{position:absolute;left:56px;top:0;height:720px;width:600px;display:flex;flex-direction:column;justify-content:center}
 .a{font-size:94px;line-height:1.15;color:#f4ead8;text-shadow:0 4px 14px #000}.b{font-size:94px;line-height:1.15;color:${t.c2};text-shadow:0 4px 14px #000}
 .w{position:absolute;left:58px;bottom:40px;font-family:B;font-size:30px;color:#fff;opacity:.7}</style></head>
 <body><img src="data:image/png;base64,${data}"><div class="fade"></div><div class="t"><div class="a">${t.l1}</div><div class="b">${t.l2}</div></div><div class="w">সোহানুর রহমান · অস্তিত্ব</div></body></html>`);
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:path.join(out,`thumb${i+1}.jpg`),type:'jpeg',quality:90});}
await b.close();})();
