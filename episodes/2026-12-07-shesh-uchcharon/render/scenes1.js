/* Act 1 (0 – 32.2 s): the night desk, the album, the eight. */
const SC=[];
const add=(a,b,f,fade=0)=>SC.push({a,b,f,fade});

/* S1–S2  desk hook: lamp clicks on, the question is written */
add(0,5.5,(t,d)=>{
 const P=PAL.A;
 const lamp=clamp(seg(t,.05,.2)*1)*(t<.2?(.6+.4*rnd(Math.floor(t*60))):1);
 const wk=[eio(seg(t,1.2,2.3)),eio(seg(t,2.4,3.4)),seg(t,T(0,12),T(0,12)+.25)];
 const s=lerp(1,1.09,eio(seg(t,0,5.5)));
 let g=cam(desk(d,t,{lamp,writeK:wk}),s,640,900);
 g+=`<rect width="${W}" height="${H}" fill="#000" opacity="${(1-lamp)*.85}"/>`;
 g+=kline(t,[['আমার',T(0,8)],['বাবার',T(0,9)],['দাদার',T(0,10)],['নাম',T(0,11)]],{y:160,size:88,fill:P.ink});
 g+=kline(t,[['কী ছিল?',T(0,12)]],{y:285,size:128,fill:P.lamp,style:'slam'});
 g+=kline(t,[['মাথায় আসল না।',T(1,0)]],{y:395,font:'Q',size:60,fill:'#c9bfae',style:'ink'});
 return g+vign(d,.6);
});

/* S3  page turns into the album: nani's mother */
add(5.5,9.7,(t,d)=>{
 const P=PAL.B;
 const flip=eio(seg(t,T(2,1)-.1,T(2,1)+.45));
 let g='';
 // under: the desk, leaving
 if(flip<1)g+=cam(desk(d,t,{lamp:1,writeK:[1,1,1]}),1.09+flip*.05,640,900);
 // album page wiping in from the right with a curled edge
 const ex=W*(1-flip);
 const pc=clip(d,`<rect x="${ex}" y="0" width="${W}" height="${H}"/>`);
 let alb=paperBg(d);
 const pin=eo(seg(t,T(2,4)-.35,T(2,4)+.2));
 const wear=.15+.5*seg(t,T(2,7),T(2,7)+1.2);
 alb+=photo(d,{x:540,y:lerp(900,760,pin),w:470,h:600,rot:lerp(8,-3,pin),op:pin,tape:true,caption:'?',wear,
   content:portrait(d,{...CAST[3],blur:1.2},470,600)});
 alb+=kline(t,[['আমার',T(2,3)],['নানীর',T(2,4)],['মায়ের',T(2,5)],['নাম?',T(2,6)]],{y:200,size:84,fill:P.ink,shadow:false,colors:[0,0,0,P.accent]});
 alb+=kline(t,[['সেইটাও জানি না।',T(2,7)]],{y:1220,font:'Q',size:66,fill:P.mut,style:'ink',shadow:false});
 alb+=kp(t,'আচ্ছা, বাদ দিলাম।',T(2,0),{y:640,font:'Q',size:60,fill:P.mut,shadow:false,out:T(2,3)-.2});
 g+=`<g clip-path="${pc}">${alb}</g>`;
 if(flip>0&&flip<1)g+=`<rect x="${ex-60}" y="0" width="60" height="${H}" fill="${lg(d,[[0,'#000',0],[1,'#000',.45]])}"/><rect x="${ex}" y="0" width="40" height="${H}" fill="${lg(d,[[0,'#fff8e6',.9],[1,'#fff8e6',0]])}"/>`;
 return g;
});

