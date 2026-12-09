/* Rokeya: scenes. All cue times come from the word clock T(paragraph, word). */
const A='assets/';const N=A+'news/',P=A+'photo/';
const OLD='grayscale(1) sepia(.35) contrast(1.12)';      // archival duotone (paper acts)
const COLD='grayscale(1) contrast(1.1) brightness(.92)';  // navy/char acts
const WARM='sepia(.55) saturate(1.1) contrast(1.05)';     // act 5 gold return
const L=60,R=960,TOP=220,BOT=975;

/* acts: background + text colour (colour script from the research) */
const ACTS=[
 {a:0,     bg:C.navy, fg:C.paper, mute:C.mute},
 {a:MT(57.0),  bg:C.paper,fg:C.ink,   mute:C.muteP},
 {a:MT(174.9), bg:C.navy, fg:C.paper, mute:C.mute},
 {a:MT(263.0), bg:C.char, fg:'#d9d6cf',mute:'#8d9099'},
 {a:MT(332.4), bg:C.warm, fg:C.ink,   mute:C.muteP},
 {a:MT(419.4), bg:C.navy, fg:C.paper, mute:C.mute},
 {a:MT(434.5), bg:C.paper,fg:C.ink,   mute:C.muteP},
 {a:BLACK[0], bg:'#000', fg:C.paper, mute:C.mute},
 {a:BLACK[1], bg:C.navy, fg:C.paper, mute:C.mute},
];
function act(t){let i=0;for(let k=0;k<ACTS.length;k++)if(t>=ACTS[k].a)i=k;return ACTS[i]}

const SC=[];
function S(a,b,f){SC.push({a,b,f})}

/* ───────── ACT 1 · প্রমাণের ফাইল (navy) ───────── */
const tPat=T(0,'প্যাটার্ন'),tDec=T(0,'ডিসেম্বর');
S(0,T(1,'২০২৪'),t=>{
 return photo(N+'mural_photo.jpg',130,330,820,470,t,-1,{rot:1.5,pos:'50% 40%'})
 +div(98,300,884,530,'border:4px solid '+C.red+';border-width:4px 0 0 4px;width:40px;height:40px')
 +calCard('ডিসেম্বর','২০২৪',130,236,t,tDec,-3)+calCard('ডিসেম্বর','২০২৫',560,236,t,tDec+.18,2.5)
 +ringA('cal24',t,tPat-.05,{d:.35,pad:16})+ringA('cal25',t,tPat+.12,{d:.35,rot:3,pad:16})
 +panel(150,826,780,140,t,-1,{rot:-1.5,seed:41,amp:1.2})
 +kin('পদক দিই, পড়ি না',150,846,92,C.ink,t,-1,{w:780,align:'center',pop:false,out:tPat-.12})
 +kin('প্যাটার্ন?',150,846,96,C.redP,t,tPat,{w:780,align:'center'})});
function calCard(m,y,x,yy,t,t0,rot){return panel(x,yy,360,80,t,t0,{rot,seed:7+x,amp:.6,
 inner:`<div data-a="cal${y.slice(-2)}" style="height:100%;font:400 34px SA;color:${C.ink};padding:16px 0 0 26px">${m} <span style="font-family:LP;font-size:44px">${y}</span></div>`})}

S(T(1,'২০২৪'),T(1,'ঠিক'),t=>{const tK=T(1,'কালো'),tQ=T(1,'ক্ষমা'),tS=T(1,'শামসুন');
 return label('ঘটনা ১ · নভেম্বর ২০২৪',L,232,t,T(1,'২০২৪'),{size:25})
 +clip(N+'mural_head.jpg',64,284,880,t,T(1,'নভেম্বরে'),{rot:-1,seed:21})
 +photo(N+'mural_photo.jpg',150,456,720,410,t,T(1,'ঢাকা'),{rot:1.8,tape:true,mk:[['hl',[.38,.26,.68,.46],T(1,'লেপে'),{color:'rgba(12,12,12,.72)',d:.45}],['ring',[.35,.08,.69,.68],tK,{th:7}]]})
 +label('ঢাবি · শামসুন নাহার হল',600,410,t,tS,{bg:C.ink,size:24})
  +src('ছবি: <b>জুমবাংলা</b>, ২১ নভেম্বর ২০২৪',120,900,t,T(1,'দেয়ালচিত্রের'),{color:C.mute})
 +panel(560,852,390,120,t,tK-.08,{rot:-3,seed:33,amp:1.5})
 +kin('কালো রঙ',560,866,92,C.ink,t,tK,{w:390,align:'center',rot:-3,out:tQ-.1})
 +kin('ক্ষমা',560,860,104,C.redP,t,tQ,{w:390,align:'center',rot:-3})});

S(T(1,'ঠিক'),T(1,'সেইদিনই'),t=>{const t0=T(1,'ঠিক'),tP=T(1,'পদক'),t4=T(1,'চারজন');
 return kin('ঠিক এক বছর পর',L,236,40,C.mute,t,t0,{font:'SA'})
 +stamp('৯ ডিসেম্বর ২০২৫',L+6,292,54,t,T(1,'৯'),{color:C.gold,rot:-3})
 +clip(N+'dsb_head.jpg',L,402,900,t,T(1,'যেদিন'),{seed:5})
 +photo(N+'dsb_photo.jpg',L+10,520,560,410,t,T(1,'রাষ্ট্র'),{rot:-1.5})
 +[['kalpona.jpg','কল্পনা আক্তার'],['nabila.jpg','নাবিলা ইদ্রিস'],['ritu.jpg','ঋতুপর্ণা চাকমা'],[null,'রুভানা রাকিব']].map(([f,n],i)=>
   (f?photo(P+f,664,520+i*112,96,96,t,t4+i*.15,{pad:5,pos:'50% 25%',rot:i%2?2:-2}):div(664,520+i*112,96,96,`background:${C.navy2};border:3px solid ${C.gold};${ent(t,t4+.45)}`,`<div style="font:400 50px LP;color:${C.gold};text-align:center;line-height:96px">র</div>`))
   +src(n,774,556+i*112,t,t4+i*.15,{color:C.paper,size:25})).join('')
 +src('ছবি: প্রধান উপদেষ্টার প্রেস উইং · ডেইলি স্টার বাংলা',L+10,944,t,T(1,'রাষ্ট্র'),{color:C.mute,size:19})
 +medal(830,226,t,tP)});
function medal(x,y,t,t0){return svgEl(x,y,120,150,t,t0,`<path d="M30 0 L60 50 L90 0" fill="none" stroke="${C.red}" stroke-width="14"/><circle cx="60" cy="95" r="48" fill="${C.gold}"/><circle cx="60" cy="95" r="36" fill="none" stroke="#8a6a22" stroke-width="4"/><text x="60" y="108" text-anchor="middle" font-family="LP" font-size="36" fill="#5a4210">পদক</text>`,{s0:.6,dy:0})}

S(T(1,'সেইদিনই'),T(1,'সাংবাদিকরা'),t=>{const t0=T(1,'সেইদিনই'),tq=T(1,'‘আজ'),tm=T(1,'মুরতাদ');
 return kin('সেইদিনই',L,236,46,C.gold,t,t0)
 +photo(P+'ru_gate.jpg',L+330,232,560,200,t,T(1,'রাজশাহী'),{rot:1.5,filter:COLD,out:tq-.3})
 +src('রাজশাহী বিশ্ববিদ্যালয়',L+340,444,t,T(1,'রাজশাহী'),{color:C.mute,out:tq-.3})
 +panel(L,300,900,560,t,T(1,'পদার্থবিজ্ঞান'),{rot:-.6,seed:9,amp:.4})
 +clip(N+'bdn_logo.jpg',290,316,420,t,T(1,'পদার্থবিজ্ঞান'),{seed:4,shadow:false,pad:6})
 +clip(N+'bdn_head.jpg',84,404,830,t,T(1,'খন্দকার'),{rot:-.4,seed:5,shadow:false})
 +clip(N+'bdn_quote.jpg',76,690,860,t,T(1,'ফেসবুকে'),{rot:1.1,seed:9,over:hlBox([.37,.74,.93,.99],t,tq,{d:.9})})
  +stamp('মুরতাদ',540,540,96,t,tm)
 +src('সূত্র: <b>বিডিনিউজ২৪</b>, ৯ ডিসেম্বর ২০২৫ · একই খবর প্রথম আলো, জাগো নিউজে',L+4,900,t,T(1,'ক্যাপশন'),{color:C.mute})});

