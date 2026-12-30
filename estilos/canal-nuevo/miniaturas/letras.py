"""Letras sobre las ilustraciones de Gemini (base-*.jpg): plazo en blanco y segunda línea en banda. Uso: python3 letras.py <carpeta de salida>"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
F='../motor/vendor/anton-regular.ttf'; R=(211,32,42); N=(232,104,16)
# base: (es1, es2, en1, en2, banda, x, y, alto de letra, ancho, x de la banda si va a la derecha)
T={'bunker':('14 DÍAS','EN UN BÚNKER','14 DAYS','IN A BUNKER',N,1300,30,560,None),
   'zombis':('30 DÍAS','MORDIDO','30 DAYS','BITTEN',R,56,28,530,None),
   'hotel':('30 DÍAS','CON ALIENS','30 DAYS','WITH ALIENS',R,56,24,520,None),
   'bunker2':('16 DÍAS','¿QUIÉN LLAMA?','16 DAYS',"WHO'S THERE?",R,56,34,600,None)}
PARTE={'bunker2':2}
B={'hotel':'aliens'}
Z={'bunker':(330,200,1250,717),'zombis':(150,128,1180,707),'hotel':(380,78,1280,584),'bunker2':(452,243,1312,727)}  # encuadre más cerrado
def ajusta(t,w,mx):
    s=mx
    while ImageFont.truetype(F,s).getlength(t)>w: s-=1
    return ImageFont.truetype(F,s)
for k,(a,b,c,d,col,x,y,w,xb) in T.items():
    im=Image.open(f'base-{B.get(k,k)}.jpg').convert('RGB').crop(Z.get(k,(0,0,1344,756))).resize((1920,1080),Image.LANCZOS)
    im=im.filter(ImageFilter.UnsharpMask(1.6,60,2)); im=ImageEnhance.Color(im).enhance(1.14); im=ImageEnhance.Contrast(im).enhance(1.05)
    im=ImageEnhance.Brightness(im).enhance(1.08)
    for suf,t1,t2 in(('',a,b),('-en',c,d)):
        o=im.copy(); g=Image.new('L',o.size,0); ImageDraw.Draw(g).ellipse((x-480,-420,x+w+370,560),fill=150)
        o.paste((6,9,22),(0,0),g.filter(ImageFilter.GaussianBlur(130))); D=ImageDraw.Draw(o)
        f=ajusta(t1,w,260); q=D.textbbox((x,0),t1,font=f); D.text((x,y+20-q[1]),t1,font=f,fill='white',stroke_width=17,stroke_fill=(13,10,18))
        yb=y+20+q[3]-q[1]+34; x0=xb or x-8; an=x-8+w+16-x0
        f2=ajusta(t2,an-44,150); q2=D.textbbox((0,0),t2,font=f2); h=q2[3]-q2[1]+40; tw=q2[2]-q2[0]+44
        D.rectangle((x0-9,yb-9,x0+tw+9,yb+h+9),fill=(13,10,18)); D.rectangle((x0,yb,x0+tw,yb+h),fill=col)
        D.text((x0+22-q2[0],yb+20-q2[1]),t2,font=f2,fill='white')
        if k in PARTE:   # segunda parte: etiqueta arriba a la derecha (abajo YouTube pone la duración)
            t=('PART ' if suf else 'PARTE ')+str(PARTE[k]); f3=ImageFont.truetype(F,104); q3=D.textbbox((0,0),t,font=f3); w3,h3=q3[2]-q3[0]+56,q3[3]-q3[1]+44; x3,y3=1920-44-w3,44
            D.rectangle((x3-9,y3-9,x3+w3+9,y3+h3+9),fill=(13,10,18)); D.rectangle((x3,y3,x3+w3,y3+h3),fill=(255,205,40)); D.text((x3+28-q3[0],y3+22-q3[1]),t,font=f3,fill=(13,10,18))
        o.save(f'{sys.argv[1]}/{k}-miniatura-G{suf}.jpg',quality=92,subsampling=0)
