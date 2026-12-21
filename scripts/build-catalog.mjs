// Scans resources/free/<category>/*.pdf and resources/paid/*.json -> assets/data/catalog.json
// Runs automatically in the GitHub Action on every push. No dependencies.
import fs from 'fs';import path from 'path';
const CATS={ebooks:'SAT Math eBooks',worksheets:'Practice Worksheets','formula-sheets':'Formula Sheets',notes:'Study Notes','mock-tests':'Mock Tests'};
const TOPICS=['linear-equations','systems-of-equations','inequalities','algebraic-expressions','word-problems'];const topicsOf=(t,side)=>{const k=String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-');const set=new Set(TOPICS.filter(x=>k.includes(x)));[].concat(side&&side.topic||[]).forEach(x=>set.add(x));return [...set]};
const items=[];const warn=[];
const nice=n=>n.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim().replace(/\b\w/g,c=>c.toUpperCase());
const rd=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){warn.push('Invalid JSON: '+f);return null}};
for(const cat of Object.keys(CATS)){const dir=path.join('resources/free',cat);if(!fs.existsSync(dir))continue;
 for(const f of fs.readdirSync(dir).sort()){if(!/\.pdf$/i.test(f))continue;
  const side=rd0(path.join(dir,f.replace(/\.pdf$/i,'.json')))||{};
  items.push({type:'free',category:cat,categoryLabel:CATS[cat],title:side.title||nice(f),description:side.description||'',file:'resources/free/'+cat+'/'+encodeURIComponent(f),size:fs.statSync(path.join(dir,f)).size,order:side.order??100,topics:topicsOf(f,side)})}}
function rd0(f){return fs.existsSync(f)?rd(f):null}
if(fs.existsSync('resources/paid'))for(const f of fs.readdirSync('resources/paid').sort()){if(!/\.json$/i.test(f))continue;
 const j=rd('resources/paid/'+f);if(!j)continue;
 if(!j.title||!CATS[j.category]){warn.push(f+': needs "title" and a valid "category" ('+Object.keys(CATS).join(', ')+')');continue}
 items.push({type:'paid',category:j.category,categoryLabel:CATS[j.category],title:j.title,description:j.description||'',price:j.price||'',url:/^https:\/\//.test(j.superprofileUrl||'')?j.superprofileUrl:'',cover:j.cover||'',order:j.order??100,id:f.replace(/\.json$/i,''),topics:topicsOf(f+' '+j.title,j)})}
items.sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title));
fs.mkdirSync('assets/data',{recursive:true});fs.writeFileSync('assets/data/catalog.json',JSON.stringify({generated:new Date().toISOString().slice(0,10),items},null,1));
console.log('catalog:',items.length,'items');warn.forEach(w=>console.log('WARNING',w));
