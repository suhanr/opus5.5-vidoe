/* NAZA: helpers (adapted from Rokeya lib). */
const C={bg:'#0a0a0b',ink:'#ece7df',mute:'#9a958c',red:'#c3261f',redN:'#e0473b',paper:'#efe9df',dim:'rgba(10,10,11,.6)',navy:'#0a0a0b',char:'#0a0a0b',gold:'#c9a24a',redP:'#9e2a20',muteP:'#5b5546'};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const eOut=k=>1-Math.pow(1-k,3);
const eIO=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eBack=k=>{const c=1.5;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
function E(t,t0,d=.45,f=eOut){return f(clamp((t-t0)/d))}
function seg(t,a,b){return clamp((t-a)/(b-a))}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}}
const TORN={};
function torn(seed,amp=1.1){if(TORN[seed+'_'+amp])return TORN[seed+'_'+amp];const r=rng(seed),p=[],n=26;
 for(let i=0;i<=n;i++)p.push([i/n*100,r()*amp*2]);
 for(let i=1;i<=n;i++)p.push([100-r()*amp,i/n*100]);
 for(let i=n-1;i>=0;i--)p.push([i/n*100,100-r()*amp*2]);
 for(let i=n-1;i>0;i--)p.push([r()*amp,i/n*100]);
 return TORN[seed+'_'+amp]='polygon('+p.map(([x,y])=>x.toFixed(2)+'% '+y.toFixed(2)+'%').join(',')+')'}

/* word clock */
const nz=w=>w.normalize('NFD').replace(/\u09BC/g,'');const WD=window.WD;WD.forEach(x=>x[0]=nz(x[0]));
function T(p,w,n=0){w=nz(w);let c=0;for(const x of WD){if(x[1]===p&&x[0].includes(w)){if(c===n)return x[2];c++}}throw new Error('word not found p'+p+' '+w+' '+n)}
function TE(p,w,n=0){w=nz(w);let c=0;for(const x of WD){if(x[1]===p&&x[0].includes(w)){if(c===n)return x[3];c++}}throw new Error('word not found p'+p+' '+w)}

/* entrance: returns style string for an element entering at t0 */
function ent(t,t0,{d=.34,dy=40,dx=0,s0=.94,rot=0,out=null,od=.22}={}){
 const k=E(t,t0,d,eBack);let o=clamp((t-t0)/(d*.4));
 if(out!=null){const q=E(t,out,od,eIO);o*=1-q;}
 return `opacity:${o.toFixed(3)};transform:translate(${(dx*(1-k)).toFixed(1)}px,${(dy*(1-k)).toFixed(1)}px) scale(${lerp(s0,1,k).toFixed(4)}) rotate(${rot}deg);`}
function vis(t,t0,out){return t>=t0&&(out==null||t<out+.4)}

/* primitives */
function div(x,y,w,h,style,inner=''){return `<div style="position:absolute;left:${x}px;top:${y}px;${w!=null?`width:${w}px;`:''}${h!=null?`height:${h}px;`:''}${style}">${inner}</div>`}
function clip(src,x,y,w,t,t0,{rot=0,seed=1,out=null,pad=12,shadow=true,amp=1.1,dy=44,over=''}={}){
 if(!vis(t,t0,out))return '';
 return div(x,y,w,null,`background:${C.paper};padding:${pad}px;clip-path:${torn(seed,amp)};${shadow?'filter:drop-shadow(0 14px 22px rgba(0,0,0,.45));':''}${ent(t,t0,{dy,rot,out})}`,
 `<div style="position:relative"><img src="${src}" style="display:block;width:100%;filter:contrast(1.06) saturate(.8)">${over}</div>`)}
