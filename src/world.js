const iron=0x30393b,rust=0x753d29,black=0x15191d,white=0xffe9b4,orange=0xff4b0c,mint=0x47ffda;
const pads=[[0,0],[13.45,0],[-13.45,0],[0,-13.45]],names=['COURTYARD','ROOM 105','ROOM 111','RECEPTION'];
const box=(...a)=>part(0,...a),oval=(...a)=>part(1,...a),tube=(...a)=>part(2,...a);
let flashlight=true,storm=0,voltage=1;
const entries=[],lights=[],wood=0x503528,brass=0x947043,stone=0x887d69;
let seed=723;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
box(0,-.12,0,33,.24,33,stone,0,0,-1);
for(let wing=0;wing<4;wing++){
 const a=wing*PI/2,c=Math.round(cos(a)),s=Math.round(sin(a));
 const world=(u,v)=>[c*u+s*v,c*v-s*u];
 function block(u,y,v,w,h,d,col,mat=0,solid=false,turn=0){
  const [X,Z]=world(u,v);
  box(X,y,Z,w,h,d,col,a+turn,0,mat);
  if(solid)Hotel.add(X,Z,c?w:d,c?d:w,y+h/2)
 }
 function wall(u,v,w,d){
  block(u,1.63,v,w,3.26,d,stone,-2,true);
  for(const [y,h] of [[.1,.2],[1.04,.085],[3.1,.16]])block(u,y,v,w+.056,h,d+.056,wood)
 }
 wall(0,16.14,32.5,.28);
 block(13.34,1.62,13.34,5.32,3.24,5.32,black,0,true);
 for(let side of [-1,1]){
  wall(side*10.52,13.5,.22,5);
  wall(side*3.5,13.5,.18,5);
  if(side===1)block(side*10.5,1.6,10.5,1,3.2,1,stone,-2,true);
 }
 block(0,3.29,12,22,.31,8.25,stone,-2);
 block(0,3.24,8,22,.5,.34,wood);
 for(let u of [-7,0,7]){
  let num=wing*3+u/7+2;
  const lobby=num===8,relay=[5,11,8].includes(num);
  const gap=lobby?1.85:relay?1.27:.95;
  for(let side of [-1,1]){
   wall(u+side*(3.5+gap)/2,11,3.5-gap,.21);
   block(u+side*gap,1.22,11,.14,2.44,.39,wood);
   block(u+side*(gap+.085),1.21,10.845,.035,2.42,.04,brass);
  }
  block(u,2.84,11,2*gap,.83,.21,stone,-2);
  block(u,2.43,11,2*gap+.28,.14,.38,wood);
  block(u,2.76,10.866,lobby?2.64:1.09,.32,.06,brass,-20-num);
  // Wall sconces
  let lamp=u+2.43;
  block(lamp,2.14,10.78,.27,.56,.23,black);
  block(lamp,2.14,10.64,.155,.35,.085,0xffbc73,u===-7?.06:2);
  for(let y of [1.98,2.29])block(lamp,y,10.634,.22,.035,.14,brass);
  if(u!==-7)lights.push([...world(lamp,10.56),2.14,0]);
  entries.push(world(u,14.96));
  if(lobby){
   block(u,1.4,15.81,3.7,2.8,.28,wood);
   for(let i=-1;i<=1;i++)block(i*1.14,1.42,15.64,1.02,2.42,.08,black);
   block(u,2.84,15.6,1.4,.34,.08,white,-33);
  }else{
   block(u,1.77,15.8,2.62,1.52,.12,wood);
   block(u,1.77,15.71,2.45,1.37,.08,0x566776,.19);
   for(let i of [-1,0,1])block(u+i*.65,1.77,15.65,.045,1.4,.05,black);
   for(let j of [-1,1])for(let i=0;i<6;i++)
    block(u+j*(1+i*.096),1.61,15.58+sin(i*2)*.06,.12,2.61,.125,i%2?0x493024:0x361e1d);
  }
  for(let j of [-1,1]){
   let p=u+j*2.57;
   if(relay&&j===1||lobby){
    block(p,.52,13.95,1.38,1.04,2.82,wood,0,true);
    block(p,1.07,13.95,1.48,.09,2.91,stone);
    for(let k=-2;k<3;k++)block(p-j*.702,.52,13.95+k*.52,.05,.86,.48,0x311f17);
    for(let k=0;k<5;k++)block(p+rand()*.5,1.13+k*.012,13.32+rand(),.31,.01,.41,0xb6ae99,0,false,rand());
   }else{
    block(p,.32,14.14,1.45,.64,2.45,wood,0,true);
    block(p,.87,15.32,1.55,1.39,.11,wood);
    block(p,.74,14.05,1.48,.35,2.42,0xad9f83);
    block(p,.935,13.67,1.54,.19,1.73,num%2?0x643b33:0x4f5447);
    block(p,.995,14.9,.96,.18,.5,0xc2b7a2,0,false,.13*j);
    for(let i=0;i<6;i++)block(p,.55+i*.11,13.28,1.466,.021,.57,0x32241f);
   }
  }
  // Covered walk and stone columns
  let col=u-3.5;
  block(col,1.59,8.06,.44,3.18,.47,stone,-2,true);
  for(let y of [.19,2.96])block(col,y,8.06,.64,.37,.64,wood);
  // Abandoned upper floors
  block(u,8.28,8.38,7,9.68,.46,stone,-2);
  for(let floor=0;floor<3;floor++){
   let y=4.93+floor*3.17;
   block(u,y+1.6,8.04,7,.22,.56,wood);
   block(u,y-1.38,7.79,7,.19,1.31,stone);
   block(u,y-.37,7.18,7,.065,.065,black);
   for(let i=0;i<22;i++)block(u-3.5+i*.318,y-.92,7.18,.033,1.08,.036,black);
   for(let p of [u-1.69,u+1.69]){
    block(p,y,8.09,2.22,2.69,.19,wood);
    let lit=rand()<.19;
    block(p,y,7.964,1.95,2.45,.07,lit?0xe8a45c:0x30414a,lit?.37+rand()*.37:.18);
    for(let i of [-1,1])block(p+i*.86,y,7.9,.26,2.48,.09,0x362820);
    block(p,y,7.88,.055,2.48,.06,black);
    block(p,y+.63,7.88,1.97,.063,.06,black);
   }
  }
 }
 if(wing===0||wing===2){
  block(0,4.49,7.05,6.85,1.07,.22,black);
  block(0,4.49,6.92,6.53,.91,.053,white,-20);
  for(let y of [3.98,5])block(0,y,6.9,6.81,.043,.07,brass);
 }
}
// Four overgrown beds leave intersecting paths through the open park.
for(let i of [-1,1])for(let j of [-1,1]){
 let X=i*4.49,Z=j*4.49;
 box(X,.09,Z,4.35,.18,4.35,0x393722);
 Hotel.add(X,Z,4.35,4.35,.24);
 for(let k of [-1,1]){
  box(X+2.13*k,.125,Z,.12,.25,4.35,stone);
  box(X,.125,Z+2.13*k,4.35,.25,.12,stone)
 }
 for(let k=0;k<320;k++){
  let u=X+rand()*4-2,v=Z+rand()*4-2,h=.12+rand()**3*.65;
  box(u,.18+h*.38,v,.025+rand()*.039,h,.028,k%3?0x51532a:0x867348,rand()*6,rand()*1.45-.725)
 }
 // Forked, bare limbs
 function branch(x,y,z,r,length,az,tilt,n){
  let b=sin(tilt)*length,u=b*sin(az),v=b*cos(az),h=cos(tilt)*length;
  tube(x+u/2,y+h/2,z+v/2,r,length+r*.21,r*.89,0x392d23,az,tilt);
  if(n)for(let k of [-1,1])branch(x+u,y+h,z+v,r*.64,length*(.62+rand()*.26),az+k*(.4+rand()*1.48),clamp(tilt+k*.55+rand()*.35,-.5,1.98),n-1)
 }
 Hotel.add(X,Z,.43,.43,2.5);
 branch(X,0,Z,.48,2.13+rand()*.68,rand()*6,.15,5);
 for(let k=0;k<4;k++)branch(X,1.25+rand()*1.14,Z,.18,1.54,k*1.56,.8+rand()*.32,3);
 let u=i*2.72,v=j*5.94;
 tube(u,1.47,v,.084,2.94,.084,black);
 tube(u,.36,v,.22,.72,.22,black);
 tube(u,2.87,v,.48,.1,.48,black);
 tube(u,3.42,v,.58,.12,.58,black);
 box(u,3.13,v,.28,.46,.28,0xffc784,i===j?1.8:.02);
 if(i===j)lights.push([u,v,3.13,1]);
 for(let k of [-1,1]){
  box(u+.16*k,3.13,v,.028,.5,.35,black);
  box(i*6.83,.31,Z+k*.78,.49,.61,.1,black);
 }
 for(let k=0;k<4;k++){
  box(i*(6.65+k*.134),.59,Z,.12,.078,2.14,wood);
  box(i*6.61,.72+k*.118,Z,.077,.1,2.14,wood)
 }
 Hotel.add(i*6.83,Z,.55,2.14,1.13)
}
for(let i=0;i<220;i++){
 const X=rand()*21-10.5,Z=rand()*21-10.5;
 box(X,.005+rand()*.006,Z,.06+rand()*.21,.005,.04+rand()*.23,i%6?0x49392b:0x9f9070,rand()*PI)
}
for(let [X,Z] of pads)for(let i=0;i<24;i++){
 let a=i*PI/12;box(X+1.72*sin(a),.014,Z+1.72*cos(a),.38,.015,.066,brass,a)
}
for(let b of batches){b.world=b.a.slice(0,b.i);b.i=0}
// Name, health, pace, height, face index, uniform, build, sleeve tint, damage.
const types=[
 ['HUSK',90,1.18,1,0,0,1,0x747e80,9],
 ['FERAL',70,2.35,.94,1,1,.89,0x572c31,7],
 ['WARDEN',185,.86,1.07,3,2,1.14,0x293541,18],
 ['BLOAT',145,1.1,1.035,2,3,1.36,0x6b6045,13],
 ['REAPER',125,1.85,1.025,0,1,.94,0x352523,12]
];
let x,z,yaw,pitch,hp,time,phase,charge,spawnIn,foes,fx,kills,crit,xp,tier,ammo,cool,reload,hit,hurt,kick,walk,focus,tip,tipTime,playing=false,debug=false,keys={},fire=false,aim=false,ac,noise,scale=1,W,H,F,eyeY,frames=0,fps=60,stamp=0,slow=0,critHit=false;
function sound(f,end,d,v,rough=false){
 if(!ac)return;let a=rough?ac.createBufferSource():ac.createOscillator(),g=ac.createGain();
 if(rough)a.buffer=noise;else{a.type='triangle';a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(end,ac.currentTime+d)}
 g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);a.connect(g);g.connect(ac.destination);a.start();a.stop(ac.currentTime+d)
}
function say(t){tip=t;tipTime=2}
function spawn(t,X,Z){
 if(X==null){const choices=entries.filter(([u,v])=>hypot(u-x,v-z)>7);[X,Z]=choices[Math.floor(random()*choices.length)];X+=rand()*.6-.3;Z+=rand()*.52-.26}
 const variation=random(),skin=t===0&&variation<.32?3:types[t][4];
 foes.push({t,x:X,z:Z,hp:types[t][1],step:random()*6,wait:0,stun:0,dead:0,
  skin,variation,limp:random()<.5?-1:1,pace:.88+random()*.22})
}
function reset(){
 View.reset();flashlight=true;
 x=0;z=-13.45;yaw=pitch=time=phase=charge=kills=crit=xp=tier=cool=reload=hit=hurt=kick=walk=focus=slow=0;
 hp=100;Impact.reset();spawnIn=2;foes=[];fx=[];eyeY=1.58;
 spawn(0,-1.28,-5.35);spawn(1,-5.45,1);spawn(2,2.6,1.6);say('STAND INSIDE THE GREEN RING')
}
