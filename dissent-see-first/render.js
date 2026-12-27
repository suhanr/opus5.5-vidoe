const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');
(async()=>{const {total}=require('./meta.json');const b=await chromium.launch({args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1350}});p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>document.fonts.ready);
const only=process.argv.slice(2).map(Number);
if(only.length){for(const f of only){await p.evaluate(f=>render(f),f);await p.screenshot({path:`${__dirname}/chk_${f}.png`})}}
else{const ff=cp.spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',__dirname+'/sfx.wav','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',__dirname+'/dissent_see_first_4x5.mp4'],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<total;f++){await p.evaluate(f=>render(f),f);const buf=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));}
await b.close();})();
