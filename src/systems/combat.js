'use strict';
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
 if(!Loadout.swap&&slot!==3&&!reload&&ammo<weapons[slot].capacity&&Loadout.reserve[slot]){
  reload=1.22;sound(350,82,.19,.18)
 }
}
function shoot(){
 if(Loadout.swap||reload||(!ammo&&slot!==3))return;
 cool=weapons[slot].period;View.age=0;View.sign*=-1;kick=1;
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
  if(id===5&&mod&&e.hp===types[e.t].hp)amount*=2;
  if(id===0&&mod&&e.hp-amount<=types[e.t].hp*.25)amount=e.hp;
  if(id===4){e.chill=mod?2:.85;e.chillFactor=mod?.25:.65}
  damage(e,amount,shot);
  burst(origin.map((v,i)=>v+best*ray[i]),7,id===4?0x62ffe4:0x9d2411);
  sound(320,97,.1,.1)
 }
 return false
}
