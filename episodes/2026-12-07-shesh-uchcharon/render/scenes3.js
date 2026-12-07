/* Act 4 (109.6 – 158.2): storage is not memory. Act 5 (158.2 – 233.7): the imprint. Act 6 (233.7 – end): the eight inside me. */
const C=PAL.C, A=PAL.A;

function phone(d,x,y,s,screen,op=1){
 const sc=clip(d,`<rect x="-170" y="-330" width="340" height="660" rx="30"/>`);
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><rect x="-188" y="-356" width="376" height="712" rx="46" fill="#0c0f13" stroke="#2c3440" stroke-width="4"/><g clip-path="${sc}"><rect x="-170" y="-330" width="340" height="660" fill="#eef1f4"/>${screen}</g><rect x="-50" y="-344" width="100" height="10" rx="5" fill="#1d232b"/></g>`;
}
const avatar=(x,y,r,col='#9aa8b3')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/><circle cx="${x}" cy="${y-r*.22}" r="${r*.36}" fill="#e8ecef" opacity=".85"/><path d="M${x-r*.62} ${y+r*.62} Q${x} ${y+r*.05} ${x+r*.62} ${y+r*.62}" fill="#e8ecef" opacity=".85"/>`;
function server(d,x,y,w,h,t,col='#1a2633'){
 let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" stroke="#2f4152" stroke-width="3"/>`;
 for(let i=0;i<Math.floor(h/38);i++){g+=`<rect x="${x+12}" y="${y+12+i*38}" width="${w-24}" height="28" rx="3" fill="#0f1720"/>`;
  for(let j=0;j<3;j++)g+=`<circle cx="${x+w-30-j*16}" cy="${y+26+i*38}" r="4" fill="${rnd(i*7+j+Math.floor(t*4+i))>.5?'#5fd3a0':'#25463a'}"/>`;}
 return g;
}

/* S21  "আমাদের তো সব থাকবে" : an empty old frame vs the feed */
add(109.6,118.9,(t,d)=>{
 let g=coldBg(d,.5);
 const ef=eo(seg(t,T(11,2)-.2,T(11,2)+.4));
 g+=`<g opacity="${ef*(1-seg(t,T(11,12),T(11,13)))}">${frameMotif(d,{x:540,y:720,w:300,h:380,col:'#a89a86',q:false})}<rect x="402" y="542" width="276" height="356" fill="#141a20" opacity=".6"/>${txt(540,1000,'আগের দিনের মানুষ','B',44,K.mut)}</g>`;
 const pk=eo(seg(t,T(11,12)-.2,T(11,12)+.4));
 const up=eio(seg(t,T(11,23)-.1,T(11,25)+.4));
 if(pk>0){
  const items=[['ছবি',T(11,16)],['স্ট্যাটাস',T(11,17)],['ভিডিও',T(11,18)],['বার্থডে রিমাইন্ডার',T(11,19)]];
  let sc=`<rect x="-170" y="-330" width="340" height="70" fill="#dfe6ee"/>${txt(-150,-284,'ফেসবুক','B',30,'#2a3640','start')}`;
  items.forEach(([s,t0],i)=>{const k=eo(seg(t,t0-.05,t0+.3));const y=-230+i*140;
   sc+=`<g opacity="${k}" transform="translate(${(1-k)*80} 0)"><rect x="-150" y="${y}" width="300" height="122" rx="14" fill="#fff" stroke="#d3dae1"/>${avatar(-110,y+40,24)}<rect x="-74" y="${y+24}" width="140" height="12" rx="6" fill="#c3ccd4"/>${txt(-74,y+92,s,'B',30,'#2a3640','start')}</g>`;});
  g+=phone(d,540,lerp(1500,760,pk)-up*900,1.05,sc,1-up);
 }
 // the posts rise into a server
 if(up>0){g+=`<g opacity="${up}">${server(d,330,460+(1-up)*300,420,560,t)}</g>`;
  for(let i=0;i<10;i++){const k=seg(t,T(11,23)+i*.06,T(11,23)+.8+i*.06);if(k>0&&k<1)g+=`<rect x="${470+rnd(i)*140}" y="${lerp(1300,700,eo(k))}" width="60" height="40" rx="6" fill="#dfe6ee" opacity="${1-k}"/>`;}}
 g+=kline(t,[['অনেকে ভাবতেছেন,',T(11,0)]],{y:180,font:'B',size:54,fill:K.mut,out:T(11,12)-.1});
 g+=kline(t,[['ছবি ছিল না,',T(11,6)],['ফেসবুক ছিল না।',T(11,9)]],{y:290,size:72,fill:K.ink,out:T(11,12)-.1});
 g+=kline(t,[['আমাদের তো',T(11,12)],['সব থাকবে।',T(11,14)]],{y:220,size:88,fill:K.ink,out:T(11,21)-.1});
 g+=kline(t,[['সব তো',T(11,21)],['সার্ভারে',T(11,23)],['জইমা আছে।',T(11,24)]],{y:230,size:80,fill:K.ink,colors:[0,K.cold]});
 return g+vign(d,.55);
});

/* S22  living vs dead accounts → digital graveyard (source line on screen) */
add(118.9,128.2,(t,d)=>{
 let g=coldBg(d,.5);
 const cols=8,rows=5,sx=118,sy=112,ox=540-(cols-1)*sx/2,oy=500;
 const turn=seg(t,T(12,8)-.2,T(12,13)+.4); // fraction turned to plaques
 const gv=seg(t,T(12,14),T(12,24)); // grid becomes server graves
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c, x=ox+c*sx, y=oy+r*sy;
  const k=eo(seg(t,118.9+i*.01,119.4+i*.01));
  const dead=rnd(i*3.3)<turn*1.05;
  if(!dead)g+=`<g opacity="${k*(1-gv*.7)}">${avatar(x,y,42,'#6f8aa0')}</g>`;
  else g+=`<g opacity="${k}"><path d="M${x-34} ${y+44} V${y-14} Q${x-34} ${y-46} ${x} ${y-46} Q${x+34} ${y-46} ${x+34} ${y-14} V${y+44}Z" fill="#59626b" stroke="#77818b" stroke-width="2"/><path d="M${x-14} ${y-6} H${x+14} M${x-10} ${y+10} H${x+10}" stroke="#2a3036" stroke-width="3"/></g>`;}
 // counter
  g+=`<g opacity="${seg(t,T(12,5),T(12,5)+.3)}">${txt(300,1090,'জীবিত','B',40,'#8fb3cc')}${txt(780,1090,'মৃত','B',40,'#a8b0b8')}</g>`;
 g+=`<g opacity="${seg(t,T(12,5),T(12,5)+.3)}"><rect x="160" y="1110" width="${280*(1-turn*.7)}" height="18" rx="9" fill="#6f8aa0"/><rect x="640" y="1110" width="${280*(.3+turn*.7)}" height="18" rx="9" fill="#59626b"/></g>`;
 g+=kline(t,[['কথা সত্য।',T(12,0)]],{y:180,font:'B',size:56,fill:K.mut,out:T(12,2)-.1});
 g+=kline(t,[['ফেসবুকে',T(12,4)],['জীবিত',T(12,5)],['মানুষের চাইতে',T(12,6)]],{y:180,font:'B',size:52,fill:K.cold,out:T(12,14)-.1,colors:[0,'#8fb3cc']});
 g+=kline(t,[['মৃত',T(12,8)],['মানুষের অ্যাকাউন্ট বেশি',T(12,9)]],{y:290,size:74,fill:K.ink,out:T(12,14)-.1});
 g+=kline(t,[['সবচেয়ে বড় সোশ্যাল মিডিয়াটা',T(12,15)]],{y:180,font:'B',size:52,fill:K.cold});
 g+=kline(t,[['ডিজিটাল',T(12,23)],['কবরস্থান।',T(12,24)]],{y:300,size:106,fill:K.accent,style:'slam'});
 g+=`<g opacity="${.8*seg(t,T(12,8),T(12,8)+.4)}">${txt(540,1240,'সূত্র: অক্সফোর্ড ইন্টারনেট ইনস্টিটিউট, ২০১৯ (Öhman ও Watson)','B',26,'#8ea2b4')}</g>`;
 return g+vign(d,.55);
},.3);