function photo(src,x,y,w,h,t,t0,{rot=0,out=null,filter='',pos='50% 50%',pad=14,tape=false,s0=.92,dy=46,over='',kb=.07,mk=[]}={}){
 if(!vis(t,t0,out))return '';
 const tp=tape?`<div style="position:absolute;left:${w/2-70}px;top:-18px;width:140px;height:40px;background:rgba(232,220,190,.8);transform:rotate(${-rot*1.6-3}deg)"></div>`:'';
 /* marks in image fractions -> fractions of the visible (object-fit:cover) box */
 let ov=over;if(mk.length&&typeof IMG!=='undefined'&&IMG[src]){const [IW,IH]=IMG[src],iw=w-2*pad,ih=h-2*pad,sc=Math.max(iw/IW,ih/IH),DW=IW*sc,DH=IH*sc;
  const [px,py]=pos.split(' ').map(v=>parseFloat(v)/100),ox=(iw-DW)*px,oy=(ih-DH)*py;
  const cv=f=>[(ox+f[0]*DW)/iw,(oy+f[1]*DH)/ih,(ox+f[2]*DW)/iw,(oy+f[3]*DH)/ih];
  for(const [ty,f,tm,o] of mk)ov+=(ty==='ring'?ringBox:hlBox)(cv(f),t,tm,o||{})}
 return div(x,y,w,h,`background:#f4efe3;padding:${pad}px;box-shadow:0 20px 44px rgba(0,0,0,.5);${ent(t,t0,{dy,rot,out,s0})}`,
 `<div style="width:100%;height:100%;overflow:hidden;position:relative"><div style="position:absolute;inset:0;transform:scale(${(1+kb*clamp((t-t0)/9)).toFixed(4)});transform-origin:${pos}"><img src="${src}" style="display:block;width:100%;height:100%;object-fit:cover;object-position:${pos};filter:${filter}">${ov}</div></div>${tp}`)}
function kin(text,x,y,size,color,t,t0,{w=null,align='left',font='LP',out=null,rot=0,pop=true,lh=1.05,ls=0,weight=400,shadow=''}={}){
 if(!vis(t,t0,out))return '';
 const k=E(t,t0,.22);const s=pop?lerp(1.12,1,k):1;let o=t>=t0?1:0;
 if(out!=null)o*=1-E(t,out,.25,eIO);
 return div(x,y,w,null,`font-family:${font};font-size:${size}px;color:${color};line-height:${lh};letter-spacing:${ls}px;font-weight:${weight};text-align:${align};white-space:${w?'normal':'nowrap'};opacity:${o};transform:scale(${s.toFixed(4)}) rotate(${rot}deg);transform-origin:${align==='center'?'50%':align==='right'?'100%':'0%'} 60%;${shadow}`,text)}
function stamp(text,x,y,size,t,t0,{rot=-8,color=C.red,out=null,blend='normal',bw=7}={}){
 if(!vis(t,t0,out))return '';
 const k=E(t,t0,.16,eOut);let o=t>=t0?clamp((t-t0)/.06):0;if(out!=null)o*=1-E(t,out,.25,eIO);
 return div(x,y,null,null,`font:400 ${size}px LP;color:${color};border:${bw}px solid ${color};padding:${size*.16}px ${size*.3}px ${size*.04}px;opacity:${o*.94};transform:rotate(${rot}deg) scale(${lerp(1.7,1,k).toFixed(3)});mix-blend-mode:${blend};white-space:nowrap`,text)}
function uline(x,y,w,t,t0,{d=.45,color=C.red,th=6,out=null}={}){
 if(!vis(t,t0,out))return '';const k=E(t,t0,d,eIO);let o=1;if(out!=null)o=1-E(t,out,.25);
 return div(x,y,w*k,th,`background:${color};opacity:${o};border-radius:${th/2}px`)}
function ring(x,y,w,h,t,t0,{d=.5,color=C.red,th=6,out=null,rot=-4}={}){
 if(!vis(t,t0,out))return '';const k=E(t,t0,d,eIO);let o=1;if(out!=null)o=1-E(t,out,.25);
 const rx=w/2-th,ry=h/2-th,cx=w/2,cy=h/2;
 const d2=`M${cx-rx} ${cy} a${rx} ${ry} 0 1 1 ${2*rx} 0 a${rx} ${ry} 0 1 1 ${-2*rx} 0`;
 return div(x,y,w,h,`opacity:${o};transform:rotate(${rot}deg)`,`<svg width="${w}" height="${h}" style="overflow:visible"><path d="${d2}" pathLength="1" fill="none" stroke="${color}" stroke-width="${th}" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="${(1-k).toFixed(3)}"/></svg>`)}
