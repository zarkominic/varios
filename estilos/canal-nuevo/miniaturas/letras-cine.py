"""La miniatura del cine: letras abajo a la izquierda, porque la pantalla del cine ocupa el centro. Uso: python3 letras-cine.py <salida>"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
F='../motor/vendor/anton-regular.ttf'
def caja(d,t,f): return d.textbbox((0,0),t,font=f)
for suf,a,b in (('','30 DÍAS','EN UN CINE'),('-en','30 DAYS','IN A THEATER')):
    im=Image.open('base-cine.jpg').convert('RGB').crop((36,18,1284,720)).resize((1920,1080),Image.LANCZOS)
    im=im.filter(ImageFilter.UnsharpMask(1.6,60,2))
    for k,v in ((ImageEnhance.Color,1.14),(ImageEnhance.Contrast,1.05),(ImageEnhance.Brightness,1.07)): im=k(im).enhance(v)
    g=Image.new('L',im.size,0); ImageDraw.Draw(g).ellipse((-420,650,980,1500),fill=215)
    im.paste((6,8,18),(0,0),g.filter(ImageFilter.GaussianBlur(90))); D=ImageDraw.Draw(im)
    f=ImageFont.truetype(F,232); q=caja(D,a,f); x=48; h=q[3]-q[1]
    s=170
    while (r:=caja(D,b,ImageFont.truetype(F,s)))[2]-r[0]>q[2]-q[0]-44+10: s-=1
    f2=ImageFont.truetype(F,s); h2=r[3]-r[1]+40; y2=1080-40-h2; y=y2-32-h
    D.text((x-q[0],y-q[1]),a,font=f,fill='white',stroke_width=17,stroke_fill=(13,10,18))
    w2=r[2]-r[0]+44; D.rectangle((x-9,y2-9,x+w2+9,y2+h2+9),fill=(13,10,18)); D.rectangle((x,y2,x+w2,y2+h2),fill=(211,32,42))
    D.text((x+22-r[0],y2+20-r[1]),b,font=f2,fill='white')
    im.save(f'{sys.argv[1]}/cine-miniatura-G{suf}.jpg',quality=92,subsampling=0)
