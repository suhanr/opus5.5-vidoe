// Hero pose of every scene. build(stage, K) -> S. Metadata lives in board.js
const PI=Math.PI;
const sitOnChair=(K,o={},ch={})=>{const{G,at,person,chair}=K;const c=chair(ch),p=person({pose:'sit',...o});at(p,0,.06,-.12);return G(c,p);};
// delivery rider; userData.wheels spin around x
export const bike=(K,o={})=>{const{at,G,person,dbag,tor,limb,box,cyl}=K;const p=person({shirt:'yellow',mood:'flat',armL:[[-.42,1.15,.3],[-.35,1.25,.75]],armR:[[.42,1.15,.3],[.35,1.25,.75]],pose:'sit',...o});at(p,0,.72,0);const b=dbag('ink','ফুড');at(b,0,2.05,-.72,0,PI);const w=G(),wh=[];
 for(const z of[-1.15,1.25]){const q=G(at(tor(.62,.07,'ink'),0,0,0,0,PI/2));for(let i=0;i<6;i++)q.add(at(cyl(.012,1.2,'tin'),0,0,0,i*PI/6));at(q,0,.68,z);wh.push(q);w.add(q);}
 w.add(limb([0,.68,-1.15],[0,1.25,-.25],.05,'teal'),limb([0,1.25,-.25],[0,1.45,.95],.05,'teal'),limb([0,.62,.1],[0,1.25,-.25],.05,'teal'),limb([0,.62,.1],[0,1.45,.95],.05,'teal'),limb([0,.68,1.25],[0,1.95,.88],.05,'teal'),limb([-.4,1.95,.88],[.4,1.95,.88],.045,'ink'),limb([0,.68,-1.15],[0,.62,.1],.04,'teal'),at(box(.3,.1,.5,'ink'),0,1.33,-.22));
 const g=G(p,b,w);g.userData.wheels=wh;return g;};
