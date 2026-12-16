'use strict';
// Stylized exterior meshes, in camera-space art units.
function drawEquipment(m,mag,cycle,flash,flip){
 const {frame,part,point,link}=Rig;
 const black=0x18191a,steel=0x464b4e,blue=0x292e33,grey=0x64686b,walnut=0x914721;
 const accent=[0xe3c38b,0x7acfbe,0xe98a45,0xffbf54,0x62ffe4,0xff7847][slot];
 const box=(x,y,z,w,h,d,c,t=0,f=m)=>part(0,f,[x,y,z],[w,h,d],c,t);
 const tube=(x,y,z,r,l,c,t=0,f=m)=>part(1,f,[x,y,z],[r,r,l],c,t);
 const pin=(f,x,y,z,r)=>{let p=frame(f,[x,y,z],PI/2);tube(0,0,0,r,.0035,grey,0,p);part(4,p,[0,0,0],[r*.48,r*.48,.004],black)};
 const ak=slot===0,sidearm=slot===2;
 if(slot>=4){
  // Original relics. The Wisp spins around a cold core. Gravebell has a caged ember.
  const cold=slot===4,len=cold?.39:.46,r=cold?.058:.074;
  const body=cold?0x273a43:0x4c3128;
  box(0,-.038,.103,.094,.09,.38,body,1);
  box(0,-.102,-.044,.052,.15,.07,black);
  box(0,-.103,.073,.067,.16,.09,steel,1,mag);
  for(let i=0;i<3;i++)box(0,-.082-i*.024,.122,.043,.008,.004,accent,4,mag);
  tube(0,0,.105,r*1.64,.32,steel,1);
  tube(0,0,len-.105,r*1.28,.21,accent,4+flash);
  for(let i=0;i<(cold?3:5);i++){
   const f=frame(m,[0,0,.078],0,0,i*2*PI/(cold?3:5)+(cold?time*1.5:0));
   box(0,r,.096-cycle*.028,.039,.025,len-.075,body,1,f);
   box(0,r+.014,.12,.011,.005,.195,accent,4,f);
   box(0,r,-.05,.045,.031,.044,cold?grey:0xa87b45,1,f)
  }
  for(let z of [.035,len-.062,len])tube(0,0,z,r*2.26,.029,black,1);
  for(let j of [-1,1])box(.032*j,r+.009,-.057,.011,.026,.022,accent,4);
  if(flash)tube(0,0,len+.044,.053*flash,.09,accent,6);
  return point(m,[0,0,len])
 }
 if(slot===3){
  const pivot=frame(m,[0,-.026,-.035],-.22,flip*PI*2,.19);
  for(let j of [-1,1]){
   let h=frame(pivot,[0,0,j*.011],0,j*flip*2*PI,0);
   box(0,-.08,0,.025,.166,.019,blue,0,h);
   box(0,-.084,0,.027,.137,.013,j>0?0x784733:0x4a514f,0,h);
   for(let side of [-1,1]){
    for(let i=0;i<6;i++)tube(0,0,0,.011-i*.00065,.002,black,3,frame(h,[.014*side,-.034-.021*i,0],PI/2));
    pin(h,.013*side,-.004,0,.016);pin(h,.013*side,-.156,0,.009)
   }
  }
  part(5,pivot,[0,.092,0],[.012,.194,.041],0xabb3b7,-2);
  box(0,.012,0,.015,.028,.038,steel,0,pivot);
  return point(pivot,[0,.19,0])
 }
 const end=sidearm?.16:ak?.53:.466;
 const grip=frame(m,[0,-.088,-.058],0,1.33);
 box(0,0,0,.05,.071,.148,black,3,grip);
 for(let i=0;i<9;i++)box(0,0,.011*i-.052,.052,.073,.004,blue,3,grip);
 if(sidearm){
  const slide=frame(m,[0,0,-cycle*.039]);
  box(0,-.024,.032,.051,.04,.227,black,3);
  box(0,.01,.02,.051,.044,.252,blue,0,slide);
  box(0,.031,.022,.04,.004,.214,steel,0,slide);
  tube(0,.009,.12,.023,.079,steel);
  box(0,-.168,0,.052,.016,.078,black,3,mag);
  box(0,-.097,0,.035,.143,.058,steel,0,mag);
  for(let j of [-1,1]){
   for(let i=0;i<9;i++)box(.0255*j,.008,-.091+i*.005,.002,.034,.0025,black,3,slide);
   box(j*.015,.037,-.085,.014,.016,.02,black,0,slide);
   tube(j*.014,.04,-.096,.005,.003,accent,4,slide);
   pin(m,.026*j,-.019,-.043,.01);
  }
  box(0,.037,.134,.006,.012,.014,black,0,slide);
  tube(0,.04,.126,.003,.003,accent,4,slide);
  box(0,-.049,.038,.019,.045,.012,black);
  box(0,-.071,.005,.019,.011,.081,black);
 }else{
  box(0,-.01,-.008,.069,.079,.277,ak?blue:black);
  tube(0,.017,-.02,.065,.255,ak?steel:blue);
  box(0,-.04,-.197,.061,.073,.153,ak?walnut:blue,ak?-1:3);
  box(0,.004,-.146,.073,.059,.018,black);
  box(0,.017,-.157,.031,.017,.012,steel);
  tube(0,0,.278,.031,.326,blue);
  tube(0,0,end-.066,.022,.131,steel);
  tube(0,0,end-.022,.035,.045,black);
  for(let i=0;i<3;i++)tube(0,0,end-.039+i*.009,.036,.003,steel);
  for(let j of [-1,1]){
   box(j*.035,-.015,-.015,.006,.047,.235,blue);
   for(let z of [-.122,-.09,.013,.095])pin(m,j*.039,-.015,z,.009);
   box(.036*j,.014,.036,.005,.017,.133,black,3);
   box(.039*j,.014,.066-cycle*.06,.005,.013,.07,grey);
   for(let i=0;i<2;i++)box(.039*j,-.026,-.063+i*.009,.002,.01,.004,accent,3);
  }
  if(ak){
   box(0,-.014,.224,.073,.055,.193,walnut,-1);
   tube(0,.027,.222,.044,.225,steel);
   box(0,.027,.221,.055,.036,.138,0xa65224,-1);
   for(let z of [.137,.309])box(0,-.004,z,.076,.081,.012,blue);
   for(let j of [-1,1]){
    box(j*.035,-.004,.224,.005,.009,.118,0x482515,-1);
    for(let i=0;i<4;i++)box(j*.024,.014,.172+i*.032,.009,.011,.018,black);
    box(j*.014,.06,.09,.015,.019,.037,black);
    tube(j*.014,.063,.07,.004,.002,accent,4);
   }
   box(0,.046,.077,.05,.013,.095,steel);
   box(0,.013,.347,.028,.056,.023,black);
   box(0,.021,.459,.023,.058,.024,blue);
   for(let j of [-1,1])box(j*.011,.05,.46,.005,.025,.012,steel);
   box(0,.053,.46,.004,.017,.01,black);
  }else{
   tube(0,0,.236,.078,.231,black,3);
   box(0,-.005,.082,.078,.101,.093,blue);
   for(let i=0;i<27;i++)box(0,.047,-.121+i*.017,.048,.013,.011,steel);
   for(let j of [-1,1]){
    box(j*.039,0,.244,.007,.035,.194,blue);
    for(let i=0;i<11;i++)box(j*.043,0,.156+i*.017,.007,.038,.01,steel);
    box(j*.028,.085,-.04,.012,.057,.041,black);
    tube(j*.027,.085,-.062,.005,.002,accent,4);
   }
   box(0,.057,-.04,.071,.018,.066,blue);
   box(0,.113,-.04,.061,.012,.041,steel);
   box(0,.022,.36,.02,.046,.022,black);
   for(let j of [-1,1])box(0,.051,.361+j*.013,.012,.018,.048,blue,0,frame(m,[0,0,0],0,j*.042));
  }
  // The curved and straight magazine silhouettes follow the off-hand animation.
  part(ak?6:7,mag,[0,-.127,0],[.052,.186,.085],blue,-3);
  box(0,0,0,.058,.014,.09,black,3,frame(mag,[0,-.22,ak?.073:.02],0,ak?-.59:-.18));
  box(0,-.058,0,.054,.017,.088,steel,0,mag);
 }
 let tip=point(m,[0,sidearm?.01:0,end]);
 if(flash>.01){
  const light=frame(m,[0,sidearm?.01:0,end]);
  part(2,light,[0,0,.042],[.052*flash,.05*flash,.167*flash],0xffcb6b,5);
  for(let i=0;i<5;i++){
   let f=frame(frame(light,[0,0,0],0,0,i*1.256+time*32),[0,0,.01],.48+.24*sin(i+time*300));
   part(2,f,[0,0,.044],[.019*flash,.012*flash,.102*flash],0xff982b,4.6)
  }
 }
 return tip
}
