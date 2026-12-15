'use strict';
const View={
 motion:0,sprint:0,swayX:0,swayY:0,inspect:0,age:1,flash:0,muzzle:[0,0,1],
 reset(){this.motion=this.sprint=this.swayX=this.swayY=this.inspect=this.flash=0;this.age=1},
 look(dx,dy){
  this.swayX=clamp(this.swayX-dx*.000071,-.019,.019);
  this.swayY=clamp(this.swayY+dy*.000054,-.014,.014)
 },
 update(dt,moving){
  this.age+=dt;
  this.motion+=(Number(moving)-this.motion)*(1-Math.exp(-dt*11));
  this.sprint+=(Number(!!(moving&&keys.ShiftLeft&&!aim&&!fire&&!keys.Space&&!reload))-this.sprint)*(1-Math.exp(-dt*10));
  this.swayX*=Math.exp(-dt*9);this.swayY*=Math.exp(-dt*9);
  if(fire||keys.Space)this.inspect=0;
  else if(reload||aim)this.inspect=max(0,min(.48,this.inspect)-dt*5);
  else this.inspect=max(0,this.inspect-dt)
 },
 render(){
  const {frame,root}=Rig;
  const smooth=(a,b,v)=>{let t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
  const t=reload?1-reload/1.22:0;
  const envelope=(a,b,c,d,u=t)=>smooth(a,b,u)-smooth(c,d,u);
  const lift=envelope(0,.23,.75,1),grab=envelope(.04,.235,.757,.94);
  const pull=envelope(.235,.355,.631,.752),drop=envelope(.324,.482,.518,.658);
  const inspect=envelope(0,.42,1.48,1.96,1.96-this.inspect);
  const recoil=Math.exp(-this.age*23)*cos(this.age*33);
  const cycle=1-smooth(.011,.098,this.age);
  const ads=focus*(1-lift)*(1-inspect),free=1-ads;
  const run=this.sprint*(1-lift)*(1-inspect),breath=sin(time*2.4),step=sin(walk);
  const dx=(.151+this.swayX+.003*cos(time*1.64)+step*this.motion*.011)*free;
  const dy=-.143+.042*ads+free*(.004*breath+this.swayY+.006*this.motion*sin(2*walk));
  const lean=sin(time*1.43)*.012+.027*step*this.motion;
  let gun=frame(root,[
    dx-.046*lift-.039*inspect-.042*run,
    dy+.075*lift+.059*inspect-.058*run+.007*recoil,
    .463+.023*lift+.063*inspect-.039*recoil-.022*run],
    -.218*free-.477*lift-.655*inspect-.21*run,
    .059*free+(.107-.055*ads)*recoil+.15*lift+.19*inspect-.32*run,
    -.09*free+lean*free-.58*lift+inspect*(.58*sin(this.inspect*3.2)-.15)+.26*run);
  let battery=frame(gun,[-.074-.112*pull-.085*drop,-.008-.105*pull-.39*drop,.04+.02*pull],.17*drop,.21*pull,.16*pull);
  this.flash=1-smooth(.014,.077,this.age);
  this.muzzle=drawLauncher(gun,battery,cycle,this.flash);
  drawArms(gun,battery,grab,cycle);
  Rig.draw(this.muzzle,this.flash)
 }
};
