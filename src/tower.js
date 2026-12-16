'use strict';
// Each active floor owns a collision grid and a static draw batch. The lift
// replaces both, while inventory, health and the run clock stay with the player.
const lift=['lift',0,13.65,'Take the lift'];
const floors=[null,
 ['RECEPTION',['walk',0,0,'Cross the park'],['walk',0,13.4,'Reach the north lift']],
 ['FIRE DOORS',['gate',0,-5.55,'Hold door 1',5],['gate',0,3.45,'Hold door 2',7],lift],
 ['LAUNDRY',['jump',-3,-6,'Jump onto cart 1'],['jump',3,0,'Jump onto cart 2'],['jump',-2,6,'Jump onto cart 3'],lift],
 ['INFIRMARY',['rest',0,5,'Recover & resupply',30]],
 ['ROOM SERVICE',['take',-11,-5,'Collect battery A'],['drop',0,8,'Deliver battery A'],['take',11,-5,'Collect battery B'],['drop',0,8,'Deliver battery B'],lift],
 ['BALLROOM',['hunt',0,0,'Clear the ballroom',12],lift],
 ['BLACKOUT',['hold',11,-8,'Restore east power',4],['hold',-11,0,'Restore west power',4],['hold',11,8,'Restart the lift',4],lift],
 ['MAINTENANCE',['jump',5,-7,'Mount the scaffold'],['jump',0,-2,'Cross the vents'],['jump',-5,4,'Reach the controls'],['hold',5,9,'Vent the smoke',5],lift],
 ['QUARANTINE',['take',-9,-10,'Find the override'],['gate',0,-5.55,'Unlock quarantine',7],['take',9,0,'Find the keycard'],['gate',0,3.45,'Unlock isolation',8],lift],
 ['SKY LOUNGE',['rest',0,5,'Last chance to stock up',25]],
 ['PENTHOUSE',['hold',-10,6,'Power the transmitter',5],['hold',10,-6,'Align the antenna',5],['survive',0,0,'Survive lockdown',20],lift],
 ['ROOFTOP',['hold',-10,-6,'Call the helicopter',3],['survive',0,3,'Helicopter inbound',35],['board',0,1,'Board the helicopter']]
];
const Tower={
 level:1,index:0,y:0,vy:0,grounded:true,jump:false,elapsed:0,progress:0,doors:0,
 get task(){return floors[this.level][this.index+1]},
 get kind(){return this.task[0]},
 get rest(){return this.kind==='rest'},
 goal(){return this.task.slice(1,3)},
 get duration(){return this.task[4]||1},
 get fraction(){return this.kind==='hunt'?min(1,(kills-this.startKills)/this.duration):this.progress/this.duration},
 enter(level){
  this.level=level;this.index=this.y=this.vy=this.elapsed=this.progress=this.doors=0;
  this.grounded=true;this.jump=false;this.startKills=kills;
  foes=[];fx=[];Loadout.shots=[];Loadout.release();View.contact=0;
  x=0;z=-13.45;yaw=pitch=0;eyeY=1.58;spawnIn=2;hurt=0;
  this.build();Hotel.update(x,z);
  if(level===1){spawn(0,-1.28,-5.35);spawn(1,-5.45,1);spawn(2,2.6,1.6)}
  else if(!this.rest)for(let i=0;i<min(5,2+Math.floor(level/3));i++)spawn(i%3);
  if(level>1){fire=aim=false;Loadout.points+=8;hp=min(100,hp+12);sound(245,840,.55,.2)}
  say('F'+String(level).padStart(2,'0')+'   /   '+floors[level][0]+(level>1?'   +8 PT':''))
 },
 build(){
  Hotel.reset();entries.length=lights.length=0;
  for(let b of batches)b.i=0;
  seed=390+this.level;
  if(this.level===1){
   lobby();
   box(0,1.46,15.43,3.08,2.92,.13,black);
   for(let j of [-1,1]){
    box(j*.73,1.39,15.34,1.44,2.75,.075,iron);
    box(j*1.49,1.44,15.28,.04,2.8,.06,mint,0,0,.83)
   }
   box(0,2.96,15.31,1.36,.26,.08,white,0,0,-33)
  }
  else if(this.level===12)roof();
  else interior(this.level,this.doors);
  bake()
 },
 move(dt,u,v){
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
 get carry(){return this.kind==='drop'||(this.level===9&&this.kind==='gate')},
 wave(dt){
  if(this.rest||this.kind==='board')return;
  spawnIn-=dt;
  if(spawnIn>0)return;
  const n=this.level,finale=this.kind==='survive';
  spawnIn=finale?1.45:max(1.18,2.65-n*.12);
  const cap=min(32,7+2*n);
  for(let i=0;i<(finale?3:n>=6?2:1)&&foes.length<cap;i++)spawn(Math.floor(random()*min(5,2+Math.floor(n/2))))
 },
 recover(dt){
  this.progress+=dt;
  hp=min(100,hp+dt*7);
  if(this.progress>=this.duration){
   if(Shop.open)Shop.toggle();
   this.enter(this.level+1)
  }
 },
 advance(dt){
  this.elapsed+=dt;
  const [kind,X,Z,label,duration]=this.task;
  const near=hypot(x-X,z-Z)<1.55;
  if(this.rest){this.recover(dt);return}
  if(kind==='hunt'){if(kills-this.startKills<duration)return}
  else if(kind==='survive'){
   this.progress+=dt;
   if(this.level===12&&this.progress>25&&Math.floor(this.progress*5)!==Math.floor((this.progress-dt)*5))sound(71,38,.17,.085);
   if(this.progress<duration)return
  }else{
   if(!near)return;
   if(kind==='jump'&&(!this.grounded||this.y<.55||abs(x-X)>1.27||abs(z-Z)>1.04))return;
   if(kind==='gate'||kind==='hold'){
    this.progress+=dt;if(this.progress<duration)return;
    if(kind==='gate'){this.doors++;this.build();Hotel.update(x,z)}
   }
  }
  if(kind==='board')return finish(true);
  if(this.index+2===floors[this.level].length)return this.enter(this.level+1);
  this.index++;this.progress=0;this.startKills=kills;
  if(this.level===7||kind==='drop'){this.build();Hotel.update(x,z)}
  sound(460,880,.23,.12);say(kind==='gate'?'DOOR OPEN':this.task[3].toUpperCase())
 },
 draw(){
  const [kind,X,Z]=this.task;
  if(this.level===2||this.level===9){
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
  if(this.level===12&&(kind==='board'||kind==='survive'&&this.progress>23))
   helicopter(kind==='board'?1:(this.progress-23)/12);
  if(kind==='hunt'||kind==='survive'||kind==='rest')return;
  const h=kind==='jump'?.82:.035;
  const radius=kind==='jump'?1:1.54;
  for(let i=0;i<32;i++){
   const a=i*PI/16;
   box(X+radius*sin(a),h,Z+radius*cos(a),radius*.17,.028,.058,0x82cbad,a,0,1)
  }
  if(kind==='take'){
   box(X,.45,Z,.89,.71,.53,iron);
   for(let j of [-1,1])box(X+j*.31,.45,Z,.072,.76,.56,mint,0,0,1.1);
   box(X,.89,Z,.43,.12,.13,brass)
  }
  if(kind==='hold'&&this.level!==12){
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

function solid(X,Z,w,h,d,c,mat=0){
 box(X,h/2,Z,w,h,d,c,0,0,mat);Hotel.add(X,Z,w,d,h)
}
function crate(X,Z,w,d,h=.77,c=wood){
 solid(X,Z,w,h,d,c);
 for(let j of [-1,1]){
  box(X+j*w*.39,h/2,Z,.075,h+.015,d+.03,brass);
  box(X,h*.83,Z+j*d*.51,w,.056,.03,iron)
 }
}
function interior(n,doors){
 const safe=n===4||n===10,gate=n===2||n===9;
 const trim=safe?0x44736b:n===9?0x893721:n===6?brass:wood;
 const carpet=n===6||n===11?0x642328:n===3?0x4b6369:0x465040;
 box(0,-.16,0,33,.32,33,stone,0,0,-1);
 box(0,3.99,0,33,.19,33,stone,0,0,-2);
 for(let j of [-1,1]){
  solid(0,j*16,32,4,.25,stone,-2);
  solid(j*16,0,.25,4,32,stone,-2);
  for(let y of [.15,1.12,3.68]){
   box(0,y,j*15.83,32,.14,.09,trim);
   box(j*15.83,y,0,.09,.14,32,trim)
  }
  for(let v=-12;v<=12;v+=4){
   box(j*15.78,2.12,v,.16,2.58,2.67,black);
   box(j*15.68,2.12,v,.08,2.36,2.4,0x3f5964,0,0,n===7?.06:.39);
   for(let k of [-1,0,1])box(j*15.6,2.15,v+.65*k,.092,2.45,.05,iron);
   for(let k of [-1,1])box(j*15.56,1.94,v+1.33*k,.27,3.38,.46,carpet)
  }
 }
 for(let u of [-8,0,8])for(let v of [-8,0,8]){
  box(u,3.8,v,2.23,.22,.56,iron);
  const col=safe?0x84e2bc:n===7&&v/8+1>=Tower.index?orange:v?0xffb360:0xa6cbd1;
  box(u,3.665,v,2.08,.065,.39,col,0,0,1.3);
  lights.push([u,v,3.53,0])
 }
 for(let u of [-12,-4,4,12])box(u,3.71,0,.32,.33,32,trim);
 for(let j of [-1,1]){
  for(let u of [-11,0,11])entries.push([u,j*14.9]);
  for(let v of [-9,0,9])entries.push([j*14.5,v])
 }
 // A recessed lift at the far end of each wing.
 box(0,1.62,15.71,4.1,3.24,.25,black);
 for(let j of [-1,1]){
  box(j*.89,1.35,15.53,1.74,2.7,.12,iron);
  box(j*1.82,1.41,15.44,.089,2.82,.11,brass);
  box(j*1.99,1.7,15.46,.05,2.64,.1,mint,0,0,.83)
 }
 box(0,2.98,15.52,1.39,.35,.08,white,0,0,-33);
 if(gate){
  for(let i=0;i<2;i++){
   const v=-4+i*9;
   for(let j of [-1,1]){
    solid(j*8.95,v,14.1,4,.5,stone,-2);
    box(j*2,1.8,v,.21,3.6,.7,trim);
    box(j*2.33,1.42,v-.29,.32,.51,.17,black);
    box(j*2.33,1.42,v-.39,.21,.28,.04,i<doors?mint:orange,0,0,1.2);
    for(let k=0;k<5;k++)box(j*(3.5+k*2.65),1.72,v-.26,.07,3.5,.07,wood)
   }
   box(0,3.69,v,4.32,.6,.65,iron);
   if(i>=doors)Hotel.add(0,v,3.8,.24,4)
  }
  for(let j of [-1,1])for(let v of [-8,1,10])crate(j*6,v,2.2,1.13,1.4,iron)
 }else if(safe){
  for(let j of [-1,1]){
   solid(j*8.6,0,.29,4,26,stone,-2);
   for(let v=-10;v<=10;v+=5){
    crate(j*6.4,v,3.3,1.55,.59,trim);
    box(j*6.4,.71,v,3.27,.21,1.52,n===4?0xbab59c:0x824838);
    box(j*7.62,.9,v,.56,.18,1.31,0xd5ceb1)
   }
   box(j*3,1.3,5,1.43,2.6,1,iron);
   box(j*3,1.55,4.48,.85,.25,.04,mint,0,0,1);
   box(j*3,1.55,4.48,.25,.85,.05,mint,0,0,1);
   Hotel.add(j*3,5,1.43,1,2.6)
  }
  for(let v of [-8,0,8])box(0,.01,v,6,.019,7.95,carpet)
 }else if(n===3||n===8){
  for(const [kind,u,v] of floors[n].slice(1))if(kind==='jump'){
   crate(u,v,2.68,2.22,.78,n===3?0x58747a:iron);
   for(let k=-3;k<=3;k++)box(u+k*.35,.79,v,.16,.023,2.1,0xb97821)
  }
  for(let j of [-1,1])for(let v=-10;v<=10;v+=5){
   const u=j*(n===3?9:11);
   solid(u,v,2,2.21,3.4,iron);
   for(let k of [-1,1]){
    if(n===3){
     tube(u-j,1.14,v+k*.79,1.25,.21,1.25,0x858c91,PI/2,PI/2);
     tube(u-j*1.13,1.14,v+k*.79,.93,.13,.93,black,PI/2,PI/2)
    }else for(let r=0;r<9;r++)box(u-j*1.02,.26+r*.2,v+k*.79,.07,.1,1.46,black)
   }
  }
 }else if(n===5||n===7){
  // Open guest suites with alternating entrances onto the service corridor.
  for(let j of [-1,1]){
   const runs=n===5?[[-16,-6.4],[-3.6,3.8],[6.6,16]]:[[-16,-9.5],[-6.5,-1.5],[1.5,6.5],[9.5,16]];
   for(const [a,b] of runs)solid(j*5.8,(a+b)/2,.25,4,b-a,stone,-2);
   for(let v of [-12,1.9,10]){
    solid(j*10.9,v+1.85,10,4,.19,stone,-2);
    crate(j*8.5,v+1,3,1.22,.58,wood);
    box(j*8.5,.68,v+1,3,.23,1.22,0xafa893)
   }
   for(let v of [-8,0,8])box(j*5.61,2,v,.12,.31,.27,white,0,0,.85)
  }
  if(n===5)crate(0,8.92,3.3,.68,1.3,iron);
  if(n===5)for(let i=-1;i<=1;i++)box(i,1.05,8.55,.58,.14,.062,i<Math.floor(Tower.index/2)-1?mint:orange,0,0,.8)
 }else{
  for(let j of [-1,1])for(let v of [-9,0,9]){
   const u=j*(n===6?8:6);
   solid(u,v,.8,4,.8,stone,-2);
   for(let y of [.24,3.51])box(u,y,v,1.1,.43,1.1,brass);
   if(n===6){
    tube(u*.59,.78,v,2.52,.18,2.52,wood);tube(u*.59,.36,v,.44,.72,.44,brass);
    Hotel.add(u*.59,v,2.3,2.3,.87)
   }else{
    solid(u,v+2.45,6.4,3.96,.26,stone,-2);
    crate(u,v+1.45,3.8,1.23,.91,carpet)
   }
  }
  for(let v of [-10,0,10]){
   tube(0,3.47,v,.055,.97,.055,brass);
   for(let i=0;i<12;i++){
    let a=i*PI/6;oval(sin(a)*.83,2.97,cos(a)*.83,.11,.35,.11,0xffc980,0,0,1.4)
   }
  }
 }
}
function roof(){
 box(0,-.19,0,32,.38,32,iron,0,0,-1);
 for(let j of [-1,1]){
  solid(j*15.9,0,.26,.86,32,iron);solid(0,j*15.9,32,.86,.26,iron);
  for(let v=-14;v<=14;v+=4){
   box(j*15.85,1,v,.094,.3,.094,orange,0,0,2);
   box(v,1,j*15.85,.094,.3,.094,orange,0,0,2)
  }
  for(let v of [-10,9]){
   crate(j*9,v,3.4,2.2,1.45,iron);
   for(let i=-1;i<=1;i++)tube(j*9+i,1.51,v,.87,.15,.87,black)
  }
  for(let i of [-12,0,12])entries.push([j*14.6,i],[i,j*14.6]);
  box(j*1.12,.024,3,.47,.04,4.1,white,0,0,.44);
  for(let k=0;k<13;k++){
   const v=k*4.5-27,h=rand()*19+3,u=j*(26+rand()*7);
   for(let side of [0,1]){
    const X=side?u:v,Z=side?v:u;
    box(X,h/2-10,Z,4.38,h+10,4.38,0x161e26);
    for(let f=-2;f<h-10;f+=1.36)for(let w=-1;w<=1;w++)if(rand()>.56)
     box(X+(side?-2.21*j:w),f,Z+(side?w:-2.21*j),side?.06:.51,.61,side?.51:.06,0xffce96,0,0,.61)
   }
  }
 }
 box(0,.025,3,2.22,.04,.46,white,0,0,.44);
 for(let i=0;i<64;i++){
  const a=i*PI/32;
  box(4.62*sin(a),.02,3+4.62*cos(a),.48,.03,.21,white,a,0,.49);
  if(i%4===0)oval(5*sin(a),.1,3+5*cos(a),.16,.14,.16,0xff7b30,0,0,2)
 }
 solid(-10,-4.7,1.33,1.45,.74,iron);
 tube(-10,3,-4.7,.085,3.4,.085,brass);
 oval(-10,4.78,-4.7,.17,.17,.17,orange,0,0,2)
}
function helicopter(t){
 const u=1-t,Y=1.48+u*u*11,Z=3+u*19,X=3*u*sin(u*PI);
 oval(X,Y,Z,4.76,2.08,2.15,0x4f594c);
 oval(X-1.49,Y+.18,Z,1.76,1.37,2.05,0x23303a);
 box(X,Y-.15,Z-1,1.42,1.5,.17,black);
 box(X,Y-.17,Z-1.11,1.33,1.38,.053,0x201b17);
 for(let j of [-1,1]){
  box(X+j*.73,Y-.13,Z-1.12,.064,1.56,.08,0xda8d38);
  oval(X+j*1.23,Y+.24,Z-.87,.74,.68,.18,0x213443);
  box(X+j*1.23,Y+.25,Z-.975,.06,.68,.07,iron);
  tube(X+.31,Y+.9,Z+j*.51,.45,1.89,.45,iron,PI/2,PI/2)
 }
 box(X+3.26,Y+.4,Z-.245,.23,.39,.06,0xffab4a,0,0,.9);
 box(X+3.67,Y+.4,Z-.245,.23,.39,.06,0xffab4a,0,0,.9);
 box(X,Y-.91,Z-1.13,1.56,.12,.51,0x576265);
 oval(X-1.8,Y-.46,Z-.35,.26,.19,.25,white,0,0,2.8);
 box(X,Y+.52,Z-1.12,1.32,.08,.06,white,0,0,1.8);
 box(X+3.71,Y+.37,Z,4.91,.46,.48,iron,0,0);
 box(X+5.98,Y+.96,Z,.56,1.72,.22,iron);
 box(X+5.66,Y+.66,Z,1.14,.12,2.13,iron);
 tube(X,Y+1.23,Z,.19,.9,.19,0x686e72);
 for(let j of [-1,1]){
  box(X,Y-1.34,Z+j*.83,4.16,.13,.15,0x686e72);
  for(let k of [-1,1])box(X+k,Y-1.04,Z+j*.83,.1,.63,.115,iron);
  box(X,Y+1.69,Z,12.4,.075,.24,black,time*14+j*PI/4);
  oval(X,Y+.27,Z+j*1.09,.12,.14,.14,j>0?orange:mint,0,0,1.5)
 }
 box(X+6,Y+.92,Z-.22,.13,.1,1.89,black,0,time*23);
 oval(X+6,Y+1.87,Z,.16,.13,.16,orange,0,0,sin(time*8)>0?2:.2)
}
