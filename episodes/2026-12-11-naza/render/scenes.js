/* NAZA: scenes. Every cue comes from the word clock T(paragraph, word, n). */
const U='assets/user/',WB='assets/web/',NW='assets/news/';
const OFF=window.OFF;                       // cold-open hook length (the report starts here)
const VO_END=573.95+OFF;                   // last VO sample
const SRC0=4382.3, ORIG_T=574.3+OFF;       // Guardian audio: father calling, mapped onto our timeline
const ORIG_END=587.6+OFF, BLACK0=587.6+OFF, CARD=589.4+OFF, END=597.4+OFF;
const SC=[];
function S(a,f,o={}){SC.push({a,f,...o})}
const G=(s)=>`grayscale(${s})`;

/* ═════ কোল্ড ওপেন হুক: “মা, বাবা বাসায় ফিরেছে” ═════ */
S(0,t=>{const tM=T(-1,'“মা'),tA=T(-1,'অ্যালার্ট'),tX=T(-1,'এরপর'),tB=T(-1,'বোমা'),tD=T(-1,'শিশুটিও');
 const blk=clamp((t-(tB+.35))/.08);
 const inner=(t>=tM?`<div style="margin:70px 22px 0 50px;background:#2b5f3f;color:#fff;font:400 36px/1.35 SA;padding:20px 24px 14px;border-radius:24px 24px 6px 24px;${ent(t,tM,{dy:20,d:.3})}">মা, বাবা বাসায় ফিরেছে</div>`:'')
  +(t>=tA?`<div style="margin:170px 26px 0;border:4px solid ${C.red};color:${C.redN};font:700 32px 'DejaVu Sans',sans-serif;padding:16px 8px;text-align:center;letter-spacing:.04em;opacity:${(Math.floor((t-tA)*4)%2?.55:1)}">ALERT<br>WHERE'S DADDY</div>`:'');
 const phoneOut=t>=tX?E(t,tX,.35,eIO):0;
 return foot('k18h',t,0,{z0:1.0,z1:1.12,filter:`brightness(${lerp(1.0,1.25,clamp((t-tX)/.5))})`})+shade(.3,.05,.7)
 +(phoneOut<1?`<div style="opacity:${1-phoneOut}">`+phone(330,250,420,640,inner,t,-1)+'</div>':'')
 +B('মেয়েটি মাকে মেসেজ দিত…',L,905,36,t,-1,{w:960,align:'center',color:'#d4cec4',out:tX})
 +(t>=tX?crosshair(560,560,90,t,T(-1,'বাড়িতে')):'')
 +veil(blk)
 +(t>=tD?div(0,600,1080,null,`text-align:center;font:400 62px LP;color:${C.ink};opacity:${fadeIn(t,tD,.5)}`,'আর ওই শিশুটিও মারা যেত।'):'')
 +(t<tB?tag(FT,t,0,{y:965}):'')});
/* ═════ P00 · ২৪ জন ═════ */
S(OFF,t=>{const t24=T(0,'২৪');
 const k=E(t,t24,.5,eOut);
 return foot('k01',t,OFF,{z0:1.08,z1:1.0,filter:'brightness(1.25) contrast(1.05)'})+shade(.5,.12,.92)
 +div(L,560,920,null,`font-family:LP;font-size:120px;line-height:1.08;${SH}`,`<span style="color:${C.redN};display:inline-block;transform:scale(${lerp(1,1.12,k*(1-E(t,t24+.6,.5)))})">২৪</span> জন ইসরায়েলি<br>গোয়েন্দা`)
 +H('রাতের ছাদে মুখ খুললেন',L,820,60,t,OFF+.2)
 +B('মুখ আড়াল · কণ্ঠ বদলানো · পরিচয় গোপন',L,905,32,t,T(0,'কর্মকর্তা'),{color:'#c9c3b8'})
 +tag(FT,t,OFF+.6,{y:965})},{tr:'black'});
S(T(0,'পরিচয়'),t=>{const a=T(0,'পরিচয়');
 return foot('k02',t,a,{filter:'brightness(1.3)'})+shade(.6,.2,.9)
 +B('পরিচয় প্রকাশ পেলে',L,250,40,t,a)
 +stamp('রাষ্ট্রদ্রোহ',L,320,74,t,T(0,'রাষ্ট্রদ্রোহের'),{rot:-4})
 +H('জেল',L+430,322,92,t,T(0,'জেল'),{color:C.redN})
 +fact('তাই ক্যামেরায় তাঁদের মুখ আড়াল করা',L,820,t,T(0,'ক্যামেরায়'),{size:38})+tag(FT,t,a+.4)});
S(T(0,'অস্কারজয়ী'),t=>{const a=T(0,'অস্কারজয়ী');
 return papercut(NW+'cut_wunc.png',L,236,560,t,a,{rot:-2,seed:5})
 +chip('অস্কারজয়ী · No Other Land',L,880,t,a,{red:true})
 +papercut(NW+'cut_bfi.png',430,640,560,t,T(0,'ব্রিটিশ'),{rot:2,seed:9})
 +chip('ইউভাল আব্রাহাম',640,250,t,T(0,'ইউভাল'))+chip('রাচেল সোর',640,316,t,T(0,'রাচেল'))
 +chip('প্রযোজনা: দ্য গার্ডিয়ান',640,382,t,T(0,'গার্ডিয়ান'))},{tr:'fade'});
/* poster-style title */
S(T(0,'NAZA'),t=>{const a=T(0,'NAZA');let g='';
 const figs=[[110,520,150],[190,360,110],[300,270,100],[860,330,120],[960,560,140],[230,610,90],[800,620,90],[150,1120,90],[420,1135,80],[690,1128,90],[930,1122,80]];
 figs.forEach((f,i)=>g+=stick(f[0],f[1],f[2],i*13+3,clamp((t-a-.2-i*.12)/.9),{c:'rgba(232,228,220,.55)',sw:2.5}));
 const wk=clamp((t-a)/1.1);g+=rrect(400,300,280,330,11,wk);
 [[470,600,170,0],[560,600,200,0],[618,600,110,1],[512,600,100,1]].forEach((f,i)=>g+=stick(f[0],f[1],f[2],50+i*7,clamp((t-a-.6-i*.15)/.8),{sw:4,arms:f[3]}));
 const tk=E(t,a+.3,.8,eOut);
 return `<svg width="1080" height="1350" style="position:absolute;inset:0">${g}</svg>`
 +div(0,680,1080,null,`text-align:center;font:900 178px/1 'DejaVu Sans',sans-serif;letter-spacing:.34em;padding-left:.34em;color:#f4f1ea;filter:url(#rough);opacity:${tk};transform:scale(${lerp(1.06,1,tk)})`,'NAZA')
 +B('গণহারে হত্যার ব্যবস্থার ভেতরে এক জানালা',0,880,40,t,a+.9,{w:1080,align:'center',color:'#d9d4ca'})
 +(t>=T(0,'গাজায়')?div(0,950,1080,null,`text-align:center;opacity:${fadeIn(t,T(0,'গাজায়'))}`,
   ['প্রযুক্তিগত','সামরিক','মানসিক'].map((s,i)=>{const tt=[T(0,'প্রযুক্তিগত'),T(0,'সামরিক',1),T(0,'মানসিক')][i];return `<span style="display:inline-block;margin:0 10px;font:400 30px SA;padding:6px 18px 3px;border:1px solid ${t>=tt?C.red:'rgba(236,231,223,.25)'};color:${t>=tt?C.ink:'#6f6a62'}">${s}</span>`}).join('')):'')},{tr:'black'});

