/* scenes 2,3,5-11,13-15 */
const shake=(t,t0,a=10,d=.25)=>{const k=seg(t,t0,t0+d);return k>0&&k<1?Math.sin(t*90)*a*(1-k):0};
const fadeIn=(t,a,d=.25)=>eo(seg(t,a,a+d));
const typed=(t,t0,str,cps=14)=>str.slice(0,Math.max(0,Math.min(str.length,Math.floor((t-t0)*cps))));
const caret=t=>(Math.floor(t*2.2)%2)?'|':'';

/* ===== 2. Claude is expensive 11.0 – 15.45 ===== */
function shop(d,t){
 let g=`<rect x="-250" y="-250" width="500" height="520" rx="34" fill="#1a3fd6" opacity=".12" filter="url(#soft)"/>`;
 g+=`<rect x="-250" y="-260" width="500" height="520" rx="34" fill="#fff"/>`;
 // awning
 for(let i=0;i<8;i++)g+=`<path d="M${-250+i*62.5} -190 h62.5 v40 a31.25 31.25 0 0 1 -62.5 0z" fill="${i%2?'#fff':'#c9d3ea'}" stroke="#c9d3ea" stroke-width="2"/>`;
 g+=`<rect x="-250" y="-260" width="500" height="72" rx="34" fill="#fff"/><line x1="-250" y1="-189" x2="250" y2="-189" stroke="#e3e8f4" stroke-width="3"/>`;
 // raised sign board with the Claude logo
 g+=`<rect x="-150" y="-300" width="12" height="50" fill="#c9d3ea"/><rect x="138" y="-300" width="12" height="50" fill="#c9d3ea"/>
 <rect x="-235" y="-392" width="470" height="118" rx="30" fill="#1a3fd6" opacity=".12" filter="url(#soft6)" transform="translate(0 8)"/>
 <rect x="-235" y="-392" width="470" height="118" rx="30" fill="#fff" stroke="#e3e8f4" stroke-width="3"/>
 <image href="assets/claude_wordmark.png" x="-185" y="-375" width="370" height="85"/>`;
 // door
 g+=`<rect x="-110" y="-80" width="220" height="300" rx="16" fill="#eef2fb" stroke="#d5ddee" stroke-width="4"/><rect x="-86" y="-56" width="172" height="120" rx="10" fill="#dfe7f7"/><circle cx="72" cy="90" r="9" fill="#98a2b3"/>`;
 // padlock
 const lk=pop(t,T(35)+.08,.4);
 if(lk.k>0)g+=at(0,110,lk.s,`<path d="M-26 -6 v-24 a26 26 0 0 1 52 0 v24" stroke="#98a2b3" stroke-width="11" fill="none"/><rect x="-42" y="-8" width="84" height="70" rx="14" fill="${C.red}"/><circle cy="22" r="9" fill="#fff"/><rect x="-3" y="24" width="6" height="18" fill="#fff"/>`,lk.o);
 // price tag swinging
 const tk=seg(t,T(38)-.05,T(38)+.25);
 if(tk>0){const sw=Math.sin((t-T(38))*7)*18*Math.exp(-(t-T(38))*1.4);
  g+=`<g transform="translate(170 -150) rotate(${-12+sw})" opacity="${clamp(tk*3)}"><line x1="0" y1="0" x2="0" y2="40" stroke="#98a2b3" stroke-width="3"/><g transform="translate(0 ${40+(1-eo(tk))*-60})"><path d="M-60 0 h120 v90 h-120z" fill="${C.gold}" rx="12"/><circle cx="0" cy="16" r="7" fill="#fff"/>${txt(0,72,'$$$','E',44,'#0f1729')}</g></g>`;}
 return g;
}
function bill(x,y,r,s=1,o=1){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${o}"><rect x="-60" y="-30" width="120" height="60" rx="8" fill="#5fbf7f"/><rect x="-52" y="-22" width="104" height="44" rx="5" fill="none" stroke="#e8f7ee" stroke-width="3"/>${txt(0,14,'$','E',36,'#e8f7ee')}</g>`}
function stamp(t,t0,label,x,y,rot=-12,col=C.red,size=72){
 const k=seg(t,t0-.06,t0+.08); if(k<=0)return '';
 const sc=lerp(2.2,1,eo(k)), w=mw(label,'H',size)+70;
 return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})" opacity="${clamp(k*3)}"><rect x="${-w/2}" y="${-size*.75}" width="${w}" height="${size*1.45}" rx="16" fill="#fff" opacity=".85"/><rect x="${-w/2}" y="${-size*.75}" width="${w}" height="${size*1.45}" rx="16" fill="none" stroke="${col}" stroke-width="9"/><rect x="${-w/2+12}" y="${-size*.75+12}" width="${w-24}" height="${size*1.45-24}" rx="10" fill="none" stroke="${col}" stroke-width="3"/>${txt(0,size*.33,label,'H',size,col)}</g>`;
}
add(11.0,15.45,(t,d)=>{
 let g=bg(d,t);
 g+=kline(t,[['ক্লড',T(35)],['এখন',T(36)],['ভালোই',T(37)]],{y:HY.small,font:'B',size:50,fill:C.mute,out:T(39)-.35,outDur:.2});
 g+=kline(t,[['সবার',T(39)],['পক্ষে',T(40)],['ডলার',T(41)],['খরচ',T(42)],['সম্ভব না',T(46)]],{y:HY.small,font:'B',size:50,fill:C.mute,colors:[0,0,C.red,0,C.red]});
 g+=kline(t,[['এক্সপেন্সিভ!',T(38)]],{y:HY.big,size:118,fill:C.red,style:'slam'});
 const sk=seg(t,11.0,11.45), sh=shake(t,T(46),12);
 g+=`<g transform="translate(${540+sh} ${820+(1-eo(sk))*500})" opacity="${clamp(sk*3)}">${shop(d,t)}</g>`;
 // bills fly away
 const bk=seg(t,T(41),T(41)+1.4); if(bk>0)[0,1,2].forEach(i=>{const k=clamp(bk-i*.12);if(k>0)g+=bill(820-i*30+k*300,1000-k*520-i*40,-20+k*90+i*20,.9,1-seg(k,.7,1));});
 g+=stamp(t,T(46),'সম্ভব না',540,800,-12);
 g+=mascot(d,t,{x:170,y:1000+(1-eo(seg(t,11.3,11.8)))*300,s:.62,pose:'bust',mood:t>T(38)?'sad':'wow',look:1});
 return g;
});

