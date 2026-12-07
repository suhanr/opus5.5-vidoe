/* অস্তিত্ব: shared helpers for the frame renderer.
   Every scene builds a fresh SVG string for time t (seconds on the final timeline). */
const W=1080,H=1350,FPS=30;
let UID=0;const nid=p=>p+'_'+(UID++);

/* ---------- colour worlds (see style research) ---------- */
const PAL={
 A:{bg0:'#0b0e13',bg1:'#18202b',lamp:'#ffb24a',lampSoft:'#ff9a3c',ink:'#f4ead8',accent:'#d7263d',legacy:'#f2a93b',
    skin:'#b47a54',skinSh:'#5e3524',skinHi:'#f0b384',shirt:'#4f6476',shirtSh:'#141c24',shirtHi:'#c7a67f'},
 B:{bg0:'#efe4cc',bg1:'#d9c7a3',ink:'#3b2a1c',accent:'#b3261e',legacy:'#d99a1e',mut:'#5a4630'},
 K:{bg0:'#0a0f15',bg1:'#17222e',slate:'#3d5468',slate2:'#5f7a90',ink:'#dfe6ee',mut:'#8ea2b4',accent:'#e0323b',cold:'#9fb8cc'},
 C:{sky0:'#ffcf7a',sky1:'#f2894a',sky2:'#a8466a',sky3:'#2c2f5c',rim:'#ffd08a',sil:'#1b1624',ink:'#fff3df',accent:'#e0323b',legacy:'#ffc145'}
};

