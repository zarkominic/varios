import json,numpy as np,soundfile as sf,subprocess
SR=48000; T=json.load(open('T.json')); N=int(T['fin']*SR); t=np.arange(N)/SR; rng=np.random.default_rng(4)
subprocess.run(['ffmpeg','-v','error','-y','-i','v2.wav','-ar',str(SR),'-ac','1','v2_48.wav'],check=True)
v,_=sf.read('v2_48.wav'); off=.25; ins=.75; k=int(10.33*SR)   # el corte cae en el silencio de 9,96 a 10,71
voz=np.zeros(N+SR); f=int(.02*SR); a=v[:k].copy(); b=v[k:].copy(); a[-f:]*=np.linspace(1,0,f); b[:f]*=np.linspace(0,1,f)
i=int(off*SR); voz[i:i+len(a)]+=a; j=int((off+ins)*SR)+k; voz[j:j+len(b)]+=b; voz=voz[:N]; print('voz acaba en',round((j+len(b))/SR,2))
rms=lambda x:np.sqrt(np.mean(x**2)+1e-12); act=np.abs(voz)>.01; voz*=10**(-19/20)/rms(voz[act])
def golpe(fu=1.):
    n=int(.9*SR); q=np.arange(n)/SR; f0=62+58*np.exp(-q*38); g=np.sin(2*np.pi*np.cumsum(f0)/SR)*np.exp(-q*11)
    r=rng.standard_normal(n); c=np.convolve(r,np.ones(40)/40,'same')*np.exp(-q*60)*2.2; m=np.sin(2*np.pi*182*q)*np.exp(-q*34)*.5
    x=g+c+m
    for d,l in((.031,.32),(.057,.24),(.093,.17),(.141,.11),(.21,.07)): z=int(d*SR); x[z:]+=x[:-z]*l
    return x/np.max(np.abs(x))*fu
ef,_=sf.read('son/efectos.wav',always_2d=True); ef=np.pad(ef,((0,max(0,N-len(ef))),(0,0)))[:N]
gp=np.zeros(N)
for L,fu in((T['golpes'],.5),(T['golpes2'],.62)):
    for q in L: x=golpe(fu); z=int(q*SR); e=min(N,z+len(x)); gp[z:e]+=x[:e-z]
# fondo grave que crece hasta los golpes, se corta y vuelve con la tierra
s=lambda a,b:np.clip((t-a)/(b-a),0,1)**2*(3-2*np.clip((t-a)/(b-a),0,1))
env=.25*s(5.1,6.6)+.75*s(6.6,10.2); env*=1-s(10.24,10.3); env+=.55*s(11.6,13.6)*(1-s(13.94,13.99))
nz=np.convolve(rng.standard_normal(N),np.ones(220)/220,'same')*3
fo=(np.sin(2*np.pi*55*t)+.7*np.sin(2*np.pi*55.6*t)+.45*np.sin(2*np.pi*82.6*t+np.sin(t*.9))+.35*np.sin(2*np.pi*110.3*t)*(.6+.4*np.sin(2*np.pi*.4*t))+nz)*env; fo*=10**(-31/20)/rms(fo[int(9*SR):int(10*SR)])
fin=1-s(T['fin']-.12,T['fin'])
mix=np.stack([voz+gp+fo]*2,1)+ef; mix*=fin[:,None]; sf.write('mez.wav',mix*.8,SR); print('pico',round(np.abs(mix*.8).max(),2),'golpe/voz dB',round(20*np.log10(rms(gp[int(10.3*SR):int(10.5*SR)])/rms(voz[act])),1))
