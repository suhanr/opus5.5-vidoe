"""Design the voiceover rhythm for an investigative report.
Keeps the read and pitch untouched; only rebuilds the silences between phrases.
comma 0.30 s, sentence 0.60 s, paragraph 1.10 s, heavy beats 1.5-2.6 s (listed below).
Writes src/vo_designed.wav and timemap.json (orig->new) + words_new.json."""
import json,re,numpy as np,soundfile as sf
x,sr=sf.read('src/vo_clean.wav'); A=json.load(open('align_clean.json')); W=A['words']; P=A['paras']
COMMA,SENT,PARA=0.30,0.60,1.10
HEAVY={ # last words of the sentence -> pause after it (s)
 'মুখ আড়াল করা।':0.9,'মানসিক কাঠামো।':1.3,'পূর্বনির্ধারিত হিসাব।':1.2,"‘৪ নাজা’।":1.4,
 "‘১ নাজা’।":2.2,'ঈশ্বরের মতো মনে হয়।”':1.6,'কারখানায়’।':1.6,'উড়িয়ে দেওয়া হয়।':1.9,
 'অন্য কেউ করত।”':1.5,'সাফল্যের হার বেশি।':1.3,'বাসায় ফিরেছে”,':0.7,'শিশুটিও মারা যেত।':2.6,
 'শিশু কাঁদছে।':1.0,'তবুও বোমা ফেলা হতো।':1.8,'দুটি শিশুই মারা যায়।':2.6,
 "মতো মনে হতো।":1.6,'নিয়েও গর্ব করেছেন কমান্ডাররা।':1.4,'গুঁড়িয়ে দেওয়া হতো।':1.6,
 'কুকুরে খেত।':2.3,'প্রাণ হারাতেন।':1.9,'উপভোগ করেছেন।':1.6,'পড়তে বাড়ি ফেরে।':2.2,
 'গঠিত না হয়।”':1.5,'সবকিছু ভেঙে পড়বে।”':2.2,'তিনি বলছেন,':0.9}
import unicodedata
def norm(s): return re.sub(r'[^ঀ-৿a-zA-Z0-9]','',unicodedata.normalize('NFD',s)).replace('\u09bc','')
# word-level text with punctuation: rebuild from paragraphs by splitting like align.py
toks=[]
for pi,p in enumerate(P):
    for w in re.split(r'[\s—\-]+',p):
        if re.sub(r'[^ঀ-৿a-zA-Z0-9]','',w): toks.append(w)
assert len(toks)==len(W)
gapdesign=[]
for i in range(len(W)-1):
    w=W[i]; t=toks[i]; nxt=W[i+1]
    tail=' '.join(toks[max(0,i-4):i+1])
    d=None
    for k,v in HEAVY.items():
        if norm(tail).endswith(norm(k)): d=v
    if d is None:
        if nxt['p']!=w['p']: d=PARA
        elif re.search(r'[।?!]["”’)]*$',t): d=SENT
        elif re.search(r'[,;:—–]["”’)]*$',t) or t.endswith('—'): d=COMMA
    gapdesign.append(d)
PAD_E,PAD_S=0.07,0.05
segs=[];cur=max(0,W[0]['s']-0.15)
out=[];tmap=[];t_new=0.0
def emit(a,b):
    global t_new
    seg=x[int(a*sr):int(b*sr)].copy(); f=int(.008*sr)
    if len(seg)>2*f: seg[:f]*=np.linspace(0,1,f); seg[-f:]*=np.linspace(1,0,f)
    tmap.append((a,t_new)); out.append(seg); t_new+=len(seg)/sr; tmap.append((b,t_new))
def sil(d):
    global t_new
    out.append(np.zeros(int(d*sr))); t_new+=int(d*sr)/sr
fr=int(.01*sr); nfr=len(x)//fr
db=20*np.log10(np.sqrt((x[:nfr*fr].reshape(nfr,fr)**2).mean(1))+1e-9)
q=np.convolve(db>-42,np.ones(4),'same')==0   # 40 ms all below -42 dB
def quiet_span(a,b):
    """longest contiguous quiet run between a and b (seconds), or None"""
    i0,i1=int(a*100),int(b*100); m=q[i0:i1]; best=None; k=0
    while k<len(m):
        if m[k]:
            j=k
            while j<len(m) and m[j]: j+=1
            if best is None or j-k>best[1]-best[0]: best=(k,j)
            k=j
        else: k+=1
    if best is None: return None
    return (i0+best[0])/100,(i0+best[1])/100
for i,d in enumerate(gapdesign):
    gap=W[i+1]['s']-W[i]['e']
    if d is None or gap<0.18 and d<=COMMA: continue
    qs=quiet_span(W[i]['e']-0.12,W[i+1]['s']+0.12)
    if qs is None or qs[1]-qs[0]<0.13: continue      # no real silence: leave as read
    end=min(qs[0]+0.04,qs[1]); start=max(qs[1]-0.04,end)
    if start<=cur: continue
    emit(cur,end)
    sil(max(d-0.08,0.05)); cur=start
emit(cur,min(len(x)/sr,W[-1]['e']+0.6))
y=np.concatenate(out)
sf.write('src/vo_designed.wav',y.astype(np.float32),sr)
tm=np.array(tmap); json.dump(tm.tolist(),open('timemap.json','w'))
f=lambda t: float(np.interp(t,tm[:,0],tm[:,1]))
nw=[dict(w=toks[i],p=W[i]['p'],s=round(f(W[i]['s']),3),e=round(f(W[i]['e']),3)) for i in range(len(W))]
json.dump({'paras':P,'words':nw},open('words_new.json','w'),ensure_ascii=False)
print('in',len(x)/sr,'out',len(y)/sr,'heavy hits',sum(1 for i in range(len(W)-1) if gapdesign[i] and gapdesign[i]>1.2))
for i,p in enumerate(P):
    ws=[w for w in nw if w['p']==i]; print(f"P{i:02d} {ws[0]['s']:7.2f}-{ws[-1]['e']:7.2f}  {p[:50]}")
