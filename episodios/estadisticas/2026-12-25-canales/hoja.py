import json,urllib.request as u,concurrent.futures as cf,io
from PIL import Image,ImageDraw,ImageFont
R=json.load(open('canales.json')); sel=json.load(open('sel.json'))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
def g(i):
    return Image.open(io.BytesIO(u.urlopen(f'https://i.ytimg.com/vi/{i}/mqdefault.jpg',timeout=20).read())).convert('RGB').resize((320,180))
def hoja(L,out,cols=5):
    with cf.ThreadPoolExecutor(12) as x: I=list(x.map(lambda a:g(a[0]),L))
    r=(len(L)+cols-1)//cols; H=Image.new('RGB',(cols*326,r*204),'white'); d=ImageDraw.Draw(H)
    for k,(a,im) in enumerate(zip(L,I)):
        x,y=k%cols*326,k//cols*204; H.paste(im,(x,y)); d.text((x+2,y+183),a[1][:44],fill='black',font=F)
    H.save(out,quality=88)
L=[]
for n in ['The Lore Gap','Nils History','First Humans','Enoch Unsealed','The Gnostic Sun','Owens Bible','Verdane','Animated History','The Scribble Scholar','MythLore Unpacked','LIT','Hunger Games Explained']:
    v=sorted([x for x in R[sel[n]]['v'] if x['n'] and (x['d'] or 0)>=180],key=lambda x:-x['n'])[:2]
    L+=[(x['id'],f"{x['n']//1000}k {n}") for x in v]
hoja(L,'mini/ellos.jpg')
N=dict(XfGBUUmUNHg='Chariots 0.54%',tFIFWtvqAMY='Atlantis 0.96%',OOhtObHX7pQ='Pentagon 0.67%',MkaNIvOP5zY='Ching Shih 0.91%',H3ALgbq_LYA='San Jose 1.88%',**{'0HYSDgjt4vM':'Alexander 0.98%','7zg6eIVK7xQ':'Enoch 1.38%','4pQ1UykcjSQ':'Beale 2.24%'},S8LpVMw9IQA='Dune 1.28%',fYXR3hcnYD0='Gobekli 2.13%',tBXAHnCugSI='Leto 1.89%',mcjGQvpubwI='Shelley 2.44%',QD2pB12E_D4='Doom 0.71%',ftXUvdEcySI='Haymitch 0.75%',Vr36zn9qE4o='Doomsday 1.02%')
hoja(list(N.items()),'mini/nuestras.jpg')
