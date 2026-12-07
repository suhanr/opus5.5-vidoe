/* Character kit: realistic flat-vector busts and hands.
   bust(defs,{x,y,s,turn,age,sex,head,beard,skin,skinSh,skinHi,hair,cloth,clothSh,border,eyes,light,blur,mood})
   local units: head centre (0,0); chin ≈ +150; crown ≈ -140 */
(function(){
let U=0;const id=p=>p+'_'+(U++);
const LG=(d,st,x1=0,y1=0,x2=1,y2=0)=>{const i=id('lg');d.push(`<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);return `url(#${i})`};
const RG=(d,st,cx=.5,cy=.5,r=.5,fx,fy)=>{const i=id('rg');d.push(`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}"${fx!=null?` fx="${fx}" fy="${fy}"`:''}>${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);return `url(#${i})`};
const blurF=(d,sd)=>{const i=id('bl');d.push(`<filter id="${i}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${sd}"/></filter>`);return `filter="url(#${i})"`};

function bust(d,o){
 const t=o.turn||0, L=o.light||1, sk=o.skin||'#b47a54', skS=o.skinSh||'#6a3b26', skH=o.skinHi||'#dca07a';
 const old=o.age==='old', fem=o.sex==='f';
 const X=v=>v+t*22; // feature shift for 3/4 turn
 const ew=(side)=>1-(side*t>0?0:Math.abs(t)*.35); // far eye narrower
 let g='';
 /* ---- torso / clothes ---- */
 const cl=o.cloth||'#d9cfbd', clS=o.clothSh||'#5a544a';
 const clF=LG(d,L>0?[[0,clS],[.6,cl],[1,cl]]:[[0,cl],[.4,cl],[1,clS]]);
 if(!fem){
  g+=`<path d="M-300 520 Q-300 300 -230 262 Q-140 222 -66 206 L66 206 Q140 222 230 262 Q300 300 300 520Z" fill="${clF}"/>`;
  // placket, collar band, folds
  g+=`<path d="M${X(-58)} 206 Q${X(0)} 236 ${X(58)} 206 L${X(54)} 192 Q${X(0)} 220 ${X(-54)} 192Z" fill="${cl}"/><path d="M${X(-58)} 206 Q${X(0)} 236 ${X(58)} 206" stroke="${clS}" stroke-opacity=".5" stroke-width="3" fill="none"/>`;
  g+=`<path d="M${X(0)} 230 L${X(4)} 400" stroke="${clS}" stroke-opacity=".45" stroke-width="4"/>${[268,312,356].map(v=>`<circle cx="${X(2)}" cy="${v}" r="5" fill="${clS}" opacity=".6"/>`).join('')}`;
  g+=`<path d="M-170 290 Q-150 380 -180 520 M150 300 Q170 400 150 520 M-230 300 Q-210 340 -236 420" stroke="${clS}" stroke-opacity=".28" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  if(o.gamcha)g+=`<path d="M60 206 Q150 214 236 262 Q250 290 222 380 L160 520 L112 520 L176 360 Q190 300 120 250 Q80 230 40 226Z" fill="${o.gamcha}"/><g stroke="#f2e6d0" stroke-opacity=".45" stroke-width="5">${[0,1,2,3,4].map(i=>`<line x1="${150+i*12}" y1="${300+i*40}" x2="${200+i*8}" y2="${296+i*40}"/>`).join('')}</g>`;
 } else {
  // blouse + sari anchal over shoulder
  g+=`<path d="M-290 520 Q-290 310 -220 270 Q-140 232 -66 214 L66 214 Q140 232 220 270 Q290 310 290 520Z" fill="${clF}"/>`;
  g+=`<path d="M-290 520 Q-260 380 -120 300 Q20 230 200 250 L250 300 Q100 300 -20 380 Q-120 450 -160 520Z" fill="${LG(d,[[0,cl],[1,clS]])}" opacity=".95"/>`;
  if(o.border)g+=`<path d="M-160 520 Q-120 450 -20 380 Q100 300 250 300" stroke="${o.border}" stroke-width="16" fill="none"/>`;
 }
 /* ---- neck ---- */
 const nw=fem?44:56;g+=`<path d="M${X(-nw)} 100 Q${X(-nw-4)} 170 ${X(-nw-12)} 214 Q${X(0)} 240 ${X(nw+12)} 214 Q${X(nw+4)} 170 ${X(nw)} 100Z" fill="${LG(d,[[0,skS],[.6,sk],[1,sk]])}"/>`;
 g+=`<path d="M${X(-60)} 120 Q${X(0)} 170 ${X(60)} 120 L${X(60)} 100 L${X(-60)} 100Z" fill="${skS}" opacity=".55"/>`; // under-chin shadow
 /* ---- ears ---- */
 if(!fem||o.head==='none'){
  for(const s of [-1,1]){const ex=s*(98+(s*t>0?-8:4)*Math.abs(t));
   g+=`<path d="M${ex} -18 Q${ex+s*22} -26 ${ex+s*20} 12 Q${ex+s*18} 46 ${ex+s*2} 52 Z" fill="${s*L>0?sk:skS}"/><path d="M${ex+s*4} -6 Q${ex+s*14} 10 ${ex+s*6} 36" stroke="${skS}" stroke-width="3" fill="none" opacity=".7"/>`;}
 }
 /* ---- head shape ---- */
 const head=`M${X(-4)} -142 Q${-96} -140 ${-102+t*6} -40 Q${-106+t*6} 30 ${-90+t*10} 70 Q${X(-60)} 136 ${X(0)} 152 Q${X(60)} 136 ${92+t*10} 70 Q${106+t*6} 30 ${102+t*6} -40 Q${96} -140 ${X(4)} -142Z`;
 const hid=id('head');d.push(`<clipPath id="${hid}"><path d="${head}"/></clipPath>`);
 g+=`<path d="${head}" fill="${sk}"/>`;
 let f='';
 // form shading: shadow side + cheek planes + temple
 f+=`<rect x="-140" y="-160" width="280" height="330" fill="${LG(d,L>0?[[0,skS,.95],[.42,skS,.25],[.62,sk,0],[1,skH,.35]]:[[0,skH,.35],[.38,sk,0],[.58,skS,.25],[1,skS,.95]])}"/>`;
 f+=`<ellipse cx="${X(-L*48)}" cy="62" rx="40" ry="52" fill="${skS}" opacity=".18"/>`;
 f+=`<ellipse cx="${X(L*56)}" cy="30" rx="34" ry="26" fill="${skH}" opacity=".35"/>`;
 f+=`<ellipse cx="${X(0)}" cy="-92" rx="70" ry="30" fill="${skH}" opacity=".22"/>`;
 // eye sockets
 for(const s of [-1,1])f+=`<ellipse cx="${X(s*44)}" cy="-6" rx="${36*ew(s)}" ry="22" fill="${skS}" opacity=".32"/>`;
 // nose shadow plane
 f+=`<path d="M${X(-6*L)} -30 Q${X(-14*L)} 20 ${X(-24*L)} 52 Q${X(-6*L)} 64 ${X(10*L)} 60 Q${X(-2*L)} 30 ${X(4*L)} -30Z" fill="${skS}" opacity=".45"/>`;
 // under-lip / chin
 f+=`<ellipse cx="${X(0)}" cy="114" rx="22" ry="8" fill="${skS}" opacity=".35"/><ellipse cx="${X(4*L)}" cy="134" rx="30" ry="12" fill="${skH}" opacity=".25"/>`;
 if(old){ // wrinkles
  f+=`<g fill="none" stroke="${skS}" stroke-width="2.6" stroke-linecap="round" opacity=".55">
   <path d="M${X(-50)} -74 Q${X(0)} -82 ${X(50)} -74"/><path d="M${X(-40)} -62 Q${X(0)} -68 ${X(42)} -62"/>
   <path d="M${X(-26)} 46 Q${X(-46)} 78 ${X(-40)} 104"/><path d="M${X(28)} 46 Q${X(48)} 78 ${X(42)} 104"/>
   <path d="M${X(-78)} -4 l-12 -6 M${X(-78)} 4 l-14 2 M${X(78)} -4 l12 -6 M${X(78)} 4 l14 2"/>
   <path d="M${X(-58)} 18 Q${X(-44)} 26 ${X(-30)} 20 M${X(58)} 18 Q${X(44)} 26 ${X(30)} 20"/></g>`;
 }
 g+=`<g clip-path="url(#${hid})">${f}</g>`;
 /* ---- eyes ---- */
 const eyes=o.eyes||'open';
 for(const s of [-1,1]){
  const cx=X(s*44), cy=-4, w=26*ew(s);
  if(eyes==='closed'||eyes==='down'){
   g+=`<path d="M${cx-w} ${cy} Q${cx} ${cy+(eyes==='down'?9:7)} ${cx+w} ${cy}" stroke="#2a1810" stroke-width="4" fill="none" stroke-linecap="round"/>`;
   g+=`<path d="M${cx-w+4} ${cy-10} Q${cx} ${cy-14} ${cx+w-2} ${cy-8}" stroke="${skS}" stroke-width="3" fill="none" opacity=".6"/>`;
  } else {
   const eye=`M${cx-w} ${cy} Q${cx-w*.3} ${cy-11} ${cx+w*.4} ${cy-9} Q${cx+w*.85} ${cy-6} ${cx+w} ${cy+1} Q${cx+w*.3} ${cy+8} ${cx-w*.4} ${cy+6} Q${cx-w*.85} ${cy+4} ${cx-w} ${cy}Z`;
   const ei=id('eye');d.push(`<clipPath id="${ei}"><path d="${eye}"/></clipPath>`);
   const gx=(o.gaze||0)*8+t*6;
   g+=`<path d="${eye}" fill="#efe6da"/><g clip-path="url(#${ei})"><circle cx="${cx+gx}" cy="${cy+2}" r="9.5" fill="${RG(d,[[0,'#1a0f0a'],[.55,'#3b2416'],[1,'#120a06']])}"/><circle cx="${cx+gx}" cy="${cy+2}" r="4.2" fill="#070403"/><circle cx="${cx+gx+L*4}" cy="${cy-3}" r="2.6" fill="#fff" opacity=".9"/><rect x="${cx-w}" y="${cy-13}" width="${2*w}" height="8" fill="#1d110b" opacity=".45"/></g>`;
   g+=`<path d="M${cx-w-2} ${cy+1} Q${cx-w*.3} ${cy-12} ${cx+w*.4} ${cy-10} Q${cx+w*.85} ${cy-7} ${cx+w+2} ${cy+2}" stroke="#1d110b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
   g+=`<path d="M${cx-w*.6} ${cy-17} Q${cx} ${cy-22} ${cx+w*.7} ${cy-16}" stroke="${skS}" stroke-width="2.5" fill="none" opacity=".7"/>`; // lid crease
   if(old)g+=`<path d="M${cx-w*.6} ${cy+12} Q${cx} ${cy+20} ${cx+w*.6} ${cy+12}" stroke="${skS}" stroke-width="2.5" fill="none" opacity=".55"/>`;
  }
  // brows
  const by=-40+(o.mood==='worry'?(s===1?-4:-4):0), bt=o.mood==='worry'?6:0;
  g+=`<path d="M${cx-w-4} ${by+6+(s<0?bt:0)} Q${cx-w*.2} ${by-6} ${cx+w+6} ${by+2+(s>0?bt:0)} Q${cx} ${by+2} ${cx-w-4} ${by+10+(s<0?bt:0)}Z" fill="${old?'#cfc7ba':'#1b120c'}" opacity="${old?.9:.92}"/>`;
 }
 /* ---- nose ---- */
 g+=`<path d="M${X(-16)} 52 Q${X(-24)} 62 ${X(-14)} 66 Q${X(0)} 70 ${X(14)} 66 Q${X(24)} 62 ${X(16)} 52" stroke="${skS}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
 g+=`<ellipse cx="${X(-9)}" cy="62" rx="5" ry="3" fill="#2a160d" opacity=".7"/><ellipse cx="${X(9)}" cy="62" rx="5" ry="3" fill="#2a160d" opacity=".7"/>`;
 g+=`<ellipse cx="${X(4*L)}" cy="50" rx="7" ry="5" fill="${skH}" opacity=".55"/>`;
 g+=`<path d="M${X(L*10)} -24 Q${X(L*12)} 10 ${X(L*8)} 40" stroke="${skH}" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/>`;
 /* ---- mouth ---- */
 const my=94, sm=o.mood==='smile'?5:o.mood==='sad'?-4:0;
 g+=`<path d="M${X(-28)} ${my} Q${X(-12)} ${my-9} ${X(0)} ${my-5} Q${X(12)} ${my-9} ${X(28)} ${my} Q${X(0)} ${my+3+sm} ${X(-28)} ${my}Z" fill="${fem?'#8a3f36':'#7a4030'}" opacity=".9"/>`;
 g+=`<path d="M${X(-28)} ${my} Q${X(0)} ${my+4+sm} ${X(28)} ${my}" stroke="#3a1810" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M${X(-22)} ${my+3} Q${X(0)} ${my+20} ${X(22)} ${my+3} Q${X(0)} ${my+8+sm} ${X(-22)} ${my+3}Z" fill="${fem?'#a35248':'#93533f'}" opacity=".8"/>`;
 g+=`<ellipse cx="${X(4*L)}" cy="${my+12}" rx="9" ry="3" fill="#fff" opacity=".18"/>`;
 g+=`<path d="M${X(-5)} 70 L${X(-4)} ${my-6} M${X(5)} 70 L${X(4)} ${my-6}" stroke="${skS}" stroke-width="2" opacity=".35"/>`;
 /* ---- beard / moustache ---- */
 if(o.beard){
  const bc=old?'#e6e0d6':'#1a120c', bs=old?'#a9a196':'#000';
  g+=`<path d="M${-92+t*10} 40 Q${X(-80)} 120 ${X(-40)} 176 Q${X(0)} 214 ${X(40)} 176 Q${X(80)} 120 ${88+t*10} 40 Q${X(70)} 90 ${X(34)} 108 Q${X(0)} 120 ${X(-34)} 108 Q${X(-70)} 90 ${-92+t*10} 40Z" fill="${bc}"/>`;
  g+=`<path d="M${X(-4)} 74 Q${X(-24)} 70 ${X(-40)} 84 Q${X(-46)} 98 ${X(-38)} 104 Q${X(-30)} 90 ${X(-6)} 86Z M${X(4)} 74 Q${X(24)} 70 ${X(40)} 84 Q${X(46)} 98 ${X(38)} 104 Q${X(30)} 90 ${X(6)} 86Z" fill="${bc}"/><path d="M${X(-36)} 92 Q${X(-20)} 84 ${X(-6)} 84 M${X(36)} 92 Q${X(20)} 84 ${X(6)} 84" stroke="${bs}" stroke-width="2" opacity=".5" fill="none"/>`;
  g+=`<g stroke="${bs}" stroke-width="2" opacity=".55" fill="none">${[...Array(16)].map((_,i)=>{const a=-70+i*9.3;return `<path d="M${X(a)} ${110+Math.abs(a)*.2} q${a*.05} 30 ${a*.1} ${54-Math.abs(a)*.4}"/>`}).join('')}</g>`;
  g+=`<path d="M${X(-18)} 128 Q${X(0)} 134 ${X(18)} 128" stroke="${bs}" stroke-width="3" fill="none" opacity=".6"/>`;
 }
 /* ---- hair / headwear ---- */
 if(o.head==='tupi'){
  g+=`<path d="M${-98+t*6} -58 Q${-96} -150 ${X(0)} -154 Q${96} -150 ${98+t*6} -58 Q${X(0)} -78 ${-98+t*6} -58Z" fill="${LG(d,[[0,'#cfc8b8'],[.6,'#f4efe4'],[1,'#fffaf0']])}"/>`;
  g+=`<g stroke="#b5ad9c" stroke-width="2.2" opacity=".75" fill="none">${[...Array(9)].map((_,i)=>{const a=-80+i*20;return `<path d="M${X(a)} ${-70+Math.abs(a)*.12} Q${X(a*.95)} -110 ${X(a*.7)} -146"/>`}).join('')}<path d="M${-98+t*6} -64 Q${X(0)} -86 ${98+t*6} -64"/></g>`;
  if(old)g+=`<path d="M${-100+t*6} -50 Q${-104+t*6} -10 ${-96+t*6} 6 M${100+t*6} -50 Q${104+t*6} -10 ${96+t*6} 6" stroke="#ddd6c9" stroke-width="10" fill="none"/>`;
 } else if(o.head==='ghomta'){
  const gc=o.cloth||'#8e2f3a', gS=o.clothSh||'#3a1218';
  // hair parting visible at front, cloth frames the face
  g+=`<path d="M${X(-86)} -60 Q${X(-70)} -124 ${X(0)} -128 Q${X(70)} -124 ${X(86)} -60 Q${X(40)} -96 ${X(4)} -100 Q${X(-40)} -96 ${X(-86)} -60Z" fill="${o.hair||'#17110c'}"/>`;
  g+=`<path d="M${X(2)} -128 L${X(3)} -100" stroke="#b3261e" stroke-width="3" opacity="${o.sindur?1:0}"/>`;
  g+=`<path d="M-150 260 Q-170 120 -128 -10 Q-112 -150 ${X(0)} -176 Q112 -150 128 -10 Q170 120 150 260 L110 250 Q118 120 104 30 Q104 -110 ${X(0)} -122 Q-104 -110 -104 30 Q-118 120 -110 250Z" fill="${LG(d,L>0?[[0,gS],[.5,gc],[1,gc]]:[[0,gc],[.5,gc],[1,gS]])}"/>`;
  if(o.border)g+=`<path d="M-110 250 Q-118 120 -104 30 Q-104 -110 ${X(0)} -122 Q104 -110 104 30 Q118 120 110 250" stroke="${o.border}" stroke-width="12" fill="none"/>`;
  g+=`<path d="M-128 -10 Q-140 100 -146 240 M128 -10 Q144 100 146 240" stroke="#000" stroke-opacity=".18" stroke-width="10" fill="none"/>`;
  if(o.nakful)g+=`<circle cx="${X(-16)}" cy="58" r="3.4" fill="#f2d27a"/>`;
 } else {
  // short hair
  const hc=o.hair||'#15100c';
  g+=`<path d="M${-104+t*6} -18 Q${-114} -120 ${X(-30)} -150 Q${X(30)} -168 ${96} -128 Q${116+t*4} -90 ${104+t*6} -20 Q${96} -76 ${X(60)} -98 Q${X(10)} -120 ${X(-40)} -100 Q${-86} -84 ${-104+t*6} -18Z" fill="${LG(d,[[0,'#0a0807'],[.7,hc],[1,'#3a2a1e']])}"/>`;
  g+=`<g stroke="#4a372a" stroke-width="2" opacity=".5" fill="none">${[...Array(7)].map((_,i)=>`<path d="M${X(-60+i*20)} -112 Q${X(-40+i*22)} -140 ${X(-10+i*24)} -150"/>`).join('')}</g>`;
  if(old)g+=`<path d="M${-104+t*6} -18 Q${-110} -60 ${-96} -88" stroke="#d9d2c4" stroke-width="8" fill="none" opacity=".8"/>`;
 }
 const tr=`translate(${o.x} ${o.y}) scale(${o.s||1})`;
 const bl=o.blur?blurF(d,o.blur):'';
 return `<g transform="${tr}" ${bl} opacity="${o.op??1}">${g}</g>`;
}

/* back of a head + shoulders, lamp on one side */
function backHead(d,o){
 const L=o.lampSide||1, sk=o.skin||'#b47a54', skS=o.skinSh||'#5e3524', lamp=o.lamp||'#ffb24a';
 const shirt=o.shirt||'#5d7487', shS=o.shirtSh||'#1c2834';
 let g='';
 const shF=LG(d,L>0?[[0,shS],[.55,shirt],[1,o.shirtHi||'#b9a58b']]:[[0,o.shirtHi||'#b9a58b'],[.45,shirt],[1,shS]]);
 g+=`<path d="M-360 460 Q-370 190 -262 128 Q-160 74 -74 62 L74 62 Q170 72 260 120 Q350 170 370 320 L390 460Z" fill="${shF}"/>`;
 g+=`<path d="M-140 160 Q-110 280 -130 460 M50 120 Q100 250 84 460 M-250 170 Q-230 260 -260 400" stroke="#000" stroke-opacity=".16" stroke-width="18" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M200 96 Q300 120 340 200" stroke="${lamp}" stroke-opacity=".35" stroke-width="8" fill="none"/>`;
 // collar
 g+=`<path d="M-88 70 Q0 110 92 66 L100 22 Q0 54 -96 24Z" fill="${LG(d,[[0,shS],[1,shirt]])}"/>`;
 // neck
 g+=`<path d="M-64 46 Q-70 -20 -60 -70 L60 -70 Q72 -20 68 46 Q0 68 -64 46Z" fill="${LG(d,L>0?[[0,skS],[.6,sk],[1,'#e2a275']]:[[0,'#e2a275'],[.4,sk],[1,skS]])}"/>`;
 g+=`<path d="M-56 -6 Q-30 10 -6 -2 M10 -4 Q34 12 58 -6" stroke="${skS}" stroke-width="5" fill="none" opacity=".5"/>`;
 // ear lamp side
 const ex=L*106;
 g+=`<path d="M${ex} -170 Q${ex+L*30} -190 ${ex+L*32} -136 Q${ex+L*32} -88 ${ex+L*4} -80Z" fill="${sk}"/><path d="M${ex+L*8} -158 Q${ex+L*22} -134 ${ex+L*10} -98" stroke="${skS}" stroke-width="4" fill="none"/>`;
 g+=`<path d="M${ex+L*30} -160 Q${ex+L*36} -130 ${ex+L*28} -100" stroke="${lamp}" stroke-width="4" fill="none" opacity=".8"/>`;
 // hair: solid mass, soft light, nape hairline
 const hair=`M-118 -160 Q-130 -250 -84 -292 Q-60 -318 -20 -312 Q10 -330 44 -316 Q96 -306 112 -250 Q126 -210 118 -160 Q118 -96 96 -66 Q60 -50 0 -54 Q-60 -50 -96 -66 Q-118 -96 -118 -160Z`;
 const hid=id('hh');d.push(`<clipPath id="${hid}"><path d="${hair}"/></clipPath>`);
 g+=`<path d="${hair}" fill="#0d0a08"/>`;
 g+=`<g clip-path="url(#${hid})"><ellipse cx="${L*90}" cy="-200" rx="120" ry="150" fill="${RG(d,[[0,lamp,.38],[1,lamp,0]])}"/><ellipse cx="${-L*40}" cy="-280" rx="90" ry="40" fill="#3a2c22" opacity=".5"/>
 <g stroke="#2e231b" stroke-width="2" fill="none" opacity=".35">${[...Array(10)].map((_,i)=>{const a=-90+i*20;return `<path d="M${a*.3} -300 Q${a} -220 ${a*1.05} -120"/>`}).join('')}</g>
 <g stroke="${lamp}" stroke-width="2" fill="none" opacity=".45">${[0,1,2,3].map(i=>`<path d="M${L*(40+i*14)} -290 Q${L*(80+i*12)} -220 ${L*(84+i*8)} -130"/>`).join('')}</g></g>`;
 g+=`<path d="M-96 -66 ${[...Array(12)].map((_,i)=>`L${-90+i*16} ${-60+(i%2?-8:6)}`).join(' ')} L96 -66" stroke="#0d0a08" stroke-width="5" fill="none"/>`;
 return `<g transform="translate(${o.x} ${o.y}) scale(${o.s||1})">${g}</g>`;
}

/* right hand writing with a pen: pinky side toward camera, natural tripod grip */
function writingHand(d,o){
 const sk=o.skin||'#b47a54', skS=o.skinSh||'#6a3b26', skH=o.skinHi||'#e2a77f';
 const F=LG(d,[[0,skS],[.55,sk],[1,skH]],0,1,0,0);
 let g='';
 // sleeve
 g+=`<path d="M-300 -40 Q-230 -96 -150 -82 L-128 40 Q-210 70 -300 60Z" fill="${o.sleeve||'#5d7487'}"/><path d="M-150 -82 L-128 40" stroke="#000" stroke-opacity=".25" stroke-width="6"/>`;
 // wrist + hand mass (side of palm resting on paper)
 g+=`<path d="M-150 -64 Q-90 -92 -20 -84 Q40 -78 64 -48 Q78 -20 66 8 Q40 34 -10 36 Q-80 40 -140 30Z" fill="${F}"/>`;
 // curled ring + little fingers tucked under
 g+=`<path d="M10 4 Q46 0 58 20 Q60 40 36 44 Q12 44 6 26Z" fill="${sk}"/><path d="M-30 14 Q4 12 14 30 Q14 48 -8 50 Q-30 50 -36 32Z" fill="${skS}" opacity=".9"/>`;
 g+=`<path d="M18 22 Q30 30 46 26 M-24 30 Q-10 38 4 34" stroke="${skS}" stroke-width="2.5" fill="none" opacity=".6"/>`;
 // pen along the grip
 g+=`<g transform="translate(168 -4) rotate(-150)"><rect x="14" y="-7.5" width="240" height="15" rx="7" fill="${o.pen||'#16161b'}"/><rect x="14" y="-7.5" width="240" height="5" rx="2" fill="#fff" opacity=".2"/><path d="M16 -7.5 L-8 0 L16 7.5Z" fill="#c9a24a"/></g>`;
 // middle finger supporting from below
 g+=`<path d="M50 -40 Q96 -30 122 -6 Q130 6 120 12 Q100 4 82 -6 Q60 -16 46 -18Z" fill="${sk}"/>`;
 // index finger on top of pen
 g+=`<path d="M30 -78 Q90 -86 136 -56 Q150 -44 142 -34 Q126 -36 106 -46 Q74 -60 40 -54Z" fill="${F}"/>`;
 g+=`<path d="M70 -76 Q74 -66 70 -58 M108 -62 Q112 -54 108 -48" stroke="${skS}" stroke-width="2.4" fill="none" opacity=".55"/>`;
 g+=`<path d="M128 -54 Q140 -48 140 -40 Q132 -40 126 -46Z" fill="#f2cfb4" opacity=".8"/>`;
 // thumb from the far side, tip on pen
 g+=`<path d="M-30 -86 Q30 -112 84 -92 Q100 -84 96 -74 Q80 -70 60 -76 Q20 -86 -10 -72Z" fill="${skH}" opacity=".95"/>`;
 // knuckle highlights / tendon
 g+=`<path d="M-100 -76 Q-40 -96 24 -82" stroke="${skH}" stroke-width="5" fill="none" opacity=".45"/>`;
 return `<g transform="translate(${o.x} ${o.y}) scale(${o.s||1}) rotate(${o.rot||0})">${g}</g>`;
}
window.CH={bust,backHead,writingHand,LG,RG};
})();
