// Local metres, deck at y=0. Neutral stance, holding a 12 cm ball from above.
function makeHuman() {
  const body = new THREE.Group(), arm = new THREE.Group();
  body.add(arm);
  const V = (x,y,z) => new THREE.Vector3(x,y,z);
  const fabric = color => new THREE.MeshStandardMaterial({color, roughness:.74});
  const white=fabric(0xe6edf2), navy=fabric(0x192e48), sole=fabric(0x0e1722),
    trim=fabric(0x829bb1), gold=fabric(0xf6a23c), skin=fabric(0xad6846),
    hair=fabric(0x2c1f20), lips=fabric(0x77382c);
  const sphere = new THREE.SphereGeometry(1,20,14);
  function part(geometry,material,position,parent=body) {
    const m = new THREE.Mesh(geometry,material);
    parent.add(m);
    m.position.copy(position);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  function oval(center,w,h,d,material,parent) {
    const m = part(sphere,material,center,parent);
    m.scale.set(w,h,d);
    return m;
  }
  function tube(a,b,r,s,material,parent) {
    const axis=b.clone().sub(a);
    const m=part(new THREE.CylinderGeometry(s,r,axis.length(),20),material,a.clone().lerp(b,.5),parent);
    m.quaternion.setFromUnitVectors(V(0,1,0),axis.normalize());
    return m;
  }
  function band(a,b,f,g,r,material,parent) {
    tube(a.clone().lerp(b,f),a.clone().lerp(b,g),r,r,material,parent);
  }
  for (const sign of [-1,1]) {
    const hip=V(sign*.099,.916,0), knee=V(sign*.123,.513,.014), foot=V(sign*.15,.124,-.02);
    oval(V(foot.x,.028,.042),.084,.028,.15,sole);
    oval(V(foot.x,.065,.042),.081,.057,.146,navy);
    tube(foot.clone().setY(.064),foot.clone().setY(.182),.075,.071,navy);
    tube(foot,knee,.065,.08,white);
    band(foot,knee,.1,.24,.073,navy);
    band(foot,knee,.25,.29,.074,trim);
    tube(knee,hip,.081,.105,white);
    oval(knee,.083,.098,.082,navy);
    oval(V(knee.x,.51,.071),.068,.079,.046,trim);
    oval(V(sign*.192,.78,.009),.028,.089,.068,navy);
    band(knee,hip,.31,.34,.092,trim);
  }
  // Suit shell follows the hips, waist, rib cage and shoulders.
  const profile=[[0,.865],[.171,.865],[.204,.927],[.186,1.03],[.164,1.10],
    [.184,1.22],[.216,1.359],[.213,1.431],[.17,1.474],[.083,1.515],[0,1.515]];
  part(new THREE.LatheGeometry(profile.map(([x,y])=>new THREE.Vector2(x,y)),32),white,V(0,0,0)).scale.z=.63;
  tube(V(0,1,0),V(0,1.067,0),.197,.186,navy).scale.z=.666;
  part(new THREE.BoxGeometry(.086,.05,.025),trim,V(0,1.034,.129));
  tube(V(0,1.07,.117),V(0,1.487,.129),.009,.009,navy);
  part(new THREE.BoxGeometry(.106,.055,.018),navy,V(.092,1.364,.123));
  part(new THREE.BoxGeometry(.058,.009,.005),gold,V(.09,1.368,.134));
  oval(V(-.111,1.36,.117),.036,.036,.012,navy);
  oval(V(-.111,1.36,.128),.019,.019,.006,gold);
  tube(V(0,1.485,0),V(0,1.632,0),.073,.061,skin);
  tube(V(0,1.474,0),V(0,1.528,0),.118,.096,navy);
  tube(V(0,1.52,0),V(0,1.535,0),.101,.098,gold);
  const shoulder=V(.207,1.407,0);
  for(const right of [true,false]) {
    const parent=right?arm:body;
    const a=right?shoulder:V(-.207,1.407,0);
    const b=right?V(.437,1.303,.084):V(-.274,1.12,-.042);
    const c=right?V(.541,1.561,.17):V(-.265,.864,.064);
    oval(a,.09,.091,.095,navy,parent);
    tube(a,b,.084,.063,white,parent);
    band(a,b,.28,.4,.081,navy,parent);
    band(a,b,.4,.46,.079,gold,parent);
    oval(b,.067,.069,.068,navy,parent);
    tube(b,c,.068,.047,white,parent);
    band(b,c,.79,.98,.055,navy,parent);
    band(b,c,.84,.89,.056,trim,parent);
  }
  oval(V(-.261,.805,.075),.036,.082,.048,skin);
  oval(V(-.236,.818,.112),.017,.045,.018,skin);
  oval(V(.59,1.575,.178),.062,.025,.042,skin,arm).rotation.z=.31;
  for(let i=-1.5;i<2;i++)
    oval(V(.64,1.570,.18+i*.016),.037,.01,.009,skin,arm).rotation.z=-.08;
  oval(V(.594,1.559,.22),.034,.014,.014,skin,arm);
  // Slight turn toward the experiment.
  const head=new THREE.Group();
  body.add(head);
  head.position.set(0,1.67,.008);
  head.rotation.order='YXZ';
  head.rotation.y=.55;
  head.rotation.x=.13;
  oval(V(0,0,0),.092,.119,.101,skin,head);
  oval(V(0,-.041,.025),.078,.075,.078,skin,head);
  oval(V(0,.036,-.021),.097,.092,.094,hair,head);
  oval(V(-.015,.079,.031),.084,.043,.067,hair,head).rotation.z=.2;
  for(const side of [-1,1]){
    oval(V(side*.087,-.007,0),.017,.03,.018,skin,head);
    oval(V(side*.035,.004,.094),.011,.006,.005,hair,head);
    oval(V(side*.035,.021,.093),.021,.004,.005,hair,head).rotation.z=-side*.09;
  }
  oval(V(0,-.016,.099),.014,.024,.016,skin,head);
  oval(V(0,-.054,.102),.024,.003,.003,lips,head);
  // Rotate around the shoulder without moving the model's origin.
  arm.position.copy(shoulder);
  for(const child of arm.children) child.position.sub(shoulder);
  body.userData.release = t => {
    const u=Math.max(0,Math.min(1,t/.24));
    arm.rotation.z=.145*u*u*(3-2*u);
  };
  return body;
}
