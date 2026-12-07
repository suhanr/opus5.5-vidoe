// node thumbs45.js srcdir outdir : 1080x1350 (4:5) thumbnails from real, text-free frames
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const F=n=>fs.readFileSync(path.join(__dirname,'fonts',n+'.woff2')).toString('base64');
const [src,out]=process.argv.slice(2);
const T=[
 {img:'0026.60.png',pos:'top',l1:'আটজন মানুষ,',l2:'একটা নামও নাই',c2:'#ffb24a',bg:'7,9,12'},
 {img:'0073.75.png',pos:'bottom',l1:'মানুষ',l2:'দুইবার মরে',c2:'#ffc145',bg:'18,13,24'},
 {img:'0256.00.png',pos:'top',l1:'আপনার বাবার',l2:'দাদার নাম কী?',c2:'#ffb24a',bg:'8,11,16'},
];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const [i,t] of T.entries()){
 const data=fs.readFileSync(path.join(src,t.img)).toString('base64');
 const top=t.pos==='top';
 await p.setContent(`<html><head><style>@font-face{font-family:H;src:url(data:font/woff2;base64,${F('Shadhinata2')})}
 body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;font-family:H}
 img{position:absolute;left:0;top:0;width:1080px;height:1350px}
 .g{position:absolute;left:0;width:1080px;height:640px;${top?'top:0':'bottom:0'};background:linear-gradient(${top?'180deg':'0deg'},rgba(${t.bg},.96) 0%,rgba(${t.bg},.85) 45%,rgba(${t.bg},0) 100%)}
 .t{position:absolute;left:60px;right:60px;${top?'top:110px':'bottom:110px'};text-align:center}
 .a,.b{font-size:132px;line-height:1.18;text-shadow:0 6px 20px rgba(0,0,0,.8)}.a{color:#f4ead8}.b{color:${t.c2}}</style></head>
 <body><img src="data:image/png;base64,${data}"><div class="g"></div><div class="t"><div class="a">${t.l1}</div><div class="b">${t.l2}</div></div></body></html>`);
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:path.join(out,`thumb${i+1}_4x5.jpg`),type:'jpeg',quality:90});}
await b.close();})();
