import re,glob
from playwright.sync_api import sync_playwright
W=[1920,1440,1366,1024,768,430,390,375,360]
pages=sorted(set(re.sub(r'index\.html$','',f) for f in glob.glob('**/index.html',recursive=True) if not f.startswith('node_modules')))
bases=[('root','http://localhost:8801/'),('sub','http://localhost:8802/repo/')]
res={'err':[],'ovf':[],'broken':set()}
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,base in bases:
        for pg in pages:
            for w in (W if name=='root' else [1440,390]):
                c=b.new_page(viewport={'width':w,'height':900}); errs=[]
                c.route(lambda u:'localhost' not in u,lambda r:r.abort())
                c.on('pageerror',lambda e:errs.append(str(e)))
                c.on('response',lambda r:(r.status>=400) and res['broken'].add((name,pg,r.url,r.status)))
                c.goto(base+pg,wait_until='load',timeout=15000)
                sw=c.evaluate('document.documentElement.scrollWidth')
                if sw>w+1: res['ovf'].append((name,pg,w,sw))
                if errs: res['err'].append((name,pg,w,errs))
                if w in(1440,390):
                    for h in set(c.eval_on_selector_all('a[href]','e=>e.map(a=>a.href)')):
                        if h.startswith('http://localhost'):
                            r=c.request.get(h.split('#')[0])
                            if r.status>=400: res['broken'].add((name,pg,h,r.status))
                c.close()
    b.close()
print('pages',len(pages)); print('errors',res['err'][:8]); print('overflow',res['ovf'][:15]); print('broken',sorted(res['broken'])[:15])