/* ═════ P01 · নাজা মানে ═════ */
S(T(1,'প্রামাণ্যচিত্রটির'),t=>{const a=T(1,'প্রামাণ্যচিত্রটির');
 return foot('k03',t,a,{filter:'brightness(.55)'})+veil(.35)
 +H('‘নাজা’',L,280,120,t,T(1,'নাজা'))
 +div(L,450,900,null,`font:400 84px/1 serif;color:#cfc9be;direction:rtl;text-align:left;opacity:${fadeIn(t,T(1,'হিব্রু'))};${SH}`,'נזק אגבי')
 +H('নেজেক আগাভি',L,560,66,t,T(1,'নেজেক'))
 +H('= কোল্যাটারাল ড্যামেজ',L,650,66,t,T(1,'কোল্যাটারাল'),{color:C.redN})
 +tag(FT,t,a+.4)},{tr:'black'});
S(T(1,'অর্থাৎ'),t=>{const a=T(1,'অর্থাৎ');let dots='';
 const n0=T(1,'কতজন');for(let i=0;i<12;i++){const ti=n0+.15+i*.12;if(t<ti)continue;dots+=`<circle cx="${560+(i%6)*62}" cy="${650+Math.floor(i/6)*70}" r="20" fill="#ece7df" opacity="${clamp((t-ti)/.2)}"/>`}
 return crosshair(330,690,110,t,T(1,'লক্ষ্যবস্তুতে'))+`<svg width="1080" height="1350" style="position:absolute;inset:0">${dots}</svg>`
 +B('সামরিক লক্ষ্যবস্তু',220,860,30,t,T(1,'লক্ষ্যবস্তুতে'),{color:C.mute})+B('নিরপরাধ বেসামরিক মানুষ',600,860,30,t,T(1,'নিরপরাধ'),{color:C.mute})
 +say(1,'কতজন',0,'কতজন *নিরপরাধ বেসামরিক মানুষ মারা যাবে,',L,280,62,t,{W:940})
 +stamp('পূর্বনির্ধারিত হিসাব',L,460,64,t,T(1,'পূর্বনির্ধারিত'),{rot:-3})});

/* ═════ P02 · ভবনের নকশা ═════ */
S(T(2,'শুরুতেই'),t=>{const a=T(2,'শুরুতেই');
 return foot('k04',t,a,{filter:'brightness(1.05)'})+shade(.55,.05,.8)
 +B('গোয়েন্দা কর্মকর্তার হাতে আঁকা ভবনের নকশা',L,250,38,t,T(2,'নকশা'))
 +fact('কীভাবে হামলার পরিকল্পনা করা হয়',L,860,t,T(2,'কীভাবে'),{size:38})+tag(FT,t,a+.4)},{tr:'black'});
S(T(2,'ভবনের',1),t=>{const a=T(2,'ভবনের',1);const bx=380,by=290,bw=330,fh=78,nf=7;
 const tF=T(2,'ছয়'),tH=T(2,'হামাস'),t4=T(2,'চারজন'),tN=T(2,'৪');
 let g=`<g stroke="#ece7df" stroke-width="3" fill="none">`;const k=clamp((t-a)/1.2);
 g+=`<rect x="${bx}" y="${by}" width="${bw}" height="${fh*nf}" ${dash(k)}/>`;
 for(let i=1;i<nf;i++){const ti=T(2,'জানালা')+i*.12;g+=`<line x1="${bx}" x2="${bx+bw}" y1="${by+fh*i}" y2="${by+fh*i}" ${dash(clamp((t-ti)/.4))}/>`}
 for(let i=0;i<nf;i++)for(let j=0;j<4;j++){const ti=T(2,'জানালা')+.2+(i*4+j)*.025;if(t>ti)g+=`<rect x="${bx+18+j*78}" y="${by+16+fh*i}" width="44" height="44" opacity="${.5*clamp((t-ti)/.2)}"/>`}
 g+='</g>';
 const fy=by+fh*(nf-6);/* 6th floor from ground */
 if(t>=tF)g+=`<rect x="${bx}" y="${fy}" width="${bw}" height="${fh}" fill="rgba(195,38,31,${.3*fadeIn(t,tF)})" stroke="${C.red}" stroke-width="5"/>`;
 if(t>=tH)g+=`<circle cx="${bx+50}" cy="${fy+fh/2}" r="${17*E(t,tH,.3,eBack)}" fill="${C.redN}"/>`;
 for(let i=0;i<4;i++){const ti=t4+i*.13;if(t>=ti)g+=`<circle cx="${bx+120+i*58}" cy="${fy+fh/2}" r="${17*E(t,ti,.3,eBack)}" fill="#f2efe8"/>`}
 const dimK=fadeIn(t,a,.6);
 return foot('k04b',t,a,{filter:`brightness(${lerp(1,.32,dimK)})`})
 +`<svg width="1080" height="1350" style="position:absolute;inset:0">${g}</svg>`
 +B('জানালা গুনে তলা হিসাব',L,240,38,t,T(2,'জানালা'))
 +B('১ তলা ≈ ৩ মিটার',bx+bw+24,by+fh*nf-fh,30,t,T(2,'তিন'),{color:'#d9d4ca'})
 +B('৬ তলা',bx+bw+24,fy+18,38,t,tF,{color:C.redN})
 +B('হামাস সদস্য',L,fy-6,28,t,tH,{color:C.redN})+B('সাধারণ মানুষ',L,fy+34,28,t,t4)
 +div(L,870,960,null,`font-family:LP;font-size:120px;line-height:1;opacity:${fadeIn(t,tN,.2)};${SH}`,t>=tN?`<span style="color:${C.redN}">৪</span> নাজা`:'')});

/* ═════ P03 · ১৫ নাজা, ১ নাজা ═════ */
S(T(3,'কর্মকর্তারা'),t=>{const a=T(3,'কর্মকর্তারা');const tS=T(3,'তাঁরা',1);
 return foot('k05',t,a,{filter:'brightness(.5)'})+veil(.3)
 +H('‘১৫ জন মানুষ’',L,300,70,t,T(3,'১৫'),{color:'#d4cec4'})+strike(L,345,470,t,tS-.1)
 +H('‘১৫ জন নারী ও শিশু’',L,410,70,t,T(3,'১৫',1),{color:'#d4cec4'})+strike(L,455,610,t,tS+.05)
 +div(L,600,960,null,`font-family:LP;font-size:200px;line-height:1;opacity:${fadeIn(t,T(3,'১৫',2),.2)};${SH}`,t>=T(3,'১৫',2)?`১৫ <span style="color:${C.redN}">নাজা</span>`:'')
 +tag(FT,t,a+.4)},{tr:'black'});
S(T(3,'এই'),t=>{const a=T(3,'এই');const k=clamp((t-a)/1);
 let g=stick(380,800,330,21,k,{sw:6})+stick(700,800,190,22,clamp((t-T(3,'শিশুর'))/0.8),{sw:6});
 return `<svg width="1080" height="1350" style="position:absolute;inset:0">${g}</svg>`
 +H('=',520,560,120,t,T(3,'শিশুর')+.3,{color:C.redN})
 +B('প্রাপ্তবয়স্ক',300,830,34,t,T(3,'প্রাপ্তবয়স্ক'),{color:C.mute})+B('শিশু',660,830,34,t,T(3,'শিশুর'),{color:C.mute})
 +H('কোনো পার্থক্য নেই',L,280,72,t,T(3,'কোনো'))});
S(T(3,'একটি'),t=>{const a=T(3,'একটি');
 return still(U+'9.webp',t,a,a+5,{pos:'50% 45%',z0:1.12,z1:1.02,filter:'grayscale(.35) contrast(1.05) brightness(.9)'})+shade(.55,.1,.85)
 +B('একটি দুধের শিশু',L,250,44,t,a)
 +stamp('১ নাজা',540,760,110,t,T(3,'১',3)+.05,{rot:-6})
 +tag('ছবি: গাজা',t,a+.5)});