S(T(1,'সাংবাদিকরা'),T(2,'আজ'),t=>{const t0=T(1,'সাংবাদিকরা'),ta=T(1,'ভালো');
 return photo(N+'teacher_photo_jago.jpg',L,240,330,240,t,t0,{rot:-2,filter:COLD,pos:'50% 30%'})
 +src('ছবি: জাগো নিউজ',L,494,t,t0,{color:C.mute,size:19})
 +kin('সাংবাদিকরা প্রশ্ন করলে',430,262,40,C.mute,t,t0,{font:'SA'})
 +kin('তাঁর জবাব:',430,318,52,C.paper,t,T(1,'বললেন'))+label('একই ফেসবুক পোস্টে',430,400,t,T(1,'পোস্টেই'),{size:26})
 +panel(L,540,900,330,t,T(1,'ব্যাখ্যা'),{seed:12,rot:.8,amp:.6,inner:`<div style="padding:44px 52px;font:400 44px SA;line-height:1.55;color:${C.ink}">“আমার বক্তব্যের ${mk('সত্যতা যাচাই',t,T(1,'সত্যতা'),{type:'hl',color:'rgba(229,90,74,.32)'})} করতে চাইলে কোনো <span style="color:${C.redP}">${mk('ভালো আলেমের',t,ta,{type:'ul',color:C.red,th:7})}</span> কাছে জানতে পারেন।”</div>`})
 +src('সূত্র: <b>বিডিনিউজ২৪</b>-কে দেওয়া বক্তব্য, ৯ ডিসেম্বর ২০২৫',L+4,900,t,T(1,'ব্যাখ্যা'),{color:C.mute})});

S(T(2,'আজ'),T(3,'এইটা'),t=>{const t0=T(2,'আজ'),t1=T(2,'১৪৬তম'),t2=T(2,'৯৪তম');
 return photo(P+'rokeya.jpg',L,250,330,450,t,t0,{rot:-3,filter:COLD})
 +stamp('৯ ডিসেম্বর ২০২৬',440,260,58,t,T(2,'৯'),{color:C.gold,rot:-2})
 +kin('আজ',446,380,40,C.mute,t,t0,{font:'SA'})
 +kin('১৪৬',440,440,190,C.gold,t,t1)+kin('তম জন্মদিন',446,640,46,C.paper,t,t1+.1)
 +kin('৯৪',440,720,150,C.paper,t,t2)+kin('তম মৃত্যুবার্ষিকী',640,790,46,C.paper,t,t2+.1)
 +src('বেগম রোকেয়া (১৮৮০–১৯৩২)',L,716,t,t0,{color:C.mute})});

S(T(3,'এইটা'),T(4,'আমাদের'),t=>{const t0=T(3,'এইটা'),tn=T(3,'না।'),ts=T(3,'স্ক্রিনশট'),tr=T(3,'রায়'),tc=T(3,'কেস');
 const flash=t>=ts&&t<ts+.12?`<div style="position:absolute;inset:0;background:#fff;opacity:${(1-(t-ts)/.12)*.8}"></div>`:'';
 return kin(mk('ধর্মীয় বিতর্ক',t,tn,{type:'st',color:C.red,th:10}),L,250,110,C.paper,t,T(3,'ধর্মীয়'),{out:ts-.15})
 +svgEl(140,420,300,220,t,ts-.4,SIL.book(C.paper2),{})
 +svgEl(260,330,260,500,t,ts-.25,SIL.phone('#2b3550')+`<text x="130" y="260" text-anchor="middle" font-family="SA" font-size="26" fill="${C.mute}">স্ক্রিনশট</text>`,{rot:8})
 +kin('স্ক্রিনশট',560,420,74,C.paper,t,ts)
 +stamp('রায়',600,540,110,t,tr,{rot:-6})
 +label('কেস স্টাডি',600,760,t,tc,{size:44,bg:C.paper,color:C.ink,font:'LP',pad:'14px 26px 6px'})+flash});

/* ───────── ACT 2 · ক্রপ করা স্ক্রিনশট (paper) ───────── */
S(T(4,'আমাদের'),T(4,'রোকেয়ারে'),t=>{const tt=T(4,'তর্ক'),tp=T(4,'পড়ি');
 const a=E(t,tt,.9,eIO),b=E(t,tp,.9,eIO);
 return kin('একজন মানুষকে নিয়া',L,240,40,C.muteP,t,T(4,'একজন'),{font:'SA'})
 +bar(200,'তর্ক',lerp(.2,.95,a),t,tt-.3,C.ink)+bar(600,'পড়া',lerp(.8,.12,b),t,tt-.3,C.ink)
 +kin('↑',330,300,90,C.redP,t,tt)+kin('↓',730,300,90,C.redP,t,tp)});
function bar(x,name,v,t,t0,c){const h=520;return div(x,420,180,h,`border-bottom:6px solid ${c};${ent(t,t0)}`,
 `<div style="position:absolute;bottom:0;left:30px;width:120px;height:${h*v}px;background:${c}"></div>`)+kin(name,x,950-6,52,c,t,t0,{w:180,align:'center'})}

S(T(4,'রোকেয়ারে'),T(4,'১৯০৪'),t=>{const tb=T(4,'বিপ্লবী'),tm=T(4,'মুরতাদ।'),tw=T(4,'অস্ত্র');
 const pull=Math.sin(t*5)*6*E(t,T(4,'মজার'),.5);
 return kin('দুইটা চরম পক্ষ',L,236,56,C.ink,t,T(4,'দুইটা'))
 +svgEl(70,360,180,330,t,T(4,'একদল'),SIL.head(C.navy2),{})+stamp('একে অপরের শত্রু',300,350,46,t,T(4,'শত্রু'),{rot:-4})+label('সব ধর্ম ভেঙে ফেলা বিপ্লবী',L,720,t,tb,{bg:C.navy2,color:C.paper,size:28})
 +svgEl(770,360,180,330,t,T(4,'আরেকদল'),`<g transform="translate(180,0) scale(-1,1)">${SIL.head(C.navy2)}</g>`,{})+label('ইসলামবিদ্বেষী মুরতাদ',640,720,t,tm,{bg:C.navy2,color:C.paper,size:28})
 +div(330+pull,470,300,90,`background:${C.paper2};border:2px dashed ${C.red};${ent(t,T(4,'দুই'),{dy:0,s0:.6})}`,`<div style="font:400 22px SA;color:${C.muteP};padding:12px;filter:blur(1px)">— — — — — — — —<br>— — — — — —</div>`)
 +uline(250,516,80+pull,t,T(4,'দুই'),{color:C.ink,th:5})+uline(630+pull,516,140-pull,t,T(4,'দুই'),{color:C.ink,th:5})
 +kin('অস্ত্র একটাই',L,820,96,C.redP,t,tw,{w:900,align:'center'})});

/* Nabanur 1904 page (reconstruction from verified text) */
const NAB=[
 {txt:'… যখনই কোনো ভগ্নী মস্তক উত্তোলন করিয়াছেন, অমনি', blur:1},
 {txt:'ধর্মের দোহাই বা শাস্ত্রের বচন-রূপ অস্ত্রাঘাতে', blur:1},
 {txt:'তাঁহার মস্তক চূর্ণ হইয়াছে। …', blur:1},
 {txt:'আমাদিগকে অন্ধকারে রাখিবার জন্যে পুরুষগণ এই'},
 {txt:'ধর্মগ্রন্থগুলি <span class="k1">ইশ্বরের আদেশ</span> বলিয়া প্রচার করিয়াছেন।'},
 {txt:'এই ধর্মগ্রন্থগুলি পুরুষরচিত বিধিব্যবস্থা ভিন্ন কিছুই নহে।'},
 {txt:'… <span class="k2" data-a="muni">মুনিদের</span> বিধানে যে কথা শুনিতে পান, কোনো', blur:1},
 {txt:'<span class="k3" data-a="smuni">স্ত্রী-মুনির</span> বিধানে হয়ত তাঁহার বিপরীত নিয়ম', blur:1},
 {txt:'দেখিতে পাইতেন। …', blur:1},
];
function CROP(){const a=AR('nab3'),b=AR('nab5');if(!a||!b)return {x:L+34,y:560,w:832,h:150};return {x:a.x-16,y:a.y-8,w:Math.max(a.w,b.w)+32,h:b.y+b.h-a.y+16}}
function nabanur(t,t0,{reveal=0,dimAll=0,hlT=null}={}){
 // reveal 0: only crop (lines 3-5) sharp; 1: everything sharp
 const lines=NAB.map((l,i)=>({...l,blur:l.blur&&reveal<1?1:0,st:l.blur?`opacity:${lerp(.25,1,reveal)};filter:blur(${lerp(3,0,reveal)}px);`:''}));
 const html=`<div style="padding:30px 44px"><div style="font:400 30px LP;color:${C.ink};text-align:center;border-bottom:3px double ${C.ink};padding-bottom:8px;margin-bottom:12px">নবনূর · ভাদ্র ১৩১১ (১৯০৪)</div><div style="font:400 44px LP;text-align:center;color:${C.ink};margin-bottom:10px"><span data-a="nabT">আমাদের অবনতি</span></div>${NAB.map((l,i)=>`<div ${i===3?'data-a="nab3"':i===5?'data-a="nab5"':''} style="font:400 29px SA;line-height:1.62;color:${C.ink};${l.blur?`opacity:${lerp(.28,1,reveal)};filter:blur(${lerp(3.2,0,reveal).toFixed(2)}px)`:''}">${hlT&&(i===3||i===5)?mk(l.txt,t,hlT[i===3?0:1],{type:'hl',d:1.2}):l.txt}</div>`).join('')}<div style="font:400 19px SA;color:${C.muteP};margin-top:14px;text-align:right">পাঠ থেকে পুনর্নির্মাণ · মূল পত্রিকার ছবি নয়</div></div>`;
 return panel(L+10,268,880,700,t,t0,{bg:'#f6efdc',seed:55,amp:.5,inner:html,rot:-.5})}

