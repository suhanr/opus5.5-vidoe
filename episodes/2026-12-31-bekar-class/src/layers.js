// Puts one shot together: illustrated or painted world, printed-look 3D cast, hand-drawn 2D in front.
import * as K from './kit.js';import{U,inkify,ground,addFace,setFace}from'./ink.js';import{Pen,P,sg,cl,lerp,h}from'./draw2d.js';import{BACK,FRONT,INS,FACE,BG,clip}from'./art.js';const{THREE}=K;
export function makeLayers(W,H){const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;const m=new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthTest:false,depthWrite:false,premultipliedAlpha:true});t.premultiplyAlpha=true;const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));return{c,t,s,pen:new Pen(c.getContext('2d'),W,H),key:''}};U.res.value.set(W,H);return{back:mk(),front:mk(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1)}}
// move the cyclorama out, bring the drawn world in
export function dress(S,id,sid){const b=BG[id]||BG[sid]||{};S.art=b;S.scene.background=null;
 const cyc=[];S.scene.traverse(o=>o.userData.cyc&&cyc.push(o));cyc.forEach(o=>o.parent.remove(o));
 if(b.ill){if(!S.bg){K.backdrop(S,b.ill,{flat2:1,zoom:b.z||1.1,px:b.x||0,py:b.y||0});S.ill=1}S.ph.flat2.value=1;S.ph.dust.value=b.dust??0;if(b.wash){const c=new THREE.Color(b.wash[0]).convertLinearToSRGB();S.ph.wash.value.set(c.r,c.g,c.b,b.wash[1])}S.gain0=b.gain||1}
 else if(S.bg){S.ph.flat2.value=.6}
 S.bgcol=b.col||null;S.scene.add(ground(b.shadow??.45,b.sc||'#1A1030'));S.scene.traverse(o=>{if(o.userData.rig)addFace(o)});inkify(S.scene);S.base=S.cam.position.clone().sub(S.look)}
const v=new THREE.Vector3();
export function play(st,L,S,id,d,t,an,P2){U.T.value=Math.floor(t*8);U.dim.value=an.dimk();
 // full-frame drawn insert: no 3D needed
 const ins=(INS[id]||[]).find(q=>t>=q.a&&t<q.b),full=ins&&t-ins.a>=.24&&ins.b-t>=.2;
 const ctx={S,d,t,id,cam:S.cam,pt:(o,y=0)=>{o.updateWorldMatrix(true,false);v.set(0,y,0).applyMatrix4(o.matrixWorld).project(S.cam);return[v.x*4,-v.y*5]},head:i=>{const p=an.people[i];const H=p.userData.rig.head;H.updateWorldMatrix(true,false);v.set(0,.12,0).applyMatrix4(H.matrixWorld).project(S.cam);const s=new THREE.Vector3(0,.45,0).applyMatrix4(H.matrixWorld).project(S.cam);return[v.x*4,-v.y*5,Math.abs(s.y-v.y)*5/.33]}};
 const paint=(y,f,k)=>{const key=k+Math.round(t*60);if(y.key!==key){y.pen.begin(t);f(y.pen);y.t.needsUpdate=true;y.key=key}st.r.render(y.s,L.cam);st.r.clearDepth()};
 st.r.clear();
 const over=()=>{if(ins)(S.heads||[]).forEach(g=>g.visible=false);st.r.render(S.over,S.ocam)};if(full){paint(L.front,p=>ins.f(p,t-ins.a,ins.b-ins.a,ctx),id+'i');over();return}
 // faces
 const fk=FACE[id]||{};an.people.forEach((p,i)=>{if(!p.userData.rig.face)return;let e=null,lx,ly;for(const k of fk[i]||fk.all||[])if(t>=k[0]){e=k[1];lx=k[2];ly=k[3]}const b=((t+.6+i*.77)%2.9);setFace(p,e,lx,ly,b<.1?0:1)});
 if(id==='01-hook'){const q=1-sg(t,2.25,.55,'io');S.cam.setViewOffset(1080,1350,0,-155*q,1080,1350)}
 S.cam.updateMatrixWorld();
 if(S.bg){if(S.ill){const r=v.copy(S.cam.position).sub(S.look),yaw=Math.atan2(r.x,r.z)-Math.atan2(S.base.x,S.base.z),dol=S.base.length()/Math.max(.1,r.length());const u=S.ph,z=(S.art.z||1.1)*(1+.45*(dol-1)),lim=(z-1)*4;u.z.value=Math.max(1.02,z);u.p.value.set(cl((S.art.x||0)-yaw*7-an.sh()[0]*1.2,-lim,lim),cl((S.art.y||0)-an.sh()[1]*1.2,-(z-1)*5,(z-1)*5));u.off.value.set(yaw*.10+Math.sin(t*.8)*.002,0);u.time.value=t;u.gain.value=S.gain0*lerp(.32,1,cl(U.dim.value))}
  st.r.render(S.bg,S.bgcam);st.r.clearDepth()}
 const bf=BACK[id]||BACK[S.sid];if(bf||!S.bg)paint(L.back,p=>{if(!S.bg)base(p,S,t,U.dim.value);if(bf)bf(p,t,d,ctx)},id+'b');
 st.r.render(S.scene,S.cam);st.r.clearDepth();
 const ff=FRONT[id];if(ff||ins)paint(L.front,p=>{if(ff){p.x.save();ff(p,t,d,ctx);p.x.restore()}if(ins){p.x.save();clip(p,ins,t);ins.f(p,t-ins.a,ins.b-ins.a,ctx);p.x.restore()}},id+'f');
 over()}
// painted backdrop for scenes without an illustration
function base(p,S,t,dim){const b=S.art,c=b.col||S.bgc||'#119DA4',c2=b.c2||'#00000022';p.fill(c);const k=b.k||'dots';
 if(k==='rays')p.rays(b.cx||0,b.cy||0,b.n||14,t*(b.sp??.12),null,c2);
 if(k==='stripes'){p.x.save();p.x.rotate(-.5);p.x.fillStyle=c2;for(let i=-9;i<10;i++)p.x.fillRect(-9,i*1.1+((t*.25)%1)*1.1,18,.55);p.x.restore()}
 if(k==='blobs')for(let i=0;i<7;i++)p.circ((h(i)-.5)*8,(h(i,3)-.5)*10+.15*Math.sin(t*.8+i),.9+1.3*h(i,5),{fill:c2,w:0,wob:.01});
 if(b.floor){p.x.fillStyle=b.floor;p.x.fillRect(-4.1,b.fy??2.6,8.2,8)}
 p.dots(-4,1.2,8,3.9,(u,v)=>v*.75,'#00000030',.2);p.dots(-4,-5,8,3.2,(u,v)=>(1-v)*.5,'#FFFFFF22',.2);
 if(dim<.98){p.x.fillStyle=`rgba(14,10,34,${(1-dim)*.72})`;p.x.fillRect(-4.1,-5.1,8.2,10.2)}}
