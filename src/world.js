const iron=0x30393b,rust=0x753d29,black=0x15191d,white=0xffe9b4,orange=0xff4b0c,mint=0x47ffda;
const pads=[[0,1],[8,9],[-8,7],[0,-10]],names=['INTAKE','FURNACE','CONDENSER','EXTRACTION'];
const box=(...a)=>part(0,...a),oval=(...a)=>part(1,...a),tube=(...a)=>part(2,...a);
box(0,-.12,0,80,.24,80,0x41494a,0,0,-1);
for(let s of [-1,1]){
 box(0,3,s*14,30,9,1,iron,0,0,-2);
 box(s*14,3,0,1,9,30,0x414749,0,0,-2);
 for(let i=-12;i<=12;i+=2){
 box(i,3,s*13.45,.18,6,.18,black);box(s*13.45,3,i,.18,6,.18,black);
 box(i,4.7,s*13.43,1.65,.68,.06,i%6?0x182326:0xdeb27e,0,0,i%6?0:1);
 let t=9+random()*8;
 tube(i*1.6,t/2,s*20,1.6,t,1.6,iron);
 for(let j=0;j<3;j++)tube(i*1.6,t-1-j*2,s*20,1.62,1,1.62,rust);
 oval(i*1.6,t,s*20,.2,.22,.2,orange,0,0,3);
 box(s*18,t*.28,i,6,t*.56,4,iron)
 }
 for(let j=0;j<3;j++){
 tube(s*12.95,3.5+j*.55,0,.42,28,.42,j===1?rust:iron,0,PI/2);
 tube(0,6+j*.45,s*13,.35,28,.35,rust,PI/2,PI/2)
 }
 for(let z of [-10,0,10]){
 box(s*13,2,z,.65,4,2.5,black);
 box(s*12.6,2,z,.14,2.6,1.8,rust);
 for(let i=-5;i<=5;i++)box(s*12.5,2+i*.22,z,.1,.08,1.8,iron);
 box(s*12.45,3.6,z,.15,.18,1.5,orange,0,0,3);
 for(let j of [-1,1]){
 tube(s*12.8,2,z+j*1.5,.55,5,.55,rust);
 for(let y of [1,2.8,4])tube(s*12.8,y,z+j*1.5,.64,.16,.64,iron)}
 }
 for(let x of [-8,0,8]){
 box(x,1.9,s*13.24,4.8,3.8,.35,black);
 for(let j=0;j<18;j++)box(x,.16+j*.19,s*13,4.3,.165,.16,iron);
 for(let j of [-1,1])box(x+j*2.28,1.76,s*13,.13,3.52,.18,0xe79037);
 box(x,3.65,s*12.95,2,.13,.1,white,0,0,2)
 }
}
for(let j of [-1,1]){
 for(let s of [-1,1]){
 let X=10.9*s,Z=11.8*j;
 tube(X,4,Z,.16,8,.16,black);
 box(X,7.63,Z,1.76,1.04,.15,black);
 for(let k=-1;k<=1;k++)for(let l of [0,1])box(X+k*.54,7.4+l*.46,Z-j*.1,.434,.34,.087,0xc4ebff,0,0,1.6);
 for(let i=0;i<6;i++){
 let Y=i*.55+.12;
 box(X+s*1.52,Y,Z,.72,.12,1.4,0x582f22);
 }
 }
}
for(let [x,z] of pads){
 tube(x,.018,z,5,.036,5,black);tube(x,.04,z,4.7,.02,4.7,iron);
 for(let i=0;i<24;i++){let a=i*PI/12;box(x+2.41*sin(a),.05,z+2.41*cos(a),.47,.025,.12,0x705b35,a)}
}
for(let i=0;i<100;i++)oval(random()*24-12,.013,random()*24-12,.05+random()*.25,.023,.08+random()*.19,0x222729,random()*6);
// Stripped roof, rusted trusses, loose cables and skylight frames
for(let sign of [-1,1]){
 for(let bay=-12;bay<=12;bay+=4){
 box(bay,6.26,sign*12.95,.21,3.04,.27,iron);
 box(bay,5.52,sign*13.25,3.78,2.27,.083,0x70828a,0,0,.42);
 for(let i=-3;i<=3;i++)box(bay+i*.49,5.52,sign*13.161,.052,2.27,.092,black);
 for(let k=-2;k<=2;k++)box(bay,5.52+k*.46,sign*13.15,3.88,.046,.119,black);
 if(random()<.74)box(bay+.45,5.52,sign*13.125,.459,.92,.05,iron);
 box(bay,7.21,sign*12.81,4,.29,.47,iron);
 }
 for(let X of [-10,-6,-3,3,6,10]){
 for(let layer=0;layer<2;layer++){
 let l=layer*.52,y=layer*.923+.513;
 tube(X+l,y,sign*12.56,.73,.943,.73,rust);
 for(let r of [-.4,-.19,.21,.42])tube(X+l,y+r,sign*12.56,.766,.036,.766,black);
 }
 }
 for(let z=-12;z<=12;z+=4){
 box(sign*9.5,7.83,z,.25,.37,9.4,iron,PI/2,sign*-.18);
 box(sign*11.99,5.95,z,.19,.24,3.91,iron,PI/2,sign*.72);
 }
 box(sign*9.94,8.32,0,9,.148,28,iron);
 tube(sign*5.64,8.37,0,.31,28,.31,rust,0,PI/2);
 for(let j=0;j<4;j++){
 let height=4.14+j*.56,sag=.78+random()*.57;
 for(let i=0;i<46;i++){
 let u=i/46,v=(i+1)/46,Y=height-sag*sin(u*PI),dy=height-sag*sin(v*PI)-Y;
 tube((u+v-1)*12,Y+dy*.5,sign*(11.35+j*.19),.025,hypot(24/46,dy)+.01,.025,black,PI/2,atan2(24/46,dy))
 }}
}
for(let z of [-12,-4,4,12]){
 box(0,8.45,z,26,.24,.32,iron);box(0,7.46,z,26,.18,.21,iron);
 for(let i=-12;i<13;i++)box(i,7.95,z,.115,.12,1.43,iron,PI/2,i%2?.79:-.79);
 for(let i of [-5,5]){
 tube(i,6.54,z,.027,1.92,.027,black);tube(i,5.64,z,.48,.135,.48,iron);
 oval(i,5.54,z,.295,.197,.295,0xffbf74,0,0,2.2)
 }}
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
 let a=random()*PI*2,r=12/max(abs(sin(a)),abs(cos(a)));
 if(X==null){X=sin(a)*r;Z=cos(a)*r;if(hypot(X-x,Z-z)<6){X=-X;Z=-Z}}
 const variation=random(),skin=t===0&&variation<.32?3:types[t][4];
 foes.push({t,x:X,z:Z,hp:types[t][1],step:random()*6,wait:0,stun:0,dead:0,
  skin,variation,limp:random()<.5?-1:1,pace:.88+random()*.22})
}
function reset(){
 View.reset();
 x=0;z=-9;yaw=pitch=time=phase=charge=kills=crit=xp=tier=cool=reload=hit=hurt=kick=walk=focus=slow=0;
 hp=100;Impact.reset();spawnIn=2;foes=[];fx=[];eyeY=1.58;
 spawn(0,-.98,-3.35);spawn(1,-3.45,3);spawn(2,2.6,1.6);say('STAND INSIDE THE GREEN RING')
}