/* ===== 3. Muse is the free option 15.45 – 23.5 ===== */
function museCard(d,t){
 let g=`<rect x="-300" y="-180" width="600" height="380" rx="40" fill="#1a3fd6" opacity=".16" filter="url(#soft)"/><rect x="-300" y="-200" width="600" height="380" rx="40" fill="#fff"/>`;
 g+=at(-170,-30,1,museMark(d))+txt(-80,-40,'Muse AI','E',64,C.ink,'start')+txt(-80,10,'by Meta','U',30,C.mute,'start','',500);
 g+=`<rect x="-250" y="70" width="500" height="80" rx="24" fill="#e3f8ed"/>`+txt(0,126,'০ টাকা','H',56,'#0b8a50');
 return g;
}
function workChip(t,x,y,label,icon,t0){
 const p=pop(t,t0,.4); if(p.k<=0)return '';
 const ic={video:`<rect x="-16" y="-12" width="22" height="24" rx="4" fill="#fff"/><path d="M8 -6 l12 -7 v26 l-12 -7z" fill="#fff"/>`,
  design:`<circle cx="-6" cy="-4" r="9" fill="#fff"/><rect x="0" y="0" width="16" height="16" rx="3" fill="#fff" opacity=".8"/>`,
  write:`<path d="M-14 12 l4 -14 l18 -18 l10 10 l-18 18z" fill="#fff"/>`}[icon];
 const w=mw(label,'B',38)+120;
 return at(x,y,p.s,`<rect x="${-w/2}" y="-40" width="${w}" height="80" rx="40" fill="#fff" stroke="${C.line}" stroke-width="2"/><circle cx="${-w/2+42}" r="26" fill="${C.blue}"/><g transform="translate(${-w/2+42} 0)">${ic}</g>${txt(-w/2+82,13,label,'B',38,C.ink,'start')}`,p.o);
}
add(15.45,23.5,(t,d)=>{
 let g=bg(d,t);
 const A=t<T(59)-.1;
 g+=kline(t,[['বিনামূল্যে',T(49)],['ক্লডের',T(50)],['বিকল্প',T(51)]],{y:HY.small,font:'B',size:50,fill:C.mute,colors:[C.green],out:T(59)-.25});
 g+=kline(t,[['মেটার',T(53)],['Muse AI',T(54),'E']],{y:HY.big,size:112,fill:C.ink,colors:[0,C.blue],style:'pop',out:T(59)-.25});
 g+=kline(t,[['ক্রিয়েটিভ',T(63)],['প্রায়',T(64)],['সব',T(65)],['কাজ',T(66)]],{y:HY.big,size:104,fill:C.ink,colors:[0,0,C.blue]});
 g+=kline(t,[['যা যা করা যায়',T(59)-.1]],{y:HY.small,font:'B',size:50,fill:C.mute});
 // Claude shop leaves left
 const lk=seg(t,15.45,15.95); if(lk<1)g+=`<g transform="translate(${540-eio(lk)*900} 820) scale(${1-.2*lk})" opacity="${1-lk}">${shop(d,T(46)+.8)}${stamp(T(46)+1,T(46),'সম্ভব না',0,40,-12)}</g>`;
 if(A){const fk=seg(t,T(49)-.05,T(49)+.45);
  if(fk>0){const sx=Math.abs(Math.cos((1-eo(fk))*Math.PI/2*1.0));g+=`<g transform="translate(540 760) scale(${(.3+.7*eo(fk))*sx} ${.3+.7*eo(fk)})">${museCard(d,t)}</g>`;
   const dk=pop(t,T(56),.4);if(dk.k>0)g+=at(540,1010,dk.s,chip(0,0,'দারুণ একটা অপশন',{icon:'ok',size:38}),dk.o*(1-seg(t,T(59)-.25,T(59)-.1)));}
  g+=mascot(d,t,{x:880,y:1040,s:.5*eo(seg(t,T(54),T(54)+.4)),mood:'happy',arm:1,look:-1});
 } else {
  const ck=seg(t,T(59)-.1,T(59)+.35);
  const cid=clip(d,`<rect x="-430" y="-226" width="860" height="452" rx="34"/>`);
  g+=`<g transform="translate(540 ${700+(1-eo(ck))*80}) scale(${.92+.08*eo(ck)})" opacity="${eo(ck)}"><rect x="-430" y="-206" width="860" height="452" rx="34" fill="#1a3fd6" opacity=".18" filter="url(#soft)"/><g clip-path="${cid}"><image href="assets/muse_desk.jpg" x="-430" y="-226" width="860" height="452" preserveAspectRatio="xMidYMid slice" transform="scale(${1+.04*seg(t,T(59),23.5)})"/></g>
  <rect x="-410" y="-206" width="${mw('Muse · Creating…','U',24,600)+76}" height="48" rx="24" fill="#fff" opacity=".94"/><circle cx="-382" cy="-182" r="8" fill="${C.blue}" opacity="${.5+.5*Math.sin(t*8)}"/>${txt(-364,-174,'Muse · Creating…','U',24,C.ink,'start','',600)}</g>`;
  g+=workChip(t,300,1035,'ভিডিও','video',T(59));
  g+=workChip(t,700,1035,'ডিজাইন','design',T(61));
  g+=workChip(t,540,1125,'লেখালেখি','write',T(62));
 }
 return g;
});

