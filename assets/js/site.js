(function(){
var C=window.SAT_PATH_CONFIG||{},WA=C.whatsapp||'918107563723';
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)}
function toast(t){var d=document.createElement('div');d.setAttribute('role','status');d.textContent=t;d.style.cssText='position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#11223A;color:#fff;padding:12px 20px;border-radius:6px;z-index:99;font:500 14px DM Sans,sans-serif;max-width:90%;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove()},4000)}

/* Buy Now: Superprofile link if configured, otherwise WhatsApp enquiry */
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
var el=b.closest('[data-add-to-cart]')||(/buy now|add to cart/i.test(b.textContent)?b:null);if(!el)return;
var card=b.closest('article,li,div[class*=card]')||document.body;var name=(el.dataset.name||(card.querySelector('h2,h3')||{}).textContent||'Product').trim();
var id=(el.dataset.id||name).toLowerCase().replace(/&amp;|&/g,'').replace(/\W+/g,'-').replace(/^-|-$/g,'');
var url=(C.superprofile||{})[id];
if(url&&/^https:\/\//.test(url)){window.open(url,'_blank','noopener');return}
toast('Opening WhatsApp to order "'+name+'"');
window.location.href=wa('Hi, I am interested in: '+name)});

/* Floating WhatsApp button */
var a=document.createElement('a');a.href=wa('Hi SAT Path Academy, I would like to know more.');a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat on WhatsApp');a.textContent='WhatsApp';
a.style.cssText='position:fixed;right:16px;bottom:16px;background:#25D366;color:#073b1d;font:600 14px DM Sans,sans-serif;padding:12px 18px;border-radius:999px;z-index:60;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)';document.body.appendChild(a);

/* Booking forms: validate, then go straight to WhatsApp with the details (no extra step) */
var BOOKING={'demo-request-form':'Free demo request','one-to-one-demo-form':'One-to-One tutoring demo request','group-demo-form':'Group class demo request'};
function label(f){var l=f.id&&document.querySelector('label[for="'+f.id+'"]');return (l&&l.textContent.trim())||f.getAttribute('aria-label')||f.placeholder||f.name||'Detail'}
document.addEventListener('submit',function(e){var f=e.target;if(!f||f.tagName!=='FORM')return;
if(BOOKING[f.id]){e.preventDefault();e.stopImmediatePropagation();
if(!f.checkValidity()){f.reportValidity();return}
var lines=[];f.querySelectorAll('input,select,textarea').forEach(function(x){var v=x.tagName==='SELECT'?(x.options[x.selectedIndex]||{}).text:x.value;if(v&&String(v).trim())lines.push(label(x).replace(/\s*\*\s*$/,'')+': '+String(v).trim().slice(0,300))});
var m=f.querySelector('[data-form-msg]');if(!m){m=document.createElement('p');m.setAttribute('data-form-msg','');m.setAttribute('role','status');m.className='font-body text-body-sm';f.appendChild(m)}
m.textContent='Opening WhatsApp…';
window.location.href=wa('Hello SAT Path Academy, I would like to book: '+BOOKING[f.id]+'\n'+lines.join('\n'));return}
if(f.id==='newsletter-form'){e.preventDefault();e.stopImmediatePropagation();var s=document.getElementById('newsletter-status');
if(C.newsletterUrl){window.location.href=C.newsletterUrl;return}
if(s){s.hidden=false;s.textContent='Newsletter sign-up is not live yet. Message us on WhatsApp and we will keep you updated.'}return}
if(f.id==='hero-store-search-form'){e.preventDefault();e.stopImmediatePropagation();var h=document.getElementById('hero-search-input'),c=document.getElementById('catalog-search');if(h&&c){c.value=h.value;c.dispatchEvent(new Event('input',{bubbles:true}))}var t=document.getElementById('featured-resources');if(t)t.scrollIntoView({behavior:'smooth'});return}
},true);

/* Mobile menu (Escape closes) */
var b=document.getElementById('mobile-menu-open'),d=document.getElementById('mobile-nav-drawer');
if(b&&d){var inl=[].some.call(document.scripts,function(s){return !s.src&&s.textContent.indexOf('mobile-menu-open')>-1});
if(!inl)b.addEventListener('click',function(){var h=d.hasAttribute('hidden');h?d.removeAttribute('hidden'):d.setAttribute('hidden','');b.setAttribute('aria-expanded',h)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!d.hasAttribute('hidden')){d.setAttribute('hidden','');b.setAttribute('aria-expanded','false');b.focus()}})}
})();

/* Practice page search: filters topic / resource cards, with an empty state */
(function(){var ps=document.getElementById('practice-search-form'),pi=document.getElementById('practice-search-input');if(!ps||!pi)return;
var cards=[].slice.call(document.querySelectorAll('main article')),msg=document.createElement('p');msg.setAttribute('role','status');msg.hidden=true;msg.className='font-body text-body-md text-charcoal-muted mt-md';msg.textContent='No matching topics or resources. Try another keyword, e.g. algebra, linear or geometry.';ps.appendChild(msg);
function run(){var q=pi.value.trim().toLowerCase(),n=0;cards.forEach(function(c){var ok=!q||c.textContent.toLowerCase().indexOf(q)>-1;c.style.display=ok?'':'none';if(ok)n++});msg.hidden=!(q&&!n)}
pi.addEventListener('input',run);ps.addEventListener('submit',function(e){e.preventDefault();run();var t=cards.filter(function(c){return c.style.display!=='none'})[0];if(t)t.scrollIntoView({behavior:'smooth',block:'center'})})})();
