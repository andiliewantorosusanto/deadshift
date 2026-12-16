'use strict';
function step(dt){
 Impact.age+=dt;Loadout.recent-=dt;
 if(View.contact>0){
  View.contact=max(0,View.contact-dt);
  if(!View.contact&&slot===3&&!Loadout.swap)advanceShot(makeShot(),0)
 }
 Loadout.update(dt);
 const freeze=min(slow,dt);
 slow-=freeze;
 const worldDt=dt-.91*freeze;
 time+=dt;cool-=dt;hit-=dt;hurt-=dt;tipTime-=dt;kick=max(0,kick-dt*7);
 focus+=((aim&&!Loadout.swap&&slot!==3?1:0)-focus)*min(1,dt*14);
 yaw+=dt*2.2*((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0));
 pitch=clamp(pitch+dt*1.2*((keys.ArrowUp?1:0)-(keys.ArrowDown?1:0)),-1.29,1.29);
 let u=(keys.KeyD?1:0)-(keys.KeyA?1:0),v=(keys.KeyW?1:0)-(keys.KeyS?1:0),speed=(aim?2.7:keys.ShiftLeft?6.2:4.25)*dt/max(1,hypot(u,v));
 Tower.move(dt,(v*sin(yaw)+u*cos(yaw))*speed,(v*cos(yaw)-u*sin(yaw))*speed);
 Hotel.update(x,z);
 View.update(dt,!!(u||v));
 if(u||v)walk+=speed*2.6;
 eyeY=1.58+Tower.y+.026*sin(walk*2);
 if(reload&&!Loadout.swap){
  const before=reload;
  reload=max(0,reload-dt);
  if(before>.922&&reload<=.922)sound(440,102,.094,.21);
  if(before>.316&&reload<=.316){sound(164,68,.16,.28);sound(0,0,.09,.09,true)}
  if(before>.211&&reload<=.211)sound(240,777,.175,.09);
  if(!reload){
   const n=min(Loadout.reserve[slot],weapons[slot].capacity-ammo);
   ammo+=n;Loadout.reserve[slot]-=n;sound(120,530,.14,.15)
  }}
 Loadout.trigger(dt);
 if(Loadout.shots.length)Loadout.shots=Loadout.shots.filter(s=>advanceShot(s,worldDt));
 dt=worldDt;
 Tower.wave(dt);
 if(!updateEnemies(dt))return;
 for(let f of fx){f.life-=dt;f.v[1]-=dt*10;for(let j=0;j<3;j++)f.p[j]+=dt*f.v[j]}
 fx=fx.filter(f=>f.life>0&&f.p[1]>0);
 Tower.advance(dt)
}
