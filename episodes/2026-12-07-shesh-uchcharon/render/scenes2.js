/* Act 2 (32.2 – 58.6): the viewer closes their eyes. Act 3 (58.6 – 109.6): the second death. */
const K=PAL.K;
const eightPos=(i,cx=540,cy=760,sx=230,sy=300)=>[cx+((i%4)-1.5)*sx,cy+(Math.floor(i/4)-.5)*sy];

/* S9  "আপনিও একবার চোখ বন্ধ কইরা..." eyelids close, eight empty frames */
add(32.2,37.5,(t,d)=>{
 let g=coldBg(d);
 const lid=eio(seg(t,T(4,4),T(4,5)+.25));
 const inK=seg(t,T(4,8)-.1,T(4,8)+.4);
 // inside the closed eyes: eight frames
 let f='';
 for(let i=0;i<8;i++){const [x,y]=eightPos(i);const k=eo(seg(t,T(4,8)+i*.07,T(4,8)+.35+i*.07));f+=frameMotif(d,{x,y:y+(1-k)*30,col:K.mut,op:k*.9});}
 g+=`<g opacity="${inK}">${f}</g>`;
 // lids (only before they open into darkness)
 if(lid<1||t<T(4,8)){const lo=1-seg(t,T(4,8)-.3,T(4,8));const h=lid*H/2;
  g+=`<g opacity="${lo}"><path d="M0 0 H${W} V${h} Q540 ${h+80*lid} 0 ${h}Z" fill="#020304"/><path d="M0 ${H} H${W} V${H-h} Q540 ${H-h-80*lid} 0 ${H-h}Z" fill="#020304"/></g>`;}
 g+=kline(t,[['আসলে না।',T(4,0)]],{y:190,font:'B',size:56,fill:K.mut,out:T(4,2)-.1,outDur:.2});
 g+=kline(t,[['আপনিও',T(4,2)]],{y:300,size:124,fill:K.ink,style:'slam',out:T(4,7)-.35,outDur:.3});
 g+=kline(t,[['চোখ',T(4,4)],['বন্ধ',T(4,5)],['কইরা',T(4,6)]],{y:430,font:'B',size:70,fill:K.cold,out:T(4,7)-.35,outDur:.3});
 g+=kline(t,[['আপনার',T(4,7)],['আটজন',T(4,8)],['পূর্বপুরুষদের',T(4,9)],['নাম',T(4,10)]],{y:260,size:76,fill:K.ink});
 g+=kline(t,[['মনে করার চেষ্টা করেন।',T(4,11)]],{y:1250,font:'B',size:56,fill:K.cold});
 return g+vign(d,.6);
});

/* S10  one, two... stuck */
add(37.5,40.8,(t,d)=>{
 let g=coldBg(d);
 for(let i=0;i<8;i++){const [x,y]=eightPos(i);
  if(i<2){const k=eo(seg(t,T(4,15+i)-.05,T(4,15+i)+.4));
   g+=frameMotif(d,{x,y,col:K.mut,q:k<1,op:1-k*0+0});
   g+=`<g opacity="${k}" transform="translate(${x} ${y})">${(()=>{const ic=clip(d,`<rect x="-63" y="-83" width="126" height="166"/>`);return `<g clip-path="${ic}"><g filter="${greyF(d,.7)}">${portrait(d,i?MOTHER:FATHER,150,190,{s:.42,blur:1})}</g></g>`})()}</g>`;
   g+=frameMotif(d,{x,y,col:K.cold,q:false,op:k});
  } else {
   const shake=t>T(4,18)&&t<T(4,18)+.5?Math.sin(t*90)*4:0;
   g+=frameMotif(d,{x:x+shake,y,col:K.mut,op:.9});
  }
 }
 const blink=Math.floor(t*2.5)%2;
 const [cx,cy]=eightPos(2);g+=`<rect x="${cx-30}" y="${cy+60}" width="60" height="6" fill="${K.ink}" opacity="${blink*.8}"/>`;
 g+=kline(t,[['একটা',T(4,15)],['দুইটার',T(4,16)],['বেশি',T(4,17)]],{y:260,size:80,fill:K.ink});
 g+=kline(t,[['আটকাইয়া যাবেন।',T(4,18)]],{y:1220,font:'Q',size:74,fill:K.cold,style:'ink'});
 g+=kline(t,[['বেশির ভাগ মানুষই',T(4,20)],['পারেন না।',T(4,23)]],{y:390,font:'B',size:58,fill:K.mut,colors:[0,K.ink]});
 return g+vign(d,.6);
});

