'use strict';
// Storeys share a sealed landing. World travel is 46 m forward and 4 m up
// per storey. Only the local render and collision grid are replaced.
const Tower={
 level:1,index:0,y:0,vy:0,grounded:true,jump:false,elapsed:0,progress:0,doors:0,
 get floor(){return floors[this.level]},
 get layout(){return this.floor.layout},
 get task(){return this.floor.tasks[this.index]},
 get kind(){return this.task[0]},
 get shelter(){return this.floor.tasks[0][0]==='rest'},
 get safe(){return this.shelter||this.sealed||z< -16.6},
 get distance(){return (this.level-1)*46+z},
 get altitude(){return (this.level-1)*4+this.y},
 get rest(){return this.kind==='rest'},
 goal(){return this.task.slice(1,3)},
 get duration(){return this.task[4]||1},
 get fraction(){return this.kind==='hunt'?min(1,(kills-this.startKills)/this.duration):this.progress/this.duration},
 enter(level,through=false){
  this.sealed=false;this.arrived=!through;
  this.pool=types.map((type,i)=>type.firstFloor<=level?i:-1).filter(i=>i>=0);
  this.level=level;this.index=this.y=this.vy=this.elapsed=this.progress=this.doors=0;
  this.grounded=true;this.jump=false;this.startKills=kills;
  foes=[];fx=[];Loadout.shots=[];Loadout.release();View.contact=0;
  if(through){
   z-=46;eyeY-=4;
  }else{x=0;z=-13.45;yaw=pitch=0;eyeY=1.58}
  spawnIn=2;hurt=0;
  this.build();Hotel.update(x,clamp(z,-15.45,15.45));
  if(!this.shelter)for(let i=0;i<min(5,2+Math.floor(level/3));i++)spawn(this.pool[(this.pool.length-1+i)%this.pool.length]);
  say('F'+String(level).padStart(2,'0')+'   /   '+this.floor.title)
 },
 build(){
  Hotel.reset();entries.length=lights.length=0;
  for(let b of batches)b.i=0;
  seed=390+this.level;
  layouts[this.layout].build(this.layout,this.doors);
  passage();breaches();bake()
 },
 move(dt,u,v){
  // Stairs use the slope under the treads, avoiding camera jolts.
  if(z>15.55||z< -15.55||z+v>15.55||z+v< -15.55){
   const north=z>0;
   const open=north?this.kind==='stairs':this.level>1&&!this.arrived;
   if(open&&(abs(x+u)<1.12||abs(z)>15.55)){
    x=clamp(x+u,-1.11,1.11);
    z=clamp(z+v,this.sealed?25.86:(north?15:-21.22),north?28:-15);
    this.y=north?clamp((z-15.8)*.5,0,4):0;
    this.grounded=true;this.vy=0;this.jump=false;
    if(z>=25.86&&!this.sealed){
     this.sealed=true;fire=aim=false;Loadout.release();
     say('SAFE LANDING   /   B  ARMORY');sound(198,65,.25,.16)
    }
    if(!north&&z>=-15.55)this.arrived=true;
    if(z>=27)this.enter(this.level+1,true);
    return
   }
   if(abs(z+v)>15.55)v=0
  }
  if(this.jump&&this.grounded){this.vy=6.15;this.grounded=false;sound(105,57,.09,.045)}
  this.jump=false;
  this.vy-=17*dt;
  this.y=max(0,this.y+this.vy*dt);
  const floor=Hotel.floorAt(x,z);
  if(this.y<=floor&&this.vy<=0){this.y=floor;this.vy=0}
  const pace=this.carry?.84:1;
  [x,z]=Hotel.move(x,z,u*pace,v*pace,.28,this.y);
  this.grounded=this.y===Hotel.floorAt(x,z)&&this.vy<=0
 },
 get carry(){return this.kind==='drop'||(this.layout==='quarantine'&&this.kind==='gate')},
 wave(dt){
  if(this.safe||abs(z)>15.5||this.kind==='board')return;
  spawnIn-=dt;
  if(spawnIn>0)return;
  const n=this.level,finale=this.kind==='survive';
  spawnIn=finale?1.45:max(1.18,2.65-n*.12);
  const cap=min(32,7+2*n);
  for(let i=0;i<(finale?3:n>=6?2:1)&&foes.length<cap;i++)spawn(this.pool[Math.floor(random()*this.pool.length)])
 },
 recover(dt){
  this.progress+=dt;
  hp=min(100,hp+dt*7);
  if(this.progress>=this.duration)this.endRecovery()
 },
 endRecovery(){
  if(!this.rest)return;
  if(Shop.open)Shop.toggle();
  this.index++;this.progress=0;say('RECOVERY OVER   /   CLIMB THE STAIRS')
 },
 advance(dt){
  this.elapsed+=dt;
  const [kind,X,Z,label,duration]=this.task;
  const near=hypot(x-X,z-Z)<1.55;
  if(this.rest){this.recover(dt);return}
  if(kind==='stairs')return;
  if(kind==='hunt'){if(kills-this.startKills<duration)return}
  else if(kind==='survive'){
   this.progress+=dt;
   if(this.layout==='roof'&&this.progress>this.duration-10&&Math.floor(this.progress*5)!==Math.floor((this.progress-dt)*5))sound(71,38,.17,.085);
   if(this.progress<duration)return
  }else{
   if(!near)return;
   if(kind==='jump'&&(!this.grounded||this.y<.55||abs(x-X)>1.27||abs(z-Z)>1.04))return;
   if(kind==='gate'||kind==='hold'){
    this.progress+=dt;if(this.progress<duration)return;
    if(kind==='gate'){this.doors++;this.build();Hotel.update(x,clamp(z,-15.45,15.45))}
   }
  }
  if(kind==='board')return finish(true);

  this.index++;this.progress=0;this.startKills=kills;
  if(this.layout==='blackout'||kind==='drop'){this.build();Hotel.update(x,clamp(z,-15.45,15.45))}
  sound(460,880,.23,.12);say(kind==='gate'?'DOOR OPEN':this.task[3].toUpperCase())
 },
 draw(){
  fireDoors();
  const [kind,X,Z]=this.task;
  if(this.layout==='gates'||this.layout==='quarantine'){
   for(let i=this.doors;i<2;i++){
    const slide=kind==='gate'&&this.doors===i?clamp((this.fraction-.84)/.16,0,1):0;
    for(let j of [-1,1]){
     const u=j*(.95+slide*1.9),v=i*9-4;
     box(u,1.8,v,1.9,3.6,.24,iron);
     for(let k=0;k<9;k++)box(u,.26+k*.39,v-.14,1.82,.06,.07,black);
     box(u-j*.83,1.8,v-.18,.054,3.44,.06,orange,0,0,1)
    }
   }
  }
  if(this.layout==='roof'&&(kind==='board'||kind==='survive'&&this.progress>this.duration-12))
   helicopter(kind==='board'?1:(this.progress-this.duration+12)/12);
  if(['hunt','survive','rest','jump','stairs'].includes(kind))return;
  const h=.035;
  const radius=1.54;
  for(let i=0;i<32;i++){
   const a=i*PI/16;
   box(X+radius*sin(a),h,Z+radius*cos(a),radius*.17,.028,.058,0x82cbad,a,0,1)
  }
  if(kind==='take'){
   box(X,.45,Z,.89,.71,.53,iron);
   for(let j of [-1,1])box(X+j*.31,.45,Z,.072,.76,.56,mint,0,0,1.1);
   box(X,.89,Z,.43,.12,.13,brass)
  }
  if(kind==='hold'&&this.layout!=='roof'){
   box(X,.65,Z+.91,.92,1.3,.32,iron);
   box(X,1.06,Z+.73,.69,.28,.07,black);
   for(let i=0;i<6;i++)box(X-.27+i*.108,1.06,Z+.68,.073,.16,.045,this.fraction*6>=i?mint:orange,0,0,1.4)
  }
  if(this.carry){
   const u=x+.31*sin(yaw)-.31*cos(yaw),v=z+.31*cos(yaw)+.31*sin(yaw);
   box(u,eyeY-.27,v,.19,.19,.2,iron,yaw);
   box(u,eyeY-.174,v,.04,.01,.19,mint,yaw,0,1)
  }
 }
};
