'use strict';
// Cosmetic palette shared by the selection portrait and first-person rig.
const Operators={
 index:0,
 roster:[
  {name:'Vale',coat:0x686449,gloves:0x302b29,trim:0xb89a68,pants:0x424039},
  {name:'Ash',coat:0xad4826,gloves:0x252326,trim:0xe4cca3,pants:0x47322c},
  {name:'Rook',coat:0x394b5f,gloves:0x191c21,trim:0x839faa,pants:0x2b343f}
 ],
 get current(){return this.roster[this.index]},
 draw(t){
  const {frame,part,point,link}=Rig;
  const {coat,gloves,trim,pants}=this.current;
  const hood=this.index===0,rescue=this.index===1;
  const rubber=0x17191a,web=0x363535,steel=0x767978;
  const portrait=W<=H,depth=portrait?1.22:1.08;
  const offset=portrait?.08:min(.88,.22*W/H/.82);
  const body=frame(Rig.root,[offset*depth,portrait?-.165:-.286,depth],Math.atan(offset)+.33,.035,-.04);
  const chest=frame(body,[0,.008*sin(t*1.8),0],.03*sin(t*.72));
  const head=frame(chest,[0,.504,-.054],-.38+.115*sin(.84*t),-.09+.033*cos(t*1.8),.04);
  const pad=(m,p,size,c,mat=2)=>part(0,m,p,size,c,mat);
  const round=(m,p,size,c,mat=1)=>part(2,m,p,size,c,mat);
  const seam=(m,a,b,w,c)=>link(1,point(m,a),point(m,b),w,w,c,2);
  // Jacket, raised collar, pack, harness and waist belt.
  for(const side of [-1,1]){
   const hip=point(body,[.094*side,-.056,0]);
   link(3,hip,point(body,[.144*side,-.57,.065*side]),.277,.303,pants,1)
  }
  pad(chest,[0,.24,.17],[.44,.49,.24],web);
  round(chest,[0,.18,0],[.52,.59,.32],coat);
  pad(chest,[0,.15,0],[.398,.49,.289],coat);
  pad(body,[0,-.038,0],[.43,.067,.323],rubber);
  pad(body,[0,-.038,-.166],[.087,.048,.012],steel,3);
  for(let j=0;j<4;j++)round(chest,[0,.364+j*.022,-.028],[.34-j*.018,.083,.33-j*.018],j%2?pants:web);
  pad(chest,[0,.187,-.148],[.306,.289,.075],hood?pants:rubber);
  for(let j=0;j<5;j++)pad(chest,[0,.111+j*.035,-.189],[.287,.025,.013],web);
  for(const s of [-1,1]){
   const arm=frame(chest,[s*.239,.329,0],0,.15,s*.13);
   round(arm,[0,-.023,0],[.188,.22,.233],coat);
   link(3,arm[0],point(arm,[0,-.36,0]),.223,.235,coat,1);
   link(3,point(arm,[0,-.32,0]),point(arm,[-s*.089,-.613,-.155]),.208,.199,coat,1);
   pad(arm,[s*.046,-.139,-.064],[.082,.116,.072],pants);
   for(let j=0;j<2;j++)pad(arm,[s*.046,-.123-j*.025,-.102],[.067,.01,.006],trim);
   if(rescue)link(1,point(arm,[0,-.21,0]),point(arm,[0,-.245,0]),.18,.179,trim,2);
   const strap=frame(chest,[s*.164,.309,-.129],-.23*s,.29,-.18*s);
   pad(strap,[0,0,0],[.074,.232,.04],web);
   pad(strap,[0,-.041,-.024],[.082,.06,.021],rubber,3);
   pad(strap,[0,-.041,-.037],[.058,.036,.008],pants);
   for(let edge of [-1,1])seam(strap,[edge*.029,-.11,-.021],[edge*.029,.11,-.021],.003,trim);
   const pouch=frame(chest,[s*.086,.074,-.208],s*.08,0,.03*s);
   pad(pouch,[0,0,0],[.145,.129,.072],pants);
   pad(pouch,[0,.039,-.036],[.15,.058,.016],gloves);
   pad(pouch,[0,.016,-.046],[.026,.042,.012],web);
   part(1,pouch,[0,.014,-.054],[.013,.013,.005],steel);
  }
  pad(chest,[-.055,.233,-.203],[.137,.043,.013],rubber);
  for(let i=0;i<12;i++)pad(chest,[-.107+i*.009,.233,-.211],[i%3?.003:.006,.024,.003],trim);
  pad(chest,[.083,.237,-.206],[.044,.012,.008],trim);
  pad(chest,[.083,.237,-.206],[.012,.044,.008],trim);
  // Layered hood or helmet, eye seals and dark lenses.
  round(head,[0,0,0],[.227,.298,.25],gloves);
  if(hood){
   round(head,[0,.012,-.008],[.318,.382,.355],coat);
   for(const side of [-1,1]){
    const rim=frame(head,[side*.116,-.028,-.046],0,0,-side*.04);
    round(rim,[0,0,0],[.07,.21,.138],coat);
    seam(rim,[0,-.103,-.034],[side*.02,-.209,-.087],.008,trim)
   }
   round(head,[0,.027,-.055],[.277,.309,.206],pants);
   round(head,[0,.014,-.074],[.246,.278,.198],rubber);
  }else{
   round(head,[0,.091,.005],[.289,.203,.298],rescue?0xc78533:pants,3);
   round(head,[0,.071,-.028],[.304,.042,rescue?.393:.327],rescue?trim:web,3);
   pad(head,[0,.129,-.134],[.085,.058,.04],rubber,3);
   part(1,head,[0,.129,-.163],[.044,.044,.03],steel);
   part(1,head,[0,.129,-.18],[.032,.032,.01],rescue?0xffcd88:0x7396a0,4);
  }
  for(const s of [-1,1]){
   if(!hood)pad(head,[s*.117,-.013,.008],[.058,.136,.104],rubber);
   const eye=frame(head,[.052*s,.022,hood?-.157:-.123],-.29*s,0,.104*s);
   pad(eye,[0,0,0],[.115,.081,.05],web);
   pad(eye,[0,0,-.023],[.102,.067,.026],rubber,3);
   pad(eye,[0,0,-.038],[.09,.054,.011],rescue?0x985623:0x254050,0);
   pad(eye,[0,.019,-.044],[.072,.003,.002],trim,3);
  }
  const face=frame(head,[0,-.069,hood?-.146:-.118],0,.17);
  round(face,[0,0,0],[.183,.151,.119],web,3);
  if(hood||rescue){
   for(const s of [-1,1]){
    const filter=frame(face,[s*.081,-.027,-.025],-.71*s,-.18);
    part(1,filter,[0,0,0],[.094,.094,.069],rubber,3);
    part(1,filter,[0,0,-.032],[.097,.097,.015],rescue?trim:pants,3);
    part(1,filter,[0,0,-.042],[.079,.079,.011],gloves);
    for(let j=-2;j<=2;j++)pad(filter,[0,j*.01,-.049],[.052,.004,.004],web);
   }
   part(1,face,[0,-.008,-.059],[.059,.059,.023],rubber,3);
   part(1,face,[0,-.008,-.072],[.04,.04,.008],steel);
  }else for(let j=-3;j<=3;j++)pad(face,[j*.014,0,-.058],[.007,.056-abs(j)*.006,.01],rubber);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  Rig.draw([0,0,0],0,1.15)
 }
};