S(T(4,'১৯০৪'),T(6,'হুমায়ুন'),t=>{const t0=T(4,'১৯০৪'),tl=T(4,'দুইটা',1),td=T(5,'আদেশপত্র');
 const crop=E(t,tl,.5,eIO);
 return nabanur(t,T(4,'নবনূর'),{hlT:[T(5,'পুরুষরা'),T(5,'রচিত')]})
 +ringA('nabT',t,T(5,'‘আমাদের'),{pad:12,d:.4})
 +kin('১৯০৪',L,228,64,C.redP,t,t0,{out:T(4,'নবনূর')+.3})
 +label('২৪ বছর বয়সী রোকেয়া',640,232,t,T(4,'চব্বিশ'),{bg:C.ink,color:C.paper,size:26})
 +(t>=tl?(()=>{const c=CROP();return div(lerp(L+10,c.x,crop),lerp(268,c.y,crop),lerp(880,c.w,crop),lerp(700,c.h,crop),`border:6px solid ${C.red};box-shadow:0 0 0 2000px rgba(239,230,210,${(.55*crop).toFixed(2)})`)
   +label('ক্রপ',c.x,c.y-44,t,tl+.3,{size:24})})():'')
 +(()=>{const a=T(5,'১৯০৩'),o=T(5,'ওই')-.15;return panel(450,300,500,300,t,a,{bg:C.ink,seed:141,amp:.4,rot:2,out:o,dy:0,inner:`<div style="padding:26px 30px"><div style="font:400 28px SA;color:${C.mute};line-height:1.4">এর আগের বছর · ব্রাহ্মসমাজের ‘মহিলা’ পত্রিকা</div><div style="font:400 74px LP;color:${C.gold};line-height:1.1">১৯০৩</div><div style="font:400 34px SA;color:${C.paper};line-height:1.3;margin-top:6px">‘অলঙ্কার না Badge of Slavery?’</div></div>`})})()
 +div(0,0,0,0,'',`<style>.k1{background:linear-gradient(transparent 60%, rgba(200,55,45,${(.45*E(t,td,.5)).toFixed(2)}) 60%)}</style>`)});

S(T(6,'হুমায়ুন'),T(7,'একই'),t=>{const t0=T(6,'হুমায়ুন'),tm=T(6,'‘মূর্তিভাঙা’'),tt=T(6,'ফেসবুকের'),tr=T(6,'‘মুরতাদ’'),tc=T(6,'ক্রপ');
 const op=E(t,tc,.9,eIO);
 if(t<tc) return photo(P+'azad.jpg',L,236,200,252,t,t0,{rot:-2,filter:OLD})
 +src('হুমায়ুন আজাদ, ‘নারী’ (অধ্যায় ২১)',L,500,t,t0,{color:C.muteP})
 +panel(290,250,670,200,t,T(6,'বইয়ে'),{seed:61,amp:.6,bg:'#f6efdc',inner:`<div style="padding:26px 30px;font:400 32px SA;line-height:1.5;color:${C.ink}">“১৯০৪-এ বেরোয় রোকেয়ার <span style="color:${C.redP};font-family:LP;font-size:40px">মূর্তিভাঙা</span> প্রবন্ধ ‘আমাদের অবনতি’”</div>`})
 +stamp('মূর্তিভাঙা',300,470,60,t,tm,{color:C.navy2,rot:-4})
 +div(L+34,560,832,150,`background:#f6efdc;border:6px solid ${C.red};${ent(t,t0)}`,`<div style="padding:18px 22px;font:400 29px SA;line-height:1.55;color:${C.ink}">আমাদিগকে অন্ধকারে রাখিবার জন্যে পুরুষগণ এই ধর্মগ্রন্থগুলি ইশ্বরের আদেশ বলিয়া প্রচার করিয়াছেন…</div>`)
 +clip(N+'bdn_head.jpg',530,750,430,t,tt,{seed:71,rot:1.5})
 +stamp('মুরতাদ',600,890,56,t,tr,{rot:-6})
 +kin('একই দুইটা লাইন',L,760,52,C.ink,t,T(6,'একই'))
 +kin('কোথা থেকে ক্রপ করা?',L,860,46,C.redP,t,T(6,'স্ক্রিনশটটা'),{font:'LP'});
 // the turn: the crop frame opens to the whole page
 return nabanur(t,tc-1,{reveal:op})
 +(()=>{const c=CROP();return div(lerp(c.x,L+16,op),lerp(c.y,262,op),lerp(c.w,868,op),lerp(c.h,712,op),`border:6px solid ${C.red};opacity:${1-op*.85}`)})()
 +kin('ক্রপ',700,226,56,C.redP,t,tc,{out:tc+1.1})});

S(T(7,'একই'),T(8,'আর'),t=>{const tmu=T(7,'‘মুনি’।'),tst=T(7,'স্ত্রী'),tmn=T(7,'মনুসংহিতা'),tsi=T(7,'সিল');
 const pageOut=tmn-.4;
 return (t<pageOut+.4?div(0,0,1080,1350,`opacity:${1-E(t,pageOut,.4)}`,nabanur(t,-5,{reveal:1})
   +ringA('muni',t,tmu,{d:.4,pad:12})+ringA('smuni',t,tst,{d:.4,pad:12})):'')
 +(t>=tmu&&t<pageOut?label('একই প্যারার নিচেই',640,232,t,T(7,'একই'),{bg:C.ink,color:C.paper,size:26}):'')
 +kin('কোরআনের বেলায় কেউ ‘মুনি’ বলে না',L,232,40,C.ink,t,T(7,'কোরআনের'),{font:'SA',out:pageOut})
 +(t>=tmn?manu(t,tmn,tsi):'')});
function manu(t,tmn,tsi){
 return kin('মুনি-ঋষির বিধান',L,236,58,C.ink,t,tmn-.5)
 +kin('মনুসংহিতা · শাস্ত্র',L,312,44,C.muteP,t,tmn,{font:'SA'})
 +svgEl(L+40,420,240,120,t,tmn+.1,SIL.puthi(C.paper2==C.paper2?'#b9ab8c':'#b9ab8c'))
 +svgEl(L+60,560,240,120,t,tmn+.25,SIL.puthi('#a69877'))
 +svgEl(560,400,320,420,t,T(7,'ঘরের'),`<path d="M0 420 L0 0 L320 0" fill="none" stroke="${C.ink}" stroke-width="10"/>`+`<g transform="translate(40,180) scale(.9)">${SIL.burqa(C.navy2)}</g><g transform="translate(170,200) scale(.8)">${SIL.burqa(C.navy2)}</g>`)
 +kin('হিন্দু-মুসলমান নির্বিশেষে',L,740,40,C.ink,t,T(7,'হিন্দু'),{font:'SA'})
 +stamp('ধর্মের সিল',560,840,78,t,tsi,{rot:-7,color:C.redP})}

S(T(8,'আর'),T(9,'ওই'),t=>kin('২',L,240,460,C.ink,t,T(8,'দ্বিতীয়'),{lh:.9})+kin('দ্বিতীয় ফ্যাক্ট',420,420,64,C.ink,t,T(8,'ফ্যাক্টটা'))+kin('আরও সোজা।',420,520,90,C.redP,t,T(8,'আরও')));