/* ═════ P04 · ১৯৬৭ নজরদারি ═════ */
S(T(4,'১৯৬৭'),t=>{const a=T(4,'১৯৬৭');
 return foot('k06',t,a,{filter:'grayscale(1) contrast(1.15) brightness(.8)'})+shade(.4,.15,.9)
 +div(L,250,900,null,`font:400 170px/1 LP;color:${C.ink};${SH}opacity:${fadeIn(t,a,.25)}`,'১৯৬৭')
 +B('গাজা ও পশ্চিম তীর দখল',L,430,40,t,T(4,'গাজা'))
 +fact('ফিলিস্তিনিদের নিজস্ব যোগাযোগ অবকাঠামো গড়তে দেওয়া হয়নি',L,820,t,T(4,'ফিলিস্তিনিদের'))
 +tag('আর্কাইভ: '+FT,t,a+.4)},{tr:'black'});
S(T(4,'ইসরায়েল'),t=>{const a=T(4,'ইসরায়েল');
 return foot('k06b',t,a,{filter:'grayscale(1) contrast(1.15) brightness(.75)'})+shade(.55,.2,.92)
 +H('ব্যবস্থা ইসরায়েলের হাতে',L,250,54,t,a)
 +chip('প্রতিটি ফোন কল',L,800,t,T(4,'ফোন'))+chip('বার্তা',L+300,800,t,T(4,'বার্তা'))+chip('মানুষের অবস্থান',L+450,800,t,T(4,'অবস্থান'))
 +H('সব নজরদারিতে',L,880,60,t,T(4,'নজরদারিতে'),{color:C.redN})+tag('আর্কাইভ: '+FT,t,a+.4,{y:960})});
S(T(4,'এক'),t=>{const a=T(4,'এক');
 return foot('k06c',t,a,{filter:'grayscale(1) contrast(1.1) brightness(.45)'})+veil(.25)
 +B('এক কর্মকর্তার ভাষায়',L,300,34,t,a,{color:C.mute})
 +say(4,'“মানুষের',0,'“মানুষের সব কথা শুনতে পাওয়ায় / নিজেকে অনেকটা *ঈশ্বরের মতো মনে হয়।”',L,380,70,t,{W:960})
 +tag('আর্কাইভ: '+FT,t,a+.4)});

/* ═════ P05 · ৭ অক্টোবর ═════ */
S(T(5,'ইসরায়েলি'),t=>{const a=T(5,'ইসরায়েলি');
 return foot('k07',t,a,{filter:'brightness(.9)'})+shade(.5,.15,.85)
 +say(5,'যত',0,'যত বেশি তথ্য হাতে থাকবে, / নিয়ন্ত্রণ তত শক্ত হবে।',L,300,70,t)
 +B('— ইসরায়েলি গোয়েন্দাদের ধারণা',L,500,32,t,a+.4,{color:C.mute})+tag(FT,t,a+.4)},{tr:'black'});
S(T(5,'কিন্তু'),t=>{const a=T(5,'কিন্তু');const t1=T(5,'১,২০০'),t9=T(5,'৯০০');
 return foot('k07b',t,a)+shade(.6,.2,.9)
 +H('৭ অক্টোবর ২০২৩',L,250,56,t,T(5,'২০২৩'))
 +(t>=t1?div(L,340,500,null,`font:400 130px/1 LP;${SH}`,cnt(0,1200,t,t1)):'')+B('ইসরায়েলি নিহত',L,480,32,t,t1,{color:'#d4cec4'})
 +(t>=t9?div(560,340,440,null,`font:400 130px/1 LP;${SH}`,cnt(0,900,t,t9,.9)):'')+B('এর মধ্যে বেসামরিক',560,480,32,t,t9,{color:'#d4cec4'})
 +fact('সেই ধারণা ভেঙে পড়ে',L,840,t,T(5,'ভেঙে'),{size:40})+tag(FT,t,a+.4,{y:960})});
S(T(5,'ক্ষোভ'),t=>{const a=T(5,'ক্ষোভ');
 return foot('k08',t,a)+shade(.55,.2,.92)
 +chip('ক্ষোভ',L,260,t,a,{red:true})+chip('প্রতিশোধ',L+150,260,t,T(5,'প্রতিশোধের'),{red:true})
 +say(5,'‘গাজায়',0,'‘গাজায় কোনো *নিরপরাধ মানুষ নেই’',L,780,70,t,{W:960})+tag(FT,t,a+.4,{y:960})});
S(T(5,'তখন'),t=>{const a=T(5,'তখন');let g='';
 const sp=110*(t-a);
 g+=`<line x1="0" x2="1080" y1="760" y2="760" stroke="#ece7df" stroke-width="3"/><line x1="${-40+(sp%40)}" x2="1080" y1="782" y2="782" stroke="#6d6860" stroke-width="3" stroke-dasharray="22 18"/>`;
 for(let i=0;i<7;i++){const x=((i*190+sp)%1330)-180;const h=150+((i*37)%3)*50;g+=`<g transform="translate(${x} ${760-h})"><rect width="120" height="${h}" fill="none" stroke="#ece7df" stroke-width="3"/>${[...Array(Math.floor(h/50))].map((_,r)=>`<rect x="20" y="${14+r*50}" width="30" height="26" fill="none" stroke="#6d6860" stroke-width="2"/><rect x="70" y="${14+r*50}" width="30" height="26" fill="none" stroke="#6d6860" stroke-width="2"/>`).join('')}</g>`;
  if(x>380&&x<560&&t>T(5,'‘টার্গেট'))g+=`<g transform="translate(${x+60} ${760-h/2})" stroke="${C.red}" stroke-width="5" fill="none"><circle r="44"/><line x1="-64" x2="64" y1="0" y2="0"/><line y1="-64" y2="64" x1="0" x2="0"/></g>`}
 return `<svg width="1080" height="1350" style="position:absolute;inset:0">${g}</svg>`
 +say(5,'‘টার্গেট',0,'‘টার্গেট তৈরির / *কারখানা’',L,270,86,t)});

/* ═════ P06 · ল্যাভেন্ডার ═════ */
S(T(6,'আগে'),t=>{const a=T(6,'আগে');
 return foot('k09',t,a)+shade(.55,.2,.9)
 +B('আগে',L,250,34,t,a,{color:C.mute})+H('একজন মানুষ যাচাই করে টার্গেট ঠিক করত',L,300,54,t,a+.2,{w:900})+tag(FT,t,a+.4)},{tr:'black'});
S(T(6,'এবার'),t=>{const a=T(6,'এবার');const tL=T(6,'ল্যাভেন্ডার');
 return foot('k11',t,a)+shade(.5,.15,.9)
 +B('এবার',L,250,34,t,a,{color:C.mute})
 +div(L,300,960,null,`font:700 96px/1 'DejaVu Sans',sans-serif;letter-spacing:.14em;color:#b9a6d8;opacity:${fadeIn(t,tL,.3)};${SH}`,'LAVENDER')
 +H('‘ল্যাভেন্ডার’',L,420,60,t,tL)
 +chip('কৃত্রিম বুদ্ধিমত্তা · AI',L,860,t,T(6,'কৃত্রিম'),{red:true})+tag(FT,t,a+.4,{y:960})});
S(T(6,'মেশিন'),t=>{const a=T(6,'মেশিন');
 return gazaDots(560,250,1,t,a+.1)
 +B('মেশিন লার্নিং',L,260,34,t,a,{color:C.mute})
 +(t>=T(6,'২০')?div(L,330,480,null,`font:400 140px/1 LP;${SH}`,'২০ <span style="font-size:80px">লাখ</span>'):'')
 +B('মানুষের ফোনের ডেটা বিশ্লেষণ',L,480,36,t,T(6,'মানুষের'),{w:440})
 +B('গাজা উপত্যকা',600,960,26,t,a+.6,{color:C.mute})});
