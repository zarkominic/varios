cd /tmp/claude-0/s/781917167846/scratchpad/estilo; export NODE_PATH=$(npm root -g)
for i in 0 1 2; do node clip5.mjs ../min1/T1.json ../min1/p$i.mp4 $i/3 & done; wait
cd ../min1; printf "file p0.mp4\nfile p1.mp4\nfile p2.mp4\n" > l.txt; ffmpeg -v error -y -f concat -i l.txt -c copy img.mp4; ffprobe -v error -count_packets -show_entries stream=nb_read_packets,duration -of csv=p=0 img.mp4