/* ---------- maths ---------- */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eo=k=>1-Math.pow(1-k,3);
const ei=k=>k*k*k;
const back=k=>{const c=1.70158;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* ---------- word clock: T(p,i) = when word i of paragraph p starts ---------- */
const PW={};WF.words.forEach(w=>{(PW[w.p]=PW[w.p]||[]).push(w)});
const T=(p,i)=>PW[p][i].s;
const TE=(p,i)=>PW[p][i].e;

/* ---------- svg defs ---------- */
const lg=(d,st,x1=0,y1=0,x2=1,y2=0,u)=>{const i=nid('g');d.push(`<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${u?' gradientUnits="userSpaceOnUse"':''}>${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);return `url(#${i})`};
const rg=(d,st,cx=.5,cy=.5,r=.5,u)=>{const i=nid('r');d.push(`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}"${u?' gradientUnits="userSpaceOnUse"':''}>${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);return `url(#${i})`};
const blurF=(d,sd)=>{const i=nid('b');d.push(`<filter id="${i}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${sd}"/></filter>`);return `url(#${i})`};
const sepiaF=d=>{const i=nid('sp');d.push(`<filter id="${i}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".39 .77 .19 0 .02  .35 .69 .17 0 0  .27 .53 .13 0 -.02  0 0 0 1 0"/></filter>`);return `url(#${i})`};
const greyF=(d,k=1)=>{const i=nid('gy');const s=1-k;d.push(`<filter id="${i}" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="${s}"/></filter>`);return `url(#${i})`};
const clip=(d,inner)=>{const i=nid('c');d.push(`<clipPath id="${i}">${inner}</clipPath>`);return `url(#${i})`};

/* ---------- text ---------- */
const CV=document.createElement('canvas').getContext('2d');
const FONTS={H:'H',B:'B',Q:'Q'};
function mw(s,font,size){CV.font=`${size}px ${FONTS[font]||font}`;return CV.measureText(s).width;}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const txt=(x,y,s,font,size,fill,anchor='middle',extra='')=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
/* fit: shrink a size so text stays inside maxW */
const fit=(s,font,size,maxW=940)=>{const w=mw(s,font,size);return w>maxW?Math.floor(size*maxW/w):size};

/* kinetic line: words appear exactly when spoken.
   ws: [[text, t0], ...]  style: rise | pop | ink (write-on) | slam */
function kline(t,ws,{x=540,y,font='H',size=80,fill='#fff',style='rise',maxW=940,shadow=true,out=null,outDur=.35,anchor='middle',colors}={}){
 if(location.hash==='#notext')return '';
 const full=ws.map(w=>w[0]).join(' ');
 size=fit(full,font,size,maxW);
 const sp=mw(' ',font,size);
 const wds=ws.map(w=>mw(w[0],font,size));
 const tot=wds.reduce((a,b)=>a+b,0)+sp*(ws.length-1);
 let cx=anchor==='middle'?x-tot/2:anchor==='end'?x-tot:x;
 let o='';
 const fo=out!=null?1-seg(t,out,out+outDur):1;
 ws.forEach(([s,t0],i)=>{
  const k=seg(t,t0-1/30,t0+.22);
  if(k>0&&fo>0){
   let tr='',op=eo(k)*fo;
   if(style==='rise')tr=`translate(0 ${(1-eo(k))*22})`;
   else if(style==='pop'){const sc=lerp(.6,1,back(k));tr=`translate(${cx+wds[i]/2} ${y-size*.35}) scale(${sc}) translate(${-(cx+wds[i]/2)} ${-(y-size*.35)})`;}
   else if(style==='slam'){const sc=lerp(1.5,1,eo(seg(t,t0-1/30,t0+.12)));op=fo*clamp(k*3);tr=`translate(${cx+wds[i]/2} ${y-size*.35}) scale(${sc}) translate(${-(cx+wds[i]/2)} ${-(y-size*.35)})`;}
   const f=colors&&colors[i]?colors[i]:fill;
   const sh=shadow?`<text x="${cx}" y="${y+3}" font-family="${font}" font-size="${size}" fill="#000" opacity=".45" text-anchor="start">${esc(s)}</text>`:'';
   if(style==='ink'){
    const cid=nid('k');o+=`<clipPath id="${cid}"><rect x="${cx-4}" y="${y-size*1.3}" width="${(wds[i]+8)*eo(seg(t,t0-1/30,t0+.35))}" height="${size*1.8}"/></clipPath><g clip-path="url(#${cid})">${sh}${txt(cx,y,s,font,size,f,'start')}</g>`;
   } else o+=`<g transform="${tr}" opacity="${op.toFixed(3)}">${sh}${txt(cx,y,s,font,size,f,'start')}</g>`;
  }
  cx+=wds[i]+sp;
 });
 return o;
}
/* whole phrase at one time */
const kp=(t,s,t0,o)=>kline(t,[[s,t0]],o);

/* ---------- camera ---------- */
const cam=(body,s=1,cx=540,cy=675,dx=0,dy=0,rot=0)=>`<g transform="translate(${cx+dx} ${cy+dy}) rotate(${rot}) scale(${s}) translate(${-cx} ${-cy})">${body}</g>`;

/* ---------- finishing layers ---------- */
function grain(t,amt=.11){
 const f=Math.floor(t*FPS/4), ox=Math.floor(rnd(f)*256), oy=Math.floor(rnd(f+.5)*256);
 return `<rect width="${W}" height="${H}" fill="url(#grainPat)" opacity="${amt*2.2}" style="mix-blend-mode:overlay" transform="translate(${-ox} ${-oy})" x="0" y="0"/>`;
}
const GRAIN_DEF=`<pattern id="grainPat" width="256" height="256" patternUnits="userSpaceOnUse"><image href="grain.png" width="256" height="256"/></pattern>`;
const vign=(d,a=.55,r=.78)=>`<rect width="${W}" height="${H}" fill="${rg(d,[[.5,'#000',0],[1,'#000',a]],.5,.48,r)}"/>`;
const WATERMARK=op=>txt(52,74,'সোহানুর রহমান','B',30,'#ffffff',`start`,`opacity="${op}"`);

/* ---------- reusable objects ---------- */
const B_=(d,o)=>CH.bust(d,o), BH=(d,o)=>CH.backHead(d,o), WH=(d,o)=>CH.writingHand(d,o);
const CAST=[
 {sex:'m',age:'old',head:'tupi',beard:true,cloth:'#e3dccd',clothSh:'#5a554c',skin:'#a8714d',skinSh:'#4e2a1a',turn:-.2},
 {sex:'f',age:'young',head:'ghomta',cloth:'#8e2f3a',clothSh:'#2e0e13',border:'#d9a441',nakful:true,skin:'#b98058',turn:.15},
 {sex:'m',age:'young',head:'none',gamcha:'#9b3b2f',cloth:'#cfc3ad',clothSh:'#433b30',skin:'#9e6440',skinSh:'#45251a',turn:.1},
 {sex:'f',age:'old',head:'ghomta',cloth:'#e9e3d6',clothSh:'#6d675d',border:'#6f8a74',skin:'#a46c48',eyes:'down',turn:-.1},
 {sex:'m',age:'old',head:'none',beard:true,cloth:'#9aa3a6',clothSh:'#2c3133',skin:'#b07650',turn:.2},
 {sex:'f',age:'young',head:'ghomta',cloth:'#2f5d50',clothSh:'#0f2119',border:'#d9a441',skin:'#a86f4a',turn:-.15},
 {sex:'m',age:'young',head:'tupi',cloth:'#ddd3c1',clothSh:'#4a4740',skin:'#9a5f3e',turn:-.05},
 {sex:'f',age:'old',head:'ghomta',cloth:'#6d6a5f',clothSh:'#22211d',border:'#a8854a',skin:'#b27a55',eyes:'down',turn:.1},
];
/* parents (colour, alive) and the narrator */
const MOTHER={sex:'f',age:'young',head:'ghomta',cloth:'#a2452f',clothSh:'#3e140c',border:'#e0b04a',skin:'#b98058',turn:.1,mood:'smile'};
const FATHER={sex:'m',age:'young',head:'none',beard:false,cloth:'#c9d3d8',clothSh:'#46535c',skin:'#a8704a',turn:-.1};
const ME={sex:'m',age:'young',head:'none',cloth:'#4f6476',clothSh:'#141c24',skin:'#b47a54',skinSh:'#5e3524',skinHi:'#f0b384',hair:'#141210'};

function paperBg(d,P=PAL.B){
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,P.bg0],[1,P.bg1]],0,0,0,1)}"/>`;
 g+=`<rect width="${W}" height="${H}" fill="${rg(d,[[0,'#fff6e0',.35],[1,'#7a5a36',.0]],.5,.4,.7)}"/>`;
 g+=`<g stroke="#a88d63" stroke-opacity=".13" stroke-width="2">${[...Array(18)].map((_,i)=>`<line x1="0" y1="${i*78+30}" x2="${W}" y2="${i*78+34}"/>`).join('')}</g>`;
 return g+`<rect width="${W}" height="${H}" fill="${rg(d,[[.55,'#5a3e20',0],[1,'#5a3e20',.38]],.5,.5,.78)}"/>`;
}
const studioBg=(d,w,h)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${rg(d,[[0,'#c9b89a'],[1,'#5e4c38']],.5,.35,.7)}"/>`;
/* old photo card. wearK 0..1 eats the picture from the top. */
function photo(d,{x,y,w,h,rot=0,content='',caption,capFont='Q',capCol='#5a4630',sepia=true,wear=0,tape=false,corners=false,op=1,scale=1,frameCol='#f6efdf'}){
 const ic=clip(d,`<rect x="${-w/2+12}" y="${-h/2+12}" width="${w-24}" height="${h-(caption!=null?60:24)}"/>`);
 let g=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})" opacity="${op}"><rect x="${-w/2+6}" y="${-h/2+10}" width="${w}" height="${h}" fill="#000" opacity=".25"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${frameCol}"/>`;
 g+=`<g clip-path="${ic}"><g ${sepia?`filter="${sepiaF(d)}"`:''}>${content}</g>`;
 if(wear>0)g+=`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${lg(d,[[0,'#efe4cc',clamp(wear*1.3)],[clamp(wear),'#efe4cc',clamp(wear*1.1)],[clamp(wear+.25),'#efe4cc',0]],0,0,0,1)}"/>`;
 g+=`</g>`;
 if(caption!=null)g+=txt(0,h/2-16,caption,capFont,Math.round(Math.min(40,w*.13)),capCol);
 if(tape)g+=`<rect x="${-w*.18}" y="${-h/2-14}" width="${w*.36}" height="30" fill="#e7d9a8" opacity=".8" transform="rotate(-4)"/>`;
 if(corners)g+=`<path d="M${-w/2-4} ${-h/2+26} L${-w/2-4} ${-h/2-4} L${-w/2+26} ${-h/2-4}Z M${w/2+4} ${-h/2+26} L${w/2+4} ${-h/2-4} L${w/2-26} ${-h/2-4}Z M${-w/2-4} ${h/2-26} L${-w/2-4} ${h/2+4} L${-w/2+26} ${h/2+4}Z M${w/2+4} ${h/2-26} L${w/2+4} ${h/2+4} L${w/2-26} ${h/2+4}Z" fill="#2e2117"/>`;
 return g+`</g>`;
}
/* portrait inside a photo: bust centred, scaled to card width */
const portrait=(d,c,w,h,extra={})=>studioBg(d,w,h)+B_(d,{...c,x:0,y:-h*.06,s:w/430,...extra});

/* empty frame outline (the recurring motif) */
function frameMotif(d,{x,y,w=150,h=190,col='#8ea2b4',op=1,fill=null,q=true,qCol,rot=0,glow=0}){
 let g=`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}">`;
 if(glow>0)g+=`<rect x="${-w/2-30}" y="${-h/2-30}" width="${w+60}" height="${h+60}" fill="${rg(d,[[0,'#ffc145',.5*glow],[1,'#ffc145',0]])}"/>`;
 g+=`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="4" fill="${fill||'none'}" stroke="${col}" stroke-width="5"/><rect x="${-w/2+12}" y="${-h/2+12}" width="${w-24}" height="${h-24}" fill="none" stroke="${col}" stroke-opacity=".45" stroke-width="2"/>`;
 if(q)g+=txt(0,h*.16,'?','H',h*.42,qCol||col);
 return g+'</g>';
}
/* simple standing silhouette (body + head), feet at 0, height h */
function silo(x,y,h,fill,op=1,kind='m',extra=''){
 const s=h/1000;
 const body=kind==='f'
  ?`<path d="M-60 -820 Q-110 -800 -118 -700 L-130 -300 L-150 0 L150 0 L130 -300 L118 -700 Q110 -800 60 -820Z"/><path d="M-62 -830 Q-80 -950 0 -980 Q80 -950 62 -830 Q90 -760 118 -700 L-118 -700 Q-90 -760 -62 -830Z"/>`
  :`<path d="M-62 -830 Q-150 -810 -150 -700 L-140 -420 L-110 -420 L-100 0 L-20 0 L0 -380 L20 0 L100 0 L110 -420 L140 -420 L150 -700 Q150 -810 62 -830Z"/><circle cx="0" cy="-905" r="70"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}" ${extra}>${body}</g>`;
}
/* seated tiny figure (for the 'people sitting inside me' motif) */
function seated(x,y,s,fill,op=1){
 return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}"><circle cx="0" cy="-118" r="22"/><path d="M-28 -92 Q0 -100 28 -92 L36 -30 L70 -28 L72 0 L-40 0 Q-46 -50 -28 -92Z"/></g>`;
}

