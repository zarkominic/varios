import json,numpy as np,soundfile as sf,subprocess
SR=48000; T=json.load(open('T1.json')); N=int(T['fin']*SR); t=np.arange(N)/SR; rng=np.random.default_rng(4); A,B=T['a'],T['b']
rms=lambda x:np.sqrt(np.mean(x**2)+1e-12); db=lambda d:10**(d/20)
def lee(f): subprocess.run(['ffmpeg','-v','error','-y','-i',f+'.wav','-ar',str(SR),'-ac','1','t48.wav'],check=True); return sf.read('t48.wav')[0]
voz=np.zeros(N+SR*2); f=int(.02*SR)
def pon(x,s): x=x.copy(); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); i=int(s*SR); voz[i:i+len(x)]+=x*db(-19)/rms(x[np.abs(x)>.01])
v=lee('V'); k=int(10.33*SR); pon(v[:k],.25); pon(v[k:],.25+.75+10.33); pon(lee('A2'),A); pon(lee('B2'),B); voz=voz[:N]; sf.write('voz.wav',voz,SR,subtype='FLOAT')
def golpe():
    n=int(.9*SR); q=np.arange(n)/SR; f0=62+58*np.exp(-q*38); g=np.sin(2*np.pi*np.cumsum(f0)/SR)*np.exp(-q*11); r=rng.standard_normal(n)
    x=g+np.convolve(r,np.ones(40)/40,'same')*np.exp(-q*60)*2.2+np.sin(2*np.pi*182*q)*np.exp(-q*34)*.5
    for d,l in((.031,.32),(.057,.24),(.093,.17),(.141,.11),(.21,.07)): z=int(d*SR); x[z:]+=x[:-z]*l
    return x/np.max(np.abs(x))
ef,_=sf.read('son/efectos.wav',always_2d=True); esr=_; 
if esr!=SR: subprocess.run(['ffmpeg','-v','error','-y','-i','son/efectos.wav','-ar',str(SR),'t48.wav'],check=True); ef,_=sf.read('t48.wav',always_2d=True)
ef=np.pad(ef,((0,max(0,N-len(ef))),(0,0)))[:N].astype(float)
for L,fu in((T['golpes'],.62),(T['golpes2'],.85)):
    for q in L: x=golpe()*fu; z=int(q*SR); e=min(N,z+len(x)); ef[z:e]+=x[:e-z,None]
# la sirena de aviso: un motor que sube y baja (dos tonos a una tercera menor), con eco de calle; dentro de casa suena tapada
np.seterr(invalid="ignore"); per=5.2; u=((t-(A+11.8))%per)/per; hz=210+250*np.where(u<.42,np.sin(u/.42*np.pi/2)**1.2,np.where(u<.7,1,np.cos((u-.7)/.3*np.pi/2)**1.1)); ph=2*np.pi*np.cumsum(hz)/SR
si=sum(np.sin(ph*m*r+m)*g for r in(1,1.2) for m,g in((1,1),(2,.5),(3,.34),(4,.16),(5,.1))); si/=np.max(np.abs(si))
eco=si.copy()
for d,l in((.11,.4),(.23,.3),(.37,.2)): z=int(d*SR); eco[z:]+=si[:-z]*l
k=np.exp(-np.arange(400)/60.); tap=np.convolve(eco,k/k.sum(),'same')*1.6
s=lambda a,b:np.clip((t-a)/(b-a),0,1)**2*(3-2*np.clip((t-a)/(b-a),0,1)); tr=lambda a,b,e=.08:s(a-e,a+e)*(1-s(b-e,b+e))
fuera=.17*tr(A+11.8,A+13.0)+.075*tr(T['jardin'],B+2.04)+.085*tr(B+5.6,B+9.55)+.12*tr(B+19.55,B+22.2)+.17*tr(B+22.2,T['fin']-.3,.3)
dentro=.075*tr(A+13.0,A+13.62)+.045*tr(A+13.62,A+16.68)+.075*tr(A+21.2,T['jardin'])
sir=eco*fuera+tap*dentro; ef+=np.stack([sir,np.roll(sir,int(.012*SR))],1)
# fondo grave del búnker hasta los golpes
env=.25*s(4.1,5.6)+.75*s(6.3,10.2); env*=1-s(10.24,10.3); env+=.55*s(11.6,13.0)*(1-s(14.2,14.45)); nz=np.convolve(rng.standard_normal(N),np.ones(220)/220,'same')*3
fo=(np.sin(2*np.pi*65.4*t)+.6*np.sin(2*np.pi*66*t)+.4*np.sin(2*np.pi*98*t+np.sin(t*.9))+nz)*env; ef+=(fo*db(-29)/rms(fo[int(9*SR):int(10*SR)]))[:,None]
sf.write('ef.wav',ef,SR,subtype='FLOAT'); print('pico ef',np.abs(ef).max().round(2),'voz acaba',np.nonzero(np.abs(voz)>.01)[0][-1]/SR)
