"""Junta miniaturas para mirarlas: python3 hoja.py <salida.jpg> <ancho> <columnas> <imagen>…"""
import sys
from PIL import Image
s,w,c,*L=sys.argv[1:]; w=int(w); c=int(c); h=w*9//16; W=Image.new('RGB',(c*(w+10),-(-len(L)//c)*(h+10)))
for i,n in enumerate(L): W.paste(Image.open(n).convert('RGB').resize((w,h),Image.LANCZOS),(i%c*(w+10),i//c*(h+10)))
W.save(s,quality=92)
