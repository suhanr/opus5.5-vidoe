import sys,json
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo' if 0 else 'mobiuslabsgmbh/faster-whisper-large-v3-turbo',device='cpu',compute_type='int8')
import numpy as np;a=np.fromfile(sys.argv[1],dtype=np.float32)
segs,_=m.transcribe(a,language='bn',word_timestamps=True,vad_filter=True)
out=[{'w':w.word.strip(),'s':round(w.start,3),'e':round(w.end,3),'p':round(w.probability,2)} for s in segs for w in s.words]
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False);print(len(out),'words')