/* S11  a name through three generations */
add(40.8,47.0,(t,d)=>{
 let g=coldBg(d,.7);
 const gx=[220,540,860];
 const lab=['১ম প্রজন্ম','২য় প্রজন্ম','৩য় প্রজন্ম'];
 // timeline
 g+=`<path d="M120 1000 H960" stroke="${K.slate}" stroke-width="4"/>`;
 gx.forEach((x,i)=>{const k=eo(seg(t,T(4,30)+i*.25,T(4,31)+i*.25));g+=`<g opacity="${k}"><circle cx="${x}" cy="1000" r="12" fill="${K.slate2}"/>${txt(x,1070,lab[i],'B',40,K.mut)}</g>`;});
 // the photo moves forward, name fading at each step
 const mv=eio(seg(t,T(4,33),T(4,38)));
 const px=lerp(gx[0],gx[2],mv);
 const nameOp=1-seg(t,T(4,35),T(4,40)+.3);
 const qOp=seg(t,T(4,40),T(4,41)+.2);
 const ph=photo(d,{x:px,y:700,w:260,h:330,rot:lerp(-3,4,mv),wear:.1+.6*mv,caption:'',content:portrait(d,CAST[1],260,330,{blur:lerp(0,3,mv)})});
 g+=ph;
 g+=`<g opacity="${nameOp}">${txt(px,845,'জমিলা খাতুন','Q',40,'#5a4630')}</g><g opacity="${qOp}">${txt(px,850,'?','H',50,K.accent)}</g>`;
 // hands that hold it: small arcs under each stage
 g+=kline(t,[['মাত্র',T(4,30)]],{y:200,font:'B',size:58,fill:K.mut});
 g+=kline(t,[['তিন প্রজন্মের',T(4,31)]],{y:320,size:110,fill:K.accent,style:'slam'});
 g+=kline(t,[['নিজের রক্তের লোকজনই',T(4,35)]],{y:1200,font:'B',size:54,fill:K.cold});
 g+=kline(t,[['নাম',T(4,39)],['ভুইলা যায়।',T(4,40)]],{y:1290,size:76,fill:K.ink});
 return g+vign(d,.6);
},.3);

/* S12  a hundred years later, someone else closes their eyes */
add(47.0,54.7,(t,d)=>{
 let g=coldBg(d,.6);
 const yk=eio(seg(t,T(5,5)-.2,T(5,7)+.3));
 const yr=Math.round(lerp(2026,2126,yk));
 const show=1-seg(t,T(5,8)-.25,T(5,8));
 g+=kline(t,[['এইখানেই',T(5,0)],['আসল',T(5,1)],['অস্বস্তিটা।',T(5,2)]],{y:230,font:'B',size:62,fill:K.mut,out:T(5,3),outDur:.3});
 g+=`<g opacity="${seg(t,T(5,3),T(5,3)+.3)*show}">${txt(540,700,bn(yr),'H',250,yk>=1?K.ink:K.cold)}</g>`;
 g+=kline(t,[['একশো বছর পর',T(5,5)]],{y:840,size:84,fill:K.ink,out:T(5,8)-.25,outDur:.25});
 // a future child, eyes closed, eight empty frames floating
 const ck=eo(seg(t,T(5,8),T(5,10)+.2));
 if(ck>0){
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.12, r=400;const k=eo(seg(t,T(5,15)+i*.06,T(5,15)+.5+i*.06));
   g+=frameMotif(d,{x:540+Math.cos(a)*r,y:700+Math.sin(a)*r*.5,w:96,h:120,col:K.mut,op:k*.75});}
  g+=`<g opacity="${ck}">${B_(d,{sex:'f',age:'young',head:'none',hair:'#1a1410',cloth:'#7f97a6',clothSh:'#1d2a33',skin:'#b07a56',skinSh:'#4e2c1c',x:540,y:900+(1-ck)*40,s:1.15,eyes:'closed',light:-1})}</g>`;
 }
 g+=kline(t,[['কেউ একজন',T(5,8)],['এইভাবেই চোখ বন্ধ কইরা',T(5,10)]],{y:210,font:'B',size:56,fill:K.cold});
 g+=kline(t,[['তার পূর্বপুরুষদের নাম',T(5,14)]],{y:1260,size:70,fill:K.ink});
 return g+vign(d,.6);
});

