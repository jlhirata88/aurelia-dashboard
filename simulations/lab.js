function flight(R){
 const w=Math.sqrt(9.81/R),r=R-1.5,T=Math.sqrt((R-.06)**2-r*r)/(r*w);
 function pos(t){
  const a=w*Math.min(T,t),c=Math.cos(a),s=Math.sin(a);
  return [r*(a*c-s),R-r*(c+a*s),.18];
 }
 const lag=t=>R*(w*t-Math.atan(w*t));
 return {w,T,pos,lag};
}
const $=s=>document.querySelector(s),TH=THREE,pi=Math.PI;
let mode=0,yaw=0,pitch=0,zoom=1,t=0,running=false,last=0;
function station(R){
 const f=flight(R),panel=document.createElement('article');
 panel.innerHTML='<div class="bar"><strong>'+2*R+' m diameter</strong><span>'+(30*f.w/pi).toFixed(2)+' rpm · 1 g</span></div><canvas></canvas><div class="bar"><em></em><span></span></div>';
 $('main').append(panel);
 const canvas=panel.querySelector('canvas'),renderer=new TH.WebGLRenderer({canvas,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const scene=new TH.Scene(),camera=new TH.PerspectiveCamera(39,1,.005,3000);
 scene.background=new TH.Color(0x061325);
 const deck=new TH.Group(),ring=new TH.Group();scene.add(deck,ring);
 scene.add(new TH.HemisphereLight(0xf4faff,0x648197,2.0));
 const sun=new TH.DirectionalLight(0xfff3df,2.3);sun.position.set(4,7,3);scene.add(sun);
 const rim=new TH.DirectionalLight(0x83ddff,2);rim.position.set(-4,2,-5);scene.add(rim);
 const V=(...a)=>new TH.Vector3(...a);
 const steel=0x38536c,pale=0xbbcbd4,lit=0x83efe9,orange=0xff7609;
 function mesh(parent,geo,color,p,glow=false){
  const mat=glow?new TH.MeshBasicMaterial({color}):new TH.MeshStandardMaterial({color,roughness:.65,metalness:.18});
  const m=new TH.Mesh(geo,mat);m.position.set(...p);parent.add(m);return m;
 }
 const box=(p,d,c,g=false,parent=deck)=>mesh(parent,new TH.BoxGeometry(...d),c,p,g);
 function line(points,color){
  const l=new TH.Line(new TH.BufferGeometry().setFromPoints(points.map(p=>V(...p))),new TH.LineBasicMaterial({color}));deck.add(l);return l;
 }
 const stars=[];for(let i=0;i<2200;i++)stars.push(V(Math.sin(i*231),Math.cos(i*433),Math.sin(i*47)).normalize().multiplyScalar(1300));
 scene.add(new TH.Points(new TH.BufferGeometry().setFromPoints(stars),new TH.PointsMaterial({size:1.4,sizeAttenuation:false,color:0xadcfe3})));
 // Curved deck, open on the camera side. Each bay is oriented along the local tangent.
 for(let i=-18;i<=18;i++){
  const bay=new TH.Group(),a=i/R;bay.position.set(R*Math.sin(a),R*(1-Math.cos(a)),0);bay.rotation.z=a;deck.add(bay);
  const tile=(x,y,z,w,h,d,c,g=false)=>box([x,y,z],[w,h,d],c,g,bay);
  for(let j=-2;j<=2;j++)tile(0,-.052,j,.993,.1,.992,0x536b80);
  for(const z of [-1.55,1.55])tile(0,.001,z,.98,.004,.032,lit,true);
  tile(0,.35,-2.5,1.005,.7,.16,steel);tile(0,2.67,-2.5,1,.86,.16,steel);
  tile(0,.73,-2.42,1,.06,.16,pale);tile(0,2.2,-2.42,.98,.035,.08,lit,true);
  if(i%3===1||i%3===-2){
   tile(0,1.5,-2.48,.18,3,.3,pale);tile(0,2.99,0,.18,.18,5,steel);
   tile(0,2.89,0,.06,.02,3,lit,true);
  }
 }
 const person=makeHuman();person.position.set(-.64,0,0);person.rotation.z=-.64/R;deck.add(person);
 const ball=mesh(deck,new TH.SphereGeometry(.06,40,24),orange,[0,1.5,.18]);
 ball.material.emissive.setHex(0x8b2600);
 const shadow=mesh(deck,new TH.CircleGeometry(.065,36),0x142333,[0,.004,.18],true);shadow.rotation.x=-pi/2;
 for(let i=-8;i<=5;i++)box([i*.05,.003,.31],[.002,.002,i%2?.038:.07],i===0?0xffffff:lit,true);
 for(let j=0;j<30;j++)box([0,.025+j*.05,.18],[.004,.026,.004],0xffffff,true);
 box([0,.005,.18],[.008,.002,.18],0xffffff,true);
 const path=line(Array.from({length:151},(_,i)=>f.pos(f.T*i/150)),0xffb649);
 const center=V(0,0,0);
 mesh(ring,new TH.TorusGeometry(R,3,16,180),pale,[0,0,0]);
 mesh(ring,new TH.TorusGeometry(R,1,10,160),lit,[0,0,2.9],true);
 for(let i=0;i<12;i++){
  const a=i*pi/6;
  box([0,0,0],[R*2,1.3,1.3],steel,false,ring).rotation.z=a;
  box([R*Math.cos(a),R*Math.sin(a),0],[9,6,8],steel,false,ring).rotation.z=a;
 }
 mesh(ring,new TH.CylinderGeometry(9,9,30,24),pale,[0,0,0]).rotation.x=pi/2;
 mesh(ring,new TH.SphereGeometry(R*.042,24,16),orange,[0,-R,5],true);
 let prev;
 canvas.onpointerdown=e=>{prev=e;canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>prev=null;
 canvas.onpointermove=e=>{if(!prev)return;yaw=Math.max(-1.3,Math.min(1.3,yaw-(e.clientX-prev.clientX)*.009));pitch=Math.max(-.08,Math.min(.92,pitch+(e.clientY-prev.clientY)*.008));prev=e;render()};
 canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.45,Math.min(2,zoom*Math.exp(e.deltaY*.001)));render()};
 return {f,render(){
  const W=canvas.clientWidth,H=canvas.clientHeight;
  if(canvas.width!==Math.floor(W*renderer.getPixelRatio())||canvas.height!==Math.floor(H*renderer.getPixelRatio()))renderer.setSize(W,H,false);
  camera.aspect=W/H;camera.updateProjectionMatrix();
  ring.visible=mode===2;deck.visible=!ring.visible;ring.rotation.z=f.w*t;
  const u=Math.min(t,f.T),p=f.pos(u);
  ball.position.set(...p);shadow.position.x=p[0];person.userData.release?.(u);
  path.visible=$('#trail').checked;path.geometry.setDrawRange(0,1+Math.floor(150*u/f.T));
  const aim=[V(-.32,.95,0),V(-.085,Math.max(.145,p[1]),.18),center][mode];
  const d=[3.45,.64,3.65*R][mode]*zoom*Math.max(1,.92/camera.aspect),angle=pitch+[.12,.34,.19][mode];
  camera.position.copy(aim).add(V(Math.sin(yaw)*Math.cos(angle),Math.sin(angle),Math.cos(yaw)*Math.cos(angle)).multiplyScalar(d));camera.lookAt(aim);
  panel.querySelector('em').textContent=mode===2?(f.w*t*180/pi).toFixed(1)+'° rotated':(f.lag(u)*100).toFixed(1)+' cm behind';
  panel.querySelector('.bar:last-child span').textContent=mode===2?(2*pi/f.w).toFixed(2)+' s / turn':(u>=f.T?'Contact ':'Impact at ')+f.T.toFixed(3)+' s';
  renderer.render(scene,camera);
 }};
}
if(!document.createElement("canvas").getContext("webgl2")&&!document.createElement("canvas").getContext("webgl")){document.querySelector("main").innerHTML="<p>3D requires WebGL. Open this file in a WebGL-enabled browser or use the <a href=drop.html>2D experiment</a>.</p>";throw Error("WebGL unavailable")}
const labs=[station(100),station(250)],slider=$('#time'),play=$('#play');
function end(){return mode===2?2*pi/labs[1].f.w:labs[0].f.T}
function render(){
 labs.forEach(l=>l.render());slider.value=t/end();$('output').textContent=t.toFixed(3)+' s';
 play.textContent=running?'Ⅱ Pause':t>=end()?'↻ Replay':t?'▶ Resume':mode===2?'▶ Spin both':'▶ Drop both';
 $('#result').textContent=mode===2?'Rings are framed separately to fit. The orange marker follows the test bay. Time runs at 1× in this view.':'At contact the ball lands '+labs.map(l=>(100*l.f.lag(l.f.T)).toFixed(1)+' cm').join(' versus ')+' behind the mark. Switch to Landing for a closer look.';
}
function loop(now){if(!running)return;t=Math.min(end(),t+Math.max(0,now-last)*.001*(mode===2?1:+$('#rate').value));last=now;if(t>=end())running=false;render();if(running)requestAnimationFrame(loop)}
play.onclick=()=>{if(t>=end())t=0;running=!running;last=performance.now();render();if(running)requestAnimationFrame(loop)};
slider.oninput=()=>{running=false;t=+slider.value*end();render()};
$('#rewind').onclick=()=>{running=false;t=0;render()};
$('#trail').onchange=render;
$('#reset').onclick=()=>{yaw=pitch=0;zoom=1;render()};
const tabs=[...document.querySelectorAll('nav button')].slice(0,3);
tabs.forEach((btn,i)=>btn.onclick=()=>{if((mode===2)!==(i===2)){running=false;t=0}mode=i;tabs.forEach(b=>b.classList.toggle('active',b===btn));$('#rate').disabled=$('#trail').disabled=i===2;$('#reset').click()});
window.onresize=render;render();
