import subprocess,json,concurrent.futures as cf,urllib.parse
Q=["ancient mystery explained animated","history mystery documentary animated","pixel art history documentary","pixel art documentary","pixel art explained history","animated history story","lost civilization mystery explained","vikings greenland disappeared","book of enoch explained","book banned from the bible","ancient astronauts explained","atlantis mystery","gobekli tepe explained","oak island mystery explained","lost treasure mystery","beale ciphers","roanoke colony mystery","mary celeste mystery","voynich manuscript explained","wow signal explained","san jose galleon treasure","pirate history animated","ching shih pirate queen","antikythera mechanism explained","piri reis map mystery","king tut tomb secret","noah's ark found","alexander the great tomb lost","pentagon ufo files explained","roswell explained","underworld mythology ancient cultures","dune lore explained","doctor doom explained","haymitch explained","unsolved history mystery","strange history animated short documentary","forgotten history story","what happened to lost colony","bible mystery explained animated","ancient text forbidden"]
def f(q):
    u='https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp=EgQIBRAB'
    r=subprocess.run(['v/bin/yt-dlp','--flat-playlist','-J','--playlist-end','40','--extractor-args','youtubetab:approximate_date',u],capture_output=True,text=True,timeout=180)
    try: return q,json.loads(r.stdout)['entries']
    except Exception: return q,r.stderr[-200:]
o={}
with cf.ThreadPoolExecutor(4) as x:
    for q,e in x.map(f,Q): o[q]=e; print(q,len(e) if isinstance(e,list) else e,flush=True)
json.dump(o,open('busca.json','w'))