/* S13  TURN: you are one of the forgotten eight */
add(54.7,58.6,(t,d)=>{
 let g=coldBg(d,.4);
 const z=eio(seg(t,54.7,T(5,29)));
 const s=lerp(1,4.2,z);
 const [fx,fy]=eightPos(5,540,700,240,300);
 let fr='';
 for(let i=0;i<8;i++){const [x,y]=eightPos(i,540,700,240,300);fr+=frameMotif(d,{x,y,col:K.mut,op:i===5?1:.7*(1-z*.6),q:i!==5||t<T(5,29)});}
 g+=`<g transform="translate(${540} ${675}) scale(${s}) translate(${-fx} ${-fy})">${fr}</g>`;
 const hit=t>=T(5,29)-1/30;
 if(hit){const k=eo(seg(t,T(5,29)-1/30,T(5,29)+.15));
  g+=`<rect width="${W}" height="${H}" fill="${K.accent}" opacity="${.12*(1-seg(t,T(5,29),T(5,29)+.6))}"/>`;
  g+=`<g transform="translate(540 700) scale(${lerp(1.3,1,k)})">${txt(0,60,'আপনি','H',190,K.accent)}</g>`;}
 g+=kline(t,[['সেই আটটা ভুইলা যাওয়া নামের',T(5,22)]],{y:140,font:'B',size:50,fill:K.cold,out:T(5,29)-.05,outDur:.15});
 g+=kline(t,[['একটা',T(5,27)],['হইবেন',T(5,28)]],{y:235,size:72,fill:K.ink,out:T(5,29)-.05,outDur:.15});
 g+=kline(t,[['অথবা',T(5,30)],['আমি।',T(5,31)]],{y:1250,font:'Q',size:86,fill:K.ink,style:'ink'});
 return g+vign(d,.7);
});

/* ================= ACT 3 ================= */
/* S14  ECG: we think we die once */
add(58.6,64.3,(t,d)=>{
 let g=`<rect width="${W}" height="${H}" fill="#06080b"/>`;
 const flat=T(6,6);
 // trace scrolls left; beats until breath stops
 let pts=[];const sp=260;
 for(let x=0;x<=W;x+=4){const tt=t-(W-x)/sp;let y=640;
  if(tt<flat){const ph=(tt*1.25)%1;y+=ph>.42&&ph<.46?-150*Math.sin((ph-.42)/.04*Math.PI):ph>.46&&ph<.5?60*Math.sin((ph-.46)/.04*Math.PI):ph>.6&&ph<.7?-22*Math.sin((ph-.6)/.1*Math.PI):0;}
  pts.push(`${x},${y.toFixed(1)}`);}
 const col=t>flat?K.ink:'#7fd1a8';
 g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" opacity=".9"/>`;
 g+=`<circle cx="${W}" cy="640" r="60" fill="${rg(d,[[0,col,.35],[1,col,0]])}"/>`;
 // soil falls and covers the bottom
 const sk=seg(t,T(6,9),T(6,12)+.2);
 if(sk>0){g+=`<path d="M0 ${H} L0 ${lerp(H,980,eo(sk))} ${[...Array(12)].map((_,i)=>`Q${i*90+45} ${lerp(H,960,eo(sk))-rnd(i)*40} ${(i+1)*90} ${lerp(H,985,eo(sk))}`).join(' ')} L${W} ${H}Z" fill="${lg(d,[[0,'#4a3424'],[1,'#1c120b']],0,0,0,1)}"/>`;
  for(let i=0;i<60;i++){const x=rnd(i*3.1)*W, s0=T(6,9)+rnd(i*7.7)*1.2, k=seg(t,s0,s0+.7);if(k>0&&k<1)g+=`<circle cx="${x}" cy="${lerp(-20,lerp(H,980,eo(sk)),ei(k))}" r="${3+rnd(i)*5}" fill="#5a4030"/>`;}}
 g+=kline(t,[['আমরা সাধারণত ভাবি,',T(6,0)]],{y:220,font:'B',size:56,fill:K.mut});
 g+=kline(t,[['মানুষ',T(6,3)],['একবারই',T(6,4)],['মরে।',T(6,5)]],{y:340,size:96,fill:K.ink});
 g+=kline(t,[['নিশ্বাস বন্ধ',T(6,6)]],{x:300,y:860,font:'B',size:50,fill:K.cold,out:T(6,12)-.1});
 g+=kline(t,[['মাটি চাপা',T(6,9)]],{x:780,y:860,font:'B',size:50,fill:K.cold,out:T(6,12)-.1});
 g+=kline(t,[['খেল খতম।',T(6,12)]],{y:900,size:120,fill:K.ink,style:'slam'});
 return g+vign(d,.5);
});