function strike(x,y,w,t,t0,o={}){return uline(x,y,w,t,t0,{th:8,...o})}
function label(text,x,y,t,t0,{bg=C.red,color='#fff',size=26,out=null,font='SA',pad='7px 16px 4px'}={}){
 if(!vis(t,t0,out))return '';
 return div(x,y,null,null,`background:${bg};color:${color};font:400 ${size}px ${font};padding:${pad};white-space:nowrap;${ent(t,t0,{dy:12,out,d:.3})}`,text)}
function src(text,x,y,t,t0,{color=null,out=null,size=21,w=null}={}){
 if(!vis(t,t0,out))return '';
 return div(x,y,w,null,`font:400 ${size}px SA;color:${color||'inherit'};opacity:.85;white-space:${w?'normal':'nowrap'};line-height:1.4;${ent(t,t0,{dy:8,out,d:.3})}`,text)}
function panel(x,y,w,h,t,t0,{rot=0,seed=3,bg=C.paper,out=null,amp=.7,shadow=true,inner='',dy=30,pad=0,style=''}={}){
 if(!vis(t,t0,out))return '';
 return div(x,y,w,h,`background:${bg};padding:${pad}px;clip-path:${torn(seed,amp)};${shadow?'filter:drop-shadow(0 16px 26px rgba(0,0,0,.4));':''}${ent(t,t0,{dy,rot,out})}${style}`,inner)}
function svgEl(x,y,w,h,t,t0,inner,{out=null,dy=20,rot=0,vb=null,s0=1}={}){
 if(!vis(t,t0,out))return '';
 return div(x,y,w,h,ent(t,t0,{dy,out,rot,s0}),`<svg width="${w}" height="${h}" viewBox="${vb||`0 0 ${w} ${h}`}" style="overflow:visible">${inner}</svg>`)}
/* letterpress page: lines array of {txt, hl?}; returns html */
function lpPage(lines,{size=30,lh=1.62,color=C.ink,blurFrom=null}={}){
 return lines.map((l,i)=>`<div style="font:400 ${size}px SA;line-height:${lh};color:${color};${l.blur?'filter:blur(2.6px);opacity:.55;':''}${l.st||''}">${l.txt}</div>`).join('')}

