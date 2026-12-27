import base64,json,wave,struct,math,random
FPS=30
# source-time plan: speed-ups over waiting, short freezes on each tap
fast=[(3.0,4.0,2),(4.9,7.0,3),(7.4,8.6,2),(10.8,12.4,2),(12.6,13.0,2),(13.8,14.8,2),(16.0,17.0,1.6),(19.4,20.6,2),(22.4,23.4,1.6),(25.2,25.8,2)]
holds={2.6:1.0,4.6:0.9,10.2:1.0,15.2:0.8,18.9:1.0,21.6:0.8,24.8:0.9,26.8:0.8,29.4:1.0}
tl=[];s=0.0;left=dict(holds)
while s<31.0:
    tl.append(round(s,4))
    sp=next((v for a,b,v in fast if a<=s<b),1)
    n=s+sp/FPS
    for h in list(left):
        if s<h<=n:
            tl+= [h]*round(left.pop(h)*FPS); n=h+1/FPS
    s=n
main=len(tl); outro=int(3.0*FPS); total=main+outro
W=[(2.0,2.8,(16,601,271,54)),(4.2,4.9,(16,647,557,79)),(9.4,10.8,(16,914,557,90)),(15.0,15.8,(16,726,557,79)),
   (18.0,19.4,(16,848,557,76)),(21.4,22.0,(16,806,557,79)),(24.0,25.2,(16,845,557,79)),(26.4,26.95,(16,885,557,79)),(28.6,29.7,(16,845,557,79))]
zooms=[]
for a,b,r in W:
    idx=[i for i,t in enumerate(tl) if a<=t<=b]; zooms.append((idx[0],idx[-1],r))
caps=[(0,'','The Dissent এর পেইজে যান'),(1.5,'১','<em>Following</em> বাটনে চাপ দিন'),(3.6,'২','<em>Feed</em> → <em>Favorites</em> (See First)'),
 (12.4,'৩','<em>Following</em> → <em>Content</em>'),(16.0,'৩','<em>All notifications</em> বেছে নিন'),(20.8,'৪','<em>Reels</em> → <em>All notifications</em>'),
 (26.0,'৫','<em>Live Video</em> → <em>All notifications</em>'),(29.8,'✓','হয়ে গেল!')]
