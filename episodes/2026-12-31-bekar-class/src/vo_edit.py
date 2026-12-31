"""Tighten the voiceover: shorten pauses (never cut speech), then time-stretch at constant pitch + formants.
usage: vo_edit.py in.wav out.wav speed map.json"""
import sys,json,subprocess,wave,numpy as np
src,out,speed,mp=sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4]
w=wave.open(src);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float64)/32768
h=int(sr*.005);n=len(x)//h
e=10*np.log10(np.array([np.mean(x[max(0,i*h-h):i*h+2*h]**2) for i in range(n)])+1e-12)
speech=np.percentile(e,80);thr=speech-32
sil=e<thr
gaps=[];i=0
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]:j+=1
        if (j-i)*.005>=.10:gaps.append((i*.005,j*.005))
        i=j
    else:i+=1
def target(d):            # seconds before stretching
    if d<.16:return d
    if d<.45:return .16
    if d<.75:return .26
    return .38
segs=[];t=0;D=len(x)/sr
for a,b in gaps:
    d=b-a
    if a<.02: t=max(0,b-.04);continue
    if b>D-.03: D=a+.12;break
    k=target(d)
    if k<d-.01:
        # keep the natural decay after speech (60%) and the onset breath (40%)
        segs.append((t,a+k*.6));t=b-k*.4
segs.append((t,D))
f=int(sr*.012);ramp=np.sin(np.linspace(0,np.pi/2,f))**2
y=np.zeros(0);m=[]
for a,b in segs:
    s=x[int(a*sr):int(b*sr)].copy()
    if len(y):
        s[:f]*=ramp;tail=y[-f:]*ramp[::-1];y[-f:]=tail+s[:f];st=(len(y)-f)/sr;y=np.concatenate([y,s[f:]])
    else:st=0;y=s
    m.append([a,b,st/speed])
def save(p,z):
    o=wave.open(p,'w');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(z,-1,1)*32767).astype(np.int16).tobytes());o.close()
save(out+'.tight.wav',y)
subprocess.run(['rubberband','-3','--formant','--time',str(1/speed),'--pitch','0',out+'.tight.wav',out],check=True,capture_output=True)
json.dump({'speed':speed,'segs':m,'orig':len(x)/sr,'tight':len(y)/sr},open(mp,'w'))
print('orig %.1f tight %.1f final %.1f thr %.1f gaps %d'%(len(x)/sr,len(y)/sr,len(y)/sr/speed,thr,len(gaps)))
