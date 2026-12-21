import re,glob,os,shutil
from PIL import Image
S=lambda f:open(f).read()
def W(f,s): open(f,'w').write(s)
# 1 remove blog stubs
for d in glob.glob('blog/*/'):
    f=d+'index.html'
    if os.path.exists(f) and 'Article coming soon' in S(f): shutil.rmtree(d)
# 2 blog index
f='blog/index.html'; s=S(f)
if 'id="blog-posts"' not in s:
    a=s.find('<section class="bg-pure-white py-2xl lg:py-section-y">',s.find('</section>'))
    e=s.rfind('<section',0,s.find('Learn a Little Mathematics Every Day'))
    new='''<section id="blog-posts" class="bg-soft-ivory py-2xl lg:py-section-y"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x flex flex-col gap-xl"><div class="flex flex-col md:flex-row md:items-end md:justify-between gap-md"><div class="flex flex-col gap-sm"><span class="font-label text-label-md text-accent-orange-hover uppercase tracking-wider">Articles &amp; Guides</span><h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">Latest from the Blog</h2></div><div><label for="blog-cat" class="sr-only">Filter by category</label><select id="blog-cat" data-cat hidden class="rounded-full border border-navy-border bg-pure-white px-md py-sm font-body text-body-md text-charcoal"><option value="all">All categories</option></select></div></div><div data-grid class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg"></div><p data-none hidden class="font-body text-body-md text-charcoal-muted">No articles match your search.</p><div data-empty hidden class="bg-pure-white border border-light-outline-variant rounded-lg p-xl flex flex-col gap-md max-w-2xl"><h3 class="font-headline text-title-md text-deep-navy">New articles are on the way</h3><p class="font-body text-body-md text-charcoal-muted">In the meantime, explore our free practice resources or ask us anything about SAT Math on WhatsApp.</p><div class="flex flex-wrap gap-md"><a href="../practice/" class="inline-flex items-center rounded-full bg-deep-navy text-pure-white font-label text-label-md px-lg py-sm">Free Practice Resources</a><a href="https://wa.me/918107563723" target="_blank" rel="noopener" class="inline-flex items-center rounded-full border border-navy-border text-deep-navy font-label text-label-md px-lg py-sm">WhatsApp Us</a></div></div></div></section>
'''
    s=s[:a]+new+s[e:]
    s=s.replace('<script src="../assets/js/site.js" defer></script>','<script src="../assets/js/site.js" defer></script><script src="../assets/js/blog.js" defer></script>')
    s=s.replace('id="blog-search-form" class','id="blog-search-form" class'); 
    W(f,s)
# 3 practice/algebra resources + wording
f='practice/algebra/index.html'; s=S(f)
if 'data-catalog' not in s:
    a=s.rfind('<section',0,s.find('Study Resources for SAT Algebra')); e=s.rfind('<section',0,s.find('Your SAT Algebra Learning Path'))
    new='''<section id="study-resources" data-catalog data-categories="worksheets,notes,formula-sheets,mock-tests,ebooks" data-show-empty hidden class="bg-soft-ivory py-2xl lg:py-section-y border-y border-light-outline-variant"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x flex flex-col gap-xl"><div class="flex flex-col md:flex-row md:items-end md:justify-between gap-md"><div class="flex flex-col gap-sm"><span class="font-label text-label-md text-accent-orange-hover uppercase tracking-wider">Study Resources</span><h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">Worksheets and Study Resources</h2></div><div><label for="catalog-filter" class="sr-only">Filter by category</label><select id="catalog-filter" data-catalog-filter class="rounded-full border border-navy-border bg-pure-white px-md py-sm font-body text-body-md text-charcoal"><option value="all">All categories</option></select></div></div><div data-catalog-grid class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg"></div><div data-catalog-empty hidden class="bg-pure-white border border-light-outline-variant rounded-lg p-xl max-w-2xl flex flex-col gap-md"><h3 class="font-headline text-title-md text-deep-navy">Worksheets are being prepared</h3><p class="font-body text-body-md text-charcoal-muted">New algebra worksheets will appear here as soon as they are published. Ask us on WhatsApp if you need material for a specific topic.</p><a href="https://wa.me/918107563723" target="_blank" rel="noopener" class="inline-flex w-fit items-center rounded-full bg-deep-navy text-pure-white font-label text-label-md px-lg py-sm">WhatsApp Us</a></div></div></section>
'''
    s=s[:a]+new+s[e:]
    s=s.replace('<script src="../../assets/js/site.js" defer></script>','<script src="../../assets/js/site.js" defer></script><script src="../../assets/js/catalog.js" defer></script>')
