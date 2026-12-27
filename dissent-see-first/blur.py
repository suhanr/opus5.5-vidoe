import glob,math
from PIL import Image,ImageFilter
def vec(im,box):
    d=list(im.crop(box).convert('L').resize((24,8),Image.BILINEAR).getdata()); m=sum(d)/len(d)
    v=[x-m for x in d]; n=math.sqrt(sum(x*x for x in v))
    return [x/n for x in v] if n>30 else None
ref=Image.open('src/0061.png')
strips=[(518,532),(532,547),(547,561),(561,576)]
R=[vec(ref,(14,a,110,b)) for a,b in strips]
count=0
for f in sorted(glob.glob('src/*.png')):
    im=Image.open(f).convert('RGB'); hit=False
    low=0
    for (a,b),r in zip(strips,R):
        v=vec(im,(14,a,110,b))
        if v and sum(x*y for x,y in zip(v,r))>.9: low=b
    n=int(f[-8:-4])
    boxes=[(8,514,586,max(low,547)+3)] if low else []
    if 31<=n<=37: boxes=[(0,514,590,580)]
    for box in boxes:
        im.paste(im.crop(box).filter(ImageFilter.GaussianBlur(9)),box); hit=True
    if hit: im.save(f); count+=1
print(count)