/* S23  "একটা জিনিস আমরা গোলাইয়া ফেলি": two threads tangle */
add(128.2,130.5,(t,d)=>{
 let g=coldBg(d,.5);
 const k=eio(seg(t,128.2,130.3));
 let p1='',p2='';for(let x=60;x<=1020;x+=10){const u=(x-60)/960;const a=Math.sin(u*Math.PI)*k;
  p1+=`${x},${(700+Math.sin(u*18+t*2)*160*a-120*(1-a)).toFixed(1)} `;p2+=`${x},${(700+Math.cos(u*16-t*2)*160*a+120*(1-a)).toFixed(1)} `;}
 g+=`<polyline points="${p1}" fill="none" stroke="#9fb8cc" stroke-width="6"/><polyline points="${p2}" fill="none" stroke="${A.lamp}" stroke-width="6"/>`;
 g+=txt(120,540-0,'থাকা','H',60,'#9fb8cc','start',`opacity="${1-k}"`)+txt(960,900,'মনে রাখা','H',60,A.lamp,'end',`opacity="${1-k}"`);
 g+=kline(t,[['কিন্তু একটা জিনিস',T(13,0)]],{y:200,font:'B',size:56,fill:K.mut});
 g+=kline(t,[['আমরা',T(13,3)],['গোলাইয়া ফেলি।',T(13,4)]],{y:320,size:90,fill:K.ink,style:'pop'});
 return g+vign(d,.55);
});

/* S24  থাকা ≠ মনে রাখা ; storage, drawer slams */
add(130.5,135.4,(t,d)=>{
 let g=coldBg(d,.5);
 g+=kline(t,[['থাকা',T(14,0)],['≠',T(14,1)],['মনে রাখা',T(14,2)]],{y:330,size:110,fill:K.ink,colors:['#9fb8cc',K.accent,A.lamp]});
 // filing cabinet
 const op=eio(seg(t,T(14,7),T(14,8)+.4)), sl=seg(t,T(14,11)-.05,T(14,11)+.12);
 const dx=lerp(0,230,op)*(1-sl);
 g+=`<g transform="translate(540 820)"><rect x="-230" y="-260" width="460" height="560" rx="10" fill="#2c3946" stroke="#3f5163" stroke-width="4"/>`;
 [0,1,2].forEach(i=>{const off=i===1?dx:0;g+=`<g transform="translate(0 ${-230+i*180+(i===1?0:0)}) translate(0 0)"><rect x="-210" y="0" width="420" height="160" rx="6" fill="#384a5b" transform="translate(0 0) scale(1)"/>`;
  if(i===1){g+=`<g transform="translate(0 ${off*.0})"><rect x="-210" y="0" width="420" height="160" rx="6" fill="#43576a" transform="translate(0 0)"/>`;
   if(off>10)for(let j=0;j<6;j++)g+=`<rect x="${-190+j*64}" y="${-40-off*.3}" width="54" height="${60+off*.3}" rx="3" fill="#cfd7de" opacity=".9" transform="rotate(${(j-2.5)*2} ${-160+j*64} 0)"/>`;
   g+=`<rect x="-40" y="${70+0}" width="80" height="14" rx="7" fill="#9fb0bf"/></g>`;}
  else g+=`<rect x="-40" y="70" width="80" height="14" rx="7" fill="#7f91a1"/>`;
  g+=`</g>`;});
 g+=`</g>`;
 const shake=sl>0&&sl<1?Math.sin(t*120)*6:0;
 g+=kline(t,[['এইটা',T(14,7)],['স্মৃতি না।',T(14,8)]],{y:1200,font:'B',size:62,fill:K.cold,out:T(14,10)-.1});
 g+=kline(t,[['এইটা',T(14,10)],['স্টোরেজ।',T(14,11)]],{y:1230,size:110,fill:K.accent,style:'slam'});
 return cam(g,1,540,675,shake,0)+vign(d,.55);
});

/* S25  great-grandfather's profile: you would scroll past */
add(135.4,148.9,(t,d)=>{
 let g=coldBg(d,.45);
 const scroll=t<T(15,15)?0:t<T(15,19)+.3?eio(seg(t,T(15,15),T(15,19)+.3))*900:900+(t>T(15,34)?ei(seg(t,T(15,34),T(15,37)+.4))*3200:0);
 let sc=`<rect x="-170" y="-330" width="340" height="660" fill="#eef1f4"/>`;
 let feed=`<rect x="-170" y="-330" width="340" height="190" fill="#c9b89a"/>`;
 feed+=`<g transform="translate(-100 -150)"><circle r="62" fill="#efe4cc"/><g transform="scale(.36)">${(()=>{const cp=clip(d,`<circle r="160"/>`);return `<g clip-path="${cp}" filter="${sepiaF(d)}">${studioBg(d,320,320)}${B_(d,{...CAST[0],x:0,y:40,s:.9})}</g>`})()}</g></g>`;
 feed+=txt(-20,-120,'আব্দুল জব্বার','H',30,'#2a3640','start')+txt(-20,-86,'১৯০৪ – ১৯৭১','B',22,'#6a7680','start');
 for(let i=0;i<24;i++){const x=-165+(i%3)*112, y=-40+Math.floor(i/3)*112;feed+=`<rect x="${x}" y="${y}" width="106" height="106" fill="${['#b8a588','#9c8a6e','#c9b89a','#8a7a62'][i%4]}"/><circle cx="${x+53}" cy="${y+40}" r="20" fill="#6e5c44" opacity=".6"/><rect x="${x+23}" y="${y+64}" width="60" height="40" rx="18" fill="#6e5c44" opacity=".6"/>`;}
 sc+=`<g transform="translate(0 ${-scroll})">${feed}</g>`;
 const pk=eo(seg(t,135.4,136.4));
 g+=phone(d,540,lerp(1500,800,pk),1.12,sc);
 // thumb flick
 if(t>T(15,34)-.2&&t<T(15,37)+.4){const k=seg(t,T(15,34)-.2,T(15,37)+.4);g+=`<g transform="translate(${640} ${lerp(1150,850,eio(k%1))})" opacity="${.9*(1-k*.3)}"><path d="M-30 0 Q-34 -70 0 -80 Q34 -70 30 0 L40 160 L-40 160Z" fill="#b47a54"/><ellipse cx="0" cy="-58" rx="18" ry="20" fill="#d9a17c"/></g>`;}
 // counter
 const ck=seg(t,T(15,15),T(15,17)+.6);
 if(ck>0&&t<T(15,20)+.2)g+=`<g opacity="${1-seg(t,T(15,19),T(15,20)+.2)}">${txt(880,520,bn(Math.round(10000*eo(ck)).toLocaleString('en-US')),'H',60,K.ink)}${txt(880,570,'ছবি','B',34,K.mut)}</g>`;
 // feelings he had, as chips
 [['রাগ',T(15,21),180,560],['অভিমান',T(15,22),180,680],['পুরানো জোকস',T(15,23),890,680]].forEach(([s,t0,x,y])=>{const k=eo(seg(t,t0-.05,t0+.3));if(k>0&&t<T(15,27)+.3)g+=`<g opacity="${k*(1-seg(t,T(15,27),T(15,27)+.3))}"><rect x="${x-mw(s,'B',40)/2-24}" y="${y-48}" width="${mw(s,'B',40)+48}" height="70" rx="35" fill="#1f2d3a" stroke="${K.slate2}"/>${txt(x,y,s,'B',40,K.ink)}</g>`;});
 g+=kline(t,[['ধরেন,',T(15,0)],['আপনার বাবার দাদার',T(15,1)]],{y:170,font:'B',size:54,fill:K.cold,out:T(15,9)-.1});
 g+=kline(t,[['যদি একটা',T(15,4)],['ফেসবুক প্রোফাইল থাকত',T(15,6)]],{y:270,size:70,fill:K.ink,out:T(15,9)-.1});
 g+=kline(t,[['আপনি কি রোজ রাতে বইসা',T(15,9)]],{y:170,font:'B',size:52,fill:K.cold,out:T(15,20)-.1});
 g+=kline(t,[['দশ হাজার ছবি',T(15,15)],['স্ক্রল করতেন?',T(15,18)]],{y:270,size:76,fill:K.ink,out:T(15,20)-.1});
 g+=kline(t,[['করতেন না।',T(15,27)]],{y:220,size:100,fill:K.ink,style:'slam',out:T(15,29)-.1});
 g+=kline(t,[['একটা অচেনা মানুষের মুখ দেইখা',T(15,29)]],{y:170,font:'B',size:52,fill:K.cold});
 g+=kline(t,[['স্ক্রল কইরা',T(15,34)],['চইলা যাইতেন।',T(15,36)]],{y:280,size:78,fill:K.ink});
 return g+vign(d,.55);
},.3);