s=s.replace('Frontend demonstration featuring three original SAT-style algebra problems.','Try three original SAT-style algebra problems.')
W(f,s)
# 4 topic pages
about=S('about/index.html'); m0=about.find('<main'); m1=about.find('</main>')+7
fx=lambda t:re.sub(r'(href|src)="\.\./',r'\1="../../../',t)
head=fx(about[:m0]).replace('text-label-md text-pure-white border-b-2 border-accent-orange pb-xs','text-label-md text-navy-light-text hover:text-pure-white pb-xs border-b-2 border-transparent').replace('text-label-lg text-pure-white py-xs border-l-2 border-accent-orange pl-md','text-label-lg text-navy-light-text hover:text-pure-white py-xs pl-md')
foot=fx(about[m1:])
T={'linear-equations':('Linear Equations','Linear equations are the foundation of SAT Algebra: solving for a variable, forming equations from a context and interpreting slope and intercepts.'),
'systems-of-equations':('Systems of Equations','Systems of equations ask you to find values that satisfy two equations at once, using substitution, elimination or graphs.'),
'inequalities':('Inequalities','Inequalities extend equations to ranges of values: solving, graphing and interpreting solution sets, including compound inequalities.'),
'algebraic-expressions':('Algebraic Expressions','Working fluently with expressions means simplifying, expanding, factoring and rewriting them in useful forms.'),
'word-problems':('Algebra Word Problems','Word problems test whether you can translate a real-life situation into an equation or inequality and solve it accurately.')}
for slug,(name,desc) in T.items():
    main=f'''<main class="flex-1"><section class="bg-deep-navy"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl"><a href="../" class="font-label text-label-md text-accent-orange uppercase tracking-wider">&larr; SAT Algebra Practice</a><h1 class="font-display text-display-lg-mobile md:text-display-lg text-pure-white mt-md">{name}</h1><p class="font-body text-body-lg text-navy-light-text mt-md max-w-2xl">{desc}</p></div></section>
<section id="topic-resources" data-catalog data-topic="{slug}" data-show-empty hidden class="bg-soft-ivory py-2xl"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x flex flex-col gap-xl"><h2 class="font-headline text-headline-md text-deep-navy">Worksheets and Resources for {name}</h2><select data-catalog-filter hidden aria-label="Filter by category"><option value="all">All</option></select><div data-catalog-grid class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg"></div><div data-catalog-empty hidden class="bg-pure-white border border-light-outline-variant rounded-lg p-xl max-w-2xl flex flex-col gap-md"><h3 class="font-headline text-title-md text-deep-navy">Worksheets for this topic are being prepared</h3><p class="font-body text-body-md text-charcoal-muted">In the meantime, try the practice questions on the Algebra page, or ask us for help with {name.lower()} on WhatsApp.</p><div class="flex flex-wrap gap-md"><a href="../#practice-questions" class="inline-flex items-center rounded-full bg-deep-navy text-pure-white font-label text-label-md px-lg py-sm">Try Practice Questions</a><a href="https://wa.me/918107563723" target="_blank" rel="noopener" class="inline-flex items-center rounded-full border border-navy-border text-deep-navy font-label text-label-md px-lg py-sm">WhatsApp Us</a></div></div></div></section></main>'''
    h=re.sub(r'<title>.*?</title>',f'<title>{name} Practice | SAT Path Academy</title>',head,flags=re.S)
    h=re.sub(r'(<meta name="description" content=")[^"]*"',r'\g<1>'+desc.replace('"','')+'"',h)
    h=re.sub(r'(<meta property="og:description" content=")[^"]*"',r'\g<1>'+desc.replace('"','')+'"',h)
    h=h.replace('https://YOUR-DOMAIN.com/about/',f'https://YOUR-DOMAIN.com/practice/algebra/{slug}/').replace('<meta charset="UTF-8">','<meta charset="UTF-8"><meta name="robots" content="noindex">',1)
    out=h+main+foot
    if 'catalog.js' not in out: out=out.replace('</body>','<script src="../../../assets/js/catalog.js" defer></script></body>')
    W(f'practice/algebra/{slug}/index.html',out)