/* S15  steps: body is only step one; the real death comes one ordinary afternoon */
add(64.3,70.4,(t,d)=>{
 const warm=seg(t,T(7,14),T(7,17)+.5);
 let g=coldBg(d,.5);
 g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2c2f5c'],[.6,'#a8466a'],[1,'#f2894a']],0,0,0,1)}" opacity="${warm*.9}"/>`;
 const st=[['শরীর',T(7,3),300,1080],['?',T(7,9),720,880]];
 st.forEach(([s,t0,x,y],i)=>{const k=eo(seg(t,t0-.05,t0+.4));
  g+=`<g opacity="${k}" transform="translate(${x} ${y+(1-k)*60})"><rect x="-200" y="0" width="400" height="${H-y}" fill="${i?'#26334a':'#1f2a36'}" stroke="${K.slate2}" stroke-width="3"/>${txt(-170,-20,bn(i+1),'H',64,K.mut,'start')}${txt(0,110,s,'H',i?120:86,i?K.accent:K.ink)}</g>`;});
 g+=kline(t,[['আসলে তা না।',T(7,0)]],{y:200,font:'B',size:58,fill:K.mut,out:T(7,9)-.1});
 g+=kline(t,[['স্রেফ',T(7,6)],['প্রথম ধাপ।',T(7,7)]],{x:300,y:930,font:'B',size:52,fill:K.cold,maxW:420});
 g+=kline(t,[['আসল মৃত্যুটা',T(7,9)]],{y:220,size:90,fill:K.ink});
 g+=kline(t,[['অনেক পরে,',T(7,12)]],{y:340,font:'Q',size:70,fill:K.cold,style:'ink'});
 g+=kline(t,[['কোনো এক সাধারণ',T(7,14)],['বিকালে,',T(7,17)]],{y:480,font:'B',size:62,fill:PAL.C.ink,colors:[0,PAL.C.legacy]});
 return g+vign(d,.55);
});