/* ===== 5. muse.ai 29.25 – 32.5 ===== */
function browser(d,t,url,body,{y=770,h=560,cur=true}={}){
 const b=`<rect x="-400" y="22" width="800" height="54" rx="27" fill="#eef3ff"/><circle cx="-368" cy="49" r="9" fill="none" stroke="#8a94a8" stroke-width="3"/>${txt(-344,58,url+(cur?caret(t):''),'U',26,'#2b3245','start','',500)}`+body;
 return win(d,{x:540,y,w:880,h,title:'New tab',body:b});
}
add(29.25,32.5,(t,d)=>{
 let g=bg(d,t);
 g+=pill(t,T(89)-.1,'ধাপ ০২');
 g+=kline(t,[['কানেক্ট',T(89)],['হওয়ার',T(90)],['পর',T(91)],['যাবেন',T(93)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 g+=kline(t,[['muse.ai',T(94),'E']],{y:HY.big,size:130,fill:C.blue,style:'pop'});
 const wk=seg(t,29.3,29.75);
 const url=typed(t,T(94)-.2,'muse.ai',11);
 const loaded=t>T(94)+.95, lk=seg(t,T(94)+.95,T(94)+1.4);
 let body='';
 if(loaded){body+=`<rect x="-400" y="${76+2}" width="${800*clamp(lk*1.5)}" height="5" fill="${C.blue}" opacity="${1-seg(lk,.7,1)}"/>`;
  body+=`<g opacity="${eo(lk)}" transform="translate(0 ${(1-eo(lk))*24})">${at(0,200,.9,museMark(d))}${txt(0,330,'Muse AI','E',56,C.ink)}${txt(0,378,'Create anything. Free.','U',28,C.mute,'middle','',500)}<rect x="-130" y="410" width="260" height="64" rx="32" fill="${C.blue}"/>${txt(0,452,'Sign up','U',28,'#fff','middle','',700)}</g>`;}
 else body+=`<g opacity=".5"><rect x="-200" y="170" width="400" height="26" rx="13" fill="#eef1f8"/><rect x="-140" y="220" width="280" height="20" rx="10" fill="#eef1f8"/></g>`;
 g+=`<g transform="translate(0 ${(1-eo(wk))*400})" opacity="${clamp(wk*3)}">${browser(d,t,url,body,{cur:!loaded})}</g>`;
 if(loaded){const [cx,cy]=cpath(t,[[T(94)+1.2,780,1100],[32.35,560,1150]]);g+=cursor(cx,cy,0,0);}
 return g;
});

/* ===== 6. sign up with a fresh email 32.5 – 40.45 ===== */
function field(x,y,w,label,val,{focus=false,blur=false}={}){
 let g=txt(x,y-14,label,'U',22,C.mute,'start','',600)+`<rect x="${x}" y="${y}" width="${w}" height="64" rx="14" fill="#fff" stroke="${focus?C.blue:'#d5ddee'}" stroke-width="${focus?4:2}"/>`;
 return g+txt(x+22,y+42,val,'U',28,C.ink,'start','',500);
}
function choiceChip(t,y,label,ok,t0){
 const p=pop(t,t0,.4); if(p.k<=0)return '';
 const sh=!ok?shake(t,t0+.2,10,.35):0;
 return at(540+sh,y,p.s,chip(0,0,label,{icon:ok?'ok':'no',iconCol:ok?C.green:C.red,size:38,col:ok?C.ink:C.red,stroke:ok?C.line:'#fbc9c4',fill:ok?'#fff':'#fff5f4'}),p.o);
}
add(32.5,40.45,(t,d)=>{
 let g=bg(d,t);
 g+=pill(t,32.55,'ধাপ ০৩');
 g+=kline(t,[['সাইন',T(97)],['আপের',T(98)],['জন্য',T(99)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 g+=kline(t,[['নতুন',T(100)],['ইমেইল',T(102)]],{y:HY.big,size:118,fill:C.ink,colors:[C.blue],style:'pop'});
 const em=typed(t,T(102),'newmail2026@gmail.com',16);
 const body=`${at(-330,62,.42,museMark(d))}${txt(-290,74,'Create account','E',36,C.ink,'start')}${field(-330,140,660,'Email',em+(t<T(102)+1.6?caret(t):''),{focus:true})}<rect x="-330" y="240" width="660" height="64" rx="32" fill="${em.length>=21?C.blue:'#c7d4f7'}"/>${txt(0,282,'Continue','U',28,'#fff','middle','',700)}`;
 const wk=seg(t,32.5,32.9);
 g+=`<g transform="translate(0 ${(1-eo(wk))*300})" opacity="${clamp(wk*3)}">${win(d,{x:540,y:620,w:760,h:380,title:'Muse AI · Sign up',body})}</g>`;
 g+=choiceChip(t,890,'কখনো ফেসবুকে ব্যবহার হয়নি',true,T(106));
 g+=choiceChip(t,990,'ফেসবুকে চালু থাকা ইমেইল',false,T(114));
 g+=choiceChip(t,1090,'পুরোনো, এখন অব্যবহৃত ইমেইল',true,T(123));
 return g;
});

/* ===== 7. DOB documents: everyone stops here 40.45 – 47.2 (turning scene) ===== */
function verifyBody(d,t,{skip=0,docOut=0,dim=0}={}){
 let b=`${txt(-330,72,'Verify your age','E',36,C.ink,'start')}${txt(-330,128,'Date of birth','U',22,C.mute,'start','',600)}`;
 ['01','01','YYYY'].forEach((v,i)=>{b+=`<rect x="${-330+i*228}" y="${144}" width="204" height="64" rx="14" fill="#fff" stroke="#d5ddee" stroke-width="2"/>`+txt(-330+i*228+102,186,v,'U',28,i==2?'#a5afc4':C.ink,'middle','',600);});
 // upload box
 b+=`<rect x="-330" y="236" width="660" height="110" rx="16" fill="#fff5f4" stroke="${C.red}" stroke-width="3" stroke-dasharray="12 8"/>`;
 const dx=docOut*700;
 b+=`<g transform="translate(${dx} 0)" opacity="${1-docOut}"><rect x="-306" y="256" width="58" height="70" rx="8" fill="#fff" stroke="${C.red}" stroke-width="3"/><path d="M-292 280 h30 M-292 294 h30 M-292 308 h20" stroke="${C.red}" stroke-width="3"/>${txt(-226,288,'Upload ID document','U',28,C.ink,'start','',700)}${txt(-226,322,'Required for verification','U',21,C.mute,'start','',500)}</g>`;
 // gear in the corner
 b+=`<g transform="translate(350 -32)"><circle r="17" fill="none" stroke="#8a94a8" stroke-width="5" stroke-dasharray="7 4"/><circle r="7" fill="#8a94a8"/></g>`;
 return b;
}
function person(x,y,s,col){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-36" r="16" fill="${col}"/><path d="M-26 20 q0 -40 26 -40 q26 0 26 40z" fill="${col}"/></g>`}
add(40.45,47.2,(t,d)=>{
 let g=bg(d,t);
 const st=t>=T(140);
 g+=kline(t,[['ইমেইল',T(126)],['দেওয়ার',T(127)],['পরই',T(128)]],{y:HY.small,font:'B',size:50,fill:C.mute,out:T(137)-.15});
 g+=kline(t,[['সাথে',T(136)],['ডকুমেন্টস',T(137)]],{y:HY.small,font:'B',size:50,fill:C.red,out:T(140)-.15});
 g+=kline(t,[['ডেট',T(131)],['অফ',T(132)],['বার্থ',T(133)]],{y:HY.big,size:116,fill:C.red,style:'pop',out:T(139),outDur:.2});
 g+=kline(t,[['সবাই',T(140)],['আটকায়',T(141)],['এখানেই',T(141)+.25]],{y:HY.big,size:110,fill:C.ink,colors:[0,C.red],out:T(143)-.12,outDur:.15});
 g+=kline(t,[['আমরা',T(143)],['ডকুমেন্টস',T(145)],['দিব না',T(146)]],{y:HY.big,size:110,fill:C.ink,colors:[0,0,C.red],style:'slam'});
 const docOut=eio(seg(t,T(145),T(145)+.4));
 const sh=shake(t,T(146),14,.3);
 const body=verifyBody(d,t,{docOut});
 const wk=seg(t,40.45,40.85);
 g+=`<g transform="translate(${sh} ${(1-eo(wk))*300})" opacity="${clamp(wk*3)}">${win(d,{x:540,y:640,w:760,h:420,title:'Muse AI · Verify your age',body})}</g>`;
 // stuck crowd behind a red barrier
 const ck=seg(t,T(141)-.1,T(141)+.3), co=1-seg(t,T(143),T(143)+.3);
 if(ck>0&&co>0){
  let cr='';for(let i=0;i<9;i++)cr+=person(250+i*72,1010+((i%2)*14),1.25,i===4?C.blue:'#9aa6c2');
  const by=lerp(860,945,eo(ck));
  cr+=`<rect x="150" y="${by-22}" width="780" height="44" rx="10" fill="${C.red}"/>`;
  for(let i=0;i<11;i++)cr+=`<path d="M${160+i*72} ${by+22} l26 -44 h26 l-26 44z" fill="#fff" opacity=".85"/>`;
  g+=`<g opacity="${clamp(ck*3)*co}">${cr}</g>`;
 }
 g+=stamp(t,T(146),'SKIP',640,790,-10,C.red,74);
 g+=mascot(d,t,{x:860,y:1110+(1-eo(seg(t,T(140),T(140)+.4)))*300-(t>T(146)?20:0),s:.5,pose:'bust',mood:t>T(146)+.1?'wink':'sad',look:-1});
 return g;
});

/* ===== 8. the settings gear in the corner 47.2 – 50.25 ===== */
add(47.2,50.25,(t,d)=>{
 let g=bg(d,t);
 g+=pill(t,47.25,'ধাপ ০৪');
 g+=kline(t,[['সোজা',T(148)],['কর্নারে',T(149)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 g+=kline(t,[['সেটিংস',T(151)],['আইকনে',T(152)],['ক্লিক',T(155)]],{y:HY.big,size:110,fill:C.ink,colors:[C.blue,0,C.blue],style:'pop'});
 const z=eio(seg(t,47.35,48.3));
 const gx=540+350, gy=640-210+60-32; // gear in frame coords
 const body=verifyBody(d,t,{docOut:1});
 let w=win(d,{x:540,y:640,w:760,h:420,title:'Muse AI · Verify your age',body})+stamp(t,T(146),'SKIP',640,790,-10,C.red,74);
 // glow ring + spin on the gear
 const gk=seg(t,T(151),T(151)+.5);
 if(gk>0)w+=`<circle cx="${gx}" cy="${gy}" r="${30+12*Math.sin(t*6)}" fill="none" stroke="${C.blue}" stroke-width="5" opacity="${eo(gk)}"/><circle cx="${gx}" cy="${gy}" r="26" fill="${C.blue}" opacity=".12"/>`;
 if(t>T(155))w+=`<g transform="translate(${gx} ${gy}) rotate(${(t-T(155))*360})"><circle r="17" fill="#fff" stroke="${C.blue}" stroke-width="5" stroke-dasharray="7 4"/><circle r="7" fill="${C.blue}"/></g>`;
 g+=cam(w,1+.45*z,gx,gy,(700-gx)*z,(620-gy)*z);
 if(t>48.3){const [cx,cy]=cpath(t,[[48.4,820,1100],[T(155)-.05,706,628]]);const c=click(t,T(155));g+=cursor(cx,cy,c.press,c.ring);}
 return g;
});

/* ===== 9. Settings modal -> Accounts Centre (from the user's screenshot) 50.25 – 52.95 ===== */
function settingsModal(d,t){
 let b='';
 b+=txt(-390,70,'Settings','U',34,C.ink,'start','',700);
 const items=[['General',1],['Help and support',0],['Legal and safety',0]];
 items.forEach(([s,sel],i)=>{const y=110+i*66;if(sel)b+=`<rect x="-406" y="${y}" width="290" height="54" rx="14" fill="#e9edf5"/>`;
  b+=`<circle cx="-378" cy="${y+27}" r="11" fill="none" stroke="#3a4355" stroke-width="3"/>`+txt(-354,y+36,s,'U',24,C.ink,'start','',sel?700:500);});
 b+=txt(-390,470,'Log out','U',24,C.ink,'start','',600);
 b+=`<line x1="-100" y1="20" x2="-100" y2="500" stroke="${C.line}" stroke-width="2"/>`;
 b+=txt(-60,70,'General','U',34,C.ink,'start','',700);
 b+=`<rect x="-62" y="104" width="470" height="96" rx="18" fill="#f1f3f8"/><circle cx="-14" cy="152" r="20" fill="none" stroke="#3a4355" stroke-width="3"/><circle cx="-14" cy="146" r="7" fill="#3a4355"/>`;
 b+=txt(22,144,'Accounts Centre','U',27,C.ink,'start','',700)+txt(22,176,'Password, security, personal details','U',19,C.mute,'start','',500);
 b+=`<path d="M378 140 l14 -14 M382 126 h10 v10" stroke="#3a4355" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 b+=`<path d="M380 -36 l18 18 M398 -36 l-18 18" stroke="#3a4355" stroke-width="3" stroke-linecap="round"/>`;
 // red highlight drawn like a pen
 const rk=seg(t,T(162)-.15,T(162)+.45);
 if(rk>0){const per=2*(500+120);b+=`<rect x="-72" y="94" width="490" height="116" rx="6" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="${per}" stroke-dashoffset="${per*(1-eo(rk))}"/>`;}
 return b;
}
add(50.25,52.95,(t,d)=>{
 let g=bg(d,t);
 g+=pill(t,50.3,'ধাপ ০৪');
 g+=kline(t,[['এরপর',T(157)],['চলে',T(160)],['যান',T(161)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 g+=kline(t,[['Accounts Centre',T(162),'E']],{y:HY.big,size:104,fill:C.blue,style:'pop'});
 const mk=seg(t,50.25,50.6);
 g+=`<rect width="${W}" height="${H}" fill="#0f1729" opacity="${.12*eo(mk)}"/>`;
 g+=`<g transform="translate(540 760) scale(${.9+.1*eo(mk)}) translate(-540 -760)" opacity="${clamp(mk*3)}">${win(d,{x:540,y:760,w:900,h:580,title:'Muse AI · Settings',body:settingsModal(d,t)})}</g>`;
 const [cx,cy]=cpath(t,[[50.6,820,1120],[T(164)-.05,700,640]]);const c=click(t,T(164));g+=cursor(cx,cy,c.press,c.ring);
 return g;
});

/* ===== 10. KEY MOMENT: VPN off 52.95 – 58.05 ===== */
add(52.95,58.05,(t,d)=>{
 const tOff=T(175);
 // 8-frame freeze right after the press
 const tv=(t>tOff+.03&&t<tOff+.03+8/30)?tOff+.03:t;
 const dim=seg(tv,tOff,tOff+.2)*(1-seg(tv,56.6,57.2));
 let g=bg(d,tv,{dim:.28*dim});
 g+=pill(tv,53.0,'ধাপ ০৫',150,C.red);
 g+=kline(tv,[['এখানে',T(167)],['এসে',T(168)],['একটা',T(170)]],{y:HY.small,font:'B',size:50,fill:C.mute,out:T(174)-.1});
 g+=kline(tv,[['এর',T(178)],['কাজ',T(179)],['আপাতত',T(180)],['শেষ',T(181)]],{y:HY.small,font:'B',size:50,fill:'#667085'});
 const pulse=tv>T(171)&&tv<T(174)?1+.04*Math.sin(tv*14):1;
 g+=`<g transform="translate(540 ${HY.big-36}) scale(${pulse}) translate(-540 ${-(HY.big-36)})">${kline(tv,[['জরুরি!',T(171)]],{y:HY.big,size:124,fill:C.red,style:'slam',out:T(174)-.05,outDur:.15})}</g>`;
 g+=kline(tv,[['VPN',T(174),'E'],['ডিসকানেক্ট',T(175)]],{y:HY.big,size:112,fill:'#344054',style:'slam'});
 const off=tv>=tOff;
 const pr=click(tv,tOff);
 const screen=urbanApp(d,tv,{conn:off?0:1,connecting:0,pressT:pr.press,tim:off?0:(tv-50)});
 const pk=seg(t,53.0,53.5);
 g+=`<g ${off?'filter="url(#grey)"':''}>`+phone(d,540,790+lerp(600,0,spring(pk)),.82,screen)+'</g>';
 if(tv>T(172)){const [cx,cy]=cpath(tv,[[T(172),780,1110],[tOff-.05,560,830]]);g+=cursor(cx,cy,pr.press,pr.ring);}
 if(off){const rk=seg(tv,tOff,tOff+.8);g+=`<circle cx="540" cy="${790-0.82*35}" r="${110+rk*160}" fill="none" stroke="#667085" stroke-width="${8*(1-rk)}" opacity="${1-rk}"/>`;
  const ck=pop(tv,tOff+.35,.4);g+=at(870,560,ck.s,chip(0,0,'OFF',{font:'E',size:34,col:'#fff',fill:'#667085',stroke:'#667085'}),ck.o);}
 return g;
});

/* ===== 11. Login and security -> Contact info -> number -> OTP 58.05 – 66.9 ===== */
function metaPage(d,t,phase){
 // dark page modelled on the user's screenshot
 let b=`<rect x="-450" y="0" width="900" height="560" fill="#1f1f1f"/>`;
 b+=txt(-420,52,'Meta Account','U',30,'#fff','start','',700);
 const nav=['Home','Login and security','Your information','Meta Pay','Manage account'];
 const selK=seg(t,T(183)-.05,T(183)+.25);
 nav.forEach((s,i)=>{const y=90+i*64;
  if(i===1)b+=`<rect x="-432" y="${y}" width="300" height="52" rx="14" fill="#e2e2e4" opacity="${.25+.75*eo(selK)}"/>`;
  b+=`<circle cx="-404" cy="${y+26}" r="10" fill="none" stroke="${i===1&&selK>0?'#1f1f1f':'#cfcfcf'}" stroke-width="3"/>`+txt(-382,y+35,s,'U',22,i===1&&selK>.5?'#111':'#eaeaea','start','',600);});
 b+=`<line x1="-112" y1="20" x2="-112" y2="540" stroke="#333" stroke-width="2"/>`;
 if(phase===0){
  b+=txt(-84,58,'Login and security','U',30,'#fff','start','',700);
  b+=txt(-84,112,'Login & recovery','U',22,'#fff','start','',700);
  const rows=['Contact info','Change password','Two-factor authentication','Passkey'];
  b+=`<rect x="-86" y="134" width="510" height="${rows.length*66}" rx="16" fill="#262626" stroke="#3d3d3d" stroke-width="2"/>`;
  rows.forEach((r,i)=>{const y=134+i*66;if(i===0)b+=`<rect x="-86" y="${y}" width="510" height="66" rx="16" fill="#383838"/>`;
   if(i)b+=`<line x1="-86" y1="${y}" x2="424" y2="${y}" stroke="#3d3d3d" stroke-width="2"/>`;
   b+=txt(-62,y+42,r,'U',23,'#f2f2f2','start','',600)+`<path d="M398 ${y+26} l8 8 l-8 8" stroke="#aaa" stroke-width="3" fill="none"/>`;});
  // red arrow drawn toward Contact info
  const ak=seg(t,T(190)-.25,T(190)+.25);
  if(ak>0){const L=300;b+=`<path d="M360 -10 L160 150" stroke="${C.red}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-eo(ak))}"/>`;
   if(ak>.8)b+=`<path d="M160 150 l30 -6 M160 150 l8 -29" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>`;}
 } else {
  b+=txt(-84,58,'Contact info','U',30,'#fff','start','',700)+txt(-84,92,'Add a mobile number','U',21,'#aaa','start','',500);
  b+=txt(-84,140,'Mobile number','U',20,'#bbb','start','',600);
  b+=`<rect x="-86" y="152" width="510" height="64" rx="14" fill="#fff"/><rect x="-74" y="164" width="40" height="40" rx="20" fill="#006a4e"/><circle cx="-56" cy="184" r="10" fill="#f42a41"/>`;
  const num=typed(t,T(194),'1712345642',12);
  b+=txt(-22,195,'+880 '+num,'U',26,'#111','start','',600);
  if(num.length>4)b+=`<rect x="${-22+mw('+880 17','U',26,600)}" y="166" width="${mw('123456','U',26,600)}" height="36" rx="8" fill="#c8ccd6" filter="url(#soft6)"/>`;
  const ad=t>T(197);
  b+=`<rect x="-86" y="232" width="510" height="56" rx="28" fill="${ad?C.blue:'#3a4a7a'}"/>`+txt(170,268,ad&&t>T(197)+.25?'Number added ✓':'Add number','U',24,'#fff','middle','',700);
  if(phase===2){
   b+=txt(-84,334,'Enter the 6-digit code','U',21,'#ddd','start','',600);
   const dg='482719';
   for(let i=0;i<6;i++){const ti=T(203)+.1+i*.1, on=t>=ti;
    b+=`<rect x="${-86+i*86}" y="352" width="72" height="80" rx="14" fill="#fff" stroke="${on?C.blue:'#555'}" stroke-width="3"/>`;
    if(on)b+=`<g opacity="${eo(seg(t,ti,ti+.12))}">${txt(-50+i*86,406,dg[i],'E',40,'#111')}</g>`;}
   const vk=t>=T(205);
   b+=`<rect x="-86" y="452" width="510" height="56" rx="28" fill="${vk?C.green:C.blue}"/>`+txt(170,488,vk?'Verified ✓':'Verify','U',24,'#fff','middle','',700);
  }
 }
 return b;
}
add(58.05,66.9,(t,d)=>{
 let g=bg(d,t);
 const ph=t<61.2?0:t<64.25?1:2;
 g+=pill(t,58.1,ph<2?'ধাপ ০৬':'ধাপ ০৭');
 g+=kline(t,[['লগইন',T(183)],['অ্যান্ড',T(184)],['সিকিউরিটি',T(185)]],{y:HY.small,font:'B',size:50,fill:C.mute,out:61.15,outDur:.15});
 g+=kline(t,[['Contact info',T(190),'E']],{y:HY.big,size:108,fill:C.blue,style:'pop',out:61.15,outDur:.15});
 g+=kline(t,[['মোবাইল',T(195)],['নাম্বার',T(196)],['অ্যাড',T(197)],['করুন',T(198)]],{y:HY.small,font:'B',size:50,fill:C.mute,out:64.2,outDur:.15});
 g+=kline(t,[['বাংলাদেশি',T(194)],['নাম্বার',T(196)]],{y:HY.big,size:112,fill:C.ink,colors:[C.green],style:'pop',out:64.2,outDur:.15});
 g+=kline(t,[['নাম্বারে',T(199)],['ওটিপি',T(201)],['আসবে',T(202)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 g+=kline(t,[['OTP',T(203),'E'],['দিয়ে',T(204)],['ভেরিফাই',T(205)]],{y:HY.big,size:112,fill:C.ink,colors:[C.blue,0,C.green],style:'pop'});
 const wk=seg(t,58.05,58.45);
 const sw=ph>0?seg(t,61.2,61.5):1;
 g+=`<g transform="translate(0 ${(1-eo(wk))*300})" opacity="${clamp(wk*3)}">${win(d,{x:540,y:770,w:900,h:620,title:'Accounts Centre',dark:true,body:`<g opacity="${eo(sw)}">${metaPage(d,t,ph)}</g>`})}</g>`;
 // SMS toast
 const sk=seg(t,T(201)-.05,T(201)+.35), so=1-seg(t,T(205)-.1,T(205)+.2);
 if(sk>0&&so>0){const y=lerp(380,470,eo(sk))+Math.sin(t*60)*(t<T(201)+.6?3:0);
  g+=`<g opacity="${clamp(sk*3)*so}" transform="translate(540 ${y})"><rect x="-330" y="-50" width="660" height="100" rx="26" fill="#1a3fd6" opacity=".18" filter="url(#soft6)"/><rect x="-330" y="-56" width="660" height="100" rx="26" fill="#fff"/><rect x="-306" y="-34" width="56" height="56" rx="14" fill="${C.green}"/><path d="M-292 -16 h28 v18 h-18 l-10 8z" fill="#fff"/>${txt(-230,-12,'Messages · now','U',20,C.mute,'start','',600)}${txt(-230,22,'Your Meta code is 48•••9','U',26,C.ink,'start','',700)}</g>`;}
 // cursor
 if(ph===0){const [cx,cy]=cpath(t,[[58.5,820,1150],[T(183)-.05,330,600],[T(191)-.1,560,690]]);const c=t>T(186)?click(t,T(191)):click(t,T(183));g+=cursor(cx,cy,c.press,c.ring);}
 if(ph===1){const [cx,cy]=cpath(t,[[61.3,820,1150],[T(197)-.05,700,780]]);const c=click(t,T(197));g+=cursor(cx,cy,c.press,c.ring);}
 return g;
});

/* ===== 13. condition: 1 billion tokens, pinned link, code ZW3CFJ 69.6 – 77.0 ===== */
function counterNum(t,t0,t1){const k=eio(seg(t,t0,t1));const v=Math.round(1e9*Math.pow(k,2.2));return v.toLocaleString('en-US')}
add(69.6,77.0,(t,d)=>{
 let g=bg(d,t);
 const B=t>=T(228)-.15;
 g+=kline(t,[['তবে',T(217)],['একটা',T(218)],['ছোট',T(219)],['শর্ত',T(220)]],{y:HY.small,font:'B',size:50,fill:C.mute,colors:[0,0,0,C.red],out:T(228)-.2});
 g+=kline(t,[['১',T(223)],['বিলিয়ন',T(224)],['টোকেন',T(225)]],{y:HY.big,size:120,fill:C.ink,colors:[C.blue,C.blue],style:'pop',out:T(228)-.2});
 g+=kline(t,[['পিন',T(228)],['কমেন্টে',T(229)],['লিংক',T(232)]],{y:HY.small,font:'B',size:50,fill:C.mute,out:T(236)-.15});
 g+=kline(t,[['অথবা',T(236)],['রেফারেল',T(237)],['কোড',T(238)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 // counter card
 const ck=seg(t,69.75,70.15), co=1-seg(t,T(228)-.2,T(228)+.15);
 if(ck>0&&co>0){
  const n=counterNum(t,T(223),T(225)+.9);
  g+=`<g opacity="${clamp(ck*3)*co}" transform="translate(540 ${700+(1-eo(ck))*80})"><rect x="-430" y="-120" width="860" height="240" rx="40" fill="#1a3fd6" opacity=".16" filter="url(#soft)"/><rect x="-430" y="-140" width="860" height="240" rx="40" fill="#fff"/>${at(-340,-80,.32,museMark(d))}${txt(-300,-68,'FREE TOKENS','U',26,C.mute,'start','',700)}${txt(0,50,n,'E',104,C.ink)}</g>`;
  if(t>T(225)+.9)g+=at(540,920,pop(t,T(225)+.9,.4).s,chip(0,0,'ফ্রিতে',{icon:'ok',size:38,col:C.green}),1);
 }
 if(B){
  // pinned comment card
  const pk=seg(t,T(228)-.15,T(228)+.2);
  const cy=lerp(560,610,eo(pk));
  g+=`<g opacity="${clamp(pk*3)}" transform="translate(540 ${cy})"><rect x="-420" y="-86" width="840" height="190" rx="30" fill="#1a3fd6" opacity=".14" filter="url(#soft6)"/><rect x="-420" y="-100" width="840" height="190" rx="30" fill="#fff"/>
  <circle cx="-350" cy="-40" r="34" fill="#dfe7ff"/>${txt(-350,-30,'স','B',34,C.blue)}${txt(-298,-46,'সোহানুর রহমান','B',32,C.ink,'start')}${txt(-298,-10,'Pinned','U',22,C.mute,'start','',600)}
  ${txt(-370,60,'Muse AI রেফারেল লিংক:','B',32,C.ink,'start')}${txt(-30,60,'muse.ai/invite/…','U',30,C.blue,'start','',600)}<line x1="-30" y1="68" x2="${-30+mw('muse.ai/invite/…','U',30,600)}" y2="68" stroke="${C.blue}" stroke-width="2"/></g>`;
  const pin=seg(t,T(228)-.05,T(228)+.08);
  if(pin>0)g+=`<g transform="translate(${880} ${cy-110+(1-eo(pin))*-80}) rotate(25)" opacity="${clamp(pin*4)}"><circle r="26" fill="${C.red}"/><circle r="12" cx="-6" cy="-6" fill="#fff" opacity=".4"/><rect x="-4" y="24" width="8" height="40" rx="3" fill="#98a2b3"/></g>`;
  // coupon
  const qk=seg(t,T(237)-.1,T(237)+.35);
  if(qk>0){const s=lerp(.6,1,back(qk));
   g+=`<g transform="translate(540 880) scale(${s})" opacity="${clamp(qk*3)}"><rect x="-380" y="-110" width="760" height="220" rx="28" fill="${C.gold}"/><rect x="-360" y="-90" width="560" height="180" rx="18" fill="#fff8e6" stroke="#b7791f" stroke-width="3" stroke-dasharray="12 8"/><circle cx="220" cy="-110" r="22" fill="${C.bg1}"/><circle cx="220" cy="110" r="22" fill="${C.bg1}"/><line x1="220" y1="-80" x2="220" y2="80" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>${txt(-80,-36,'রেফারেল কোড','B',32,'#8a5a00')}${txt(-80,58,'ZW3CFJ','E',92,'#0f1729')}${txt(300,14,'রিডিম','H',42,'#0f1729')}</g>`;
   const rk=click(t,T(239));if(t>T(238))g+=cursor(...cpath(t,[[T(238),900,1120],[T(239)-.05,850,905]]),rk.press,rk.ring);}
 }
 g+=mascot(d,t,{x:B?880:150,y:(B?1085:1010)+(1-eo(seg(t,69.7,70.2)))*300,s:B?.42:.55,pose:'stand',mood:t>T(237)?'wink':'happy',look:1});
 return g;
});

/* ===== 14. closing joke 77.0 – 81.82 ===== */
function coin(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="34" ry="12" fill="#b7791f"/><ellipse rx="34" ry="12" fill="${C.gold}"/><ellipse rx="22" ry="7" fill="none" stroke="#fff3c4" stroke-width="3"/></g>`}
add(77.0,81.82,(t,d)=>{
 let g=bg(d,t);
 g+=kline(t,[['হ্যাঁ,',T(242)],['আমিও',T(245)],['কিছু',T(246)],['টোকেন',T(247)],['পাব',T(248)]],{y:HY.small,font:'B',size:50,fill:C.mute});
 g+=kline(t,[['লুকানোর',T(249)],['কিছু',T(250)],['নাই',T(251)]],{y:HY.big,size:112,fill:C.ink});
 // dialogue bubble, written word by word in the mascot's colour
 const bk=seg(t,T(252)-.1,T(252)+.2);
 if(bk>0){g+=`<g opacity="${clamp(bk*3)}" transform="translate(540 520) scale(${lerp(.7,1,back(bk))})"><path d="M-420 -90 h840 a40 40 0 0 1 40 40 v100 a40 40 0 0 1 -40 40 h-380 l-40 50 l-10 -50 h-410 a40 40 0 0 1 -40 -40 v-100 a40 40 0 0 1 40 -40z" fill="#fff" stroke="${C.coral}" stroke-width="5"/></g>`;
  g+=kline(t,[['মিলেমিশে',T(252)],['খাইতে',T(253)],['ক্ষতি',T(254)],['কী!',T(255)]],{y:545,font:'Q',size:86,fill:C.coral,style:'pop',maxW:820});}
 // two mascots and the plate of tokens
 const mk=eo(seg(t,77.0,77.5));
 const hopA=Math.max(0,Math.sin((t-T(245))*Math.PI/.4))*(t>T(245)&&t<T(245)+.4?40:0);
 const hopB=Math.max(0,Math.sin((t-T(255))*Math.PI/.35))*(t>T(255)&&t<T(255)+.35?60:0);
 g+=mascot(d,t,{x:300,y:900-hopA-hopB,s:.75*mk,pose:'full',mood:t>T(249)?'wink':'happy',look:1,arm:t>T(252)?1:0});
 g+=mascot(d,t,{x:790,y:905-hopB,s:.72*mk,pose:'stand',mood:'happy',look:-1,blinkSeed:1.3,arm:t>T(252)?1:0});
 const pk=eo(seg(t,T(247)-.1,T(247)+.3));
 if(pk>0){const split=eio(seg(t,T(252),T(252)+.6));
  g+=`<g opacity="${pk}"><ellipse cx="545" cy="1135" rx="150" ry="34" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  [[-40,0],[0,-8],[40,0],[-20,-20],[20,-20],[0,-32]].forEach(([dx,dy],i)=>{const side=i%2?1:-1;g+=coin(545+dx+side*split*(120+i*8),1120+dy-split*Math.sin(Math.PI*split)*40,.9);});
  g+=`</g>`;}
 return g;
});

/* ===== 15. end card 81.82 – end ===== */
add(81.82,99,(t,d)=>{
 let g=bg(d,t);
 const t0=81.82,k=eo(seg(t,t0,t0+.5)),k2=eo(seg(t,t0+.4,t0+.9)),k3=eo(seg(t,t0+.7,t0+1.2));
 g+=at(540,300,1.0*k,museMark(d),k);
 g+=`<g opacity="${k}">${txt(540,470,'সোহানুর রহমান','H',96,C.ink)}</g>`;
 g+=`<g opacity="${k2}" transform="translate(540 ${590+(1-k2)*30})"><rect x="-260" y="-44" width="520" height="88" rx="44" fill="${C.blue}"/>${txt(0,14,'লিংক পিন কমেন্টে','B',40,'#fff')}</g>`;
 g+=`<g opacity="${k3}" transform="translate(540 ${710+(1-k3)*30})"><rect x="-230" y="-44" width="460" height="88" rx="22" fill="#fff8e6" stroke="${C.gold}" stroke-width="4" stroke-dasharray="12 8"/>${txt(-70,14,'কোড','B',38,'#8a5a00')}${txt(80,16,'ZW3CFJ','E',44,C.ink)}</g>`;
 g+=`<g opacity="${k3*.85}">${txt(540,800,'শুধু ১৮+ ব্যবহারকারীদের জন্য','B',30,C.mute)}</g>`;
 g+=mascot(d,t,{x:540,y:1000+(1-eo(seg(t,t0+.2,t0+.8)))*400,s:.62,pose:'full',mood:'happy',arm:1});
 return g;
});
