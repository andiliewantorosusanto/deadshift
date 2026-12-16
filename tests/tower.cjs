'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
vm.runInNewContext(`
const {sin,cos,PI,hypot,atan2,min,max,abs,random}=Math,clamp=(a,b,c)=>max(b,min(a,c));
const batches=[],View={},Loadout={shots:[],points:0,release(){}},Shop={open:false,toggle(){this.open=false}};
let won=false;
function part(...a){assert(a.every(Number.isFinite))}
function finish(win){won=win}
`+['engine/navigation','maps/geometry','maps/lobby','content/zombies','content/campaign','maps/interiors','maps/roof','maps/layouts','systems/run','enemies/behavior','systems/audio','systems/tower'].map(read).join('\n')+`
time=0;kills=0;hp=60;Tower.enter(1);
let goals=0;
for(let floor=1;floor<floors.length;floor++){
 assert.equal(Tower.level,floor);assert(Hotel.free(x,z));
 assert.equal(Loadout.points,8*(floor-1));
 for(const task of floors[floor].tasks){
  goals++;
  assert.equal(Tower.task,task);Tower.draw();
  const [kind,X,Z,_,seconds]=task;
  Hotel.update(x,z);
  if(kind==='jump'){
   assert(!Hotel.free(X,Z));
   x=X;z=Z-1.8;
   assert(Hotel.free(x,z));Tower.y=Tower.vy=0;Tower.grounded=true;
   for(let i=0;i<25;i++)Tower.move(.02,0,.085);
   assert(z<Z-1);Tower.jump=true;
   for(let i=0;i<44;i++)Tower.move(.02,0,i<19?.085:0);
   assert(Tower.grounded&&Tower.y>.7);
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
assert(won);console.log(goals+' objectives passed through rooftop pickup');
`,{console,assert})
