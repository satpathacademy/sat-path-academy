import re,glob,os
for f in glob.glob('**/*.html',recursive=True):
    if f.startswith('node_modules'): continue
    d=f.count('/'); pre='../'*d if d else './'
    s=open(f).read()
    s=re.sub(r'<script src="https://cdn\.tailwindcss\.com[^>]*></script>\s*','',s)
    s=re.sub(r'<script id="tailwind-config">.*?</script>\s*','',s,flags=re.S)
    if 'assets/css/styles.css' not in s:
        s=s.replace('</head>','<link rel="stylesheet" href="/assets/css/styles.css"><link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml"></head>',1)
    def fix(m):
        a,u=m.group(1),m.group(2)
        if u.startswith('//'): return m.group(0)
        r=pre+u[1:] if u!='/' else pre
        return f'{a}="{r}"'
    s=re.sub(r'\b(href|src)="(/[^"]*)"',fix,s)
    open(f,'w').write(s)
print('ok')