S(T(6,'কেউ'),t=>{const a=T(6,'কেউ');
 const row=(txt,pts,tt,y)=>t<tt?'':`<div style="display:flex;justify-content:space-between;font:400 30px/1.4 SA;padding:12px 0;border-bottom:1px solid #333;opacity:${fadeIn(t,tt)}"><span>${txt}</span><b style="color:${C.redN};font-family:LP">${pts}</b></div>`;
 return foot('k12',t,a,{filter:'brightness(.55)'})
 +div(L,240,620,null,`background:rgba(10,10,11,.88);border:1px solid #444;padding:28px 34px;${ent(t,a,{dy:30})}`,
   `<div style="font:700 30px 'DejaVu Sans',sans-serif;letter-spacing:.1em;color:#b9a6d8">LAVENDER</div><div style="font:400 24px SA;color:${C.mute};margin:4px 0 14px">স্কোর শিট</div>`
   +row('হামাস সদস্যের সঙ্গে কথা','+',T(6,'হামাস'))+row('কারও ফোনে নাম সেভ থাকলে','+',T(6,'কারও'))
   +(t>=T(6,'‘স্কোর’')?`<div style="font:400 40px LP;margin-top:18px">স্কোর <span style="color:${C.redN}">↑</span></div>`:''))
 +tag(FT+' · স্কোর শিট প্রতীকী',t,a+.4)});
S(T(6,'এভাবে'),t=>{const a=T(6,'এভাবে');const t6=T(6,'৬০');
 return gazaDots(560,250,1,t,a-2,{redFrom:t6})
 +(t>=t6?div(L,300,520,null,`font:400 120px/1 LP;color:${C.redN};${SH}`,'৬০–৭০<br><span style="font-size:76px;color:#ece7df">হাজার</span>'):'')
 +B('ফোন নম্বর চিহ্নিত',L,560,40,t,T(6,'চিহ্নিত'))
 +B('প্রায় ৩% মানুষ — লাল',L,620,28,t,T(6,'চিহ্নিত')+.4,{color:C.mute})});

/* ═════ P07 · ৮৫% ═════ */
S(T(7,'ল্যাভেন্ডারের'),t=>{const a=T(7,'ল্যাভেন্ডারের');const t85=T(7,'৮৫'),t15=T(7,'১৫');
 const R=190,cx=300,cy=470,Cc=2*Math.PI*R;const k85=E(t,t85,.9,eOut),k15=E(t,t15,.7,eOut);
 const svg=`<svg width="1080" height="1350" style="position:absolute;inset:0"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#2a2927" stroke-width="64"/>
 <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#8d8880" stroke-width="64" stroke-dasharray="${Cc*.85*k85} ${Cc}" transform="rotate(-90 ${cx} ${cy})"/>
 <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.red}" stroke-width="64" stroke-dasharray="${Cc*.15*k15} ${Cc}" transform="rotate(${-90+360*.85} ${cx} ${cy})"/></svg>`;
 return svg+(t>=t85?div(cx-150,cy-60,300,null,`text-align:center;font:400 96px/1 LP;color:${t>=t15?C.redN:C.ink}`,t>=t15?'১৫%':'৮৫%'):'')
 +H('সঠিকতা ৮৫%',580,330,56,t,t85)
 +say(7,'অন্তত',0,'অন্তত *১৫ *শতাংশ মানুষ যে হামাসের সঙ্গে যুক্ত নন,',580,420,40,t,{W:420,font:'SA',lh:1.4})
 +fact('তা জেনেই তাঁদের লক্ষ্যবস্তু করা হয়েছে',L,780,t,T(7,'জেনেই'),{size:42})},{tr:'black'});
S(T(7,'এক'),t=>{const a=T(7,'এক');let g='';
 const tB=T(7,'বেকারির'),tC=T(7,'অনেকের');
 g+=`<g fill="none" stroke="#ece7df" stroke-width="3"><rect x="120" y="520" width="300" height="240"/><rect x="640" y="560" width="260" height="200"/></g>`;
 if(t>=tC)for(let i=0;i<9;i++){const ang=-1.2+i*.3;g+=`<line x1="770" y1="560" x2="${770+Math.cos(ang)*240}" y2="${560+Math.sin(ang)*-180}" stroke="#6d6860" stroke-width="2" stroke-dasharray="6 6" opacity="${fadeIn(t,tC+i*.05)}"/>`}
 if(t>=tC+.6)g+=`<line x1="420" y1="640" x2="640" y2="660" stroke="${C.red}" stroke-width="3" stroke-dasharray="8 6"/>`;
 return `<svg width="1080" height="1350" style="position:absolute;inset:0;opacity:${fadeIn(t,a)}">${g}</svg>`
 +B('হামাসের প্রশিক্ষণকেন্দ্র',120,775,30,t,T(7,'প্রশিক্ষণকেন্দ্রের'))+B('পাশের বেকারি',640,775,30,t,tB)
 +crosshair(270,640,70,t,T(7,'প্রশিক্ষণকেন্দ্রের'))+crosshair(770,660,60,t,T(7,'পারে'),{c:C.redN})
 +B('এক কর্মকর্তার উদাহরণ',L,260,34,t,a,{color:C.mute})
 +say(7,'বেকারির',0,'*বেকারির মালিকের ফোনেও অনেকের সঙ্গে যোগাযোগ থাকতে পারে।',L,320,52,t,{W:940,font:'SA',lh:1.35})});
S(T(7,'একবার'),t=>{const a=T(7,'একবার');
 return still(WB+'gaza_dmg_05.jpg',t,a,a+9,{z0:1.04,z1:1.14,filter:'grayscale(.25) brightness(.8)'})+shade(.65,.2,.9)
 +H('৮০ বছর বয়সী এক বৃদ্ধা',L,250,64,t,T(7,'৮০'))
 +B('ল্যাভেন্ডারের তালিকায়',L,340,34,t,T(7,'চিহ্নিত'),{color:C.redN})
 +fact('পুরো পরিবারসহ বাড়ি বোমা মেরে উড়িয়ে দেওয়া হয়',L,820,t,T(7,'পুরো'),{size:40})
 +tag('ছবি: গাজা, অক্টোবর ২০২৩ · Wikimedia Commons (CC BY-SA 3.0)',t,a+.4,{y:960})});

/* ═════ P08 · ছোট্ট অংশ ═════ */
S(T(8,'অ্যালগরিদমটি'),t=>{const a=T(8,'অ্যালগরিদমটি');
 return foot('k15',t,a)+shade(.5,.12,.9)
 +B('অ্যালগরিদম তৈরির দলের এক সদস্য',L,250,36,t,a,{color:'#d4cec4'})
 +say(8,'শত',0,'*শত *শত বা *হাজার *হাজার / মানুষ মারা গেছেন।',L,760,72,t)+tag(FT,t,a+.4,{y:960})},{tr:'black'});
S(T(8,'সহকর্মীরা'),t=>{const a=T(8,'সহকর্মীরা');
 return foot('k15b',t,a,{filter:'brightness(.9)'})+shade(.5,.12,.9)
 +chip('সহকর্মীদের অভিনন্দন',L,260,t,a)
 +H('ভেতরে ভেতরে অস্বস্তি',L,820,66,t,T(8,'ভেতরে'))+tag(FT,t,a+.4,{y:960})});
S(T(8,'তবুও'),t=>{const a=T(8,'তবুও');const rot=(t-a)*14;
 const gear=`<svg width="300" height="300" style="position:absolute;left:700px;top:250px;opacity:${fadeIn(t,a)}"><g transform="translate(150 150) rotate(${rot})" fill="none" stroke="${C.red}" stroke-width="7"><circle r="80"/><circle r="26"/>${[...Array(10)].map((_,i)=>`<rect x="-13" y="-112" width="26" height="34" transform="rotate(${i*36})"/>`).join('')}</g></svg>`;
 return foot('k15c',t,a,{filter:'brightness(.45)'})+gear
 +B('নিজের দায় এড়াতে তাঁর যুক্তি',L,300,34,t,a,{color:C.mute})
 +say(8,'“আমি',0,'“আমি তো শুধু যন্ত্রের / *ছোট্ট *একটি *অংশ; / আমি না করলে অন্য কেউ করত।”',L,600,66,t,{W:960})+tag(FT,t,a+.4,{y:960})});

