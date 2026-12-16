'use strict';
function spawn(t,X,Z){
 if(X==null){const choices=entries.filter(([u,v])=>hypot(u-x,v-z)>5&&Hotel.reachable(u,v));
 if(!choices.length)return;
 [X,Z]=choices[Math.floor(random()*choices.length)];X+=rand()*.6-.3;Z+=rand()*.52-.26}
 const variation=random(),skin=t===0&&variation<.32?3:types[t].skin;
 foes.push({t,x:X,z:Z,hp:types[t].hp,step:random()*6,wait:0,stun:0,dead:0,
  skin,variation,limp:random()<.5?-1:1,pace:.88+random()*.22})
}

function updateEnemies(dt){
 for(let e of foes){
 if(e.dead){e.dead+=dt;continue}
 let t=types[e.t],d=hypot(x-e.x,z-e.z)||.001;
 e.wait-=dt;e.stun=max(0,e.stun-dt);e.clock=(e.clock??e.step)+dt;
 const near=d<1.55&&Hotel.clear(e.x,e.z,x,z);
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
 const walking=(!near||d>1.09)&&!e.stun&&!e.pending;
 e.motion=(e.motion??1)+(Number(walking)-(e.motion??1))*(1-Math.exp(-dt*12));
 if(walking){
  const stride=e.pace*(e.chill>0?e.chillFactor:1)*(1-.18*e.limp*sin(e.step));
  const move=min(near?d-1.06:1,dt*t.pace*stride);
  const [nx,nz]=Hotel.move(e.x,e.z,sin(desired)*move,cos(desired)*move,.24);
  e.step+=2*PI*hypot(nx-e.x,nz-e.z)/(t.height*(.976+e.variation*.048));
  e.x=nx;e.z=nz
 }
 for(let o of foes)if(e!==o&&!o.dead){
 let dx=e.x-o.x,dz=e.z-o.z,r=dx*dx+dz*dz;
 if(r<.61&&r>.00001){let f=dt*4*(.79/Math.sqrt(r)-1);[e.x,e.z]=Hotel.move(e.x,e.z,dx*f,dz*f,.24)}
 }
 }
 foes=foes.filter(e=>e.dead<1.15);
 return true
}