/* ---------- the desk at night (A world): lamp, window, notebook ---------- */
function desk(d,t,{lamp=1,cool=0,writeK=[0,0,0],backY=0,backRot=0,showHand=true,notebook=true,cup=true,lampCol=PAL.A.lamp,reflect=null}={}){
 const P=PAL.A;let g='';
 g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,P.bg1],[1,P.bg0]],0,0,0,1)}"/>`;
 // window with night sky
 g+=`<rect x="60" y="360" width="330" height="440" rx="6" fill="${lg(d,[[0,'#1d2c3c'],[1,'#0d141c']],0,0,0,1)}"/>`;
 if(reflect)g+=reflect;
 g+=`<path d="M225 360 V800 M60 580 H390" stroke="#0a0d11" stroke-width="12"/><rect x="60" y="360" width="330" height="440" rx="6" fill="none" stroke="#0a0d11" stroke-width="14"/>`;
 g+=`<circle cx="310" cy="440" r="22" fill="#cfd9e4" opacity=".45"/><circle cx="310" cy="440" r="70" fill="${rg(d,[[0,'#cfd9e4',.2],[1,'#cfd9e4',0]])}"/>`;
 // lamp pool
 g+=`<circle cx="860" cy="640" r="640" fill="${rg(d,[[0,lampCol,.55*lamp],[.35,P.lampSoft,.16*lamp],[1,lampCol,0]])}"/>`;
 if(cool>0)g+=`<rect width="${W}" height="${H}" fill="#2a4560" opacity="${.35*cool}" style="mix-blend-mode:multiply"/>`;
 g+=`<path d="M0 930 L1080 890 L1080 1350 L0 1350Z" fill="${lg(d,[[0,'#3a2417'],[1,'#120b07']],0,0,0,1)}"/><path d="M0 930 L1080 890" stroke="${lampCol}" stroke-opacity="${.35*lamp}" stroke-width="3"/>`;
 // lamp body
 g+=`<path d="M820 890 L900 890 L880 870 L840 870Z" fill="#20160f"/><path d="M856 872 L870 680 L880 680 L866 872Z" fill="#2b1d13"/><path d="M780 680 Q875 560 970 680Z" fill="#2e2219"/><path d="M790 680 Q875 640 960 680" stroke="${lampCol}" stroke-width="6" opacity="${.2+.8*lamp}"/>`;
 g+=`<path d="M790 680 L600 930 L1080 930 L960 680Z" fill="${lampCol}" opacity="${.08*lamp}"/>`;
 if(notebook){
  const [k1,k2,k3]=writeK;
  const c1=clip(d,`<rect x="-200" y="-40" width="${180*k1}" height="60"/>`), c2=clip(d,`<rect x="-200" y="10" width="${200*k2}" height="60"/>`);
  g+=`<g transform="translate(600 1010) skewX(-18) rotate(-5)"><rect x="-220" y="-74" width="440" height="260" rx="6" fill="#efe2c6"/><rect x="-6" y="-74" width="12" height="260" fill="#cbb991"/><g stroke="#b9a98a" stroke-width="2">${[0,42,84,126,168].map(v=>`<line x1="-200" y1="${-30+v}" x2="-20" y2="${-30+v}"/><line x1="20" y1="${-30+v}" x2="200" y2="${-30+v}"/>`).join('')}</g>
  <g clip-path="${c1}">${txt(-112,-4,'বাবা → দাদা','Q',32,'#2a2320')}</g><g clip-path="${c2}">${txt(-104,44,'→ দাদার বাবা','Q',32,'#2a2320')}</g>${k3>0?`<g opacity="${k3}" transform="translate(96 36) scale(${lerp(1.6,1,eo(k3))}) translate(-96 -36)">${txt(96,36,'= ?','Q',66,P.accent)}</g>`:''}</g>`;
 }
 if(cup){
  g+=`<g transform="translate(960 1040)"><path d="M-46 -40 L46 -40 L38 30 Q0 44 -38 30Z" fill="#e8dcc6"/><path d="M46 -24 Q74 -20 66 6 Q58 20 40 14" stroke="#e8dcc6" stroke-width="10" fill="none"/><ellipse cx="0" cy="-40" rx="46" ry="10" fill="#6b3a1e"/></g>`;
  const st=Math.sin(t*1.3)*14;
  g+=`<path d="M950 970 Q${930+st} 920 960 880 Q${990-st} 840 962 800" stroke="#fff" stroke-opacity="${.16*lamp}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 }
 if(showHand){
  const hx=760+(writeK[0]<1?writeK[0]*60:writeK[1]<1?writeK[1]*70:70)-40, hy=1080+Math.sin(t*22)*(writeK[1]>0&&writeK[1]<1||writeK[0]>0&&writeK[0]<1?3:0);
  g+=`<path d="M560 1350 Q560 1220 600 1150 Q640 1080 ${hx-200} ${hy-20} L${hx-240} ${hy+20} Q470 1200 450 1350Z" fill="${lg(d,[[0,'#141c24'],[1,'#4f6476']])}"/>`;
  g+=WH(d,{x:hx,y:hy,s:.85,rot:4,skin:P.skin,skinSh:P.skinSh,skinHi:P.skinHi,sleeve:'#4f6476'});
 }
 g+=`<g transform="translate(0 ${backY}) rotate(${backRot} 300 1300)">${BH(d,{x:300,y:1160,s:1.25,lamp:lampCol,shirt:'#4f6476',shirtSh:'#141c24',shirtHi:'#c7a67f'})}</g>`;
 return g;
}

/* cold dark ground for act 2 / digital */
function coldBg(d,k=1){const P=PAL.K;return `<rect width="${W}" height="${H}" fill="${lg(d,[[0,P.bg1],[1,P.bg0]],0,0,0,1)}"/><rect width="${W}" height="${H}" fill="${rg(d,[[0,'#2c4257',.55*k],[1,'#2c4257',0]],.5,.42,.6)}"/>`;}
