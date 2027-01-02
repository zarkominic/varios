import json,re,urllib.request as u,concurrent.futures as cf
R=json.load(open('canales.json'))
def num(s):
    m=re.match(r'([\d.,]+)\s*(thousand|million|billion)?',s); return int(float(m[1].replace(',',''))*{None:1,'thousand':1e3,'million':1e6,'billion':1e9}[m[2]])
def f(c):
    for _ in range(2):
        try:
            h=u.urlopen(u.Request(f'https://www.youtube.com/channel/{c}/videos?hl=en&gl=US',headers={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36','Accept-Language':'en-US','Cookie':'SOCS=CAI'}),timeout=20).read().decode()
            m=re.search(r'accessibilityLabel":"([\d.,]+(?: thousand| million| billion)?) subscribers?(?:, ([\d.,]+(?: thousand)?) videos?)?',h); n=m and m[2] and [0,m[2]]
            if m: return c,num(m[1]),num(n[1]) if n else None
        except Exception as e: pass
    return c,None,None
with cf.ThreadPoolExecutor(16) as x:
    for c,s,n in x.map(f,R): R[c]['subs']=s; R[c]['total']=n
json.dump(R,open('canales.json','w')); print(sum(d['subs'] is not None for d in R.values()),'con suscriptores')