/* S16  KEY MOMENT: the tea stall, the last person says your name */
add(70.4,76.4,(t,d)=>{
 const P=PAL.C;let g='';
 g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2c2f5c'],[.55,'#a8466a'],[1,'#f2894a']],0,0,0,1)}"/>`;
 g+=`<g opacity=".8"><path d="M-20 300 L1100 250 L1100 300 L-20 350Z" fill="#4d4a58"/><g stroke="#383644" stroke-width="5">${[...Array(24)].map((_,i)=>`<line x1="${i*48}" y1="${348-i*2}" x2="${i*48-4}" y2="${302-i*2}"/>`).join('')}</g></g>`;
 const bulb=.85+.15*Math.sin(t*9)*Math.sin(t*3.3);
 g+=`<circle cx="820" cy="420" r="18" fill="#fff2c8"/><circle cx="820" cy="420" r="380" fill="${rg(d,[[0,'#ffd08a',.6*bulb],[1,'#ffd08a',0]])}"/><line x1="820" y1="350" x2="820" y2="402" stroke="#222" stroke-width="3"/>`;
 g+=`<g transform="translate(930 800)" opacity=".85"><path d="M-46 50 L46 50 L34 -24 L-34 -24Z" fill="#b9b2a5"/><path d="M34 0 Q80 -12 92 -46" stroke="#b9b2a5" stroke-width="10" fill="none"/><ellipse cx="0" cy="-26" rx="34" ry="9" fill="#8e877b"/></g>`;
 const push=lerp(1,1.07,eio(seg(t,70.4,73.8)));
 let man=B_(d,{...CAST[4],x:370,y:660,s:1.55,turn:.3,light:1,eyes:'down',skinHi:'#f2b07a',mood:'neutral'});
 // mouth opens slightly while he says the name
 g+=cam(man,push,430,700);
 g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2c2f5c',.35],[.5,'#2c2f5c',0]],0,0,1,0)}"/>`;
 // the name: written in light as he says it, then breaks into dust after the freeze
 const say=T(7,26), fz=WF.meta.freeze_at, fe=fz+WF.meta.freeze;
 const wk=eo(seg(t,T(7,24),say+.35));
 const dust=seg(t,fe,fe+.95);
 if(wk>0){
  const nc=clip(d,`<rect x="${600}" y="520" width="${480*wk}" height="200"/>`);
  g+=`<path d="M520 820 Q620 760 660 700 Q700 660 ${lerp(660,1000,wk)} ${lerp(700,690,wk)}" stroke="${P.legacy}" stroke-width="3" fill="none" stroke-dasharray="14 10" opacity="${.85*(1-dust)}"/>`;
  g+=`<g clip-path="${nc}" opacity="${1-dust}">${txt(830,650,'করিম উদ্দিন','Q',78,'#fff3df')}</g>`;
  if(dust>0){for(let i=0;i<90;i++){const x0=640+rnd(i)*390,y0=590+rnd(i+.3)*80;const dd=dust*(0.5+rnd(i+.7));
   g+=`<circle cx="${x0+dd*260}" cy="${y0-dd*140+Math.sin(i+dust*6)*10}" r="${2.5+rnd(i+.9)*2.5}" fill="#fff3df" opacity="${(1-dust)*.9}"/>`;}}
 }
 g+=`<rect y="1050" width="${W}" height="300" fill="${lg(d,[[0,'#120d18',0],[.4,'#120d18',.85],[1,'#120d18',1]],0,0,0,1)}"/>`;
 g+=kline(t,[['যখন দুনিয়ার',T(7,18)],['শেষ মানুষটা',T(7,20)]],{y:180,font:'B',size:58,fill:P.ink});
 g+=kline(t,[['শেষবারের মতো',T(7,22)]],{y:1170,size:96,fill:P.ink});
 g+=kline(t,[['আপনার',T(7,24)],['নামটা',T(7,25)],['উচ্চারণ',T(7,26)],['করে।',T(7,27)]],{y:1275,font:'B',size:58,fill:P.legacy});
 return g+vign(d,.5);
},.4);

