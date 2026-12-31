// Timeline player: any time T (s) can be drawn. window.frame(T) renders; window.cues() lists every event for the sound mix.
import * as K from './kit.js';import {SCENES} from './scenes.js';import {HEAD,TUNE} from './headlines.js';import {ANIM,TRANS,prep,sg,cl} from './anim.js';import {SHOTS} from './shots.js';
const{THREE}=K;const c=document.getElementById('c');const W=+new URLSearchParams(location.search).get('w')||1080,H=W*1.25;c.width=W;c.height=H;
const byId=Object.fromEntries(SCENES.map(s=>[s.id,s]));let st;const cache=new Map();
// ---- headline: words arrive on their spoken time
function headline(S,id,d){const hs=(HEAD[id]||[]).map((h,hi,all)=>{const g=K.line(h.u.map(([s,co])=>co?[s,K.HL(...co)]:[s]),{size:h.size||1.1,color:h.color||'paper'});S.put(g,0,h.y??-3.95);const s0=g.scale.x,y0=g.position.y;
  const words=g.children.map((u,i)=>{const hl=!!h.u[i][1],pl=hl?u.children[0]:null,tx=u.children[u.children.length-1],gl=[];tx.traverse(m=>{if(m.isMesh&&m.userData.glyph!==undefined)gl.push([m,m.position.clone(),m.scale.x])});const w=pl?pl.geometry.parameters.width:tx.userData.w;return{u,t:h.u[i][2],pl,plx:pl?pl.position.x:0,pw:w,gl,tx,p:u.position.clone(),cx:(pl?pl.position.x:w/2),cy:g.userData.size*.31}});
  const first=words[0].t,out=h.out??99;return t=>{g.visible=t>first-.12&&t<out+.25;if(!g.visible)return;const q=sg(t,out,.22,'in3');g.scale.setScalar(s0*(1+.018*cl(t-first,0,3))*(1-.35*q));g.position.y=y0-2.6*q+.02*Math.sin(t*1.6);
   for(const w of words){const a=t-w.t+.1,fx=h.fx||'pop';w.u.visible=a>0;if(a<=0)continue;let sx=1,dx=0,dy=0,rz=0;
    if(fx==='stamp'){const k=sg(a,0,.17,'in');sx=1+1.5*(1-k)+(a>.17?.07*Math.exp(-(a-.17)*11)*Math.cos((a-.17)*36):0);rz=.14*(1-k)}
    else if(fx==='whip'){dx=-9*(1-sg(a,0,.32,'back'))}
    else if(fx==='rise'){dy=-1.1*(1-sg(a,0,.5,'out'))}
    w.u.scale.setScalar(sx);w.u.rotation.z=rz;w.u.position.set(w.p.x+dx+w.cx*(1-sx),w.p.y+dy+w.cy*(1-sx),0);
    if(w.pl){const k=fx==='stamp'?1:sg(a,0,fx==='rise'?.45:.24,'out');w.pl.scale.x=Math.max(.001,k);w.pl.position.x=w.plx-w.pw/2*(1-k)}
    const n=w.gl.length;w.gl.forEach(([m,p,s],i)=>{if(fx==='stamp'){m.visible=true;return}const b=a-.05-i/n*.16,k=sg(b,0,.28,'back');m.visible=b>0;m.scale.set(s*Math.max(.01,k),s*Math.max(.01,k),s);m.position.y=p.y-.55*(1-sg(b,0,.26,'out'))})}}});
 return t=>hs.forEach(f=>f(t))}
function get(i){if(cache.has(i)){const v=cache.get(i);cache.delete(i);cache.set(i,v);return v}const sh=SHOTS[i],sid=sh.scene||sh.id,s=byId[sid],d=sh.t1-sh.t0,tn=TUNE[sid]||{};K.layout(tn.box||(HEAD[sh.id]?[-2.7,3.8]:[-3.9,3.7]),tn.zoom);const S=s.build(st,K);const an=prep(S,ANIM[sh.id],d);const hd=headline(S,sh.id,d);K.watermark(S,s.wm||'paper');const v={S,sh,d,cues:an.cues,draw(t){an.frame(t);hd(t);st.render(S)}};cache.set(i,v);
 if(cache.size>3){const[k,o]=cache.entries().next().value;cache.delete(k);o.S.scene.traverse(x=>x.geometry&&x.geometry.dispose());o.S.over.traverse(x=>x.geometry&&x.geometry.dispose());o.S.scene.traverse(x=>x.isLight&&x.shadow&&x.shadow.map&&x.shadow.map.dispose())}return v}
