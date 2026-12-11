/* NAZA-specific helpers: footage, word-synced quotes, counters, drawings. */
const L=60,RX=960,TOP=220,BOT=975;
const SH='text-shadow:0 2px 22px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.6);';
const bnD='০১২৩৪৫৬৭৮৯';const bn=n=>String(n).replace(/\d/g,d=>bnD[d]);
function bnC(n){n=Math.round(n);let s=String(n);if(s.length>3){const last=s.slice(-3);let rest=s.slice(0,-3);const parts=[];while(rest.length>2){parts.unshift(rest.slice(-2));rest=rest.slice(0,-2)}if(rest)parts.unshift(rest);s=parts.join(',')+','+last}return bn(s)}
const CL=window.CLIPS;

/* full-bleed footage frame for time t (clip starts at t0); slow push-in */
function foot(k,t,t0,{op=1,filter='',z0=1,z1=1.06,ox='50%',oy='50%',x=0,y=0,w=1080,h=1350,end=null}={}){
 const c=CL[k];if(!c)throw new Error('clip '+k);const n=Math.round(c[1]*30)-2;let f=Math.floor(Math.max(0,t-t0)*30);if(f>n)f=n;
 const kz=clamp((t-t0)/Math.max(1,(end??(t0+c[1]))-t0));const z=lerp(z0,z1,kz);
 return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;opacity:${op}"><img src="clips/${k}/${String(f).padStart(5,'0')}.jpg" style="display:block;width:100%;height:100%;object-fit:cover;transform:scale(${z.toFixed(4)});transform-origin:${ox} ${oy};filter:${filter}"></div>`}
/* still image full-bleed with Ken Burns */
function still(src,t,t0,t1,{pos='50% 50%',z0=1.02,z1=1.1,filter='',op=1,x=0,y=0,w=1080,h=1350,px=0,py=0}={}){
 const k=eIO(clamp((t-t0)/Math.max(.5,t1-t0)));const z=lerp(z0,z1,k);
 return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;opacity:${op}"><img src="${src}" style="display:block;width:100%;height:100%;object-fit:cover;object-position:${pos};transform:translate(${(px*k).toFixed(1)}px,${(py*k).toFixed(1)}px) scale(${z.toFixed(4)});filter:${filter}"></div>`}
function shade(a=.55,b=.25,c=.9){return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,11,${a}) 0,rgba(10,10,11,${b}) 32%,rgba(10,10,11,${b}) 52%,rgba(10,10,11,${c}) 82%)"></div>`}
function veil(o=.55){return `<div style="position:absolute;inset:0;background:rgba(10,10,11,${o})"></div>`}
function vign(){return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(0,0,0,.55) 100%)"></div>`}
function tag(text,t,t0,{y=932,x=L}={}){if(t<t0)return '';return div(x,y,900,null,`font:400 22px SA;color:#b9b3a9;opacity:${clamp((t-t0)/.4)*.9};${SH}white-space:nowrap`,`<span style="color:${C.red}">▶</span> ${text}`)}
const FT='ফুটেজ: NAZA · দ্য গার্ডিয়ান';

/* headline / body / number shortcuts (word-clock cued) */
function H(text,x,y,size,t,t0,o={}){return kin(text,x,y,size,o.color||C.ink,t,t0,{font:'LP',lh:1.15,shadow:SH,pop:false,...o})}
function B(text,x,y,size,t,t0,o={}){return kin(text,x,y,size,o.color||C.ink,t,t0,{font:'SA',lh:1.4,shadow:SH,pop:false,...o})}
function fadeIn(t,t0,d=.35){return clamp((t-t0)/d)}
function rise(html,x,y,t,t0,{w=null,dy=26,d=.5,out=null}={}){if(t<t0)return '';const k=E(t,t0,d,eOut);let o=clamp((t-t0)/(d*.7));if(out!=null)o*=1-E(t,out,.3,eIO);
 return div(x,y,w,null,`opacity:${o.toFixed(3)};transform:translateY(${(dy*(1-k)).toFixed(1)}px)`,html)}

/* word-synced line: tokens light up as they are spoken; '*' prefix = red */
function WI(p,w,n=0){w=nz(w);let c=0;for(let i=0;i<WD.length;i++){const x=WD[i];if(x[1]===p&&x[0].includes(w)){if(c===n)return i;c++}}throw new Error('WI '+p+' '+w+' '+n)}
function say(p,w,n,text,x,y,size,t,{W=900,font='LP',color=C.ink,lh=1.28,lead=.35,align='left',dim=.16}={}){
 const i0=WI(p,w,n);const toks=text.split(' ');const ts=WD[i0][2];if(t<ts-lead)return '';
 let h='';toks.forEach((tk,j)=>{if(tk==='/'){h+='<br>';return}const red=tk[0]==='*';const s=red?tk.slice(1):tk;
  const jj=toks.slice(0,j).filter(q=>q!=='/').length;const wd=WD[i0+jj];const tt=wd?wd[2]:ts+jj*.3;const k=clamp((t-tt+.04)/.16);
  h+=`<span style="opacity:${(dim+(1-dim)*k).toFixed(3)};color:${red?C.redN:color}">${s}</span> `});
 const o=clamp((t-(ts-lead))/lead);
 return div(x,y,W,null,`font-family:${font};font-size:${size}px;line-height:${lh};text-align:${align};opacity:${o.toFixed(3)};${SH}`,h)}

function cnt(a,b,t,t0,d=1.1){return bnC(lerp(a,b,eOut(clamp((t-t0)/d))))}
function chip(text,x,y,t,t0,{red=false,size=30,out=null}={}){if(t<t0)return '';
 return div(x,y,null,null,`${ent(t,t0,{dy:14,d:.3,out})}background:${red?'rgba(195,38,31,.88)':'rgba(236,231,223,.1)'};border:1px solid ${red?C.red:'rgba(236,231,223,.35)'};color:${C.ink};font:400 ${size}px SA;padding:8px 20px 5px;border-radius:4px;white-space:nowrap;backdrop-filter:blur(6px)`,text)}
function bar(x,y,t,t0,{w=6,h=60}={}){if(t<t0)return '';return div(x,y,w,h*E(t,t0,.4),`background:${C.red}`)}
function subt(text,t,t0,t1,y=900){if(t<t0||t>t1+.2)return '';const o=Math.min(clamp((t-t0)/.12),1-clamp((t-t1)/.2));
 return div(60,y,960,null,`text-align:center;font:400 46px SA;color:#fff;opacity:${o};${SH}`,`<span style="background:rgba(0,0,0,.55);padding:6px 22px 2px;border-radius:6px">${text}</span>`)}

/* ── drawings ── */
function dash(k){return `pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(k)).toFixed(3)}"`}
/* hand-drawn stick figure (poster style). x,y = feet; h = height; k = draw progress */
function stick(x,y,h,seed,k=1,{c='#e8e4dc',sw=3,arms=0}={}){const r=rng(seed);const j=s=>(r()-.5)*s;
 const hr=h*.1,neck=y-h*.76,hip=y-h*.38;
 const a1=arms?[-h*.22,neck+h*.05]:[-h*.15,neck+h*.32],a2=arms?[h*.22,neck+h*.05]:[h*.15,neck+h*.32];
 const d=`M${x+j(4)} ${neck} Q${x+j(8)} ${(neck+hip)/2} ${x+j(4)} ${hip} M${x} ${hip} L${x-h*.12+j(8)} ${y+j(4)} M${x} ${hip} L${x+h*.12+j(8)} ${y+j(4)} M${x} ${neck+h*.07} L${x+a1[0]+j(8)} ${a1[1]+j(8)} M${x} ${neck+h*.07} L${x+a2[0]+j(8)} ${a2[1]+j(8)}`;
 const hk=clamp(k*3),bk=clamp(k*1.5-.3);
 return `<g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="${x+j(3)}" cy="${neck-hr}" rx="${hr*.92}" ry="${hr}" ${dash(hk)}/><path d="${d}" ${dash(bk)}/></g>`}
/* rough rectangle (double stroke, wobble) */
function rrect(x,y,w,h,seed,k=1,{c='#f2efe8',sw=5}={}){const r=rng(seed);const j=s=>(r()-.5)*s;let p='';
 for(let q=0;q<2;q++){p+=`<path d="M${x+j(6)} ${y+j(6)} L${x+w+j(6)} ${y+j(6)} L${x+w+j(6)} ${y+h+j(6)} L${x+j(6)} ${y+h+j(6)} Z" fill="none" stroke="${c}" stroke-width="${sw-q*2}" stroke-linejoin="round" ${dash(clamp(k*1.2-q*.2))}/>`}
 return p}
/* Gaza strip outline (schematic, north at top-right) in a 300x700 box */
const GZP=[[190,0],[262,36],[112,700],[0,652]];
function inPoly(p,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>p[1])!==(yj>p[1]))&&(p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi))c=!c}return c}
const GZD=(()=>{const r=rng(77),o=[];for(let y=4;y<700;y+=8.6)for(let x=2;x<300;x+=8.6){const p=[x+(r()-.5)*4,y+(r()-.5)*4];if(inPoly(p,GZP))o.push([p[0],p[1],r()])}return o})();
function gazaDots(x,y,s,t,t0,{redFrom=null,redFrac=.033,redD=2.2}={}){
 let h=`<polygon points="${GZP.map(p=>p.join(',')).join(' ')}" fill="none" stroke="rgba(236,231,223,.35)" stroke-width="2"/>`;
 const n=GZD.length;GZD.forEach((d,i)=>{const appear=t0+(d[1]/700)*1.2;if(t<appear)return;const o=clamp((t-appear)/.25);
  const red=redFrom!=null&&d[2]<redFrac&&t>=redFrom+d[2]/redFrac*redD;
  h+=`<circle cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="${red?4.2:2.3}" fill="${red?C.redN:'#d9d4ca'}" opacity="${(red?1:.75*o).toFixed(2)}"/>`});
 return `<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="${300*s}" height="${700*s}" viewBox="0 0 300 700">${h}</svg>`}
