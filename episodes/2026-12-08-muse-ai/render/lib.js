/* Muse AI tutorial: shared helpers. Every frame is a fresh SVG string for time t. */
const W=1080,H=1350,FPS=30;
let UID=0;const nid=p=>p+'_'+(UID++);

const C={bg0:'#f4f7ff',bg1:'#e2eaff',grid:'#d5e0fb',ink:'#0f1729',mute:'#5b6785',blue:'#2563ff',blue2:'#4f86ff',deep:'#1a3fd6',
 green:'#12b76a',red:'#f04438',gold:'#fdb022',coral:'#ff6b4a',white:'#ffffff',line:'#e3e8f5',sphere:'#5d7dff'};

/* ---------- maths ---------- */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eo=k=>1-Math.pow(1-k,3);
const ei=k=>k*k*k;
const back=k=>{const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const spring=k=>k<=0?0:k>=1?1:1-Math.exp(-6*k)*Math.cos(10*k);
const rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* ---------- word clock ---------- */
const PW={};WF.words.forEach(w=>{(PW[w.p]=PW[w.p]||[]).push(w)});
const WD=WF.words;           // global index, as in the storyboard
const T=i=>WD[i].s, TE=i=>WD[i].e;

/* ---------- svg defs ---------- */
const lg=(d,st,x1=0,y1=0,x2=1,y2=0,u)=>{const i=nid('g');d.push(`<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${u?' gradientUnits="userSpaceOnUse"':''}>${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);return `url(#${i})`};
const rg=(d,st,cx=.5,cy=.5,r=.5,fx,fy)=>{const i=nid('r');d.push(`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}"${fx!=null?` fx="${fx}" fy="${fy}"`:''}>${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);return `url(#${i})`};
const blurF=(d,sd)=>{const i=nid('b');d.push(`<filter id="${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`);return `url(#${i})`};
const clip=(d,inner)=>{const i=nid('c');d.push(`<clipPath id="${i}">${inner}</clipPath>`);return `url(#${i})`};
/* static filters, defined once per frame */
const STATIC_DEFS=`<pattern id="grainPat" width="256" height="256" patternUnits="userSpaceOnUse"><image href="grain.png" width="256" height="256"/></pattern>
<filter id="fluff" filterUnits="userSpaceOnUse" x="-320" y="-320" width="640" height="640"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="fur" filterUnits="userSpaceOnUse" x="-320" y="-320" width="640" height="640"><feTurbulence type="fractalNoise" baseFrequency=".9 .25" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .33  0 0 0 .55 -.18"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="soft6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="blurNum" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>`;

/* ---------- text ---------- */
const CV=document.createElement('canvas').getContext('2d');
const FF={H:'H',B:'B',Q:'Q',E:'Inter Display',U:'Inter'};
const FW={E:800,U:500};
function mw(s,font,size,wt){CV.font=`${wt||FW[font]||400} ${size}px ${FF[font]||font}`;return CV.measureText(s).width;}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const txt=(x,y,s,font,size,fill,anchor='middle',extra='',wt)=>`<text x="${x}" y="${y}" font-family="${FF[font]||font}" font-weight="${wt||FW[font]||400}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const fit=(s,font,size,maxW=940)=>{const w=mw(s,font,size);return w>maxW?Math.floor(size*maxW/w):size};
/* latin words go to Inter Display automatically */
const isLat=s=>/^[A-Za-z0-9.,:+\-$!?@ ]+$/.test(s);

/* kinetic line: ws=[[text,t0,(font)],...], words appear on their spoken frame */
function kline(t,ws,{x=540,y,font='H',size=90,fill=C.ink,style='rise',maxW=960,out=null,outDur=.3,anchor='middle',colors,latScale=.86}={}){
 if(location.hash==='#notext')return '';
 const fo=out!=null?1-seg(t,out,out+outDur):1; if(fo<=0)return '';
 const fnt=ws.map(w=>w[2]||(isLat(w[0])?'E':font));
 const szs=fnt.map(f=>f==='E'&&font!=='E'?size*latScale:size);
 let tot=ws.reduce((a,w,i)=>a+mw(w[0],fnt[i],szs[i]),0)+mw(' ',font,size)*(ws.length-1);
 const k0=tot>maxW?maxW/tot:1;
 const sz=szs.map(s=>Math.floor(s*k0)); const sp=mw(' ',font,size*k0);
 const wds=ws.map((w,i)=>mw(w[0],fnt[i],sz[i])); tot=wds.reduce((a,b)=>a+b,0)+sp*(ws.length-1);
 let cx=anchor==='middle'?x-tot/2:anchor==='end'?x-tot:x; let o='';
 ws.forEach(([s,t0],i)=>{
  const k=seg(t,t0-1/30,t0+.24);
  if(k>0){
   let tr='',op=eo(k)*fo; const mx=cx+wds[i]/2,my=y-sz[i]*.32;
   if(style==='rise')tr=`translate(0 ${((1-eo(k))*26).toFixed(1)})`;
   else if(style==='pop'){const sc=lerp(.5,1,back(k));tr=`translate(${mx} ${my}) scale(${sc.toFixed(3)}) translate(${-mx} ${-my})`;op=fo*clamp(k*3);}
   else if(style==='slam'){const sc=lerp(1.7,1,eo(seg(t,t0-1/30,t0+.13)));op=fo*clamp(k*4);tr=`translate(${mx} ${my}) scale(${sc.toFixed(3)}) translate(${-mx} ${-my})`;}
   const f=colors&&colors[i]?colors[i]:fill;
   o+=`<g transform="${tr}" opacity="${op.toFixed(3)}">${txt(cx,y,s,fnt[i],sz[i],f,'start')}</g>`;
  }
  cx+=wds[i]+sp;
 });
 return o;
}
const kp=(t,s,t0,o)=>kline(t,[[s,t0]],o);
/* words of the voice between global indices a..b as kinetic items */
const kw=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push([WD[i].w.replace(/[।,]$/,''),T(i)]);return r};

/* ---------- camera ---------- */
const cam=(body,s=1,cx=540,cy=675,dx=0,dy=0,rot=0)=>`<g transform="translate(${cx+dx} ${cy+dy}) rotate(${rot}) scale(${s}) translate(${-cx} ${-cy})">${body}</g>`;
const pop=(t,t0,dur=.45)=>{const k=seg(t,t0,t0+dur);return {k,s:k<=0?0:back(k),o:clamp(k*3)}};
const at=(x,y,s,body,o=1)=>`<g transform="translate(${x} ${y}) scale(${(+s).toFixed(4)})" opacity="${(+o).toFixed(3)}">${body}</g>`;

/* ---------- background world ---------- */
function sphere(d,x,y,r,o=1){
 return `<g opacity="${o}"><ellipse cx="${x+r*.15}" cy="${y+r*.95}" rx="${r*.8}" ry="${r*.16}" fill="#3550d8" opacity=".10" filter="url(#soft6)"/>
 <circle cx="${x}" cy="${y}" r="${r}" fill="${rg(d,[[0,'#eef2ff'],[.35,'#9db2ff'],[.8,'#4f6ff0'],[1,'#3a55dc']],.5,.5,.5,.34,.3)}"/>
 <circle cx="${x}" cy="${y}" r="${r}" fill="${rg(d,[[.7,'#fff',0],[1,'#dfe7ff',.55]],.5,.5,.5)}"/>
 <ellipse cx="${x-r*.32}" cy="${y-r*.38}" rx="${r*.26}" ry="${r*.15}" transform="rotate(-35 ${x-r*.32} ${y-r*.38})" fill="#fff" opacity=".75"/></g>`;
}
function ribbon(d,x,y,rot,len,o=1){
 const gr=lg(d,[[0,'#c9d7ff'],[.45,'#5b7cff'],[.55,'#3b5cf0'],[1,'#9fb4ff']],0,0,0,1);
 return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${o}"><path d="M0 0 C ${len*.3} -60 ${len*.6} 60 ${len} 0" stroke="${gr}" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M6 -10 C ${len*.3} -68 ${len*.6} 50 ${len-6} -10" stroke="#fff" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
}
function bg(d,t,{spheres=1,dim=0}={}){
 const dr=Math.sin(t*.5)*10, dr2=Math.cos(t*.4)*8;
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,C.bg0],[1,C.bg1]],0,0,0,1)}"/>`;
 g+=`<g stroke="${C.grid}" stroke-width="1.5" opacity=".7">${[...Array(21)].map((_,i)=>`<line x1="${i*54}" y1="0" x2="${i*54}" y2="${H}"/>`).join('')}${[...Array(26)].map((_,i)=>`<line x1="0" y1="${i*54}" x2="${W}" y2="${i*54}"/>`).join('')}</g>`;
 g+=`<rect width="${W}" height="${H}" fill="${rg(d,[[0,'#ffffff',.85],[1,'#ffffff',0]],.5,.38,.62)}"/>`;
 if(spheres>0){
  g+=sphere(d,1010+dr2,190+dr,86,spheres)+sphere(d,52,1010-dr,34,spheres)+sphere(d,950+dr,1160-dr2,150,spheres)+sphere(d,1060,1020+dr,60,spheres*.9);
  g+=`<circle cx="${70+dr2}" cy="${640+dr}" r="11" fill="${C.gold}" opacity="${spheres}"/><circle cx="${880-dr}" cy="${80}" r="7" fill="${C.gold}" opacity="${spheres*.8}"/>`;
  g+=ribbon(d,1010,560+dr,110,170,spheres*.9)+ribbon(d,-40,1210-dr2,-28,150,spheres*.9);
 }
 if(dim>0)g+=`<rect width="${W}" height="${H}" fill="#c9d2e6" opacity="${dim}"/>`;
 return g;
}
const grain=(t,a=.05)=>{const f=Math.floor(t*FPS/4),ox=Math.floor(rnd(f)*256),oy=Math.floor(rnd(f+.5)*256);return `<rect x="0" y="0" width="${W+256}" height="${H+256}" fill="url(#grainPat)" opacity="${a}" style="mix-blend-mode:multiply" transform="translate(${-ox} ${-oy})"/>`};
const WATERMARK=o=>txt(48,66,'সোহানুর রহমান','B',30,C.ink,'start',`opacity="${o}"`);

/* ---------- header: step pill + small line + big line ---------- */
function pill(t,t0,label,y=150,col=C.blue){
 const p=pop(t,t0,.4); if(p.k<=0)return '';
 const w=mw(label,'B',30)+56;
 return at(540,y,p.s,`<rect x="${-w/2}" y="-27" width="${w}" height="54" rx="27" fill="${col}"/><rect x="${-w/2}" y="-27" width="${w}" height="27" rx="27" fill="#fff" opacity=".12"/>${txt(0,11,label,'B',30,'#fff')}`,p.o);
}

/* ---------- Muse brand mark ---------- */
function museMark(d,s=1){
 const sw=lg(d,[[0,'#1f5bff'],[1,'#4c8dff']],0,0,1,1);
 return `<g transform="scale(${s})"><rect x="-62" y="-56" width="124" height="124" rx="34" fill="#1a3fd6" opacity=".14" filter="url(#soft6)"/>
 <rect x="-60" y="-60" width="120" height="120" rx="32" fill="#fff"/><rect x="-60" y="-60" width="120" height="120" rx="32" fill="none" stroke="#e6ecfb" stroke-width="2"/>
 <path d="M-34 22 C-34 4 -30 -18 -22 -18 C-12 -18 -14 6 -14 20 C-12 -2 -6 -20 4 -20 C14 -20 10 2 10 18 C12 -4 18 -22 28 -20 C36 -18 32 8 38 16" stroke="${sw}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
const museWord=(x,y,size=64,col=C.ink)=>txt(x,y,'Muse AI','E',size,col);

const MB="M-118 186 Q-136 120 -142 40 Q-152 -60 -110 -128 Q-66 -190 0 -192 Q66 -190 110 -128 Q152 -60 142 40 Q136 120 118 186 Q0 206 -118 186Z";
/* ---------- mascot: fluffy hooded guide ---------- */
/* mood: happy | sad | wow | wink ; arm: 0 rest, 1 one arm up (wave), 2 both up (cheer) */
function mascot(d,t,{x,y,s=1,mood='happy',arm=0,look=0,blinkSeed=0,squash=0,tilt=0}={}){
 const bl=((t+blinkSeed)%3.1)<.12?.12:1;
 const body=lg(d,[[0,'#fbf6ee'],[.55,'#eee2cf'],[1,'#d6c4a7']],0,0,0,1);
 const sy=1-squash*.12, sx=1+squash*.1;
 const ex=look*8;
 const armL=arm>=2?`<path d="M-118 -10 Q-176 -84 -150 -128" stroke="#e7dbc6" stroke-width="54" stroke-linecap="round" fill="none" filter="url(#fluff)"/>`:`<path d="M-112 20 Q-150 70 -134 120" stroke="#e2d5be" stroke-width="54" stroke-linecap="round" fill="none" filter="url(#fluff)"/>`;
 const wav=Math.sin(t*9)*12;
 const armR=arm>=1?`<path d="M118 -10 Q${176+wav} -84 ${150+wav} -128" stroke="#e7dbc6" stroke-width="54" stroke-linecap="round" fill="none" filter="url(#fluff)"/>`:`<path d="M112 20 Q150 70 134 120" stroke="#e2d5be" stroke-width="54" stroke-linecap="round" fill="none" filter="url(#fluff)"/>`;
 const mouth={happy:'<path d="M-12 30 Q0 42 12 30" stroke="#3a2a20" stroke-width="5" fill="none" stroke-linecap="round"/>',
  sad:'<path d="M-12 38 Q0 28 12 38" stroke="#3a2a20" stroke-width="5" fill="none" stroke-linecap="round"/>',
  wow:'<ellipse cx="0" cy="36" rx="9" ry="12" fill="#3a2a20"/>',
  wink:'<path d="M-14 30 Q0 46 14 30 Z" fill="#3a2a20"/>'}[mood];
 const eye=(cx)=>mood==='wink'&&cx>0?`<path d="M${cx-10} 0 Q${cx} -8 ${cx+10} 0" stroke="#1b1410" stroke-width="5" fill="none" stroke-linecap="round"/>`:
  `<g transform="translate(${cx+ex} 0) scale(1 ${bl})"><ellipse cx="0" cy="0" rx="9" ry="12" fill="#1b1410"/><circle cx="3" cy="-4" r="3.4" fill="#fff"/></g>`;
 const brow=mood==='sad'?`<path d="M-40 -26 L-18 -20 M40 -26 L18 -20" stroke="#8a7458" stroke-width="5" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s*sx} ${s*sy})">
 <ellipse cx="0" cy="190" rx="130" ry="22" fill="#1a3fd6" opacity=".16" filter="url(#soft6)"/>
 ${armL}${armR}
 <path d="${MB}" fill="${body}" filter="url(#fluff)"/>
 <path d="${MB}" fill="#fff" filter="url(#fur)" opacity=".7"/>
 <ellipse cx="0" cy="-120" rx="70" ry="30" fill="#fff" opacity=".45" filter="url(#soft6)"/>
 <ellipse cx="0" cy="10" rx="84" ry="76" fill="#b59d7a" opacity=".55" filter="url(#soft6)"/>
 <ellipse cx="0" cy="10" rx="70" ry="62" fill="${rg(d,[[0,'#fffdf9'],[.8,'#f8efe2'],[1,'#ead9c0']])}"/>
 ${brow}${eye(-26)}${eye(26)}
 <ellipse cx="-44" cy="26" rx="13" ry="8" fill="#ffad9e" opacity=".75"/><ellipse cx="44" cy="26" rx="13" ry="8" fill="#ffad9e" opacity=".75"/>
 ${mouth}</g>`;
}

/* ---------- UI pieces ---------- */
function win(d,{x,y,w,h,title='',dark=false,body='',s=1,o=1,r=30}){
 const bgc=dark?'#121826':'#ffffff', bar=dark?'#1b2233':'#f7f9fe';
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">
 <rect x="${-w/2+8}" y="${-h/2+26}" width="${w-16}" height="${h}" rx="${r}" fill="#1a3fd6" opacity=".16" filter="url(#soft)"/>
 <rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r}" fill="${bgc}"/>
 <path d="M${-w/2} ${-h/2+60} V${-h/2+r} a${r} ${r} 0 0 1 ${r} ${-r} H${w/2-r} a${r} ${r} 0 0 1 ${r} ${r} V${-h/2+60}Z" fill="${bar}"/>
 <line x1="${-w/2}" y1="${-h/2+60}" x2="${w/2}" y2="${-h/2+60}" stroke="${dark?'#273047':C.line}" stroke-width="2"/>
 <circle cx="${-w/2+34}" cy="${-h/2+30}" r="8" fill="#ff5f57"/><circle cx="${-w/2+60}" cy="${-h/2+30}" r="8" fill="#febc2e"/><circle cx="${-w/2+86}" cy="${-h/2+30}" r="8" fill="#28c840"/>
 ${txt(-w/2+114,-h/2+38,title,'U',22,dark?'#8c96ad':'#8a94a8','start')}
 <g transform="translate(0 ${-h/2+60})">${body}</g></g>`;
}
function cursor(x,y,press=0,ring=0){
 const s=1-press*.15;
 let g='';
 if(ring>0&&ring<1)g+=`<circle cx="${x}" cy="${y}" r="${12+ring*44}" fill="none" stroke="${C.blue}" stroke-width="${6*(1-ring)}" opacity="${1-ring}"/>`;
 return g+`<g transform="translate(${x} ${y}) scale(${s*1.25})"><path d="M0 0 L0 34 L9 26 L16 41 L22 38 L15 24 L27 24 Z" fill="#0f1729" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>`;
}
/* click helper: returns {press, ring} for a click at tc */
const click=(t,tc)=>({press:clamp(1-Math.abs(t-tc)/.12),ring:seg(t,tc,tc+.45)});
/* cursor path: list of [t,x,y] keyframes */
function cpath(t,keys){
 if(t<=keys[0][0])return [keys[0][1],keys[0][2]];
 for(let i=1;i<keys.length;i++){if(t<keys[i][0]){const k=eio(seg(t,keys[i-1][0],keys[i][0]));return [lerp(keys[i-1][1],keys[i][1],k),lerp(keys[i-1][2],keys[i][2],k)];}}
 const l=keys[keys.length-1];return [l[1],l[2]];
}
function chip(x,y,label,{fill='#fff',col=C.ink,stroke=C.line,size=32,font='B',icon='',iconCol=C.green,w}={}){
 const tw=mw(label,font,size), ww=w||tw+(icon?110:64);
 let g=`<rect x="${-ww/2}" y="-36" width="${ww}" height="72" rx="36" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 if(icon){g+=`<circle cx="${-ww/2+40}" cy="0" r="20" fill="${iconCol}"/>`+(icon==='ok'?`<path d="M${-ww/2+30} 0 l7 8 l14 -15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M${-ww/2+32} -8 l16 16 M${-ww/2+48} -8 l-16 16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
  g+=txt(-ww/2+74,size*.36,label,font,size,col,'start');}
 else g+=txt(0,size*.36,label,font,size,col);
 return `<g transform="translate(${x} ${y})">${g}</g>`;
}

/* ---------- step rail (bottom) ---------- */
const RAIL=[['VPN অন',26.61],['muse.ai',30.82],['ইমেইল',33.91],['সেটিংস',49.61],['VPN অফ',55.51],['নাম্বার',62.02],['OTP',64.38],['Active',68.93]];
function rail(d,t,o=1){
 if(o<=0)return '';
 const x0=130,x1=950,y=1262,n=RAIL.length,step=(x1-x0)/(n-1);
 let reach=-1;RAIL.forEach((r,i)=>{if(t>=r[1])reach=i});
 let fillX=x0;
 if(reach>=0){const nx=reach<n-1?RAIL[reach+1][1]:1e9;fillX=x0+reach*step+ (reach<n-1?step*eo(seg(t,RAIL[reach][1],RAIL[reach][1]+.6))*.0:0);}
 let g=`<g opacity="${o}"><rect x="${x0-60}" y="${y-56}" width="${x1-x0+120}" height="112" rx="56" fill="#fff" opacity=".85"/><rect x="${x0-60}" y="${y-56}" width="${x1-x0+120}" height="112" rx="56" fill="none" stroke="${C.line}" stroke-width="2"/>`;
 g+=`<line x1="${x0}" y1="${y-12}" x2="${x1}" y2="${y-12}" stroke="#dbe3f7" stroke-width="8" stroke-linecap="round"/>`;
 if(reach>=0){const k=eo(seg(t,RAIL[reach][1],RAIL[reach][1]+.5));const px=x0+(reach-1+k)*step;g+=`<line x1="${x0}" y1="${y-12}" x2="${Math.max(x0,px)}" y2="${y-12}" stroke="${C.blue}" stroke-width="8" stroke-linecap="round"/>`;}
 RAIL.forEach(([lab,tt],i)=>{
  const x=x0+i*step, on=t>=tt, k=seg(t,tt,tt+.4);
  const off=i===4, cur=i===reach;
  const col=!on?'#c5d0ea':off?'#98a2b3':(i===0||i===7)?C.green:C.blue;
  const r=cur?16+6*Math.sin(clamp(k)*Math.PI):13;
  if(cur&&on)g+=`<circle cx="${x}" cy="${y-12}" r="${18+k*26}" fill="${col}" opacity="${.35*(1-k)}"/>`;
  g+=`<circle cx="${x}" cy="${y-12}" r="${r}" fill="${col}" stroke="#fff" stroke-width="5"/>`;
  if(off&&on)g+=`<path d="M${x-7} ${y-19} l14 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  g+=txt(x,y+32,lab,isLat(lab)?'U':'B',isLat(lab)?20:24,on?C.ink:'#9aa6c2','middle','',isLat(lab)?600:null);
 });
 return g+'</g>';
}