/* silhouettes (flat paper cut) */
const SIL={
 woman:(c)=>`<path fill="${c}" d="M50 0c16 0 26 13 26 29 0 12-6 21-14 26 22 6 34 24 38 52l8 93H-8l8-93c4-28 16-46 38-52-8-5-14-14-14-26C24 13 34 0 50 0z"/>`,
 burqa:(c)=>`<path fill="${c}" d="M50 0c18 0 30 14 30 32v10c14 10 22 30 26 60l14 98H-20l14-98c4-30 12-50 26-60V32C20 14 32 0 50 0z"/><rect x="34" y="26" width="32" height="7" rx="3" fill="rgba(0,0,0,.35)"/>`,
 head:(c)=>`<path fill="${c}" d="M60 0c30 0 50 24 50 56 0 22-10 40-26 50v22c34 8 56 30 60 62H-24c4-32 26-54 60-62v-22C20 96 10 78 10 56 10 24 30 0 60 0z"/>`,
 scale:(c,tilt=0)=>`<g stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"><line x1="150" y1="40" x2="150" y2="300"/><line x1="90" y1="300" x2="210" y2="300"/><g transform="rotate(${tilt} 150 60)"><line x1="20" y1="60" x2="280" y2="60"/><line x1="20" y1="60" x2="0" y2="150"/><line x1="20" y1="60" x2="40" y2="150"/><line x1="280" y1="60" x2="260" y2="150"/><line x1="280" y1="60" x2="300" y2="150"/><path d="M-10 150 Q20 185 50 150Z" fill="${c}"/><path d="M250 150 Q280 185 310 150Z" fill="${c}"/></g><circle cx="150" cy="36" r="12" fill="${c}"/></g>`,
 cage:(c,n=7,w=300,h=380)=>{let s=`<g stroke="${c}" stroke-width="9" fill="none"><rect x="0" y="0" width="${w}" height="${h}" rx="6"/>`;for(let i=1;i<n;i++)s+=`<line x1="${i*w/n}" y1="0" x2="${i*w/n}" y2="${h}"/>`;return s+`<line x1="0" y1="${h*.33}" x2="${w}" y2="${h*.33}"/></g>`},
 student:(c,p)=>`<g><path d="M60 8 C40 8 30 24 32 42 C24 60 20 86 18 104 L102 104 C100 86 96 60 88 42 C90 24 80 8 60 8Z" fill="${c}"/><circle cx="60" cy="36" r="15" fill="${p}"/><path d="M42 70 Q60 82 78 70 L80 104 L40 104Z" fill="${p}" opacity=".18"/><rect x="0" y="102" width="120" height="10" rx="2" fill="${c}"/><rect x="10" y="112" width="8" height="38" fill="${c}"/><rect x="102" y="112" width="8" height="38" fill="${c}"/><path d="M34 100 L60 92 L86 100 L86 104 L60 97 L34 104Z" fill="${p}"/><path d="M60 92 L60 97" stroke="${c}" stroke-width="2"/></g>`,
 chair:(c)=>`<g fill="${c}"><rect x="10" y="0" width="12" height="110"/><rect x="10" y="60" width="70" height="12"/><rect x="68" y="60" width="12" height="60"/><rect x="10" y="20" width="12" height="100"/><rect x="10" y="6" width="12" height="60"/></g>`,
 book:(c,open=1)=>`<g fill="${c}"><path d="M150 30 Q90 0 0 20 V200 Q90 180 150 210Z"/><path d="M150 30 Q210 0 300 20 V200 Q210 180 150 210Z" opacity="${.85}"/></g>`,
 candle:(c,f)=>`<g><rect x="40" y="70" width="30" height="110" fill="${c}"/><path d="M55 ${10+f*4} C40 40 45 60 55 66 C65 60 70 40 55 ${10+f*4}Z" fill="#f0c060"/></g>`,
 puthi:(c)=>`<g fill="${c}"><rect x="0" y="0" width="220" height="34" rx="6"/><rect x="10" y="38" width="210" height="30" rx="6"/><rect x="-6" y="72" width="226" height="34" rx="6"/></g>`,
 phone:(c)=>`<rect x="0" y="0" width="260" height="500" rx="36" fill="${c}"/><rect x="16" y="40" width="228" height="420" rx="10" fill="#0a0f1f"/>`,
 hat:(c)=>`<g fill="${c}"><ellipse cx="90" cy="70" rx="90" ry="20"/><path d="M40 70 Q40 10 90 10 Q140 10 140 70Z"/><path d="M120 30 q30 -30 50 -10 q-20 0 -40 20z"/></g>`,
 curtain:(c,ph)=>{let s='';for(let i=0;i<6;i++){const off=Math.sin(ph+i*.7)*10;s+=`<path fill="${c}" opacity="${.75+.04*i}" d="M${i*40} 0 h40 v380 q-20 ${off} -40 0z"/>`}return s+`<rect x="-10" y="-14" width="260" height="14" fill="${c}"/>`},
 pen:(c)=>`<g transform="rotate(35)"><rect x="0" y="0" width="16" height="150" rx="4" fill="${c}"/><path d="M0 150 L8 180 L16 150Z" fill="${c}"/></g>`,
 whip:(c)=>`<path d="M0 0 Q120 -60 260 40" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-14" y="-10" width="40" height="18" rx="6" fill="${c}"/>`,
 gavel:(c)=>`<g fill="${c}"><rect x="0" y="40" width="160" height="22" rx="8" transform="rotate(-30 80 50)"/><rect x="100" y="-10" width="50" height="110" rx="10" transform="rotate(-30 80 50)"/></g>`,
 scissors:(c)=>`<g stroke="${c}" stroke-width="8" fill="none"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="80" r="18"/><line x1="34" y1="30" x2="160" y2="70"/><line x1="34" y1="70" x2="160" y2="30"/></g>`,
 cart:(c)=>`<g fill="${c}"><rect x="40" y="0" width="200" height="140" rx="14"/><circle cx="90" cy="160" r="32" fill="none" stroke="${c}" stroke-width="10"/><circle cx="200" cy="160" r="32" fill="none" stroke="${c}" stroke-width="10"/><path d="M0 120 L40 100 L40 130Z"/></g>`,
 mask:(c)=>`<path fill="${c}" d="M0 30 Q90 -20 180 30 Q170 120 90 130 Q10 120 0 30Z"/><ellipse cx="55" cy="55" rx="20" ry="11" fill="rgba(0,0,0,.6)"/><ellipse cx="125" cy="55" rx="20" ry="11" fill="rgba(0,0,0,.6)"/>`,
 box:(c,lid=0)=>`<g fill="${c}"><rect x="0" y="40" width="260" height="170"/><rect x="-10" y="${20-lid}" width="280" height="30" transform="rotate(${-lid} 0 40)"/></g>`,
 podium:(c)=>`<g fill="${c}"><path d="M30 150 h160 l-20 160 h-120z"/><rect x="20" y="130" width="180" height="24"/><line x1="140" y1="130" x2="170" y2="60" stroke="${c}" stroke-width="6"/><circle cx="172" cy="56" r="10"/></g>`,
};

