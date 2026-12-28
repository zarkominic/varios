cd /tmp/claude-0/s/781917167846/scratchpad/bunker15
C=/root/.cache/ask-atom/voz/zonos3/repo/servers/ggml/build/zonos3-cli; M=/root/.cache/ask-atom/voz/modelos
T='Construiste un búnker para una sola persona, y llevas dos días ahí abajo sin hablar con nadie. Esta noche estabas contando las latas, cuando sonaron tres golpes en la pared. Y detrás de esa pared solo hay tierra.'
for s in 1 2 3; do nice -n -12 $C $M/zonos3/backbone-ptq.gguf --cpu --tts "$T" v$s.wav --speaker-embedding $M/zonos3/voces/Rodrigo_es_M_1.embedding.npy --seed $s --headroom-db 3 --control mood.arousal=0.3 --control mood.valence=0.4 --max 1500 > v$s.log 2>&1; grep -o "eos_frame=[-0-9]*" v$s.log; ffmpeg -v error -y -i v$s.wav -ar 16000 -ac 1 w$s.wav; done
sed "s/WhisperModel(sys.argv\[1\] if len(sys.argv)>1 else 'small'/WhisperModel('small'/" ../prueba15/pal.py > pal.py; /root/.cache/ask-atom/voz/venv/bin/python pal.py