/* S17  three dated cards */
const card=(d,x,y,w,h,rot,inner,op=1,bg='#e9e2d2')=>`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}"><rect x="${-w/2+8}" y="${-h/2+12}" width="${w}" height="${h}" fill="#000" opacity=".35"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="8" fill="${bg}"/>${inner}</g>`;
function stamp(d,x,y,s,label,col,k,rot=-12){if(k<=0)return '';const sc=lerp(2.2,1,eo(clamp(k*2)));return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc*s})" opacity="${clamp(k*3)*.9}"><rect x="-150" y="-50" width="300" height="100" rx="10" fill="none" stroke="${col}" stroke-width="8"/>${txt(0,18,label,'H',52,col)}</g>`;}
add(76.4,81.2,(t,d)=>{
 let g=coldBg(d,.6);
 const c1=eo(seg(t,T(8,4)-.3,T(8,4)+.2)), c2=eo(seg(t,T(8,6)-.3,T(8,6)+.2)), c3=eo(seg(t,T(8,8)-.3,T(8,8)+.2));
 g+=card(d,lerp(-300,290,c1),560,400,300,-6,`${txt(0,-90,'মৃত্যু সনদ','H',44,'#2a2320')}<g stroke="#9a907e" stroke-width="3">${[-40,0,40].map(v=>`<line x1="-150" y1="${v}" x2="150" y2="${v}"/>`).join('')}</g>${txt(0,100,'তারিখ: ১২/০৩/২০৬১','B',30,'#2a2320')}${stamp(d,70,30,.7,'সত্যায়িত','#7a2430',seg(t,T(8,4),T(8,4)+.3))}`,c1);
 g+=card(d,lerp(1400,790,c2),640,360,420,5,`<rect x="-180" y="-210" width="360" height="420" rx="8" fill="#4b5560"/><rect x="-150" y="-170" width="300" height="300" rx="140" fill="#6b7680"/>${txt(0,-60,'মরহুম','B',34,'#e8ecef')}${txt(0,-4,'———','B',34,'#e8ecef')}${txt(0,60,'১৯৯৮ – ২০৬১','B',34,'#e8ecef')}`,c2,'#4b5560');
 g+=card(d,540,lerp(1700,1040,c3),560,230,-2,`<circle cx="-220" cy="-62" r="26" fill="#9aa8b3"/>${txt(-180,-50,'ফেসবুক · শোক','B',30,'#2a3640','start')}${txt(-240,10,'ইন্না লিল্লাহি… আজ আমাদের ছেড়ে','B',30,'#2a3640','start')}${txt(-240,54,'চলে গেলেন। দোয়া করবেন।','B',30,'#2a3640','start')}${txt(240,96,'১২ মার্চ ২০৬১','B',24,'#6a7680','end')}`,c3,'#f4f6f8');
 g+=kline(t,[['প্রথম দুইটার',T(8,0)],['তারিখ থাকে।',T(8,2)]],{y:200,size:84,fill:K.ink});
 g+=kline(t,[['ডেথ সার্টিফিকেটে,',T(8,4)],['কবরের ফলকে,',T(8,6)]],{y:300,font:'B',size:46,fill:K.cold});
 return g+vign(d,.55);
});
/* S18  the last one has no date */
add(81.2,87.2,(t,d)=>{
 let g=coldBg(d,.5);
 const ck=eo(seg(t,T(8,11)-.2,T(8,11)+.3));
 g+=card(d,540,lerp(800,560,ck),620,330,0,`${txt(0,-90,'শেষ উচ্চারণ','H',52,'#2a2320')}${txt(0,40,'__ / __ / ____','H',84,'#6a6050')}`,ck);
 g+=stamp(d,700,700,1,'তারিখ নাই',K.accent,seg(t,T(8,13)-1/30,T(8,13)+.3),-8);
 // someone walks away into the distance after saying a name
 const wk=seg(t,T(8,15),87.2);
 if(wk>0){const x=lerp(360,760,wk), y=lerp(1250,1060,wk), h=lerp(320,140,wk);
  g+=`<path d="M0 1050 H${W}" stroke="${K.slate}" stroke-width="2" opacity=".6"/>`;
  g+=silo(x,y,h,'#05070a',.95,'m',`transform-origin="0 0"`);
  const bo=seg(t,T(8,19),T(8,20))*(1-seg(t,T(8,27),T(8,28)+.3));
  g+=`<g opacity="${bo}" transform="translate(${x+60} ${y-h-40})"><path d="M0 0 h170 a20 20 0 0 1 20 20 v40 a20 20 0 0 1 -20 20 h-150 l-20 20 v-20 a20 20 0 0 1 -20 -20 v-40 a20 20 0 0 1 20 -20Z" fill="#dfe6ee" opacity=".9"/>${txt(85,50,'…','H',40,'#2a3640')}</g>`;}
 g+=kline(t,[['শেষেরটার',T(8,11)]],{y:200,size:84,fill:K.ink});
 g+=kline(t,[['সে নিজেও জানবে না',T(8,22)]],{y:1180,font:'B',size:52,fill:K.cold});
 g+=kline(t,[['যে ওইটাই',T(8,26)],['শেষবার।',T(8,28)]],{y:1280,size:76,fill:K.ink});
 return g+vign(d,.6);
});

