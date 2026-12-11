import json,subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor
C=json.load(open('clips.json'));SRC='../src/guardian.mp4'
only=sys.argv[1:] 
def vf(m,xf):
    if m=='c': return f"crop=864:1080:{int(1056*xf)}:0,scale=1080:1350"
    if m=='p': return f"crop=558:697:{493+int(375*xf)}:191,scale=1080:1350"
    if m=='v': return f"crop=664:830:622:{38+int(173*xf)},scale=1080:1350"
    if m=='f': return "split[a][b];[a]crop=864:1080:528:0,scale=1080:1350,boxblur=40:2,eq=brightness=-0.22[bg];[b]scale=1080:608[fg];[bg][fg]overlay=0:371"
def job(k):
    s,d,m,xf=C[k];o=f'clips/{k}';os.makedirs(o,exist_ok=True)
    if os.path.exists(f'{o}/done'):return k+' skip'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(s),'-t',str(d),'-i',SRC,'-vf',vf(m,xf)+',fps=30','-q:v','3','-start_number','0',f'{o}/%05d.jpg'],check=True)
    open(f'{o}/done','w').write('1');return k+' ok'
with ThreadPoolExecutor(4) as ex:
    for r in ex.map(job,only or list(C)): print(r,flush=True)