/* S4  the tree: without them, no "me" */
add(9.7,12.5,(t,d)=>{
 const P=PAL.B;let g=paperBg(d);
 const grow=eo(seg(t,9.7,10.8));
 const nodes=[[540,1120,'আমি']];
 const lv2=[[340,880],[740,880]], lv3=[[220,640],[460,640],[620,640],[860,640]];
 const line=(a,b,k)=>`<path d="M${a[0]} ${a[1]} L${lerp(a[0],b[0],k)} ${lerp(a[1],b[1],k)}" stroke="#7a5f40" stroke-width="5" stroke-linecap="round"/>`;
 lv2.forEach(p=>g+=line([540,1080],p,grow));
 lv3.forEach((p,i)=>g+=line(lv2[i>>1],p,eo(seg(t,10.2,11))));
 lv2.forEach((p,i)=>g+=photo(d,{x:p[0],y:p[1],w:150,h:180,op:grow,content:portrait(d,i?MOTHER:FATHER,150,180),sepia:false}));
 lv3.forEach((p,i)=>g+=photo(d,{x:p[0],y:p[1],w:130,h:160,op:eo(seg(t,10.4+i*.12,10.9+i*.12)),content:portrait(d,CAST[i],130,160,{blur:1.5}),wear:.3}));
 // the "me" node flickers out at অস্তিত্বই
 const f0=T(2,16), f1=T(2,18)+.2;
 let meOp=1;
 if(t>f0&&t<f1){meOp=t<f0+.5?(rnd(Math.floor(t*20))>.5?.15:.7):.1;}
 g+=`<g opacity="${meOp}"><circle cx="540" cy="1150" r="70" fill="#3b2a1c"/>${txt(540,1166,'আমি','H',48,'#efe4cc')}</g>`;
 if(t>f0&&t<f1)g+=`<circle cx="540" cy="1150" r="74" fill="none" stroke="${P.accent}" stroke-width="4" stroke-dasharray="10 12"/>`;
 g+=kline(t,[['এই মানুষগুলা না থাকলে',T(2,11)]],{y:200,size:64,fill:P.ink,shadow:false});
 g+=kline(t,[['অস্তিত্বই',T(2,16)],['থাকত না',T(2,17)]],{y:330,size:96,fill:P.accent,shadow:false,style:'slam'});
 return cam(g,lerp(1,1.04,seg(t,9.7,12.5)));
});

/* S5  2 → 4 → 8 */
add(12.5,15.8,(t,d)=>{
 const P=PAL.B;let g=paperBg(d);
 const k2=eo(seg(t,T(2,19)-.1,T(2,19)+.3)), k4=eo(seg(t,T(2,23)-.15,T(2,23)+.3)), k8=eo(seg(t,T(2,26)-.15,T(2,26)+.35));
 const zoom=lerp(1.25,1,eio(seg(t,12.5,15.5)));
 let p='';
 [[380,1080,FATHER],[700,1080,MOTHER]].forEach(([x,y,c],i)=>p+=photo(d,{x,y,w:200,h:250,op:k2,sepia:false,content:portrait(d,c,200,250),rot:i?3:-3}));
 [0,1,2,3].forEach(i=>p+=photo(d,{x:180+i*240,y:lerp(820,790,k4),w:170,h:215,op:k4,content:portrait(d,CAST[i],170,215,{blur:1.2}),wear:.25,rot:(i%2?2:-2)}));
 [0,1,2,3,4,5,6,7].forEach(i=>p+=photo(d,{x:95+i*127,y:lerp(560,520,k8),w:115,h:145,op:k8*.95,content:portrait(d,CAST[i],115,145,{blur:2}),wear:.45,rot:((i*5)%5)-2}));
 g+=cam(p,zoom,540,900);
 g+=kline(t,[['চারজন',T(2,23)]],{x:300,y:250,size:96,fill:P.ink,shadow:false,style:'pop'});
 g+=kline(t,[['আটজন',T(2,26)]],{x:780,y:250,size:110,fill:P.accent,shadow:false,style:'slam'});
 g+=kline(t,[['বাবা মায়ের উপরের প্রজন্মে',T(2,19)]],{y:1300,font:'B',size:44,fill:P.mut,shadow:false});
 return g;
});

