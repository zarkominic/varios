import soundfile as sf,subprocess,sys,json
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3)
for k in sys.argv[1:]:
    subprocess.run(['ffmpeg','-v','error','-y','-i',k+'.wav','-ar','16000','-ac','1','w_'+k+'.wav'],check=True)
    a,_=sf.read('w_'+k+'.wav',dtype='float32'); seg,_=m.transcribe(a,language='es',word_timestamps=True)
    w=[[x.word.strip(),round(x.start,2),round(x.end,2)] for s in seg for x in s.words]; json.dump(w,open(k+'.json','w'),ensure_ascii=False); print(k,round(len(a)/16000,2),' '.join(f'{x[0]}@{x[1]}' for x in w))
