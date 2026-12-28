import sys
from faster_whisper import WhisperModel
import glob,os
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3)
for k in (1,2,3):
    import soundfile as sf
    a,_s=sf.read(f'w{k}.wav',dtype='float32')
    seg,_=m.transcribe(a,language='es',word_timestamps=True)
    print(k,' '.join(f'{w.word.strip()}@{w.start:.2f}' for s in seg for w in s.words))
