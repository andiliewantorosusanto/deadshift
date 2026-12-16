// A transient, a short low thump and two quiet room reflections.
function reportSound(i){
 if(!ac)return;
 const now=ac.currentTime;
 function layer(start,len,hz,level,kind){
  const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
  src.buffer=noise;filter.type=kind;filter.frequency.setValueAtTime(hz,start);
  filter.frequency.exponentialRampToValueAtTime(hz*.24,start+len);
  gain.gain.setValueAtTime(level,start);
  gain.gain.exponentialRampToValueAtTime(.0001,start+len);
  src.connect(filter);filter.connect(gain);gain.connect(ac.destination);
  src.start(start,random()*.4);src.stop(start+len)
 }
 layer(now,.07,[7100,9600,11200][i],.31,'highpass');
 layer(now,[.32,.21,.18][i],[1350,1880,2540][i],.48,'lowpass');
 layer(now+.068,.32,2070,.068,'bandpass');
 layer(now+.134,.38,1210,.039,'lowpass');
 sound([135,159,194][i],34,.21,.28)
}
// Feedback runs on wall time, independent of the short world slowdown.
const Impact={
 age:10,chain:0,
 reset(){this.age=10;this.chain=0},
 pop(){
  this.chain=this.age<1.55?this.chain+1:1;
  this.age=0;slow=.057;
  sound(0,0,.071,.17,true);sound(91,28,.32,.39);
  sound(1420+min(6,this.chain)*107,540,.125,.14);
  sound(2370,1240,.19,.046);
 }
};
function burst(pos,n,c){
 for(let i=0;i<n&&fx.length<280;i++)fx.push({p:pos.slice(),v:[random()*7-3.5,random()*6-1,random()*7-3.5],life:.15+random()*.35,c})
}
function damage(e,d,source=Loadout.stats(slot)){
 if(e.dead)return;
 e.hp-=d;e.stun=source.id===0?.23:.115;
 if(e.hp<=0){e.dead=.001;kills++;Loadout.earn(!!e.ruptured,source);burst([e.x,1,e.z],9,0x831e0d)}
}
function loadMag(){
 if(!Loadout.swap&&slot!==3&&!reload&&ammo<Loadout.capacity[slot]&&Loadout.reserve[slot]){
  reload=1.22;sound(350,82,.19,.18)
 }
}
function shoot(){
 if(Loadout.swap||reload||(!ammo&&slot!==3))return;
 cool=Loadout.period[slot];View.age=0;View.sign*=-1;kick=1;
 if(slot===3){View.contact=.068;sound(0,0,.152,.055,true);sound(286,47,.16,.089);return}
 ammo--;
 if(slot===4)sound(1340,185,.17,.1);
 else if(slot===5){sound(460,54,.6,.28);sound(688,172,.49,.09)}
 else{reportSound(slot);sound(365,81,.048,.086)}
 const shot=makeShot();
 if(slot===1&&shot.mod&&Loadout.sequence===3)shot.power*=2;
 Loadout.shots.push(shot);
 if(!ammo)loadMag()
}
// Snapshot the game effect on release. An in-flight shot survives a shop visit.
function makeShot(){
 const ray=[sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)],origin=[x,eyeY,z];
 return {...Loadout.stats(slot),ray,origin,travel:0,limit:Hotel.limit(origin,ray,slot===3?2.13:48)}
}
function advanceShot(shot,dt){
 const {id,mod,origin,ray,travel,limit}=shot;
 const melee=id===3,end=melee?limit:min(limit,travel+dt*shot.speed);
 let target,weak,best=limit;
 for(const e of foes)if(!e.dead){
  const dx=e.x-origin[0],dz=e.z-origin[2];
  if(abs(dx*ray[2]-dz*ray[0])>1.3||hypot(dx,dz)>end+1.3)continue;
  const result=traceInfected(e,origin,ray,melee);
  if(result&&result.distance>=travel&&result.distance<=end&&result.distance<best){
   best=result.distance;target=e;weak=result.head
  }
 }
 shot.travel=end;
 if(!target)return end<limit;
 const e=target;hit=.2;critHit=weak;
 if(weak){
  const w=pose(e).weak;
  e.ruptured=true;crit++;damage(e,e.hp,shot);
  burst(w,28,orange);burst(w,13,white);burst(w,18,0x71160f);
  Impact.pop()
 }else{
  let amount=shot.power;
  if(id===5&&mod&&e.hp===types[e.t][1])amount*=2;
  if(id===0&&mod&&e.hp-amount<=types[e.t][1]*.25)amount=e.hp;
  if(id===4){e.chill=mod?2:.85;e.chillFactor=mod?.25:.65}
  damage(e,amount,shot);
  burst(origin.map((v,i)=>v+best*ray[i]),7,id===4?0x62ffe4:0x9d2411);
  sound(320,97,.1,.1)
 }
 return false
}
function step(dt){
 Impact.age+=dt;Loadout.recent-=dt;
 if(View.contact>0){
  View.contact=max(0,View.contact-dt);
  if(!View.contact&&slot===3&&!Loadout.swap)advanceShot(makeShot(),0)
 }
 Loadout.update(dt);
 const freeze=min(slow,dt);
 slow-=freeze;
 const worldDt=dt-.91*freeze;
 time+=dt;cool-=dt;hit-=dt;hurt-=dt;tipTime-=dt;kick=max(0,kick-dt*7);
 focus+=((aim&&!Loadout.swap&&slot!==3?1:0)-focus)*min(1,dt*14);
 yaw+=dt*2.2*((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0));
 pitch=clamp(pitch+dt*1.2*((keys.ArrowUp?1:0)-(keys.ArrowDown?1:0)),-1.29,1.29);
 let u=(keys.KeyD?1:0)-(keys.KeyA?1:0),v=(keys.KeyW?1:0)-(keys.KeyS?1:0),speed=(aim?2.7:keys.ShiftLeft?6.2:4.25)*dt/max(1,hypot(u,v));
 [x,z]=Hotel.move(x,z,(v*sin(yaw)+u*cos(yaw))*speed,(v*cos(yaw)-u*sin(yaw))*speed);
 Hotel.update(x,z);
 View.update(dt,!!(u||v));
 if(u||v)walk+=speed*2.6;
 eyeY=1.58+.026*sin(walk*2);
 if(reload&&!Loadout.swap){
  const before=reload;
  reload=max(0,reload-dt);
  if(before>.922&&reload<=.922)sound(440,102,.094,.21);
  if(before>.316&&reload<=.316){sound(164,68,.16,.28);sound(0,0,.09,.09,true)}
  if(before>.211&&reload<=.211)sound(240,777,.175,.09);
  if(!reload){
   const n=min(Loadout.reserve[slot],Loadout.capacity[slot]-ammo);
   ammo+=n;Loadout.reserve[slot]-=n;sound(120,530,.14,.15)
  }}
 Loadout.trigger(dt);
 if(Loadout.shots.length)Loadout.shots=Loadout.shots.filter(s=>advanceShot(s,worldDt));
 dt=worldDt;
 spawnIn-=dt;
 if(spawnIn<=0){
 spawnIn=[2.4,1.65,1.12,.85][phase];
 for(let j=0;j<=phase&&foes.length<38;j++)spawn(Math.floor(random()*min(phase+2,5)))
 }
 for(let e of foes){
 if(e.dead){e.dead+=dt;continue}
 let t=types[e.t],d=hypot(x-e.x,z-e.z)||.001;
 e.wait-=dt;e.stun=max(0,e.stun-dt);e.clock=(e.clock??e.step)+dt;
 const near=d<1.55&&Hotel.clear(e.x,e.z,x,z);
 const desired=near?atan2(x-e.x,z-e.z):Hotel.direction(e.x,e.z,x,z),delta=desired-(e.heading??desired);
 e.heading=(e.heading??desired)+atan2(sin(delta),cos(delta))*(1-Math.exp(-dt*6.8));
 if(e.pending&&e.wait<=.94){
  e.pending=false;
  if(near&&d<1.48&&hurt<=0&&!e.stun){
   hp-=t[8];hurt=.47;sound(90,29,.31,.34);if(hp<=0)return finish(false)
  }
 }
 if(near&&d<1.32&&e.wait<=0&&!e.stun){e.wait=1.22;e.pending=true}
 if(e.chill>0)e.chill=max(0,e.chill-dt);
 const walking=(!near||d>1.09)&&!e.stun&&!e.pending;
 e.motion=(e.motion??1)+(Number(walking)-(e.motion??1))*(1-Math.exp(-dt*12));
 if(walking){
  const stride=e.pace*(e.chill>0?e.chillFactor:1)*(1-.18*e.limp*sin(e.step));
  const move=min(near?d-1.06:1,dt*t[2]*stride);
  const [nx,nz]=Hotel.move(e.x,e.z,sin(desired)*move,cos(desired)*move,.24);
  e.step+=2*PI*hypot(nx-e.x,nz-e.z)/(t[3]*(.976+e.variation*.048));
  e.x=nx;e.z=nz
 }
 for(let o of foes)if(e!==o&&!o.dead){
 let dx=e.x-o.x,dz=e.z-o.z,r=dx*dx+dz*dz;
 if(r<.61&&r>.00001){let f=dt*4*(.79/Math.sqrt(r)-1);[e.x,e.z]=Hotel.move(e.x,e.z,dx*f,dz*f,.24)}
 }
 }
 foes=foes.filter(e=>e.dead<1.15);
 for(let f of fx){f.life-=dt;f.v[1]-=dt*10;for(let j=0;j<3;j++)f.p[j]+=dt*f.v[j]}
 fx=fx.filter(f=>f.life>0&&f.p[1]>0);
 if(hypot(x-pads[phase][0],z-pads[phase][1])<1.75){
 charge+=dt;
 if(charge>=[9,12,14,12][phase]){
 if(phase===3)return finish(true);
 phase++;charge=0;Loadout.points+=8;hp=min(100,hp+35);say('RELAY ONLINE   /   +8 PT   +35 HP');sound(245,840,.55,.2)
 }}
}
function resize(){
 W=innerWidth;H=innerHeight;
 let dpi=min(2,devicePixelRatio||1);
 ui.width=Math.round(W*dpi);ui.height=Math.round(H*dpi);h.setTransform(dpi,0,0,dpi,0,0);
 let quality=min(dpi,Math.sqrt(4200000/(W*H)))*scale;
 $('scene').width=Math.round(W*quality);$('scene').height=Math.round(H*quality);gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
}
onresize=resize;resize();
function render(preview=false){
 let [gx,gz]=pads[phase];F=H*(.873+.39*focus+.019*Math.exp(-Impact.age*19)*sin(Impact.age*53));instances=0;
 weatherTick();bindLights(prog);
 gl.clearColor(.048+storm*.18,.072+storm*.21,.089+storm*.24,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 gl.uniform3f(U('eye'),x,eyeY,z);gl.uniform3f(U('goal'),gx,.6,gz);gl.uniform4f(U('view'),sin(yaw),cos(yaw),sin(pitch),cos(pitch));gl.uniform2f(U('lens'),2*F/W,2*F/H);gl.uniform1f(U('shot'),slot===3?0:max(0,kick*3-2));
 for(let i=0;i<foes.length;i++){coords[2*i]=foes[i].x;coords[2*i+1]=foes[i].z}
 gl.uniform2fv(U('bodies[0]'),coords);gl.uniform1i(U('count'),foes.length);
 for(let b of batches){b.a.set(b.world);b.i=b.world.length}
 if(!preview)for(let i=0;i<32;i++){let a=i*PI/16;box(gx+1.72*sin(a),.033,gz+1.72*cos(a),.267,.032,.056,0x8ec4ae,a,0,.76)}
 for(let i=0;i<480;i++){
 let y=7-((i*1.79+time*8)%7);
 let rx=(i*3.731%15)-7.5+y*.085,rz=(i*8.4823%15)-7.5;
 box(rx,y,rz,.009,.14,.009,0x778991,1.57,.085,.3)
 }
 for(const s of Loadout.shots){
  if(s.travel<.6)continue;
  const p=s.origin.map((v,i)=>v+s.ray[i]*s.travel);
  oval(...p,.027,.027,.18,s.id===4?0x62ffe4:0xffbf72,atan2(s.ray[0],s.ray[2]),-Math.asin(s.ray[1]),1.8)
 }
 for(let f of fx){
  const bright=f.c===orange||f.c===white;
  let r=bright?.013:.032;
  oval(...f.p,r,r,bright?.135:.063,f.c,atan2(f.v[0],f.v[2]),-atan2(f.v[1],hypot(f.v[0],f.v[2])),bright?2.1:0)
 }
 drawLegs();draw();InfectedModel.draw();if(preview)return;gl.clear(gl.DEPTH_BUFFER_BIT);View.render();hud(gx,gz)
}