# 5 homepage band, JSON-LD, title
f='index.html'; s=S(f)
if 'id="what-we-do"' not in s:
    band='''<section id="what-we-do" class="bg-pure-white border-b border-light-outline-variant"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl flex flex-col gap-xl"><div class="max-w-3xl flex flex-col gap-sm"><span class="font-label text-label-md text-accent-orange-hover uppercase tracking-wider">What we do</span><h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">We help students prepare for the Digital SAT&reg; Math section.</h2><p class="font-body text-body-lg text-charcoal-muted">SAT Path Academy combines live online tutoring, downloadable study resources and topic-wise practice, taught by Manish Mishra, a Mathematics educator with 9+ years of teaching experience.</p></div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-lg"><div class="rounded-lg border border-light-outline-variant bg-soft-ivory p-lg flex flex-col gap-sm"><h3 class="font-headline text-title-md text-deep-navy">Live online tutoring</h3><p class="font-body text-body-md text-charcoal-muted">One-to-one and small-group SAT Math classes, with a free demo session first.</p><a class="font-label text-label-md text-deep-navy underline underline-offset-2" href="./tutoring/">See tutoring options</a></div><div class="rounded-lg border border-light-outline-variant bg-soft-ivory p-lg flex flex-col gap-sm"><h3 class="font-headline text-title-md text-deep-navy">Study resources</h3><p class="font-body text-body-md text-charcoal-muted">Free and premium eBooks, worksheets, formula sheets and mock tests to download.</p><a class="font-label text-label-md text-deep-navy underline underline-offset-2" href="./digital-store/">Browse resources</a></div><div class="rounded-lg border border-light-outline-variant bg-soft-ivory p-lg flex flex-col gap-sm"><h3 class="font-headline text-title-md text-deep-navy">Practice by topic</h3><p class="font-body text-body-md text-charcoal-muted">Algebra practice questions with step-by-step explanations you can try right now.</p><a class="font-label text-label-md text-deep-navy underline underline-offset-2" href="./practice/">Start practising</a></div></div>
<div class="flex flex-col md:flex-row md:items-center gap-md rounded-lg bg-navy-tint p-lg"><p class="font-body text-body-md text-deep-navy flex-1"><strong>For students and parents:</strong> book a free demo, choose one-to-one or group classes, then use the resources and practice to keep improving.</p><div class="flex flex-wrap gap-md"><a href="./tutoring/#book-demo" class="inline-flex items-center rounded-full bg-accent-orange text-deep-navy font-label text-label-md px-lg py-sm">Book a Free Demo</a><a href="https://wa.me/918107563723" target="_blank" rel="noopener" class="inline-flex items-center rounded-full border border-navy-border text-deep-navy font-label text-label-md px-lg py-sm">Ask on WhatsApp</a></div></div></div></section>
'''
    i=s.rfind('<section',0,s.find('Our Core Offerings')); s=s[:i]+band+s[i:]