/* S19  Dhaka: the grave is leased for two years */
function graveyard(d,t,{plaqueOff=0,newLayer=0,underground=0}){
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#1a2230'],[.6,'#3d4a5c'],[1,'#6b6f78']],0,0,0,1)}"/>`;
 // Dhaka skyline
 let sk='';for(let i=0;i<22;i++){const x=i*52-10,h=120+rnd(i*1.7)*240;sk+=`<rect x="${x}" y="${620-h}" width="${46+rnd(i)*20}" height="${h}" fill="#141a24"/>`;for(let j=0;j<6;j++)if(rnd(i*9+j)>.6)sk+=`<rect x="${x+8+(j%2)*18}" y="${640-h+20+Math.floor(j/2)*34}" width="10" height="14" fill="#e8c27a" opacity=".5"/>`;}
 g+=sk+`<rect x="0" y="600" width="${W}" height="${H}" fill="${lg(d,[[0,'#2a2f2c'],[1,'#121512']],0,0,0,1)}"/>`;
 // rows of graves, perspective
 for(let r=0;r<4;r++){const y=700+r*130, sc=.55+r*.22;
  for(let c=0;c<7;c++){const x=540+(c-3)*190*sc;const isT=r===3&&c===3;
   g+=`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-80 40 Q-80 0 0 -6 Q80 0 80 40Z" fill="#3a2f24"/>`;
   if(!isT)g+=`<rect x="-30" y="-90" width="60" height="96" rx="6" fill="#59626b"/>`;
   else{const k=eo(plaqueOff);g+=`<g transform="translate(${k*260} ${-k*120}) rotate(${k*24})" opacity="${1-k*.6}"><rect x="-30" y="-90" width="60" height="96" rx="6" fill="#8a949c"/>${txt(0,-30,'?','H',30,'#2a3036')}</g>`;
    if(newLayer>0)g+=`<g opacity="${newLayer}"><rect x="-30" y="-90" width="60" height="96" rx="6" fill="#b8c1c7"/><path d="M-80 40 Q-80 -14 0 -20 Q80 -14 80 40Z" fill="#5a4636"/></g>`;}
   g+=`</g>`;}}
 if(underground>0){ // cross-section: earlier layer below, the new one above
  const u=eo(underground);g+=`<g opacity="${u}"><rect x="140" y="1110" width="800" height="240" fill="#2a1d14"/><rect x="140" y="1110" width="800" height="110" fill="#4a3424"/><path d="M140 1220 H940" stroke="#1a110b" stroke-width="4" stroke-dasharray="20 10"/>${txt(540,1182,'নতুন','B',40,'#e9dcc8')}${txt(540,1300,'আগের জন','B',40,'#a89a86')}</g>`;}
 return g;
}
add(87.2,101.8,(t,d)=>{
 const po=seg(t,T(9,30)-.1,T(9,32)+.3), nl=seg(t,T(9,41)-.1,T(9,41)+.4), ug=seg(t,T(9,34),T(9,35)+.5);
 const s=lerp(1,1.12,eio(seg(t,87.2,96)));
 let g=cam(graveyard(d,t,{plaqueOff:po,newLayer:nl,underground:ug}),s,540,1000);
 // hourglass for two years
 const hk=eo(seg(t,T(9,14)-.1,T(9,14)+.3)), hf=seg(t,T(9,14),T(9,26));
 if(hk>0&&t<T(9,29)){const o=hk*(1-seg(t,T(9,28),T(9,29)));g+=`<g transform="translate(880 430)" opacity="${o}"><path d="M-50 -80 H50 M-50 80 H50" stroke="#c9d3dc" stroke-width="8"/><path d="M-40 -76 Q-40 -10 0 0 Q40 -10 40 -76Z M-40 76 Q-40 10 0 0 Q40 10 40 76Z" fill="none" stroke="#c9d3dc" stroke-width="4"/><path d="M${-34*(1-hf)} ${-70+hf*60} Q0 ${-4} ${34*(1-hf)} ${-70+hf*60}Z" fill="#d6b27a"/><path d="M-36 72 Q0 ${72-hf*56} 36 72Z" fill="#d6b27a"/></g>`;}
 g+=kline(t,[['ঢাকা শহরের মাটি',T(9,0)]],{y:180,size:84,fill:K.ink,out:T(9,8)-.1});
 g+=kline(t,[['আরও নির্মমভাবে বোঝে।',T(9,5)]],{y:280,font:'B',size:54,fill:K.cold,out:T(9,8)-.1});
 g+=kline(t,[['সিটি করপোরেশনের সাধারণ কবরে',T(9,8)]],{y:180,font:'B',size:50,fill:K.cold,out:T(9,17)-.1});
 g+=kline(t,[['মাত্র',T(9,14)],['দুই বছরের।',T(9,15)]],{y:300,size:100,fill:K.accent,style:'slam',out:T(9,26)-.1});
 g+=kline(t,[['টাকা দিয়া',T(9,19)],['স্থায়ী',T(9,22)],['না করতে পারলে',T(9,23)]],{y:180,font:'B',size:52,fill:K.cold,out:T(9,26)-.1});
 g+=kline(t,[['নামফলক',T(9,30)],['সরাইয়া ফেলা হয়।',T(9,31)]],{y:200,size:80,fill:K.ink,out:T(9,38)-.1});
 g+=kline(t,[['উপরে শোয়ানো হয়',T(9,38)],['নতুন কাউরে।',T(9,41)]],{y:200,size:72,fill:K.ink,colors:[0,K.cold]});
 return g+vign(d,.55);
},.3);

