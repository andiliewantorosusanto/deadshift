'use strict';
// First-person character rig. Elbows move with the player, wrists track grip sockets.
function drawArms(m,cell,grab,cycle){
 const {point,part,link,frame,between,mix}=Rig;
 const {gloves:leather,coat:olive,trim:knuckle}=Operators.current,strap=0x18191b;
 function sleeve(elbow,wrist){
  let f=between(elbow,wrist),p=mix(elbow,wrist,.84);
  link(3,elbow,p,.215,.19,olive,1);
  link(1,mix(elbow,wrist,.73),wrist,.121,.113,leather,2);
  for(let i=0;i<3;i++){
   let t=.78+i*.083;
   link(1,mix(elbow,wrist,t),mix(elbow,wrist,t+.046),.13,.121,i===0?olive:strap,2)
  }
  let cuff=[mix(elbow,wrist,.864),...f.slice(1)];
  part(0,cuff,[0,.057,0],[.058,.019,.042],knuckle,3);
  part(0,cuff,[0,.067,0],[.046,.004,.031],strap,3);
  for(let j of [-1,1])part(0,cuff,[j*.013,.07,0],[.005,.002,.025],olive,2);
 }
 function digit(m,a,b,c,r){
  let A=point(m,a),B=point(m,b),D=point(m,c);
  link(2,A,B,r,r,leather,2);link(2,B,D,r*.91,r*.93,leather,2);
  part(2,m,b,[r,r,r],knuckle,2);part(2,m,a,[r,r,r],leather,2)
 }
 let right=frame(m,[.025,-.098,-.06],0,-.18);
 sleeve([.355,-.31,.04],point(right,[.012,-.01,-.047]));
 part(2,right,[.011,0,-.01],[.082,.11,.122],leather,2);
 for(let i=0;i<4;i++){
  let y=.032-i*.022;
  digit(right,[.024,y,.021],[-.003,y,.059+(i===0?.022-cycle*.013:0)],[-.048,y,.048],.026)
 }
 digit(right,[.017,.025,-.04],[-.041,.034,-.021],[-.058,.023,.029],.033);
 let grip=slot===2?[-.043,-.105,-.045]:[-.03,-.061,.227];
 let palm=mix(point(m,grip),point(cell,[-.037,-.146,.021]),grab);
 if(slot===3)palm=[-.186,-.187+.011*sin(walk),.431];
 let hand=slot===3?frame(Rig.root,palm,.51,.45,-.8):frame([palm,...m.slice(1)],[0,0,0],-.08*grab,0,-.82*grab);
 let wrist=point(hand,[-.027,-.015,-.046]);
 sleeve([-.205,-.315,.12],wrist);
 part(2,hand,[0,0,0],[.113,.067,.135],leather,2);
 part(0,hand,[-.016,-.023,0],[.07,.027,.092],knuckle,2);
 for(let i=0;i<4;i++){
  let z=.044-i*.025;
  digit(hand,[.026,0,z],[.068,.024,z],[.068,.068-i*.003,z],.027-i*.001);
  part(2,hand,[.039,-.015,z],[.029,.025,.024],knuckle,3)
 }
 digit(hand,[-.024,0,-.044],[-.043,.043,-.035],[-.031,.078,.017],.037);
}
function drawLegs(){
 if(pitch>-.65)return;
 for(let side of [-1,1]){
  let stride=side*sin(walk*.5)*View.motion;
  let a=yaw+.12*side,dx=.13*side*cos(yaw),dz=-.13*side*sin(yaw);
  function leg(y,zOffset,w,t,d,c,bend){
   part(1,x+dx+sin(a)*zOffset,y,z+dz+cos(a)*zOffset,w,t,d,c,a,bend,-7)
  }
  leg(.77,-.075+stride*.065,.218,.58,.243,Operators.current.pants,stride*.36);
  leg(.525,.026+stride*.13,.194,.193,.17,0x181a1e,.14);
  leg(.307,.004+stride*.16,.163,.48,.18,0x222628,stride*.24);
  leg(.119+.056*max(0,side*cos(walk*.5))*View.motion,.088+stride*.23,.185,.183,.352,0x131418,0)
 }
}
