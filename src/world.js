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
const types=[
// name, hp, speed, size, wound x/y/z, clothing, damage
 ['HUSK',90,1.18,1,.081,1.766,.329,0x594638,9],
 ['FERAL',70,2.35,.86,0,1.27,.23,0x532e23,7],
 ['WARDEN',185,.86,1.21,.34,1.44,.17,0x364a53,18],
 ['BLOAT',145,1.1,1.09,0,1.08,.359,0x71703e,13],
 ['REAPER',125,1.85,1.08,-.34,1.42,.18,0x472e39,12]
];
let x,z,yaw,pitch,hp,time,phase,charge,spawnIn,foes,fx,kills,crit,xp,tier,ammo,cool,reload,hit,hurt,kick,walk,focus,tip,tipTime,playing=false,debug=false,keys={},fire=false,aim=false,ac,noise,scale=1,W,H,F,eyeY,frames=0,fps=60,stamp=0,slow=0,critHit=false;
const guns=['CINDER','SCORIA','HELLION','SOLARIS'],mags=[16,22,28,36];
function sound(f,end,d,v,rough=false){
 if(!ac)return;let a=rough?ac.createBufferSource():ac.createOscillator(),g=ac.createGain();
 if(rough)a.buffer=noise;else{a.type='triangle';a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(end,ac.currentTime+d)}
 g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);a.connect(g);g.connect(ac.destination);a.start();a.stop(ac.currentTime+d)
}
function say(t){tip=t;tipTime=2}
function spawn(t,X,Z){
 let a=random()*PI*2,r=12/max(abs(sin(a)),abs(cos(a)));
 if(X==null){X=sin(a)*r;Z=cos(a)*r;if(hypot(X-x,Z-z)<6){X=-X;Z=-Z}}
 foes.push({t,x:X,z:Z,hp:types[t][1],step:random()*6,wait:0,stun:0,dead:0})
}
function reset(){
 View.reset();
 x=0;z=-9;yaw=pitch=time=phase=charge=kills=crit=xp=tier=cool=reload=hit=hurt=kick=walk=focus=slow=0;
 hp=100;ammo=mags[0];spawnIn=2;foes=[];fx=[];eyeY=1.58;
 spawn(0,-.98,-3.35);spawn(1,-3.45,3);spawn(2,2.6,1.6);say('STAND INSIDE THE GREEN RING')
}
function pose(e){
 let t=types[e.t],a=atan2(x-e.x,z-e.z),s=t[3],bob=.024*abs(sin(e.step)),fall=min(1,e.dead*2.4),lean=fall*1.54+e.stun*.9;
 function point(u,v,w){
 let tilt=max(0,v-.92),shift=tilt*(.075*sin(e.step+.7)+.049*sin(e.step*.39));
 u+=shift;
 w+=tilt*(.14+.068*cos(e.step*2)+(e.t===1?.25:0));
 v-=tilt*(e.t===1?.135:.043);
 let l=(w*cos(lean)-v*sin(lean))*s;
 return [e.x+u*s*cos(a)+l*sin(a),.06+(v*cos(lean)+w*sin(lean)+bob)*s,e.z-u*s*sin(a)+l*cos(a)]
 }
 return {a,s,lean,point,weak:point(t[4],t[5],t[6])}
}
function zombie(e){
 const {a,s,lean,point,weak}=pose(e),t=types[e.t],cloth=t[7],skin=0x958879,sw=sin(e.step);
 const reach=Math.sin(PI*clamp((1.22-e.wait)*2.3,0,1)),heavy=e.t===3;
 function limb(u,v,w,r,l,d,c,p=0,k=1,id=0){part(k,...point(u,v,w),r*s,l*s,d*s,c,a,p-lean,-id)}
 limb(0,1.196,.066,heavy?.78:.543,.739,heavy?.61:.337,cloth,.129,4,6);
 limb(0,.847,.006,heavy?.59:.438,.238,.329,iron,.04,1,7);
 limb(0,.905,.019,heavy?.627:.447,.079,.347,black,0,2);
 limb(0,1.525,.133,.185,.249,.187,skin,.41,5,5);
 limb(0,1.688,.201,.274,.346,.316,skin,.092+.14*sw,3,e.t%2?4:3);
 for(let ear of [-1,1])limb(ear*.126,1.679,.188,.041,.082,.062,skin,.23,1,5);
 if(e.t===2){
 limb(0,1.831,.156,.364,.176,.385,iron,.09);
 limb(0,1.792,.188,.395,.042,.43,iron,.09,2);
 limb(0,1.303,.189,.509,.396,.167,iron,.09,4,7);
 }
 if(e.t===4)for(let j=-2;j<=2;j++)limb(j*.091,1.56,-.11,.083,.56-.052*abs(j),.089,0x442519,-.54,5,7);
 for(let j of [-1,1]){
 let swing=j*sw*.39,arm=.48+reach*.94-swing*.94+(j===1?.39:-.23)+.13*cos(e.step*.5);
 let side=j*(heavy?.371:.286),ys=1.385+j*.047*sw;
 limb(side*.87,ys,.075,.203,.228,.235,cloth,.27,1,7);
 limb(side,ys-.17*cos(arm),.06+.17*sin(arm),.162,.409,.182,cloth,-arm,5,7);
 let y=ys-.34*cos(arm),q=.06+.34*sin(arm),b=arm+.46+.25*cos(e.step+j);
 limb(side,y,q,.138,.148,.143,cloth,0,1,7);
 limb(side,y+.028*cos(arm),q-.028*sin(arm),.169,.092,.18,cloth,-arm,2,7);
 limb(side,y-.15*cos(b),q+.15*sin(b),.121,.339,.133,skin,-b,5,5);
 limb(side,y-.33*cos(b),q+.33*sin(b),.101,.144,.082,skin,-b,1,5);
 for(let i=-1;i<=2;i++)limb(side+i*.024,y-.423*cos(b),q+.423*sin(b),.024,.102-.012*abs(i),.027,skin,-b+.29,1,5);
 let k=.858-.386*cos(swing),w=.386*sin(swing),p=swing-.11-.51*max(0,-j*cos(e.step));
 limb(j*.116,.862-.194*cos(swing),w*.5,.215,.468,.223,iron,-swing,5,7);
 limb(j*.116,k,w,.164,.186,.186,iron,-p,1,7);
 limb(j*.116,k-.202*cos(p),w+.202*sin(p),.153,.432,.166,iron,-p,5,7);
 limb(j*.116,.028+.162*max(0,-j*cos(e.step)),w+.423*sin(p)+.052,.162,.168,.304,black,-p*.55)
 }
 if(!e.dead){
 let r=e.t===0?.083:.119,glow=1.16+.22*sin(time*4+e.step);
 oval(...weak,r*2*s,r*1.83*s,r*1.73*s,0xff530d,a,0,-8);
 for(let j=0;j<13;j++){
 let angle=j*2.4,rad=r*(.48+j*.053);
 part(1,...point(t[4]+rad*sin(angle),t[5]+rad*cos(angle),t[6]+.055),s*r*(.21+.27*abs(sin(j))),s*r*.65,s*r*.49,j%3===0?0xda9b32:0x701803,a,angle,-8)
 }
 }
}