capf=[(next(i for i,t in enumerate(tl) if t>=a),n,x) for a,n,x in caps]
data=json.dumps(dict(tl=tl,main=main,total=total,zooms=zooms,caps=capf))
def b(p,m): return f"data:{m};base64,"+base64.b64encode(open(p,'rb').read()).decode()
F="".join(f"@font-face{{font-family:H;font-weight:{w};src:url({b(f'fonts/fontsource-anek-bangla-6.0.0/package/files/anek-bangla-bengali-{w}-normal.woff2','font/woff2')})}}@font-face{{font-family:H;font-weight:{w};src:url({b(f'fonts/fontsource-anek-bangla-6.0.0/package/files/anek-bangla-latin-{w}-normal.woff2','font/woff2')})}}" for w in (600,700,800))
logo=b('logo.png','image/png')
def lg(w,style): return f'<div style="width:{w}px;height:{w*86/271}px;background:#141414;-webkit-mask:url({logo}) 0 0/100% 100%;{style}"></div>'
hl=lambda c:f'background:linear-gradient(transparent 17%,{c} 17% 83%,transparent 83%)'
html=f"""<meta charset=utf-8><style>{F}
*{{margin:0;padding:0;box-sizing:border-box}}body{{width:1080px;height:1350px;overflow:hidden;background:#ebe9dd;color:#141414;font-family:H,sans-serif;position:relative}}
div{{position:absolute}}em{{font-style:normal;color:#ff5a5f}}
.ph{{left:240px;top:392px;width:600px;height:836px;overflow:hidden;border-radius:46px;background:#141414;border:10px solid #141414;box-shadow:0 30px 60px rgba(20,20,20,.22)}}
canvas{{display:block}}
#ring{{border:7px solid #e0262b;border-radius:22px}}
#dim{{inset:0;background:#000}}
#zoom{{border:8px solid #e0262b;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 30px 70px rgba(0,0,0,.45)}}
#cap{{left:50px;top:1240px;width:980px;height:88px;background:#141414;color:#fff;border-radius:22px;display:flex;align-items:center;justify-content:center;gap:22px;font:700 40px H;white-space:nowrap}}
#num{{position:static;width:58px;height:58px;border-radius:50%;background:#e0262b;display:flex;align-items:center;justify-content:center;font:800 34px H}}
#cap span{{position:static}}
#bar{{left:0;top:1340px;height:10px;background:#e0262b}}
#out{{inset:0;background:#ebe9dd;text-align:center}}
</style><body>
{lg(230,'position:absolute;left:64px;top:34px')}
<div style="left:64px;top:120px;width:980px;font:800 74px/1.16 H">যেভাবে <span style="color:#e0262b">The Dissent</span> এর<br>ফেসবুক পেইজ <span style="{hl('#141414')};color:#fff;padding:0 16px">See First</span><br>করে রাখবেন</div>
<div class=ph><canvas id=c width=580 height=816></canvas><div id=ring></div></div>
<div id=dim></div><div id=zoom><canvas id=z></canvas></div>
<div id=cap><div id=num></div><span id=txt></span></div><div id=bar></div>
<div id=out>{lg(560,'position:absolute;left:260px;top:250px')}
<div id=o1 style="left:0;top:530px;width:1080px;font:800 130px H;color:#e0262b">হয়ে গেল!</div>
<div id=o2 style="left:0;top:750px;width:1080px;font:700 58px/1.45 H">এখন থেকে The Dissent এর পোস্ট<br>আপনার ফিডে আগে দেখবেন</div>
<div id=o3 style="left:240px;top:1010px;width:600px;background:#141414;color:#fff;border-radius:60px;padding:18px;font:700 46px H">thedissent.news</div></div>
<script>
const D={data};const $=i=>document.getElementById(i);
const img=new Image();let last='';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>1-Math.pow(1-v,3),back=v=>1+2.4*Math.pow(v-1,3)+1.4*Math.pow(v-1,2);
async function render(f){{
 const m=Math.min(f,D.main-1),t=D.tl[m],p=String(Math.round(t*30)+1).padStart(4,'0');
 if(p!==last){{img.src='src/'+p+'.png';await img.decode();last=p}}
 const k=580/590,oy=290*ease(cl((t-1.0)/.5));
 const c=$('c').getContext('2d');c.imageSmoothingQuality='high';c.fillStyle='#f2f2f4';c.fillRect(0,0,580,816);c.drawImage(img,0,-oy*k,580,1132*k);
 const Z=D.zooms.find(z=>f>=z[0]&&f<=z[1]&&f<D.main);
 const r=$('ring'),z=$('zoom'),dm=$('dim');
 if(!Z){{r.style.display=z.style.display=dm.style.display='none'}}else{{
  const [a,b,[x,y,w,h]]=Z,io=Math.min(cl((f-a)/10),cl((b-f)/5)),e=f-a<b-f?back(cl((f-a)/10)):ease(cl((b-f)/5));
  r.style.display=z.style.display=dm.style.display='block';
  const pulse=4+4*Math.sin(f/4);
  Object.assign(r.style,{{left:x*k+'px',top:(y-oy)*k+'px',width:w*k+'px',height:h*k+'px',boxShadow:'0 0 0 '+pulse+'px rgba(224,38,43,.3)'}});
  dm.style.opacity=.34*io;
  const S=Math.min(960/w,2.7),W=w*S+16,H=h*S+16;
  const sx=250+x*k,sy=402+(y-oy)*k,sw=w*k,sh=h*k,tx=(1080-W)/2,ty=Math.max(430,sy-H-70);
  const L=(u,v)=>u+(v-u)*e,zw=L(sw,W),zh=L(sh,H);
  Object.assign(z.style,{{left:L(sx,tx)+'px',top:L(sy,ty)+'px',width:zw+'px',height:zh+'px',opacity:cl(io*2.5)}});
  const q=$('z');q.width=Math.max(1,zw-16);q.height=Math.max(1,zh-16);const g=q.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,x,y,w,h,0,0,q.width,q.height);
 }}
 let cp=D.caps[0];for(const u of D.caps)if(m>=u[0])cp=u;
 $('num').style.display=cp[1]?'flex':'none';$('num').textContent=cp[1];$('txt').innerHTML=cp[2];
 const ce=ease(cl((m-cp[0])/8));$('cap').style.opacity=cp[0]?ce:1;$('cap').style.transform='translateY('+(cp[0]?14*(1-ce):0)+'px)';
 $('bar').style.width=1080*f/(D.total-1)+'px';
 const o=$('out'),n=f-D.main;o.style.display=n>=-6?'block':'none';o.style.opacity=cl((n+6)/12);
 ['o1','o2','o3'].forEach((id,i)=>{{const v=cl((n-4-i*8)/14);$(id).style.opacity=v;$(id).style.transform='translateY('+40*(1-ease(v))+'px)'}});
}}
</script>"""
open('video.html','w').write(html); json.dump(dict(total=total),open('meta.json','w'))
# soft UI sounds: pop on each zoom, chime at the end
R=48000;buf=[0.0]*int(total/FPS*R)
def tone(t0,f,d,a):
    s=int(t0*R)
    for i in range(int(d*R)):
        if s+i>=len(buf):break
        x=i/R;buf[s+i]+=a*math.sin(2*math.pi*f*x)*math.exp(-x*5/d)*min(1,x/.004)
for a,_,_ in zooms: tone(a/FPS,660,.12,.22);tone(a/FPS+.03,990,.1,.14)
for j,fr in enumerate((659,831,988,1319)): tone(main/FPS+j*.11,fr,.9,.16)
with wave.open('sfx.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,v))*32767)) for v in buf))
print(total/FPS,[z[:2] for z in zooms])
