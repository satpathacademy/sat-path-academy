from playwright.sync_api import sync_playwright
import urllib.parse,subprocess,time
B='http://localhost:8801/'
out=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    def pg(path,w=1280):
        c=b.new_page(viewport={'width':w,'height':900}); c.route(lambda u:'localhost' not in u and 'wa.me' not in u,lambda r:r.abort()); 
        c.route('**/wa.me/**',lambda r:r.fulfill(status=200,body='wa'))
        errs=[];c.on('pageerror',lambda e:errs.append(str(e)));c.errs=errs;c.goto(B+path);return c
    # booking forms
    for path,fills in [('tutoring/',{'#demo-student-name':'Test Student','#demo-email':'a@b.com','#demo-timezone':'IST'}),('tutoring/one-to-one/',{'#oto-name':'Test','#oto-email':'a@b.com','#oto-goals':'Algebra'}),('tutoring/group-classes/',{'#grp-name':'Test','#grp-email':'a@b.com','#grp-goals':'Algebra'})]:
        c=pg(path)
        for k,v in fills.items(): c.fill(k,v)
        c.locator('form button[type=submit]').first.click()
        try: c.wait_for_url('**/wa.me/**',timeout=5000)
        except Exception as e: pass
        u=c.url; out.append((path,'WA' if 'wa.me/918107563723' in u else 'FAIL '+u, urllib.parse.unquote(u.split('text=')[-1])[:160].replace('\n',' | '), c.errs)); c.close()
    # invalid booking should not redirect
    c=pg('tutoring/'); c.locator('form button[type=submit]').first.click(); c.wait_for_timeout(500); out.append(('invalid stays', c.url==B+'tutoring/')); c.close()
    # images load on all pages
    import glob,re
    for f in sorted(glob.glob('/home/claude/out/**/index.html',recursive=True)):
        if 'node_modules' in f: continue
        path=f.replace('/home/claude/out/','').replace('index.html','')
        c=pg(path); c.evaluate("window.scrollTo(0,document.body.scrollHeight)"); 
        c.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')"); c.wait_for_timeout(300)
        bad=c.evaluate("[...document.images].filter(i=>!i.complete||i.naturalWidth==0).map(i=>i.src)")
        if bad or c.errs: out.append(('IMG/ERR',path,bad,c.errs))
        c.close()
    # store: search/filter, buy now
    c=pg('digital-store/'); c.fill('#catalog-search','formula'); c.wait_for_timeout(300)
    vis=c.evaluate("[...document.querySelectorAll('.product-item')].filter(e=>e.offsetParent).length"); out.append(('store search formula visible',vis))
    c.fill('#catalog-search','zzzz'); c.wait_for_timeout(300); out.append(('empty msg visible',c.evaluate("!!document.getElementById('no-products-message').offsetParent"))); 
    c.fill('#catalog-search',''); c.fill('#hero-search-input','geometry'); c.press('#hero-search-input','Enter'); c.wait_for_timeout(500)
    out.append(('hero search -> catalog',c.input_value('#catalog-search'),c.url)); c.close()
    c=pg('digital-store/'); c.locator('.add-to-cart-btn').first.click()
    try: c.wait_for_url('**/wa.me/**',timeout=5000)
    except: pass
    out.append(('buy now',c.url[:90])); c.close()
    c=pg('blog/'); c.fill('#blog-search-form input','mistakes'); c.press('#blog-search-form input','Enter'); c.wait_for_timeout(400); out.append(('blog search url/visible',c.url,c.evaluate("[...document.querySelectorAll('main article')].filter(e=>e.offsetParent).length"))); c.close()
    c=pg('blog/'); c.fill('#newsletter-email','x@y.com'); c.click('#newsletter-form button'); c.wait_for_timeout(300); out.append(('newsletter',c.inner_text('#newsletter-status'))); c.close()
    c=pg('practice/'); out.append(('practice search form',c.evaluate("!!document.getElementById('practice-search-form')"))); c.fill('#practice-search-form input','algebra'); c.press('#practice-search-form input','Enter'); c.wait_for_timeout(500); out.append(('practice after search',c.url)); c.close()
    c=pg('',390); c.click('#mobile-menu-open'); out.append(('mobile menu open',c.evaluate("!document.getElementById('mobile-nav-drawer').hidden"))); c.keyboard.press('Escape'); out.append(('esc closes',c.evaluate("document.getElementById('mobile-nav-drawer').hidden"))); c.close()
    b.close()
for o in out: print(o)
