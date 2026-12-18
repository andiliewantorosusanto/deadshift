'use strict';
function roof(){
 box(0,-.19,0,32,.38,32,iron,0,0,-1);
 for(let j of [-1,1]){
  solid(j*15.9,0,.26,.86,32,iron);if(j===1)solid(0,15.9,32,1.4,.26,iron);else endWall(-1,1.4);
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
