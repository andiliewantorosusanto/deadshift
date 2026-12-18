'use strict';
function spawn(t){
 const choices=entries.filter(([u,v])=>hypot(u-x,v-z)>6&&Hotel.reachable(u,v)&&
  !foes.some(e=>!e.dead&&hypot(e.x-u,e.z-v)<1.6));
 if(!choices.length)return;
 const [X,Z,drop,sx=0,sz=0]=choices[Math.floor(random()*choices.length)];
 const variation=random(),skin=t===0&&variation<.32?3:types[t].skin;
 foes.push({t,sx,sz,drop,air:drop,fall:0,delay:.18+random()*.57,
  dodge:0,sprint:0,decision:.45+random()*1.3,x:X,z:Z,hp:types[t].hp,step:random()*6,wait:0,stun:0,dead:0,
  skin,variation,limp:random()<.5?-1:1,pace:.88+random()*.22})
}

function updateEnemies(dt){
 for(let e of foes){
 if(e.dead){e.dead+=dt;e.air=max(0,(e.air||0)-5*dt);e.hop=0;continue}
 let t=types[e.t],d=hypot(x-e.x,z-e.z)||.001;
 e.wait-=dt;e.stun=max(0,e.stun-dt);e.clock=(e.clock??e.step)+dt;
 if(e.delay>0){e.delay-=dt;continue}
 if(e.air>0){
  if(e.sx||e.sz){
   e.fall+=dt;
   e.air=e.drop*max(0,1-(e.fall/.64)**3);
  }else{
   e.fall+=dt*14;e.air=max(0,e.air-e.fall*dt)
  }
  if(!e.air){e.stun=.24;sound(104,41,.14,.065)}
  continue
 }
 const near=!Tower.safe&&Tower.y<1.32&&d<1.55&&Hotel.clear(e.x,e.z,x,z);
 const desired=near?atan2(x-e.x,z-e.z):Hotel.direction(e.x,e.z,x,z),delta=desired-(e.heading??desired);
 e.heading=(e.heading??desired)+atan2(sin(delta),cos(delta))*(1-Math.exp(-dt*6.8));
 if(e.pending&&e.wait<=.94){
  e.pending=false;
  if(near&&d<1.48&&hurt<=0&&!e.stun){
   hp-=t.damage;hurt=.47;sound(90,29,.31,.34);if(hp<=0){finish(false);return false}
  }
 }
 if(near&&d<1.32&&e.wait<=0&&!e.stun){e.wait=1.22;e.pending=true}
 if(e.chill>0)e.chill=max(0,e.chill-dt);
 e.decision-=dt;e.sprint=max(0,e.sprint-dt);e.dodge=max(0,e.dodge-dt);
 if(e.stun||e.pending){e.dodge=e.sprint=0}
 if(e.decision<=0&&!e.stun&&!e.pending&&d>2.1&&d<10&&Hotel.clear(e.x,e.z,x,z)){
  e.decision=1.65+random()*2;
  e.lane=random()<.5?-1:1;
  if(t.pace>1.55&&random()<.54)e.dodge=.48;
  else if(t.pace>=1)e.sprint=.55+random()*.44
 }
 e.hop=e.dodge?.43*sin(PI*e.dodge/.48):0;
 const walking=(!near||d>1.09)&&!e.stun&&!e.pending;
 e.motion=(e.motion??1)+(Number(walking)-(e.motion??1))*(1-Math.exp(-dt*12));
 if(walking){
  const stride=e.pace*(e.chill>0?e.chillFactor:1)*(1-.18*e.limp*sin(e.step));
  const move=min(near?d-1.06:1,dt*t.pace*stride*(e.sprint?1.58:1));
  // Probe the lateral lane before committing. Narrow doors still use the flow field.
  const side=e.dodge?e.lane*dt*3.55:move*e.limp*(d>2&&d<9?.43:.08);
  const dx=sin(desired)*move,dz=cos(desired)*move;
  const u=dx+cos(desired)*side,v=dz-sin(desired)*side;
  const clear=Hotel.free(e.x+u*2,e.z+v*2,.27);
  const [nx,nz]=Hotel.move(e.x,e.z,clear?u:dx,clear?v:dz,.24);
  e.step+=2*PI*hypot(nx-e.x,nz-e.z)/(t.height*(.976+e.variation*.048));
  e.x=nx;e.z=nz
 }
 for(let o of foes)if(e!==o&&!o.dead&&!o.air){
 let dx=e.x-o.x,dz=e.z-o.z,r=dx*dx+dz*dz;
 if(r<.61&&r>.00001){let f=dt*4*(.79/Math.sqrt(r)-1);[e.x,e.z]=Hotel.move(e.x,e.z,dx*f,dz*f,.24)}
 }
 }
 foes=foes.filter(e=>e.dead<1.15);
 return true
}
