(function(){
function toast(t){var d=document.createElement('div');d.setAttribute('role','status');d.textContent=t;d.style.cssText='position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#11223A;color:#fff;padding:12px 20px;border-radius:6px;z-index:99;font:500 14px DM Sans,sans-serif;max-width:90%;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove()},4000)}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
var el=b.closest('[data-add-to-cart]')||(/buy now|add to cart/i.test(b.textContent)?b:null);if(!el)return;
var card=b.closest('article,li,div[class*=card]')||document.body;var name=(el.dataset.name||(card.querySelector('h2,h3')||{}).textContent||'Product').trim();
var id=(el.dataset.id||name).toLowerCase().replace(/&amp;|&/g,'').replace(/\W+/g,'-').replace(/^-|-$/g,'');
var C=window.SAT_PATH_CONFIG||{},url=(C.superprofile||{})[id];
if(url&&/^https:\/\//.test(url)){window.open(url,'_blank','noopener');return}
toast('Checkout for "'+name+'" is not live yet. Message us on WhatsApp to order.');
window.open('https://wa.me/'+(C.whatsapp||'918107563723')+'?text='+encodeURIComponent('Hi, I am interested in: '+name),'_blank','noopener')});
})();
(function(){var WA=(window.SAT_PATH_CONFIG||{}).whatsapp||'918107563723';
var a=document.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi SAT Path Academy, I would like to know more.');a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat on WhatsApp');a.textContent='WhatsApp';a.style.cssText='position:fixed;right:16px;bottom:16px;background:#25D366;color:#073b1d;font:600 14px DM Sans,sans-serif;padding:12px 18px;border-radius:999px;z-index:60;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)';document.body.appendChild(a);
document.addEventListener('submit',function(e){var f=e.target;if(!f.matches('form'))return;e.preventDefault();
if(!f.checkValidity()){f.reportValidity();return}
var lines=[];new FormData(f).forEach(function(v,k){if(String(v).trim())lines.push(k.replace(/[-_]/g,' ')+': '+String(v).trim().slice(0,500))});
var url='https://wa.me/'+WA+'?text='+encodeURIComponent('New enquiry from website\n'+lines.join('\n'));
window.open(url,'_blank','noopener');
var m=f.querySelector('[data-form-msg]')||document.createElement('p');m.setAttribute('data-form-msg','');m.setAttribute('role','status');m.textContent='Opening WhatsApp with your details. Please press Send there to complete your request. Nothing is saved on this website.';f.appendChild(m)});})();
(function(){var b=document.getElementById('mobile-menu-open'),d=document.getElementById('mobile-nav-drawer');if(!b||!d||b.dataset.bound)return;b.dataset.bound=1;
b.addEventListener('click',function(){var h=d.hasAttribute('hidden');h?d.removeAttribute('hidden'):d.setAttribute('hidden','');b.setAttribute('aria-expanded',h)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!d.hasAttribute('hidden')){d.setAttribute('hidden','');b.setAttribute('aria-expanded','false');b.focus()}})})();