ld='{"@context":"https://schema.org","@type":"EducationalOrganization","name":"SAT Path Academy","url":"https://YOUR-DOMAIN.com/","description":"Online Digital SAT Math tutoring, study resources and practice.","email":"satpathacademy@gmail.com","telephone":"+918107563723","founder":{"@type":"Person","name":"Manish Mishra"}}'
if 'ld+json' not in s: s=s.replace('</head>','<script type="application/ld+json">'+ld+'</script></head>',1)
W(f,s)
# 6 eBook cleanup
f='digital-store/algebra-ebook/index.html'; s=S(f)
s=re.sub(r'<div class="bg-light-grey rounded-lg aspect-\[3/4\][^>]*>\[PLACEHOLDER\][^<]*</div>','<div class="rounded-lg aspect-[3/4] bg-deep-navy flex flex-col items-center justify-center text-center p-8 gap-3"><span class="text-label-md text-accent-orange uppercase tracking-widest">SAT Path Academy</span><span class="font-display text-headline-lg text-pure-white">SAT Math Algebra eBook</span><span class="text-body-sm text-navy-light-text">Digital SAT&reg; Math</span></div>',s)
s=s.replace('<span class="text-charcoal-subtle">[PLACEHOLDER] to be confirmed</span>','<span class="text-charcoal-subtle">Enquire on WhatsApp for the current price</span>')
s=s.replace('[PLACEHOLDER] Chapter list to be confirmed by the author.','Linear equations, linear systems, functions, and structured SAT-style practice problems.')
s=re.sub(r'<section class="mt-8"><h2 class="font-display text-headline-sm">Sample pages</h2>.*?</section>','',s,flags=re.S)
s=s.replace(' Page count: [PLACEHOLDER]','')
W(f,s)
# 7 global
D={'index.html':"SAT Path Academy offers online Digital SAT Math tutoring, free and premium study resources, and topic-wise practice for students worldwide.",
'tutoring/index.html':"Online Digital SAT Math tutoring with one-to-one and small-group options. Book a free demo with Manish Mishra.",
'about/index.html':"Meet Manish Mishra, a Mathematics educator with 9+ years of teaching experience, and learn how SAT Path Academy helps students prepare for SAT Math.",
'blog/index.html':"SAT Math guides, study tips and learning advice from SAT Path Academy for students and parents.",
'practice/index.html':"Free SAT Math practice resources, worksheets and topic-wise algebra practice with step-by-step explanations.",
'practice/algebra/index.html':"Practise SAT Algebra by topic with original questions and step-by-step solutions, plus free worksheets and study resources.",
'digital-store/algebra-ebook/index.html':"SAT Math Algebra eBook from SAT Path Academy: linear equations, systems, functions and SAT-style practice problems."}
for f in glob.glob('**/index.html',recursive=True):
    if f.startswith('node_modules'): continue
    s=S(f); pre='../'*f.count('/') or './'
    if f in D:
        s=re.sub(r'(<meta name="description" content=")[^"]*"',r'\g<1>'+D[f]+'"',s); s=re.sub(r'(<meta property="og:description" content=")[^"]*"',r'\g<1>'+D[f]+'"',s)
    if f=='index.html':
        t='SAT Path Academy | Online Digital SAT Math Tutoring &amp; Resources'
        s=re.sub(r'<title>.*?</title>','<title>'+t+'</title>',s,flags=re.S); s=re.sub(r'(<meta property="og:title" content=")[^"]*"',r'\g<1>'+t+'"',s)
    s=s.replace('Price TBD','Enquire for price')
    s=re.sub(r'<li><a href="[^"]*"[^>]*>\s*FAQs\s*</a></li>','',s)
    s=re.sub(r'(<a href=")[^"]*("[^>]*>\s*Contact Us\s*</a>)',r'\g<1>https://wa.me/918107563723" target="_blank" rel="noopener\g<2>',s)
    s=re.sub(r'<div class="flex items-center gap-md">\s*(?:<a [^>]*aria-label="SAT Path Academy on[^>]*>.*?</a>\s*)+</div>','',s,flags=re.S)
    def dims(m):
        tag=m.group(0)
        if 'width=' in tag: return tag
        src=re.search(r'src="([^"]+)"',tag).group(1)
        if src.startswith('http') or src.endswith('.svg'): return tag
        p=os.path.normpath(os.path.join(os.path.dirname(f),src))
        try: w,h=Image.open(p).size
        except Exception: return tag
        return tag.replace('<img ',f'<img width="{w}" height="{h}" ',1)
    s=re.sub(r'<img [^>]*>',dims,s)
    W(f,s)
print('done')