/* Motichur: the passage struck out by her own hand */
S(T(9,'ওই'),T(10,'রোকেয়ার'),t=>{const t0=T(9,'ওই'),tb=T(9,'বাদ'),tq=T(9,'কেন'),t122=T(9,'একশ'),tx=T(9,'বাতিল'),tk=T(9,'কাটছাঁট।');
 const yrs=Math.round(lerp(1904,2026,E(t,t122,1.2,eIO))).toString().replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
 const cut=E(t,tk,.6,eIO);
 return panel(L+10,240,880,600,t,t0,{bg:'#f6efdc',seed:77,amp:.5,rot:.6,inner:`<div style="padding:28px 44px"><div style="font:400 26px LP;color:${C.ink};text-align:center">মতিচূর · প্রথম খণ্ড</div><div style="font:400 44px LP;text-align:center;color:${C.ink};margin:4px 0 14px"><span data-a="motT">স্ত্রীজাতির অবনতি</span></div>`
   +`<div data-a="mpar" style="font:400 28px SA;line-height:1.6;color:${C.ink};opacity:.85">${mk('… আমাদিগকে অন্ধকারে রাখিবার জন্যে পুরুষগণ এই ধর্মগ্রন্থগুলি ইশ্বরের আদেশ বলিয়া প্রচার করিয়াছেন …',t,tb,{type:'st',color:C.red,th:8,d:.9})}</div>`
   +`<div data-a="foot" style="font:400 24px SA;line-height:1.5;color:${C.ink};margin-top:26px;border-top:1px solid ${C.muteP};padding-top:10px">পাদটীকা: “কিন্তু এস্থলে আমরা ধর্মগ্রন্থের কোন মতামত লইয়া আলোচনা করিব না।”</div></div>`})
 +label('নিজেই বাদ দিলেন',L+560,800,t,T(9,'নিজেই'),{size:30,out:tq-.25})
 +ringA('foot',t,T(9,'দিছিলেন।'),{d:.5,color:C.gold,th:5,rot:-1,pad:16})
 +label('রোকেয়ার প্রথম বই',L+580,214,t,T(9,'প্রথম'),{bg:C.ink,color:C.paper,size:26})
 +ringA('motT',t,T(9,'‘স্ত্রীজাতির'),{pad:10,d:.4})+boxA('mpar',t,T(9,'বিতর্কিত'),{out:tb+.6})
 +kin('কেন?',L,862,70,C.redP,t,tq,{out:t122-.2})+label('চাপে?',L+190,880,t,T(9,'চাপে'),{bg:C.ink,color:C.paper,size:30,out:t122-.2})+label('ভুল ব্যাখ্যার ভয়ে?',L+360,880,t,T(9,'ভুল'),{bg:C.ink,color:C.paper,size:30,out:t122-.2})
 +label('লেখকের নিজের এডিট',L+560,800,t,T(9,'এডিট'),{size:30,out:t122+.6})
 +label('কাফির ডাকা ≠ গবেষণা',L+500,760,t,T(9,'কাফির'),{bg:C.ink,color:C.paper,size:30,out:tk-.2})
 +kin('লিখে যান নাই',L,940,30,C.muteP,t,T(9,'লিখে'),{font:'SA',out:t122-.2})
 +kin(yrs,L,860,96,C.ink,t,t122,{pop:false,out:tk-.2})+kin('বছর পর',L+260,900,44,C.ink,t,T(9,'বছর',1),{out:tk-.2})
 +stamp('বাতিল ড্রাফট',560,860,56,t,tx,{rot:-6,color:C.redP,out:tk-.2})
 +(t>=tk?(()=>{const y=(AR('foot')||{y:574}).y-14;return div(0,y,1080,6,`background:${C.red};width:${1080*cut}px`)+svgEl(lerp(-60,1000,cut),y-40,170,100,t,tk,SIL.scissors(C.ink),{dy:0})})():'')
 +kin('উদ্দেশ্যমূলক কাটছাঁট',L,870,74,C.redP,t,tk)});

S(T(10,'রোকেয়ার'),T(11,'১৯২৭'),t=>{const t0=T(10,'রোকেয়ার'),t04=T(10,'১৯০৪'),t26=T(10,'১৯২৬'),t27=T(10,'১৯২৭');
 const g=E(t,t26,.5);
 return kin('আসল পজিশন',L,236,80,C.ink,t,T(10,'আসল'))
 +uline(L,600,900,t,t0,{color:C.ink,th:4,d:.6})
 +dot(L+80,'১৯০৪',t,t04,'#9c9483',1-.6*g,'বাতিল লাইন')+dot(L+520,'১৯২৬',t,t26,C.ink,1)+dot(L+760,'১৯২৭',t,t27,C.ink,1)});
function dot(x,y,t,t0,c,o,sub=''){return div(x,560,200,240,`opacity:${o};${ent(t,t0,{dy:20})}`,`<div style="width:44px;height:44px;border-radius:50%;background:${c};margin:20px 0 0 0;${c===C.ink?`box-shadow:0 0 0 8px ${C.gold}`:''}"></div><div style="font:400 64px LP;color:${c};margin-top:14px">${y}</div><div style="font:400 26px SA;color:${C.muteP}">${sub}</div>`)}

/* ───────── ACT 3 · রোকেয়ার নিজের যুক্তি (navy) ───────── */
S(T(11,'১৯২৭'),T(12,'এইটা'),t=>{const t0=T(11,'১৯২৭'),tg=T(11,'‘God'),ta=T(11,'আল্লাহ'),tn=T(11,'তিনি',1),tj=T(11,'ন্যায়বিচারক।');
 const tilt=t<tn?0:Math.sin((t-tn)*1.3)*7*(1-E(t,tj-1.2,1.2));
 if(t<tg-.25) return kin('১৯২৭',L,330,210,C.gold,t,T(11,'১৯২৭'),{w:900,align:'center'})+label('ইংরেজিতে লেখা প্রবন্ধ',L+300,600,t,T(11,'ইংরেজিতে'),{bg:C.paper,color:C.ink,size:34,font:'LP',pad:'10px 20px 4px'});
 if(t<tn) return clip(N+'gg_title.jpg',L,250,900,t,tg-.2,{seed:81,rot:-1})
  +typeT('God Gives, Man Robs',L+30,520,74,t,tg,1.6)
  +kin('আল্লাহ দেন, পুরুষ কেড়ে নেয়',L+30,640,60,C.gold,t,ta)
  +src('রোকেয়া সাখাওয়াত হোসেন · পুনর্মুদ্রণ: দ্য ডেইলি স্টার',L+30,740,t,tg,{color:C.mute})
  +src('প্রথম প্রকাশের সাল নিয়ে সূত্রে মতভেদ: ১৯১১ (The Mussalman) / ১৯২৭',L+30,780,t,tg+.6,{color:C.mute,size:19})
  +label('যুক্তিটা ভয়ংকর রকমের শার্প',L+30,840,t,T(11,'যুক্তিটা'),{bg:C.red,size:30})
  +clip(N+'gg_para.jpg',L+470,820,430,t,T(11,'শার্প।'),{seed:83,rot:2,dy:40});
 return svgEl(340,380,300,320,t,tn,SIL.scale(C.paper,tilt),{vb:'-20 0 340 320'})
  +kin('আল্লাহ যদি সত্যিই…',L,250,44,C.mute,t,tn,{font:'SA'})
  +kin('মেয়ে',300,660,40,C.paper,t,T(11,'মেয়েদের'),{w:120,align:'center'})+kin('পুরুষ',560,660,40,C.paper,t,T(11,'পুরুষের'),{w:120,align:'center'})
  +(()=>{const o=T(11,'কিন্তু')-.1,tq=T(11,'দশ');return kin('তাহলে…',L,740,34,C.mute,t,T(11,'তাইলে'),{font:'SA',out:o})
   +kin(mk('দশ মাস',t,T(11,'রাইখা')-.05,{type:'st',color:C.redN,th:8}),L,790,60,C.paper,t,tq,{out:o})+kin('→ পাঁচ মাস?',L+250,790,60,C.redN,t,T(11,'পাঁচ'),{out:o})
   +div(L,880,420,26,`background:${C.paper};${ent(t,T(11,'ছেলের'),{dx:-40,dy:0,out:o})}`)+kin('ছেলে',L+440,872,34,C.paper,t,T(11,'ছেলের'),{out:o})
   +div(L,920,210,26,`background:${C.redN};${ent(t,T(11,'মেয়ের'),{dx:-40,dy:0,out:o})}`)+kin('মেয়ে · অর্ধেক দুধ?',L+230,912,34,C.redN,t,T(11,'অর্ধেক'),{out:o})})()
  +kin('প্রকৃতিতে তা হয় না',L,730,62,C.paper,t,T(11,'প্রকৃতিতে'),{w:900,align:'center',out:T(11,'ন্যায়বিচারক।')-.15})
  +kin('ন্যায়বিচারক',L,780,104,C.gold,t,tj,{w:900,align:'center'})});
function typeT(s,x,y,size,t,t0,d){if(t<t0)return '';const n=Math.floor(clamp((t-t0)/d)*s.length);
 return div(x,y,null,null,`font:700 ${size}px "Courier New",monospace;color:${C.paper};white-space:nowrap`,s.slice(0,n)+(n<s.length&&Math.floor(t*4)%2?'▌':''))}

S(T(12,'এইটা'),T(13,'এর'),t=>{const t0=T(12,'এইটা'),tn=T(12,'না।'),td=T(12,'দালালিটা');
 const fall=E(t,td-.2,.7,k=>k*k);
 return svgEl(340,380,300,320,t,-1,SIL.scale(C.paper,0),{vb:'-20 0 340 320'})
 +kin(mk('নাস্তিকের যুক্তি',t,tn,{type:'st',color:C.redN,th:9}),L,240,70,C.paper,t,T(12,'নাস্তিক'),{out:T(12,'এইটা',1)})
 +kin('আল্লাহর ন্যায়বিচার সামনে রেখে',L,240,46,C.mute,t,T(12,'আল্লাহর'),{font:'SA'})
 +svgEl(400,lerp(400,700,fall),180,130,t,t0+1,SIL.mask('#3a4566'),{rot:fall*40,dy:0})
 +kin('দালালি',L,800,130,C.redN,t,td,{w:900,align:'center'})
 +kin('এক্সপোজ',L,940-20,40,C.paper,t,T(12,'এক্সপোজ'),{w:900,align:'center',font:'SA'})});

