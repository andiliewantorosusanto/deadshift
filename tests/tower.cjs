'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
vm.runInNewContext(`
const {sin,cos,PI,hypot,atan2,min,max,abs,random}=Math,clamp=(a,b,c)=>max(b,min(a,c));
const batches=[],View={},Loadout={shots:[],points:0,release(){}},Shop={open:false,toggle(){this.open=false}};
let won=false;
function part(...a){assert(a.every(Number.isFinite))}
function finish(win){won=win}
`+['engine/navigation','maps/geometry','maps/lobby','content/zombies','content/campaign','maps/interiors','maps/roof','maps/passage','maps/suites','maps/layouts','systems/run','enemies/behavior','systems/audio','systems/tower'].map(read).join('\n')+`
time=0;kills=0;hp=60;Tower.enter(1);
let goals=0;
for(let floor=1;floor<floors.length;floor++){
 assert.equal(Tower.level,floor);
 assert.equal(Loadout.points,0);
 if(!Tower.shelter){
  assert(foes.length>0,'No spawn on '+floor);
  for(const e of foes)assert(entries.some(([u,v,h])=>e.x===u&&e.z===v&&e.air===h));
 }
 for(const task of floors[floor].tasks){
  goals++;assert.equal(Tower.task,task);Tower.draw();
  const [kind,X,Z,_,seconds]=task;
  Hotel.update(x,z);
  if(kind==='stairs'){
   assert(Hotel.reachable(X,Z),'stairs '+floor);
   x=.31;z=15;Tower.y=Tower.vy=0;yaw=.16;pitch=-.14;
   let start=Tower.distance;
   for(let i=0;i<155;i++){
    const before=Tower.altitude;
    Tower.move(.02,0,.1);
    assert(abs(Tower.distance-start-(i+1)*.1)<.001,'walk '+floor+' '+z);
    assert(abs(Tower.altitude-before)<.06,[floor,z,Tower.altitude,before]);
    assert.equal(yaw,.16);assert.equal(x,.31);
    if(i===111)assert(Tower.safe)
   }
   assert.equal(Tower.level,floor+1);assert(!Tower.sealed);
   continue
  }
  if(kind==='jump'){
   assert(!Hotel.free(X,Z));
   if(Tower.index===0){x=X;z=Z-2;Tower.y=Tower.vy=0;Tower.grounded=true}
   // Run up to the end of the surface, then jump toward the next one.
   const dist=hypot(X-x,Z-z),dx=(X-x)/dist,dz=(Z-z)/dist;
   for(let k=0;k<8;k++){
    if(Hotel.floorAt(x+.1*dx,z+.1*dz)!==Tower.y)break;
    Tower.move(.016,.1*dx,.1*dz)
   }
   Tower.jump=true;
   for(let k=0;k<65;k++){
    const step=min(.099,hypot(x-X,z-Z));
    Tower.move(.016,step*dx,step*dz)
   }
   assert(Tower.grounded&&Tower.y>.65&&hypot(X-x,Z-z)<1,'landing '+task+' '+[x,z,Tower.y]);
  }else{
   assert(Hotel.free(X,Z),floor+' blocked '+task);
   assert(Hotel.reachable(X,Z),floor+' unreachable '+task);
   x=X;z=Z;Tower.y=0
  }
  if(kind==='gate')assert(!Hotel.free(X,Z+1.55));
  if(kind==='hunt')kills+=seconds;
  if(kind==='rest'){hp=10;Shop.open=true;assert(!foes.length)}
  if(seconds&&kind!=='hunt'){
   Tower.advance(seconds-.125);Tower.draw();assert.equal(Tower.task,task)
  }
  Tower.advance(.15);
  if(kind==='rest')assert(hp===100&&!Shop.open);
  if(kind==='gate')assert(Hotel.free(X,Z+1.55));
 }
}
assert(won);
// A small runner drops at a real opening, dodges, loses its burst to a stun
// and cannot hit the player through a closed safety door.
Tower.enter(6);foes=[];spawn(5);
const runner=foes[0];
assert(runner.air>0&&runner.hp===25);
for(let i=0;i<100;i++)updateEnemies(.016);
assert.equal(runner.air,0);
runner.dodge=.45;runner.lane=1;runner.stun=0;
updateEnemies(.02);assert(runner.hop>0);
runner.stun=.2;updateEnemies(.02);assert(!runner.dodge&&!runner.hop);
runner.sprint=.54;runner.stun=0;runner.decision=2;updateEnemies(.02);
assert(runner.sprint>0);runner.stun=.18;updateEnemies(.02);assert.equal(runner.sprint,0);
Tower.enter(8);assert(foes.some(e=>e.hp===330));
Tower.enter(4);hp=30;Tower.endRecovery();assert.equal(hp,30);
assert.equal(Tower.kind,'stairs');
console.log(goals+' objectives, including continuous stair travel and elevated routes');
`,{console,assert})