/* S26  archives don't remember; people do. and people have little time */
add(148.9,158.2,(t,d)=>{
 let g=coldBg(d,.5);
 const warm=seg(t,T(16,5)-.1,T(16,7)+.4)*(1-seg(t,T(16,8),T(16,11)));
 g+=`<rect width="${W}" height="${H}" fill="${rg(d,[[0,A.lamp,.3*warm],[1,A.lamp,0]],.5,.55,.6)}"/>`;
 // archive boxes
 const bo=1-seg(t,T(16,5),T(16,6))*.75;
 for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=150+c*195, y=480+r*150;g+=`<g opacity="${bo}"><rect x="${x-85}" y="${y-60}" width="170" height="120" fill="#4a5866" stroke="#62717f" stroke-width="3"/><rect x="${x-40}" y="${y-20}" width="80" height="30" fill="#c9d1d8" opacity=".6"/></g>`;}
 // a pair of hands holding a photo, warm
 const hk=eo(seg(t,T(16,5)-.1,T(16,7)+.3))*(1-seg(t,T(16,11),T(16,12)+.3));
 if(hk>0)g+=`<g opacity="${hk}" transform="translate(540 ${lerp(1000,820,hk)})">${photo(d,{x:0,y:0,w:300,h:370,rot:-4,content:portrait(d,CAST[3],300,370,{blur:.8}),wear:.15})}<path d="M-230 160 Q-200 60 -140 90 Q-110 110 -130 180 L-150 260 L-250 260Z" fill="${A.skin}"/><path d="M230 160 Q200 60 140 90 Q110 110 130 180 L150 260 L250 260Z" fill="${A.skinSh}"/></g>`;
 // clock: time is short
 const clk=eo(seg(t,T(16,11)-.2,T(16,11)+.3));
 if(clk>0){const sp=t<T(16,13)?0:(t-T(16,13))*8;const ang=-90+sp*60+((t-T(16,11))*6);
  g+=`<g transform="translate(540 760) scale(${clk})"><circle r="230" fill="#d9dfe4"/><circle r="230" fill="none" stroke="#2f4152" stroke-width="14"/>${[...Array(12)].map((_,i)=>`<line x1="${Math.cos(i*Math.PI/6)*190}" y1="${Math.sin(i*Math.PI/6)*190}" x2="${Math.cos(i*Math.PI/6)*212}" y2="${Math.sin(i*Math.PI/6)*212}" stroke="#2f4152" stroke-width="8"/>`).join('')}<line x1="0" y1="0" x2="${Math.cos(ang*Math.PI/180/12)*110}" y2="${Math.sin(ang*Math.PI/180/12)*110}" stroke="#1c2834" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.cos(ang*Math.PI/180)*170}" y2="${Math.sin(ang*Math.PI/180)*170}" stroke="#1c2834" stroke-width="7" stroke-linecap="round"/><circle r="12" fill="${K.accent}"/></g>`;}
 g+=kline(t,[['আর্কাইভ',T(16,0)],['মানুষকে মনে রাখে না।',T(16,1)]],{y:200,font:'B',size:58,fill:K.cold,out:T(16,8)-.1,colors:[K.ink]});
 g+=kline(t,[['মনে রাখে',T(16,5)],['মানুষ।',T(16,7)]],{y:320,size:110,fill:A.lamp,out:T(16,8)-.1});
 g+=kline(t,[['আর মানুষের নিজেরই',T(16,8)]],{y:200,font:'B',size:56,fill:K.cold});
 g+=kline(t,[['সময়',T(16,11)],['কম।',T(16,12)]],{y:320,size:110,fill:K.ink});
 g+=kline(t,[['মৃত মানুষের প্রোফাইল ঘাঁটার',T(16,20)]],{y:1150,font:'B',size:52,fill:K.cold});
 g+=kline(t,[['ফুরসত কার আছে?',T(16,24)]],{y:1260,size:80,fill:K.ink});
 return g+vign(d,.55);
});

/* ================= ACT 5 ================= */
/* S27  carving a name: why so desperate */
add(158.2,161.3,(t,d)=>{
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2a2a30'],[1,'#121216']],0,0,0,1)}"/>`;
 g+=`<rect x="140" y="420" width="800" height="560" fill="${lg(d,[[0,'#7d7a74'],[1,'#4a4844']],0,0,0,1)}"/>`;
 const k=seg(t,158.4,160.9);
 const cc=clip(d,`<rect x="200" y="560" width="${680*k}" height="300"/>`);
 g+=`<g clip-path="${cc}">${txt(542,762,'আমার নাম','H',150,'#2e2c29')}${txt(540,758,'আমার নাম','H',150,'#3a3835')}</g>`;
 const cx=200+680*k, hit=Math.abs(Math.sin(t*16));
 g+=`<g transform="translate(${cx} ${700-hit*20}) rotate(-30)"><rect x="-10" y="-160" width="20" height="160" fill="#a7a9ab"/><rect x="-22" y="-300" width="44" height="140" rx="8" fill="#6b4a2e"/></g>`;
 for(let i=0;i<10;i++){const a=rnd(i+Math.floor(t*16))*Math.PI-Math.PI;g+=`<circle cx="${cx+Math.cos(a)*30*hit+i}" cy="${700+Math.sin(a)*40*hit}" r="3" fill="#c9c6c0" opacity="${hit}"/>`;}
 g+=kline(t,[['তাইলে আমরা এইভাবে মনে থাকার জন্য',T(17,0)]],{y:200,font:'B',size:50,fill:'#c9c6c0'});
 g+=kline(t,[['এত',T(17,6)],['মরিয়া',T(17,7)],['হই কেন?',T(17,8)]],{y:1160,size:100,fill:'#f2ece2',style:'pop'});
 return g+vign(d,.6);
});