S(T(13,'এর'),T(14,'তাহলে'),t=>{const t0=T(13,'এর'),tc=T(13,'কলকাতায়'),ts=T(13,'সমান'),tk=T(13,'কেন');
 return kin('১৯২৬',L,236,110,C.gold,t,T(13,'১৯২৬'))
 +src('কিছু সূত্রে ফেব্রুয়ারি ১৯২৭',L+260,290,t,T(13,'১৯২৬'),{color:C.mute,size:20})
 +kin('বঙ্গীয় নারী শিক্ষা সম্মেলন, কলকাতা',L,356,42,C.paper,t,tc,{font:'SA'})
 +svgEl(390,430,240,320,t,T(13,'সভাপতির'),SIL.podium('#3a4566')+`<g transform="translate(40,10) scale(.62)">${SIL.burqa(C.paper2)}</g>`)
 +kin('সভাপতির ভাষণ',L,440,34,C.mute,t,T(13,'সভাপতির'),{font:'SA'})
 +stamp('সরাসরি আক্রমণ',650,440,40,t,T(13,'আক্রমণ'),{rot:-5,color:C.redN})
 +label('মেয়েদের শিক্ষার বিরোধী',650,540,t,T(13,'বিরোধিতা'),{bg:C.paper,color:C.ink,size:28})
 +label('অথচ দাবি: “মুসলমান”',650,600,t,T(13,'মুসলমান'),{bg:C.paper,color:C.ink,size:28})
 +kin('ইসলামের মূল শিক্ষার বিরুদ্ধে',650,670,34,C.gold,t,T(13,'ইসলামের'),{font:'SA',w:300})
 +kin('নারী-পুরুষের',L,790,46,C.paper,t,T(13,'নারী',1),{font:'SA'})
 +kin('সমান শিক্ষা',L,840,96,C.gold,t,ts)
 +kin('মেয়েরা কেন যাবে?',560,860,54,C.redN,t,tk)});

S(T(14,'তাহলে'),T(15,'এখন'),t=>{const t0=T(14,'তাহলে'),tc=T(14,'সস্তায়'),tw=T(14,'চাবুকটা'),tj=T(14,'জাল'),tm=T(14,'মিডলম্যানদের');
 const hit=t>=tw&&t<tw+.25;
 return kin('কিসের বিরুদ্ধে লড়তেছিলেন?',L,236,56,C.paper,t,t0)
 +kin('১৯৩১',L,320,72,C.gold,t,T(14,'১৯৩১'))
 +kin('‘ধ্বংসের পথে বঙ্গীয় মুসলিম’',L+180,330,44,C.paper,t,T(14,'‘ধ্বংসের'))
 +label('‘রাহে নাজাত’',L,430,t,T(14,'‘রাহে'),{bg:C.paper,color:C.ink,size:30,font:'LP',out:tw-.5})+label('‘সোনাভানের পুঁথি’',L,490,t,T(14,'‘সোনাভানের'),{bg:C.paper,color:C.ink,size:30,font:'LP',out:tw-.5})
 +kin('অর্ধশিক্ষিত লেখকের পুঁথি',L,790,40,C.mute,t,T(14,'অর্ধশিক্ষিত'),{font:'SA',out:T(14,'আরবি')-.1})
 +kin('স্বামী মারলেও টু শব্দ নয়',L,850,60,C.redN,t,T(14,'স্বামী'),{out:T(14,'আরবি')-.1})
 +kin('আরবি না জানা গ্রামের মানুষের কাছে',L,790,38,C.mute,t,T(14,'আরবি'),{font:'SA',out:tm-.15})
 +kin('এই পুঁথিই ছিল “ইসলাম”',L,850,60,C.paper,t,T(14,'বইগুলাই'),{out:tm-.15})
 +[0,1,2,3].map(i=>svgEl(440+(i%2)*200,520+Math.floor(i/2)*130,230,110,t,tc+i*.12,SIL.puthi('#5a6688'),{rot:i%2?3:-2})).join('')
 +label('বাজারের সস্তা পুঁথি',440,480,t,tc,{bg:C.ink,color:C.paper,size:26})
 +svgEl(120,560,280,120,t,tw-.35,SIL.whip(C.paper),{rot:hit?-12:4,dy:-20})
 +(hit?div(430,500,460,300,`background:rgba(229,90,74,.25)`):'')
 +stamp('জাল সিল',600,600,52,t,tj,{rot:-9,color:C.redN})
 +kin('মিডলম্যান',L,840,110,C.redN,t,tm,{w:900,align:'center'})});

/* ───────── ACT 4 · পর্দা আর কারাগার (charcoal, desaturated) ───────── */
S(T(15,'এখন'),T(16,'রোকেয়ারে'),t=>svgEl(390,330,300,440,t,T(15,'এখন'),SIL.burqa('#5b5f68'),{vb:'-40 0 180 220'})
 +kin('?',230,420,180,'#8d9099',t,T(15,'দ্বিমুখী'))+kin('?',760,420,180,'#8d9099',t,T(15,'দ্বিমুখী')+.12)
 +kin('দ্বিমুখী অস্বস্তি',L,830,80,'#d9d6cf',t,T(15,'দ্বিমুখী'),{w:900,align:'center'}));

S(T(16,'রোকেয়ারে'),T(16,'অথচ'),t=>{const t0=T(16,'রোকেয়ারে'),tb=T(16,'‘অবরোধবাসিনী’'),tc=T(16,'খাঁচায়'),tf=T(16,'আগুন'),tp=T(16,'স্টেশনের');
 return photo(P+'abarodh.jpg',L,250,300,480,t,tb-.3,{rot:-2.5,filter:COLD})
 +kin('১৯৩১',400,250,96,'#d9d6cf',t,T(16,'১৯৩১'))
 +kin('অবরোধবাসিনী',400,360,64,'#d9d6cf',t,tb)+label('৪৭টা সত্য ঘটনা',400,450,t,T(16,'৪৭টা'),{bg:C.redN,size:30,out:tc-.1})
 +label('স্টেশনের প্ল্যাটফর্মে পড়ে ছিল',L,800,t,tp,{bg:'#d9d6cf',color:C.ink,size:30})
 +svgEl(560,470,300,380,t,tc,SIL.cage('#b7b9be')+`<g transform="translate(110,150) scale(.8)">${SIL.burqa('#5b5f68')}</g>`,{dy:-60})
 +kin('খাঁচা',400,470,90,'#d9d6cf',t,tc)
 +(t>=tf&&t<tp?div(560,470,300,380,`background:radial-gradient(circle at 50% 100%, rgba(200,55,45,${(.35+.1*Math.sin(t*19)).toFixed(2)}),transparent 70%)`):'')
 +kin('আগুন লাগলেও বের হইতে পারে নাই',L,880,38,'#d9d6cf',t,tf,{font:'SA',out:tp-.1})
 +kin('শব্দ করে নাই',L,880,52,'#d9d6cf',t,T(16,'শব্দ'),{})});

S(T(16,'অথচ'),T(17,'রোকেয়া'),t=>{const t0=T(16,'অথচ'),tu=T(16,'উন্নতি'),th=T(16,'ইংরেজ'),tw=T(16,'ভারী?');
 const tilt=Math.sin((t-th)*2)*6*(1-E(t,tw-.3,.6));
 return kin('একই মানুষ, ‘মতিচূর’-এর ‘বোরকা’ প্রবন্ধে',L,236,38,'#8d9099',t,T(16,'‘মতিচূর’'),{font:'SA'})
 +label('আধুনিক শিক্ষিত মেয়েদের পাল্টা প্রশ্ন',L,330,t,T(16,'আধুনিক'),{bg:C.redN,size:32,out:tu-.25})
 +panel(L,300,900,150,t,tu-.2,{seed:91,bg:'#dcd8cf',amp:.6,inner:`<div style="padding:22px 34px;font:400 34px SA;line-height:1.5;color:${C.ink}">“উন্নতি জিনিষটা কি? তাহা কি কেবল বোরকার বাহিরেই থাকে?”</div>`})
 +svgEl(370,500,340,300,t,th,SIL.scale('#b7b9be',t>=th?tilt:0)+(t>=th?`<g transform="rotate(${tilt} 150 60) translate(-10,90) scale(.32)">${SIL.hat('#d9d6cf')}</g><g transform="rotate(${tilt} 150 60) translate(262,74) scale(.3)">${SIL.burqa('#d9d6cf')}</g>`:''),{vb:'-20 0 340 320'})
 +panel(L,800,900,150,t,T(16,'হ্যাটের'),{seed:93,bg:'#dcd8cf',amp:.6,inner:`<div style="padding:20px 30px;font:400 31px SA;line-height:1.45;color:${C.ink}">“ইংরাজ মহিলাদের প্রকাণ্ড প্রকাণ্ড হ্যাট অপেক্ষা আমাদের বোরকা অধিক ভারী নহে।”</div>`})});

