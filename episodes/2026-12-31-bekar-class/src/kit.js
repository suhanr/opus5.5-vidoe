// 3D kit: studio, palette, HarfBuzz-shaped extruded Bangla type, people and props.
import * as THREE from 'three';
import * as hb from 'harfbuzzjs';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {THREE};
export const C={yellow:'#FFC800',green:'#0B6B45',red:'#E3371E',ink:'#12151E',paper:'#F6EEDD',teal:'#138C93',pink:'#F58BA0',blue:'#2447C9',orange:'#FF7A1A',mint:'#9FD8B4',wood:'#B5713A',dwood:'#6E3F20',skin:'#A9683F',hair:'#17120F',grey:'#8A8F9C',note:'#4FA56B',gold:'#F2A81D',white:'#FFFFFF',tin:'#A9B7BD'};
const mats={};
export const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new THREE.MeshStandardMaterial({color:C[c]||c,roughness:.62,metalness:0,...o}));};
export const G=(...k)=>{const g=new THREE.Group();k.flat().forEach(x=>x&&g.add(x));return g;};
export const at=(o,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o;};
export const sc=(o,s)=>{o.scale.setScalar(s);return o;};
const mesh=(g,c,o)=>{const m=new THREE.Mesh(g,typeof c==='string'?M(c,o):c);m.castShadow=m.receiveShadow=true;return m;};
export const box=(w,h,d,c,r=.03,o)=>mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),c,o);
export const cyl=(r,h,c,r2=r,o,seg=36)=>mesh(new THREE.CylinderGeometry(r2,r,h,seg),c,o);
export const sph=(r,c,o)=>mesh(new THREE.SphereGeometry(r,32,24),c,o);
export const tor=(R,r,c,arc=Math.PI*2,o)=>mesh(new THREE.TorusGeometry(R,r,16,64,arc),c,o);
export const cone=(r,h,c,seg=36,o)=>mesh(new THREE.ConeGeometry(r,h,seg),c,o);
export const limb=(a,b,r,c)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);const m=mesh(new THREE.CapsuleGeometry(r,d.length(),6,16),c);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;};
export const shape=(pts,depth,c,bevel=.02,o)=>{const s=pts instanceof THREE.Shape?pts:new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:20});g.translate(0,0,-depth/2);return mesh(g,c,o);};

// ---------- type (flat)
const flats={};export const flat=c=>flats[c]||(flats[c]=new THREE.MeshBasicMaterial({color:C[c]||c,toneMapped:false,side:THREE.DoubleSide}));
const fonts={};
export async function loadFonts(){for(const[k,f]of[['press','press'],['pressi','press-i'],['say','sayed'],['sayi','sayed-i']]){const b=await(await fetch('/fonts/'+f+'.ttf')).arrayBuffer();const face=new hb.Face(new hb.Blob(b));fonts[k]={font:new hb.Font(face),upem:face.upem,c:{}};}}
function glyphShapes(F,id){if(F.c[id])return F.c[id];const d=F.font.glyphToPath(id);if(!d)return F.c[id]=[];const r=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
 // contours keep font winding: outer/hole decided by nesting
 return F.c[id]=r.paths.flatMap(p=>SVGLoader.createShapes(p));}
export function text(str,{size=1,depth=.16,color='paper',side,font='press',align='c',bevel=.012,track=0,mat,shadow}={}){
 const F=fonts[font],b=new hb.Buffer();b.addText(str);b.guessSegmentProperties();hb.shape(F.font,b);
 const I=b.getGlyphInfos(),P=b.getGlyphPositions(),k=size/F.upem,g=new THREE.Group();let x=0;
 const m0=mat||flat(color);
 I.forEach((n,i)=>{const sh=glyphShapes(F,n.codepoint);if(sh.length){const ge=new THREE.ShapeGeometry(sh,8);const m=new THREE.Mesh(ge,m0);m.scale.setScalar(k);m.position.set((x+P[i].xOffset)*k,P[i].yOffset*k,depth/2+.004);m.userData.glyph=i;g.add(m);if(shadow)for(const[q,z]of[[.022,-.01],[.05,-.012]]){const s2=new THREE.Mesh(ge,flat('ink'));s2.scale.setScalar(k);s2.position.set(m.position.x+size*q,m.position.y-size*q*1.1,m.position.z+z);s2.userData.glyph=i;g.add(s2)}}x+=P[i].xAdvance+track*F.upem;});
 const w=x*k,o=align==='c'?-w/2:align==='r'?-w:0;g.children.forEach(m=>m.position.x+=o);
 const r=G(g);r.userData={w,size};return r;}
