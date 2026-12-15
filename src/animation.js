'use strict';
const Loadout={
 names:['AK-47','M4','PISTOL','BUTTERFLY'],
 capacity:[30,30,15,0],period:[.126,.094,.219,.368],power:[49,36,54,98],
 rounds:[],target:0,swap:0,queued:-1,
 reset(){slot=0;this.rounds=this.capacity.slice();this.target=this.swap=0;this.duration=.42;this.queued=-1;ammo=this.rounds[0]},
 choose(i){
  if(i<0||i>3)return;
  if(this.swap){this.queued=i;return}
  if(i===slot)return;
  this.target=i;this.swap=[.445,.42,.364,.4][i];this.duration=this.swap;
  View.inspect=0;
  sound(0,0,.114,.045,true);
 },
 update(dt){
  if(!this.swap)return;
  let last=this.swap;
  this.swap=max(0,last-dt);
  if(last>.268&&this.swap<=.268){
   reload=0;this.rounds[slot]=ammo;slot=this.target;ammo=this.rounds[slot];
   View.age=1;kick=0;
   sound(0,0,.08,.047,true);sound(slot===3?1350:420,158,.103,.107)
  }
  if(last>.079&&this.swap<=.079)sound(slot===3?1900:680,290,.081,.12);
  if(!this.swap){
   let i=this.queued;this.queued=-1;this.choose(i);
   if(!ammo&&slot!==3)loadMag()
  }
 }
};
let slot=0;
const smooth=(a,b,v)=>{let t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const View={
 motion:0,sprint:0,swayX:0,swayY:0,inspect:0,age:1,flash:0,contact:0,muzzle:[0,0,1],sign:1,
 reset(){this.motion=this.sprint=this.swayX=this.swayY=this.inspect=this.flash=0;this.age=1;this.sign=1;this.contact=0;Loadout.reset()},
 look(dx,dy){
  this.swayX=clamp(this.swayX-dx*.000095,-.022,.022);
  this.swayY=clamp(this.swayY+dy*.000071,-.016,.016)
 },
 update(dt,moving){
  this.age+=dt;
  this.motion+=(Number(moving)-this.motion)*(1-Math.exp(-dt*15));
  this.sprint+=(Number(!!(moving&&keys.ShiftLeft&&!aim&&!fire&&!keys.Space&&!reload))-this.sprint)*(1-Math.exp(-dt*16));
  this.swayX*=Math.exp(-dt*11);this.swayY*=Math.exp(-dt*11);
  if(fire||keys.Space)this.inspect=0;
  else if(reload||aim)this.inspect=max(0,min(.48,this.inspect)-dt*5);
  else this.inspect=max(0,this.inspect-dt)
 },
 render(){
  const {frame,root}=Rig;
  const t=reload?1-reload/1.22:0;
  const envelope=(a,b,c,d,u=t)=>smooth(a,b,u)-smooth(c,d,u);
  const lift=envelope(0,.184,.767,1),grab=envelope(.021,.21,.77,.927);
  const pull=envelope(.215,.34,.63,.748),drop=envelope(.33,.465,.508,.64);
  const inspect=envelope(0,.36,1.56,1.96,1.96-this.inspect);
  const recoil=Math.exp(-this.age*22)*cos(this.age*36);
  const cycle=1-smooth(.009,.078,this.age);
  const knife=slot===3,pistol=slot===2;
  const swap=Loadout.swap,draw=swap>0&&swap<=.268;
  const lower=draw?1-smooth(0,.208,.268-swap):swap?smooth(0,Loadout.duration-.268,Loadout.duration-swap):0;
  const settle=draw?sin((.268-swap)*24)*.012:0;
  const ads=knife?0:focus*(1-lift)*(1-inspect)*(1-lower),free=1-ads;
  const run=this.sprint*(1-lift)*(1-inspect),breath=sin(time*2.4),step=sin(walk);
  const dx=([.151,.15,.112,.147][slot]+this.swayX+.0027*cos(time*1.64)+step*this.motion*.009)*free;
  const dy=-[.158,.158,.124,.073][slot]*free-[.064,.085,.042,0][slot]*ads+free*(.003*breath+this.swayY+.004*this.motion*sin(2*walk));
  const lean=sin(time*1.43)*.012+.031*step*this.motion;
  const slash=knife?envelope(0,.101,.128,.353,this.age):0;
  const swing=slash*this.sign;
  const bump=envelope(.725,.75,.751,.844);
  const push=knife?0:recoil*[1,.68,1.42,0][slot];
  const gun=frame(root,[
   dx-.073*lift-.024*inspect-.045*run+.057*lower-.244*slash+.005*push*this.sign,
   dy+.117*lift+.059*inspect-.047*run+.007*push-.53*lower+settle+.009*bump+.05*swing,
   (pistol?.545:.485)+.05*lift+.063*inspect-.038*push-.032*run+.14*slash],
   (knife?-.48:pistol?-.16:-.203)*free-.55*lift-.816*inspect-.23*run+.32*lower+.018*push*this.sign,
   (knife?-.29:.085)*free+(.118-.078*ads)*push+.12*lift+.15*inspect-.28*run-.59*lower-.053*bump+.31*swing,
   (knife?.34:-.076)*free+lean*free+.75*lift+inspect*(.77*sin(this.inspect*3.2)-.13)+.29*run+.51*lower-.032*push*this.sign+1.46*swing);
  const mag=frame(gun,[-.021*pull-.13*drop,-.165*pull-.348*drop,(pistol?-.074:.073)+.036*pull],.19*drop,.22*pull,.15*pull);
  const flip=knife?((draw?1-smooth(.045,.26,.268-swap):0)+smooth(.16,1.23,1.96-this.inspect)):0;
  this.flash=knife?0:1-smooth(.009,.055,this.age);
  this.muzzle=drawEquipment(gun,mag,cycle,this.flash,flip);
  drawArms(gun,mag,grab,cycle);
  Rig.draw(this.muzzle,this.flash)
 }
};