export const SCENES=[
{id:'01-hook',wm:'ink',build(st,K){const{at,G,cash,line,HL,text,coin,rnd,note,sc}=K;const S=K.studio(st,{frame:[0,3.95,-2.1,1.75],bg:'yellow',cam:[2.6,3.4,15],look:[0,3.2,0]});
 const a=cash(6);at(sc(a,1.35),0,0,0,0,.25);S.add(a);const p=sc(sitOnChair(K,{shirt:'red',mood:'flat',pants:'#1D2742'},{c:'green',back:'#08553A'}),1.05);at(p,.05,1.49,0,0,.1);S.add(p);
 for(let i=0;i<9;i++){const n=note();at(n,(rnd(i)-.5)*7.5,-.2+rnd(i+9)*3.5,-1.8+rnd(i+4)*2.4,rnd(i)*2,rnd(i+2)*3,rnd(i+7)*1.3-.6);if(Math.abs(n.position.x)<1.9)n.position.x+=n.position.x<0?-2:2;S.add(n);}

return S;}},
{id:'02-frame',build(st,K){const{at,G,box,line,HL,person,sc}=K;const S=K.studio(st,{frame:[-0.1, 6.1, -2.9, 4.6],bg:'teal',cam:[-2.4,2.6,14],look:[0,2.6,0]});
 const f=G(at(box(5.4,5.9,.12,'#0A0D16',.02),0,0,-.55));for(const[w,h,x,y]of[[5.9,.42,0,2.95],[5.9,.42,0,-2.95],[.42,5.9,-2.75,0],[.42,5.9,2.75,0]])f.add(at(box(w,h,.75,'gold',.07,{metalness:.35,roughness:.4}),x,y,0));
 f.add(at(box(5.2,.1,1,'#1B2136',.01),0,-2.72,-.1));const p=sc(person({pose:'sit',mood:'sad',shirt:'#5B6B8C',tiltHead:.45,armL:[[-.36,.95,.35],[-.12,1.45,.42]],armR:[[.36,.95,.35],[.12,1.45,.42]]}),1.55);at(p,0,-3.1,-.05);f.add(p);
 at(f,0,3.05,0,0,.2,-.04);S.add(f);S.spot([0,8,5],[0,2,0],90,.32);
return S;}},
{id:'03-pressure',build(st,K){const{at,G,line,HL,person,sign,sc,box}=K;const S=K.studio(st,{frame:[0,5.6,-2.9,3.95],bg:'ink',floor:'#1B2030',cam:[0,2.6,14],look:[0,2.8,0],amb:.45,keyI:1.6});
 const p=sc(person({shirt:'orange',mood:'sad',tiltHead:.35,armL:[[-.55,1.5,.1],[-.34,2.12,.05]],armR:[[.55,1.5,.1],[.34,2.12,.05]]}),1.15);at(p,0,0,.4);S.add(p);
 const b=[['টাকা নাই','red',0,2.95,.05,.66],['বাসার চাপ','teal',-.25,4.02,-.07,.72],['দিনরাত হতাশা','blue',.2,5.1,.05,.74]];b.forEach(([t,c,x,y,r,s])=>S.add(at(sign(t,{size:s,bg:c,d:1}),x,y,.2,0,-.12,r)));
 S.spot([0,11,5],[0,1,0],150,.3);return S;}},
{id:'04-crowd',build(st,K){const{at,person,line,HL,rnd,sc}=K;const S=K.studio(st,{bg:'orange',cam:[0,5.2,13],look:[0,1.6,-3],fog:['orange',15,34]});
 const cs=['paper','teal','blue','yellow','green','pink'];for(let z=0;z<9;z++)for(let x=-5;x<=5;x++){const hero=z==1&&x==0;const p=person({shirt:hero?'red':cs[(x*3+z*5+60)%6],cap:1,mood:'flat',look:(rnd(x+z*11)-.5)*.5});at(p,x*1.25+(z%2?.6:0)*(hero?0:1),0,3.5-z*1.9);S.add(p);}
return S;}},
{id:'05a-truth',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'poster',{});return S;}},
{id:'05-support',wm:'ink',build(st,K){const{at,G,coins,line,HL,sc,box}=K;const S=K.studio(st,{frame:[0, 3.9, -2.3, 2.1],bg:'pink',cam:[3.4,2.6,13],look:[0,2,0]});
 const c=sc(sitOnChair(K,{shirt:'blue',mood:'flat'},{c:'red',broken:1}),1.75);at(c,-.1,0,0,0,-.42);S.add(c);const k=coins(10,.36);const v=c.localToWorld(new K.THREE.Vector3(.46,0,.44));at(k,v.x,0,v.z);S.add(k);
 for(let i=0;i<4;i++)S.add(at(coins(2+i,.32),2.5+(i%2)*.75,0,1.2-i*.7));

return S;}},
{id:'06-library',build(st,K){const{at,G,person,table,books,lamp,line,HL,sc,box}=K;const S=K.studio(st,{bg:'green',cam:[-3,3.8,13.5],look:[0,2.3,0],keyI:2.1});
 const p=sc(person({pose:'sit',shirt:'orange',mood:'flat',tiltHead:.3}),1.35);at(p,0,.35,-.9);S.add(p,at(table(5,1.7,1.65),0,0,.5));
 const a=books([[1.7,.34,'red','বিসিএস'],[1.6,.3,'blue',''],[1.75,.36,'yellow','ব্যাংক জব','ink'],[1.5,.3,'teal',''],[1.65,.32,'orange',''],[1.5,.3,'ink','']]);at(a,-1.78,1.71,.55,0,.16);S.add(a);
 const b=books([[1.5,.3,'pink','','ink'],[1.6,.34,'ink',''],[1.4,.3,'red','']]);at(b,1.5,1.71,.6,0,-.25);S.add(b);const l=lamp();at(sc(l,1.25),1.2,2.65,.55,0,PI*.9);S.add(l);S.add(at(box(1.1,.05,.8,'paper'),0,1.75,.85,.08));
return S;}},
{id:'07-pillars',build(st,K){const{at,G,person,box,cyl,line,HL,sc,sign,books,table,text}=K;const S=K.studio(st,{frame:[0, 6.2, -3, 4.2],bg:'blue',cam:[2.6,3.4,16],look:[0,2.7,0]});
 S.add(at(box(6,.35,2.6,'paper',.06),0,3.3,0));const p=person({pose:'sit',shirt:'orange',mood:'flat',tiltHead:.25});at(p,0,3.7,-.5);S.add(p,at(sc(table(2.2,1,1),1),0,3.47,.5));const bk=books([[.8,.18,'red'],[.75,.16,'yellow'],[.8,.18,'teal']]);at(sc(bk,.9),-.6,4.53,.5);S.add(bk);
 const c=[['পেনশন','red','paper'],['দোকান ভাড়া','yellow','ink'],['বিদেশি টাকা','green','paper'],['মেস আর ভাত','orange','ink']];c.forEach(([t,k,f],i)=>{const x=-2.25+i*1.5;S.add(at(box(1.05,3.1,1.05,k,.08),x,1.55,.5));const w=text(t,{size:.56,depth:.06,color:f});w.rotation.z=PI/2;const u=G(w);at(u,x+.2,1.55,1.06);S.add(u)});
return S;}},
{id:'07b-shop',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'shop',{});return S;}},
{id:'07c-abroad',build(st,K){const{at,G,person,line,HL,sc,cyl,shape,cone,note,rnd,box}=K;const S=K.studio(st,{frame:[0,6,-2.2,4.2],bg:'#38A7E0',cam:[-1.5,1.6,14],look:[0,2.6,0]});
 const p=G(at(cyl(.62,3.6,'white'),0,0,0,0,0,PI/2),at(cone(.62,1,'red'),2.3,0,0,0,0,-PI/2),at(cone(.62,1.3,'white'),-2.4,0,0,0,0,PI/2),at(box(.9,.12,4.6,'red',.05),0,-.1,0,0,-.25),at(box(.6,1.1,.12,'red',.04),-2.5,.75,0,0,0,.4),at(box(.5,.1,1.7,'red',.04),-2.5,.2,0));for(let i=0;i<7;i++)p.add(at(cyl(.13,.05,'ink'),-1.4+i*.48,.18,.6,PI/2));at(p,.1,4.4,-.5,.25,-.35,.22);S.add(p);
 for(let i=0;i<8;i++){const n=note();at(n,-1.6+rnd(i)*3.6,.9+rnd(i+5)*2.2,.3-rnd(i+8),rnd(i)*2,rnd(i+2)*3,rnd(i+4)*1.2-.6);S.add(n);}S.add(at(sc(person({shirt:'orange',mood:'happy',tiltHead:-.35,armL:[[-.5,1.6,.1],[-.6,2.05,.2]],armR:[[.5,1.6,.1],[.6,2.05,.2]]}),1.05),-1.9,0,1));
return S;}},
{id:'08-roof',build(st,K){const{at,G,person,line,HL,sc,tin,box,cyl,limb,rnd}=K;const S=K.studio(st,{frame:[0, 3.2, -2.2, 1.3],bg:'#25304B',cam:[-2,2.6,14.5],look:[0,2.8,0],keyC:'#BFD2FF',keyI:2});
 const t=tin(4.6,3,'red');at(t,1.75,3.75,-1.6,.95,-.3,.42);S.add(t);for(const[x,z]of[[-2,-1.4],[2,-1.4],[-2,1],[2,1]])S.add(at(cyl(.09,x<0?3.1:2.2,'dwood'),x,x<0?1.55:1.1,z));
 S.add(at(sc(person({shirt:'yellow',mood:'sad',tiltHead:-.25,armL:[[-.5,1.45,.1],[-.42,1.95,.25]],armR:[[.5,1.45,.1],[.42,1.95,.25]]}),1.35),0,0,0));
 for(let i=0;i<150;i++){const x=(rnd(i)-.5)*10,y=rnd(i+300)*8,z=(rnd(i+600)-.5)*5;const l=.3+rnd(i)*.35;const d=cyl(.014,l,'#CFE0FF',.014,{emissive:'#8FB0FF',emissiveIntensity:.5},5);at(d,x,y,z,0,0,.12);d.castShadow=false;S.add(d);}
return S;}},
{id:'09-bills',wm:'ink',build(st,K){const{at,G,box,person,line,HL,sc,cyl,text,shape,limb,sph,sign}=K;const S=K.studio(st,{frame:[0, 5.2, -2.2, 4],bg:'#8CCBE6',cam:[2.2,3.2,14],look:[0,2.5,0]});
 const cal=G(box(2.6,2.7,.16,'white',.05),at(box(2.6,.72,.2,'red',.05),0,1,.01));for(let i=0;i<20;i++)cal.add(at(box(.34,.26,.04,i==0?'yellow':'#E4DCC8',.02),-.86+(i%5)*.43,.35-Math.floor(i/5)*.4,.09));cal.add(at(text('পরের মাস',{size:.46,depth:.04}),0,.86,.13));at(cal,-1.55,3.7,-1.2,0,.25,.05);S.add(cal);
 const bag=G(at(cyl(.62,1.25,'green',.78),0,.62,0),at(K.tor(.36,.045,'dwood',PI),0,1.22,0));for(let i=0;i<5;i++)bag.add(at(sph(.24,['red','orange','yellow','green','red'][i]),Math.cos(i*1.3)*.36,1.3,Math.sin(i*1.3)*.36));at(sc(bag,1.25),-1.75,0,.9);S.add(bag);
 const med=G(at(cyl(.42,1.15,'orange',.42,{roughness:.25}),0,.58,0),at(cyl(.46,.28,'white'),0,1.28,0),at(box(.88,.5,.05,'white'),0,.55,.42));med.add(at(text('ওষুধ',{size:.32,depth:.03,color:'red'}),0,.45,.46));at(sc(med,1.35),1.85,0,1);S.add(med);
 const bill=box(1.15,2.9,.03,'white',.01);const bl=G(bill);for(let i=0;i<8;i++)bl.add(at(box(.8-.25*(i%3),.06,.035,'#B9B4A6',.01),-.05,.95-i*.27,.01));bl.add(at(text('বিল',{size:.36,depth:.04,color:'red'}),0,1.08,.03));at(bl,2.2,3.55,-.7,-.1,-.2,-.09);S.add(bl);S.add(at(sc(person({shirt:'blue',mood:'sad'}),1.25),.15,0,-.3));
return S;}},
{id:'09b-medicine',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'medicine',{zoom:1.35,px:.2,py:1.7});return S;}},
{id:'10-delivery',build(st,K){const{at,G,person,dbag,line,HL,sc,tor,limb,box,cyl,house}=K;const S=K.studio(st,{frame:[0, 4.4, -3.1, 2.4],bg:'red',cam:[4.2,2.4,13],look:[.1,2.2,0]});
 const g=sc(bike(K),1.5);at(g,.2,0,0,0,-.95,.0);g.rotation.x=0;S.add(g);
return S;}},
{id:'11-jobs',wm:'ink',build(st,K){const{at,G,person,line,HL,sc,box,cyl,sign,table,books,note}=K;const S=K.studio(st,{frame:[0, 3.8, -2.9, 2.1],bg:'mint',cam:[-3.6,5.4,14],look:[0,2.1,0]});
 S.add(at(box(9.5,.5,2,'ink',.2),0,.45,0,0,.0));for(let i=0;i<10;i++)S.add(at(cyl(.2,2.05,'tin'),-4.3+i*.95,.45,0,PI/2));
 const J=[['সেলসম্যান','red','paper','blue'],['টিউশনি ×৪','yellow','ink','orange'],['৮–১০ হাজার','green','paper','red']];J.forEach(([t,b,f,s],i)=>{const x=-2.15+i*2;S.add(at(sc(person({shirt:s,mood:i==1?'flat':'sad',look:.2}),1.25),x,.7,0));const g=sign(t,{size:.3,bg:b,fg:f,pad:.12});at(g,x,1.35,1.12,-.08);S.add(g);});
return S;}},
{id:'12-form',build(st,K){const{at,G,box,line,HL,sc,text,cyl,sph,limb}=K;const S=K.studio(st,{bg:'teal',cam:[1.6,7.6,13],look:[0,1,0]});
 const f=G(box(5.4,6.2,.08,'paper',.03));f.add(at(text('পেশা',{size:.75,depth:.05,color:'ink'}),0,2.05,.07),at(box(4.6,.05,.1,'ink',.01),0,1.8,.02));[['বেকার',.55],['চাকরি',-1.15]].forEach(([t,y])=>{f.add(at(box(.95,.95,.1,'ink',.05),-1.65,y+.3,.03),at(box(.77,.77,.12,'white',.03),-1.65,y+.3,.035));f.add(at(text(t,{size:.95,depth:.07,color:'ink',align:'l'}),-.8,y,.08));for(const s of[1,-1])f.add(at(box(1.05,.17,.09,'red',.03),-1.65,y+.3,.15,0,0,s*PI/4));});
 at(f,-.1,1.15,0,-PI/2+.55,0,.06);S.add(f);const s=G(at(box(1.35,.4,.9,'dwood',.05),0,.2,0),at(cyl(.2,.8,'wood',.14),0,.75,0),at(sph(.3,'wood'),0,1.25,0));at(sc(s,1.1),1.75,1.75,1.6,.3,.3,-.25);S.add(s);
return S;}},
{id:'13-facade',wm:'ink',build(st,K){const{at,G,chair,line,HL,sc,box,limb,shape,person,text}=K;const S=K.studio(st,{frame:[0, 4.7, -2.9, 2.8],bg:'yellow',cam:[-5.4,3.2,12.5],look:[.1,2.4,0]});
 const o={metalness:.55,roughness:.28};const T=G();T.add(at(box(2.7,.35,.25,'gold',.08,o),0,1.5,.2),at(box(2.4,.3,.25,'red',.1),0,1.78,.2));const bk=shape([[-1.3,0],[1.3,0],[1.45,2.3],[.95,2],[.5,2.75],[0,2.2],[-.5,2.75],[-.95,2],[-1.45,2.3]],.18,'gold',.05,o);at(bk,0,1.85,0);T.add(bk,at(box(1.9,1.35,.12,'red',.2),0,2.75,.1));for(const x of[-1.1,1.1])T.add(at(box(.3,1.5,.25,'gold',.08,o),x,.75,.2),at(K.sph(.22,'gold',o),x*1.18,4.2,0));
 T.add(at(box(3.0,4.2,.05,'#C79A63',.02),0,2.1,-.14));for(const x of[-.9,.9])T.add(limb([x,3.1,-.2],[x*1.05,.05,-2],.07,'dwood'));T.add(at(box(1.9,.12,.08,'dwood'),0,1.5,-1.1));at(T,0,0,0,0,.35);S.add(T);
return S;}},
{id:'14-ladder',build(st,K){const{at,G,box,person,line,HL,sc,text,sign}=K;const S=K.studio(st,{frame:[0, 5.4, -2.7, 3],bg:'red',cam:[-4.2,5,14],look:[0,2.6,0]});
 const L=[['উচ্চবিত্ত','gold','ink'],['মধ্যবিত্ত','paper','ink'],['নিম্নবিত্ত','ink','paper']];L.forEach(([t,c,f],i)=>{const h=4.4-i*1.65;const b=box(2.3,h,2.6,c,.05);at(b,-2.3+i*2.3,h/2,0);S.add(b);S.add(at(text(t,{size:.48,depth:.05,color:f}),-2.3+i*2.3,h-.75,1.33));});
 const p=person({shirt:'blue',mood:'sad',armL:[[-.45,1.5,.05],[-.75,1.75,.1]],armR:[[.5,1.6,.05],[.85,1.85,.1]],tiltHead:.2,look:.6});at(sc(p,1.05),.75,2.75,.2,0,0,-.42);S.add(p);
return S;}},
{id:'15a-home',build(st,K){const{at,G,person,box,line,HL,sc,certificate,limb,cyl,text}=K;const S=K.studio(st,{frame:[0,5.4,-2.2,3],bg:'#7A4FB5',cam:[-2.6,3,14],look:[0,2.4,0]});
 S.add(at(box(4.6,.5,2.2,'dwood',.06),.2,.55,-.2),at(box(4.5,.35,2.1,'paper',.12),.2,.95,-.2),at(box(.2,1.9,2.2,'dwood',.06),2.55,1.1,-.2),at(box(.9,.3,1.3,'yellow',.14),1.85,1.25,-.2));S.add(at(sc(person({pose:'sit',shirt:'orange',mood:'flat',tiltHead:.3,armL:[[-.38,.95,.3],[-.1,1.35,.4]]}),1.2),-.6,.55,.45));S.add(at(certificate(1.9,1.35),-1.5,4.5,-1.6,0,.1,-.06));
 const ck=G(at(cyl(.85,.14,'paper'),0,0,0,PI/2),at(K.tor(.85,.08,'red'),0,0,.05),limb([0,0,.12],[0,.5,.12],.04,'ink'),limb([0,0,.12],[.36,-.15,.12],.05,'ink'));at(ck,1.5,4.45,-1.6);S.add(ck);
return S;}},
{id:'15-relatives',wm:'ink',build(st,K){const{at,G,person,box,bubble,line,HL,sc,cup}=K;const S=K.studio(st,{frame:[0,5.7,-2.2,3.9],bg:'mint',cam:[1.6,3,14],look:[0,2.7,0]});
 const so=G(at(box(5,.7,1.6,'red',.18),0,.65,0),at(box(5,1.6,.5,'#C52C16',.2),0,1.35,-.7),at(box(.6,1.25,1.7,'#C52C16',.2),-2.6,.75,0),at(box(.6,1.25,1.7,'#C52C16',.2),2.6,.75,0));at(so,0,0,-.4);S.add(so);
 [['green',1,-1.35,.35],['yellow',0,0,0],['blue',0,1.35,-.35]].forEach(([c,sari,x,l],i)=>{const p=person({shirt:c,sari,pose:sari?'stand':'sit',old:i==1,mood:'sad',look:l,tiltHead:.12});at(sc(p,1.15),x*1.05,sari?.0:.42,sari?.5:.1);S.add(p)});
 const b=bubble(['“আহারে...','এখনো কিছু মিলে নাই!”'],{size:.52});at(b,-.1,5,.2,0,.05);S.add(b);
return S;}},
{id:'16-teastall',build(st,K){const{at,G,person,box,cup,line,HL,sc,tin,cyl,sign,sph,limb}=K;const S=K.studio(st,{frame:[0, 4.9, -2.8, 3.2],bg:'#F0641E',cam:[-3.2,3,14],look:[0,2.5,0]});
 const s=G(at(box(4,1.25,1.2,'teal',.05),0,.62,.6),at(box(4.2,.12,1.4,'wood',.03),0,1.3,.6));for(const[x,z]of[[-1.95,-1],[1.95,-1],[-1.95,1.1],[1.95,1.1]])s.add(at(cyl(.07,3.9,'dwood'),x,1.95,z));const r=tin(5,3.2);at(r,0,4,0,.16);s.add(r);const sg=sign('চায়ের দোকান',{size:.6,bg:'yellow',fg:'ink'});at(sg,0,3.35,1.3);s.add(sg);
 for(let i=0;i<4;i++)s.add(at(sc(cup(),1.15),-1.6+i*.42,1.36,.95));const k=G(at(sph(.36,'tin',{metalness:.7,roughness:.25}),0,.34,0),at(cyl(.12,.1,'ink'),0,.7,0),limb([.3,.35,0],[.6,.62,0],.05,'tin'),at(K.tor(.26,.035,'ink',PI),0,.6,0));at(k,1.1,1.36,.75);s.add(k);at(sc(s,1.12),0,0,0);S.add(s);S.add(at(sc(person({shirt:'yellow',mood:'happy',armL:[[-.45,1.25,.3],[-.42,1.5,.65]]}),1.3),.1,0,-.35));
return S;}},
{id:'17-mourning',build(st,K){const{at,G,person,line,HL,sc,limb,cone,cyl}=K;const S=K.studio(st,{frame:[0, 3.9, -2.6, 2.4],bg:'#3A3F4C',cam:[0,3,14.5],look:[0,2.4,0],keyI:1.3,amb:.5,keyC:'#C9D4EA'});
 [[-2.15,1,'#22252E',1],[-.85,.1,'#1B1D25',0],[.85,.1,'#22252E',1],[2.15,1,'#1B1D25',0]].forEach(([x,z,c,sari],i)=>{const p=person({shirt:c,pants:'#14161D',sari,mood:'sad',tiltHead:.4,old:i==1,look:-x*.18,armR:[[.42,1.35,.2],[.3,1.75,.3]]});at(sc(p,1.2),x,0,z);S.add(p);const u=G(limb([0,0,0],[0,1.6,0],.025,'tin'));const d=new K.THREE.Mesh(new K.THREE.SphereGeometry(1,10,10,0,PI*2,0,PI/2.4),K.M('#0B0C11',{side:2,flatShading:true}));d.castShadow=true;at(d,0,.72,0);u.add(d);at(u,x+.36,2.1,z+.36,0,0,-.06);S.add(u);});
 const a=G(K.box(1.1,.5,.7,'yellow',.05),at(K.sph(.2,'orange'),0,.42,0));S.add(at(sc(K.cup(),2.6),0,0,2.1));S.spot([0,9,6],[0,0,2.1],60,.12,'#FFD27A');
return S;}},
{id:'18-smash',build(st,K){const{at,G,line,HL,sc,sign,rnd,box,certificate}=K;const S=K.studio(st,{frame:[0,6,-1.45,4.6],bg:'blue',cam:[2.8,3.2,14],look:[0,2.4,0]});
 const F=sc(G(at(box(2.5,2,1.7,'red',.35),0,0,0),at(box(1.7,2.4,1.5,'#C52C16',.2),0,1.9,0)),1);for(let i=0;i<4;i++)F.add(at(box(.6,.75,.45,'red',.18),-.93+i*.62,-.55,.85));at(F,0,4.55,-.2,0,-.15,.05);S.add(F);
 [['পড়াশোনা','yellow','ink',-2,1.75,.42],['কোচিং','paper','ink',1.9,1.65,-.4],['টিউশন ফি','orange','ink',-1.5,.55,-.12],['মা-বাবার স্বপ্ন','green','paper',1,.45,.07]].forEach(([t,b,f,x,y,r],i)=>S.add(at(sign(t,{size:.5,bg:b,fg:f,d:.6}),x,y,.7+i*.2,.1,-.15,r)));
 for(let i=0;i<60;i++){const a=rnd(i)*PI*2,d=1.2+rnd(i+50)*3.4;const s=.07+rnd(i+90)*.2;S.add(at(box(s,s,s,['yellow','paper','orange','green'][i%4],.01),Math.cos(a)*d,rnd(i+20)*2.3*(rnd(i+3)),Math.sin(a)*d*.6+.5,rnd(i)*3,rnd(i+1)*3));}
return S;}},
{id:'19-blame',build(st,K){const{at,G,person,line,HL,sc,limb,box,sph}=K;const S=K.studio(st,{frame:[0, 4.5, -1.9, 3.2],bg:'teal',cam:[0,2.6,14],look:[0,2.4,0]});
 S.add(at(sc(person({shirt:'orange',mood:'sad',tiltHead:.3,armL:[[-.38,1.15,.2],[-.1,1.05,.38]],armR:[[.38,1.15,.2],[.1,1.05,.38]]}),1.35),0,0,0));
 const hand=(c,sk)=>{const g=G(at(box(.95,.95,.7,sk,.25),0,0,0),limb([.35,.3,0],[1.6,.36,0],.17,sk));for(let i=0;i<3;i++)g.add(at(box(.5,.24,.55,sk,.1),.38,.02-i*.24,.12));g.add(limb([-.1,.4,.25],[.5,.55,.35],.14,sk),at(K.cyl(.5,2.4,c),-1.6,0,0,0,0,PI/2));return g;};
 [[-2.85,4,'red','#C98A5B',-.42],[-3.05,1.7,'yellow','skin',.12],[2.85,4,'ink','skin',PI+.42],[3.05,1.7,'pink','#C98A5B',PI-.12]].forEach(([x,y,c,k,r])=>{const h=hand(c,k);if(x>0){h.scale.y=-1;}at(h,x,y,1,0,0,r);S.add(h)});
return S;}},
{id:'20-shadow',build(st,K){const{at,G,text,line,HL,sc,box}=K;const S=K.studio(st,{frame:[0,4,-1.7,3.3],bg:'#F2A65A',cam:[1.6,3,14],look:[0,2.4,0],keyI:2.2,key:[-5,7,8]});
 S.add(at(box(40,24,.2,'#F2A65A',.01),0,8,-2.7));S.add(at(sc(K.person({shirt:'blue',mood:'sad',tiltHead:-.2,look:.5}),1.15),-1.75,0,1.2));S.add(at(K.tag('আলস্য',{size:.36,bg:'paper',fg:'ink'}),-1.62,1.02,1.75,0,0,-.1));
 const t=text('ভয়',{size:4.1,depth:.001,bevel:0,mat:new K.THREE.MeshBasicMaterial({color:'#3A150C'})});t.traverse(m=>{m.castShadow=false});const g=G(t);g.matrixAutoUpdate=false;g.matrix.makeShear(0,0,.22,0,0,0).setPosition(.55,1.15,-2.58);S.add(g);
return S;}},
{id:'21-invest',build(st,K){const{at,G,person,coins,line,HL,sc,certificate,gradcap,box,coin,cash}=K;const S=K.studio(st,{frame:[0, 5.2, -2.4, 3],bg:'green',cam:[-3,3.6,14.5],look:[0,2.6,0]});
 for(let i=0;i<5;i++){S.add(at(coins(4+i*7,.5),-2.6+i*1.18,0,0));}const s=person({shirt:'orange',mood:'flat',cap:1});at(sc(s,.95),2.12,3,0);S.add(s);
 const f=person({shirt:'paper',old:1,mood:'flat',pants:'#5A4632',armR:[[.45,1.45,.25],[.5,1.85,.5]]});at(sc(f,1.15),-2.5,0,1.9,0,.5);S.add(f);S.add(at(coin(.34,.1),-1.75,2.45,2.25,PI/2.4,0,.4));
return S;}},
{id:'21b-father',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'father',{});return S;}},
{id:'22-ticket',build(st,K){const{at,G,shape,text,line,HL,sc,box,person,cyl}=K;const S=K.studio(st,{frame:[0,5.6,-2.2,3.75],bg:'red',cam:[2.6,2.4,14],look:[0,2.5,0]});
 const s=new K.THREE.Shape();const w=3.05,h=1.55,r=.34;s.moveTo(-w,-h);s.lineTo(w,-h);s.lineTo(w,-r);s.absarc(w,0,r,-PI/2,PI/2,true);s.lineTo(w,h);s.lineTo(-w,h);s.lineTo(-w,r);s.absarc(-w,0,r,PI/2,-PI/2,true);s.closePath();const t=G(shape(s,.16,'yellow',.03));t.add(at(text('মাথা উঁচু করার',{size:.62,depth:.06,color:'ink'}),-.35,.45,.13),at(text('টিকিট',{size:1.35,depth:.08,color:'red'}),-.35,-.85,.13));for(let i=0;i<9;i++)t.add(at(box(.07,.17,.05,'ink',.01),2.1,-1.25+i*.31,.12));
 at(t,0,3.75,0,-.05,-.1,.1);S.add(t);S.add(at(sc(person({shirt:'blue',mood:'happy',tiltHead:-.25,cap:1,armL:[[-.45,1.65,.1],[-.6,2.05,.15]],armR:[[.45,1.65,.1],[.6,2.05,.15]]}),1.02),0,0,.2));
return S;}},
{id:'23-shoulder',wm:'ink',build(st,K){const{at,G,person,house,line,HL,sc,box}=K;const S=K.studio(st,{frame:[0,5.9,-2,4.1],bg:'orange',cam:[2.4,2.6,14.5],look:[0,3,0]});
 S.add(at(sc(person({shirt:'blue',mood:'sad',tiltHead:.32,armL:[[-.62,1.5,0],[-.62,2.15,0]],armR:[[.62,1.5,0],[.62,2.15,0]]}),1.4),0,0,0));const b=at(box(4.2,.22,2,'wood',.04),0,3.42,-.1,0,0,.05);S.add(b);const h=G(at(sc(house(),.95),-.8,0,-.2));[['paper',1,.75,0],['green',0,1.35,1],['yellow',1,1.8,0]].forEach(([c,sr,x,o],i)=>h.add(at(sc(person({shirt:c,sari:sr,old:o,mood:'flat'}),.62),x-.15,0,.25+i%2*.2)));at(h,0,3.53,0,0,0,.05);S.add(h);
return S;}},
{id:'24-eyes',build(st,K){const{at,G,person,box,sph,line,HL,sc,tag,cyl}=K;const S=K.studio(st,{frame:[0,7.3,-2.1,5.3],bg:'#1D2B66',cam:[0,2.7,14.5],look:[0,2.9,0],amb:.6});
 for(let r=0;r<4;r++)for(let c=0;c<6;c++){const x=-5+c*2,y=.95+r*1.62;const W=G(box(1.55,1.2,.2,'#111A40',.05),at(box(1.35,1,.22,'yellow',.03,{emissive:'#FFB400',emissiveIntensity:.55}),0,0,.01));for(const s of[-1,1])W.add(at(sph(.21,'white',{roughness:.2}),s*.27,0,.14),at(sph(.1,'ink',{roughness:.1}),s*.27-x*.028,-.05-(y-2)*.012,.31));at(W,x,y,-2.2);S.add(W);}
 S.add(at(sc(person({shirt:'orange',mood:'sad',tiltHead:.25}),1.5),0,0,1.2));const t=tag('দাম কত?',{size:.62,bg:'red',fg:'paper'});at(t,.25,1.28,2.05,0,0,-.12);S.add(t);
return S;}},
{id:'25-dome',build(st,K){const{at,G,person,line,HL,sc,box,cyl,sph}=K;const S=K.studio(st,{frame:[0,4.2,-1.75,2.7],bg:'ink',floor:'#1A2140',cam:[0,4.4,14],look:[0,2,0],amb:.5,keyI:1.9});
 const p=G(at(sc(person({shirt:'yellow',mood:'sad'}),1.2),0,.3,0));const d=new K.THREE.Mesh(new K.THREE.SphereGeometry(1.75,48,32,0,PI*2,0,PI*.56),new K.THREE.MeshPhysicalMaterial({color:'#CFE3FF',transparent:true,opacity:.2,roughness:.03,metalness:.1,side:2}));at(d,0,1.65,0);p.add(at(cyl(1.75,.3,'wood',1.75),0,.15,0),d,at(sph(.15,'gold',{metalness:.6,roughness:.3}),0,3.5,0));at(p,0,0,.8);S.add(p);
 [-2.75,-1.9,1.9,2.75].forEach((x,i)=>{const q=person({shirt:['red','teal','pink','green'][i],sari:i%2,mood:'flat'});at(sc(q,1.1),x*1.05,0,-1.7-Math.abs(x)*.2,0,PI*(x<0?.88:-.88));S.add(q)});S.spot([0,10,5],[0,0,.8],120,.25);
return S;}},
{id:'25b-lonely',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'lonely',{});return S;}},
{id:'26-question',wm:'ink',build(st,K){const{at,text,line,HL,person,sc}=K;const S=K.studio(st,{frame:[0, 5.6, -2.1, 4],bg:'pink',cam:[2.8,2.6,14],look:[0,2.7,0]});
 S.add(at(text('?',{size:6.4,color:'red'}),1.2,.35,-.8,0,0,-.05));S.add(at(sc(person({shirt:'yellow',mood:'flat',tiltHead:-.3,look:.3}),1.15),-1.95,0,1.4));
return S;}},
{id:'27-rice',build(st,K){const{at,G,cyl,sph,line,HL,sc,rnd,text,box,person,phone,cup}=K;const S=K.studio(st,{bg:'#8C1F14',cam:[0,8.6,13.2],look:[0,.55,0]});
 S.add(at(cyl(2.75,.14,'blue',2.95,{roughness:.25}),0,.16,0),at(cyl(2.1,.05,'#1B369B',2.1),0,.25,0));const R=[];for(let i=0;i<900;i++){const a=rnd(i)*PI*2,q=Math.sqrt(rnd(i+1000)),d=q*1.75;const y=.3+(1-q*q)*.95;const g=new K.THREE.Matrix4();const e=new K.THREE.Euler(rnd(i+7)*3,rnd(i+8)*3,rnd(i+9)*3);g.compose(new K.THREE.Vector3(Math.cos(a)*d,y,Math.sin(a)*d),new K.THREE.Quaternion().setFromEuler(e),new K.THREE.Vector3(1,1,1));R.push(g)}
 const im=new K.THREE.InstancedMesh(new K.THREE.CapsuleGeometry(.05,.14,4,8),K.M('#EDE4D0'),R.length);R.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=im.receiveShadow=true;const base=sph(1.72,'#DDD2BA');base.scale.y=.53;at(base,0,.28,0);S.add(im,base);
 S.put(text('গ্লানি',{size:1.75,color:'ink'}),0,-.35);
return S;}},
{id:'28-phonecall',build(st,K){const{at,G,person,phone,line,HL,sc,cup,table,bubble,text,box}=K;const S=K.studio(st,{frame:[0, 4.6, -2.2, 3.8],bg:'teal',cam:[2.4,3,14],look:[0,2.6,0]});
 const p=person({shirt:'orange',mood:'sad',tiltHead:.28,look:.3,armR:[[.55,1.35,.15],[.4,1.78,.25]]});at(sc(p,1.35),-1.7,0,.4);S.add(p);const h=sc(phone(),2.35);const ph=G(h);ph.add(at(text('আব্বা',{size:.62,depth:.05}),0,.85,.17),at(K.cyl(.32,.08,'red'),0,-1.05,.18,PI/2));at(ph,1.65,2.35,-.1,0,-.28,-.06);S.add(ph);
return S;}},
{id:'29-adda',build(st,K){const{at,G,person,cup,table,bubble,line,HL,sc}=K;const S=K.studio(st,{frame:[0, 5.5, -2.2, 4.1],bg:'#5B2A86',cam:[0,4.2,14],look:[0,2.3,0]});
 S.add(at(table(5.4,1.8,1.35),0,0,.9));[[-2,'yellow','happy',.5],[-.72,'pink','happy',.3],[.62,'green','happy',-.4]].forEach(([x,c,m,l])=>S.add(at(sc(person({shirt:c,mood:m,look:l}),1.2),x,0,-.7)));S.add(at(sc(person({shirt:'orange',mood:'sad',tiltHead:.35,armR:[[.4,1.2,.25],[.12,1.42,.42]]}),1.2),2.15,0,-.6));S.add(at(sc(cup(),1.3),2.3,1.42,.75));for(const x of[-1.9,-.6,.7])S.add(at(sc(cup(),1.3),x,1.42,.8));
 [['অফিস','red',-2.2,4.3],['বেতন','yellow',-.4,4.9],['প্রমোশন','teal',1.1,4.15]].forEach(([t,c,x,y],i)=>S.add(at(bubble([t],{size:.48,bg:c,fg:i==1?'ink':'paper',tail:i==2?-1:1}),x,y,-.3)));
return S;}},
{id:'29b-tea',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'tea',{zoom:1.3,px:-.2,py:1.45});return S;}},
{id:'29c-ghost',build(st,K){const{at,G,person,box,line,HL,sc,cyl}=K;const S=K.studio(st,{frame:[0,4.6,-2.2,3.2],bg:'#D9477A',cam:[2.2,3.2,14],look:[0,2.2,0]});
 const so=G(at(box(3.6,.6,1.4,'teal',.18),0,.6,0),at(box(3.6,1.4,.45,'teal',.2),0,1.3,-.6));at(so,-1.05,0,-.4);S.add(so);[['yellow',1,-2],['green',0,-1],['paper',0,-.05]].forEach(([c,o,x])=>S.add(at(sc(person({shirt:c,old:o,pose:'sit',mood:'happy',look:-.35}),1.05),x,.42,.05)));
 const g=person({shirt:'white',pants:'white',skin:'white',hair:'white',mood:'sad',tiltHead:.3});const gm=new K.THREE.MeshStandardMaterial({color:'#FFFFFF',transparent:true,opacity:.34,roughness:.4,depthWrite:true});g.traverse(m=>{if(m.isMesh&&m.material.color.getHexString()==='ffffff'){m.material=gm;m.castShadow=false}});at(sc(g,1.35),2.05,0,.5);S.add(g);
return S;}},
{id:'30-coin',wm:'ink',build(st,K){const{at,G,cyl,tor,text,line,HL,sc,person}=K;const S=K.studio(st,{bg:'mint',cam:[0,2.8,14],look:[0,2.9,0]});const o={metalness:.55,roughness:.3};
 const mk=(t,s)=>G(at(cyl(2.05,.42,'gold',2.05,o),0,0,0,PI/2),at(tor(1.75,.07,'#C98512',PI*2,o),0,0,.21),at(text(t,{size:s,depth:.12,color:'dwood'}),0,-s*.3,.26));at(mk('ভিক্টিম',1),0,0,0);const a=mk('ভিক্টিম',1.02),b=mk('সুবিধা',1.08);at(sc(a,.75),-1.3,3.95,0,0,.55);at(sc(b,.75),1.3,2.05,.2,0,-.5);S.add(a,b);
return S;}},
{id:'30b-market',build(st,K){const{at,G,person,box,line,HL,sc,sign,limb,rnd,cyl}=K;const S=K.studio(st,{frame:[0,5.4,-2.2,4.3],bg:'#D8432B',cam:[-2.6,3,14],look:[0,2.4,0]});
 const h=G(at(box(4.4,4,1.6,'#2A3350',.05),0,2,0));for(let i=0;i<14;i++)h.add(at(box(3.5,.14,.1,i%2?'tin':'#8E9CA3',.02),0,.35+i*.16,.84));h.add(at(sign('চাকরির বাজার',{size:.55,bg:'yellow',fg:'ink'}),0,3.25,.95));at(h,.4,0,-1,0,.12);S.add(h);S.add(at(box(4.8,.3,2,'#1D243A',.04),.4,4.15,-1,0,.12,.04));
 for(let i=0;i<9;i++)S.add(limb([-3.4+i*.8,.03,.95-(i%2)*.4],[-2.6+i*.8,.03,.95-((i+1)%2)*.4],.045,'ink'));S.add(at(sc(person({shirt:'blue',mood:'sad',cap:1,look:.5}),1.15),-2.1,0,1.1));
return S;}},
{id:'31-no',build(st,K){const{at,G,text,line,HL,person,sc,box,dbag,cash,sign,cyl}=K;const S=K.studio(st,{frame:[0, 5.6, -2.1, 4.2],bg:'green',cam:[0,2.9,14.5],look:[0,2.6,0]});
 const g=new K.THREE.MeshPhysicalMaterial({color:'#DDF3FF',transparent:true,opacity:.3,roughness:.05,side:2});const pl=box(2.6,1.7,2.1,g,.05);at(pl,-1.85,.85,0);S.add(pl);S.add(at(sc(person({shirt:'orange',mood:'flat',armR:[[.5,1.6,.1],[.42,2.05,.3]]}),1.1),-1.85,1.7,0,0,.15));S.add(at(sign('না',{size:1.05,bg:'red',d:.2,pad:.35}),-1.05,4.55,.4,0,.1,-.08));
 const p=person({shirt:'#7A6A55',mood:'sad',tiltHead:.45,armL:[[-.55,1.5,.05],[-.45,2.05,-.05]],armR:[[.55,1.5,.05],[.45,2.05,-.05]]});at(sc(p,1.1),1.9,0,.2);S.add(p);[['wood',1.7,.7],['#C79A63',1.45,.65],['wood',1.6,.6],['#C79A63',1.2,.6]].reduce((y,[c,w,h],i)=>{S.add(at(box(w,h,1.1,c,.05),1.9+Math.sin(i*2)*.1,y+h/2,.15,0,i*.13));return y+h},2.42);
return S;}},
{id:'31b-bricks',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'bricks',{});return S;}},
{id:'32a-office',build(st,K){const{at,person,line,HL,sc,text}=K;const S=K.photo(st,'office',{});return S;}},
{id:'32-mirror',build(st,K){const{at,G,person,box,line,HL,sc,dbag}=K;const S=K.studio(st,{frame:[0, 5.2, -2.8, 3],bg:'#1B2B63',cam:[-3.6,2.9,13.6],look:[.2,2.6,0],amb:.6});
 const f=G(at(box(3.3,4.9,.18,'gold',.08,{metalness:.4,roughness:.35}),0,2.45,0),at(box(2.9,4.5,.2,'#8FC4D8',.04,{roughness:.15}),0,2.45,.02));at(f,.9,0,-1.3,0,-.1);S.add(f);
 const r=person({shirt:'red',mood:'flat',armR:[[.42,1.12,.02],[.38,.82,.08]]});const bg=dbag('ink','ফুড');at(sc(bg,.8),0,1.35,-.4);r.add(bg);at(sc(r,1.5),.9,.25,-.95,0,-.1);r.scale.z=.35;S.add(r);S.add(at(sc(person({shirt:'paper',mood:'flat'}),1.5),-1.35,0,2.2,0,PI*.86));
return S;}},
{id:'32c-wait',wm:'ink',build(st,K){const{at,G,person,line,HL,sc,cyl,tor,limb,tag}=K;const S=K.studio(st,{frame:[0,6,-2.2,4.3],bg:'mint',cam:[1.8,2.8,14],look:[0,2.6,0]});
 const c=G(at(cyl(2.55,.3,'paper'),0,0,0,PI/2),tor(2.55,.2,'red'),limb([0,0,.25],[0,1.6,.25],.08,'ink'),limb([0,0,.25],[1.15,-.55,.25],.1,'ink'),at(cyl(.18,.12,'red'),0,0,.3,PI/2));for(let i=0;i<12;i++){const a=i*PI/6;c.add(at(K.box(.12,i%3?.25:.45,.06,'ink',.01),Math.sin(a)*2.1,Math.cos(a)*2.1,.18,0,0,-a));}at(c,.5,3.2,-1.4);S.add(c);S.add(at(sc(sitOnChair(K,{shirt:'red',mood:'flat',look:.2},{c:'blue',back:'#1B369B'}),1.25),-1.3,0,1,0,.25));[['ধার','red','paper',2.0,.7,.1]].forEach(([t,b,f,x,y,r])=>S.add(at(tag(t,{size:.42,bg:b,fg:f}),x,y,1.3,0,0,r)));
return S;}},
{id:'33-answer',build(st,K){const{at,person,line,HL,sc}=K;const S=K.studio(st,{frame:[0, 3, -2.5, 1.8],bg:'#07080D',floor:'#10131D',cam:[0,5.5,16],look:[0,2.2,0],amb:.12,keyI:.15,rimI:.3,env:.12});
 const c=sc(sitOnChair(K,{shirt:'red',mood:'flat',tiltHead:.3},{c:'red'}),1.25);at(c,0,0,0,0,.25);S.add(c);S.spot([0,12,2],[0,0,0],330,.17);
return S;}},
{id:'34a-system',build(st,K){const{at,G,person,box,line,HL,sc}=K;const S=K.studio(st,{frame:[0,7.45,-2.3,4.15],bg:'#0E8F8A',cam:[2.8,3.6,16],look:[0,3,0]});
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){const hero=r==1&&c==2;const x=-4+c*2,y=.05+r*2.45;S.add(at(box(1.9,2.35,.1,hero?'yellow':'#0A5F5C',.04),x,y+1.18,-.75));for(const s of[-1,1])S.add(at(box(.1,2.35,1.5,'paper',.02),x+s*.98,y+1.18,0));S.add(at(box(2.05,.1,1.5,'paper',.02),x,y,0));S.add(at(sc(person({shirt:hero?'red':'#5E7F86',mood:hero?'sad':'flat',cap:1}),.88),x,y+.05,0));}S.add(at(box(10.1,.1,1.5,'paper',.02),0,7.4,0));
return S;}},
{id:'34-certdrop',wm:'ink',build(st,K){const{at,G,certificate,tag,line,HL,sc,shape,person,rnd}=K;const S=K.studio(st,{frame:[0, 5.9, -2.1, 4.5],bg:'yellow',cam:[2.4,3,14.5],look:[0,2.8,0]});
 const pts=[[-3.4,5.6],[-1.9,5],[-1.1,5.35],[.3,3.3],[1,3.8],[2.5,1.55]];for(let i=0;i<5;i++)S.add(K.limb([...pts[i],-1.2],[...pts[i+1],-1.2],.15,'red'));S.add(at(K.cone(.42,.8,'red'),2.75,1.18,-1.2,0,0,-PI+.6));
 const c=sc(certificate(1.7,1.2),1.75);at(c,-.35,2.35,.4,-.12,.2,-.2);S.add(c);S.add(at(tag('দাম কমছে',{size:.52,bg:'red',fg:'paper'}),1.35,3.95,1,0,-.1,-.2));for(let i=0;i<5;i++)S.add(at(sc(certificate(),.55),-2.8+i*1.4,.12+rnd(i)*.1,1.5+rnd(i+2)*.9,-PI/2+.05,0,rnd(i)*3));
return S;}},
{id:'35-chair',build(st,K){const{at,G,line,HL,sc,box,rnd,limb}=K;const S=K.studio(st,{frame:[0,4.5,-1.35,2.7],bg:'red',cam:[3,2.6,13.5],look:[0,2.5,0]});
 const c=sc(sitOnChair(K,{shirt:'yellow',mood:'flat',armL:[[-.5,.95,.1],[-.52,.66,.2]],armR:[[.5,.95,.1],[.52,.66,.2]]},{c:'ink',back:'#232838',leg:'wood',broken:1}),1.95);at(c,0,-.12,0,.05,-.4,-.1);S.add(c);
 S.add(at(limb([0,0,0],[.35,.03,.75],.1,'wood'),1.35,.1,1.8));for(let i=0;i<14;i++)S.add(at(box(.05+rnd(i)*.16,.04,.06,'wood',.01),.6+rnd(i+3)*1.9,.03,.9+rnd(i+8)*1.6,0,rnd(i)*3));
return S;}},
];