function crosshair(cx,cy,r,t,t0,{c=C.red}={}){if(t<t0)return '';const k=E(t,t0,.4,eOut);const rr=r*lerp(1.8,1,k);
 return `<svg style="position:absolute;left:${cx-rr*1.6}px;top:${cy-rr*1.6}px;overflow:visible;opacity:${clamp((t-t0)/.15)}" width="${rr*3.2}" height="${rr*3.2}"><g transform="translate(${rr*1.6} ${rr*1.6})" stroke="${c}" stroke-width="4" fill="none"><circle r="${rr}"/><line x1="${-rr*1.5}" x2="${-rr*.4}" y1="0" y2="0"/><line x1="${rr*.4}" x2="${rr*1.5}" y1="0" y2="0"/><line y1="${-rr*1.5}" y2="${-rr*.4}" x1="0" x2="0"/><line y1="${rr*.4}" y2="${rr*1.5}" x1="0" x2="0"/></g></svg>`}
function wave(x,y,w,h,t,t0,{c=C.ink,n=48,seed=3,amp=1}={}){if(t<t0)return '';const r=rng(seed);let s='';
 for(let i=0;i<n;i++){const a=r();const v=(.15+.85*Math.abs(Math.sin(t*6.3+i*.9+a*6)))*a*amp;const hh=Math.max(4,h*v*clamp((t-t0)/.5));s+=`<rect x="${i*w/n}" y="${(h-hh)/2}" width="${w/n*.45}" height="${hh}" rx="2" fill="${c}"/>`}
 return `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${h}">${s}</svg>`}
