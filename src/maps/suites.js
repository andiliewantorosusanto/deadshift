'use strict';
// Interlocking guest corridors and a switchback penthouse gallery.
function suites(layout){
 const tile=0xa99680,teal=0x694533,blue=0x5b2827;
 function partition(x,z,w,d){
  solid(x,z,w,4,d,tile,-2);
  for(const y of [.16,1.18,2.87])box(x,y,z,w+.04,y===1.18?.28:.07,d+.04,teal)
 }
 function bed(x,z){
  Hotel.add(x,z,1.16,2.34,.98);
  for(const j of [-1,1]){
   for(const k of [-1,1]){
    tube(x+j*.46,.38,z+k*.98,.055,.62,.055,iron);
    oval(x+j*.46,.1,z+k*.98,.16,.18,.18,black)
   }
   box(x+j*.55,.86,z,.04,.22,1.86,iron)
  }
  box(x,.62,z,1.15,.13,2.29,steelColor);
  box(x,.743,z,1.04,.18,2.17,tile);
  box(x,.852,z+.79,.82,.15,.47,0xd6d4c9);
  box(x,.85,z-.47,1.047,.12,1.23,blue);
  box(x,.93,z+1.13,1.31,.92,.12,wood);
 }
 const steelColor=0x849497;
 box(0,-.14,0,32,.28,32,blue,0,0,-1);box(0,4,0,32,.16,32,tile,0,0,-2);
 for(const j of [-1,1]){
  endWall(j,4);
  partition(j*16,0,.25,32);
  for(const v of [-12,-4,4,12]){
   entries.push([14.7*j,v]);
   box(j*15.81,2,v,.09,1.68,2.24,iron);
   box(j*15.74,2,v,.05,1.51,2.07,0x4a7c86,0,0,.3);
   for(let k=-1;k<=1;k++)box(j*15.69,2,v+k*.58,.04,1.65,.057,brass);
   for(let k of [-1,1])box(j*15.57,1.78,v+k*1.12,.34,3.29,.33,blue)
  }
 }
 for(let u=-14;u<=14;u+=2){
  box(u,.005,0,.018,.01,32,black);box(0,.005,u,32,.01,.018,black)
 }
 for(const u of [-8,0,8])for(const v of [-8,0,8]){
  box(u,3.8,v,.69,.2,2.38,iron);
  for(let j of [-1,1])box(u+j*.16,3.68,v,.12,.055,2.18,0xa7eeff,0,0,1.45);
  lights.push([u,v,3.54,0])
 }
 if(layout==='service'){
  // Luggage, room numbers and a continuous runner lead around the blind turn.
  box(5,.019,-10.24,14,.028,2.8,blue);
  box(12,.019,-5.74,2.8,.028,11.8,blue);
  for(let i=0;i<5;i++){
   const u=-10+i*4;
   box(u,1.37,-7.22,1.86,2.74,.12,wood);
   box(u,1.93,-7.3,.79,.22,.05,white,0,0,-21-i);
   oval(u+.67,1.04,-7.33,.08,.08,.13,brass);
   box(u+1.37,2.16,-7.3,.14,.43,.15,white,0,0,.97)
  }
  for(let i=0;i<4;i++){
   const u=1.5+i*.86;
   crate(u,-12.83,.8,.56,.47+i*.09,i%2?wood:blue);
   box(u,.49+i*.09,-12.83,.26,.088,.1,brass)
  }
  partition(-3,-7,26,.32);partition(3,5,26,.32);
  partition(-5,-2,.32,10);partition(6,2,.32,6);
  partition(-9,11,14,.32);
  for(const [u,v] of [[-9,-11],[5,-12],[8,-12],[-8,-3],[-13,-2],[8,2],[5,8],[-7,8]])bed(u,v);
  // Curved concierge desk and suspended queue display.
  for(let i=-5;i<=5;i++){
   const a=i*.24,u=3.5*sin(a),v=3.5*cos(a);
   box(u,.55,v,.92,1.1,.46,teal,a);Hotel.add(u,v,.86,.5,1.1);
   box(u,1.14,v,.95,.11,.58,tile,a)
  }
  box(0,2.95,3.6,2.4,.78,.2,black);
  for(let k=0;k<10;k++)box(k*.19-.88,2.94,3.49,.12,.07+rand()*.34,.02,k<7?mint:orange,0,0,1.2)
 }else if(layout==='penthouse'){
  for(const j of [-1,1]){
   box(j*3.5,.021,0,4.36,.023,30,blue);
   for(let k of [-1,1])box(j*3.5+k*2.06,.037,0,.045,.012,30,brass);
   for(let v=-7;v<15;v+=5){
    box(j*6.76,1.96,v,.18,1.69,2.49,brass);
    box(j*6.65,1.96,v,.07,1.51,2.32,wood,0,0,-9);
    box(j*6.62,2.9,v,.26,.085,1.36,white,0,0,.89)
   }
  }
  partition(-7,3,.34,26);partition(0,1,.34,18);partition(7,3,.34,26);
  for(const j of [-1,1])for(const v of [-6,5]){
   bed(j*3.5,v);
   tube(j*3.5,3.48,v,.09,.94,.09,steelColor);
   tube(j*3.5,2.97,v,1.48,.23,1.48,teal);
   for(let i=0;i<7;i++)oval(j*3.5+.46*sin(i*.898),2.84,v+.46*cos(i*.898),.28,.085,.28,white,0,0,1.4);
   for(let i=0;i<6;i++)crate(j*9,v+i*.68,.76,.65,2.3,blue)
  }
 }
}
