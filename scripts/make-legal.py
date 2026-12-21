import re,glob
src=open('about/index.html').read()
m0=src.find('<main'); m1=src.find('</main>')+7
head,foot=src[:m0],src[m1:]
head=head.replace('text-label-md text-pure-white border-b-2 border-accent-orange pb-xs','text-label-md text-navy-light-text hover:text-pure-white pb-xs border-b-2 border-transparent')
head=head.replace('text-label-lg text-pure-white py-xs border-l-2 border-accent-orange pl-md','text-label-lg text-navy-light-text hover:text-pure-white py-xs pl-md')
UPD='21 December 2026'
EM='satpathacademy@gmail.com'; WA='+91 81075 63723'
def P(t): return f'<p class="font-body text-body-md text-charcoal-muted leading-relaxed">{t}</p>'
def UL(items): return '<ul class="list-disc pl-6 flex flex-col gap-sm font-body text-body-md text-charcoal-muted leading-relaxed">'+''.join(f'<li>{i}</li>' for i in items)+'</ul>'
CONTACT=f'<a class="text-deep-navy underline underline-offset-2" href="mailto:{EM}">{EM}</a> or WhatsApp <a class="text-deep-navy underline underline-offset-2" href="https://wa.me/918107563723" rel="noopener" target="_blank">{WA}</a>'
pages={
'privacy-policy':('Privacy Policy','How SAT Path Academy collects, uses and protects your information.',[
('Who we are',[P('SAT Path Academy ("we", "us") provides online SAT Math tutoring, practice resources and digital study materials. This policy explains what information we handle when you use this website or contact us.')]),
('Information we collect',[P('We collect only what you choose to give us:'),UL(['<strong>Enquiry and demo-booking details</strong> such as student name, email address, time zone, learning goals and any message you type into our forms.','<strong>Communication details</strong> such as your WhatsApp number and the messages you send us on WhatsApp or email.','<strong>Purchase details</strong> are handled by our payment provider (see below). We do not see or store your card or bank details.']),P('This website does not currently use advertising cookies or analytics trackers. Standard technical data (such as IP address) may be processed by our hosting provider and by Google Fonts when pages load.')]),
('How our forms work',[P('Our booking and enquiry forms do not store your details on our servers. When you submit a form, your browser opens WhatsApp with a pre-filled message containing the details you entered, and the message is sent only when you send it in WhatsApp. WhatsApp is operated by a third party and is governed by its own privacy policy.')]),
('How we use your information',[UL(['To reply to your enquiry and arrange demo sessions or tutoring.','To deliver purchased digital products and provide support.','To improve our teaching and resources.','To meet legal or tax obligations where required.']),P('We do not sell your personal information.')]),
('Third-party services',[P('We rely on these services, each with its own privacy policy:'),UL(['<strong>Superprofile</strong> for checkout and payments of digital products.','<strong>WhatsApp (Meta)</strong> for enquiries and communication.','<strong>GitHub Pages</strong> for website hosting.','<strong>Google Fonts</strong> for typography.'])]),
('Students under 18',[P('Many of our students are minors. If you are under 18, please involve a parent or guardian when contacting us or making a purchase. We do not knowingly collect information from children without parental involvement.')]),
('Retention and your choices',[P('We keep enquiry and communication records only for as long as needed to support you and meet legal requirements. You may ask us to access, correct or delete the personal information we hold about you by contacting us below.')]),
('Security',[P('We take reasonable steps to protect your information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.')]),
('Changes to this policy',[P('We may update this policy from time to time. The date at the top shows when it was last changed.')]),
]),
'terms-and-conditions':('Terms &amp; Conditions','The terms that apply when you use our website, services and digital products.',[
('Acceptance of terms',[P('By using this website, booking a session or buying a product from SAT Path Academy, you agree to these Terms &amp; Conditions. If you do not agree, please do not use our services.')]),
('Our services',[P('We offer online SAT Math tutoring (one-to-one and group classes), free and paid practice resources, and digital study materials. Descriptions on this website are for general information and may be updated at any time.')]),
('No guarantee of results',[P('Learning outcomes depend on many factors, including the student\'s effort and starting level. We do not guarantee any particular test score, admission or other result.')]),
('Bookings and sessions',[UL(['A demo session is offered so you can decide whether our teaching suits you. It does not oblige you to enrol.','Session schedules, fees and package details are confirmed with you in writing (WhatsApp or email) before you pay.','Cancellation and rescheduling are covered in our <a class="text-deep-navy underline underline-offset-2" href="../refund-policy/">Refund Policy</a>.'])]),
('Payments',[P('Digital products are sold through Superprofile, and payment is processed by Superprofile and its payment partners. Their terms apply to the payment itself. Prices shown or confirmed to you are those in force at the time of purchase.')]),
('Intellectual property and use of materials',[P('All eBooks, worksheets, notes, questions, explanations and website content are owned by SAT Path Academy or its licensors. When you buy or download a resource, you receive a personal, non-transferable licence to use it for your own study. You must not copy, resell, share, upload or distribute our materials without written permission.')]),
('Acceptable use',[P('You agree not to misuse the website, attempt to interfere with its operation, or use our materials or communication channels for unlawful or abusive purposes. We may refuse service if these terms are breached.')]),
('SAT trademark disclaimer',[P('SAT® is a registered trademark of the College Board. SAT Path Academy is an independent educational provider and is not affiliated with, endorsed by or sponsored by the College Board.')]),
('Limitation of liability',[P('To the extent permitted by law, SAT Path Academy is not liable for indirect or consequential losses arising from use of the website or materials. Our total liability for any claim relating to a purchase is limited to the amount you paid for that purchase.')]),
('Governing law and changes',[P('These terms are governed by the laws of India. We may update them from time to time; continued use of the website after an update means you accept the revised terms.')]),
]),
'refund-policy':('Refund Policy','When refunds, cancellations and rescheduling apply to our products and sessions.',[
('Digital products (eBooks, worksheets, resources)',[P('Digital products are delivered electronically and cannot be returned once access or download is provided, so purchases are generally non-refundable. We will refund or replace a product when:'),UL(['you were charged more than once for the same product;','the file is faulty, incomplete or different from what was described, and we are unable to fix it within 7 days of your report;','you paid but did not receive access to the product.'])]),
('Free demo sessions',[P('Demo sessions are free of charge, so no refund applies.')]),
('Tutoring sessions and packages',[UL(['Please cancel or reschedule at least 24 hours before a session. Sessions cancelled with less notice, or missed without notice, may be counted as completed.','Fees for sessions already completed are non-refundable.','For a prepaid package, you may request a refund of the unused sessions within 7 days of payment if no session has taken place yet.'])]),
('How to request a refund',[P('Contact us within 7 days of your purchase or payment with your name, the email or phone number used, the product or package, the payment reference, and the reason for your request. Write to '+CONTACT+'.')]),
('How refunds are paid',[P('Approved refunds are returned to the original payment method. We aim to review requests within 7 working days. The time taken for the money to reach you depends on your bank or payment provider.')]),
('Questions',[P('If you are unsure whether a refund applies, contact us before purchasing and we will be glad to help.')]),
]),
}
SLUG={'privacy-policy':'Privacy Policy','terms-and-conditions':'Terms &amp; Conditions','refund-policy':'Refund Policy'}
for slug,(title,desc,secs) in pages.items():
    toc=''.join(f'<li><a class="text-deep-navy hover:underline" href="#s{i+1}">{t}</a></li>' for i,(t,_) in enumerate(secs))
    body=''.join(f'<section id="s{i+1}" class="flex flex-col gap-md scroll-mt-28"><h2 class="font-headline text-headline-md text-deep-navy">{i+1}. {t}</h2>{"".join(c)}</section>' for i,(t,c) in enumerate(secs))
    other=''.join(f'<a href="../{k}/" class="font-body text-body-md text-deep-navy underline underline-offset-2">{v}</a>' for k,v in SLUG.items() if k!=slug)
    main=f'''<main class="flex-1">
<section class="bg-deep-navy"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl"><p class="font-label text-label-md text-accent-orange uppercase tracking-wider mb-sm">Legal</p><h1 class="font-display text-display-lg-mobile md:text-display-lg text-pure-white">{title}</h1><p class="font-body text-body-lg text-navy-light-text mt-md max-w-2xl">{desc}</p><p class="font-body text-body-sm text-navy-light-text mt-md">Last updated: {UPD}</p></div></section>
<section class="bg-soft-ivory"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl grid grid-cols-1 lg:grid-cols-12 gap-xl">
<aside class="lg:col-span-3"><nav aria-label="On this page" class="lg:sticky lg:top-28 bg-pure-white border border-light-outline-variant rounded-lg p-lg"><h2 class="font-label text-label-md text-charcoal uppercase tracking-wider mb-md">On this page</h2><ol class="flex flex-col gap-sm font-body text-body-sm list-decimal pl-5">{toc}</ol></nav></aside>
<article class="lg:col-span-9 bg-pure-white border border-light-outline-variant rounded-lg p-lg md:p-xl flex flex-col gap-xl max-w-3xl">{body}
<section class="flex flex-col gap-sm border-t border-light-outline-variant pt-lg"><h2 class="font-headline text-headline-md text-deep-navy">Contact us</h2>{P('SAT Path Academy &mdash; '+CONTACT+'.')}<div class="flex flex-wrap gap-lg mt-sm">{other}</div></section></article></div></section></main>'''
    h=head
    h=re.sub(r'<title>.*?</title>',f'<title>SAT Path Academy — {title}</title>',h,flags=re.S)
    d=desc.replace('"','')
    h=re.sub(r'(<meta name="description" content=")[^"]*"',r'\g<1>'+d+'"',h)
    h=re.sub(r'(<meta property="og:description" content=")[^"]*"',r'\g<1>'+d+'"',h)
    h=re.sub(r'(<meta property="og:title" content=")[^"]*"',r'\g<1>SAT Path Academy — '+title+'"',h)
    h=h.replace('https://YOUR-DOMAIN.com/about/',f'https://YOUR-DOMAIN.com/{slug}/')
    import os; os.makedirs(slug,exist_ok=True); open(f'{slug}/index.html','w').write(h+main+foot)
# footer links everywhere
for f in glob.glob('**/index.html',recursive=True):
    if f.startswith('node_modules'): continue
    pre='../'*f.count('/') or './'
    s=open(f).read()
    for txt,slug in [('Privacy Policy','privacy-policy'),('Terms &amp; Conditions','terms-and-conditions'),('Refund Policy','refund-policy')]:
        s=re.sub(r'(<a href=")[^"]*("[^>]*>\s*'+re.escape(txt)+r'\s*</a>)',lambda m:m.group(1)+pre+slug+'/'+m.group(2),s)
    open(f,'w').write(s)
sm=open('sitemap.xml').read()
if 'privacy-policy' not in sm:
    sm=sm.replace('</urlset>',''.join(f'<url><loc>https://YOUR-DOMAIN.com/{k}/</loc></url>' for k in pages)+'</urlset>'); open('sitemap.xml','w').write(sm)
print('done')