function phone(x,y,w,h,inner,t,t0,{out=null}={}){if(t<t0)return '';return div(x,y,w,h,`${ent(t,t0,{dy:40,out})}border:12px solid #2b2b2e;border-radius:48px;background:#0f0f11;box-shadow:0 30px 80px rgba(0,0,0,.7);overflow:hidden`,inner)}
function papercut(src,x,y,w,t,t0,{rot=0,out=null,seed=1}={}){return clip(src,x,y,w,t,t0,{rot,seed,out,pad:10,amp:.8})}
function fact(text,x,y,t,t0,{w=900,size=34,out=null}={}){return rise(`<div style="border-left:6px solid ${C.red};padding:6px 0 2px 22px;font:400 ${size}px/1.45 SA;color:${C.ink};${SH}">${text}</div>`,x,y,t,t0,{w,out})}

/* ── realistic chat phone + interception HUD (hook and P10) ── */
const SEG=(typeof Intl!=='undefined'&&Intl.Segmenter)?new Intl.Segmenter('bn',{granularity:'grapheme'}):null;
const graphemes=s=>SEG?Array.from(SEG.segment(s),x=>x.segment):Array.from(s);
function chatPhone(t,{t0,tM,tA,x=330,y=236,w=420,h=640,msg='মা, বাবা বাসায় ফিরেছে'}){
 if(t<t0)return '';
 const kIn=E(t,t0,.55,eOut), sh=t>=tA?E(t,tA,.6,eIO):0;
 const px=x-175*sh, bob=Math.sin((t-t0)*1.3)*4;
 const rot=lerp(-7,-3,kIn)+4*sh;
 // typing in the composer before the message is sent
 const g=graphemes(msg), ty0=tM-1.5, nT=t<ty0?0:t>=tM?0:Math.ceil(g.length*clamp((t-ty0)/1.3));
 const typed=g.slice(0,nT).join(''), caret=(Math.floor(t*2.2)%2)?'|':'&nbsp;';
 const sent=t>=tM, read=t>=tM+.7;
 const tick=`<span style="font:700 17px 'DejaVu Sans',sans-serif;color:${read?'#53bdeb':'#8fa3ad'};margin-left:6px">✓✓</span>`;
 const bubbleIn=`<div style="align-self:flex-start;max-width:78%;background:#202c33;color:#e9edef;font:400 26px/1.35 SA;padding:12px 16px 8px;border-radius:4px 18px 18px 18px;box-shadow:0 1px 1px rgba(0,0,0,.4)">কোথায় তোমরা? সাবধানে থেকো<div style="text-align:right;font:400 15px 'DejaVu Sans',sans-serif;color:#8696a0;margin-top:2px">21:30</div></div>`;
 const k=sent?E(t,tM,.32,eBack):0;
 const red=t>=tA, flash=red?(Math.floor((t-tA)*4)%2?.6:1):0;
 const bubbleOut=sent?`<div style="align-self:flex-end;max-width:84%;background:#005c4b;color:#fff;font:400 30px/1.35 SA;padding:14px 18px 8px;border-radius:18px 4px 18px 18px;transform:scale(${(.6+.4*k).toFixed(3)});transform-origin:100% 0;opacity:${clamp((t-tM)/.15)};box-shadow:0 1px 1px rgba(0,0,0,.4)${red?`,0 0 0 4px rgba(224,71,59,${flash}),0 0 30px rgba(224,71,59,${.6*flash})`:''}">${msg}<div style="text-align:right;font:400 15px 'DejaVu Sans',sans-serif;color:#b6d6cf;margin-top:2px">21:47${tick}</div></div>`:'';
 const intercept=red?`<div style="align-self:flex-end;font:700 15px 'DejaVu Sans Mono',monospace;color:#ff5a4d;letter-spacing:.12em;opacity:${flash}">● INTERCEPTED</div>`:'';
 const scanY=red?clamp((t-tA)/.7)*h:-99;
 const wall=`background-color:#0b141a;background-image:radial-gradient(rgba(255,255,255,.035) 1.5px,transparent 1.6px),radial-gradient(rgba(255,255,255,.025) 1px,transparent 1.2px);background-size:34px 34px,22px 22px;background-position:0 0,11px 17px`;
 const status=`<div style="position:absolute;left:34px;top:14px;font:600 19px 'DejaVu Sans',sans-serif;color:#fff">21:47</div>
  <div style="position:absolute;right:30px;top:16px;display:flex;gap:7px;align-items:flex-end">${[6,9,12,15].map(hh=>`<i style="display:block;width:4px;height:${hh}px;background:#fff;border-radius:1px"></i>`).join('')}<i style="display:block;width:30px;height:14px;border:2px solid #fff;border-radius:4px;margin-left:6px;position:relative"><b style="position:absolute;left:2px;top:2px;bottom:2px;width:9px;background:#ff453a;border-radius:1px"></b></i></div>
  <div style="position:absolute;left:50%;top:10px;width:116px;height:32px;margin-left:-58px;background:#000;border-radius:20px"></div>`;
 const header=`<div style="position:absolute;left:0;right:0;top:50px;height:78px;background:#1f2c33;display:flex;align-items:center;gap:14px;padding:0 18px;box-shadow:0 2px 6px rgba(0,0,0,.35)">
  <span style="font:300 40px 'DejaVu Sans',sans-serif;color:#aebac1;margin-top:-6px">‹</span>
  <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#7d5a50,#3e2c28);display:flex;align-items:center;justify-content:center;font:400 26px SA;color:#fff">মা</div>
  <div><div style="font:400 28px/1.1 SA;color:#e9edef">মা</div><div style="font:400 17px SA;color:#8696a0">${t>=ty0&&!sent?'টাইপ করছে…':'অনলাইন'}</div></div></div>`;
 const body=`<div style="position:absolute;left:0;right:0;top:128px;bottom:84px;padding:20px 16px;display:flex;flex-direction:column;gap:14px;justify-content:flex-end">
  <div style="align-self:center;background:#182229;color:#8696a0;font:400 17px SA;padding:5px 14px;border-radius:8px">আজ</div>${bubbleIn}${bubbleOut}${intercept}</div>`;
 const composer=`<div style="position:absolute;left:12px;right:12px;bottom:16px;height:58px;display:flex;gap:10px;align-items:center">
  <div style="flex:1;height:58px;border-radius:29px;background:#2a3942;display:flex;align-items:center;padding:0 20px;font:400 25px SA;color:${typed?'#e9edef':'#8696a0'};overflow:hidden;white-space:nowrap">${typed?typed+caret:'মেসেজ'}</div>
  <div style="width:58px;height:58px;border-radius:50%;background:#00a884;display:flex;align-items:center;justify-content:center;font:700 24px 'DejaVu Sans',sans-serif;color:#fff">➤</div></div>`;
 const scan=red&&scanY<h?`<div style="position:absolute;left:0;right:0;top:${scanY-90}px;height:90px;background:linear-gradient(180deg,transparent,rgba(224,71,59,.35));border-bottom:3px solid #ff5a4d"></div>`:'';
 const tint=red?`<div style="position:absolute;inset:0;background:rgba(160,20,15,${.12*flash})"></div>`:'';
 const screen=`<div style="position:absolute;inset:11px;border-radius:50px;overflow:hidden;${wall}">${status}${header}${body}${composer}${scan}${tint}
  <div style="position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,255,255,.09) 0%,rgba(255,255,255,0) 32%);pointer-events:none"></div></div>`;
 const phoneHtml=`<div style="position:absolute;left:${px.toFixed(1)}px;top:${(y+bob+50*(1-kIn)).toFixed(1)}px;width:${w}px;height:${h}px;opacity:${kIn};transform:perspective(1400px) rotateY(${rot.toFixed(2)}deg) rotateZ(${(-1.2+1.2*sh).toFixed(2)}deg);border-radius:60px;background:linear-gradient(145deg,#4a4a50 0%,#1b1b1e 35%,#2c2c31 70%,#5a5a60 100%);box-shadow:0 40px 90px rgba(0,0,0,.75),0 0 0 2px #0c0c0d inset,0 0 0 1px rgba(255,255,255,.12)${red?`,0 0 60px rgba(224,71,59,${.35*flash})`:''}">${screen}</div>`;
 // interception HUD on the right
 let hud='';
 if(red){const kh=E(t,tA+.15,.45,eOut);const ln=(s,i,c='#e9e3d9')=>t>=tA+.35+i*.18?`<div style="font:700 22px/1.6 'DejaVu Sans Mono',monospace;color:${c};opacity:${clamp((t-tA-.35-i*.18)/.12)}">${s}</div>`:'';
  hud=`<div style="position:absolute;left:${(610+40*(1-kh)).toFixed(1)}px;top:330px;width:350px;opacity:${kh};background:rgba(12,8,8,.86);border:2px solid #c3261f;box-shadow:0 0 40px rgba(195,38,31,.35);padding:20px 22px">
   <div style="display:flex;align-items:center;gap:12px;font:700 30px 'DejaVu Sans',sans-serif;color:#ff5a4d;letter-spacing:.08em;opacity:${flash}"><i style="display:block;width:16px;height:16px;border-radius:50%;background:#ff3b30;box-shadow:0 0 14px #ff3b30"></i>ALERT</div>
   <div style="font:700 26px 'DejaVu Sans',sans-serif;color:#fff;margin:8px 0 14px;letter-spacing:.04em">WHERE'S DADDY?</div>
   <div style="height:2px;background:rgba(195,38,31,.6);margin-bottom:10px"></div>
   ${ln('KEYWORD  <span style="font:400 26px SA;color:#ff5a4d">“বাবা ফিরেছে”</span>',0)}${ln('TARGET   ████-07',1)}${ln('STATUS   AT HOME',2,'#ff5a4d')}${ln('ACTION   STRIKE',3,'#ff5a4d')}</div>`}
 return phoneHtml+hud;
}
