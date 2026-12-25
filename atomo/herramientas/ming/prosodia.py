"""La voz de A con el ritmo y la melodía de B (dicen lo mismo): DTW sobre MFCC y PSOLA de Praat. Así se hizo voces/michael-m1.wav:
  python3 prosodia.py michael.wav m1.wav michael-m1.wav      (pip install praat-parselmouth soundfile numpy)"""
import sys,numpy as np,parselmouth as pm
from parselmouth.praat import call
A,B,SAL=sys.argv[1:4]
def carga(f):
    s=pm.Sound(f); s=s.convert_to_mono() if s.n_channels>1 else s; s=s.resample(24000); v=s.values[0]; e=np.convolve(v**2,np.ones(480)/480,'same')**.5; k=np.nonzero(e>e.max()*.02)[0]; a,b=max(0,k[0]-1200),min(len(v),k[-1]+2400); return pm.Sound(v[a:b],24000)
a,b=carga(A),carga(B); H=.01
def mf(s):
    m=s.to_mfcc(number_of_coefficients=13,window_length=.025,time_step=H); x=m.to_array().T; t=np.array([m.frame_number_to_time(i+1) for i in range(len(x))]); x=x.copy(); x[:,0]*=.5; return (x-x.mean(0))/x.std(0),t
X,tx=mf(a); Y,ty=mf(b); D=np.sqrt(((X[:,None]-Y[None])**2).sum(2)); n,m=D.shape; C=np.full((n+1,m+1),1e18); C[0,0]=0; P=np.zeros((n,m),int)
for i in range(n):
    for j in range(m):
        o=(C[i,j],C[i,j+1]+.8,C[i+1,j]+.8); k=int(np.argmin(o)); C[i+1,j+1]=o[k]+D[i,j]; P[i,j]=k
i,j=n-1,m-1; R=[]
while i>=0 and j>=0:
    R.append((i,j)); k=P[i,j]; i,j=(i-1,j-1) if k==0 else (i-1,j) if k==1 else (i,j-1)
R=np.array(R[::-1]); ta,tb=tx[R[:,0]],ty[R[:,1]]
u=np.arange(0,a.duration,.06); u[-1]=a.duration; ua=np.unique(ta); ub=np.array([tb[ta==q].mean() for q in ua]); w=np.interp(u,np.r_[0,ua,a.duration],np.r_[0,ub,b.duration])
w=np.convolve(np.pad(w,2,'edge'),np.ones(5)/5,'valid'); w[0],w[-1]=0,b.duration; r=np.clip(np.diff(w)/np.diff(u),.45,3.)
pa,pb=[call(s,'To Pitch (ac)',.005,60,15,'no',.03,.45,.01,.35,.14,300 ) for s in (a,b)]
def f0(p): x=p.selected_array['frequency']; return p.xs(),x
xa,fa=f0(pa); xb,fb=f0(pb); ma,mb=np.median(fa[fa>0]),np.median(fb[fb>0]); print('tonos',ma,mb,'dur',a.duration,b.duration)
M=call(a,'To Manipulation',.005,60,300); PT=call('Create PitchTier','p',0,a.duration); DT=call('Create DurationTier','d',0,a.duration)
v=fb>0
for t,f in zip(xa,fa):
    if f<=0: continue
    q=np.interp(t,(u[1:]+u[:-1])/2,(w[1:]+w[:-1])/2); k=np.argmin(np.abs(xb[v]-q))
    g=ma*fb[v][k]/mb if abs(xb[v][k]-q)<.05 else f
    call(PT,'Add point',t,float(np.clip(g,65,260)))
for k,x in enumerate(r): call(DT,'Add point',(u[k]+u[k+1])/2,float(x))
call([M,PT],'Replace pitch tier'); call([M,DT],'Replace duration tier'); s=call(M,'Get resynthesis (overlap-add)'); s.save(SAL,'WAV'); print('sale',s.duration)
