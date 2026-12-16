'use strict';
// Run with node tests/animation.cjs. The WebGL upload is stubbed so this runs without a GPU.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,'../src/'+name+'.js'),'utf8');
const math=read('rig').split(' const program=')[0];
const game=read('game').split('function resize')[0];
vm.runInNewContext(math+`
 return {root,frame,point,mix,between,part(){},link(){},draw(){}}
})();
`+read('animation')+read('navigation')+game+`
function drawEquipment(gun,cell,cycle,flash){
 distance=Math.hypot(...cell[0].map((v,i)=>v-gun[0][i]));
 return Rig.point(gun,[0,0,.48])
}
function drawArms(){}
let x=0,z=0,phase=0,time=0,walk=0,focus=0,ammo=2,reload=0,fire=false,aim=false,
 cool=0,kick=0,slow=0,hit=0,hurt=0,tipTime=0,yaw=0,pitch=0,eyeY=1.58,
 foes=[],fx=[],spawnIn=99,tier=0,ac=null,pads=[[20,20]],keys={},distance;
function sound(){}
Loadout.reset();ammo=2;View.inspect=1.96;
step(.3);View.render();assert(View.inspect>0);
fire=true;step(.016);View.render();
assert.equal(View.inspect,0);assert.equal(ammo,1);assert.equal(View.flash,1);
fire=false;step(.24);View.render();assert.equal(View.flash,0);
loadMag();fire=true;
for(let i=0;i<60;i++){
 step(.02);View.render();assert.equal(ammo,1);
 if(i===29)assert(distance>.35);
 if(i===54)assert(distance<.1);
}
fire=false;step(.04);assert.equal(ammo,30);assert.equal(reload,0);
ammo=1;shoot();assert(reload>0);assert.equal(ammo,0);
step(1.3);assert.equal(ammo,30);
aim=true;step(.11);View.render();
assert(Math.abs(View.muzzle[0])<.001);
aim=false;ammo=7;loadMag();Loadout.choose(2);step(.16);
assert.equal(slot,2);assert.equal(ammo,15);assert.equal(reload,0);
shoot();assert.equal(ammo,15);step(.29);shoot();assert.equal(ammo,14);
Loadout.choose(1);Loadout.choose(3);step(.44);step(.44);assert.equal(slot,3);
shoot();View.render();assert.equal(View.flash,0);assert.equal(reload,0);
Loadout.choose(0);step(.45);assert.equal(ammo,7);
Loadout.choose(2);step(.45);assert.equal(ammo,14);
for(let i=0;i<4;i++){
 Loadout.choose(i);
 for(let f=0;f<32;f++){step(.016);View.render();assert(View.muzzle.every(Number.isFinite))}
 assert.equal(slot,i);assert(ammo<=Loadout.capacity[i]);
}
Impact.pop();step(.3);Impact.pop();assert.equal(Impact.chain,2);
step(1.6);Impact.pop();assert.equal(Impact.chain,1);
// A fragile neighbor and a second zombie behind the target must both be untouched.
let critHit=false,crit=0,xp=0,kills=0,orange=1,white=2,random=Math.random;
function traceInfected(e){return e.x===0?{distance:e.z,head:true}:null}
function pose(e){return {weak:[e.x,1.58,e.z]}}
for(tier=0;tier<4;tier++){
 const target={x:0,z:4,hp:90},near={x:.65,z:4,hp:1},behind={x:0,z:5,hp:185};
 foes=[behind,near,target];kills=crit=xp=0;slot=0;ammo=5;fx=[];Impact.reset();
 resolveAttack(false);
 assert(target.dead);assert.equal(near.hp,1);assert.equal(behind.hp,185);
 assert(!near.stun&&!behind.stun);assert.equal(kills,1);assert.equal(crit,1);
 assert.equal(xp,2);assert.equal(Impact.chain,1);
}
`,{assert,cos:Math.cos,sin:Math.sin,hypot:Math.hypot,min:Math.min,max:Math.max,
 PI:Math.PI,abs:Math.abs,clamp:(a,b,c)=>Math.min(c,Math.max(a,b))});
console.log('Inspect interrupt, recoil, reload lock, magazine travel, auto-reload, focus, swaps, ammo, streaks and single-target headshots passed.');
