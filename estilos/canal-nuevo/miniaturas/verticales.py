"""Miniaturas verticales (1080×1920) de los Shorts, sin letras. Uso, desde esta carpeta: python3 verticales.py <atomo/build/salida>
Con «base»: la ilustración del vídeo largo, en cuadrado sobre ella misma difuminada (x del cuadrado). Con un segundo: lo mismo con ese fotograma del vídeo."""
import subprocess, sys
from PIL import Image, ImageEnhance, ImageFilter
S = sys.argv[1]
L = {('bunker', 1): ('base-bunker.jpg', 430), ('bunker', 2): (1069.9, 100), ('zombis', 1): ('base-zombis.jpg', 580), ('zombis', 2): (662.3, 560),
     ('hotel', 1): ('base-aliens.jpg', 575), ('hotel', 2): (956.1, 512), ('bunker2', 1): ('base-bunker2.jpg', 505), ('bunker2', 2): (639.7, 816),
     ('cine', 1): (102.0, 552), ('cine', 2): (8.9, 560)}
for (v, n), (q, x) in L.items():
    f = f'{S}/shorts/{v}-short{n}-miniatura.jpg'
    if isinstance(q, str): c = Image.open(q).convert('RGB').crop((x, 0, x + 756, 756))
    else:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(q), '-i', f'{S}/{v}.mp4', '-frames:v', '1', '-vf', f'crop=1440:1440:{x}:0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
        c = Image.frombytes('RGB', (1440, 1440), r)
    l = c.width; W = c.crop((l * 7 // 32, 0, l * 25 // 32, l)).resize((1080, 1920)).filter(ImageFilter.GaussianBlur(45))
    W = ImageEnhance.Brightness(W).enhance(.6); W.paste(c.resize((1080, 1080), Image.LANCZOS), (0, 380)); W.save(f, quality=93)