// ---- transitions: both shots keep moving, mixed in one shader
const TY={zoom:1,black:2,iris:3,push:4,whip:5,shutter:6,wipe:7,flash:8,spin:9,drain:10};let tA,tB,quad,qs,qc;
function setup(){const mk=()=>{const t=new THREE.FramebufferTexture(W,H);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;return t};tA=mk();tB=mk();qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);qs=new THREE.Scene();
 quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,toneMapped:false,uniforms:{A:{value:tA},B:{value:tB},k:{value:0},ty:{value:0},dir:{value:new THREE.Vector2()},hue:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D A,B;uniform float k,hue;uniform int ty;uniform vec2 dir;varying vec2 v;const vec2 asp=vec2(.8,1.);
 float io(float x){x=clamp(x,0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}
 vec3 acc(float i){return i<.5?vec3(1.,.784,0.):i<1.5?vec3(.89,.216,.118):vec3(.07,.08,.12);}
 vec2 mir(vec2 p){return 1.-abs(1.-mod(p,2.));}
 vec3 S(sampler2D t,vec2 p){return texture2D(t,mir(p)).rgb;}
 void main(){float e=io(k);vec3 c;
  if(ty==1){vec3 s=vec3(0.);float bl=sin(k*3.1416)*.16;for(int i=0;i<10;i++){float f=float(i)/9.;float za=1.+2.2*e*e+bl*f*2.,zb=mix(.55,1.,e)*(1.+bl*f);s+=mix(S(A,.5+(v-.5)/za),S(B,.5+(v-.5)/zb),smoothstep(.42,.58,k));}c=s/10.;}
  else if(ty==2){c=k<.5?S(A,v)*(1.-io(k*2.)):S(B,v)*io(k*2.-1.);}
  else if(ty==3){float d=length((v-.5)*asp),r=e*.78;c=S(A,.5+(v-.5)*(1.-.08*e));float w=.05*sin(k*3.1416);c=mix(c,acc(1.),step(d,r+w*2.));c=mix(c,acc(0.),step(d,r+w));c=mix(c,S(B,.5+(v-.5)*(1.12-.12*e)),step(d,r));}
  else if(ty==4){vec2 o=dir*e;vec2 a=v+o;vec2 b=v+o-dir;bool inb=dir.x!=0.?(dir.x>0.?a.x>1.:a.x<0.):(dir.y>0.?a.y>1.:a.y<0.);float bl=sin(k*3.1416)*.05;vec3 s=vec3(0.);for(int i=0;i<8;i++){vec2 q=dir*bl*(float(i)/7.-.5);s+=inb?S(B,b+q):S(A,a+q);}c=s/8.;float ed=abs(dir.x!=0.?(dir.x>0.?a.x-1.:a.x):(dir.y>0.?a.y-1.:a.y));if(k>0.&&k<1.&&!inb)c*=1.-.35*smoothstep(.16,0.,ed);}
  else if(ty==5){float sp=sin(k*3.1416);vec3 s=vec3(0.);for(int i=0;i<16;i++){float f=float(i)/15.-.5;vec2 q=dir*(f*.55*sp);s+=mix(S(A,v+dir*e*1.2+q),S(B,v-dir*(1.-e)*1.2+q),smoothstep(.4,.6,k));}c=s/16.;}
  else if(ty==6){float n=11.;float y=1.-v.y;float cl=k<.5?io(k*2.):1.-io(k*2.-1.);c=k<.5?S(A,v):S(B,v);if(y<cl){float s=fract((y-cl)*n);vec3 m=mix(vec3(.30,.33,.36),vec3(.62,.66,.68),smoothstep(0.,.5,s)*smoothstep(1.,.6,s));m*=.75+.25*sin(v.x*3.14);if(y>cl-.03)m=vec3(.12,.13,.16);c=m;}}
  else if(ty==7){float d=(v.x*.8+v.y*.5)/1.3;float p=e*1.5-.12;c=S(A,v+vec2(.05*e,0.));if(d<p+.0)c=acc(0.);if(d<p-.11)c=vec3(.965,.933,.867);if(d<p-.19)c=S(B,v-vec2(.06*(1.-e),0.));if(k<=0.)c=S(A,v);if(k>=1.)c=S(B,v);}
  else if(ty==8){float q=k<.35?0.:1.;c=q<.5?S(A,v):S(B,.5+(v-.5)/(1.+.1*exp(-(k-.35)*7.)));float f=q<.5?smoothstep(.0,.35,k)*.3:.75*exp(-(k-.35)*9.);c=mix(c,vec3(1.,.95,.82),f);}
  else if(ty==9){vec3 s=vec3(0.);float bl=sin(k*3.1416)*.35;for(int i=0;i<12;i++){float a=e*1.6+(float(i)/11.-.5)*bl;float za=1.+.9*e,zb=1.+.9*(1.-e);float b=a-1.6;vec2 q=(v-.5)*asp;mat2 ra=mat2(cos(a),sin(a),-sin(a),cos(a)),rb=mat2(cos(b),sin(b),-sin(b),cos(b));s+=mix(S(A,.5+(ra*q)/asp/za),S(B,.5+(rb*q)/asp/zb),smoothstep(.42,.58,k));}c=s/12.;}
  else{vec3 a=S(A,.5+(v-.5)*(1.-.05*e)),b=S(B,.5+(v-.5)*(1.06-.06*e));float g=dot(a,vec3(.3,.59,.11));a=mix(a,vec3(g)*.8,smoothstep(0.,.5,k));c=mix(a,b,smoothstep(.3,1.,k));}
  gl_FragColor=vec4(c,1.);}`}));qs.add(quad)}
const win=i=>{const q=TRANS[SHOTS[i].id]||['cut',0];const d=q[1];return[SHOTS[i].t0-(q[0]==='flash'?.35:.5)*d,SHOTS[i].t0+(q[0]==='flash'?.65:.5)*d,q]};
window.frame=T=>{let i=SHOTS.findIndex(s=>T<s.t1);if(i<0)i=SHOTS.length-1;let j=-1,q=null;for(const n of[i,i+1]){if(n<1||n>=SHOTS.length)continue;const w=win(n);if(w[2][1]>0&&T>w[0]&&T<w[1]){j=n;q=w}}
 if(j<0){get(i).draw(T-SHOTS[i].t0);return SHOTS[i].id}
 const A=get(j-1),B=get(j);A.draw(T-A.sh.t0);st.r.copyFramebufferToTexture(tA);B.draw(T-B.sh.t0);st.r.copyFramebufferToTexture(tB);const u=quad.material.uniforms;u.k.value=(T-q[0])/(q[1]-q[0]);u.ty.value=TY[q[2][0]];u.dir.value.set(q[2][2]||0,-(q[2][3]||0));st.r.clear();st.r.render(qs,qc);return A.sh.id+'>'+B.sh.id};
window.cues=()=>{const o=[];SHOTS.forEach((s,i)=>{const[k,d]=TRANS[s.id]||['cut',0];if(d)o.push({shot:s.id,t:s.t0,kind:'tr-'+k,label:'transition in '+d+' s'});get(i).cues.forEach(q=>o.push({shot:s.id,t:s.t0+q.t,kind:q.kind,label:String(q.label)}));(HEAD[s.id]||[]).forEach(h=>h.u.forEach(([w,,t])=>o.push({shot:s.id,t:s.t0+t,kind:'word-'+(h.fx||'pop'),label:w})))});o.sort((a,b)=>a.t-b.t);return o.map((q,i)=>({id:q.shot+':'+q.kind+':'+i,...q,t:+q.t.toFixed(3)}))};
window.shots=SHOTS;
window.ready=(async()=>{await K.loadFonts();await K.loadImages(['poster','shop','medicine','father','lonely','tea','bricks','office']);st=K.makeStage(c,W,H);setup();return true})();