/* S28  ego: the world goes on */
add(161.3,174.9,(t,d)=>{
 let g='';
 const ph=t<T(18,15)?0:t<T(18,27)?1:2;
 if(ph===0){ // ego
  g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#241b14'],[1,'#0e0a08']],0,0,0,1)}"/>`;
  const k=eo(seg(t,T(18,2)-.05,T(18,2)+.4));
  g+=`<g transform="translate(540 700) scale(${lerp(.6,1,k)+Math.sin(t*3)*.01})" opacity="${k}">${txt(0,90,'ইগো','H',300,A.lamp)}</g>`;
  // the world (a circle) keeps turning regardless
  const wk=seg(t,T(18,10)-.2,T(18,10)+.4);
  g+=`<g opacity="${wk}" transform="translate(540 1050) rotate(${t*20})"><circle r="120" fill="none" stroke="#c9bfae" stroke-width="4" stroke-dasharray="20 14"/></g>`;
  g+=kline(t,[['আমাদের',T(18,1)]],{y:240,font:'B',size:56,fill:'#c9bfae'});
  g+=kline(t,[['মানতে চায় না যে আমরা না থাকলেও',T(18,3)]],{y:1260,font:'B',size:46,fill:'#c9bfae',out:T(18,10)-.1});
  g+=kline(t,[['দুনিয়াটা',T(18,10)],['ঠিক আগের মতোই চলবে।',T(18,11)]],{y:1260,font:'B',size:56,fill:'#f4ead8'});
 } else if(ph===1){ // the tea doesn't cool, the jam doesn't ease
  g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#ffcf7a'],[1,'#f2894a']],0,0,0,1)}"/>`;
  // tea cup with steam (left)
  g+=`<g transform="translate(300 620)"><ellipse cx="0" cy="110" rx="170" ry="34" fill="#d8c3a0"/><path d="M-110 -40 L110 -40 L90 90 Q0 120 -90 90Z" fill="#fff8ea"/><path d="M110 -10 Q170 0 150 50 Q130 80 95 66" stroke="#fff8ea" stroke-width="18" fill="none"/><ellipse cx="0" cy="-40" rx="110" ry="24" fill="#8a4a22"/>${[0,1,2].map(i=>`<path d="M${-40+i*40} -70 Q${-60+i*40+Math.sin(t*2+i)*20} -150 ${-30+i*40} -210 Q${0+i*40-Math.sin(t*2+i)*20} -270 ${-30+i*40} -330" stroke="#fff" stroke-width="12" fill="none" opacity=".5" stroke-linecap="round"/>`).join('')}</g>`;
  // traffic jam (right): rickshaws, buses, barely moving
  g+=`<rect x="560" y="420" width="460" height="460" rx="18" fill="#3a3a44"/><g clip-path="${clip(d,`<rect x="560" y="420" width="460" height="460" rx="18"/>`)}">`;
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=580+c*130+((t*6)%130)*(r%2?1:-.3)-60, y=480+r*140;const col=['#d9443a','#2f7a5a','#d9a441','#3a6ea8'][(r+c)%4];
   g+=`<g transform="translate(${x} ${y})"><rect x="0" y="0" width="110" height="70" rx="10" fill="${col}"/><rect x="10" y="10" width="40" height="24" fill="#cfe3f0" opacity=".7"/><circle cx="25" cy="72" r="12" fill="#111"/><circle cx="85" cy="72" r="12" fill="#111"/></g>`;}
  g+=`</g>`;
  g+=kline(t,[['চা',T(18,18)],['ঠান্ডা',T(18,19)],['হইয়া যাবে না,',T(18,20)]],{x:300,y:1000,font:'B',size:48,fill:'#3b2a1c',maxW:460,shadow:false});
  g+=kline(t,[['জ্যাম',T(18,24)],['কমবে না।',T(18,25)]],{x:790,y:1000,font:'B',size:48,fill:'#3b2a1c',maxW:440,shadow:false});
  g+=kline(t,[['আমাদের অনুপস্থিতিতে',T(18,15)]],{y:240,size:76,fill:'#3b2a1c',shadow:false});
 } else { // carve, become big, "দ্যাখো, আমি ছিলাম"
  g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2a2a30'],[1,'#121216']],0,0,0,1)}"/>`;
  const mk=eo(seg(t,T(18,32),T(18,35)+.5));
  g+=`<g transform="translate(540 1200)"><path d="M-260 0 L-200 ${-560*mk} L200 ${-560*mk} L260 0Z" fill="${lg(d,[[0,'#8a8780'],[1,'#56534e']],0,0,1,0)}"/>${mk>.6?txt(0,-560*mk+150,'আমি','H',110,'#2e2c29'):''}</g>`;
  g+=`<circle cx="540" cy="${1200-560*mk-60}" r="200" fill="${rg(d,[[0,A.lamp,.35*mk],[1,A.lamp,0]])}"/>`;
  g+=kline(t,[['আমরা',T(18,27)],['নাম খোদাই করতে চাই,',T(18,28)]],{y:180,font:'B',size:54,fill:'#c9c6c0'});
  g+=kline(t,[['বড় কিছু হইতে চাই,',T(18,32)]],{y:270,font:'B',size:54,fill:'#c9c6c0'});
  g+=kline(t,[['দ্যাখো,',T(18,40)],['আমি',T(18,41)],['ছিলাম।',T(18,42)]],{y:420,font:'Q',size:110,fill:A.lamp,style:'ink'});
 }
 return g+vign(d,.5);
});

/* S29  old rites already knew: tarpan, sadaqah jariyah */
add(174.9,197.5,(t,d)=>{
 const P=C;let g='';
 const part2=t>=T(19,33);
 // dawn river
 g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#3a4a78'],[.45,'#e8a06a'],[.62,'#ffd49a'],[1,'#ffd49a']],0,0,0,1)}"/>`;
 g+=`<circle cx="540" cy="760" r="90" fill="#fff4d6"/><circle cx="540" cy="760" r="380" fill="${rg(d,[[0,'#fff4d6',.5],[1,'#fff4d6',0]])}"/>`;
 g+=`<path d="M0 760 Q200 740 400 756 Q700 742 1080 760 L1080 800 L0 800Z" fill="#4a3a52"/>`;
 g+=`<rect x="0" y="790" width="${W}" height="560" fill="${lg(d,[[0,'#d58a5a'],[.4,'#6a5470'],[1,'#2a2844']],0,0,0,1)}"/>`;
 for(let i=0;i<14;i++){const y=820+i*36, ph=t*.6+i;g+=`<path d="M${(Math.sin(ph)*60+i*70)%1080} ${y} h${120+rnd(i)*120}" stroke="#ffe2b4" stroke-width="3" opacity="${.5-i*.03}"/>`;}
 if(!part2){
  // cupped hands release water, three named drops, a fourth that doesn't come
  g+=`<g transform="translate(540 1060)"><path d="M-200 60 Q-180 -40 -40 -20 L0 30 L40 -20 Q180 -40 200 60 Q120 180 0 170 Q-120 180 -200 60Z" fill="#8d5a3c"/><path d="M-160 60 Q-60 110 0 100 Q60 110 160 60" stroke="#5e3524" stroke-width="4" fill="none"/></g>`;
  [['বাবা',T(19,23)],['দাদা',T(19,24)],['দাদার বাবা',T(19,25)]].forEach(([s,t0],i)=>{const k=seg(t,t0-.05,t0+.9);if(k<=0)return;const x=360+i*180, y=lerp(1040,1220,ei(k));
   g+=`<path d="M${x} ${y-24} Q${x+16} ${y} ${x} ${y+12} Q${x-16} ${y} ${x} ${y-24}Z" fill="#dff1ff" opacity="${1-seg(t,t0+.8,t0+1.4)}"/>`;
   if(k>=1)g+=`<ellipse cx="${x}" cy="1222" rx="${40+(t-t0-.9)*40}" ry="${8+(t-t0-.9)*6}" fill="none" stroke="#fff" opacity="${clamp(.6-(t-t0-.9)*.5)}"/>`;
   g+=kline(t,[[s,t0]],{x,y:960,font:'B',size:46,fill:'#fff3df',maxW:240});});
  const q=seg(t,T(19,27),T(19,30));if(q>0)g+=`<g opacity="${q*(1-seg(t,T(19,31),T(19,32)+.3))}">${txt(900,960,'?','H',70,'#fff3df')}</g>`;
  g+=kline(t,[['পুরানো',T(19,5)],['ধর্মীয় রীতিগুলা',T(19,6)]],{y:180,size:76,fill:'#fff3df',out:T(19,15)-.1});
  g+=kline(t,[['এই সত্যটা অনেক আগেই মাইনা নিছে।',T(19,9)]],{y:280,font:'B',size:50,fill:'#fff3df',out:T(19,15)-.1});
  g+=kline(t,[['শ্রাদ্ধ বা তর্পণে',T(19,15)]],{y:180,size:76,fill:'#fff3df'});
  g+=kline(t,[['নাম ধরা হয়',T(19,18)],['তিন প্রজন্মের',T(19,21)]],{y:280,font:'B',size:54,fill:'#fff3df',colors:[0,P.legacy]});
  g+=kline(t,[['এর বাইরে আর যাওয়া হয় না।',T(19,27)]],{y:1300,font:'B',size:46,fill:'#fff3df'});
 } else {
  // a village well; water keeps flowing to people who never knew the digger
  const wk=eo(seg(t,T(19,45)-.2,T(19,46)+.3));
  g+=`<g transform="translate(330 ${lerp(1150,1000,wk)})" opacity="${wk}"><ellipse cx="0" cy="40" rx="150" ry="40" fill="#5a4a40"/><rect x="-150" y="-60" width="300" height="100" fill="#8a6f5a"/><ellipse cx="0" cy="-60" rx="150" ry="40" fill="#3a2e28"/><ellipse cx="0" cy="-60" rx="120" ry="28" fill="#1e2a3a"/><path d="M-140 -60 V-260 M140 -60 V-260 M-160 -260 H160" stroke="#5a3a24" stroke-width="16"/><circle cx="0" cy="-260" r="22" fill="#3a2a1e"/><line x1="0" y1="-240" x2="0" y2="${-140+Math.sin(t*2)*30}" stroke="#c9b48a" stroke-width="4"/><rect x="-22" y="${-140+Math.sin(t*2)*30}" width="44" height="40" rx="6" fill="#9aa3a6"/></g>`;
  const bk=eo(seg(t,T(19,50)-.2,T(19,50)+.3));
  g+=`<g transform="translate(780 ${lerp(1150,1000,bk)})" opacity="${bk}"><path d="M-160 0 Q-80 -30 0 0 Q80 -30 160 0 V-180 Q80 -210 0 -180 Q-80 -210 -160 -180Z" fill="#f4ead8"/><path d="M0 0 V-180" stroke="#b8a98a" stroke-width="4"/><g stroke="#b8a98a" stroke-width="3">${[...Array(5)].map((_,i)=>`<line x1="-140" y1="${-150+i*28}" x2="-20" y2="${-150+i*28}"/><line x1="20" y1="${-150+i*28}" x2="140" y2="${-150+i*28}"/>`).join('')}</g></g>`;
  // the first person, far away and faint
  const fp=seg(t,T(19,58)-.2,T(19,58)+.6);
  g+=silo(540,800,150,'#2a2440',fp*.75*(1-seg(t,196.6,197.5)));
  g+=kline(t,[['ইসলামের',T(19,34)],['সদকায়ে জারিয়ার',T(19,35)],['ধারণাতেও',T(19,37)]],{y:180,font:'B',size:54,fill:'#fff3df',out:T(19,45)-.1});
  g+=kline(t,[['নামের কথা নাই,',T(19,39)]],{y:300,size:76,fill:'#fff3df',out:T(19,45)-.1});
  g+=kline(t,[['আছে',T(19,42)],['কাজের কথা।',T(19,43)]],{y:410,size:90,fill:P.legacy,out:T(19,45)-.1});
  g+=kline(t,[['একটা',T(19,45)],['কুয়া',T(19,46)]],{x:330,y:1250,size:70,fill:'#fff3df',maxW:420});
  g+=kline(t,[['উপকারী',T(19,49)],['শিক্ষা',T(19,50)]],{x:780,y:1250,size:70,fill:'#fff3df',maxW:420});
  g+=kline(t,[['যেইটা চলতে থাকে,',T(19,51)]],{y:200,font:'B',size:56,fill:'#3b2a1c',shadow:false});
  g+=kline(t,[['প্রথম মানুষটা কে ছিলেন',T(19,58)]],{y:300,font:'Q',size:70,fill:'#3b2a1c',style:'ink',shadow:false});
 }
 return g+vign(d,.4);
},.35);

