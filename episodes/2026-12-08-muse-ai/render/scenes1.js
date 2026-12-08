/* scenes: each {a,b,f(t,d)} on the final timeline */
const SC=[];const add=(a,b,f,fade=0)=>SC.push({a,b,f,fade});

/* shared header block */
const HY={pill:150,small:232,big:338};

/* ===== 1. hook 0 – 11.0 ===== */
function videoCard(d,x,y,rot,s,o,{blue=false}={}){
 const c=blue?C.blue:'#c9d3ea';
 return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${o}">
 <rect x="-170" y="-104" width="340" height="226" rx="26" fill="#1a3fd6" opacity=".14" filter="url(#soft6)"/>
 <rect x="-170" y="-110" width="340" height="220" rx="26" fill="#fff"/>
 <rect x="-150" y="-92" width="300" height="140" rx="16" fill="${blue?lg(d,[[0,'#2563ff'],[1,'#5b8cff']],0,0,1,1):'#e6ecf8'}"/>
 <circle cx="0" cy="-22" r="30" fill="#fff" opacity="${blue?1:.9}"/><path d="M-9 -38 L16 -22 L-9 -6Z" fill="${c}"/>
 <rect x="-150" y="64" width="${blue?200:170}" height="14" rx="7" fill="${blue?'#0f1729':'#d5ddee'}"/><rect x="-150" y="88" width="110" height="12" rx="6" fill="#e3e9f6"/></g>`;
}
function wallet(d,t,t0){
 const k=eo(seg(t,t0,t0+.35)), open=eo(seg(t,t0+.25,t0+.55));
 let g=`<g transform="translate(0 0) scale(${k})">
 <ellipse cx="0" cy="96" rx="130" ry="16" fill="#1a3fd6" opacity=".14" filter="url(#soft6)"/><rect x="-120" y="-70" width="240" height="150" rx="24" fill="${lg(d,[[0,'#9a6440'],[1,'#6a3d22']],0,0,0,1)}"/><rect x="-108" y="-58" width="216" height="126" rx="16" fill="none" stroke="#c48a5c" stroke-width="3" stroke-dasharray="8 7" opacity=".7"/><rect x="-120" y="-70" width="240" height="40" rx="20" fill="#8d5a37"/>
 <g transform="translate(0 -30) rotate(${-open*70} -120 0)"><rect x="-120" y="-10" width="240" height="60" rx="20" fill="#a06a43"/><circle cx="96" cy="20" r="10" fill="#e0b04a"/></g>
 <rect x="-96" y="-20" width="192" height="12" rx="6" fill="#4d2c19" opacity=".6"/></g>`;
 // moth flies out
 const mk=seg(t,t0+.5,t0+2.2); if(mk>0){const mx=lerp(0,150,mk)+Math.sin(mk*14)*24, my=lerp(-40,-260,eo(mk)), fl=Math.abs(Math.sin(t*28));
  g+=`<g transform="translate(${mx} ${my}) scale(1.8)" opacity="${1-seg(mk,.85,1)}"><ellipse cx="0" cy="0" rx="6" ry="14" fill="#6b6257"/><path d="M0 -4 Q-34 ${-30*fl} -30 6 Q-14 12 0 4Z M0 -4 Q34 ${-30*fl} 30 6 Q14 12 0 4Z" fill="#b8ada0"/></g>`;}
 return g;
}
add(0,11.0,(t,d)=>{
 let g=bg(d,t);
 // phase A 0 – 2.75: title
 const aOut=seg(t,2.6,2.85);
 if(aOut<1){
  const o=1-aOut;
  g+=`<g opacity="${o}">`;
  g+=kline(t,[['বাংলাদেশ',T(0)],['থেকে',T(1)]],{y:HY.small+10,font:'B',size:50,fill:C.mute});
  g+=kline(t,[['Muse AI',T(2),'E']],{y:HY.big+40,size:150,fill:C.blue,style:'pop'});
  g+=kline(t,[['কীভাবে',T(4)],['ইউজ',T(5)],['করবেন?',T(6)]],{y:HY.big+150,size:86,fill:C.ink});
  const p=pop(t,T(2)-.05,.5); g+=at(800,700,1.05*p.s,museMark(d),p.o);
  g+='</g>';
 }
 // phase B 2.75 – 8.0: many tutorials, ours
 const bIn=seg(t,2.75,3.0), bOut=seg(t,7.85,8.1);
 if(bIn>0&&bOut<1){
  const o=bIn*(1-bOut);
  g+=`<g opacity="${o}">`;
  g+=kline(t,[['অনেকেই',T(10)],['ভিডিও',T(11)],['বানাইছে',T(12)]],{y:HY.small+10,font:'B',size:50,fill:C.mute,out:4.25});
  g+=kline(t,[['আমিও',T(13)],['বানাইলাম',T(14)]],{y:HY.small+10,font:'B',size:50,fill:C.mute});
  g+=kline(t,[['সহজ',T(20)],['করে',T(21)],['বোঝানোর',T(22)],['জন্য',T(23)]],{y:HY.big+40,size:104,fill:C.ink,colors:[C.blue]});
  const cards=[[-190,610,-12],[200,590,10],[-120,700,-5],[150,720,7]];
  const ts=[T(10),T(10)+.12,T(11),T(12)];
  cards.forEach((c,i)=>{const k=seg(t,ts[i],ts[i]+.3);if(k>0){const yy=lerp(-300,0,eo(k));const fade=1-.55*seg(t,T(13),T(14));g+=videoCard(d,540+c[0],c[1]+yy,c[2],.95,fade);}});
  const k=seg(t,T(13),T(14)+.1);
  if(k>0){const yy=lerp(500,0,spring(k));g+=videoCard(d,540,700+yy,0,1.35,1,{blue:true})+at(540+150*1.35,700+yy-108*1.35,.5,museMark(d),1);}
  const ck=pop(t,T(20),.4); if(ck.k>0)g+=at(540,940,ck.s,chip(0,0,'সহজ ভাষায়',{icon:'ok',size:36}),ck.o);
  g+='</g>';
 }
 // phase C 8.0 – 11: for people like me
 const cIn=seg(t,8.0,8.25);
 if(cIn>0){
  g+=`<g opacity="${cIn}">`;
  g+=kline(t,[['সত্যি',T(25)],['কথা',T(26)],['বলতে',T(27)]],{y:HY.small+10,font:'B',size:50,fill:C.mute});
  g+=kline(t,[['আমার',T(28)],['মতো',T(29)],['গরীবদের',T(30)]],{y:HY.big+40,size:104,fill:C.ink,colors:[0,0,C.red],style:'rise'});
  g+=kline(t,[['যদি',T(31)],['একটু',T(32)],['কাজে',T(33)],['লাগে',T(34)]],{y:HY.big+150,font:'B',size:60,fill:C.blue});
  g+=`<g transform="translate(330 770)">${wallet(d,t,T(30)-.15)}</g>`;
  const mood=t<T(32)?'sad':'wink';
  g+=mascot(d,t,{x:700,y:820,s:.95*eo(seg(t,8.0,8.4)),mood,look:t<T(31)?-1:0});
  g+='</g>';
 }
 // mascot in A/B
 if(t<8.1){const mo=1-seg(t,7.85,8.1), mk=spring(seg(t,.35,1.1));
  const A=t<2.75, oA=A?1-seg(t,2.6,2.85):seg(t,2.75,3.0);
  const hop=A?Math.max(0,Math.sin((t-T(2))*Math.PI/.5))*(t>T(2)&&t<T(2)+.5?50:0):0;
  g+=mascot(d,t,{x:A?540:190,y:(A?930:1000)-hop,s:(A?1.05:.62)*(A?mk:1),arm:A&&t>T(4)?1:0,mood:'happy',look:A?0:1,squash:A&&t>T(2)+.45&&t<T(2)+.6?.5:0,o:mo*oA});
 }
 return g;
});

/* ===== 4. Urban VPN 23.5 – 29.25 ===== */
function usFlag(d,r=26){
 const c=clip(d,`<circle cx="0" cy="0" r="${r}"/>`);
 let s='';for(let i=0;i<7;i++)s+=`<rect x="${-r}" y="${-r+i*2*r/6.5}" width="${2*r}" height="${r/6.5}" fill="#c8243c"/>`;
 return `<g clip-path="${c}"><rect x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" fill="#fff"/>${s}<rect x="${-r}" y="${-r}" width="${r}" height="${r*1.05}" fill="#2a3f8f"/></g><circle r="${r}" fill="none" stroke="#e3e8f5" stroke-width="2"/>`;
}
function urbanApp(d,t,{conn=0,connecting=0,pressT=0,tim=0}){
 // 420 x 760 phone screen, origin top-left
 const sh=conn>0?C.green:'#4f8dff';
 let g=`<rect x="0" y="0" width="420" height="760" rx="40" fill="#fff"/>`;
 g+=`<path d="M0 260 Q210 120 420 260 V760 H0Z" fill="${lg(d,[[0,'#eef4ff'],[1,'#f7faff']],0,0,0,1)}"/>`;
 // top bar
 g+=`<g stroke="#8a94a8" stroke-width="3.5" stroke-linecap="round"><line x1="26" y1="44" x2="50" y2="44"/><line x1="26" y1="53" x2="50" y2="53"/><line x1="26" y1="62" x2="50" y2="62"/></g>`;
 g+=`<path d="M84 34 l16 -6 l16 6 v14 q0 14 -16 22 q-16 -8 -16 -22z" fill="${lg(d,[[0,'#ff4f8b'],[1,'#e0115f']],0,0,0,1)}"/>${txt(100,58,'U','U',16,'#fff','middle','',800)}`;
 g+=txt(126,59,'Urban','U',22,'#1d2433','start','',700)+txt(189,59,'VPN','U',22,'#1d2433','start','',400);
 g+=`<rect x="262" y="30" width="118" height="38" rx="19" fill="${lg(d,[[0,'#3b82f6'],[1,'#60a5fa']])}"/>${txt(321,55,'Premium','U',17,'#fff','middle','',600)}`;
 // country card
 g+=`<rect x="22" y="94" width="376" height="76" rx="18" fill="#fff" stroke="#e7ecf6" stroke-width="2"/><rect x="22" y="98" width="376" height="76" rx="18" fill="#1a3fd6" opacity=".05"/>`;
 g+=`<g transform="translate(66 132)">${usFlag(d,24)}</g>`+txt(104,141,'United States (USA)','U',23,'#2b3245','start','',500)+`<path d="M360 126 l10 10 l10 -10" stroke="#8a94a8" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 // shield button
 const pulse=connecting>0&&conn<1?Math.sin(t*12)*.04:0;
 g+=`<g transform="translate(210 345) scale(${1-pressT*.06+pulse})">`;
 g+=`<path d="M0 -150 L120 -105 V10 Q120 105 0 150 Q-120 105 -120 10 V-105Z" fill="${sh}" opacity=".18"/>`;
 g+=`<path d="M0 -118 L94 -82 V8 Q94 84 0 118 Q-94 84 -94 8 V-82Z" fill="${lg(d,conn>0?[[0,'#5ee3a1'],[1,'#0e9f5c']]:[[0,'#8fb6ff'],[1,'#3d6fe8']],0,0,0,1)}"/>`;
 g+=`<circle r="50" fill="#fff" opacity=".2"/><circle r="38" fill="#fff"/>`;
 g+=conn>0?`<g stroke="${C.green}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M-13 -13 A20 20 0 1 0 13 -13"/><line x1="0" y1="-22" x2="0" y2="-2"/></g>`:`<path d="M-11 -18 L17 0 L-11 18Z" fill="#2f6bea"/>`;
 if(connecting>0&&conn<1)g+=`<circle r="62" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="70 320" transform="rotate(${t*520})"/>`;
 g+=`</g>`;
 // timer + status
 const sec=Math.max(0,Math.floor(tim)); const tm='00 : 00 : '+String(sec).padStart(2,'0');
 g+=txt(210,556,tm,'U',30,'#b3bccd','middle','',500);
 const stc=conn>0?C.green:connecting>0?C.blue:'#e5484d', st=conn>0?'Connected':connecting>0?'Connecting…':'Not connected';
 g+=`<circle cx="${210-mw(st,'U',30,600)/2-20}" cy="597" r="8" fill="${stc}"/>`+txt(210+10,607,st,'U',30,'#1d2433','middle','',600);
 g+=`<rect x="140" y="626" width="140" height="22" rx="11" fill="#e7ecf6"/>`+txt(210,643,conn>0?'IP 104.•••.•••.12':'IP •••.•••.•••.•••','U',15,'#8a94a8','middle','',500);
 g+=`<rect x="22" y="670" width="376" height="66" rx="16" fill="#fff" stroke="#e7ecf6" stroke-width="2"/>`+txt(210,710,'Blocked threats   0 Phishing   0 Ads','U',18,'#6b7488');
 return g;
}
function phone(d,x,y,s,screen,o=1){
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">
 <rect x="-232" y="-388" width="464" height="804" rx="64" fill="#1a3fd6" opacity=".18" filter="url(#soft)"/>
 <rect x="-232" y="-402" width="464" height="804" rx="64" fill="#11151f"/><rect x="-226" y="-396" width="452" height="792" rx="58" fill="#2b3142"/>
 <g transform="translate(-210 -380)">${screen}</g>
 <rect x="-50" y="-392" width="100" height="22" rx="11" fill="#11151f"/></g>`;
}
add(23.4,29.25,(t,d)=>{
 let g=bg(d,t);
 g+=pill(t,T(71)-.1,'ধাপ ০১');
 g+=kline(t,[['প্রথমে',T(71)],['ইন্সটল',T(76)],['করুন',T(77)]],{y:HY.small,font:'B',size:46,fill:C.mute,out:27.5});
 g+=kline(t,[['এটা',T(83)],['ছাড়া',T(84)],['শুরুই',T(85)],['হবে',T(86)],['না',T(88)]],{y:HY.small,font:'B',size:46,fill:C.red});
 g+=kline(t,[['Urban VPN',T(74),'E']],{y:HY.big,size:112,fill:C.blue,style:'pop'});
 // phone
 const pk=seg(t,23.55,24.2);
 const conn=t>=T(80)+.5?1:0, connecting=t>=T(80)?1:0;
 const pr=click(t,T(80));
 const screen=urbanApp(d,t,{conn,connecting,pressT:pr.press,tim:conn?(t-(T(80)+.5))*1+0:0});
 g+=phone(d,540,790+lerp(700,0,spring(pk)),.82,screen,clamp(pk*4));
 // country highlight at "USA"
 const uk=seg(t,T(78),T(78)+.3); if(uk>0){
  const o=uk*(1-seg(t,T(80)-.1,T(80)+.2));
  g+=`<rect x="${540-0.82*188}" y="${790-0.82*286}" width="${0.82*376}" height="${0.82*76}" rx="15" fill="none" stroke="${C.blue}" stroke-width="5" opacity="${o}"/>`;
  const ck=pop(t,T(78),.4);g+=at(870,530,ck.s,chip(0,0,'USA',{font:'E',size:34,col:'#fff',fill:C.blue,stroke:C.blue}),ck.o*(1-seg(t,28.9,29.2)));
 }
 // cursor to shield and click
 if(t>T(79)-.5){const [cx,cy]=cpath(t,[[T(79)-.5,760,1100],[T(80)-.05,560,830]]);const c=click(t,T(80));g+=cursor(cx,cy,c.press,c.ring);}
 // connected ripple + label
 const ck=pop(t,T(80)+.5,.45);
 if(ck.k>0){
  const rk=seg(t,T(80)+.5,T(80)+1.4);g+=`<circle cx="540" cy="${790-0.82*(380-345)}" r="${120+rk*260}" fill="none" stroke="${C.green}" stroke-width="${10*(1-rk)}" opacity="${1-rk}"/>`;
  g+=at(210,560,ck.s,chip(0,0,'কানেক্টেড',{icon:'ok',size:34,col:C.green}),ck.o);
 }
 g+=mascot(d,t,{x:150,y:1030,s:.42*eo(seg(t,24.0,24.5)),mood:conn?'happy':'wow',look:1,arm:conn&&t<T(80)+1.6?1:0});
 return g;
});