// a kinetic line: [['word',hl?]...]; hl = {bg,fg} marker slab that the word sits on
export function line(parts,{size=1,color='paper',side,align='c',gap=.24,depth=.16,font='press',tilt=0}={}){
 const g=new THREE.Group();let x=0;
 for(const p of parts){const[s,h]=Array.isArray(p)?p:[p];const pad=h?size*.17:0;const sz=size*((h&&h.k)||1);
  const t=text(s,{size:sz,depth,color:h?(h.fg||'ink'):color,side:h?h.side:side,font:(h&&h.font)||font,align:'l',shadow:!h&&color!=='ink'});const w=t.userData.w;
  const u=G();if(h&&h.bg){const b=new THREE.Mesh(new THREE.PlaneGeometry(w+pad*2,sz*1.16),flat(h.bg));b.position.set(w/2+pad,sz*.31,-.05);b.rotation.z=h.rz||0;const b2=new THREE.Mesh(b.geometry,flat('ink'));b2.position.set(sz*.07,-sz*.08,-.01);b.add(b2);u.add(b);}
  t.position.x=pad;u.add(t);u.position.x=x;g.add(u);x+=w+pad*2+size*gap;}
 x-=size*gap;const o=align==='c'?-x/2:align==='r'?-x:0;g.children.forEach(u=>u.position.x+=o);g.rotation.z=tilt;g.userData={w:x,size};return g;}
export const HL=(bg='yellow',fg='ink',e={})=>({bg,fg,...e});

// ---------- people  (origin at feet; ~2.1 tall)
export function person({shirt='orange',pants='#26304A',skin='skin',hair='hair',pose='stand',armL,armR,mood='sad',cap,look=0,tiltHead=0,old=false,sari=false}={}){
 const g=G(),sit=pose==='sit',hip=sit?.62:.82,sh=hip+.62;
 const pr=[[0,.0],[.285,.0],[.3,.03],[.292,.2],[.275,.42],[.25,.54],[.19,.63],[.1,.68],[0,.7]].map(p=>new THREE.Vector2(...p));const body=mesh(new THREE.LatheGeometry(pr,36),shirt);body.position.y=hip+.03;body.scale.z=.8;const hp=sph(.262,sari?shirt:pants);hp.scale.set(1,.7,.8);at(hp,0,hip+.05,0);g.add(body,hp,at(cyl(.1,.14,skin),0,sh+.06,0));
 const piv=(x,y,z,...m)=>{const P=G(),I=G(...m);P.position.set(x,y,z);I.position.set(-x,-y,-z);P.add(I);g.add(P);return P;};const rig={body,legs:[],arms:[],eyes:[],sit,hip,sh};
 if(sari){const s=cyl(.42,hip+.25,shirt,.25);s.position.y=(hip+.25)/2;g.add(s);}
 else for(const s of[-1,1]){if(sit){rig.legs.push(piv(s*.16,hip+.06,.5,limb([s*.16,hip+.06,.52],[s*.16,.1,.52],.1,pants),at(box(.2,.13,.36,'ink',.06),s*.16,.06,.6)));g.add(limb([s*.14,hip+.08,0],[s*.16,hip+.06,.5],.115,pants));}
 else rig.legs.push(piv(s*.14,hip+.05,0,limb([s*.14,hip+.05,0],[s*.15,.15,0],.115,pants),at(box(.2,.13,.36,'ink',.06),s*.15,.065,.07)));}
 const L=armL||(sit?[[-.42,hip+.3,.16],[-.2,hip+.16,.42]]:[[-.4,hip+.3,.02],[-.38,hip,.08]]),R=armR||(sit?[[.42,hip+.3,.16],[.2,hip+.16,.42]]:[[.4,hip+.3,.02],[.38,hip,.08]]);
 for(const[s,A]of[[-1,L],[1,R]]){rig.arms.push(piv(s*.27,sh-.06,0,limb([s*.27,sh-.06,0],A[0],.09,shirt),limb(A[0],A[1],.075,skin),at(sph(.095,skin),...A[1])));}
 const H=G();H.position.y=sh+.36;H.rotation.set(tiltHead,look,0);
 const head=sph(.3,skin);head.scale.set(.95,1.08,.95);const hr=mesh(new THREE.SphereGeometry(.325,32,20,0,Math.PI*2,0,Math.PI*.5),old?'#D9D5CC':hair);hr.position.set(0,.05,-.035);hr.rotation.x=-.32;hr.scale.set(1,1.05,1);
 H.add(head,hr,...(old||cap||sari?[]:[[-.13,.27,.17,.13],[.03,.3,.17,.14],[.17,.26,.14,.12]].map(([x,y,z,r])=>{const q=sph(r,hair);q.scale.set(1.15,.62,1);return at(q,x,y,z,.4,0,-.25)})),at(sph(.07,skin),-.29,-.02,0),at(sph(.07,skin),.29,-.02,0),at(sph(.045,skin),0,-.04,.29));
 if(sari){H.add(at(sph(.16,hair),0,.05,-.33));}
 for(const s of[-1,1]){const ey=at(sph(.036,'ink',{roughness:.2}),s*.115,.03,.262);rig.eyes.push(ey);H.add(ey);const b=box(.12,.028,.03,old?'#C9C4B8':'hair',.01);at(b,s*.12,.125,.262,0,0,mood==='sad'?-s*.35:mood==='angry'?s*.4:0);H.add(b);}
 const mo=tor(.06,.013,'#5A2A1C',Math.PI);at(mo,0,mood==='happy'?-.11:-.17,.255,0,0,mood==='happy'?Math.PI:0);if(mood==='flat'){mo.scale.y=.1}H.add(mo);
 if(cap){H.add(gradcap());}
 g.add(H);rig.head=H;rig.mouth=mo;g.userData.o={shirt,skin,mood,old,sari,pants};g.userData.head=H;g.userData.rig=rig;return g;}