/* S30  TURN: two ways to live: name, or imprint */
add(197.5,202.4,(t,d)=>{
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#1d1a22'],[1,'#0e0c10']],0,0,0,1)}"/>`;
 const l=eo(seg(t,T(20,4)-.1,T(20,4)+.4)), r=eo(seg(t,T(20,9)-.1,T(20,9)+.4));
 g+=`<g opacity="${l}" transform="translate(290 700)"><rect x="-200" y="-260" width="400" height="520" rx="12" fill="#2a2630" stroke="#5a5560"/>${txt(0,40,'নাম','H',150,'#e8e2d8')}${txt(0,180,'অক্ষর','B',40,'#8a8590')}</g>`;
 // imprint: a turmeric handprint
 const hp=`<g fill="${C.legacy}"><ellipse cx="0" cy="40" rx="80" ry="90"/>${[[-70,-60,-28],[-30,-110,-8],[14,-120,6],[56,-96,20]].map(([x,y,a])=>`<rect x="${x-17}" y="${y-60}" width="34" height="${a?120:130}" rx="17" transform="rotate(${a} ${x} ${y})"/>`).join('')}<rect x="-130" y="-10" width="34" height="100" rx="17" transform="rotate(-50 -110 40)"/></g>`;
 g+=`<g opacity="${r}" transform="translate(790 700)"><rect x="-200" y="-260" width="400" height="520" rx="12" fill="#2b2418" stroke="#6a5530"/><g transform="translate(0 -20) scale(${lerp(1.3,1,r)})" opacity=".92">${hp}</g>${txt(0,210,'ছাপ','H',90,C.legacy)}</g>`;
 g+=`<circle cx="790" cy="700" r="320" fill="${rg(d,[[0,C.legacy,.15*r],[1,C.legacy,0]])}"/>`;
 g+=kline(t,[['মানুষ আসলে',T(20,0)],['দুইভাবে বাঁচে।',T(20,2)]],{y:220,size:80,fill:'#f4ead8'});
 g+=kline(t,[['নাম হিসাবে,',T(20,4)]],{x:290,y:1110,font:'B',size:46,fill:'#c9c4cc',maxW:420});
 g+=kline(t,[['অভ্যাস বা',T(20,7)],['ছাপ হিসাবে।',T(20,9)]],{x:790,y:1110,font:'B',size:46,fill:C.legacy,maxW:420});
 return g+vign(d,.5);
},.3);

/* S31  names are fragile; imprints aren't */
add(202.4,210.1,(t,d)=>{
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#1d1a22'],[1,'#0e0c10']],0,0,0,1)}"/>`;
 const blow=seg(t,T(21,11),T(21,14)+.6);
 const letters=['ন','া','ম'];
 // the word নাম cracks then blows away as particles
 const crack=seg(t,T(21,2),T(21,3));
 g+=`<g opacity="${1-blow}" transform="translate(${blow*300} ${-blow*120})">${txt(540,640,'নাম','H',260,'#e8e2d8')}</g>`;
 if(crack>0&&blow<1)g+=`<path d="M470 470 L520 560 L490 610 L560 700" stroke="#0e0c10" stroke-width="${6*crack}" fill="none" opacity="${1-blow}"/>`;
 if(blow>0)for(let i=0;i<120;i++){const x0=380+rnd(i)*320, y0=480+rnd(i+.4)*200;const k=clamp(blow*1.4-rnd(i+.2)*.4);g+=`<circle cx="${x0+k*(400+rnd(i)*300)}" cy="${y0-k*(150+rnd(i+.1)*200)}" r="${2+rnd(i)*3}" fill="#e8e2d8" opacity="${(1-k)*.9}"/>`;}
 // generations counter
 const gk=seg(t,T(21,7)-.1,T(21,10)+.3);
 g+=`<g opacity="${gk*(1-blow)}">${[0,1,2].map(i=>`<circle cx="${420+i*120}" cy="860" r="20" fill="${i<2?'#c9c4cc':'#5a5560'}"/>`).join('')}</g>`;
 // the imprint stays
 const ik=eo(seg(t,T(21,15),T(21,16)+.4));
 if(ik>0){g+=`<circle cx="540" cy="760" r="${300*ik}" fill="${rg(d,[[0,C.legacy,.35],[1,C.legacy,0]])}"/><g transform="translate(540 760) scale(${1.3*ik})" fill="${C.legacy}"><ellipse cx="0" cy="40" rx="80" ry="90"/>${[[-70,-60,-28],[-30,-110,-8],[14,-120,6],[56,-96,20]].map(([x,y,a])=>`<rect x="${x-17}" y="${y-60}" width="34" height="120" rx="17" transform="rotate(${a} ${x} ${y})"/>`).join('')}<rect x="-130" y="-10" width="34" height="100" rx="17" transform="rotate(-50 -110 40)"/></g>`;}
 g+=kline(t,[['নাম খুব',T(21,0)],['ভঙ্গুর',T(21,2)],['জিনিস।',T(21,3)]],{y:220,size:84,fill:'#f4ead8',colors:[0,'#c9c4cc'],out:T(21,15)-.1});
 g+=kline(t,[['দুই তিন প্রজন্ম টেকে,',T(21,7)]],{y:1000,font:'B',size:52,fill:'#c9c4cc',out:T(21,15)-.1});
 g+=kline(t,[['হাওয়ায় মিলাইয়া যায়।',T(21,12)]],{y:1100,font:'Q',size:64,fill:'#c9c4cc',style:'ink',out:T(21,15)-.1});
 g+=kline(t,[['কিন্তু',T(21,15)],['ছাপ',T(21,16)]],{y:220,size:100,fill:C.legacy});
 g+=kline(t,[['সহজে',T(21,17)],['মরে না।',T(21,18)]],{y:1200,size:96,fill:'#f4ead8',style:'slam'});
 return g+vign(d,.5);
});

