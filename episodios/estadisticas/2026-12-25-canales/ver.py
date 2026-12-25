import json,time,sys,urllib.request as u,concurrent.futures as cf
R=json.load(open('canales.json')); now=time.time()
S='''The Lore Gap|Nils History|Verdane|First Humans|Finest Explainer|David Uncover|GR Uncovered|Enoch Unsealed|Owens Bible|Christian Nerd|Animated History|Talkin' Bout|The Scribble Scholar|MythLore Unpacked|The Gnostic Sun|Testament Tales|Golden Path Studios|BetaRayWill|LIT|Hunger Games Explained|Unsolved & Uncovered|Pixel Playback|Mr. Discovery|Dave Explains|quack doc'''.split('|')
sel={}
for n in S:
    for c,d in R.items():
        if (d['nombre'] or '').strip().startswith(n): sel[n]=c; break
json.dump(sel,open('sel.json','w'))
for n,c in sel.items():
    d=R[c]; v=[x for x in d['v'] if (x['d'] or 0)>=180 and x['n']]; v.sort(key=lambda x:-x['n'])
    print(f"\n## {n} · {d['subs']} subs · {d.get('total')} vid · {(d['desc'] or '')[:110]!r}")
    for x in v[:6]+([None] if len(v)>8 else [])+(v[-2:] if len(v)>8 else []):
        print('   …' if x is None else f"   {x['n']/1000:.0f}k · {x['d']//60}min · {(now-x['f'])/86400:.0f}d · {x['t'][:95]}")
