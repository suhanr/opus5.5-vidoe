"""SRT from render/words.js word clock: breaks at punctuation, max ~8 words / 50 chars."""
import json,re
src=open('render/words.js').read()
WF=json.loads(re.search(r'=\s*(\{.*\})\s*;?\s*$',src,re.S).group(1)) if src.strip().startswith('const') else None
W=WF['words']
def ts(x):
    ms=int(round(x*1000));h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
cues=[];cur=[]
for i,w in enumerate(W):
    cur.append(w);txt=' '.join(x['w'] for x in cur);nxt=W[i+1] if i+1<len(W) else None
    if (w['w'][-1] in '।?!—' and len(cur)>=2) or (w['w'][-1]==',' and len(cur)>=4) or len(cur)>=8 or len(txt)>50 or nxt is None or (nxt['s']-w['e']>0.6):
        cues.append(cur);cur=[]
out=[]
for k,c in enumerate(cues,1):
    a=c[0]['s'];b=c[-1]['e']+0.15
    if k<len(cues): b=min(b,cues[k][0]['s']-0.02)
    out.append(f"{k}\n{ts(a)} --> {ts(b)}\n{' '.join(x['w'] for x in c)}\n")
open('final/muse_ai.srt','w').write('\n'.join(out));print(len(cues),'cues')