S(T(17,'রোকেয়া'),T(18,'তিনি'),t=>{const t0=T(17,'রোকেয়া'),tg=T(17,'গলিতে'),td=T(17,'ঢাকা'),t16=T(17,'১৯১৬');
 const walk=seg(t,tg-.5,td);
 return (t<t16?street(t,walk,td):'')
 +kin('গলিতে গলিতে',L,240,72,'#d9d6cf',t,tg,{out:t16-.2})
 +kin('বাবা-মায়ের হাতে-পায়ে ধরে',L,330,38,'#8d9099',t,T(17,'বাবা'),{font:'SA',out:t16-.2})
 +(t<tg-.1?label('সারা জীবন বোরকা পরেছেন',L,240,t,T(17,'সারা'),{bg:'#d9d6cf',color:C.ink,size:34,font:'LP'}):'')
 +label('মেয়েদের স্কুলে পাঠাতে',L,390,t,T(17,'স্কুলে'),{bg:C.redN,size:28,out:t16-.2})
 +label('ঢাকা গাড়িতে আনা-নেয়া',L,440,t,T(17,'আনা'),{bg:'#d9d6cf',color:C.ink,size:28,out:t16-.2})
 +(t>=t16-.2?label('প্রতিটা মিটিং শুরু: কোরআন তেলাওয়াত',L,640,t,T(17,'কোরআন'),{bg:C.redN,size:32})+kin('মুসলমান মেয়েদের জন্য',L,420,40,'#8d9099',t,T(17,'মুসলমান'),{font:'SA'}):'')
 +(t>=t16-.2?kin('১৯১৬',L,260,150,'#d9d6cf',t,t16)
   +label('আঞ্জুমান-এ-খাওয়াতিন-এ-ইসলাম',L,470,t,T(17,'‘আঞ্জুমান'),{bg:'#d9d6cf',color:C.ink,size:40,font:'LP',pad:'12px 22px 4px'})
   +kin('সংগঠন',L,560,40,'#8d9099',t,T(17,'সংগঠনটা'),{font:'SA'}):'')});
function street(t,walk,td){let s='';for(let i=0;i<5;i++){const x=60+i*190;s+=div(x,470,150,380,`background:#24272e;border-top:8px solid #2f333b`,`<div style="position:absolute;left:45px;top:200px;width:60px;height:180px;background:#14161a"></div>`)}
 const cx=lerp(40,820,walk);
 return s+svgEl(cx,640,110,220,t,-1,SIL.burqa('#b7b9be'),{vb:'-20 0 140 220'})
 +(t>=td?svgEl(lerp(1080,-300,seg(t,td,td+3.2)),700,300,200,t,td,SIL.cart('#5b5f68'),{dy:0}):'')}

S(T(18,'তিনি'),T(20,'রোকেয়ার'),t=>{const t0=T(18,'তিনি'),tc=T(18,'কারাগারের'),tn=T(18,'নিরাপত্তা'),tb=T(18,'বন্ধ'),ta=T(19,'অথচ');
 const shut=E(t,tb,.18,k=>k*k);
 return svgEl(110,330,240,390,t,T(18,'পর্দা'),SIL.curtain('#8d9099',t*1.6))
 +kin('পর্দা',110,740,80,'#d9d6cf',t,T(18,'পর্দা'),{w:240,align:'center'})
 +kin('≠',440,440,140,C.redN,t,tc)
 +svgEl(620,330,300,390,t,tc,SIL.cage('#b7b9be',6,300,390)+`<rect x="${lerp(300,0,shut)}" y="0" width="${lerp(0,300,shut)}" height="390" fill="none"/>`)
 +(t>=tb?div(620,330,300*shut,390,'background:rgba(183,185,190,.18);border-right:9px solid #b7b9be'):'')
 +kin('কারাগার',620,740,80,'#d9d6cf',t,tc,{w:300,align:'center'})
 +kin('নিরাপত্তা দেয়',110,840,34,'#8d9099',t,tn,{font:'SA',w:240,align:'center'})
 +svgEl(180,240,100,80,t,T(18,'না।'),`<path d="M8 44 L36 70 L92 10" fill="none" stroke="#d9d6cf" stroke-width="12" stroke-linecap="round"/>`,{s0:.5})+kin('বিরোধ নেই',110,880,30,'#d9d6cf',t,T(18,'না।'),{font:'SA',w:240,align:'center'})
 +svgEl(720,240,100,80,t,T(18,'কারাগারের',1),`<path d="M12 8 L88 72 M88 8 L12 72" stroke="${C.redN}" stroke-width="12" stroke-linecap="round"/>`,{s0:.5})+kin('বিরোধ এখানেই',620,880,30,C.redN,t,T(18,'কারাগারের',1),{font:'SA',w:300,align:'center'})
 +kin('বাঁচার রাস্তা বন্ধ',620,840,34,'#8d9099',t,T(18,'বাঁচার'),{font:'SA',w:300,align:'center'})
 +(t>=ta?div(0,0,1080,1350,`background:${C.char};opacity:${E(t,ta,.4)*.85}`)+kin('একশ বছর পরও',L,420,90,'#d9d6cf',t,T(19,'একশ'),{w:900,align:'center'})+kin('এই সহজ পার্থক্যটা মানতে পারি না।',L,560,46,'#8d9099',t,T(19,'সহজ'),{w:900,align:'center',font:'SA'}):'')});

/* ───────── ACT 5 · একটা জীবন (warm paper + gold) ───────── */
S(T(20,'রোকেয়ার'),T(20,'১৮৯৮'),t=>{const t0=T(20,'রোকেয়ার'),t80=T(20,'১৮৮০'),tp=T(20,'পায়রাবন্দের'),t5=T(20,'পাঁচ'),tb=T(20,'ভাই'),tl=T(20,'লুকায়ে');
 if(t<tb) return kin('ড্রইংরুমের তত্ত্ব না',L,236,40,C.muteP,t,T(20,'ড্রইংরুমের'),{font:'SA',out:t80-.2})
  +photo(P+'payra1.jpg',330,262,610,420,t,tp-.4,{rot:2.5,filter:WARM})
  +photo(P+'rokeya.jpg',L,236,330,450,t,t80-.3,{rot:-3.5,filter:WARM})
  +src('পায়রাবন্দে পৈতৃক বাড়ির ধ্বংসাবশেষ',480,700,t,tp-.4,{color:C.muteP,size:19})
  +div(L,752,900,5,`background:${C.ink};${ent(t,t80)}`)
  +kin('১৮৮০',L,776,150,C.ink,t,t80)+div(L,930,250,8,`background:${C.gold};${ent(t,t80+.2)}`)
  +kin('পায়রাবন্দ, রংপুর',470,790,62,C.ink,t,tp)
  +stamp('বাংলা-ইংরেজি শেখা নিষেধ',420,560,44,t,T(20,'নিষেধ।'),{rot:-6,color:C.redP})
  +kin('জমিদার বাড়ি · পাঁচ বছর বয়স থেকে পর্দা',472,880,28,C.muteP,t,t5,{font:'SA'});
 const fl=Math.sin(t*13)*.5+Math.sin(t*7.3)*.5;
 return div(0,0,1080,1350,`background:radial-gradient(circle at 50% 55%, rgba(240,192,96,${(.32+.04*fl).toFixed(3)}),rgba(13,23,48,.0) 46%),${C.ink}`)
  +svgEl(480,560,110,190,t,tb-.3,SIL.candle(C.paper2,fl))
  +svgEl(250,520,150,280,t,tb,SIL.woman('#3b3526'),{vb:'-10 0 120 200'})+svgEl(700,520,150,280,t,T(20,'বোন'),SIL.woman('#3b3526'),{vb:'-10 0 120 200'})
  +label('ভাই ইব্রাহিম সাবের',200,840,t,tb,{bg:C.gold,color:C.ink,size:28})
  +label('বোন করিমুন্নেসা',650,840,t,T(20,'বোন'),{bg:C.gold,color:C.ink,size:28})
  +kin('লুকায়ে পড়াশোনা',L,260,84,C.gold,t,tl,{w:900,align:'center'})});

