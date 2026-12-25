// Turns content/blog/*.md into blog/<slug>/index.html + assets/data/blog.json + sitemap entries. No dependencies.
import fs from 'fs';import path from 'path';
const SITE='https://YOUR-DOMAIN.com';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const slugify=s=>s.toLowerCase().replace(/\.md$/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function inline(t){t=esc(t);
 t=t.replace(/`([^`]+)`/g,'<code class="font-mono bg-navy-tint px-xs rounded">$1</code>');
 t=t.replace(/\*\*([^*]+)\*\*/g,'<strong class="text-deep-navy">$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>');
 t=t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,a,u)=>{const ext=/^https?:/.test(u);return `<a class="text-deep-navy underline underline-offset-2" href="${u}"${ext?' target="_blank" rel="noopener"':''}>${a}</a>`});return t}
const TOC=[];function md(src){TOC.length=0;const out=[];const blocks=src.replace(/\r/g,'').split(/\n{2,}/);
 for(const b of blocks){const L=b.split('\n').filter(x=>x.trim()!=='');if(!L.length)continue;const f=L[0];
  let m;
  if((m=f.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"(\d+)x(\d+)")?\)$/))){const src=/^(https?:|\.\.\/)/.test(m[2])?m[2]:'../../'+m[2].replace(/^\//,'');out.push(`<figure class="my-md"><img src="${src}" alt="${esc(m[1])}" width="${m[3]||1200}" height="${m[4]||800}" loading="lazy" class="w-full h-auto rounded-lg border border-light-outline-variant"></figure>`);continue}
  if(/^\|/.test(f)&&L.length>=3&&/^\|?\s*:?-{3,}/.test(L[1])){const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
   out.push(`<div class="overflow-x-auto my-md"><table class="w-full text-left border-collapse font-body text-body-md text-charcoal-muted"><thead><tr>${cells(L[0]).map(c=>`<th scope="col" class="bg-navy-tint text-deep-navy font-semibold p-sm border border-light-outline-variant">${inline(c)}</th>`).join('')}</tr></thead><tbody>${L.slice(2).map(r=>`<tr>${cells(r).map(c=>`<td class="p-sm border border-light-outline-variant">${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);continue}
  if((m=f.match(/^(#{1,4})\s+(.*)$/))){const lv=m[1].length;const hid=slugify(m[2]);if(lv<=2)TOC.push({id:hid,text:m[2]});out.push(lv<=2?`<h2 id="${hid}" class="font-headline text-headline-md text-deep-navy mt-xl scroll-mt-28">${inline(m[2])}</h2>`:`<h3 id="${hid}" class="font-headline text-title-md text-deep-navy mt-lg scroll-mt-28">${inline(m[2])}</h3>`);if(L.length>1)out.push(`<p class="font-body text-body-lg text-charcoal-muted leading-relaxed">${inline(L.slice(1).join(' '))}</p>`);continue}
  if(/^[-*]\s+/.test(f)){out.push('<ul class="list-disc pl-6 flex flex-col gap-sm font-body text-body-lg text-charcoal-muted leading-relaxed">'+L.map(x=>'<li>'+inline(x.replace(/^[-*]\s+/,''))+'</li>').join('')+'</ul>');continue}
  if(/^\d+[.)]\s+/.test(f)){out.push('<ol class="list-decimal pl-6 flex flex-col gap-sm font-body text-body-lg text-charcoal-muted leading-relaxed">'+L.map(x=>'<li>'+inline(x.replace(/^\d+[.)]\s+/,''))+'</li>').join('')+'</ol>');continue}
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
 const bodyHtml=md(body);const toc=TOC.length>2?`<nav aria-label="In this guide" class="bg-soft-ivory border border-light-outline-variant rounded-lg p-lg"><p class="font-label text-label-md text-charcoal uppercase tracking-wider mb-sm">In this guide</p><ol class="list-decimal pl-5 flex flex-col gap-xs font-body text-body-md">${TOC.map(t=>`<li><a class="text-deep-navy hover:underline" href="#${t.id}">${inline(t.text)}</a></li>`).join('')}</ol></nav>`:'';
 const imgUrl=meta.image?`${SITE}/${meta.image.replace(/^\//,'')}`:'';const imgHtml=meta.image?`<img src="../../${meta.image.replace(/^\//,'')}" alt="${esc(meta.imagealt||meta.title)}" width="1200" height="630" class="w-full h-auto rounded-lg border border-light-outline-variant" fetchpriority="high">`:'';
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:`${SITE}/`},{'@type':'ListItem',position:2,name:'Blog',item:`${SITE}/blog/`},{'@type':'ListItem',position:3,name:meta.title,item:`${SITE}/blog/${slug}/`}]};
 const ld={'@context':'https://schema.org','@type':'Article',headline:meta.title,description:desc,datePublished:date,dateModified:date,...(imgUrl?{image:[imgUrl]}:{}),author:{'@type':'Organization',name:'SAT Path Academy'},publisher:{'@type':'Organization',name:'SAT Path Academy'},mainEntityOfPage:`${SITE}/blog/${slug}/`};
 const main=`<main class="flex-1"><!-- generated:blog -->
<section class="bg-deep-navy"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl"><a href="../" class="font-label text-label-md text-accent-orange uppercase tracking-wider">&larr; Blog</a><p class="font-label text-label-md text-navy-light-text uppercase tracking-wider mt-md">${esc(cat)}</p><h1 class="font-display text-display-lg-mobile md:text-display-lg text-pure-white mt-sm max-w-4xl">${esc(meta.title)}</h1>${meta.tagline?`<p class="font-body text-body-lg text-navy-light-text mt-md max-w-3xl">${esc(meta.tagline)}</p>`:''}<p class="font-body text-body-sm text-navy-light-text mt-md">${dstr} &middot; ${rt} min read</p></div></section>
<section class="bg-soft-ivory"><div class="max-w-[1440px] mx-auto px-md md:px-xl lg:px-page-x py-2xl"><article class="bg-pure-white border border-light-outline-variant rounded-lg p-lg md:p-xl flex flex-col gap-md max-w-3xl mx-auto">${imgHtml}${toc}${bodyHtml}
<div class="border-t border-light-outline-variant pt-lg mt-lg flex flex-col gap-sm"><p class="font-body text-body-md text-charcoal-muted">Want personal guidance for the Digital SAT Math section?</p><div class="flex flex-wrap gap-md"><a href="../../tutoring/#book-demo" class="inline-flex items-center rounded-full bg-accent-orange text-deep-navy font-label text-label-md px-lg py-sm">Book a Free Demo</a><a href="../../practice/" class="inline-flex items-center rounded-full border border-navy-border text-deep-navy font-label text-label-md px-lg py-sm">Free Practice Resources</a></div></div></article></div></section>
<script type="application/ld+json">${JSON.stringify(ld)}</script><script type="application/ld+json">${JSON.stringify(crumbs)}</script></main>`;
 let h=head.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(meta.seotitle||meta.title+' | SAT Path Academy')}</title>`).replace(/(<meta name="description" content=")[^"]*"/,`$1${esc(desc)}"`).replace(/(<meta property="og:description" content=")[^"]*"/,`$1${esc(desc)}"`).replace(/(<meta property="og:title" content=")[^"]*"/,`$1${esc(meta.title)}"`).replaceAll(`${SITE}/about/`,`${SITE}/blog/${slug}/`).replace('content="website"','content="article"');
 const ogt=esc(meta.seotitle||meta.title);h=h.replace(/(<meta property="og:title" content=")[^"]*"/,`$1${ogt}"`).replace('</head>',`${imgUrl?`<meta property="og:image" content="${imgUrl}"><meta name="twitter:image" content="${imgUrl}">`:''}<meta name="twitter:card" content="${imgUrl?'summary_large_image':'summary'}"><meta property="article:published_time" content="${date}"></head>`);
 fs.mkdirSync(`blog/${slug}`,{recursive:true});fs.writeFileSync(`blog/${slug}/index.html`,h+main+foot);
 posts.push({slug,title:meta.title,description:desc,date,category:cat,readMinutes:rt,url:`blog/${slug}/`,image:meta.image||'',imagealt:meta.imagealt||''})}
posts.sort((a,b)=>b.date.localeCompare(a.date));
fs.mkdirSync('assets/data',{recursive:true});fs.writeFileSync('assets/data/blog.json',JSON.stringify({posts},null,1));
if(fs.existsSync('sitemap.xml')){let s=fs.readFileSync('sitemap.xml','utf8').replace(/<url><loc>[^<]*\/blog\/[^<]+\/<\/loc>(<lastmod>[^<]*<\/lastmod>)?<\/url>/g,'');
 s=s.replace('</urlset>',posts.map(p=>`<url><loc>${SITE}/${p.url}</loc><lastmod>${p.date}</lastmod></url>`).join('')+'</urlset>');fs.writeFileSync('sitemap.xml',s)}
console.log('blog:',posts.length,'posts')
