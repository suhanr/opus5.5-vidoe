"""SRT from words_final.json (father cold open + report), plus the father's words at the end (Guardian audio)."""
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
import re
js=open('render/scenes.js').read()
FATHER=[(float(x),float(y),z) for x,y,z in re.findall(r"\[(\d+\.\d+),(\d+\.\d+),'([^']+)'(?:,\d+)?\]",js[js.index('const FATHER='):js.index('];',js.index('const FATHER='))])]
HS0,HS1=D['hook_src']
M=lambda s:s-4382.3+574.3+OFF
SRC_END=4446.2
hook=[(x-HS0,min(y,HS1)-HS0,z) for x,y,z in FATHER if x<HS1-.3]
extra=[(M(x),M(y),z) for x,y,z in FATHER if y<=SRC_END+.5 and M(x)>=M(4380)]
out=[]
for k,c in enumerate(cues):
    a=c[0][0];b=c[-1][1]+0.15
    if k+1<len(cues): b=min(b,cues[k+1][0][0]-0.02)
    out.append((a,b,' '.join(x[2] for x in c)))
out=sorted(hook+out+extra)
open('final/naza.srt','w').write('\n'.join(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n" for i,(a,b,t) in enumerate(out,1)))
print(len(out),'cues');print(open('final/naza.srt').read()[:400])
