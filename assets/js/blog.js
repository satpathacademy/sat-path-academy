/* Renders posts generated from content/blog/*.md (assets/data/blog.json) with search + category filter. */
(function(){var host=document.getElementById('blog-posts');if(!host)return;
var base=(document.currentScript&&document.currentScript.src||'').replace(/assets\/js\/blog\.js.*$/,'');
var grid=host.querySelector('[data-grid]'),empty=host.querySelector('[data-empty]'),none=host.querySelector('[data-none]'),sel=host.querySelector('[data-cat]'),q=document.getElementById('blog-search-input'),posts=[];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function draw(){var term=(q&&q.value||'').trim().toLowerCase(),c=sel?sel.value:'all',n=0;grid.textContent='';
 posts.forEach(function(p){if((c!=='all'&&p.category!==c)||(term&&(p.title+' '+p.description+' '+p.category).toLowerCase().indexOf(term)<0))return;n++;
  var a=el('article','bg-pure-white rounded-lg border border-light-outline-variant p-lg flex flex-col gap-sm h-full');
  if(p.image){var im=el('img','w-full h-auto rounded-md');im.src=base+p.image;im.alt=p.imagealt||p.title;im.width=1200;im.height=630;im.loading='lazy';a.appendChild(im)}
  a.appendChild(el('p','font-label text-label-sm text-charcoal-muted uppercase tracking-wider',p.category+' · '+p.readMinutes+' min read'));
  var h=el('h3','font-headline text-title-md text-deep-navy'),l=el('a','hover:underline',p.title);l.href=base+p.url;h.appendChild(l);a.appendChild(h);
  a.appendChild(el('p','font-body text-body-md text-charcoal-muted',p.description));
  var r=el('a','font-label text-label-md text-deep-navy underline underline-offset-2 mt-auto','Read article');r.href=base+p.url;a.appendChild(r);grid.appendChild(a)});
 if(none)none.hidden=!(posts.length&&!n)}
fetch(base+'assets/data/blog.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){posts=d.posts||[];
 if(!posts.length){if(empty)empty.hidden=false;return}
 var cats={};posts.forEach(function(p){cats[p.category]=1});Object.keys(cats).forEach(function(k){var o=el('option',null,k);o.value=k;sel.appendChild(o)});sel.hidden=Object.keys(cats).length<2;
 sel.addEventListener('change',draw);if(q)q.addEventListener('input',draw);
 var f=document.getElementById('blog-search-form');if(f)f.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();draw();host.scrollIntoView({behavior:'smooth'})},true);
 draw()}).catch(function(){if(empty)empty.hidden=false})})();