/* ===== 12. refresh → Active 66.9 – 69.6 ===== */
function confetti(t,t0,cx,cy,n=46){
 const k=t-t0; if(k<0||k>2.2)return '';
 const cols=[C.gold,C.blue,C.green,C.coral,'#7c9bff'];let g='';
 for(let i=0;i<n;i++){const a=rnd(i*3.1)*Math.PI*2, v=380+rnd(i*7.7)*620, vx=Math.cos(a)*v, vy=Math.sin(a)*v-520;
  const x=cx+vx*k, y=cy+vy*k+900*k*k, r=t*(4+rnd(i)*8)*60, o=1-seg(k,1.4,2.2);
  g+=`<rect x="-7" y="-4" width="${10+rnd(i*5)*8}" height="8" rx="2" fill="${cols[i%5]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})" opacity="${o.toFixed(2)}"/>`;}
 return g;
}
add(66.9,69.6,(t,d)=>{
 let g=bg(d,t);
 g+=pill(t,66.9,'ধাপ ০৮');
 g+=kline(t,[['পেজটা',T(208)],['রিফ্রেশ',T(210)],['দিন',T(211)]],{y:HY.small,font:'B',size:46,fill:C.mute});
 const isA=t>=T(216);
 g+=kline(t,[['ব্যস!',T(212)]],{y:HY.big,size:120,fill:C.green,style:'slam',out:T(214)-.15,outDur:.2});
 g+=kline(t,[['অ্যাকাউন্ট',T(215)],['Active',T(216),'E']],{y:HY.big,size:112,fill:C.ink,colors:[0,C.green],style:'pop'});
 // browser window
 const spin=seg(t,T(210),T(210)+.55);
 const body=(()=>{let b='';
  b+=`<rect x="-300" y="24" width="600" height="46" rx="23" fill="#eef3ff"/>`+txt(-268,55,'muse.ai','U',22,'#2b3245','start','',500);
  b+=`<g transform="translate(270 47) rotate(${eio(spin)*360})"><path d="M-12 -4 A13 13 0 1 1 -4 12" stroke="${C.blue}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-18 -10 L-12 -2 L-4 -10" stroke="${C.blue}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  const showCard=t>=T(210)+.45;
  if(!showCard){b+=`<g opacity="${1-spin}"><rect x="-200" y="130" width="400" height="26" rx="13" fill="#eef1f8"/><rect x="-150" y="180" width="300" height="20" rx="10" fill="#eef1f8"/></g>`;}
  else{const ck=eo(seg(t,T(210)+.45,T(210)+.8));
   b+=`<g opacity="${ck}" transform="translate(0 ${(1-ck)*20})">${at(0,190,.85,museMark(d))}${txt(0,320,'Your Muse account','E',40,C.ink)}</g>`;
   const ap=pop(t,T(216),.45);
   if(ap.k>0){b+=at(0,385,ap.s,`<rect x="-92" y="-30" width="184" height="60" rx="30" fill="#e3f8ed"/><circle cx="-54" cy="0" r="9" fill="${C.green}"/>${txt(14,11,'Active','U',30,'#0b8a50','middle','',700)}`,ap.o);
    const rk=seg(t,T(216),T(216)+.9);b+=`<rect x="${-92-rk*60}" y="${355-rk*60}" width="${184+rk*120}" height="${60+rk*120}" rx="${30+rk*60}" fill="none" stroke="${C.green}" stroke-width="${6*(1-rk)}" opacity="${1-rk}"/>`;}
  }
  return b;})();
 const flash=Math.max(0,1-Math.abs(t-(T(210)+.3))/.18)*.6;
 g+=win(d,{x:540,y:770,w:680,h:560,title:'Muse AI',body});
 if(flash>0)g+=`<rect x="200" y="490" width="680" height="560" rx="30" fill="#fff" opacity="${flash}"/>`;
 if(t<T(210)+.3){const [cx,cy]=cpath(t,[[66.9,700,1000],[T(210)-.05,815,537]]);const c=click(t,T(210));g+=cursor(cx,cy,c.press,c.ring);}
 // mascot cheer
 const jump=isA?Math.abs(Math.sin((t-T(216))*7))*60*Math.exp(-(t-T(216))*1.2):0;
 g+=mascot(d,t,{x:170,y:1030-jump,s:.46,mood:isA?'wink':'happy',arm:isA?2:0,squash:isA&&jump<8?.6:0,look:1});
 g+=confetti(t,T(216),540,800);
 return g;
});
