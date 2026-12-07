"""SRT from the final word timings: lines break at punctuation, max ~7 words / 42 chars."""
import json
WF=json.load(open('words_final.json'));W=WF['words']
def ts(x):
    h=int(x//3600);m=int(x%3600//60);s=x%60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)):03d}".replace(',1000',',999')
cues=[];cur=[]
for i,w in enumerate(W):
    cur.append(w)
    txt=' '.join(x['w'] for x in cur)
    nxt=W[i+1] if i+1<len(W) else None
    brk=w['w'][-1] in '।?' and len(cur)>=2 or w['w'][-1]==',' and len(cur)>=4 or len(cur)>=8 or len(txt)>50 or nxt is None or nxt['p']!=w['p'] or (nxt and nxt['s']-w['e']>0.6)
    if brk: cues.append(cur);cur=[]
out=[]
for k,c in enumerate(cues,1):
    a=c[0]['s'];b=c[-1]['e']+0.15
    if k<len(cues): b=min(b,cues[k][0]['s']-0.02)
    out.append(f"{k}\n{ts(a)} --> {ts(b)}\n{' '.join(x['w'] for x in c)}\n")
open('final/astitto.srt','w').write('\n'.join(out))
print(len(cues),'cues')