/* ═════ P09 · কখন মারা হবে ═════ */
S(T(9,'লক্ষ্যবস্তু'),t=>{const a=T(9,'লক্ষ্যবস্তু');const tB=T(9,'যুদ্ধক্ষেত্রে'),tR=T(9,'রাতে');
 return H('কখন মারা হবে?',L,250,80,t,T(9,'কখন'))
 +div(L,420,440,420,`border:2px solid #3a3936;opacity:${fadeIn(t,tB)};display:flex;align-items:center;justify-content:center`,`<span style="font:400 54px LP;color:${t>=tR+.6?'#6d6860':C.ink}">যুদ্ধক্ষেত্রে?</span>`)
 +(t>=tR+.6?strike(L+70,628,300,t,tR+.6):'')
 +(t>=tR?foot('k17a',t,tR,{x:540,y:420,w:440,h:420}):'')
 +B('রাতে, বাড়িতে, পরিবারের সঙ্গে?',540,860,34,t,tR,{color:C.redN})},{tr:'black'});
S(T(9,'গোয়েন্দা'),t=>{const a=T(9,'গোয়েন্দা');
 return foot('k17',t,a)+shade(.55,.15,.9)
 +B('গোয়েন্দা বিভাগের সিদ্ধান্ত',L,250,34,t,a,{color:C.mute})
 +H('রাতে বাড়িতে বোমা',L,300,76,t,T(9,'রাতে',1),{color:C.redN})
 +chip('সবচেয়ে সহজ',L,800,t,T(9,'সবচেয়ে'))+chip('সাফল্যের হার বেশি',L+260,800,t,T(9,'সাফল্যের'))+tag(FT,t,a+.4,{y:960})});

/* ═════ P10 · Where's Daddy ═════ */
S(T(10,'ছয়'),t=>{const a=T(10,'ছয়');const tS=T(10,'সিরিয়াল');let tags='';
 const pts=[[180,420,'৬৩৫১'],[640,520,'৬৩৫২'],[380,640,'৬৩৪৮'],[820,330,'৭১০৯'],[260,780,'৬৩৫৫']];
 pts.forEach((p,i)=>{const ti=tS+i*.18;if(t>=ti)tags+=div(p[0],p[1],null,null,`${ent(t,ti,{dy:10,d:.25})}font:700 26px 'DejaVu Sans Mono',monospace;color:#fff;background:rgba(195,38,31,.85);padding:4px 10px`,'#'+p[2])});
 return foot('k18',t,a)+shade(.55,.12,.85)
 +B('৬ মাসের রাতের ফোন সিগন্যাল',L,250,40,t,a)
 +B('→ প্রায় সবার বাড়ির ম্যাপ',L,310,40,t,T(10,'সবার'),{color:C.redN})
 +tags+fact('প্রতিটি ভবনের আলাদা সিরিয়াল নম্বর',L,860,t,T(10,'প্রতিটি'),{size:38})+tag(FT,t,a+.4,{y:960})},{tr:'black'});
S(T(10,'এরপর'),t=>{const a=T(10,'এরপর');const t2=T(10,'কোনো');
 return (t<t2?foot('k16',t,a):foot('k19',t,t2)+shade(.55,.1,.85)
   +chip('সন্দেহভাজন বাড়ি ফিরলেই',L,260,t,t2)+H('→ সংকেত',L,330,70,t,T(10,'সংকেত'),{color:C.redN}))
 +tag(FT,t,a+.3,{y:960})});
S(T(10,'কর্মকর্তারা'),t=>{const a=T(10,'কর্মকর্তারা');const tH=T(10,'হ্যাক');
 const inner=`<div style="padding:70px 26px;font:400 30px SA;color:#cfc9be;text-align:center">ফোন</div>`+(t>=tH?`<div style="position:absolute;left:0;right:0;top:${330}px;text-align:center;font:700 34px 'DejaVu Sans',sans-serif;color:${C.redN};letter-spacing:.08em;opacity:${fadeIn(t,tH,.15)}">HACKED</div>`:'');
 return phone(330,250,420,640,inner,t,a)
 +B('পরিবারের সদস্যদের ফোনও',L,920,36,t,T(10,'পরিবারের'),{w:960,align:'center'})
 +say(10,'এমনকি',0,'এমনকি *১২ *বছরের *মেয়ের ফোনও',L,170,48,t,{W:960,font:'SA',align:'center',lead:.2})});
S(T(10,'মেয়েটি'),t=>{const a=T(10,'মেয়েটি');const tM=T(10,'“মা'),tA=T(10,'অ্যালার্ট'),tX=T(10,'এরপর',1),tD=T(10,'শিশুটিও');
 const blackK=fadeIn(t,tX+.6,.5);
 const inner=(t>=tM?`<div style="margin:70px 22px 0 50px;background:#2b5f3f;color:#fff;font:400 36px/1.35 SA;padding:20px 24px 14px;border-radius:24px 24px 6px 24px;${ent(t,tM,{dy:20,d:.3})}">মা, বাবা বাসায় ফিরেছে</div>`:'')
  +(t>=tA?`<div style="margin:170px 26px 0;border:4px solid ${C.red};color:${C.redN};font:700 32px 'DejaVu Sans',sans-serif;padding:16px 8px;text-align:center;letter-spacing:.04em;opacity:${(Math.floor((t-tA)*4)%2?.55:1)}">ALERT<br>WHERE'S DADDY</div>`:'');
 return phone(330,250,420,640,inner,t,a-.2)
 +veil(.98*blackK)
 +(t>=tD?div(0,600,1080,null,`text-align:center;font:400 58px LP;color:${C.ink};opacity:${fadeIn(t,tD,.6)}`,'আর ওই শিশুটিও মারা যেত।'):'')});

/* ═════ P11 · শোনা, সেলফি ═════ */
S(T(11,'অনেক'),t=>{const a=T(11,'অনেক');const tL=T(11,'কর্মকর্তারা');
 return foot('k21',t,a,{filter:'brightness(.85)'})+shade(.6,.15,.9)
 +B('হামলার আগে ফোনের মাইক্রোফোন চালু',L,250,38,t,a)
 +wave(L,320,960,110,t,T(11,'শব্দ'),{c:'#ece7df'})
 +chip('টিভি চলছে',L,780,t,T(11,'টিভি'))+chip('কেউ নামাজ পড়ছে',L+230,780,t,T(11,'নামাজ'))
 +chip('স্বামী-স্ত্রীর কথা',L,850,t,T(11,'স্বামী'))+chip('শিশুর কান্না',L+300,850,t,T(11,'শিশু'),{red:true})
 +tag(FT,t,a+.4,{y:960})},{tr:'black'});
S(T(11,'তবুও'),t=>{const a=T(11,'তবুও');
 return say(11,'তবুও',0,'তবুও *বোমা ফেলা হতো।',L,580,96,t,{W:960,align:'center',lead:.15})});
S(T(11,'এক'),t=>{const a=T(11,'এক');
 return foot('k23',t,a,{filter:'brightness(1.2)'})+shade(.55,.12,.88)
 +B('হামলার আগে ছবি খুঁজতে গিয়ে',L,250,36,t,T(11,'হামলার',1),{color:'#d4cec4'})
 +H('ব্যালকনিতে দুই মেয়ের হাসিমুখের সেলফি',L,770,54,t,T(11,'ব্যালকনিতে'),{w:940})
 +chip('বয়স ৩–৬ বছর',L,900,t,T(11,'তিন'),{red:true})+tag(FT,t,a+.4,{y:965})});
