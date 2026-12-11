"""SRT from words_final.json (hook + report), plus the father's words at the end (Guardian audio)."""
import json
D=json.load(open('words_final.json'));W=D['words'];OFF=D['off']
def ts(x):
    ms=int(round(x*1000));h,ms=divmod(ms,3600000);m,ms=divmod(ms,60000);s,ms=divmod(ms,1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"
cues=[];cur=[]
for i,w in enumerate(W):
    cur.append(w);txt=' '.join(x['w'] for x in cur);nxt=W[i+1] if i+1<len(W) else None
    if (w['w'][-1] in '।?!—”’' and len(cur)>=2) or (w['w'][-1]==',' and len(cur)>=4) or len(cur)>=8 or len(txt)>48 or nxt is None or (nxt['s']-w['e']>0.6) or (nxt and nxt['p']!=w['p']):
        cues.append([(c['s'],c['e'],c['w']) for c in cur]);cur=[]
M=lambda s:s-4382.3+574.3+OFF
extra=[(M(4382.5),M(4383.8),'সালমা!'),(M(4383.9),M(4385.8),'সালমা!'),(M(4385.9),M(4389.0),'সালমা, আমার সোনা!'),(M(4389.2),M(4390.6),'সাঈদ!'),(M(4390.7),M(4395.3),'সাঈদ! সাঈদ!')]
out=[]
for k,c in enumerate(cues):
    a=c[0][0];b=c[-1][1]+0.15
    if k+1<len(cues): b=min(b,cues[k+1][0][0]-0.02)
    out.append((a,b,' '.join(x[2] for x in c)))
out+=extra
open('final/naza.srt','w').write('\n'.join(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n" for i,(a,b,t) in enumerate(out,1)))
print(len(out),'cues');print(open('final/naza.srt').read()[:400])