export const gradcap=(c='ink')=>{const g=G(at(cyl(.27,.18,c,.29),0,.27,0),at(box(.86,.05,.86,c,.02),0,.38,0,0,Math.PI/4),limb([0,.42,0],[.42,.41,.1],.014,'gold'),limb([.42,.41,.1],[.42,.18,.1],.014,'gold'),at(cyl(.045,.12,'gold',.02),.42,.13,.1));return g;};

// ---------- props
export function chair({c='red',leg='dwood',broken=0,back='#C52C16'}={}){const g=G();g.add(at(box(1.05,.12,1,c,.05),0,.62,0));
 for(const[x,z]of[[-.44,-.42],[.44,-.42],[-.44,.42],[.44,.42]]){if(broken&&x>0&&z>0){g.add(limb([x,.56,z],[x+.02,.36,z],.05,leg));continue}g.add(limb([x,.56,z],[x*1.08,.04,z*1.08],.05,leg));}
 for(const x of[-.44,.44])g.add(limb([x,.62,-.44],[x,1.72,-.56],.05,leg));
 for(const y of[1,1.28,1.58])g.add(at(box(.94,.16,.06,back,.03),0,y,-.44-.12*(y-.62)/1.1,-.1));return g;}
export function note({w=1.5,h=.68,big='৫০০'}={}){const g=G(box(w,.035,h,'note',.01));const b=box(w-.14,.012,h-.14,'#BFE3BE',.005);b.position.y=.018;const t=text(big,{size:.24,depth:.01,color:'green',bevel:0});at(t,w*.18,.032,.08,-Math.PI/2);const c=cyl(.17,.012,'#7CC08D');at(c,-w*.24,.024,0);g.add(b,t,c);return g;}
export function cash(n,o={}){const g=G();for(let i=0;i<n;i++){const r=(s)=>((Math.sin(i*91.7+s*37)*43758.5)%1);const a=box(1.5,.16,.68,i%2?'note':'#3F9360',.02);const s=box(.24,.166,.69,'paper',.01);const u=G(a,s);at(u,r(1)*.06*(o.mess||1),.08+i*.165,r(2)*.05*(o.mess||1),0,r(3)*.09*(o.mess||1),0);g.add(u);}const t=note();t.position.y=n*.165+.01;g.add(t);g.userData.h=n*.165;return g;}
export const coin=(r=.3,h=.09)=>G(cyl(r,h,'gold',r,{metalness:.55,roughness:.32}),at(tor(r*.78,.015,'#C98512',Math.PI*2,{metalness:.5,roughness:.4}),0,h/2,0,Math.PI/2));
export function coins(n,r=.3){const g=G();for(let i=0;i<n;i++)g.add(at(coin(r),Math.sin(i*7.3)*.03,.045+i*.092,Math.cos(i*4.1)*.03));return g;}
export function book(w,h,d,c){return G(box(w,h,d,c,.02),at(box(w-.02,h-.07,d-.05,'#FBF5E6',.01),.035,0,.0),at(box(.03,h*.9,d*.5,'gold',.005),-w/2-.001,0,0));}
export function books(list){const g=G();let y=0;list.forEach(([w,h,c,tx,tc],i)=>{const b=book(w,h,.95,c);const u=G(b);if(tx){const t=text(tx,{size:h*.72,depth:.02,color:tc||'paper',bevel:.004});at(t,0,-h*.2,.49);u.add(t)}at(u,Math.sin(i*5)*.07,y+h/2,0,0,Math.sin(i*3.1)*.12);g.add(u);y+=h;});g.userData.h=y;return g;}
export function table(w=3,d=1.4,h=1.1,c='wood'){const g=G(at(box(w,.12,d,c,.04),0,h,0));for(const x of[-1,1])for(const z of[-1,1])g.add(at(box(.13,h,.13,'dwood',.03),x*(w/2-.14),h/2,z*(d/2-.14)));return g;}
export function certificate(w=1.7,h=1.2,big='সনদ'){const g=G(box(w,h,.05,'paper',.02));const f=box(w-.16,h-.16,.052,'#FFF9EA',.01);g.add(f);for(const[a,b,x,y]of[[w-.1,.03,0,h/2-.06],[w-.1,.03,0,-h/2+.06],[.03,h-.1,w/2-.06,0],[.03,h-.1,-w/2+.06,0]])g.add(at(box(a,b,.07,'gold',.005),x,y,0));const t=text(big,{size:h*.27,depth:.03,color:'green'});at(t,0,h*.16,.04);g.add(t);for(const[y,l]of[[.0,.62],[-.13,.5]])g.add(at(box(w*l,.03,.06,'#B9AE94',.005),0,y*h,0));g.add(at(cyl(.13,.05,'red'),w*.3,-h*.28,.04,Math.PI/2),at(box(.09,.24,.03,'red',.01),w*.3-.05,-h*.28-.16,.03,0,0,-.2),at(box(.09,.24,.03,'red',.01),w*.3+.05,-h*.28-.16,.03,0,0,.2));return g;}
export function tag(str,{size=.4,bg='yellow',fg='ink',pad=.2}={}){const t=text(str,{size,depth:.05,color:fg,bevel:.006});const w=t.userData.w+pad*2.4,h=size*1.35;const s=new THREE.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.lineTo(-w/2-h*.42,0);s.closePath();const ho=new THREE.Path();ho.absarc(-w/2-.02,0,h*.1,0,Math.PI*2);s.holes.push(ho);const g=G(shape(s,.07,bg,.015));at(t,0,-size*.3,.08);g.add(t);return g;}
export function sign(str,{size=.5,bg='red',fg='paper',pad=.3,d=.14,h}={}){const t=text(str,{size,depth:.05,color:fg,bevel:.006});const w=t.userData.w+pad*2;const g=G(box(w,h||size*1.5,d,bg,.05));at(t,0,-size*.3,d/2+.03);g.add(t);g.userData.w=w;return g;}
export function bubble(lines,{size=.42,bg='paper',fg='ink',tail=-1}={}){const g=G();const T=lines.map(l=>text(l,{size,depth:.05,color:fg,bevel:.006}));const w=Math.max(...T.map(t=>t.userData.w))+size*1.2,h=size*1.25*lines.length+size*.6;g.add(box(w,h,.18,bg,.09));T.forEach((t,i)=>{at(t,0,h/2-size*(1.05+i*1.25),.12);g.add(t)});const tl=shape([[0,0],[.45,0],[.1*tail,-.5]],.12,bg,.03);at(tl,tail*w*.28-.2,-h/2+.05,0);g.add(tl);return g;}
export function tin(w=4,d=2.6,c='tin'){const n=Math.round(w*7),pts=[];for(let i=0;i<=n*4;i++){pts.push([-w/2+i*w/(n*4),Math.sin(i/4*Math.PI*2)*.05])}for(let i=n*4;i>=0;i--)pts.push([-w/2+i*w/(n*4),Math.sin(i/4*Math.PI*2)*.05-.035]);return shape(pts,d,c,0,{metalness:.55,roughness:.38});}
export function cup(c='paper'){const g=G(at(cyl(.13,.3,'#C9762B',.17,{roughness:.25}),0,.16,0),at(cyl(.145,.33,c,.19,{transparent:true,opacity:.35,roughness:.1}),0,.165,0));return g;}
export function phone(){return G(box(.8,1.55,.09,'ink',.08),at(box(.7,1.4,.02,'#1E8A62',.05),0,0,.045));}
export function dbag(c='pink',label='ফুড'){const g=G(box(1.05,1.1,.8,c,.09),at(box(1.07,.08,.82,'paper',.03),0,.28,0));const t=text(label,{size:.42,depth:.04,color:'paper'});at(t,0,-.28,.42);g.add(t);return g;}
export function lamp(){return G(at(cyl(.26,.06,'ink'),0,.03,0),limb([0,.05,0],[-.1,.75,0],.03,'ink'),limb([-.1,.75,0],[.3,1.15,.1],.03,'ink'),at(cone(.24,.3,'red'),.38,1.08,.12,0,0,.5));}
export function house(c='teal',r='red'){const g=G(at(box(1.8,1.2,1.4,c,.04),0,.6,0),at(box(.42,.75,.06,'dwood',.02),0,.38,.7),at(box(.36,.36,.06,'yellow',.02,{emissive:'#FFC21A',emissiveIntensity:.5}),-.58,.7,.7),at(box(.36,.36,.06,'yellow',.02,{emissive:'#FFC21A',emissiveIntensity:.5}),.58,.7,.7));g.add(at(shape([[-1.15,0],[1.15,0],[0,.8]],1.7,r,.02),0,1.2,0));return g;}
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};

