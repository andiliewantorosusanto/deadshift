'use strict';
function interior(layout,doors){
 const safe=layout==='infirmary'||layout==='lounge',gate=layout==='gates'||layout==='quarantine';
 const trim=safe?0x44736b:layout==='quarantine'?0x893721:layout==='ballroom'?brass:wood;
 const carpet=layout==='ballroom'||layout==='penthouse'?0x642328:layout==='laundry'?0x4b6369:0x465040;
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
   box(j*15.68,2.12,v,.08,2.36,2.4,0x3f5964,0,0,layout==='blackout'?.06:.39);
   for(let k of [-1,0,1])box(j*15.6,2.15,v+.65*k,.092,2.45,.05,iron);
   for(let k of [-1,1])box(j*15.56,1.94,v+1.33*k,.27,3.38,.46,carpet)
  }
 }
 for(let u of [-8,0,8])for(let v of [-8,0,8]){
  box(u,3.8,v,2.23,.22,.56,iron);
  const col=safe?0x84e2bc:layout==='blackout'&&v/8+1>=Tower.index?orange:v?0xffb360:0xa6cbd1;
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
    box(j*6.4,.71,v,3.27,.21,1.52,layout==='infirmary'?0xbab59c:0x824838);
    box(j*7.62,.9,v,.56,.18,1.31,0xd5ceb1)
   }
   box(j*3,1.3,5,1.43,2.6,1,iron);
   box(j*3,1.55,4.48,.85,.25,.04,mint,0,0,1);
   box(j*3,1.55,4.48,.25,.85,.05,mint,0,0,1);
   Hotel.add(j*3,5,1.43,1,2.6)
  }
  for(let v of [-8,0,8])box(0,.01,v,6,.019,7.95,carpet)
 }else if(layout==='laundry'||layout==='maintenance'){
  for(const [kind,u,v] of Tower.floor.tasks)if(kind==='jump'){
   crate(u,v,2.68,2.22,.78,layout==='laundry'?0x58747a:iron);
   for(let k=-3;k<=3;k++)box(u+k*.35,.79,v,.16,.023,2.1,0xb97821)
  }
  for(let j of [-1,1])for(let v=-10;v<=10;v+=5){
   const u=j*(layout==='laundry'?9:11);
   solid(u,v,2,2.21,3.4,iron);
   for(let k of [-1,1]){
    if(layout==='laundry'){
     tube(u-j,1.14,v+k*.79,1.25,.21,1.25,0x858c91,PI/2,PI/2);
     tube(u-j*1.13,1.14,v+k*.79,.93,.13,.93,black,PI/2,PI/2)
    }else for(let r=0;r<9;r++)box(u-j*1.02,.26+r*.2,v+k*.79,.07,.1,1.46,black)
   }
  }
 }else if(layout==='service'||layout==='blackout'){
  // Open guest suites with alternating entrances onto the service corridor.
  for(let j of [-1,1]){
   const runs=layout==='service'?[[-16,-6.4],[-3.6,3.8],[6.6,16]]:[[-16,-9.5],[-6.5,-1.5],[1.5,6.5],[9.5,16]];
   for(const [a,b] of runs)solid(j*5.8,(a+b)/2,.25,4,b-a,stone,-2);
   for(let v of [-12,1.9,10]){
    solid(j*10.9,v+1.85,10,4,.19,stone,-2);
    crate(j*8.5,v+1,3,1.22,.58,wood);
    box(j*8.5,.68,v+1,3,.23,1.22,0xafa893)
   }
   for(let v of [-8,0,8])box(j*5.61,2,v,.12,.31,.27,white,0,0,.85)
  }
  if(layout==='service')crate(0,8.92,3.3,.68,1.3,iron);
  if(layout==='service')for(let i=-1;i<=1;i++)box(i,1.05,8.55,.58,.14,.062,i<Math.floor(Tower.index/2)-1?mint:orange,0,0,.8)
 }else{
  for(let j of [-1,1])for(let v of [-9,0,9]){
   const u=j*(layout==='ballroom'?8:6);
   solid(u,v,.8,4,.8,stone,-2);
   for(let y of [.24,3.51])box(u,y,v,1.1,.43,1.1,brass);
   if(layout==='ballroom'){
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