/* ── marks that belong to what they mark ── */
/* inside a photo/clip: box in image fractions [x0,y0,x1,y1] */
function hlBox(f,t,t0,{color='rgba(229,90,74,.42)',d=.55}={}){if(t<t0)return '';const k=E(t,t0,d,eIO);
 return `<div style="position:absolute;left:${f[0]*100}%;top:${f[1]*100}%;width:${(f[2]-f[0])*100*k}%;height:${(f[3]-f[1])*100}%;background:${color};mix-blend-mode:multiply"></div>`}
function ringBox(f,t,t0,{color=C.red,th=6,d=.45}={}){if(t<t0)return '';const k=E(t,t0,d,eIO);
 return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;left:${f[0]*100}%;top:${f[1]*100}%;width:${(f[2]-f[0])*100}%;height:${(f[3]-f[1])*100}%;overflow:visible"><ellipse cx="50" cy="50" rx="50" ry="50" pathLength="1" fill="none" stroke="${color}" stroke-width="${th}" vector-effect="non-scaling-stroke" stroke-dasharray="1 1" stroke-dashoffset="${(1-k).toFixed(3)}" transform="rotate(-90 50 50)"/></svg>`}
/* inline text marks: highlighter / underline / strike, drawn on the words themselves (multi-line safe) */
function mk(text,t,t0,{type='hl',color=null,d=.5,name=null,th=null}={}){
 const k=t<t0?0:E(t,t0,d,eIO);const c=color||(type==='hl'?'rgba(229,90,74,.38)':C.red);
 const pos=type==='hl'?'0 88%':type==='ul'?'0 96%':'0 56%';const h=type==='hl'?'48%':`${th||(type==='ul'?6:7)}px`;
 return `<span ${name?`data-a="${name}"`:''} style="background-image:linear-gradient(${c},${c});background-repeat:no-repeat;background-position:${pos};background-size:${(k*100).toFixed(1)}% ${h};-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 2px">${text}</span>`}
/* anchors: any element with data-a="name" is measured once (settled, no camera) and marks can use its box */
const ANCH={};
function AR(n){return ANCH[n]||null}
function ringA(n,t,t0,{pad=14,color=C.red,th=6,d=.45,rot=-3,out=null}={}){const r=AR(n);if(!r)return '';
 return ring(r.x-pad,r.y-pad,r.w+2*pad,r.h+2*pad,t,t0,{color,th,d,rot,out})}
function boxA(n,t,t0,{pad=10,color=C.red,th=6,d=.4,out=null}={}){const r=AR(n);if(!r||!vis(t,t0,out))return '';const k=E(t,t0,d,eOut);
 let o=1;if(out!=null)o=1-E(t,out,.25);
 return div(r.x-pad,r.y-pad,r.w+2*pad,r.h+2*pad,`border:${th}px solid ${color};opacity:${o*clamp((t-t0)/.12)};transform:scale(${lerp(1.15,1,k).toFixed(3)})`)}
