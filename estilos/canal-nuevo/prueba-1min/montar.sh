cd /tmp/claude-0/s/781917167846/scratchpad/min1; F=$(python3 -c "import json;print(json.load(open('T1.json'))['fin'])")
/root/.cache/ask-atom/voz/venv/bin/python mez.py
# mezcla G de montar-largo.sh
ffmpeg -v error -y -i voz.wav -i son/musica.wav -i ef.wav -filter_complex "[0:a]aresample=48000,aformat=sample_fmts=flt,pan=stereo|c0=c0|c1=c0,asplit=3[voz][llave][llave2];[1:a]aresample=48000,equalizer=f=2500:t=q:w=0.8:g=-5,volume=-7.7dB[mus];[mus][llave]sidechaincompress=threshold=0.02:ratio=2.5:attack=15:release=2000[fondo];[2:a]volume=-6dB[efx0];[efx0][llave2]sidechaincompress=threshold=0.05:ratio=3:attack=10:release=300[efx];[voz][fondo][efx]amix=inputs=3:duration=first:normalize=0,aresample=192000,alimiter=limit=0.5:attack=5:release=50:level=false,aresample=48000,afade=t=out:st=$(python3 -c "print($F-.5)"):d=0.5[a]" -map "[a]" -c:a pcm_f32le pre.wav
python3 /home/user/varios/atomo/herramientas/sonido_g.py final pre.wav fin.wav --tp -2 --informe fin.json 2>&1 | tail -3 || true
ls -la fin.wav | cut -c24-; ffmpeg -hide_banner -i fin.wav -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E " I:  | LRA:|Peak: "
