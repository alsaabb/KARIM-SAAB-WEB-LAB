import json,re,sys,collections,os
from html import unescape
BASE="https://alsaabb.github.io/KARIM-SAAB-WEB-LAB/dist/"
frag={}
for i in range(3): frag.update(json.load(open(f'/tmp/audit/frag_{i}.json')))
share=set(os.listdir('/tmp/s/dist/share/en'))
def clean(h,lang):
    h=re.sub(r'<(script|style|button|form|iframe|select|input|textarea|svg|noscript)\b.*?</\1>','',h,flags=re.S|re.I)
    h=re.sub(r'<input[^>]*>','',h)
    h=re.sub(r'<section class="page-header.*?</section>','',h,count=1,flags=re.S)
    h=re.sub(r'<section class="ks-share-v1".*?</section>','',h,flags=re.S)
    h=re.sub(r'<nav class="source-return".*?</nav>','',h,flags=re.S)
    h=re.sub(r'\s(style|onclick|data-[a-z-]+|aria-hidden|tabindex|id)="[^"]*"','',h)
    def href(m):
        u=m.group(1)
        if u.startswith('#/'):
            parts=u[2:].split('/')
            if len(parts)>=2 and parts[1]:
                stem='-'.join(parts[1:]) if parts[1] not in('',) else ''
                if stem+'.html' in share: return 'href="'+BASE+'share/'+parts[0]+'/'+stem+'.html"'
            if len(parts)==2 and parts[1]=='' or len(parts)==1: return 'href="'+BASE+'share/'+parts[0]+'/home.html"'
            return 'href="'+BASE+'index.html'+u+'"'
        return m.group(0)
    h=re.sub(r'href="([^"]*)"',href,h)
    h=re.sub(r'src="(assets/[^"]*)"',lambda m:'src="'+BASE+m.group(1)+'"',h)
    h=re.sub(r'\s+',' ',h)
    return h.strip()
def text(h): return ' '.join(unescape(re.sub(r'<[^>]+>',' ',h)).split())
out={};sent=collections.Counter()
for r,h in frag.items():
    if not h: continue
    lang=r.split('/')[1]; c=clean(h,lang); out[r]=c
    for s in set(re.split(r'(?<=[.!?؟۔])\s+',text(c))): sent[s]+=1
res={}
for r,c in out.items():
    t=text(c); ss=re.split(r'(?<=[.!?؟۔])\s+',t)
    uniq=[s for s in ss if sent[s]<=2]
    res[r]=(len(t.split()),len(' '.join(uniq).split()))
json.dump({'clean':out,'stats':res},open('/tmp/audit/clean.json','w'),ensure_ascii=False)
import statistics
u=[v[1] for v in res.values()];print(len(res),statistics.median(u),sum(x>=150 for x in u),sum(x>=100 for x in u))
by=collections.defaultdict(list)
for r,v in res.items(): by[r.split('/')[2] if r.count('/')>1 else ''].append(v[1])
for k,v in sorted(by.items()):print(k,len(v),sum(x>=150 for x in v),statistics.median(v))
