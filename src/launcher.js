'use strict';
// A fictional induction launcher. The core, shroud and vent fins move independently.
function drawLauncher(m,cell,cycle,flash){
 const {frame,part,point}=Rig;
 const black=0x171b20,steel=0x545960,dark=0x30363e,brass=0xb67840,
       paint=0x736750,accent=[0xff9139,0x4acaff,0xff4e26,0xffcc4a][tier];
 const plate=(p,s,c,l=0)=>part(0,m,p,s,c,l);
 const barrel=(y,z,r,len,c,l=0)=>part(1,m,[0,y,z],[r,r,len],c,l);
 function fastener(x,y,z){
  let pivot=frame(m,[x,y,z],PI/2);
  part(4,pivot,[0,0,0],[.012,.012,.005],steel);
  part(4,pivot,[0,0,0],[.006,.006,.006],black)
 }
 // Rear casing, grip and rails.
 plate([0,-.018,-.035],[.093,.099,.267],black,3);
 plate([0,.01,-.039],[.103,.081,.224],dark);
 plate([0,.004,-.152],[.11,.086,.023],black,3);
 plate([0,.005,-.167],[.085,.062,.012],steel);
 plate([0,.005,-.175],[.074,.05,.009],black,3);
 part(0,frame(m,[0,-.096,-.045],0,1.32),[0,0,0],[.058,.071,.155],black,3);
 for(let j of [-1,1]){
  plate([j*.051,.006,-.035],[.009,.057,.19],paint);
  plate([j*.056,.014,-.046],[.004,.011,.115],black,3);
  for(let i=0;i<6;i++)plate([j*.058,.014,-.092+i*.018],[.003,.005,.012],i<Math.ceil(ammo*6/mags[tier])?accent:dark,i<Math.ceil(ammo*6/mags[tier])?4.35:3);
  for(let z of [-.111,.037])for(let y of [-.012,.024])fastener(j*.056,y,z);
  for(let i=0;i<4;i++)plate([j*.053,-.028,-.134+i*.012],[.008,.021,.006],black,3)
 }
 for(let j of [-1,1]){
  for(let k of [-1,1]){
   part(4,m,[j*.04,k*.028+.006,-.166],[.009,.009,.013],steel);
   part(4,m,[j*.04,k*.028+.006,-.167],[.005,.005,.013],black);
  }
  for(let i=0;i<3;i++)plate([j*.034,.082+i*.006,-.077],[.009,.002,.002],steel);
  plate([j*.029,.132,-.076],[.006,.005,.002],black,3)
 }
 // Rear charge display uses physical light bars.
 for(let i=0;i<8;i++){
  let lit=i<Math.ceil(8*ammo/mags[tier])&&!reload;
  plate([-.025+i*.007,.005,-.18],[.004,.016,.002],lit?accent:dark,lit?4.45:3)
 }
 // Sight hood with a clear line of sight to the crosshair.
 plate([0,.053,-.053],[.075,.017,.132],black,3);
 for(let i=0;i<9;i++)plate([0,.064,-.109+i*.014],[.071,.008,.009],steel);
 plate([0,.071,-.055],[.079,.014,.062],dark);
 for(let j of [-1,1]){
  plate([j*.034,.101,-.055],[.012,.063,.04],dark);
  plate([j*.034,.101,-.076],[.006,.007,.003],accent,4.4);
  plate([j*.027,.101,-.055],[.004,.043,.035],black,3)
 }
 plate([0,.132,-.055],[.076,.011,.04],steel);
 plate([0,.126,-.055],[.056,.004,.038],black,3);
 // Induction coils, shielded windows and retracting shroud.
 barrel(0,.206,.072,.302,black,3);
 plate([0,-.035,.172],[.078,.058,.221],dark);
 barrel(0,.119,.084,.095,brass);
 for(let i=0;i<6;i++)barrel(0,.081+i*.015,.087,.009,accent,4.1+cycle*.8);
 barrel(0,.067,.1,.02,steel);barrel(0,.17,.102,.024,steel);
 for(let j of [-1,1]){
  plate([j*.032,.036,.119],[.013,.012,.129],black);
  plate([j*.042,.005,.209],[.019,.079,.083],paint);
  fastener(j*.052,.02,.193);fastener(j*.052,-.016,.231);
  for(let i=0;i<6;i++){
   let z=.258+i*.017;
   part(0,frame(m,[j*(.034+.008*cycle),.014,z],0,0,j*.23),[0,0,0],[.014,.062,.013],i%2?dark:steel);
  }
  for(let i=0;i<tier;i++)plate([j*.047,.017-i*.012,.294],[.006,.005,.096],accent,4.55)
 }
 plate([0,.043,.205],[.045,.018,.079],dark);
 barrel(0,.352-.033*cycle,.082,.056,steel);
 barrel(0,.395-.033*cycle,.06,.067,dark);
 for(let i=0;i<3;i++)barrel(0,.378+i*.013-.033*cycle,.064,.006,i===1?accent:brass,i===1?4.2:0);
 barrel(0,.434-.033*cycle,.076,.04,black);
 for(let i=0;i<4+tier;i++){
  let a=2*PI*i/(4+tier)+cycle*.19;
  let fin=frame(m,[0,0,.444-.033*cycle],0,0,a);
  part(0,fin,[.036,0,0],[.014,.023,.068],steel)
 }
 // Side-mounted battery cassette.
 plate([-.053,-.012,.039],[.038,.078,.119],black,3);
 part(0,cell,[0,0,0],[.055,.077,.101],dark);
 part(0,cell,[-.026,0,0],[.016,.083,.114],paint);
 part(0,cell,[-.035,0,0],[.005,.056,.086],black,3);
 for(let i=0;i<4;i++){
  let live=(reload&&reload<.61)||ammo>i*mags[tier]*.25;
  part(0,cell,[-.039,0,-.029+i*.019],[.005,.039,.012],live?accent:dark,live?4.05+.17*sin(time*4+i*.32):3)
 }
 for(let j of [-1,1])for(let k of [-1,1]){
  let rivet=frame(cell,[-.035,j*.031,k*.043],PI/2);
  part(4,rivet,[0,0,0],[.008,.008,.004],steel)
 }
 for(let i of [-1,1])part(0,cell,[.001,0,i*.047],[.063,.082,.009],brass);
 let tip=point(m,[0,0,.48-.033*cycle]);
 if(flash>.01){
  part(2,m,[0,0,.505],[.084*flash,.086*flash,.204*flash],0xffcf78,5);
  for(let i=0;i<7;i++){
   let flare=frame(m,[0,0,.48],0,0,i*.897+time*23);
   part(2,flare,[.05*flash,0,.018],[(.086+.045*sin(i*7+time*124))*flash,.008,.026],accent,4.6)
  }
 }
 return tip
}
