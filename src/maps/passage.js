'use strict';
function endWall(side,h){
 for(const j of [-1,1])solid(j*8.8,side*16,14.4,h,.25,stone,-2)
}
function obstacleCourse(sign){
 const high=sign<0;
 crate(-2*sign,-9,2,1.83,.71,iron);
 if(high){
  for(let j of [-1,1])for(let k of [-1,1])tube(2+j*.89,.5,-9+k*.8,.064,1,.064,brass);
 }else{
  for(let j of [-1,1])for(let k of [-1,1])oval(-2+j*.92,.105,-9+k*.81,.27,.27,.27,black);
  box(-2,.72,-9,1.88,.067,1.79,0x948e79)
 }
 function pipe(u,v,y,len){
  tube(u,y-.41,v,.82,len,.82,rust,0,PI/2);
  for(let j of [-1,1])tube(u,y-.41,v+j*(len/2-.18),.93,.15,.93,iron,0,PI/2);
  for(let j of [-1,1])box(u,(y-.5)/2,v+j*.81,.37,y-.5,.18,iron);
  for(let j of [-1,1])for(let k of [-1,1])
   oval(u+j*.22,y-.41+k*.22,v-len*.5,.072,.072,.09,brass);
  Hotel.add(u,v,.8,len,y)
 }
 if(high){
  // The maintenance route crosses a narrow suspended truss.
  solid(2,-5.6,1.06,1.58,3.62,iron);
  for(let j=-7;j<=7;j++)box(2,1.59,-5.6+j*.231,1.16,.025,.099,brass);
  for(let j of [-1,1])tube(2.59,3.47,-5.6+j*1.6,.045,4,.045,iron);
 }else pipe(-2*sign,-5.6,1.44,3.5);
 solid(.5*sign,-3,2,2.14,1.86,0x667171);
 for(let j=-4;j<=4;j++)box(.5*sign,.94+j*.16,-3.95,1.8,.062,.06,black);
 if(high)pipe(-3,-.65,1.68,3.12);
 else for(let j of [-1,0,1])pipe(3+j*.76,-.65,1.56,2.45);
 solid(3*sign,3,3.46,2.31,2.22,iron);
 for(let j=-7;j<=7;j++)box((3+j*.224)*sign,2.33,3,.087,.04,2.14,0x758180);
 for(let j of [-1,1]){
  const u=(3+j*1.66)*sign;
  for(let k of [-1,1])tube(u,2.77,3+k*.95,.06,.91,.06,brass);
  tube(u,3.21,3,.055,2,.055,brass,0,PI/2)
 }
}
// A 4 m rise and a six metre fire lobby shared by both storeys.
// The same landing is built at either end in floor-local coordinates.
function passage(){
 const T=Tower;
 function landing(base,y){
  box(0,y-.11,base,3.4,.22,6,iron);
  box(0,y+3.2,base,3.4,.19,6,iron);
  for(const j of [-1,1]){
   box(j*1.61,y+1.55,base,.22,3.2,6,iron);
   box(j*1.48,y+1.2,base,.052,.12,6,brass);
   box(j*1.47,y+2.37,base,.06,.055,5.95,mint,0,0,.87)
  }
  box(0,y+3.06,base,1.2,.06,.34,white,0,0,1.3);
  box(-1.39,y+1.54,base,.22,1.13,1.46,black);
  for(let i=-2;i<=2;i++)box(-1.26,y+1.51+i*.15,base,.07,.045,.85,mint,0,0,.8)
 }
 if(T.level>1)landing(-19,0);
 if(T.level===floors.length-1)return;
 landing(27,4);
 box(0,2.98,15.77,1.44,.34,.09,white,0,0,-33);
 for(const j of [-1,1])box(j*1.42,1.35,15.62,.046,2.7,.07,mint,0,0,1.1);
 for(let i=0;i<20;i++){
  const y=(i+1)*.2,v=16.2+.4*i;
  solid(0,v,3.24,y,.4,stone);
  box(0,y+.006,v-.17,3.04,.012,.066,iron);
  if(i%4===0)box(0,y+3.33,v,1.08,.07,.23,white,0,0,1.15)
 }
 for(const j of [-1,1]){
  box(j*1.62,3.65,20,.23,8,8,stone,0,0,-2);
  for(let i=0;i<10;i++)tube(j*1.39,1+i*.4,16.34+i*.8,.05,1.43,.05,iron);
  tube(j*1.39,3.13,20,.08,8.94,.08,brass,0,1.107);
  box(j*1.47,1.45,15.71,.11,2.9,.22,black)
 }
 box(0,5.53,20,3.28,.2,8.98,iron,0,-.464);
}
function fireDoors(){
 const T=Tower;
 function shutter(v,y,open){
  for(const j of [-1,1]){
   box(j*(.8+open*1.62),y+1.56,v,1.6,3.12,.13,iron);
   box(j*(.12+open*1.62),y+1.5,v-.08,.05,2.7,.05,open?mint:orange,0,0,1)
  }
 }
 if(T.level<floors.length-1){
  if(T.kind!=='stairs')shutter(15.86,0,0);
  if(z>24.86)shutter(24.35,4,1-clamp(z-24.86,0,1));
  shutter(29.65,4,0)
 }
 if(T.level>1){
  shutter(-21.65,0,0);
  if(T.arrived)shutter(-16.35,0,0);
  else if(z<-18)shutter(-16.35,0,clamp(z+19,0,1))
 }
}
// A chute is cut into the ceiling, or behind the roof parapet.
// Only clear exits are registered. Enemies fall from the aperture into play.
function breaches(){
 const candidates=entries.splice(0);
 if(Tower.shelter)return;
 const outside=Tower.layout==='roof';
 for(const [u,v] of candidates){
  if(abs(u)<2&&abs(v)>12)continue;
  if(!Hotel.free(u,v,.46))continue;
  if(Tower.layout==='lobby'){
   // The room windows have a raised sill. Start behind the glass and vault in.
   const horizontal=abs(u)>abs(v);
   entries.push([u,v,.98,horizontal?Math.sign(u):0,horizontal?0:Math.sign(v)]);
   continue
  }
  const y=outside?3.52:Tower.layout==='lobby'?3.06:
    ['laundry','maintenance'].includes(Tower.layout)?5.38:3.83;
  entries.push([u,v,y]);
  box(u,y,v,1.52,.12,1.54,black);
  for(const j of [-1,1]){
   box(u+j*.8,y-.05,v,.12,.18,1.76,iron);
   box(u,y-.05,v+j*.8,1.6,.18,.12,iron);
   box(u+j*.65,y-.14,v,.045,.042,.53,orange,0,0,.69)
  }
  if(outside){
   const side=abs(u)>abs(v);
   for(const j of [-1,1])box(u+(side?Math.sign(u)*.82:j*.82),y/2,v+(side?j*.82:Math.sign(v)*.82),.16,y,.16,iron);
   box(u,y+.65,v,1.88,1.29,1.86,iron);
   box(u,y+1.36,v,2,.15,2,black)
  }
 }
}
