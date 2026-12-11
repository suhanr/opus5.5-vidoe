import sys,json,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('mobiuslabsgmbh/faster-whisper-large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
a=np.fromfile(sys.argv[1],dtype=np.float32); SR=16000
# split at silences: frames of 30ms, rms
f=int(.03*SR); n=len(a)//f; r=np.sqrt((a[:n*f].reshape(n,f)**2).mean(1)); thr=max(np.percentile(r,20)*2,1e-3)
sil=r<thr
# cut points: middle of silent runs >=0.25s, making chunks <=20s
cuts=[0]; i=0
runs=[]
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]: j+=1
        if j-i>=8: runs.append(((i+j)//2*f,(j-i)*.03))
        i=j
    else: i+=1
last=0
for c,d in runs:
    if (c-last)/SR>=4: cuts.append(c); last=c
cuts.append(len(a))
out=[]
for s,e in zip(cuts[:-1],cuts[1:]):
    segs,_=m.transcribe(a[s:e],language='bn',word_timestamps=True,vad_filter=False,condition_on_previous_text=False,beam_size=5)
    ws=[{'w':w.word.strip(),'s':round(s/SR+w.start,3),'e':round(s/SR+w.end,3),'p':round(w.probability,2)} for sg in segs for w in sg.words]
    out+=ws; print(f'{s/SR:7.1f}-{e/SR:6.1f}',' '.join(x['w'] for x in ws),flush=True)
json.dump({'words':out,'cuts':[c/SR for c in cuts],'pauses':[(c/SR,d) for c,d in runs]},open(sys.argv[2],'w'),ensure_ascii=False)
