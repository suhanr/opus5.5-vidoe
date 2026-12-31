"""Forced-align script.txt to the ORIGINAL voiceover (MMS_FA), then map times through map.json -> words.json"""
import sys,json,re,torch,torchaudio,soundfile as sf,uroman as ur
x,sr=sf.read('audio/vo_original.wav',dtype='float32');x=torch.tensor(x)[None]
x=torchaudio.functional.resample(x,sr,16000)
b=torchaudio.pipelines.MMS_FA;model=b.get_model();d=b.get_dict()
words=[]
for li,l in enumerate(open('script.txt',encoding='utf8').read().strip().split('\n')):
    for w in re.sub(r'[—\-]',' ',l).split(): words.append((li,w))
U=ur.Uroman();toks=[];keep=[]
for i,(li,w) in enumerate(words):
    r=re.sub(r"[^a-z']",'',U.romanize_string(re.sub('[‘’“”।,?]','',w),lcode='ben').lower())
    if r:toks.append([d[c] for c in r if c in d]);keep.append(i)
em=[];C=16000*20;O=16000*2;n=x.shape[1]
with torch.inference_mode():
    s=0
    while s<n:
        a=max(0,s-O);e=min(n,s+C+O);y,_=model(x[:,a:e]);k=(s-a)//320
        em.append(y[0,k:k+min(C,n-s)//320]);s+=C
em=torch.cat(em)[None];em=torch.log_softmax(em,-1)
flat=[t for w in toks for t in w]
al,sc=torchaudio.functional.forced_align(em,torch.tensor([flat]),blank=0)
sp=torchaudio.functional.merge_tokens(al[0],sc[0].exp())
M=json.load(open('audio/map.json'))
def mp(t):
    for a,b2,s in M['segs']:
        if t<a:return s
        if t<=b2:return s+(t-a)/M['speed']
    return M['tight']/M['speed']
out=[];p=0
for i,t in zip(keep,toks):
    q=sp[p:p+len(t)];p+=len(t)
    a,e=q[0].start*.02,q[-1].end*.02
    out.append({'line':words[i][0],'w':words[i][1],'s':round(mp(a),3),'e':round(mp(e),3),'o':round(a,2),'score':round(float(sum(z.score for z in q)/len(q)),2)})
json.dump(out,open('words.json','w'),ensure_ascii=False,indent=0)
last=-1
for w in out:
    if w['line']!=last:print(w['line'],w['s'],w['o'],w['w']);last=w['line']
print('end',out[-1]['e'],'mean score',sum(w['score'] for w in out)/len(out),'low',[(w['w'],w['s']) for w in out if w['score']<.25][:20])
