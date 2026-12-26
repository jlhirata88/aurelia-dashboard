const fields=[
 ['width','Tube diameter (m)',4],['offset','Floor offset (m)',0],['shield','Shield (kg/m²)',200],
 ['shell','Shell (kg/m²)'],['yield','Shell yield (%)'],['extra','Other shipped equipment (kg)'],['reserve','Build reserve (%)'],['years','Operating years']
];
const rows=[
 ['Shell material','kg','stock'],['Shield material','kg','shieldMass'],['Hub, spokes, utilities and equipment','package',1],
 ['Engineering and testing','person-h'],['Earth fabrication','person-h'],['Orbital assembly','person-h'],['Robotic installation','machine-h'],
 ['Delivery to lunar orbit','kg','freight'],['Commissioning','package',1],
 ['Annual crew and support','person-h'],['Annual supplies','kg'],['Annual spares','kg'],['Annual resupply delivery','kg','cargo'],['Annual maintenance services','year',1]
];
const scenarios=['Optimistic','Baseline','Conservative'];
function calculate(v){
 const num=k=>v[k]==null||String(v[k]).trim()===''||!Number.isFinite(+v[k])||+v[k]<0?null:+v[k];
 const product=(...x)=>x.includes(null)?null:x.reduce((a,b)=>a*b,1);
 const sum=(...x)=>x.includes(null)?null:x.reduce((a,b)=>a+b,0);
 const w=num('width'),d=num('offset'),y=num('yield');
 const area=w>0&&d!==null&&d<=w/2&&w/2<250-d?4*Math.PI**2*(250-d)*w:null;
 const shell=product(area,num('shell')),shieldMass=product(area,num('shield'));
 const auto={stock:y>0&&y<=100?product(shell,100/y):null,shieldMass,freight:sum(shell,shieldMass,num('extra')),cargo:sum(num('q10'),num('q11'))};
 const qty=rows.map(([,unit,a],i)=>typeof a==='string'?auto[a]:a??num('q'+i));
 const amounts=qty.map((q,i)=>product(q,num('p'+i)));
 const build=sum(...amounts.slice(0,9)),annual=sum(...amounts.slice(9));
 const reserved=sum(build,product(build,num('reserve'),.01));
 return {area,shieldMass,shell,qty,amounts,build,annual,reserved,period:sum(reserved,product(annual,num('years')))};
}
if(typeof module!=='undefined') module.exports=calculate;
else {
const $=s=>document.querySelector(s);
let state={},scenario;
const fmt=x=>x==null?'Unknown':x.toLocaleString('en-US',{maximumFractionDigits:2});
const usd=x=>x==null?'Incomplete':'$'+fmt(x);
const input=(id,type='number')=>'<input aria-label="'+id+'" id="'+id+'" type="'+type+'" min="0" step="any">';
function load(i){
 scenario=scenarios[i];state=Object.fromEntries(fields.map(([k,l,x])=>[k,x??'']));
 try{Object.assign(state,JSON.parse((window.cloudStore||localStorage).getItem('aurelia.cost.'+scenario)||'{}'))}catch{}
 $('#cases').innerHTML=scenarios.map((s,j)=>'<button aria-pressed="'+(i===j)+'">'+s+'</button>').join('');
 document.querySelectorAll('#cases button').forEach((b,j)=>b.onclick=()=>load(j));
 $('#inputs').innerHTML=fields.map(([k,l])=>'<label>'+l+input(k)+'</label>').join('');
 $('tbody').innerHTML=rows.map(([l,u,a],j)=>'<tr><td>'+l+'</td><td id="qty'+j+'">'+(a?'':input('q'+j))+'</td><td>'+u+'</td><td>'+input('p'+j)+'</td><td id="amt'+j+'"></td><td>'+input('src'+j,'text')+'</td></tr>').join('');
 document.querySelectorAll('input').forEach(e=>{e.value=state[e.id]??'';e.oninput=()=>{state[e.id]=e.value;update()}});
 update(false);
}
function update(save=true){
 const c=calculate(state);
 $('#mass').textContent=c.area===null?'Check tube diameter and offset. Offset cannot exceed half the tube diameter.':'Both rings • '+fmt(c.area)+' m² envelope · '+fmt(c.shieldMass)+' kg shielding · '+fmt(c.shell)+' kg installed shell. Shell yield must exceed 0% and be at most 100%.';
 rows.forEach((r,i)=>{if(r[2])$('#qty'+i).textContent=fmt(c.qty[i]);$('#amt'+i).textContent=usd(c.amounts[i])});
 $('#summary').innerHTML='<b>'+scenario+' · '+c.amounts.filter(x=>x!==null).length+' of '+rows.length+' rows priced</b><p>Build before reserve · '+usd(c.build)+'</p><p>Build with reserve · '+usd(c.reserved)+'</p><p>Annual operations · '+usd(c.annual)+'</p><p>Build plus selected years · '+usd(c.period)+'</p><small>Undiscounted planning scenario. Excludes retirement and surface development. Source notes require review.</small>';
 if(!save)return;
 try{(window.cloudStore||localStorage).setItem('aurelia.cost.'+scenario,JSON.stringify(state));$('#status').textContent=window.cloudStore?'See cloud status below':'Saved in this browser'}catch{$('#status').textContent='Storage unavailable. Download before switching.'}
}
$('#download').onclick=()=>{const a=document.createElement('a');a.download=scenario+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({scenario,currency:'2026 USD',fields,rows,state,results:calculate(state)},null,2)]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
if(window.cloudReady)window.cloudReady.then(ok=>{if(ok)load(1)});else load(1);
}