// ---------- stage
export function makeStage(canvas,W,H){
 const r=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.setPixelRatio(1);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=.92;r.autoClear=false;
 const pm=new THREE.PMREMGenerator(r),env=pm.fromScene(new RoomEnvironment(),.04).texture;
 return{r,env,W,H,render(S){r.clear();r.toneMappingExposure=S.exposure||.92;if(S.bg){r.render(S.bg,S.bgcam);r.clearDepth();}r.render(S.scene,S.cam);r.clearDepth();r.render(S.over,S.ocam);}};}
// free area for the picture in overlay units and how much closer than the original framing it may go
const LAY={box:[-3.9,3.7],zoom:1.2};export function layout(box,zoom=1.2){LAY.box=box;LAY.zoom=zoom;}
export function studio(st,{bg='yellow',floor,cam=[0,3,14],look=[0,1.8,0],fov=30,frame,key=[5,9,7],keyI=2.7,keyC='#FFF3DC',amb=.75,rim='#FFFFFF',rimI=1.2,env=.55,wall=true,fog,exposure}={}){
 if(frame){const[wb,wt,ob,ot]=frame,[lb,lt]=LAY.box,u=Math.max((wt-wb)/(lt-lb),(wt-wb)/(ot-ob)/LAY.zoom),cy=(wb+wt)/2-(lb+lt)/2*u,d=Math.hypot(cam[0]-look[0],cam[2]-look[2]);cam=[cam[0],cam[1]-look[1]+cy,cam[2]];look=[look[0],cy,look[2]];fov=2*Math.atan(5*u/d)*180/Math.PI;}
 const scene=new THREE.Scene();scene.environment=st.env;scene.environmentIntensity=env;const col=new THREE.Color(C[bg]||bg);scene.background=col;
 // cyclorama: floor + curved wall in one flat colour world
 if(wall){const p=new THREE.Shape();const R=4,B=-9;const g=new THREE.PlaneGeometry(120,1,1,60);const a=g.attributes.position;const uv=[];for(let i=0;i<a.count;i++){const v=.5-a.getY(i);let z,y;const L=30,arc=R*Math.PI/2,s=v*(L+arc+30);if(s<L){z=B+R+L-s-0;y=0}else if(s<L+arc){const t=(s-L)/R;z=B+R-Math.sin(t)*R;y=R-Math.cos(t)*R}else{z=B;y=R+s-L-arc}a.setY(i,y);a.setZ(i,z)}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:C[floor]||floor||col,roughness:.95,side:THREE.DoubleSide}));m.receiveShadow=true;m.userData.ink=1;m.userData.cyc=1;scene.add(m);}
 scene.add(new THREE.HemisphereLight('#FFFFFF',col.clone().lerp(new THREE.Color('#fff'),.25),amb));
 const k=new THREE.DirectionalLight(keyC,keyI);k.position.set(...key);k.target.position.set(...look);k.castShadow=true;k.shadow.mapSize.set(2048,2048);const q=9;Object.assign(k.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.5,far:40});k.shadow.bias=-.0004;k.shadow.normalBias=.03;k.shadow.radius=5;scene.add(k,k.target);
 const rl=new THREE.DirectionalLight(rim,rimI);rl.position.set(-6,5,-6);scene.add(rl);
 if(fog)scene.fog=new THREE.Fog(C[fog[0]]||fog[0],fog[1],fog[2]);
 const c=new THREE.PerspectiveCamera(fov,st.W/st.H,.1,200);c.position.set(...cam);c.lookAt(...look);
 // overlay for kinetic type: 8 x 10 units
 const over=new THREE.Scene();over.environment=st.env;over.environmentIntensity=.7;over.add(new THREE.HemisphereLight('#fff','#888',1.1));const ol=new THREE.DirectionalLight('#fff',2.2);ol.position.set(-3,5,9);ol.castShadow=false;ol.shadow.mapSize.set(2048,2048);Object.assign(ol.shadow.camera,{left:-5,right:5,top:6,bottom:-6,near:.5,far:30});ol.shadow.radius=4;ol.shadow.bias=-.0005;over.add(ol);
 const oc=new THREE.PerspectiveCamera(2*Math.atan(5/20)*180/Math.PI,st.W/st.H,1,60);oc.position.set(0,0,20);
 const items=[],spots=[];const S={scene,over,cam:c,ocam:oc,exposure,key:k,items,spots,look:new THREE.Vector3(...look),add:(...o)=>(items.push(...o),scene.add(...o),o[0]),put:(o,x,y,{ry=-.16,rx=.06,rz=0,z=0}={})=>{const f=Math.min(1,7.15/(o.userData.w||1));o.scale.setScalar(f);o.position.set(x,y,z);o.rotation.set(0,0,(o.rotation.z||0)+rz);over.add(o);return o;},spot:(p,t,i=60,a=.4,co='#FFE7B8')=>{const s=new THREE.SpotLight(co,i,40,a,.6,1.4);s.position.set(...p);s.target.position.set(...t);s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.bias=-.0005;spots.push(s);scene.add(s,s.target);return s;}};
 return S;}
