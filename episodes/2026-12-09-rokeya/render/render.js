// node render.js start_frame end_frame out.mp4   (renders [start,end) at 30 fps, pipes JPEG frames to ffmpeg)
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{const [s,e,out]=[+process.argv[2],+process.argv[3],process.argv[4]];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
const errs=[];p.on('pageerror',x=>errs.push(x.message));
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','19','-tune','grain','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
const t0=Date.now();
for(let f=s;f<e;f++){await p.evaluate(async t=>{renderAt(t);await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))},f/30);
 const buf=await p.screenshot({type:'jpeg',quality:94});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if((f-s)%300===0)console.log(out,f,((Date.now()-t0)/(f-s+1)).toFixed(0)+'ms/f');}
ff.stdin.end();await new Promise(r=>ff.on('close',r));
console.log('done',out,'errors',errs.slice(0,3));await b.close();})();