/* S32  montage of imprints */
function handsSpice(d,t,x,y,col,sk,skS){
 return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="120" rx="230" ry="50" fill="#5a4030"/><ellipse cx="0" cy="110" rx="200" ry="38" fill="#7a5638"/><ellipse cx="-60" cy="104" rx="60" ry="14" fill="#e0a52a"/><ellipse cx="60" cy="104" rx="50" ry="12" fill="#b83a1e"/><ellipse cx="0" cy="98" rx="40" ry="10" fill="#6b3d1e"/>
 <path d="M-260 -60 Q-160 -110 -60 -60 Q-20 -40 -30 -10 Q-80 10 -150 0 L-260 20Z" fill="${sk}"/><path d="M-60 -60 Q-30 -70 -10 -50" stroke="${skS}" stroke-width="5" fill="none"/>
 <g transform="translate(-20 -10) rotate(${20+Math.sin(t*3)*6})"><rect x="0" y="-6" width="140" height="12" rx="6" fill="#9a8a6a"/><ellipse cx="150" cy="0" rx="24" ry="14" fill="#9a8a6a"/><ellipse cx="150" cy="-4" rx="18" ry="8" fill="${col}"/></g>
 ${[...Array(10)].map((_,i)=>{const k=((t*1.5+i*.1)%1);return `<circle cx="${110+rnd(i)*20}" cy="${40+k*60}" r="3" fill="${col}" opacity="${1-k}"/>`}).join('')}</g>`;
}
add(210.1,233.7,(t,d)=>{
 let g='';
 const mc=T(22,15)-.05; // match cut to mother's hands
 if(t<216.3){
  if(t<mc){ // great-grandmother: sepia
   let s=paperBg(d)+handsSpice(d,t,540,760,'#e0a52a','#9a6a46','#5a3a26');
   g+=`<g filter="${sepiaF(d)}">${s}</g>`;
   g+=kline(t,[['আপনি যে',T(22,0)],['প্রপিতামহীর',T(22,2)],['নাম জানেন না,',T(22,3)]],{y:220,size:72,fill:'#3b2a1c',shadow:false});
   g+=kline(t,[['তার হাতের রান্নার',T(22,6)],['মশলার মাপ',T(22,11)]],{y:1180,font:'B',size:56,fill:'#3b2a1c',shadow:false,colors:[0,'#8a5a14']});
  } else { // mother: full colour, warm
   g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#ffe2a8'],[1,'#f2a95a']],0,0,0,1)}"/>`+handsSpice(d,t,540,760,'#f2b21b','#b47a54','#6a3b26');
   g+=`<path d="M-20 0" />`;
   g+=kline(t,[['হয়তো আপনার',T(22,13)],['মায়ের হাতে',T(22,15)]],{y:220,size:80,fill:'#3b2a1c',shadow:false,colors:[0,'#a3460e']});
   g+=kline(t,[['এখনো আছে।',T(22,17)]],{y:1180,size:80,fill:'#3b2a1c',shadow:false});
  }
 } else if(t<223.9){ // pond and the mango tree
  const gr=eio(seg(t,T(22,27),T(22,37)));
  g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#ffd99a'],[.6,'#f7b56a'],[1,'#8aa060']],0,0,0,1)}"/>`;
  g+=`<ellipse cx="300" cy="1120" rx="380" ry="90" fill="#4f7c86"/><ellipse cx="300" cy="1110" rx="330" ry="60" fill="#79a7ab" opacity=".6"/>`;
  g+=`<rect x="0" y="1020" width="${W}" height="40" fill="#6f8a3e" opacity=".0"/>`;
  // tree grows
  const th=lerp(60,400,gr), cw=lerp(40,340,gr);
  g+=`<g transform="translate(720 1080)"><path d="M-${8+22*gr} 0 Q-${6+18*gr} ${-th*.6} -4 ${-th} L4 ${-th} Q${6+18*gr} ${-th*.6} ${8+22*gr} 0Z" fill="#5a3a24"/>`;
  g+=`<ellipse cx="0" cy="${-th-cw*.25}" rx="${cw}" ry="${cw*.62}" fill="#2f6b3a"/><ellipse cx="${-cw*.4}" cy="${-th-cw*.1}" rx="${cw*.6}" ry="${cw*.4}" fill="#3d7f45"/><ellipse cx="${cw*.4}" cy="${-th-cw*.35}" rx="${cw*.55}" ry="${cw*.38}" fill="#4a8f4f"/>`;
  if(gr>.85)for(let i=0;i<8;i++)g+=`<ellipse cx="${-cw*.6+rnd(i)*cw*1.2}" cy="${-th-cw*.2+rnd(i+.5)*cw*.4}" rx="10" ry="14" fill="#e0b43a"/>`;
  g+=`</g>`;
  // the planter (seen at the start, then gone) and people in the shade later
  const pl=1-seg(t,T(22,28),T(22,30));
  g+=`<g opacity="${pl*.9}" filter="${sepiaF(d)}">${silo(640,1080,300,'#4a3a2e')}</g>`;
  const sh=eo(seg(t,T(22,37)-.1,T(22,37)+.6));
  if(sh>0){g+=`<ellipse cx="720" cy="1100" rx="${380*sh}" ry="40" fill="#000" opacity=".22"/>`;[[560,'f'],[640,'m'],[800,'m'],[880,'f']].forEach(([x,k],i)=>g+=seated(x,1100,1.2,['#a2452f','#2f5d50','#3a6ea8','#d9a441'][i],sh));}
  g+=kline(t,[['বাড়ির পুকুরপাড়ে',T(22,19)],['ষাট বছর আগে',T(22,21)]],{y:200,size:72,fill:'#3b2a1c',shadow:false,colors:[0,'#8a3a14']});
  g+=kline(t,[['তার নাম কেউ মনে রাখে নাই,',T(22,29)]],{y:310,font:'B',size:52,fill:'#3b2a1c',shadow:false,out:T(22,35)-.1});
  g+=kline(t,[['কিন্তু গাছটার',T(22,35)],['ছায়ায়',T(22,37)],['এখনো মানুষ বসে।',T(22,38)]],{y:1290,font:'B',size:52,fill:'#3b2a1c',shadow:false,colors:[0,'#2f6b3a']});
 } else if(t<228.0){ // kindness passes on
  g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2a2030'],[1,'#141018']],0,0,0,1)}"/>`;
  const xs=[200,540,880];
  xs.forEach((x,i)=>g+=silo(x,1080,420,'#3a3040',1,i===1?'f':'m'));
  const p1=seg(t,T(22,45)-.2,T(22,47)), p2=seg(t,T(22,49),T(22,52)+.3);
  const gx=p1<1?lerp(260,480,eio(p1)):lerp(600,820,eio(p2));
  g+=`<circle cx="${gx}" cy="${800}" r="34" fill="#ffd27a"/><circle cx="${gx}" cy="800" r="160" fill="${rg(d,[[0,C.legacy,.6],[1,C.legacy,0]])}"/>`;
  [0,1,2].forEach(i=>{const lit=i===0?1:i===1?seg(t,T(22,46),T(22,47)):seg(t,T(22,52),T(22,52)+.4);g+=`<g opacity="${lit}">${silo(xs[i],1080,420,'none',1,i===1?'f':'m',`stroke="${C.legacy}" stroke-width="12"`)}</g>`;});
  g+=kline(t,[['আজকে আপনি কাউরে একটু',T(22,41)]],{y:200,font:'B',size:52,fill:'#e8e2d8'});
  g+=kline(t,[['সহানুভূতি',T(22,45)],['দেখাইলেন,',T(22,46)]],{y:320,size:90,fill:C.legacy});
  g+=kline(t,[['সে হয়তো কাল',T(22,47)],['অন্য কাউরে দেখাবে।',T(22,50)]],{y:1240,font:'B',size:54,fill:'#e8e2d8'});
 } else if(t<231.0){ // chain: two links later the name falls off
  g+=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#2a2030'],[1,'#141018']],0,0,0,1)}"/>`;
  const sl=(t-228)*40;
  for(let i=0;i<7;i++){const x=120+i*150-sl;g+=`<ellipse cx="${x}" cy="700" rx="90" ry="50" fill="none" stroke="${i===0?C.legacy:'#8a8590'}" stroke-width="22" transform="rotate(${i%2?0:0} ${x} 700)"/>`;}
  const tag=1-seg(t,T(22,59),T(22,60)+.4);
  g+=`<g opacity="${tag}" transform="translate(${120-sl} ${780+(1-tag)*200}) rotate(${(1-tag)*40})"><line x1="0" y1="-30" x2="0" y2="20" stroke="#8a8590" stroke-width="3"/><rect x="-80" y="20" width="160" height="60" rx="8" fill="#e8e2d8"/>${txt(0,62,'আপনার নাম','B',30,'#2a2320')}</g>`;
  g+=kline(t,[['শিকলের',T(22,53)],['দুই ঘর পরেই',T(22,54)]],{y:220,size:80,fill:'#e8e2d8'});
  g+=kline(t,[['আপনার নাম',T(22,57)],['হারাইয়া যাবে।',T(22,59)]],{y:1150,font:'B',size:56,fill:'#c9c4cc'});
 } else { // blank credit roll
  g+=`<rect width="${W}" height="${H}" fill="#0b0a0d"/>`;
  const sc=(t-231)*70;
  for(let i=0;i<14;i++){const y=1400-sc+i*110-200;g+=`<rect x="${300}" y="${y}" width="${150+rnd(i)*60}" height="16" rx="8" fill="#3a3640"/><rect x="${560}" y="${y}" width="${180+rnd(i+.3)*60}" height="16" rx="8" fill="#2a2630"/>`;}
  g+=kline(t,[['কিন্তু কাজটা থাইকা যাবে,',T(22,61)]],{y:520,font:'B',size:58,fill:'#e8e2d8'});
  g+=kline(t,[['ক্রেডিট ছাড়াই।',T(22,65)]],{y:660,size:100,fill:C.legacy});
 }
 return g+vign(d,.45);
});

