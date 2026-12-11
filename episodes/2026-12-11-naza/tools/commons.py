# usage: python3 commons.py OUTDIR "query" N [prefix]
import sys,json,time,urllib.request,urllib.parse,os,re
UA={'User-Agent':'VideoResearchBot/1.0 (educational documentary)'}
def get(u,tries=12):
    for i in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
        except Exception as e:
            if '429' in str(e): time.sleep(45); continue
            if i==tries-1: raise
            time.sleep(3)
    raise RuntimeError('rate limited '+u[:80])
out,q,n=sys.argv[1],sys.argv[2],int(sys.argv[3]); pre=sys.argv[4] if len(sys.argv)>4 else re.sub(r'\W+','_',q)[:20]
os.makedirs(out,exist_ok=True)
api='https://commons.wikimedia.org/w/api.php?'
p=dict(action='query',generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=n,prop='imageinfo',iiprop='url|extmetadata|size',iiurlwidth=1600,format='json')
d=json.loads(get(api+urllib.parse.urlencode(p)))
meta=[]
for pg in sorted(d.get('query',{}).get('pages',{}).values(),key=lambda x:x.get('index',0)):
    ii=pg['imageinfo'][0]; em=ii.get('extmetadata',{})
    lic=em.get('LicenseShortName',{}).get('value',''); art=re.sub('<[^>]+>','',em.get('Artist',{}).get('value',''))[:80]
    desc=re.sub('<[^>]+>','',em.get('ImageDescription',{}).get('value',''))[:160]
    fn=f"{pre}_{pg['index']:02d}.jpg"
    try:
        open(os.path.join(out,fn),'wb').write(get(ii.get('thumburl') or ii['url'])); time.sleep(4)
    except Exception as e: print('fail',pg['title'],e); continue
    meta.append(dict(file=fn,title=pg['title'],license=lic,artist=art,desc=desc,src=ii['descriptionurl']))
    print(fn,'|',lic,'|',pg['title'][5:70],'|',desc[:90])
json.dump(meta,open(os.path.join(out,pre+'.json'),'w'),ensure_ascii=False,indent=1)
