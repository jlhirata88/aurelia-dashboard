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
const names={home:'Overview',cost:'Cost planning',map:'Roadmap',prize:'About',gravity:'Rotational Systems & Artificial Gravity',cube:'Station design',orbit:'Orbital mechanics',moon:'Lunar surface',heart:'Human health',play:'Simulators',book:'Library',notes:'My notes'};
const sets={Workspace:['home','map','cost','prize'],Engineering:['gravity','cube','orbit','moon','heart'],Resources:['play','book','notes']};
if(location.origin!=='https://aurelia-workspace.urelia--rize----ntegrated--unar--ivilization--roject.workers.dev'){sets.Resources=sets.Resources.filter(k=>k!=='notes');delete names.notes}
$('nav').innerHTML=Object.entries(sets).map(([h,keys])=>'<small>'+h+'</small>'+keys.map(k=>`<a href="#${k}">${icon(k)}${names[k]}</a>`).join('')).join('');
$('#finder').insertAdjacentHTML('afterbegin',icon('search',18));$('.private').insertAdjacentHTML('afterbegin',icon('moon',16));
const sections={
 cost:['Estimate material, labor, delivery and operating costs for the two rings.','In progress',['reports/cost.md']],
 gravity:['Explore how two 1,000 m rings could spin in opposite directions at 1.34 rpm to produce 1 g at the floor.','In progress',['reports/gravity.md','health','play']],
 cube:['Two counter-rotating rings, one for work and one for residential life.','Selected',['reports/rim.md','reports/compare.md','reports/neighborhood.md','reports/dual-rings.md']],
 orbit:['Compare low lunar orbit, near-rectilinear halo orbit and distant retrograde orbit.','Initial study',['orbit-study']],
 moon:['Plan robotic construction, energy and resource use before permanent residency.','Proposed',['orbit-study']],
 heart:['Explore the evidence for adaptation, radiation protection and long-term habitation.','In progress',['health']],
 play:['Release a ball under rotational gravity and compare the landing points.','Prototype',[]],
 prize:['Explore the study and how to use the dashboard.','Concept',['about']],
 map:['From station dimensions to daily life and construction estimates.','In progress',['roadmap']]
};
const tag=s=>'<span class="tag '+(s==='In progress'?'warm':s==='Approved'?'green':'')+'">'+s+'</span>';
const pictures={
 gravity:['running-track.png','Runners follow the curved floor of the rotating habitat. The perspective is illustrative.'],
 cube:['tram-moon.png','The residential train follows the outside edge of the ring, with windows facing space. The Moon comes into view when the station is aligned.'],
 orbit:['twin-orbit.png','The station above the Moon. Orbit and viewing distance remain open.'],
 moon:['banner-outpost.png','Two explorers approach a lunar outpost with solar arrays, sheltered habitats and a rover.'],
 heart:['garden30.png','Trees, daylight and gathering spaces in the residential ring.'],
 play:['drop-lab.png','A ball drop in a rotating corridor. Use the simulator to calculate its path.'],
 cost:['section.svg','Compare the two interior sections before estimating material quantities.'],
 map:['street30.png','A possible destination for the project, a neighborhood inside the ring.'],
 prize:['street30.png','A tree-lined promenade inside the residential ring.'],
 team:['street.png','A shared street connects homes and shops.'],
 book:['garden.png','A balcony view of the neighborhood garden.'],
 notes:['tram30.png','An alternative tram route beside the promenade.']
};
function picture(k,thumb=false){
 const [src,caption]=k==='cube'&&!thumb
  ?['outer-platform.png','A platform view of the train beside the space-facing outer wall. Gates separate the track from the promenade. Window size and deck height are illustrative.']
  :pictures[k];
 const img=`<img src="${src}" loading="lazy" decoding="async" alt="${thumb?'':caption}">`;
 return thumb?img:`<figure class="scene"><a href="${src}" target="_blank" rel="noopener">${img}</a><figcaption>${src.endsWith('.svg')?'Planning diagram':k==='moon'?'Lunar outpost':'AI concept'} · ${caption}</figcaption></figure>`;
}
function spokeGallery(){
 return `<section id="spoke-elevators"><h2>Spoke elevators</h2>
 <h3>The residential lobby</h3>
 <figure class="scene"><a href="spoke-lobby.png" target="_blank" rel="noopener"><img src="spoke-lobby.png" width="1672" height="941" style="max-height:none;height:auto" loading="lazy" decoding="async" alt="Green boarding and amber arrival paths lead to two gates beside the promenade."></a>
 <figcaption>Passengers board at street level. Either gate could handle both arrivals and departures while the other elevator is under repair.</figcaption></figure>
 <h3>Inside the 20-seat cabin</h3>
 <figure class="scene"><a href="spoke-cabin-20.png" target="_blank" rel="noopener"><img src="spoke-cabin-20.png" width="1448" height="1086" style="max-height:none;height:auto" loading="lazy" decoding="async" alt="Overhead view of four rows of harnessed seats in a spherical cabin."></a>
 <figcaption>Each row has two seats on one side of the aisle and three on the other. This seating plan shows the proposed layout more accurately than the lobby rendering.</figcaption></figure>
 <div class="panel">
 <h3>From the ring to the travel pipe</h3>
 <p><strong>5–6 minute target</strong> · The 20-seat cabin travels 480 m inward from the residential floor to a proposed transfer point 20 m from the axis.</p>
 <p>The reinforced spoke has small observation windows with protective shutters and replaceable panels. Cameras provide wider views on cabin displays.</p>
 <details><summary>How the ride takes about 5 min 31 sec</summary>
 <p>The cabin reaches 2 m/s over the first 300 m, slows to 1.5 m/s for the next 100 m and approaches at 1 m/s over the last 80 m before stopping.</p>
 <p>With eight-second speed changes, the ride takes about 301 seconds. Allow another 30 seconds to match the stationary pipe. This estimate excludes queuing, boarding and final docking checks. Passenger comfort and docking time still need testing.</p></details>
 </div>
 <h3>How the cabin tilts</h3>
 <figure class="scene"><a href="spoke-cabin-concept.png" target="_blank" rel="noopener"><img src="spoke-cabin-concept.png" width="1774" height="887" style="max-height:none;height:auto" loading="lazy" decoding="async" alt="Three views of a tilting cabin with arrows showing the changing direction of apparent gravity."></a>
 <figcaption>As the elevator travels inward at steady speed, the floor tilts to reduce the sideways pull passengers feel. They still feel lighter near the axis. The angles are illustrative.</figcaption></figure>
 </section>
 <section id="travel-pipe"><h2>Central travel pipe</h2>
 <h3>From the elevator to the train</h3>
 <figure class="scene"><a href="spoke-to-rail-tethers.png" target="_blank" rel="noopener"><img src="spoke-to-rail-tethers.png" width="1774" height="887" style="max-height:none;height:auto" loading="lazy" decoding="async" alt="Two passengers float toward the platform with orange tethers clipped to the handrails."></a>
 <figcaption>In the microgravity lobby, passengers clip their waist tethers to sliding fittings on the handrails. The design still needs a way for the fittings to pass each rail support.</figcaption></figure>
 <h3>Looking back at the residential ring</h3>
 <figure class="scene"><a href="axial-gentle-rim.png" target="_blank" rel="noopener"><img src="axial-gentle-rim.png" width="1774" height="887" style="max-height:none;height:auto" loading="lazy" decoding="async" alt="A spoke extends toward the illuminated residential ring, with the Moon visible through the train window."></a>
 <figcaption>The train stops at the Central Hub before continuing to the Industrial Ring. This concept shows the view through a windowed section of the travel pipe.</figcaption></figure>
 </section>`;
}
function railway(){
 const nodes=Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4,x=180+136*Math.sin(a),y=180-136*Math.cos(a);
  return `<circle cx="${x}" cy="${y}" r="18" fill="${i%2?'#e5eef4':'#ffa76e'}"/><text x="${x}" y="${y+6}" fill="#101e32" font-size="18" font-weight="700">${i+1}</text>`;
 }).join('');
 return `<h2>Inside the residential ring</h2>
 <figure class="scene"><a href="residential-two-trains.png" target="_blank" rel="noopener"><img src="residential-two-trains.png" style="max-height:none;height:auto" loading="lazy" decoding="async" alt="Apartments and a tree-lined street beside a passenger train, with a maintenance workshop and orange service train below."></a>
 <figcaption>Residents board at street level. A separate train carries crews and equipment on the maintenance deck below. Both lines run along the windowed wall facing space.</figcaption></figure>
 <section class="panel railplan"><div>
 <svg role="img" aria-label="Eight stops in a loop. Four trains at stops 1, 3, 5 and 7 move clockwise against ring rotation." viewBox="0 0 360 360" text-anchor="middle" font-family="Segoe UI, sans-serif">
 <rect width="360" height="360" rx="18" fill="#0d2136"/>
 <circle cx="180" cy="180" r="136" fill="none" stroke="#6c94ac" stroke-width="6"/>
 ${nodes}
 ${Array.from({length:8},(_,i)=>`<path d="M-7 -7L3 0L-7 7" transform="translate(180 180) rotate(${22.5+45*i}) translate(0 -136)" fill="none" stroke="#ffac7e" stroke-width="4"/>`).join('')}
 <text x="180" y="150" fill="#ffb385" font-size="14" letter-spacing="2">RESIDENTIAL</text>
 <text x="180" y="192" fill="white" font-size="33" font-weight="700">15 mph</text>
 <text x="180" y="217" fill="#c2d5e7" font-size="16">speed limit</text></svg></div>
 <div><h2>Residential light rail</h2>
 <p><strong>4 trains · 8 proposed stops</strong></p>
 <p>The enclosed track runs along the space-facing outer wall, separated from the pedestrian promenade.</p>
 <p>Orange stops show one possible starting position for each train. All four serve every stop, traveling against the ring’s spin.</p>
 <p>At a 500 m radius, evenly spaced stops are about 1,288 ft (393 m) apart. At the speed limit, passengers feel about 0.82 g during steady travel.</p>
 <details><summary>Open decision · Train capacity</summary><p>Compare 25, 50 and 100 passengers per train after estimating population and peak shift traffic. That would give 100, 200 or 400 places across four trains. No capacity has been selected.</p></details>
 </div></section>`;
}
const tile=k=>`<a class="tile" href="#${k}">${picture(k,true)}<div class="top">${icon(k,28)}${tag(sections[k][1])}</div><h3>${names[k]}</h3><p>${sections[k][0]}</p></a>`;
const row=(k,title,sub='',type='file')=>`<a class="row" href="${k.startsWith('../')?k:'#'+k}">${/^3[A-F]$/.test(k)?studyImage(k,true):icon(type,23)}<div><strong>${title}</strong><p>${sub}</p></div></a>`;
const link=k=>row(k,names[k]||docs[k][0].split(' • 14')[0],docs[k]?k.split('/').slice(0,-1).join(' / '):sections[k][0],k);
const library=Object.keys(docs);
const covers={
 'banner-dawn.png':'Twin rings at sunrise over lunar craters',
 'twin-side.png':'Twin rings from the side',
 'twin-orbit.png':'Station in lunar orbit',
 'tram-moon.png':'Moon from the train',
 'garden.png':'Neighborhood garden',
 'street.png':'Residential street'
};
const defaults={home:['Integrated Lunar Civilization','banner-dawn.png']};
for(const [key,data] of Object.entries(sections))defaults[key]=data.slice(0,2);
const safe=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ownerSite='https://aurelia-workspace.urelia--rize----ntegrated--unar--ivilization--roject.workers.dev';
const ownerView=location.origin===ownerSite;
const publicSite='https://jlhirata88.github.io/aurelia-dashboard/dashboard/index.html';
let editions={},notice='';
function fields(k){
 const item=editions[k];
 return (ownerView?(item?.draft||item?.published):item)||defaults[k];
}
function refreshSections(){
 for(const [k,data] of Object.entries(sections)){
  const [desc,status]=fields(k);
  data[0]=safe(desc);data[1]=safe(status);
 }
}
function editor(k){
 if(!ownerView)return '';
 const home=k==='home',[first,second]=fields(k);
 const options=Object.entries(covers).map(([file,label])=>
  `<option value="${file}" ${file===second?'selected':''}>${label}</option>`).join('');
 return `<details class="editor"><summary>Edit ${home?'headline and cover':'section'} · ${editions[k].draft?'Private draft':'Live version'}</summary>
 <form id="customize"><label>${home?'Headline':'Summary'}
 <textarea name="copy" required maxlength="${home?80:500}">${safe(first)}</textarea></label>
 ${home?`<label>Cover image<select name="detail">${options}</select></label>`:
 `<label>Status<input name="detail" required maxlength="32" value="${safe(second)}"></label>`}
 <p>Save privately across devices or publish only this ${home?'cover and headline':'summary and status'}.</p>
 <button type="submit" value="draft">Save draft</button>
 <button type="submit" value="publish">Publish</button>
 <button type="button" id="restore">Load live version</button>
 <p role="alert"></p></form></details>`;
}
function bindEditor(k){
 if(!ownerView)return;
 const form=$('#customize'),msg=form.querySelector('[role=alert]');
 const inputs=['copy','detail'].map(n=>form.elements[n]);
 $('#restore').onclick=()=>{
  const live=editions[k].published||defaults[k];
  inputs.forEach((e,i)=>e.value=live[i]);
  msg.textContent='Live values loaded. Save to replace this draft.';
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  const pair=inputs.map(el=>el.value.trim());
  if(!pair.every(Boolean)){msg.textContent='Please fill in both fields.';return}
  const action=e.submitter?.value==='publish'?'publish':'draft';
  if(action==='publish'&&!confirm('Publish these changes to '+names[k]+' for everyone?'))return;
  const row=editions[k];
  const controls=Array.from(form.elements);
  controls.forEach(el=>el.disabled=true);
  msg.textContent='Saving…';
  try{
   const res=await fetch('/api/editor',{method:'PUT',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({section:k,revision:row.revision,pair,action})});
   if(res.status===409){msg.textContent='Another device saved changes. Copy your text, then reload before editing.';return}
   if(!res.ok)throw Error();
   row.revision=(await res.json()).revision;
   if(action==='publish'){row.draft=null;row.published=pair}else row.draft=pair;
   refreshSections();
   notice=action==='publish'?'Published · Reload the public page to see changes.':'Draft saved · Only you can see this change.';
   if(form.isConnected)render();
  }catch{msg.textContent='Save not confirmed. Copy your text and check your sign-in before retrying.'}
  finally{controls.forEach(el=>el.disabled=false)}
 };
}
async function loadEditions(){
 main.textContent='Opening dashboard…';
 try{
  if(window.cloudReady&&!(await window.cloudReady))throw Error();
  const res=await fetch(ownerView?'/api/editor':ownerSite+'/api/published',{cache:'no-store',credentials:ownerView?'same-origin':'omit',redirect:'error',signal:AbortSignal.timeout(9000)});
  if(!res.ok)throw Error();
  const values=await res.json();
  if(ownerView&&!Object.keys(defaults).every(k=>Number.isInteger(values[k]?.revision)))throw Error();
  editions=values;
 }catch{
  if(ownerView){main.textContent='Cannot load your drafts. Sign in again and reload.';return}
  notice='Showing the original project. Reload to check for published updates.';
 }
 $('.private').innerHTML=ownerView?'<a style="color:inherit" href="'+publicSite+'" target="_blank" rel="noopener">View public site ↗</a>':'<a style="color:inherit" href="'+ownerSite+'/">Admin login ↗</a>';
 startWorkspace();
}
function overview(){
 const [title,cover]=fields('home');
 return `<section class="hero"><div class="banner-art"><img src="${cover}" alt="${covers[cover]}" fetchpriority="high"></div><div class="banner-title"><span class="eyebrow">Aurelia Prize • 2027</span><h1>${safe(title)}</h1></div></section>${editor("home")}
<h2>Project areas</h2><div class="grid">${[...sets.Engineering,'play'].map(tile).join('')}</div>
<h2>Planning & decisions</h2>${link('map')}${link('reports/rim.md')}${link('prize')}`};
const rotationTopics=[
 ['3A','Physics & Calculations','How fast must the rings turn? At a 500 m floor radius, 1.34 rpm gives approximately 1 g. Try a different diameter below.'],
 ['3B','Rotational Engineering','How can we start both rings spinning in opposite directions while keeping the central hub from spinning? Compare motor placement, bearing options and how the hub handles unequal loads.'],
 ['3C','Structural Engineering','How do the ring walls, spokes and joints carry loads as the station spins and passengers move?'],
 ['3D','Power & Energy','How much energy does spin-up take? Estimate the power needed to offset losses and how much energy braking could recover.'],
 ['3E','Safety & Redundancy','What happens if a bearing jams or a drive loses power? Examine how to isolate a fault and keep evacuation routes open.'],
 ['3F','Human Adaptation','How might passengers experience walking, turning their heads and riding the train? Compare the predictions with human research.']
];
const lessons=[
 ['From diameter to speed','The floor is 500 m from the axis. Its inward acceleration is the square of its speed divided by that radius. To reach 9.81 m/s², the floor must travel at about 70.0 m/s. One full turn takes about 44.9 seconds.','Compare the 500 m and 1,000 m options. The smaller ring needs more turns per minute to reach the same floor acceleration.','play'],
 ['What turns the rings?','A motor supplies torque to change the spin rate. Bearings support and guide the rotating assembly. The two jobs can use different technologies. One layout to investigate puts a motor at each rotating connection to the hub.','Start with the two rings at rest. If the motors apply equal and opposite torques, their reactions on the hub cancel in the ideal case. If one ring carries more mass near its rim, it may take longer to reach the same speed. Compare how the hub responds during startup and after a load change.','reports/dual-rings.md'],
 ['Follow the load','The floor pushes inward on passengers to keep them moving in a circle. Their equal outward force on the deck must pass into the structure. A continuous hoop carries tension around its circumference. Spokes can carry part of the load, depending on the design.','Trace the load from a full train through the rails and deck. Compare four evenly spaced trains with a case where one stops early and the loads become uneven.','cube'],
 ['Starting and maintaining spin','The energy stored in each ring is half its moment of inertia times the square of its angular speed. Opposite spins can balance angular momentum, but both rings still store energy.','Estimate mass by distance from the axis. Then compare a slow startup with a faster one. For the same final speed, a shorter startup needs more average power. Track bearing losses and possible energy recovery separately.','cost'],
 ['When one drive stops','If a motor loses power, a ring can coast. A seized bearing is different because it can rapidly transfer torque to the hub. Each failure needs its own response.','Trace a loss of power on the work ring. Identify how to detect the fault, protect the other ring, maintain life support and reach shelter if the hub is unavailable. These are design questions, not a validated emergency plan.','reports/dual-rings.md'],
 ['What passengers experience','A person moving against the spin travels more slowly around the axis. At a 500 m radius, the 15 mph train cap gives about 0.82 g during steady travel. At a stop, the same passenger feels about 1 g.','Compare boarding, acceleration and steady riding. The calculator predicts physical loads. Human studies are needed to evaluate comfort, balance and adaptation.','heart']
];
const studyPics={
 '3A':['drop-lab.png','A dropped ball helps reveal how the floor moves beneath a free object.'],
 '3B':['rotation-studies.png','Copper motor windings surround a bearing at the hub. This is one possible drive arrangement.'],
 '3C':['rotation-studies.png','A curved truss illustrates how connected members could carry loads around the rim.'],
 '3D':['rotation-studies.png','Solar arrays near the Moon illustrate one possible power source for the station.'],
 '3E':['rotation-studies.png','A pair of pressure doors illustrates how a corridor could be divided into separate compartments.'],
 '3F':['running-track.png','Running along the curved deck changes the force a person feels underfoot.']
};
function studyImage(id,small=false){
 const [src,caption]=studyPics[id];
 const frame=`<span class="study-frame view-${id}"><img src="${src}" decoding="async" alt="${small?'':caption}"></span>`;
 return small?frame:`<figure class="scene study-art">${frame}<figcaption>AI concept · ${caption}</figcaption></figure>`;
}
function rotationGuide(){
 return '<section class="rotation"><h2>Engineering studies</h2>'+rotationTopics.map(([id,title,q],i)=>
  (i===5?'<h2>Related study</h2>':'')+row(id,id+' · '+title,(id==='3B'?'Next · ':'')+q.split('?')[0]+'?', 'gravity')).join('')+'</section>';
}
rotationTopics.forEach(([id,title,q],i)=>{
 const [subtitle,body,exercise,resource]=lessons[i];
 const next=rotationTopics[i+1];
 docs[id]=[id+' · '+title,`<a class="studyback" href="#gravity">← All rotation studies</a>
 <h1>${id} · ${title}</h1>${studyImage(id)}<p class="hint">${q.split('?')[0]}?</p>
 <h2>${subtitle}</h2><p>${body}</p>${id==='3A'?model():''}
 <h2>What to test</h2><p>${exercise}</p>
 ${link(resource)}
 ${next?row(next[0],'Next · '+next[0]+' · '+next[1],'','gravity'):row('gravity','Return to all rotation studies','','gravity')}`];
 library.push(id);
});
function model(){
 return '<div class="panel"><strong>Rotation calculator · 1 g at the floor</strong><p class="readout"></p><input id="disk" type="range" min="50" max="1000" step="10" value="1000" aria-label="Floor diameter in metres"><p><button data-d="200">200 m</button> <button data-d="500">500 m</button> <button data-d="1000">1,000 m</button></p><small>RPM = 60 √(9.81 / radius) / 2π. 1,000 m is the working floor diameter. Earlier studies use smaller rings. Human comfort is still under review.</small></div>'
}
function page(k){
 const [desc,state,ids]=sections[k];let extra='';
 if(k==='cube')extra=railway()+spokeGallery();
 if(k==='gravity')return tag(state)+'<h1>'+names[k]+'</h1><p class="hint">'+desc+'</p>'+editor(k)+rotationGuide()+'<h2>Supporting material</h2>'+ids.map(link).join('');
 if(k==='cost')extra=row('../dashboard/cost.html','Station cost worksheet','Compare three scenarios and download your inputs.');
 if(k==='play')extra=row('../simulations/lab.html','3D gravity lab','Synchronized 200 m and 500 m habitats · WebGL','play')+row('../simulations/drop.html','2D drop experiment','Adjust release height and compare with Earth.','play');
 if(k==='moon')extra='<div class="panel"><strong>Surface development</strong>'+['Robotic surveys|Map resources, access and illumination. Verify local water before counting it in the supply budget.','Crew visits|Demonstrate landing, shelter, power and emergency return before extending stays.','Permanent housing|Compare local cover over stationary modules with a rotating habitat. Check clearance for spokes and transfers.'].map(s=>{const [a,b]=s.split('|');return '<details><summary>'+a+'</summary><p>'+b+'</p></details>'}).join('')+'</div>';
 if(k==='prize'||k==='map')extra='<article>'+docs[ids[0]][1]+'</article>';
 return tag(state)+'<h1>'+names[k]+'</h1><p class="hint">'+desc+'</p>'+editor(k)+picture(k)+extra+ids.slice(k==='prize'||k==='map'?1:0).map(link).join('');
}
function render(){
 const route=location.hash.slice(1),k=Object.hasOwn(names,route)||Object.hasOwn(docs,route)?route:'home',q=search.value.trim().toLowerCase();
 const active=q?'book':rotationTopics.some(t=>t[0]===k)?'gravity':names[k]?k:'book';
 document.body.classList.remove('open');$('#crumb').textContent=q?'Search':names[active];
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active&&!q));
 if(q){
 const results=[...Object.keys(sections),...library].filter(id=>(docs[id]?docs[id][1].replace(/<[^>]*>/g,''):names[id]+' '+fields(id).join(' ')+(id==='gravity'?' '+rotationTopics.flat().join(' '):'')).toLowerCase().includes(q));
 main.innerHTML='<h2>'+results.length+' results</h2>'+(results.map(link).join('')||'Try “gravity”, “shielding” or “deadline”.');
 }else if(k==='notes'&&ownerView){
 main.innerHTML='<h1>My notes</h1>'+picture('notes')+'<p>'+(window.cloudStore?'Notes sync through your private workspace.':'Personal questions and ideas stay in this browser on this device.')+'</p><textarea aria-label="My notes"></textarea><p id="saved"></p><button id="export">Download notes</button>';
 const area=$('textarea'),key='aurelia.notes.v1';
 function save(read){try{if(read)area.value=(window.cloudStore||localStorage).getItem(key)||'';else{(window.cloudStore||localStorage).setItem(key,area.value);$('#saved').textContent=window.cloudStore?'See cloud status below':'Saved locally'}}catch{$('#saved').textContent='Local storage unavailable. Download a copy before leaving.'}}
 save(true);area.oninput=()=>save(false);$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([area.value],{type:'text/plain'}));a.download='Aurelia-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 }else if(docs[k])main.innerHTML='<article>'+docs[k][1]+'</article>';
 else if(k==='book')main.innerHTML='<h1>Library</h1>'+picture('book')+library.map(link).join('');
 else main.innerHTML=sections[k]?page(k):overview();
 if(!q&&Object.hasOwn(defaults,k))bindEditor(k);
 if(ownerView||notice){
  const banner=document.createElement('p');
  banner.style.cssText='padding:10px 14px;margin-bottom:14px;background:#fff1df;color:#673513;border-radius:8px';
  banner.setAttribute('role','status');
  banner.textContent=notice||'Owner preview · Drafts are private until published.';
  main.prepend(banner);notice='';
 }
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
loadEditions();