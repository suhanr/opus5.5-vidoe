import sys,re,json,torch,torchaudio,numpy as np
import uroman as ur
txt=open(sys.argv[1]).read()
paras=[p.strip() for p in txt.split('\n') if p.strip()]
words=[]  # (word, para_idx)
for pi,p in enumerate(paras):
    for w in re.split(r'[\s—\-]+',p):
        if re.sub(r'[^ঀ-৿a-zA-Z0-9]','',w): words.append((w,pi))
u=ur.Uroman()
b=torchaudio.pipelines.MMS_FA; model=b.get_model(); tok=b.get_tokenizer(); al=b.get_aligner(); dic=b.get_dict()
NUMB={'২৪':'চব্বিশ','৪':'চার','১৫':'পনেরো','১':'এক','১৯৬৭':'উনিশশো সাতষট্টি','২০২৩':'দুহাজার তেইশ','৭':'সাত','১২০০':'বারোশো','৯০০':'নয়শো','২০':'বিশ','৬০':'ষাট','৭০':'সত্তর','৮৫':'পঁচাশি','৮০':'আশি','১২':'বারো','২০০':'দুইশো','৫০০':'পাঁচশো','৭৫':'পঁচাত্তর','২৫':'পঁচিশ','১৬':'ষোলো'}
NUM={}
def norm(w):
    d=re.sub(r'[^০-৯]','',w)
    if d and d==re.sub(r'[^ঀ-৿0-9]','',w).replace(',','') and d in NUMB: w=NUMB[d]
    r=u.romanize_string(re.sub(r'[^ঀ-৿a-zA-Z]','',w)).lower()
    r=''.join(c for c in r if c in dic and c!='-')
    return r or 'a'
rom=[norm(w) for w,_ in words]
wav=torch.from_numpy(np.fromfile(sys.argv[2],dtype=np.float32)).unsqueeze(0)
SR=16000; win=30*SR; ctx=2*SR; ems=[]
with torch.inference_mode():
    for s in range(0,wav.shape[1],win):
        a=max(0,s-ctx); e=min(wav.shape[1],s+win+ctx)
        em,_=model(wav[:,a:e]); em=em[0]
        fps=em.shape[0]/((e-a)/SR)
        i0=int(round((s-a)/SR*fps)); i1=i0+int(round(min(win,wav.shape[1]-s)/SR*fps))
        ems.append(em[i0:i1])
em=torch.cat(ems); 
ratio=wav.shape[1]/SR/em.shape[0]
spans=al(em,tok(rom))
out=[]
for (w,pi),sp in zip(words,spans):
    out.append({"w":w,"p":pi,"s":round(sp[0].start*ratio,3),"e":round(sp[-1].end*ratio,3),"score":round(float(np.mean([x.score for x in sp])),2)})
json.dump({"paras":paras,"words":out},open(sys.argv[3],'w'),ensure_ascii=False,indent=0)
print(len(out),'words; low-score:',sum(1 for o in out if o['score']<0.3))