/* S6  traits: what the eight left inside me */
add(15.8,24.7,(t,d)=>{
 const P=PAL.A;let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#151b24'],[1,'#07090c']],0,0,0,1)}"/>`;
 g+=`<circle cx="540" cy="760" r="560" fill="${rg(d,[[0,P.lamp,.22],[1,P.lamp,0]])}"/>`;
 const s=lerp(1,1.08,seg(t,15.8,24.7));
 // narrator as a dark rim-lit silhouette (face is saved for later)
 const dk=nid('dk');d.push(`<filter id="${dk}" color-interpolation-filters="sRGB"><feColorMatrix values=".18 0 0 0 0  0 .18 0 0 0  0 0 .2 0 0  0 0 0 1 0"/></filter>`);
 let me=`<g transform="translate(540 820) scale(1.45)" filter="url(#${dk})">${B_(d,{...ME,x:0,y:0,skin:'#16120f',skinSh:'#0b0908',skinHi:'#2a201a',cloth:'#141a22',clothSh:'#07090c',hair:'#0a0807',eyes:'closed'})}</g>`;
 me+=`<path d="M690 630 Q712 760 676 880" stroke="${P.lamp}" stroke-width="5" fill="none" opacity=".75"/>`;
 // eight warm figures sitting quietly inside the chest
 const kIn=eo(seg(t,T(2,47)-.1,T(2,47)+1));
 if(kIn>0){
  const hc=clip(d,`<path d="M105 1350 Q105 1180 210 1130 Q340 1080 444 1120 L636 1120 Q740 1080 870 1130 Q975 1180 975 1350Z"/>`);
  me+=`<g clip-path="${hc}"><rect x="0" y="1100" width="${W}" height="250" fill="${rg(d,[[0,P.lamp,.35*kIn],[1,P.lamp,0]],.5,.6,.5)}"/>${[...Array(8)].map((_,i)=>seated(250+i*82,1290-(i%2)*40,.62,P.lamp,kIn*(.55+.45*Math.sin(t*2+i)*.5+.2))).join('')}</g>`;
 }
 g+=cam(me,s,540,800);
 // trait labels with threads to the head
 const tr=[['রক্ত',T(2,30),180,420,[470,900]],['নাকের গড়ন',T(2,31),900,420,[560,780]],['কপাল কুঁচকানো',T(2,35),200,620,[520,640]],['বংশগত অসুখ',T(2,41),880,640,[600,860]]];
 tr.forEach(([s0,t0,x,y,[hx,hy]],i)=>{
  const k=eo(seg(t,t0-.05,t0+.35)); if(k<=0)return;
  const fade=t>T(2,47)?1-seg(t,T(2,47),T(2,47)+.6)*.6:1;
  g+=`<g opacity="${k*fade}"><path d="M${x} ${y+16} Q${(x+hx)/2} ${y+80} ${lerp(x,hx,k)} ${lerp(y+16,hy,k)}" stroke="${P.lamp}" stroke-width="2.5" fill="none" stroke-dasharray="6 8" opacity=".7"/><circle cx="${hx}" cy="${hy}" r="${6*k}" fill="${P.lamp}"/></g>`;
  // small icon
  let ic='';
  if(i===0)ic=`<path d="M0 -34 Q22 -6 22 8 A22 22 0 0 1 -22 8 Q-22 -6 0 -34Z" fill="#9c2a2a"/>`;
  if(i===1)ic=`<path d="M-6 -34 Q4 -6 14 10 Q20 22 4 22 L-10 20" stroke="${P.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(i===2)ic=`<path d="M-26 -20 Q0 -30 26 -20 M-24 -6 Q0 -14 24 -6 M-6 4 L-2 20 M6 4 L2 20" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  if(i===3)ic=`<g stroke="${P.ink}" stroke-width="4" fill="none"><path d="M-12 -34 Q14 -18 -12 0 Q-38 18 -12 34"/><path d="M12 -34 Q-14 -18 12 0 Q38 18 12 34"/>${[-24,-8,8,24].map(v=>`<line x1="-10" y1="${v}" x2="10" y2="${v}" opacity=".6"/>`).join('')}</g>`;
  g+=`<g opacity="${k*fade}" transform="translate(${x} ${y-70}) scale(${lerp(.6,1,back(k))})">${ic}</g>`;
  g+=kline(t,[[s0,t0]],{x,y:y+8,font:'B',size:50,fill:P.ink,maxW:360,out:T(2,47)+.3,outDur:.6});
 });
 g+=kline(t,[['চুপচাপ',T(2,47)],['বইসা',T(2,48)],['আছে',T(2,49)]],{y:250,size:92,fill:P.lamp});
 g+=kline(t,[['এই আটজন মানুষের',T(2,27)]],{y:140,font:'B',size:50,fill:'#c9bfae',out:T(2,47)-.2});
 return g+vign(d,.6);
},.3);