/* ================= ACT 6 ================= */
/* S33  back at the desk: how many will remember me */
add(233.7,236.2,(t,d)=>{
 let g=cam(desk(d,t,{lamp:.9,writeK:[1,1,1],showHand:false}),lerp(1.1,1.16,seg(t,233.7,236.2)),400,1000);
 g+=kline(t,[['আমি মইরা গেলে',T(23,0)]],{y:180,font:'B',size:58,fill:'#c9bfae'});
 g+=kline(t,[['কয়জন',T(23,3)],['আমারে',T(23,4)],['মনে রাখবে?',T(23,5)]],{y:300,size:96,fill:A.ink});
 return g+vign(d,.65);
},.4);

/* S34  a few people, then none */
add(236.2,247.5,(t,d)=>{
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#161b24'],[1,'#07090c']],0,0,0,1)}"/>`;
 const nameOp=1-seg(t,T(24,30),T(24,31)+.3);
 g+=`<circle cx="540" cy="700" r="300" fill="${rg(d,[[0,A.lamp,.35*nameOp],[1,A.lamp,0]])}"/>`;
 g+=`<g opacity="${nameOp}">${txt(540,720,'আমার নাম','H',90,A.lamp)}</g>`;
 if(nameOp<1)for(let i=0;i<70;i++){const k=clamp((1-nameOp)*1.3-rnd(i)*.3);g+=`<circle cx="${380+rnd(i+.2)*320+k*200}" cy="${660+rnd(i+.6)*80-k*260}" r="${2+rnd(i)*3}" fill="${A.lamp}" opacity="${(1-k)*.8}"/>`;}
 // few people around, fading one by one
 const ppl=[[220,1100,'f'],[400,1150,'m'],[680,1150,'m'],[860,1100,'f'],[540,1180,'m']];
 ppl.forEach(([x,y,k],i)=>{const inK=eo(seg(t,T(24,3)+i*.1,T(24,5)+i*.1));const out=i<4?seg(t,T(24,14)+i*.6,T(24,14)+i*.6+.6):seg(t,T(24,27),T(24,28)+.3);
  g+=silo(x,y,300,'#2a3140',inK*(1-out),k);
  if(i===4){const sp=seg(t,T(24,22),T(24,26))*(1-out);g+=`<g opacity="${sp}" transform="translate(${x+50} ${y-360})"><path d="M0 0 h200 a20 20 0 0 1 20 20 v40 a20 20 0 0 1 -20 20 h-180 l-20 20 v-20 a20 20 0 0 1 -20 -20 v-40 a20 20 0 0 1 20 -20Z" fill="#dfe6ee" opacity=".9"/>${txt(100,52,'…আমার নাম','B',28,'#2a3640')}</g>`;}
 });
 g+=kline(t,[['সত্যি কথা বলতে,',T(24,0)]],{y:180,font:'B',size:54,fill:'#c9bfae',out:T(24,6)-.1});
 g+=kline(t,[['খুব কম',T(24,3)],['মানুষ।',T(24,5)]],{y:290,size:96,fill:A.ink,out:T(24,11)-.1});
 g+=kline(t,[['তাও খুব অল্প দিনের জন্য।',T(24,6)]],{y:390,font:'B',size:52,fill:'#c9bfae',out:T(24,11)-.1});
 g+=kline(t,[['যারা নিজেরাও একদিন থাকবেন না।',T(24,14)]],{y:220,font:'B',size:54,fill:'#c9bfae',out:T(24,19)-.1});
 g+=kline(t,[['তারপর একদিন',T(24,19)],['শেষবারের মতো',T(24,23)]],{y:220,font:'B',size:56,fill:'#c9bfae',out:T(24,27)-.1});
 g+=kline(t,[['আর আমি পুরাপুরি',T(24,27)]],{y:200,font:'B',size:56,fill:'#c9bfae'});
 g+=kline(t,[['মুইছা যাব।',T(24,30)]],{y:320,size:110,fill:K.accent,style:'slam'});
 return g+vign(d,.6);
});

/* S35  the lamp dims */
add(247.5,250.5,(t,d)=>{
 const dim=lerp(.9,.35,eio(seg(t,247.5,249.5)));
 let g=cam(desk(d,t,{lamp:dim,writeK:[1,1,1],showHand:false,backY:30}),1.16,400,1000);
 g+=kline(t,[['এইটা ভাবলে একটু',T(25,0)],['মন খারাপ হয়।',T(25,3)]],{y:220,font:'B',size:62,fill:'#c9bfae',colors:[0,A.ink]});
 g+=kline(t,[['এইটা সত্য।',T(25,6)]],{y:330,size:90,fill:A.ink});
 return g+vign(d,.75);
},.3);