S(T(20,'১৮৯৮'),T(20,'শ্বশুরবাড়ির'),t=>{const t98=T(20,'১৮৯৮'),ts=T(20,'সাখাওয়াত'),t05=T(20,'১৯০৫'),t09=T(20,'১৯০৯'),t5=T(20,'৫',1);
 return photo(P+'rokeya_sakhawat.jpg',L,250,330,400,t,t98,{rot:-2,filter:WARM,pos:'50% 30%'})
 +kin('১৮৯৮',420,250,96,C.ink,t,t98)+kin('বিয়ে',420,350,52,C.ink,t,T(20,'বিয়ে'))
 +label('স্ত্রীর পড়াশোনায় উৎসাহ দিতেন',420,500,t,T(20,'উৎসাহ'),{bg:C.redP,size:28,out:t05-.15})
 +(t>=t05&&t<t09?stamp('মুগ্ধ',800,690,44,t,T(20,'মুগ্ধ'),{rot:-8,color:C.redP}):'')
 +kin('১০,০০০ টাকা',560,704,64,C.redP,t,T(20,'হাজার'),{out:t5-.2})+kin('মেয়েদের স্কুলের জন্য রেখে যান',560,664,28,C.muteP,t,T(20,'হাজার'),{font:'SA',out:t5-.2})
 +label('সাখাওয়াত হোসেন · ডেপুটি ম্যাজিস্ট্রেট, ভাগলপুর',420,430,t,ts,{bg:C.ink,color:C.paper,size:25})
 +src('রোকেয়া ও সাখাওয়াত হোসেন',L,664,t,t98,{color:C.muteP,size:19})
 +(t>=t05&&t<t09?panel(540,500,410,160,t,t05,{bg:C.ink,seed:101,amp:.4,inner:`<div style="padding:22px 26px 6px;font:700 32px 'Courier New',monospace;color:${C.gold};white-space:nowrap">Sultana's Dream</div><div style="padding:0 26px;font:400 34px LP;color:${C.paper}">১৯০৫</div>`}):'')
 +(t>=t09?kin('১৯০৯',560,500,90,C.ink,t,t09)+kin('স্বামীর মৃত্যু',560,600,40,C.muteP,t,T(20,'মারা'),{font:'SA'}):'')
 +kin('পাঁচ মাস পর, ভাগলপুরে স্কুল',L,694,40,C.ink,t,T(20,'পাঁচ',1),{font:'SA'})
 +[0,1,2,3,4].map(i=>svgEl(L+i*136,790,120,150,t,t5+i*.13,SIL.student(C.ink,C.warm),{dy:-30,s0:.7})
   +kin('০১২৩৪৫'[i+1],L+48+i*136,748,34,C.gold,t,t5+i*.13,{})).join('')
 +kin('জন ছাত্রী',L+700,846,56,C.ink,t,T(20,'ছাত্রী'),{})+kin('৫',L+700,722,96,C.redP,t,t5+.55,{})});

S(T(20,'শ্বশুরবাড়ির'),T(21,'৯'),t=>{const t0=T(20,'শ্বশুরবাড়ির'),t11=T(20,'১৯১১'),tz=T(20,'শূন্য'),tsm=T(20,'সাখাওয়াত',2),t21=T(20,'একুশ'),tg=T(20,'‘ধর্মছাড়া’');
 const yr=Math.round(lerp(1911,1932,E(t,t21,1.3,eIO))).toString().replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
 if(t<tsm) return (()=>{const tb=T(20,'ভাগলপুর',2),k=E(t,t11,1.4,eIO);const P0=[150,80],P1=[760,250];
   const path=`M${P0[0]} ${P0[1]} Q 520 20 ${P1[0]} ${P1[1]}`;const bx=(1-k)*(1-k)*P0[0]+2*(1-k)*k*520+k*k*P1[0],by=(1-k)*(1-k)*P0[1]+2*(1-k)*k*20+k*k*P1[1];
   return svgEl(L,470,900,320,t,tb,`<path d="${path}" fill="none" stroke="${C.muteP}" stroke-width="5" stroke-dasharray="16 12"/>`
    +`<path d="${path}" fill="none" stroke="${C.redP}" stroke-width="7" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-k).toFixed(3)}"/>`
    +`<circle cx="${P0[0]}" cy="${P0[1]}" r="16" fill="${C.ink}"/><text x="${P0[0]-60}" y="${P0[1]+64}" font-family="LP" font-size="44" fill="${C.ink}">ভাগলপুর</text>`
    +(t>=t11?`<circle cx="${P1[0]}" cy="${P1[1]}" r="${(16*E(t,t11+1.2,.3,eBack)).toFixed(1)}" fill="${C.redP}"/><text x="${P1[0]-90}" y="${P1[1]+64}" font-family="LP" font-size="44" fill="${C.ink}" opacity="${E(t,t11+1.2,.3)}">কলকাতা</text><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="11" fill="${C.redP}"/>`:''))})()
  +kin('ভাগলপুর ছাড়তে হয়',L,260,56,C.ink,t,T(20,'ভাগলপুর',2))+kin('শ্বশুরবাড়ির সম্পত্তি নিয়ে গণ্ডগোল',L,260,40,C.muteP,t,t0,{font:'SA',out:T(20,'ভাগলপুর',2)-.1})
  +kin('১৯১১ · কলকাতা',L,360,80,C.ink,t,t11)
  +kin('আবার শূন্য থেকে',L,820,90,C.ink,t,tz,{w:900,align:'center'});
 return photo(P+'sakhawat_school.jpg',L,246,900,420,t,tsm,{rot:-1,filter:WARM})
  +label('সাখাওয়াত মেমোরিয়াল গার্লস স্কুল, কলকাতা',L,690,t,tsm+.3,{bg:C.ink,color:C.gold,size:32,font:'LP',pad:'10px 20px 4px'})
  +src('বর্তমান ভবন',L,750,t,tsm+.3,{color:C.muteP,size:19})
  +(t>=t21?kin(yr,L,800,110,C.ink,t,t21,{pop:false})+kin('একুশ বছর',L+320,840,56,C.ink,t,t21):'')
  +(t>=t21?label('নিজের সবটুকু ঢেলে',L,930,t,T(20,'সবটুকু'),{bg:C.ink,color:C.paper,size:28}):'')
  +stamp('‘ধর্মছাড়া’',600,820,64,t,tg,{rot:-6,color:C.redP})});

/* KEY MOMENT: the unfinished sentence. Freeze handled in renderAt(). */
S(T(21,'৯'),T(21,'কবর'),t=>{const t0=T(21,'৯'),tn=T(21,'‘নারীর'),ta=T(21,'অসমাপ্ত');
 const LINE='নারীর অধিকার বিষয়ে আমি যাহা বলিতে চাই, তাহা এই যে';
 const n=Math.floor(clamp((t-tn-.4)/(ta+.15-tn-.4))*LINE.length);
 const pen=lerp(120,120+30*n/1.2,1);
 return kin('৯ ডিসেম্বর ১৯৩২',L,236,74,C.ink,t,t0)
 +kin('কলকাতা',L,330,38,C.muteP,t,T(21,'কলকাতার'),{font:'SA'})
 +panel(L+20,420,860,420,t,T(21,'আগের'),{bg:'#fbf4e2',seed:111,amp:.4,rot:-.6,inner:`<div style="padding:34px 40px"><div style="font:400 46px LP;color:${C.ink}">নারীর অধিকার</div><div style="margin-top:22px;font:400 30px SA;line-height:1.7;color:${C.ink}">${LINE.slice(0,n)}</div><div style="font:400 18px SA;color:${C.muteP};margin-top:40px">প্রতীকী পাঠ · আসল শেষ লাইন নয়</div></div>`})
 +(t>=tn?svgEl(Math.min(110+n*21.5,860),500+Math.floor(n/34)*50,40,190,t,tn,SIL.pen(C.ink),{dy:0}):'')
 +kin('অসমাপ্ত',L,880,96,C.ink,t,ta,{w:900,align:'center'})});

S(T(21,'কবর'),T(22,'প্রয়াত'),t=>{const t0=T(21,'কবর'),tp=T(21,'দেশভাগের'),ta=T(21,'অমলেন্দু'),th=T(21,'হারানো'),t97=T(21,'১৯৯৭');
 if(t<ta) return kin('পানিহাটি, সোদপুর',L,236,70,C.ink,t,t0)+kin('কলকাতার কাছে',L,320,38,C.muteP,t,T(21,'কলকাতার',1),{font:'SA'})
  +svgEl(L,420,900,420,t,tp,`<path d="M120 0 C200 120 120 220 260 300 C380 380 330 420 460 420" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="18 12"/><text x="300" y="200" font-family="LP" font-size="54" fill="${C.ink}">দেশভাগ, ১৯৪৭</text><text x="40" y="380" font-family="SA" font-size="30" fill="${C.muteP}">ভারত</text><text x="620" y="120" font-family="SA" font-size="30" fill="${C.muteP}">পূর্ব পাকিস্তান</text>`)
  +kin('দশকের পর দশক, কবরের খোঁজ নাই',L,880,42,C.ink,t,T(21,'দশকের'),{font:'SA'})+stamp('কবর কোথায়?',600,700,50,t,T(21,'খোঁজই'),{rot:-6,color:C.redP});
 return photo(P+'tomb.jpg',L,246,900,520,t,ta-.2,{rot:-.8,filter:WARM})
  +label('ইতিহাসবিদ অমলেন্দু দে খুঁজে বের করেন',L,780,t,ta,{bg:C.ink,color:C.paper,size:28})
  +kin('হারানো কবর',L,836,64,C.ink,t,th)
  +stamp('৯ ডিসেম্বর ১৯৯৭',540,850,48,t,t97,{color:C.redP,rot:-4})+label('স্মৃতিফলক বসানো হয়',600,930,t,T(21,'স্মৃতিফলক'),{bg:C.ink,color:C.paper,size:26})
  +src('পানিহাটি বালিকা বিদ্যালয় প্রাঙ্গণে কবর ও স্মৃতিফলক',L,944,t,ta,{color:C.muteP,size:19})});

