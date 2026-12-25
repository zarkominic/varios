import json,subprocess,concurrent.futures as cf,collections,time
o=json.load(open('busca.json')); V={}; QQ=collections.defaultdict(set)
for q,l in o.items():
    if isinstance(l,list):
        for e in l:
            if e.get('channel_id') and (e.get('duration') or 0)>=240: V[e['id']]=e; QQ[e['channel_id']].add(q)
C=collections.defaultdict(list)
for e in V.values(): C[e['channel_id']].append(e)
print('largos',len(V),'canales',len(C),flush=True)
P=[c for c,l in C.items() if max(e.get('view_count') or 0 for e in l)>=8000]
P.sort(key=lambda c:(-len(QQ[c]),-max(e.get('view_count') or 0 for e in C[c])))
print('candidatos',len(P),flush=True); P=P[:320]
def f(c):
    try:
        r=subprocess.run(['v/bin/yt-dlp','--flat-playlist','-J','--playlist-end','90','--extractor-args','youtubetab:approximate_date',f'https://www.youtube.com/channel/{c}/videos'],capture_output=True,text=True,timeout=40)
        j=json.loads(r.stdout); return c,dict(nombre=j.get('channel'),subs=j.get('channel_follower_count'),desc=(j.get('description') or '')[:300],q=sorted(QQ[c]),v=[dict(id=e['id'],t=e['title'],n=e.get('view_count'),d=e.get('duration'),f=e.get('timestamp')) for e in j['entries']])
    except Exception as x: return c,None
R={}; t=time.time()
with cf.ThreadPoolExecutor(16) as x:
    for c,d in x.map(f,P):
        if d: R[c]=d
json.dump(R,open('canales.json','w')); print(len(R),'canales leidos en',round(time.time()-t),'s')