/* S20  memory on lease */
add(101.8,109.6,(t,d)=>{
 let g=coldBg(d,.6);
 const pk=eo(seg(t,101.8,102.6));
 const doc=`<rect x="-300" y="-380" width="600" height="760" fill="#ece6d8"/><rect x="-300" y="-380" width="600" height="90" fill="#d8cfbd"/>${txt(0,-318,'স্মৃতি — লিজ চুক্তি','H',50,'#2a2320')}
 <g stroke="#b3a993" stroke-width="3">${[...Array(9)].map((_,i)=>`<line x1="-250" y1="${-200+i*48}" x2="${i%3==2?120:250}" y2="${-200+i*48}"/>`).join('')}</g>
 ${txt(-250,280,'মেয়াদ: ২ বছর','B',44,'#2a2320','start')}${txt(-250,340,'নবায়ন: টাকা দিলে','B',36,'#6a6050','start')}`;
 const hl=seg(t,T(10,10)-.05,T(10,10)+.3);
 g+=`<g transform="translate(540 ${lerp(1400,760,pk)}) rotate(${lerp(6,-2,pk)})">${doc}<rect x="-252" y="${-318-42}" width="${120*hl}" height="0" fill="none"/></g>`;
 g+=`<g transform="translate(540 760) rotate(-2)"><rect x="-70" y="-366" width="${150*hl}" height="58" fill="#ffd34a" opacity=".45"/></g>`;
 g+=stamp(d,600,900,1.15,'মেয়াদ শেষ',K.accent,seg(t,T(10,18)-1/30,T(10,18)+.3),-14);
 g+=kline(t,[['এইটা',T(10,0)],['নিষ্ঠুরতা না।',T(10,1)]],{y:170,font:'B',size:56,fill:K.cold,out:T(10,7)-.1});
 g+=kline(t,[['শহরের জায়গার হিসাব।',T(10,3)]],{y:270,size:70,fill:K.ink,out:T(10,7)-.1});
 g+=kline(t,[['স্মৃতিও',T(10,8)],['আসলে',T(10,9)],['লিজ',T(10,10)],['নেওয়া জিনিস',T(10,11)]],{y:200,size:72,fill:K.ink,colors:[0,0,'#ffd34a']});
 g+=kline(t,[['টাকা দিলে টিকবে,',T(10,13)]],{y:1260,font:'B',size:52,fill:K.cold});
 return g+vign(d,.55);
},.25);