S(T(11,'বোমা',1),t=>{const a=T(11,'বোমা',1);const tS=T(11,'হামলার',2);
 return still(U+'13.webp',t,a,a+11,{pos:'50% 35%',z0:1.05,z1:1.16,filter:'grayscale(.3) brightness(.82)'})+shade(.6,.15,.9)
 +B('বাবা বাড়িতে ছিলেন না — ফোনটা রেখে গিয়েছিলেন',L,250,34,t,a,{w:940})
 +say(11,'এক',2,'এক *মায়ের *চিৎকার / তাঁর ছোট মেয়ের শরীর পুড়ে যাচ্ছে, / মেয়েটি তখনও বেঁচে আছে।',L,720,48,t,{W:960,font:'SA',lh:1.4})
 +tag('ছবি: গাজা',t,a+.4,{y:965})});
S(T(11,'শেষ'),t=>{const a=T(11,'শেষ');
 return still(U+'15.webp',t,a,a+5,{pos:'50% 40%',z0:1.04,z1:1.12,filter:'grayscale(.4) brightness(.75)'})+shade(.55,.2,.88)
 +say(11,'শেষ',0,'শেষ পর্যন্ত / *দুটি *শিশুই মারা যায়।',L,760,76,t,{W:960,lead:.2})+tag('ছবি: গাজা',t,a+.4,{y:965})});

/* ═════ P12 · ২০ / ২০০ / ৫০০ ═════ */
S(T(12,'নিয়ম'),t=>{const a=T(12,'নিয়ম');const t20=T(12,'২০');
 return foot('k24',t,a,{filter:'brightness(.6)'})+shade(.5,.2,.9)
 +B('নিয়ম: ল্যাভেন্ডারে নাম থাকা অতি সাধারণ সদস্যের জন্যও',L,250,34,t,a,{w:920})
 +(t>=t20?div(L,640,960,null,`font:400 200px/1 LP;${SH}`,`২০ <span style="font-size:100px;color:${C.redN}">নাজা</span>`):'')
 +stamp('অনুমোদিত',L+520,880,58,t,T(12,'অনুমোদিত'),{rot:-4})+tag(FT,t,a+.4,{y:965})},{tr:'black'});
S(T(12,'আর'),t=>{const a=T(12,'আর');const t2=T(12,'২০০'),t5=T(12,'৫০০');
 return foot('k26',t,a,{filter:'brightness(.7)'})+shade(.5,.2,.9)
 +B('জ্যেষ্ঠ নেতাদের ক্ষেত্রে',L,250,36,t,a)
 +(t>=t2?div(L,320,960,null,`font:400 170px/1 LP;${SH};opacity:${t>=t5?.35:1}`,'২০০'):'')
 +(t>=t5?div(L,520,960,null,`font:400 260px/1 LP;color:${C.redN};${SH}`,cnt(200,500,t,t5,.8)):'')
 +B('একজনের জন্য, এক ঘটনায়',L,800,40,t,T(12,'একজনের'))+tag(FT,t,a+.4,{y:965})});
S(T(12,'দূর'),t=>{const a=T(12,'দূর');
 return foot('k25',t,a)+shade(.5,.12,.9)
 +B('দূর থেকে, কম্পিউটারের পর্দায় ক্লিক',L,250,38,t,a)
 +stamp('‘ভিডিও গেম’',L,800,76,t,T(12,'‘ভিডিও'),{rot:-4})+tag(FT,t,a+.4,{y:965})});

/* ═════ P13 · বসবাসের অযোগ্য ═════ */
S(T(13,'যুদ্ধ'),t=>{const a=T(13,'যুদ্ধ');const t2=T(13,'লক্ষ্য');
 return (t<t2?foot('k31',t,a):still(U+'16.webp',t,t2,t2+9,{z0:1.02,z1:1.12,filter:'grayscale(.2) brightness(.8)'})+shade(.6,.15,.9)
   +B('লক্ষ্য',L,250,34,t,t2,{color:C.mute})
   +say(13,'গাজাকে',0,'গাজাকে যত দ্রুত সম্ভব / *বসবাসের *অযোগ্য করে ফেলা,',L,300,60,t,{W:960})
   +fact('যাতে মানুষ আর ফিরতে না পারে',L,840,t,T(13,'যাতে'),{size:40})
   +tag('ছবি: গাজা',t,t2+.4,{y:965}))
 +(t<t2?tag(FT,t,a+.3):'')},{tr:'black'});
S(T(13,'সেনারা'),t=>{const a=T(13,'সেনারা');const tT=T(13,'আট');
 const mm=t>=tT?Math.max(0,8*60-(t-tT)*90):480;
 return still(U+'21.webp',t,a,a+11,{pos:'48% 50%',z0:1.04,z1:1.14,filter:'brightness(.85)'})+shade(.55,.12,.9)
 +B('একের পর এক বাড়ি জ্বালিয়ে দেওয়া',L,250,40,t,a)
 +chip('ফ্রিজের অলিভ অয়েল',L,320,t,T(13,'ফ্রিজে'))+chip('সোফার কুশন',L+300,320,t,T(13,'সোফার'))
 +(t>=tT?div(L,640,700,null,`font:400 170px/1 LP;${SH}`,bn('০৮:০০')):'')
 +B('মিনিটে একটি বাড়ি পোড়ানো',L,820,40,t,T(13,'মিনিটে'))
 +stamp('‘রেকর্ড’',L+560,660,64,t,T(13,'‘রেকর্ড’'),{rot:-5})+tag('ছবি: গাজা',t,a+.4,{y:965})});

/* ═════ P14 · গ্রিড ম্যাপ ═════ */
S(T(14,'পুরো'),t=>{const a=T(14,'পুরো');const t75=T(14,'৭৫'),t25=T(14,'২৫');
 const k75=E(t,t75,.8,eOut),k25=E(t,t25,.6,eOut);
 return foot('k34',t,a,{filter:'brightness(.75)'})+shade(.6,.15,.92)
 +B('পুরো গাজা গ্রিডে ভাগ করে রঙিন ম্যাপ',L,250,38,t,a)
 +(t>=t75?div(L,700,960,64,'background:#222;overflow:hidden;display:flex',`<div style="width:${75*k75}%;background:#4e7f5a"></div><div style="width:${25*k25}%;background:${C.red}"></div>`):'')
 +B('৭৫% সরে গেছে',L,780,34,t,t75,{color:'#8fc79b'})+B('২৫% তখনও ভেতরে',L+560,780,34,t,t25,{color:C.redN})
 +fact('প্রতিবন্ধী বা পালানোর সুযোগ না পাওয়া মানুষও',L,860,t,T(14,'প্রতিবন্ধী'),{size:36})+tag(FT,t,a+.4,{y:965})},{tr:'black'});
S(T(14,'ভেতরে'),t=>{const a=T(14,'ভেতরে');const tP=T(14,'পাঁচ');
 return still(U+'19.png',t,a,a+6,{z0:1.03,z1:1.15,filter:'brightness(.85)'})+shade(.5,.15,.88)
 +B('ভেতরে মানুষ থাকা সত্ত্বেও',L,250,38,t,a)
 +(t>=tP?div(L,620,960,null,`font:400 150px/1 LP;${SH}`,`৫–১০ <span style="font-size:72px">মিনিটে</span>`):'')
 +H('পুরো ভবন গুঁড়িয়ে দেওয়া হতো',L,800,56,t,T(14,'গুঁড়িয়ে'))+tag('ছবি: গাজা',t,a+.4,{y:965})});

/* ═════ P15 · কাল্পনিক রেখা ═════ */
S(T(15,'স্থল'),t=>{const a=T(15,'স্থল');const tL=T(15,'‘কাল্পনিক');const k=E(t,tL,1.1,eIO);
 return foot('k37',t,a,{filter:'brightness(.7)'})+shade(.5,.12,.9)
 +`<svg width="1080" height="1350" style="position:absolute;inset:0"><path d="M-20 700 C 300 640, 640 760, 1100 630" stroke="${C.red}" stroke-width="7" fill="none" stroke-dasharray="${1400*k} 2000"/></svg>`
 +H('অদৃশ্য ‘কাল্পনিক রেখা’',L,250,64,t,tL)
 +fact('রেখাটা কোথায়—গাজার মানুষের জানার উপায় ছিল না',L,830,t,T(15,'গাজার'),{size:36})+tag(FT,t,a+.4,{y:965})},{tr:'black'});
