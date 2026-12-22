// Turns content/blog/*.md into blog/<slug>/index.html + assets/data/blog.json + sitemap entries. No dependencies.
import fs from 'fs';import path from 'path';
const SITE='https://YOUR-DOMAIN.com';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const slugify=s=>s.toLowerCase().replace(/\.md$/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function inline(t){t=esc(t);
 t=t.replace(/`([^`]+)`/g,'<code class="font-mono bg-navy-tint px-xs rounded">$1</code>');
 t=t.replace(/==([^=]+)==/g,'<mark style="background:#F6E7C1;padding:0 4px;border-radius:3px">$1</mark>');t=t.replace(/\*\*([^*]+)\*\*/g,'<strong class="text-deep-navy">$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>');
 t=t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,a,u)=>{const ext=/^https?:/.test(u);return `<a class="text-deep-navy underline underline-offset-2" href="${u}"${ext?' target="_blank" rel="noopener"':''}>${a}</a>`});return t}
function md(src){const out=[];const blocks=src.replace(/\r/g,'').split(/\n{2,}/);
 for(const b of blocks){const L=b.split('\n').filter(x=>x.trim()!=='');if(!L.length)continue;const f=L[0];
  let m;
  if((m=f.match(/^(#{1,4})\s+(.*)$/))){const lv=m[1].length;out.push(lv===1||lv===2?`<h2 class="font-headline text-headline-md text-deep-navy mt-xl">${inline(m[2])}</h2>`:`<h3 class="font-headline text-title-md text-deep-navy mt-lg">${inline(m[2])}</h3>`);if(L.length>1)out.push(`<p class="font-body text-body-lg text-charcoal-muted leading-relaxed">${inline(L.slice(1).join(' '))}</p>`);continue}
  if((m=f.match(/^\[!\[([^\]]*)\]\(([^)\s]+)\)\]\(([^)\s]+)\)$/))){const src=m[2].replace(/^\/?(assets\/)/,'../../$1');out.push(`<a href="${m[3]}" target="_blank" rel="noopener" class="block my-md"><img src="${src}" alt="${esc(m[1])}" loading="lazy" decoding="async" class="w-full h-auto rounded-lg border border-light-outline-variant"></a>`);continue}
  if((m=f.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))){const src=m[2].replace(/^\/?(assets\/)/,'../../$1');out.push(`<figure class="my-md"><img src="${src}" alt="${esc(m[1])}" loading="lazy" decoding="async" class="w-full h-auto rounded-lg border border-light-outline-variant"><figcaption class="font-body text-body-sm text-charcoal-muted mt-sm text-center">${esc(m[1])}</figcaption></figure>`);continue}
  if(/^[-*]\s+/.test(f)){out.push('<ul class="list-disc pl-6 flex flex-col gap-sm font-body text-body-lg text-charcoal-muted leading-relaxed">'+L.map(x=>'<li>'+inline(x.replace(/^[-*]\s+/,''))+'</li>').join('')+'</ul>');continue}
  if(/^\d+[.)]\s+/.test(f)){out.push('<ol class="list-decimal pl-6 flex flex-col gap-sm font-body text-body-lg text-charcoal-muted leading-relaxed">'+L.map(x=>'<li>'+inline(x.replace(/^\d+[.)]\s+/,''))+'</li>').join('')+'</ol>');continue}
  if((m=f.match(/^>\s?\[!(TIP|MISTAKE|QUICK|CTA)\]\s*(.*)$/i))){const T={TIP:['#FFF8E8','#C69F59','#7A5A14','PRO TIP'],MISTAKE:['#FDECEC','#D64545','#9B1C1C','COMMON MISTAKE'],QUICK:['#EAF5EE','#2E8B57','#14532D','SAT QUICK METHOD'],CTA:['#C69F59','#11223A','#11223A','NEXT STEP']}[m[1].toUpperCase()];const body=L.slice(1).map(x=>x.replace(/^>\s?/,'')).join(' ');out.push(`<aside style="background:${T[0]};border-left:6px solid ${T[1]};border-radius:12px;padding:18px 22px;margin:8px 0"><p style="font-weight:700;letter-spacing:.06em;font-size:12px;color:${T[2]};text-transform:uppercase;margin:0 0 6px">${esc(m[2]||T[3])}</p><p style="color:${m[1].toUpperCase()==='CTA'?'#11223A':'#3a4150'};font-size:17px;line-height:1.65;margin:0">${inline(body)}</p></aside>`);continue}
  if(/^>\s?/.test(f)){out.push(`<blockquote class="border-l-4 border-accent-orange pl-md font-body text-body-lg text-charcoal-muted italic">${inline(L.map(x=>x.replace(/^>\s?/,'')).join(' '))}</blockquote>`);continue}
  if(/^---+$/.test(f)){out.push('<hr class="border-light-outline-variant">');continue}
  out.push(`<p class="font-body text-body-lg text-charcoal-muted leading-relaxed">${inline(L.join(' '))}</p>`)}
 return out.join('\n')}
function parse(raw,file){let meta={},body=raw.replace(/^\uFEFF/,'');const m=body.match(/^---\n([\s\S]*?)\n---\n?/);
 if(m){m[1].split('\n').forEach(l=>{const i=l.indexOf(':');if(i>0)meta[l.slice(0,i).trim().toLowerCase()]=l.slice(i+1).trim().replace(/^["']|["']$/g,'')});body=body.slice(m[0].length)}
 if(!meta.title){const h=body.match(/^#\s+(.*)$/m);meta.title=h?h[1]:file.replace(/\.md$/,'').replace(/-/g,' ')}
 return{meta,body}}
const about=fs.readFileSync('about/index.html','utf8');
const m0=about.indexOf('<main'),m1=about.indexOf('</main>')+7;let head=about.slice(0,m0),foot=about.slice(m1);
const fixp=s=>s.replace(/(href|src)="\.\.\//g,'$1="../../');
head=fixp(head).replace('text-label-md text-pure-white border-b-2 border-accent-orange pb-xs','text-label-md text-navy-light-text hover:text-pure-white pb-xs border-b-2 border-transparent').replace('text-label-lg text-pure-white py-xs border-l-2 border-accent-orange pl-md','text-label-lg text-navy-light-text hover:text-pure-white py-xs pl-md');foot=fixp(foot);
const posts=[];const dir='content/blog';
// remove previously generated posts
if(fs.existsSync('blog'))for(const d of fs.readdirSync('blog')){const f=path.join('blog',d,'index.html');if(fs.existsSync(f)&&fs.readFileSync(f,'utf8').includes('<!-- generated:blog -->'))fs.rmSync(path.join('blog',d),{recursive:true})}
if(fs.existsSync(dir))for(const f of fs.readdirSync(dir).sort()){if(!/\.md$/i.test(f)||/^readme/i.test(f))continue;
 const {meta,body}=parse(fs.readFileSync(path.join(dir,f),'utf8'),f);if(/^(true|yes)$/i.test(meta.draft||''))continue;
 const slug=slugify(f);const words=body.split(/\s+/).length,rt=Math.max(1,Math.round(words/200));
 const desc=meta.description||(body.replace(/[#*>`\[\]()-]/g,' ').replace(/\s+/g,' ').trim().slice(0,150).replace(/\s+\S*$/,'')+'…');
 const date=/^\d{4}-\d{2}-\d{2}$/.test(meta.date||'')?meta.date:new Date().toISOString().slice(0,10);const cat=meta.category||'SAT Math';
 const dstr=new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const ld={'@context':'https://schema.org','@type':'Article',headline:meta.title,description:desc,datePublished:date,author:{'@type':'Organization',name:'SAT Path Academy'},publisher:{'@type':'Organization',name:'SAT Path Academy'},mainEntityOfPage:`${SITE}/blog/${slug}/`};if(meta.image)ld.image=`${SITE}/${meta.image.replace(/^\//,'')}`;
 const main=`<main class="flex-1"><!-- generated:blog -->
<section class="bg-deep-navy"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl"><a href="../" class="font-label text-label-md text-accent-orange uppercase tracking-wider">&larr; Blog</a><p class="font-label text-label-md text-navy-light-text uppercase tracking-wider mt-md">${esc(cat)}</p><h1 class="font-display text-display-lg-mobile md:text-display-lg text-pure-white mt-sm max-w-4xl">${esc(meta.title)}</h1><p class="font-body text-body-sm text-navy-light-text mt-md">${dstr} &middot; ${rt} min read</p></div></section>
<section class="bg-soft-ivory"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl"><article class="bg-pure-white border border-light-outline-variant rounded-lg p-lg md:p-xl flex flex-col gap-md max-w-3xl mx-auto">${md(body)}
<div class="border-t border-light-outline-variant pt-lg mt-lg flex flex-col gap-sm"><p class="font-body text-body-md text-charcoal-muted">Want personal guidance for the Digital SAT Math section?</p><div class="flex flex-wrap gap-md"><a href="../../tutoring/#book-demo" class="inline-flex items-center rounded-full bg-accent-orange text-deep-navy font-label text-label-md px-lg py-sm">Book a Free Demo</a><a href="../../practice/" class="inline-flex items-center rounded-full border border-navy-border text-deep-navy font-label text-label-md px-lg py-sm">Free Practice Resources</a></div></div></article></div></section>
<script type="application/ld+json">${JSON.stringify(ld)}</script></main>`;
 let h=head.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(meta.title)} | SAT Path Academy</title>`).replace(/(<meta name="description" content=")[^"]*"/,`$1${esc(desc)}"`).replace(/(<meta property="og:description" content=")[^"]*"/,`$1${esc(desc)}"`).replace(/(<meta property="og:title" content=")[^"]*"/,`$1${esc(meta.title)}"`).replaceAll(`${SITE}/about/`,`${SITE}/blog/${slug}/`).replace('content="website"','content="article"');
 fs.mkdirSync(`blog/${slug}`,{recursive:true});fs.writeFileSync(`blog/${slug}/index.html`,h+main+foot);
 posts.push({slug,title:meta.title,description:desc,date,category:cat,readMinutes:rt,url:`blog/${slug}/`})}
posts.sort((a,b)=>b.date.localeCompare(a.date));
fs.mkdirSync('assets/data',{recursive:true});fs.writeFileSync('assets/data/blog.json',JSON.stringify({posts},null,1));
if(fs.existsSync('sitemap.xml')){let s=fs.readFileSync('sitemap.xml','utf8').replace(/<url><loc>[^<]*\/blog\/[^<]+\/<\/loc>(<lastmod>[^<]*<\/lastmod>)?<\/url>/g,'');
 s=s.replace('</urlset>',posts.map(p=>`<url><loc>${SITE}/${p.url}</loc><lastmod>${p.date}</lastmod></url>`).join('')+'</urlset>');fs.writeFileSync('sitemap.xml',s)}
console.log('blog:',posts.length,'posts')