// real photograph as the world: cover-fit backdrop + shadow-catching floor so the 3D cast can stand inside it
export function photo(st,name,o={}){const S=studio(st,{wall:false,bg:'ink',env:.4,amb:.5,...o});return backdrop(S,name,o);}
export function backdrop(S,name,o={}){const t=IMG[name],dm=IMG[name+'_d'];
 const z=o.zoom||1.06,u={map:{value:t},dep:{value:dm},z:{value:z},p:{value:new THREE.Vector2(o.px||0,o.py||0)},off:{value:new THREE.Vector2()},gain:{value:1},warm:{value:0},lo:{value:.82},hi:{value:.62},time:{value:0},steam:{value:new THREE.Vector4(0,0,0,0)},dust:{value:.5},glow:{value:new THREE.Vector4(0,0,0,0)},flat2:{value:o.flat2||0},flatd:{value:dm&&dm.image&&dm.image.width===2?1:0},wash:{value:new THREE.Vector4(0,0,0,0)}};
 const m=new THREE.Mesh(new THREE.PlaneGeometry(8,10),new THREE.ShaderMaterial({uniforms:u,toneMapped:false,vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 uniform sampler2D map,dep;uniform float z,gain,warm,lo,hi,time,dust;uniform vec2 p,off;uniform vec4 steam,glow,wash;uniform float flat2,flatd;varying vec2 q;
 float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 a){return n(a)*.5+n(a*2.03)*.25+n(a*4.1)*.125+n(a*8.2)*.0625;}
 void main(){vec2 uv=((q-p)/z)/vec2(8.,10.)+.5;vec2 e=uv;if(flatd>.5){e=uv-vec2(0.);}else for(int i=0;i<6;i++){float d=texture2D(dep,clamp(e,0.001,.999)).r;e=mix(e,uv+(d-.45)*off,.6);}
  e=clamp(e,.001,.999);vec3 c=texture2D(map,e).rgb;float D=texture2D(dep,e).r;
  c*=gain;c*=mix(vec3(1.),vec3(1.12,1.,.8),warm);
  float g=length((q-glow.xy)/vec2(1.,1.25));c+=vec3(1.,.72,.35)*glow.w*exp(-g*g/(glow.z*glow.z+.001));
  if(steam.w>0.){vec2 a=q-steam.xy;float hh=a.y/steam.z;if(hh>0.&&hh<1.){a.x+=(fb(vec2(a.y*1.3-time*.9,3.))-.45)*1.3*hh;float w=.12+hh*.5;float s=exp(-a.x*a.x/(w*w))*smoothstep(0.,.12,hh)*smoothstep(1.,.35,hh)*fb(vec2(a.x*2.6,a.y*1.5-time*1.4));c+=vec3(.95,.93,.9)*s*steam.w;}}
  float du=0.;if(dust>.001)for(int k=0;k<3;k++){float fk=float(k);vec2 g2=q*(1.1+fk*.55)+vec2(time*(.12+.05*fk)+off.x*(20.+30.*fk),-time*(.09+.04*fk));vec2 id=floor(g2),f=fract(g2)-.5;float r=h(id+fk*17.);vec2 o2=(vec2(h(id+3.1),h(id+7.7))-.5)*.7+.1*vec2(sin(time*.8+r*9.),cos(time*.6+r*7.));float s=length(f-o2);du+=step(.45,r)*smoothstep(.02+.018*r,.0,s)*(.35+.65*sin(time*1.3+r*20.)*sin(time*1.3+r*20.));}
  c+=vec3(1.,.9,.7)*du*dust;
  float v=length(q/vec2(4.,5.));c*=1.-.32*(1.-flat2)*smoothstep(.55,1.35,v);
  float a1=smoothstep(.2,-5.,q.y)*lo;float a2=smoothstep(1.6,5.,q.y)*hi;c=mix(c,vec3(.02,.025,.05),max(a1,a2));
  c+=(h(q*311.+floor(time*12.))-.5)*.035;if(flat2>.3&&flat2<.9){float l=dot(c,vec3(.3,.59,.11));vec2 hp=mat2(.7071,.7071,-.7071,.7071)*q*(6.2832/.068);float dt=.5+.25*(cos(hp.x)+cos(hp.y));float lv=l*5.;float ql=(floor(lv)+smoothstep(.0,.35,fract(lv)-dt*.65))/5.;vec3 pc=c*(ql+.06)/(l+.06);pc=mix(vec3(dot(pc,vec3(.3,.59,.11))),pc,1.35);c=mix(c,pc,.8);}c=mix(c,wash.rgb*(.35+.9*dot(c,vec3(.3,.59,.11))),wash.a);gl_FragColor=vec4(c,1.);}`}));
 const bg=new THREE.Scene(),c=new THREE.OrthographicCamera(-4,4,5,-5,-1,10);bg.add(m);S.scene.background=null;S.bg=bg;S.bgm=m;S.bgcam=c;S.ph=u;S.phz=z;return S;}
const IMG={};export const addImage=(n,c)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;IMG[n]=t;const g=document.createElement('canvas');g.width=g.height=2;const x=g.getContext('2d');x.fillStyle='#737373';x.fillRect(0,0,2,2);IMG[n+'_d']=new THREE.CanvasTexture(g)};export async function loadImages(n){const l=new THREE.TextureLoader();const g=document.createElement('canvas');g.width=g.height=2;const x=g.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,2,2);const grey=new THREE.CanvasTexture(g);await Promise.all(n.map(async k=>{IMG[k]=await l.loadAsync('/img/'+k+'.jpg').catch(()=>grey);IMG[k+'_d']=await l.loadAsync('/img/'+k+'_d.jpg').catch(()=>grey)}));}
export function watermark(S,color='paper'){const t=text('সোহানুর রহমান',{size:.21,depth:.02,color,align:'r',bevel:0});t.position.set(3.72,4.52,0);const w=t.userData.w,b=new THREE.Mesh(new THREE.PlaneGeometry(w+.22,.34),new THREE.MeshBasicMaterial({color:C[color]===C.ink?'#F6EEDD':'#161226',transparent:true,opacity:.5,toneMapped:false}));b.position.set(3.72-w/2,4.59,-.02);S.over.add(b,t);return t;}
