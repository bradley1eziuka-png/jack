import urllib.request,urllib.error,urllib.parse,re,json,html,sys,os,ssl
from html.parser import HTMLParser
B="https://corridorcustomsllc.com"
class NoRedir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a,**k): return None
op=urllib.request.build_opener(NoRedir)
def fetch(u):
    req=urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0 (migration-audit)"})
    try:
        r=op.open(req,timeout=30); return r.status,{k.lower():v for k,v in r.headers.items()},r.read()
    except urllib.error.HTTPError as e:
        return e.code,{k.lower():v for k,v in e.headers.items()},e.read()
    except Exception as e: return 0,{"error":str(e)},b""
sm=open("sitemap.xml.out").read()
urls=re.findall(r"<loc>(.*?)</loc>",sm)
seen={};queue=list(urls);extra=["/privacy-policy/","/privacy/","/terms/","/terms-of-service/","/contact/","/about/","/about-us/","/services/","/galleries/","/gallery/","/contact-us/","/reviews","/services/gener","/sitemap","/404","/this-page-does-not-exist/","/services/tile-installation","/blog/","/thank-you/","/quote/","/estimate/"]
queue+= [B+e for e in extra]
def txt(h):
    h=re.sub(r"<(script|style|noscript|svg)[\s\S]*?</\1>","",h); h=re.sub(r"<[^>]+>"," ",h); return re.sub(r"\s+"," ",html.unescape(h)).strip()
res=[]
while queue:
    u=queue.pop(0)
    if u in seen: continue
    seen[u]=1
    s,hd,body=fetch(u)
    h=body.decode("utf-8","replace")
    r={"url":u,"status":s,"location":hd.get("location") or hd.get("Location"),"ctype":hd.get("content-type"),"bytes":len(body)}
    if s==200 and "html" in (hd.get("content-type") or ""):
        g=lambda p:(re.search(p,h,re.I|re.S) or [None,None])[1]
        r["title"]=html.unescape(g(r"<title>(.*?)</title>") or "")
        r["description"]=html.unescape(g(r'<meta name="description" content="(.*?)"') or "")
        r["canonical"]=g(r'<link rel="canonical" href="(.*?)"')
        r["robots"]=g(r'<meta name="robots" content="(.*?)"')
        r["og_url"]=g(r'property="og:url" content="(.*?)"')
        r["headings"]=[(lv,txt(t)) for lv,t in re.findall(r"<h([1-6])[^>]*>([\s\S]*?)</h\1>",h)]
        links=sorted(set(html.unescape(x) for x in re.findall(r'<a [^>]*href="([^"]+)"',h)))
        r["links"]=links
        r["jsonld"]=[json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S) if x.strip()]
        r["images"]=len(re.findall(r"<img",h))
        r["text"]=txt(h)
        open("page_"+(re.sub(r"[^a-z0-9]+","_",urllib.parse.urlparse(u).path.lower()).strip("_") or "home")+".html","wb").write(body)
        for l in links:
            a=urllib.parse.urljoin(u,l.split("#")[0])
            p=urllib.parse.urlparse(a)
            if p.netloc in ("corridorcustomsllc.com","www.corridorcustomsllc.com") and not re.search(r"\.(png|jpg|jpeg|webp|svg|css|js|ico|pdf|xml|txt)$",p.path,re.I):
                a=B+p.path+("?"+p.query if p.query else "")
                if a not in seen: queue.append(a)
    res.append(r)
json.dump(res,open("crawl.json","w"),indent=1,ensure_ascii=False)
for r in res: print(r["status"],r["url"],"->",r.get("location") or "", "|",(r.get("title") or "")[:70])