/* ───────── ACT 6 · আয়না (navy → paper + gold) ───────── */
S(T(22,'প্রয়াত'),T(24,'আসলে'),t=>{const t0=T(22,'প্রয়াত'),ta=T(22,'হুমায়ুন'),tt=T(22,'আর'),t3=T(23,'তিনজন');
 const crops=[['50% 20%','সংস্কারক',t0+.2,'hannan.jpg','শাহ আবদুল হান্নান'],['50% 45%','বিদ্রোহী',ta,'azad.jpg','হুমায়ুন আজাদ'],['50% 80%','মুরতাদ',tt,null,'রাবির শিক্ষক']];
 return crops.map(([pos,w,tc,ph,nm],i)=>{const x=L+i*305;
   return photo(P+'rokeya.jpg',x,470,280,330,t,tc,{rot:[-2,1.5,-1][i],filter:COLD,pos,pad:10})
   +(ph?photo(P+ph,x+10,250,110,130,t,tc,{pad:5,filter:COLD}):clip(N+'bdn_head.jpg',x,262,280,t,tc,{seed:121,pad:6}))
   +(ph?src(nm,x+132,296,t,tc,{color:C.mute,size:22,w:150}):'')
   +kin(w,x,820,56,i==2?C.redN:C.paper,t,T(22,w==='সংস্কারক'?'সংস্কারক':w==='বিদ্রোহী'?'বিদ্রোহী':'মুরতাদ'),{w:280,align:'center'})}).join('')
 +(t>=t3?div(0,0,1080,1350,`background:${C.navy};opacity:${E(t,t3,.3)*.72}`)+kin('তিনজন মানুষ,',L,420,70,C.paper,t,t3,{w:900,align:'center'})+kin('তিনটা আলাদা রোকেয়া',L,520,96,C.gold,t,T(23,'তিনটা'),{w:900,align:'center'}):'')});

S(T(24,'আসলে'),T(25,'তাই'),t=>{const t0=T(24,'আসলে'),tu=T(24,'আমাদের।'),tp=T(24,'প্যাকেজ'),tf=T(24,'ফেরেশতা'),ts=T(24,'শয়তান'),tc=T(24,'চব্বিশ'),tb=T(24,'রেডিমেড');
 const turn=E(t,T(24,'সমস্যাটা',1)-.2,.9,eIO);
 if(t<tp) return div(lerp(300,L,turn),lerp(420,240,turn),lerp(480,900,turn),lerp(360,740,turn),`border:8px solid ${C.red};transform:perspective(900px) rotateY(${lerp(55,0,turn)}deg)`)
  +kin('সমস্যাটা রোকেয়ার না',L,460,64,C.muteP,t,T(24,'সমস্যাটা'),{w:900,align:'center',out:T(24,'সমস্যাটা',1)})
  +kin('সমস্যাটা',L,470,70,C.ink,t,T(24,'সমস্যাটা',1),{w:900,align:'center'})
  +kin('আমাদের',L,560,170,C.redP,t,tu,{w:900,align:'center'})
  +kin('কমপ্লেক্স মানুষ হজম করতে পারি না',L,860,40,C.muteP,t,T(24,'কমপ্লেক্স'),{w:900,align:'center',font:'SA'});
 const traits=[['২৪-এ লেখা লাইন, ২৫-এ নিজেই কাটা',tc],['সারা জীবন বোরকা',T(24,'সারা')],['হাদিস দিয়া পুরুষতন্ত্রকে ঘুষি',T(24,'হাদিস')],['ইসলামের নামে সংগঠন',T(24,'ইসলামের')]];
 const bounce=t>=tb?Math.abs(Math.sin((t-tb)*7))*40*(1-E(t,tb,1.2)):0;
 return svgEl(80,560,260,220,t,tf-.5,SIL.box(C.ink,0))+kin('ফেরেশতা',80,800,46,C.ink,t,tf,{w:260,align:'center'})
  +svgEl(690,560,260,220,t,ts-.5,SIL.box(C.ink,0))+kin('শয়তান',690,800,46,C.ink,t,ts,{w:260,align:'center'})
  +kin('সহজ প্যাকেজ',L,236,56,C.ink,t,tp)
  +photo(P+'rokeya.jpg',410,400-bounce,250,320,t,tc-.4,{rot:-3,filter:OLD,pad:10})
  +traits.map(([s,tt],i)=>label(s,i%2?560:L,320+i*0,t,tt,{bg:C.ink,color:C.paper,size:26,out:traits[i+1]?traits[i+1][1]-.05:null})).join('')
  +kin('কোনো রেডিমেড বাক্সে ফিট করে না',L,880,46,C.redP,t,tb,{w:900,align:'center'})});

S(T(25,'তাই'),T(26,'আমরা'),t=>{const t0=T(25,'তাই'),tu=T(25,'বিশ্ববিদ্যালয়'),th=T(25,'হল'),tp=T(25,'পদক'),tc=T(25,'কপি'),tk=T(25,'কাফিরও');
 const n=t>=tc?Math.min(4,1+Math.floor((t-tc)/.28)):0;
 return kin('সহজ রাস্তা',L,236,60,C.ink,t,T(25,'সহজ'))
 +photo(P+'bru.jpg',L,330,430,260,t,tu,{rot:-2,filter:OLD})+label('বেগম রোকেয়া বিশ্ববিদ্যালয়, রংপুর',L,600,t,tu,{bg:C.ink,color:C.paper,size:22})
 +photo(P+'rokeya_hall.jpg',530,330,430,260,t,th,{rot:2,filter:OLD})+label('রোকেয়া হল, ঢাবি',530,600,t,th,{bg:C.ink,color:C.paper,size:22})
 +(t<tc?photo(N+'dsb_photo.jpg',260,660,560,300,t,tp,{rot:-1,filter:OLD})+medal(840,680,t,tp):'')
 +(t>=tc?[...Array(n)].map((_,i)=>clip(N+'bdn_head.jpg',140+i*36,660+i*40,620,t,tc+i*.28,{seed:131+i,pad:6,dy:0})).join('')
   +kin('Ctrl+C  Ctrl+V',600,620,30,C.muteP,t,tc,{font:'"Courier New",monospace'}):'')
 +stamp('কাফিরও',600,860,80,t,tk,{color:C.redP,rot:-7})});

/* final: sudden silence, the black paint becomes ink, the book opens */
S(T(26,'আমরা'),BLACK[0],t=>{const tp=T(26,'পদক'),tf=T(26,'ফতোয়া'),tk=T(26,'কালো'),tb=T(26,'বইগুলা'),tr=T(26,'পড়ার');
 const drip=E(t,tk+.6,2.2,eIO),open=E(t,tr,.7,eIO);
 return kin('পদক দিতে জানি',L,240,64,C.ink,t,tp)
 +kin('ফতোয়া দিতে জানি',L,330,64,C.ink,t,tf)
 +kin('দেয়ালে কালো রঙ মারতে জানি',L,420,64,C.ink,t,tk)
 +(t>=tk?photo(N+'mural_photo.jpg',300,520,480,270,t,tk,{rot:1,pad:8,out:tb-.1})+(t<tb?div(470,640+drip*140,120,30+drip*260,`background:#0b0b0b;border-radius:0 0 60px 60px;opacity:${drip}`):''):'')
 +(t>=tb?svgEl(300,560,480,280,t,tb,`<path d="M240 30 Q130 8 14 24 V250 Q130 236 240 262Z" fill="${C.paper2}" stroke="${C.ink}" stroke-width="4"/>`
   +[0,1,2,3,4,5].map(i=>`<path d="M40 ${70+i*30} Q130 ${58+i*30} 215 ${74+i*30}" stroke="${C.muteP}" stroke-width="3" fill="none" opacity="${open}"/>`).join('')
   +`<path d="M240 30 Q350 8 466 24 V250 Q350 236 240 262Z" fill="${C.paper2}" stroke="${C.ink}" stroke-width="4"/>`
   +`<g transform="translate(240,0) scale(${(1-2*open).toFixed(3)},1)"><path d="M0 26 Q112 4 230 20 V254 Q112 240 0 266Z" fill="${open<.5?C.ink:C.paper2}" stroke="${C.ink}" stroke-width="4"/></g>`,{dy:30}):'')
 +kin('পড়ার সময় হয় না',L,880,90,C.redP,t,tr,{w:900,align:'center'})});

/* black, then end card; last 0.6 s returns to the opening frame for the loop */
S(BLACK[0],BLACK[1],t=>'');
S(BLACK[1],END,t=>{const t0=BLACK[1];
 return kin('শেষ কবে রোকেয়ার',L,470,74,C.paper,t,t0+.2,{w:900,align:'center'})
 +kin('একটা বই খুলেছেন?',L,560,90,C.gold,t,t0+.5,{w:900,align:'center'})
 +div(L+300,690,300,6,`background:${C.red};${ent(t,t0+.8)}`)
 +kin('সোহানুর রহমান',L,740,48,C.paper,t,t0+1,{w:900,align:'center'})});
const DARK=[[T(20,'ভাই')-.3,T(20,'১৮৯৮')]];
for(const A0 of ACTS.slice(1)){let best=null;for(const s of SC)if(Math.abs(s.a-A0.a)<1&&(best==null||Math.abs(s.a-A0.a)<Math.abs(best-A0.a)))best=s.a;if(best!=null)A0.a=best}