/* S36–S37  TURN: my face in the dark window, eight people inside me */
add(250.5,262.174,(t,d)=>{
 const P=A;let g=`<rect width="${W}" height="${H}" fill="#080b10"/>`;
 // window frame fills the screen; my reflection on the glass
 const z=eio(seg(t,250.5,253));
 g+=`<rect x="60" y="80" width="960" height="1190" rx="8" fill="${lg(d,[[0,'#16222f'],[1,'#0a1018']],0,0,0,1)}"/>`;
 g+=`<circle cx="840" cy="260" r="40" fill="#cfd9e4" opacity=".35"/><circle cx="840" cy="260" r="160" fill="${rg(d,[[0,'#cfd9e4',.14],[1,'#cfd9e4',0]])}"/>`;
 // city lights behind the glass
 for(let i=0;i<30;i++)g+=`<rect x="${90+rnd(i)*900}" y="${700+rnd(i+.3)*500}" width="8" height="12" fill="#e8c27a" opacity="${.15+rnd(i+.7)*.2}"/>`;
 const rk=eo(seg(t,250.6,252.6));
 const look=seg(t,T(27,0)-.3,T(27,0)+.3); // eyes come to camera
 let me=B_(d,{...ME,x:540,y:620,s:1.75,light:1,gaze:0,eyes:t>T(26,11)&&t<T(26,13)?'down':'open',mood:t>T(27,4)?'sad':'neutral',turn:lerp(.25,0,look)});
 g+=`<g opacity="${.82*rk}">${me}</g>`;
 g+=`<rect x="60" y="80" width="960" height="1190" fill="${lg(d,[[0,'#9fb8cc',.08],[.5,'#9fb8cc',0],[1,'#9fb8cc',.06]],0,0,1,1)}"/>`;
 // eight warm figures sitting inside my chest
 const ek=eo(seg(t,T(26,11)-.1,T(26,14)+.4));
 if(ek>0){g+=`<ellipse cx="540" cy="1140" rx="${330*ek}" ry="${120*ek}" fill="${rg(d,[[0,P.lamp,.45],[1,P.lamp,0]])}"/>`;
  for(let i=0;i<8;i++){const k=eo(seg(t,T(26,14)+i*.08,T(26,14)+.4+i*.08));g+=seated(300+i*68,1190-(i%2)*36,.7,'#ffc77a',k*(.8+.2*Math.sin(t*2+i)));}}
 // window bars over everything
 g+=`<path d="M540 80 V1270 M60 560 H1020" stroke="#05070a" stroke-width="16" opacity="${.9*(1-z)}"/><rect x="60" y="80" width="960" height="1190" rx="8" fill="none" stroke="#05070a" stroke-width="24"/>`;
 // silence before the last paragraph: slightly darker
 const sil=seg(t,WF.meta.sil_at,WF.meta.sil_at+.4);
 g+=`<rect width="${W}" height="${H}" fill="#000" opacity="${.25*sil}"/>`;
 g+=kline(t,[['আজকে রাতে যখন',T(26,4)],['এই লেখাটা লিখতেছি,',T(26,8)]],{y:180,font:'B',size:52,fill:'#c9bfae',out:T(26,11)-.1});
 g+=kline(t,[['আমার ভিতরে এমন',T(26,11)],['আটজন মানুষ',T(26,14)],['বইসা আছেন,',T(26,16)]],{y:190,font:'B',size:54,fill:'#c9bfae',colors:[0,P.lamp],out:T(26,18)-.1});
 g+=kline(t,[['যাদের নাম',T(26,18)],['আমি নিজেই জানি না।',T(26,20)]],{y:190,size:68,fill:P.ink,out:T(27,0)-.1});
 g+=kline(t,[['তারা আমারে',T(27,0)],['চিনতেন না।',T(27,2)]],{y:190,size:76,fill:P.ink});
 g+=kline(t,[['আমিও তাদের',T(27,4)],['চিনি না।',T(27,6)]],{y:1250,size:76,fill:P.ink});
 return g+vign(d,.6);
},.5);

/* S38  dawn: walking with eight shadows, no names; the eight frames fill with gold */
add(262.174,268,(t,d)=>{
 let g=`<rect width="${W}" height="${H}" fill="${lg(d,[[0,'#3a4a78'],[.4,'#e8a06a'],[.62,'#ffd49a'],[1,'#ffd49a']],0,0,0,1)}"/>`;
 g+=`<circle cx="540" cy="900" r="110" fill="#fff4d6"/><circle cx="540" cy="900" r="460" fill="${rg(d,[[0,'#fff4d6',.55],[1,'#fff4d6',0]])}"/>`;
 g+=`<path d="M0 940 Q200 920 400 936 Q700 920 1080 940 L1080 ${H} L0 ${H}Z" fill="#4a5a38"/>`;
 g+=`<path d="M0 960 L1080 950 L1080 ${H} L0 ${H}Z" fill="${lg(d,[[0,'#6b7a3a'],[1,'#2c3b2a']],0,0,0,1)}"/>`;
 g+=`<path d="M380 ${H} Q520 1150 530 950 L550 950 Q560 1150 700 ${H}Z" fill="#7a5a36"/>`;
 const wk=seg(t,262.174,267.7);
 // me walking away down the path, eight shadow-companions beside
 const sc=lerp(1.0,.55,eio(wk)), y=lerp(1300,1120,eio(wk));
 const bob=Math.abs(Math.sin(t*5))*8;
 const sk=eo(seg(t,T(28,1)-.1,T(28,2)+.6));
 for(let i=0;i<8;i++){const side=i<4?-1:1, j=i%4;const x=540+side*(80+j*55)*sc, yy=y-30*j*sc;g+=silo(x,yy-bob*(j%2),lerp(330,280,j/3)*sc,'#2a2440',sk*(.55-j*.08),i%2?'f':'m');}
 g+=`<g transform="translate(540 ${y-bob})">${BH(d,{x:0,y:0,s:.8*sc,lamp:'#ffd49a',shirt:'#4f6476',shirtSh:'#1c2834',shirtHi:'#e3a66a'})}</g>`;
 // the motif closes: eight frames in the sky, filled with golden imprints
 const fk=seg(t,T(28,13)-.4,T(28,14)+.4);
 for(let i=0;i<8;i++){const x=180+i*103, yy=420+Math.sin(i)*20;const k=eo(clamp(fk*1.6-i*.08));if(k<=0)continue;
  g+=`<g opacity="${k}">${frameMotif(d,{x,y:yy,w:80,h:100,col:C.legacy,q:false,glow:k})}<g transform="translate(${x} ${yy+6}) scale(.22)" fill="${C.legacy}" opacity=".9"><ellipse cx="0" cy="40" rx="80" ry="90"/>${[[-70,-60,-28],[-30,-110,-8],[14,-120,6],[56,-96,20]].map(([a,b,r])=>`<rect x="${a-17}" y="${b-60}" width="34" height="120" rx="17" transform="rotate(${r} ${a} ${b})"/>`).join('')}</g></g>`;}
 g+=kline(t,[['তবু তাদের',T(28,0)],['রক্ত,',T(28,2)]],{y:170,font:'B',size:56,fill:'#3b2a1c',shadow:false,out:T(28,3)-.1});
 g+=kline(t,[['কোনো এক ভুলে যাওয়া',T(28,4)],['অভ্যাস নিয়া',T(28,8)]],{y:170,font:'B',size:54,fill:'#3b2a1c',shadow:false,out:T(28,10)-.1,colors:[0,'#8a3a14']});
 g+=kline(t,[['আমি এখনো',T(28,10)],['হাঁটতেছি।',T(28,12)]],{y:170,size:84,fill:'#3b2a1c',shadow:false,out:T(28,13)-.32,outDur:.28});
 g+=kline(t,[['নাম ছাড়াই।',T(28,13)]],{y:220,size:120,fill:'#3b2a1c',shadow:false,style:'rise'});
 return g+vign(d,.35);
},.5);
