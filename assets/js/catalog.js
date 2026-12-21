/* Renders resources found by scripts/build-catalog.mjs (free downloads + paid products). */
(function(){var host=document.querySelector('[data-catalog]');if(!host)return;
var base=(document.currentScript&&document.currentScript.src||'').replace(/assets\/js\/catalog\.js.*$/,'');
var C=window.SAT_PATH_CONFIG||{},topic=host.getAttribute('data-topic'),only=(host.getAttribute('data-categories')||'').split(',').filter(Boolean);
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function mb(n){return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function showEmpty(){if(host.hasAttribute('data-show-empty')){var e=host.querySelector('[data-catalog-empty]');if(e)e.hidden=false;host.hidden=false}}
fetch(base+'assets/data/catalog.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
 var items=(d.items||[]).filter(function(i){return (!only.length||only.indexOf(i.category)>-1)&&(!topic||(i.topics||[]).indexOf(topic)>-1)});if(!items.length){showEmpty();return}
 var grid=host.querySelector('[data-catalog-grid]'),sel=host.querySelector('[data-catalog-filter]'),empty=host.querySelector('[data-catalog-empty]');
 var cats={};items.forEach(function(i){cats[i.category]=i.categoryLabel});
 if(sel){Object.keys(cats).forEach(function(k){var o=el('option',null,cats[k]);o.value=k;sel.appendChild(o)});if(Object.keys(cats).length<2)sel.hidden=true}
 function card(i){var a=el('article','bg-pure-white rounded-lg border border-light-outline-variant p-lg flex flex-col justify-between gap-md h-full');
  var top=el('div','flex flex-col gap-sm');var tags=el('div','flex items-center gap-sm');
  tags.appendChild(el('span','font-label text-label-sm text-charcoal-muted',i.categoryLabel));
  tags.appendChild(el('span','rounded-full px-sm py-xs font-label text-label-sm '+(i.type==='free'?'bg-accent-orange-tint text-deep-navy':'bg-navy-tint text-deep-navy'),i.type==='free'?'Free':'Premium'));
  top.appendChild(tags);top.appendChild(el('h3','font-headline text-title-md text-deep-navy',i.title));
  if(i.description)top.appendChild(el('p','font-body text-body-sm text-charcoal-muted',i.description));
  var meta=el('p','font-body text-body-sm text-charcoal-subtle',i.type==='free'?'PDF · '+mb(i.size):(i.price||'Price on request'));top.appendChild(meta);a.appendChild(top);
  var b;if(i.type==='free'){b=el('a','inline-flex items-center justify-center rounded-full bg-deep-navy hover:bg-navy-muted text-pure-white font-label text-label-sm px-md py-sm','Download free PDF');b.href=base+i.file;b.setAttribute('download','');b.rel='noopener'}
  else{b=el('a','inline-flex items-center justify-center rounded-full bg-accent-orange hover:bg-accent-orange-hover text-deep-navy font-label text-label-sm px-md py-sm',i.url?'Buy Now':'Enquire on WhatsApp');
   b.href=i.url||('https://wa.me/'+(C.whatsapp||'918107563723')+'?text='+encodeURIComponent('Hi, I am interested in: '+i.title));b.target='_blank';b.rel='noopener'}
  a.appendChild(b);return a}
 function draw(){var v=sel?sel.value:'all',n=0;grid.textContent='';items.forEach(function(i){if(v==='all'||i.category===v){grid.appendChild(card(i));n++}});if(empty)empty.hidden=n>0}
 if(sel)sel.addEventListener('change',draw);draw();host.hidden=false}).catch(function(){showEmpty()});
})();