S(T(15,'কেউ'),t=>{const a=T(15,'কেউ');
 return foot('k38',t,a,{filter:'brightness(1.1)'})+shade(.55,.1,.88)
 +B('কাপড় কুড়াতে বা বাড়ি দেখতে ঢুকলেই',L,250,38,t,a)
 +crosshair(540,560,90,t,T(15,'ড্রোন'))+chip('ড্রোন',L,320,t,T(15,'ড্রোন'),{red:true})
 +stamp('‘সন্ত্রাসী’',L+420,820,80,t,T(15,'‘সন্ত্রাসী’'),{rot:-5})+tag(FT,t,a+.4,{y:965})});
S(T(15,'মৃতদেহগুলো'),t=>{const a=T(15,'মৃতদেহগুলো');
 return still(U+'17.png',t,a,a+5,{z0:1.04,z1:1.12,filter:'grayscale(.6) brightness(.6)'})+shade(.4,.2,.85)
 +say(15,'মৃতদেহগুলো',0,'মৃতদেহগুলো পড়ে থাকত, / *কুকুরে *খেত।',L,740,70,t,{W:960,lead:.2})});

/* ═════ P16 · অনাহার ═════ */
S(T(16,'উত্তর'),t=>{const a=T(16,'উত্তর');const t2=T(16,'দক্ষিণে');
 return (t<t2?foot('k40',t,a)+shade(.5,.15,.9)+H('উত্তর গাজায় খাদ্য সরবরাহ বন্ধ',L,780,58,t,T(16,'খাদ্য'))+tag(FT,t,a+.4,{y:965})
  :aidBg(t,t2)+B('দক্ষিণে ত্রাণ বিতরণকেন্দ্রের দিকে',L,250,38,t,t2)+H('ক্ষুধার্ত মানুষের লাইন',L,310,64,t,T(16,'ক্ষুধার্ত')))},{tr:'black'});
S(T(16,'কেউ'),t=>{const a=T(16,'কেউ');
 return foot('k41',t,a,{filter:'brightness(.75)'})+shade(.5,.1,.9)
 +B('লাইন থেকে একটু সরে গেলেই',L,250,40,t,a)
 +crosshair(600,560,80,t,T(16,'স্নাইপার'))+H('স্নাইপারের গুলি',L,780,70,t,T(16,'গুলি'),{color:C.redN})+tag(FT,t,a+.4,{y:965})});
S(T(16,'এক',1),t=>{const a=T(16,'এক',1);const t1=T(16,'দিনে'),t2=T(16,'এক',2);
 return aidBg(t,a-6)+veil(.35)
 +B('এক কর্মকর্তার ভাষ্য',L,250,34,t,a,{color:C.mute})
 +(t>=t1?div(L,330,960,null,`font:400 150px/1 LP;${SH}`,'১৬–২০'):'')+B('জন · কখনো দিনে',L,490,36,t,t1)
 +(t>=t2?div(L,600,960,null,`font:400 150px/1 LP;color:${C.redN};${SH}`,'১০+'):'')+B('জন · কখনো এক ঘণ্টাতেই',L,760,36,t,t2)
 +B('ক্ষুধার্ত মানুষ এভাবে প্রাণ হারাতেন',L,850,40,t,T(16,'প্রাণ'))});

/* ═════ P17 · তেল আবিবের অভিজাত ═════ */
S(T(17,'এই'),t=>{const a=T(17,'এই');
 return foot('k28',t,a)+shade(.55,.12,.9)
 +B('প্রামাণ্যচিত্রের সবচেয়ে বিস্ময়কর ও অস্বস্তিকর দিক',L,250,36,t,a,{w:940})
 +H('এই কর্মকর্তারা কারা?',L,800,70,t,T(17,'কর্মকর্তাদের'))+tag(FT,t,a+.4,{y:965})},{tr:'black'});
S(T(17,'তাঁদের'),t=>{const a=T(17,'তাঁদের');
 return still(WB+'tlv_night_05.jpg',t,a,a+11,{z0:1.03,z1:1.12,filter:'brightness(.75)'})+shade(.55,.12,.9)
 +chip('তেল আবিব',L,250,t,T(17,'তেল'))+chip('উচ্চমধ্যবিত্ত পরিবার',L+200,250,t,T(17,'উচ্চমধ্যবিত্ত'))
 +chip('‘উদারপন্থী’',L,320,t,T(17,'‘উদারপন্থী’'))+chip('‘বামপন্থী’',L+210,320,t,T(17,'‘বামপন্থী’'))
 +fact('প্রকাশ্য আরব বিদ্বেষ নেই',L,840,t,T(17,'প্রকাশ্য'),{size:40})
 +tag('ছবি: তেল আবিব · Wikimedia Commons (CC BY-SA 4.0)',t,a+.4,{y:965})});
S(T(17,'তবুও'),t=>{const a=T(17,'তবুও');
 return foot('k42',t,a)+shade(.5,.12,.9)
 +say(17,'তবুও',0,'তবুও তারাই গত দুই বছরে / সবচেয়ে বেশি *ফিলিস্তিনি *হত্যার পরিকল্পনা করেছেন।',L,700,54,t,{W:960})+tag(FT,t,a+.4,{y:965})});
S(T(17,'কেউ'),t=>{const a=T(17,'কেউ');
 return foot('k27',t,a)+shade(.55,.15,.9)
 +chip('‘টেকনিক্যাল কাজ’',L,260,t,a+.3)
 +H('‘মিশন পূরণের অ্যাড্রেনালিন ভরা মজা’',L,760,58,t,T(17,'‘মিশন'),{w:960})+tag(FT,t,a+.4,{y:965})});

/* ═════ P18 · পোল্যান্ড ═════ */
S(T(18,'একজন'),t=>{const a=T(18,'একজন');
 return foot('k43',t,a,{filter:'grayscale(.6) brightness(.7)'})+shade(.55,.15,.9)
 +B('স্কুলের হয়ে পোল্যান্ড সফর',L,250,40,t,T(18,'পোল্যান্ড'))
 +say(18,'নাৎসিরা',0,'নাৎসিরা কীভাবে এত নৃশংসতা করে / স্বাভাবিক জীবন কাটাত?',L,760,52,t,{W:960})+tag(FT,t,a+.4,{y:965})},{tr:'black'});
S(T(18,'আজ'),t=>{const a=T(18,'আজ');
 return B('আজ নিজে সেই যন্ত্রের অংশ হয়ে তিনি বোঝেন',L,320,36,t,a,{color:C.mute,w:940})
 +say(18,'কীভাবে',1,'কীভাবে একজন মানুষ / সকালে *বোমা *ফেলে / বিকেলে ক্লিনিক্যাল সাইকোলজি / পড়তে বাড়ি ফেরে।',L,450,72,t,{W:960})});

/* ═════ P19 · বিবি'স ডিপার্টমেন্ট ═════ */
S(T(19,'প্রামাণ্যচিত্রের'),t=>{const a=T(19,'প্রামাণ্যচিত্রের');const t2=T(19,'যাকে');
 return (t<t2?foot('k45',t,a):foot('k46',t,t2,{filter:'brightness(.75)'})+shade(.55,.15,.9)
   +B('রাজনৈতিক গোয়েন্দা বিভাগ',L,250,38,t,t2)+H('‘বিবির ডিপার্টমেন্ট’',L,780,70,t,T(19,'‘বিবির'),{color:C.redN}))
 +tag(FT,t,a+.3,{y:965})},{tr:'black'});