/* S7  eight faces, no names */
add(24.7,27.3,(t,d)=>{
 const P=PAL.A;let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#121821'],[1,'#07090c']],0,0,0,1)}"/>`;
 g+=`<path d="M300 0 L780 0 L1080 1350 L0 1350Z" fill="${lg(d,[[0,P.lamp,.16],[1,P.lamp,0]],0,0,0,1)}"/>`;
 const dr=seg(t,24.7,27.3);
 [4,5,6,7].forEach((ci,i)=>{const k=eo(seg(t,24.7+i*.1,25.3+i*.1));g+=B_(d,{...CAST[ci],x:165+i*250+(i-1.5)*dr*8,y:660-dr*10,s:.62,blur:6,op:.55*k,light:i<2?1:-1});});
 [0,1,2,3].forEach((ci,i)=>{const k=eo(seg(t,24.75+i*.1,25.4+i*.1));g+=B_(d,{...CAST[ci],x:150+i*260+(i-1.5)*dr*12,y:1030-dr*16,s:.85,blur:2.6,op:k,light:i<2?1:-1});});
 g+=`<rect y="1150" width="${W}" height="200" fill="${lg(d,[[0,'#07090c',0],[1,'#07090c',1]],0,0,0,1)}"/>`;
 g+=kline(t,[['অথচ তাদের',T(2,50)]],{y:150,font:'B',size:54,fill:'#c9bfae'});
 g+=kline(t,[['একটা',T(2,52)],['নামও',T(2,53)]],{y:270,size:104,fill:P.ink});
 g+=kline(t,[['জানি না।',T(2,56)]],{y:1260,size:92,fill:P.lamp,style:'slam'});
 return g+vign(d,.65);
},.25);

/* S8  guilt: the head goes down */
add(27.3,32.2,(t,d)=>{
 const P=PAL.A;
 const down=eio(seg(t,27.5,28.6));
 const lamp=lerp(1,.7,seg(t,27.3,29));
 let g=cam(desk(d,t,{lamp,writeK:[1,1,1],backY:down*70,backRot:-down*3,showHand:false}),lerp(1.12,1.18,seg(t,27.3,32.2)),400,1000);
 g+=kline(t,[['নিজেরে একটু',T(3,0)]],{y:170,font:'B',size:52,fill:'#c9bfae'});
 g+=kline(t,[['অপরাধী',T(3,2)],['লাগল।',T(3,3)]],{y:290,font:'Q',size:110,fill:P.lamp,style:'ink'});
 g+=kline(t,[['এইটা কি শুধু আমার',T(3,6)]],{y:460,font:'B',size:56,fill:P.ink});
 g+=kline(t,[['অকৃতজ্ঞতা?',T(3,10)]],{y:580,size:100,fill:P.ink,style:'pop'});
 return g+vign(d,.7);
});
