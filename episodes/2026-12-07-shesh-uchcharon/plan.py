import json,re
d=json.load(open('align_orig.json'));W=d['words'];P=d['paras']
TEMPO=1.06
# hold overrides: keep longer pause after these word indices (by text match of paragraph end)
HOLD={1:1.1, 4:0.9, 7:1.0, 13:0.9, 22:0.9, 23:0.9, 25:0.9, 27:1.0}  # paragraph index -> pause after paragraph
def pause_cap(i):
    w=W[i]; nxt=W[i+1]
    if nxt['p']!=w['p']: return HOLD.get(w['p'],0.75)
    if re.search(r'[।?]$',w['w']): return 0.45
    if re.search(r'[,—]$',w['w']): return 0.28
    return 0.18
# build mapping of original time -> new time via segments
segs=[]; t=0.0; cur=W[0]['s']-0.05
# speech chunks: from word start to word end contiguous; we keep audio of each word plus cap gaps
newW=[]
lead=0.15
pos=lead  # new time position
for i,w in enumerate(W):
    if i==0: start_orig=max(0,w['s']-0.05)
    newW.append({**w,'ns':pos+(w['s']-start_orig)/TEMPO})
    if i<len(W)-1:
        gap=W[i+1]['s']-w['e']; cap=pause_cap(i)
        if gap>cap+0.02:
            # cut: segment ends at w['e']+cap/2*... keep 'cap' of the gap
            seg_end=w['e']+cap/2
            segs.append((start_orig,seg_end))
            pos+= (seg_end-start_orig)/TEMPO
            start_orig=W[i+1]['s']-cap/2
        newW[-1]['ne']=newW[-1]['ns']+(w['e']-w['s'])/TEMPO
    else:
        newW[-1]['ne']=newW[-1]['ns']+(w['e']-w['s'])/TEMPO
        segs.append((start_orig,w['e']+0.4)); pos+=(w['e']+0.4-start_orig)/TEMPO
# recompute ns for words after cuts properly
pos=lead; k=0; out=[]
for a,b in segs:
    for w in W:
        if a-1e-6<=w['s']<b: 
            out.append({**w,'ns':round(pos+(w['s']-a)/TEMPO,3),'ne':round(pos+(w['e']-a)/TEMPO,3)})
    pos+=(b-a)/TEMPO
json.dump({'tempo':TEMPO,'lead':lead,'segs':segs,'paras':P,'words':out,'voice_end':pos},open('timeline.json','w'),ensure_ascii=False)
print('words',len(out),'of',len(W),'voice length',round(pos,2))
for pi,p in enumerate(P):
    ws=[w for w in out if w['p']==pi]
    m,s=divmod(ws[0]['ns'],60)
    print(f"P{pi:02d} {int(m)}:{s:05.2f} - {ws[-1]['ne']:6.2f}")