S(T(19,'আন্তর্জাতিক'),t=>{const a=T(19,'আন্তর্জাতিক');
 return foot('k44',t,a,{filter:'brightness(.6)'})
 +papercut(NW+'cut_icc.png',L,250,900,t,a,{rot:-1.5,seed:3})
 +chip('আন্তর্জাতিক অপরাধ আদালত · দ্য হেগ',L,560,t,T(19,'(দ্য'))
 +fact('বিচার চাইতে যাওয়া ফিলিস্তিনি ভুক্তভোগী → ‘নিরাপত্তা হুমকি’',L,800,t,T(19,'‘নিরাপত্তা'),{size:36})+tag(FT,t,a+.4,{y:965})});
S(T(19,'ব্যক্তিগত'),t=>{const a=T(19,'ব্যক্তিগত');
 return papercut(NW+'cut_mee.png',L,240,780,t,a,{rot:1.5,seed:7})
 +fact('ব্যক্তিগত জীবন নিয়ে গোয়েন্দাগিরি',L,860,t,T(19,'গোয়েন্দাগিরি'),{size:38})
 +B('উদ্দেশ্য: চাপ দিয়ে মামলা প্রত্যাহার',L,920,34,t,T(19,'মামলা'),{color:C.redN})});
S(T(19,'এক'),t=>{const a=T(19,'এক');const t2=T(19,'“কেউ');
 return (t<t2?foot('k47',t,a)+tag(FT,t,a+.2,{y:965}):'')
 +(t>=t2?say(19,'“কেউ',0,'“কেউ সন্ত্রাসবাদ ঠেকানোর কাজ করে, / আর আমরা করতাম / *শান্তি *ঠেকানোর *কাজ”',L,280,60,t,{W:960}):'')
 +stamp('PEACE THWARTING',L,620,56,t,T(19,'(peace'),{rot:-4})
 +fact('যেন কখনো কোনো ফিলিস্তিনি রাষ্ট্র গঠিত না হয়',L,820,t,T(19,'যেন'),{size:38})});

/* ═════ P20 · হোমল্যান্ড ═════ */
S(T(20,'প্রতিবেদনটি'),t=>{const a=T(20,'প্রতিবেদনটি');
 return foot('k48',t,a,{filter:'brightness(1.1)'})+shade(.55,.12,.9)
 +div(L,250,900,null,`font:700 40px 'DejaVu Sans',sans-serif;letter-spacing:.24em;color:#cfc9be;opacity:${fadeIn(t,T(20,'‘হোমল্যান্ড’'))};${SH}`,'HOMELAND')
 +B('নজরদারি ব্যবস্থা',L,305,32,t,T(20,'নজরদারি'),{color:C.mute})
 +H('এক শুক্রবার সন্ধ্যা',L,760,62,t,T(20,'শুক্রবার'))+chip('পাঁচটি পরিবারসহ একটি বাড়ি',L,850,t,T(20,'পাঁচটি'),{red:true})
 +tag(FT,t,a+.4,{y:965})},{tr:'black'});
S(T(20,'তিনি'),t=>{const a=T(20,'তিনি');
 return foot('k49',t,a)+shade(.55,.12,.9)
 +wave(L,300,960,90,t,T(20,'আর্তনাদ'),{c:C.redN,seed:9})
 +B('ফোনে শোনেন ধ্বংসস্তূপের নিচ থেকে আর্তনাদ',L,250,36,t,a,{w:940})
 +fact('পরদিন নিহতদের স্বজনদের কান্না',L,840,t,T(20,'পরদিন'),{size:40})+tag(FT,t,a+.4,{y:965})});
S(T(20,'মানসিকভাবে'),t=>{const a=T(20,'মানসিকভাবে');
 return foot('k49b',t,a)+shade(.5,.12,.9)
 +B('মানসিকভাবে ভেঙে পড়ে, সিগারেট খেতে বাইরে',L,250,36,t,a,{w:940})
 +H('“এসবের মানে কী?”',L,780,76,t,T(20,'এসবের'))+tag(FT,t,a+.4,{y:965})});
S(T(20,'উত্তর'),t=>{const a=T(20,'উত্তর');
 return foot('k49c',t,a,{filter:'brightness(.45)'})
 +B('ঊর্ধ্বতন কর্মকর্তার উত্তর',L,330,34,t,a,{color:C.mute})
 +say(20,'“তোমাকে',0,'“তোমাকে *সিস্টেমকে / বিশ্বাস করতেই হবে। / তা না হলে / সবকিছু ভেঙে পড়বে।”',L,420,76,t,{W:960})});

/* ═════ P21 · সালমা, সাঈদ ═════ */
S(T(21,'পুরো'),t=>{const a=T(21,'পুরো');const t2=T(21,'ধ্বংসস্তূপের');
 const vBg=(k,t0)=>foot(k,t,t0,{filter:'blur(28px) brightness(.35)',z0:1.25,z1:1.25});
 const vFg=(k,t0)=>foot(k,t,t0,{x:200,y:220,w:680,h:850,z0:1,z1:1.04});
 const o=t>=ORIG_END?1-clamp((t-ORIG_END)/.05):1;
 let h=t<t2?vBg('k50a',a)+vFg('k50a',a):vBg('k50',t2)+vFg('k50',t2);
 h+=tag('ফুটেজ: গাজা, অক্টোবর–নভেম্বর ২০২৩ · NAZA / দ্য গার্ডিয়ান',t,a+.4,{y:182,x:190});
 h+=(t>=T(21,'সালমা')&&t<VO_END+.2?div(0,900,1080,null,`text-align:center;font:400 58px LP;opacity:${fadeIn(t,T(21,'সালমা'))*(1-fadeIn(t,VO_END-.1,.3))};${SH}`,'সালমা <span style="color:#777">·</span> সাঈদ'):'');
 /* the father's own voice: Bangla subtitles synced to the Guardian audio */
 const M=s=>s-SRC0+ORIG_T;
 h+=subt('সালমা!',t,M(4382.5),M(4383.8))+subt('সালমা!',t,M(4383.9),M(4385.8))+subt('সালমা, আমার সোনা!',t,M(4385.9),M(4389.0))
   +subt('সাঈদ!',t,M(4389.2),M(4390.6))+subt('সাঈদ! সাঈদ!',t,M(4390.7),M(4395.3));
 return `<div style="opacity:${o}">${h}</div>`},{tr:'fade'});
/* black, then the end card */
S(BLACK0,t=>'');
S(CARD,t=>{const a=CARD;
 return div(L,430,960,null,`font:400 66px/1.3 LP;opacity:${fadeIn(t,a,.8)}`,`গাজায় বেসামরিক মানুষ হত্যা<br><span style="color:${C.redN}">এখনো চলছে।</span>`)
 +div(L,690,960,null,`font:400 28px/1.6 SA;color:${C.mute};opacity:${fadeIn(t,a+1.2,.8)}`,'মূল প্রামাণ্যচিত্র: NAZA — ইউভাল আব্রাহাম ও রাচেল সোর<br>প্রযোজনা: দ্য গার্ডিয়ান · তথ্যসূত্র: NAZA (২০২৬)')});

/* aid/hunger background: downloaded aid photo if present, else user photo */
function aidBg(t,t0){const src=window.AIDIMG||U+'10.webp';return still(src,t,t0,t0+14,{z0:1.03,z1:1.12,filter:'grayscale(.3) brightness(.7)'})+shade(.55,.12,.9)+tag(window.AIDIMG_CREDIT||'ছবি: গাজা',t,t0+.4,{y:965})}

/* close scene spans */
for(let i=0;i<SC.length;i++)SC[i].b=i+1<SC.length?SC[i+1].a:END;
for(let i=1;i<SC.length;i++)if(SC[i].a<=SC[i-1].a)throw new Error('scene order '+i+' '+SC[i].a);
