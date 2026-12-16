'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(__dirname+'/../src/'+n+'.js','utf8');
vm.runInNewContext(`
const {sin,cos,PI,hypot,atan2,min,max,abs,random}=Math,clamp=(a,l,r)=>max(l,min(a,r));
const batches=[];function part(){}
`+['engine/navigation','maps/geometry','maps/lobby'].map(read).join('\n')+`
lobby();bake();
assert.equal(entries.length,12);
assert(!Hotel.clear(2,9,2,13));
assert(Hotel.clear(0,9,0,13));
assert(!Hotel.free(4,4));
assert(!Hotel.free(3.5,13));
let passed=0;
for(const [X,Z] of [[0,0],[13.45,0],[-13.45,0],[0,-13.45]]){
 assert(Hotel.free(X,Z));
 Hotel.update(X,Z);
 for(let [x,z] of entries){
  assert(Hotel.reachable(x,z));
  for(let i=0;i<640&&hypot(X-x,Z-z)>1.28;i++){
   let a=Hotel.direction(x,z,X,Z);
   [x,z]=Hotel.move(x,z,.08*sin(a),.08*cos(a),.24);
   assert(Hotel.free(x,z,.24));
  }
  assert(hypot(X-x,Z-z)<=1.28,JSON.stringify({x,z,X,Z}));
  passed++
 }
}
console.log(passed+' hotel routes passed');
`,{console,assert})
