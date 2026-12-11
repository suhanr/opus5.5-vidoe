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
