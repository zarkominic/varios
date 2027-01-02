"""Cómo suena cada nombre propio, cada vez que sale: el guion | NeMo | Omnilingual. Se mira entera: si un nombre sale de dos maneras, se cambia su grafía
en hacer_guion.py (peluches, 01/01/2027: «Iris» sonaba «Airis» 3 de cada 4 veces y ningún otro control lo vio; con «Íris», bien).
Uso (con el Python del entorno «hablante»): control-nombres.py <build o build/solo-es> <es|en> Nombre1 Nombre2 …"""
import json,glob,sys,numpy as np,soundfile as sf,sherpa_onnx as so
from scipy.signal import resample_poly
B,l=sys.argv[1]+'/',sys.argv[2]; W=json.load(open(B+'linea.json'))['palabras'][l]; x,sr=sf.read(f'{B}voz-{l}.wav',dtype='float32')
g=np.gcd(sr,16000); y=resample_poly(x,16000//g,sr//g).astype('float32'); C='/root/.cache/ask-atom/voz/hablante/ctc'
d=glob.glob(C+f'/sherpa-onnx-nemo-fast-conformer-ctc-{l}-*')[0]; N=so.OfflineRecognizer.from_nemo_ctc(model=d+'/model.onnx',tokens=d+'/tokens.txt',num_threads=2)
o=glob.glob(C+'/sherpa-onnx-omnilingual*')[0]; O=so.OfflineRecognizer.from_omnilingual_asr_ctc(model=o+'/model.int8.onnx',tokens=o+'/tokens.txt',num_threads=2)
def oye(R,a,b):
    z=np.zeros(4800,'float32'); s=R.create_stream(); s.accept_waveform(16000,np.concatenate([z,y[int(a*16000):int(b*16000)],z])); R.decode_stream(s); return s.result.text.strip()
for n in sys.argv[3:]:
    for k,w in enumerate(W):
        if w['p'].strip('.,;«»:')==n:
            a=W[max(0,k-2)]['i']-.05; b=W[min(len(W)-1,k+2)]['f']+.05
            print(f"{int(a//60)}:{a%60:04.1f} | {' '.join(q['p'] for q in W[max(0,k-2):k+3])} | {oye(N,a,b)} | {oye(O,a,b)}")
