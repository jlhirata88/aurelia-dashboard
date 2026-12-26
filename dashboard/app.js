const $=s=>document.querySelector(s),main=$('main'),search=$('input');
const paths={
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 gravity:'M20 6C15-1 3 2 3 12s13 13 18 4 M16 7h5V2 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 orbit:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 20C-3 14 17-2 21 4S7 25 3 20Z',
 cube:'M12 2 2 7v10l10 5 10-5V7L12 2 M2 7l10 5 10-5M12 12v10',
 heart:'M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13 M3 12h5l2-3 4 6 2-3h5',
 book:'M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15',
 map:'M3 4h18v16H3z M7 8h6 M11 12h6 M6 16h4',
 play:'M4 4h16v16H4z M10 8l6 4-6 4z',
 team:'M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M1 21a7 7 0 0 1 14 0 M16 5q7 3 0 7 M17 15q5 0 5 6',
 lock:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
 file:'M5 2h9l5 5v15H5z M14 2v6h5M9 12h6 M9 16h5',
 prize:'M6 3h12v5a6 6 0 0 1-12 0z M6 5H2q0 7 5 7 M18 5h4q0 7-5 7 M12 14v6 M7 21h10'};
const icon=(k,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.file}"/></svg>`;
const names={home:'Overview',cost:'Cost planning',map:'Roadmap',prize:'About',gravity:'Artificial gravity',cube:'Station design',orbit:'Orbital mechanics',moon:'Lunar surface',heart:'Human health',play:'Simulators',book:'Library',notes:'My notes'};
const sets={Workspace:['home','map','cost','prize'],Engineering:['gravity','cube','orbit','moon','heart'],Resources:['play','book','notes']};
$('nav').innerHTML=Object.entries(sets).map(([h,keys])=>'<small>'+h+'</small>'+keys.map(k=>`<a href="#${k}">${icon(k)}${names[k]}</a>`).join('')).join('');
$('#finder').insertAdjacentHTML('afterbegin',icon('search',18));$('.private').insertAdjacentHTML('afterbegin',icon('moon',16));
const sections={
 cost:['Estimate material, labor, delivery and operating costs for the two rings.','In progress',['reports/cost.md']],
 gravity:['Explore the selected 500 m habitat at 1.89 rpm and compare everyday motion at 1 g.','In progress',['reports/gravity.md','health','play']],
 cube:['Two counter-rotating rings, one for work and one for residential life.','Selected',['reports/rim.md','reports/compare.md','reports/neighborhood.md','reports/dual-rings.md']],
 orbit:['Compare low lunar orbit, near-rectilinear halo orbit and distant retrograde orbit.','Initial study',['orbit-study']],
 moon:['Plan robotic construction, energy and resource use before permanent residency.','Proposed',['orbit-study']],
 heart:['Explore the evidence for adaptation, radiation protection and long-term habitation.','In progress',['health']],
 play:['Release a ball under rotational gravity and compare the landing points.','Prototype',[]],
 prize:['Explore the study and how to use the dashboard.','Concept',['about']],
 map:['From station dimensions to daily life and construction estimates.','In progress',['roadmap']]
};
const tag=s=>'<span class="tag '+(s==='In progress'?'warm':s==='Approved'?'green':'')+'">'+s+'</span>';
const tile=k=>`<a class="tile" href="#${k}"><div class="top">${icon(k,28)}${tag(sections[k][1])}</div><h3>${names[k]}</h3><p>${sections[k][0]}</p></a>`;
const row=(k,title,sub='',type='file')=>`<a class="row" href="${k.startsWith('../')?k:'#'+k}">${icon(type,23)}<div><strong>${title}</strong><p>${sub}</p></div></a>`;
const link=k=>row(k,names[k]||docs[k][0].split(' • 14')[0],docs[k]?k.split('/').slice(0,-1).join(' / '):sections[k][0],k);
const library=Object.keys(docs);
const covers={
 'twin-side.png':'Twin rings from the side',
 'twin-orbit.png':'Station in lunar orbit',
 'tram-moon.png':'Moon from the train',
 'garden.png':'Neighborhood garden',
 'street.png':'Residential street'
};
const defaults={home:['Integrated Lunar Civilization','twin-side.png']};
for(const [key,data] of Object.entries(sections))defaults[key]=data.slice(0,2);
const editKey=k=>'aurelia.public.dashboard.v1.'+k;
const safe=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function fields(k){
 const fallback=defaults[k];
 try{
  const pair=JSON.parse((window.cloudStore||localStorage).getItem(editKey(k)));
  if(Array.isArray(pair)&&pair.length===2&&pair.every(v=>typeof v==='string'&&v.trim())&&
    (k!=='home'||Object.hasOwn(covers,pair[1])))return pair;
 }catch{}
 return fallback;
}
function refreshSections(){
 for(const [k,data] of Object.entries(sections)){
  const [desc,status]=fields(k);
  data[0]=safe(desc);data[1]=safe(status);
 }
}
refreshSections();
function editor(k){
 const home=k==='home',[first,second]=fields(k);
 const options=Object.entries(covers).map(([file,label])=>
  `<option value="${file}" ${file===second?'selected':''}>${label}</option>`).join('');
 return `<details class="editor"><summary>Edit ${home?'my view':'my copy'}</summary>
 <form id="customize"><label>${home?'Headline':'Summary'}
 <textarea name="copy" required maxlength="${home?80:500}">${safe(first)}</textarea></label>
 ${home?`<label>Cover image<select name="detail">${options}</select></label>`:
 `<label>Status<input name="detail" required maxlength="32" value="${safe(second)}"></label>`}
 <p>${window.cloudStore?'Changes sync through your private workspace.':'Changes stay in this browser on this device.'} Original project files stay unchanged.</p>
 <button class="btn" type="submit">Save changes</button>
 <button type="button" id="restore">Restore default</button><p role="alert"></p></form></details>`;
}
function bindEditor(k){
 const form=$('#customize');
 function save(pair){
  try{
   if(pair)(window.cloudStore||localStorage).setItem(editKey(k),JSON.stringify(pair));
   else (window.cloudStore||localStorage).removeItem(editKey(k));
  }catch{
   form.querySelector('[role=alert]').textContent='Could not save. Check browser storage permissions.';
   return;
  }
  refreshSections();render();
 }
 form.onsubmit=e=>{
  e.preventDefault();
  const pair=['copy','detail'].map(name=>form.elements[name].value.trim());
  if(pair.every(Boolean))save(pair);
  else form.querySelector('[role=alert]').textContent='Please fill in both fields.';
 };
 $('#restore').onclick=()=>save(null);
}
function overview(){
 const [title,cover]=fields('home');
 return `<section class="hero"><img src="${cover}" alt="${covers[cover]}"><div><span class="eyebrow">Aurelia Prize • 2027</span><h1>${safe(title)}</h1><a class="btn" href="#gravity">${icon('gravity')} Explore artificial gravity</a></div><small>AI concept · Design under study</small></section>${editor("home")}
<h2>Project areas</h2><div class="grid">${[...sets.Engineering,'play'].map(tile).join('')}</div>
<h2>Planning & decisions</h2>${link('map')}${link('reports/rim.md')}${link('prize')}`};
function model(){
 return '<div class="panel"><strong>Rotation calculator · 1 g at the floor</strong><p class="readout"></p><input id="disk" type="range" min="50" max="600" step="10" value="500" aria-label="Floor diameter in metres"><p><button data-d="200">200 m</button> <button data-d="500">500 m</button></p><small>RPM = 60 √(9.81 / radius) / 2π. 500 m is the selected floor diameter. Use 200 m for comparison. Human comfort is still under review.</small></div>'
}
function page(k){
 const [desc,state,ids]=sections[k];let extra='';
 if(k==='gravity')extra=model();
 if(k==='cost')extra=row('../dashboard/cost.html','Station cost worksheet','Compare three scenarios and download your inputs.');
 if(k==='play')extra=row('../simulations/lab.html','3D gravity lab','Synchronized 200 m and 500 m habitats · WebGL','play')+row('../simulations/drop.html','2D drop experiment','Adjust release height and compare with Earth.','play');
 if(k==='moon')extra='<div class="panel"><strong>Surface development</strong>'+['Robotic surveys|Map resources, access and illumination. Verify local water before counting it in the supply budget.','Crew visits|Demonstrate landing, shelter, power and emergency return before extending stays.','Permanent housing|Compare local cover over stationary modules with a rotating habitat. Check clearance for spokes and transfers.'].map(s=>{const [a,b]=s.split('|');return '<details><summary>'+a+'</summary><p>'+b+'</p></details>'}).join('')+'</div>';
 if(k==='prize'||k==='map')extra='<article>'+docs[ids[0]][1]+'</article>';
 return tag(state)+'<h1>'+names[k]+'</h1><p class="hint">'+desc+'</p>'+editor(k)+extra+ids.slice(k==='prize'||k==='map'?1:0).map(link).join('');
}
function render(){
 const k=decodeURIComponent(location.hash.slice(1))||'home',q=search.value.trim().toLowerCase();
 const active=q?'book':names[k]?k:'book';
 document.body.classList.remove('open');$('#crumb').textContent=q?'Search':names[active];
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active&&!q));
 if(q){
 const results=[...Object.keys(sections),...library].filter(id=>(docs[id]?docs[id][1].replace(/<[^>]*>/g,''):names[id]+fields(id).join(' ')).toLowerCase().includes(q));
 main.innerHTML='<h2>'+results.length+' results</h2>'+(results.map(link).join('')||'Try “gravity”, “shielding” or “deadline”.');
 }else if(k==='notes'){
 main.innerHTML='<h1>My notes</h1><p>'+(window.cloudStore?'Notes sync through your private workspace.':'Personal questions and ideas stay in this browser on this device.')+'</p><textarea aria-label="My notes"></textarea><p id="saved"></p><button id="export">Download notes</button>';
 const area=$('textarea'),key='aurelia.public.notes.v1';
 function save(read){try{if(read)area.value=(window.cloudStore||localStorage).getItem(key)||'';else{(window.cloudStore||localStorage).setItem(key,area.value);$('#saved').textContent=window.cloudStore?'See cloud status below':'Saved locally'}}catch{$('#saved').textContent='Local storage unavailable. Download a copy before leaving.'}}
 save(true);area.oninput=()=>save(false);$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([area.value],{type:'text/plain'}));a.download='Aurelia-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 }else if(docs[k])main.innerHTML='<article>'+docs[k][1]+'</article>';
 else if(k==='book')main.innerHTML='<h1>Library</h1>'+library.map(link).join('');
 else main.innerHTML=sections[k]?page(k):overview();
 if(!q&&Object.hasOwn(defaults,k))bindEditor(k);
 const d=$('#disk');if(d){d.oninput=()=>{const w=Math.sqrt(19.62/d.value);$('.readout').textContent=d.value+' m diameter · '+(30*w/Math.PI).toFixed(2)+' rpm · '+(2*Math.PI/w).toFixed(2)+' s per turn'};d.oninput();document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{d.value=b.dataset.d;d.oninput()})}
 window.scrollTo(0,0)
}
function startWorkspace(){
refreshSections();
search.oninput=render;
document.onclick=e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash&&a.hash){search.value='';render()}};
$('#menu').onclick=()=>document.body.classList.toggle('open');
window.onhashchange=()=>{search.value='';render()};
document.onkeydown=e=>{if(e.target.closest('.editor'))return;if(e.key==='/'&&!e.target.matches('input,textarea')){e.preventDefault();search.focus()}if(e.key==='Escape'){search.value='';search.blur();render()}};
render();

}
if(window.cloudReady)window.cloudReady.then(ok=>{if(ok)startWorkspace()});
else startWorkspace();
