import numpy as np, subprocess, sys
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
S='/tmp/claude-0/s/781917167846/scratchpad/camara'
W,H=2560,1440; N=1493
P=[0,6.99878,13.207286,17.745513,21.44775,25.88361,29.995574,33.807981,39.608453,45.104868,49.76]
# (zoom, cx, cy) al empezar y al acabar cada plano
C=[((1,160,90),(1.13,142,96)),((1,160,90),(1.2,146,102)),((1.14,142,98),(1.14,178,84)),((1.15,140,90),(1.15,180,94)),
   ((1,160,90),(1.3,212,106)),((1.16,160,102),(1.16,164,78)),((1.0,160,90),(1.2,176,88)),((1,160,90),(1.28,190,108)),
   ((1.15,142,100),(1.0,160,90)),((1.2,134,104),(1,160,90))]
mundo=np.memmap(S+'/mundo.raw',np.uint8,'r').reshape(-1,180,320,4); todo=np.memmap(S+'/todo.raw',np.uint8,'r').reshape(-1,180,320,4)
def cam(t):
    i=max(k for k in range(10) if t>=P[k]); u=(t-P[i])/(P[i+1]-P[i]); u=u*u*(3-2*u)
    a,b=C[i]; z,cx,cy=[p+(q-p)*u for p,q in zip(a,b)]; w,h=320/z,180/z
    return min(max(0,cx-w/2),320-w),min(max(0,cy-h/2),180-h),w,h
def tramo(a):
    f0,f1,out=a
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','2','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',out],stdin=subprocess.PIPE)
    ant=-1
    for n in range(f0,f1):
        k=min(n//2,len(mundo)-1)
        if k!=ant:
            m=np.array(mundo[k,:,:,:3]); g=Image.fromarray(m).resize((3200,1800),0); td=np.array(todo[k,:,:,:3]); hud=(td!=m).any(2); ant=k
            hm=Image.fromarray((hud*255).astype(np.uint8)).resize((W,H),0); hi=Image.fromarray(td).resize((W,H),0)
        x,y,w,h=cam(n/30)
        im=g.resize((W,H),Image.BILINEAR,box=(x*10,y*10,(x+w)*10,(y+h)*10)); im.paste(hi,mask=hm)
        ff.stdin.write(im.tobytes())
    ff.stdin.close(); ff.wait()
if __name__=='__main__':
    c=[0,360,750,1140,N]; js=[(c[i],c[i+1],f"{S}/t{i}.mp4") for i in (0,3)]
    with ProcessPoolExecutor(4) as ex: list(ex.map(tramo,js))
    open(S+'/l.txt','w').write(''.join(f"file 't{i}.mp4'\n" for i in range(4)))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',S+'/l.txt','-c','copy',S+'/camara.mp4'],check=True)
