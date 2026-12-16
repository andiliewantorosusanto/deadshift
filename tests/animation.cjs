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
 foes=[],fx=[],spawnIn=99,hp=100,ac=null,pads=[[20,20]],keys={},distance;
const Tower={y:0,move(){},wave(){},advance(){}};
function sound(){}
function say(){}
Loadout.reset();assert.equal(slot,2);assert.equal(Loadout.points,0);
assert(!Loadout.buy(0));Loadout.choose(1);assert.equal(Loadout.swap,0);
const stats=JSON.stringify([Loadout.power,Loadout.period,Loadout.capacity]);
fire=true;for(let i=0;i<32;i++)step(.02);
assert.equal(ammo,14);fire=false;step(.02);
Loadout.points=80;assert(Loadout.buy(1));assert.equal(Loadout.points,30);
step(.5);fire=true;for(let i=0;i<36;i++)step(.02);
assert.equal(ammo,27);fire=false;step(.02);
assert(Loadout.buy(1));assert.equal(Loadout.points,30);
assert(!Loadout.buy(0));assert.equal(Loadout.count(),2);
assert(Loadout.sell(1));assert.equal(slot,3);assert.equal(Loadout.points,60);
Loadout.points=30;
assert(Loadout.buy(0));step(.5);assert.equal(Loadout.points,0);
fire=true;for(let i=0;i<30;i++)step(.02);
assert(ammo<27);fire=false;step(.4);
assert.equal(stats,JSON.stringify([Loadout.power,Loadout.period,Loadout.capacity]));
Loadout.reset();assert(!Loadout.owned[0]&&!Loadout.owned[1]);
Loadout.points=100;Loadout.buy(0);step(.5);
assert(Loadout.purchase(0,'ammo'));assert(Loadout.purchase(0,'ammo'));
ammo=2;View.inspect=1.96;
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
Loadout.choose(0);Loadout.choose(3);step(.46);step(.44);assert.equal(slot,3);
shoot();View.render();assert.equal(View.flash,0);assert.equal(reload,0);
Loadout.choose(0);step(.45);assert.equal(ammo,7);
Loadout.choose(2);step(.45);assert.equal(ammo,14);
Loadout.points=300;
for(let i=0;i<6;i++){
 if(!Loadout.owned[i]){
  assert(Loadout.sell(Loadout.owned.findIndex((v,j)=>v&&j!==2&&j!==3)));
  assert(Loadout.buy(i))
 }else Loadout.choose(i);
 for(let f=0;f<32;f++){step(.016);View.render();assert(View.muzzle.every(Number.isFinite))}
 assert.equal(slot,i);assert(ammo<=Loadout.capacity[i]);
}
Impact.pop();step(.3);Impact.pop();assert.equal(Impact.chain,2);
step(1.6);Impact.pop();assert.equal(Impact.chain,1);
// A fragile neighbor and a second zombie behind the target must both be untouched.
let critHit=false,crit=0,kills=0,orange=1,white=2,random=Math.random;
function traceInfected(e){return e.x===0?{distance:e.z,head:!e.body}:null}
function pose(e){return {weak:[e.x,1.58,e.z]}}
for(slot=0;slot<6;slot++){
 const target={x:0,z:1.5,hp:90},near={x:.65,z:1.5,hp:1},behind={x:0,z:2,hp:185};
 foes=[behind,near,target];kills=crit=Loadout.points=0;hp=95;ammo=5;fx=[];Impact.reset();
 advanceShot(makeShot(),.2);
 assert(target.dead);assert.equal(near.hp,1);assert.equal(behind.hp,185);
 assert(!near.stun&&!behind.stun);assert.equal(kills,1);assert.equal(crit,1);
 assert.equal(Loadout.points,2);assert.equal(ammo,5);
 assert.equal(hp,slot===3?100:95);
 damage(target,1);assert.equal(Loadout.points,2);
 damage(near,1);assert.equal(Loadout.points,3);assert.equal(Impact.chain,1);
}
// Per-item investment, ammo conservation, sale and reset.
Loadout.reset();Loadout.points=130;reload=cool=0;foes=[];
assert(!Loadout.sell(3));assert(!Loadout.purchase(3,'ammo'));
assert(Loadout.purchase(2,'damage'));assert.equal(Loadout.stats(2).power,73);
assert.equal(Loadout.stats(0).power,49);
const old=makeShot();
assert(Loadout.purchase(2,'velocity'));assert(!Loadout.purchase(2,'velocity'));
assert(Loadout.purchase(2,'mod'));assert(Loadout.purchase(2,'ammo'));
assert.equal(Loadout.reserve[2],45);assert(!Loadout.purchase(2,'ammo'));
assert.equal(Loadout.refund(2),30);
const speedy=makeShot();assert.equal(speedy.speed,84);assert.equal(old.speed,48);
const mobile={x:0,z:4,hp:145};foes=[mobile];kills=0;
assert(advanceShot(old,.06));assert.equal(mobile.hp,145);
assert(!advanceShot(speedy,.06));assert.equal(kills,1);
assert.equal(Loadout.points,95);
assert(Loadout.sell(2));assert.equal(Loadout.points,125);
assert(!Loadout.sell(2));assert.equal(Loadout.stats(2).power,54);
assert(Loadout.buy(2));foes=[];step(.5);assert.equal(ammo,15);
assert.equal(Loadout.reserve[2],0);ammo=0;loadMag();assert.equal(reload,0);
assert(Loadout.purchase(2,'ammo'));step(1.3);
assert.equal(ammo,15);assert.equal(Loadout.reserve[2],0);
ammo=9;Loadout.reserve[2]=2;loadMag();step(1.3);
assert.equal(ammo,11);assert.equal(Loadout.reserve[2],0);
Loadout.reset();assert.equal(Loadout.points,0);assert.equal(Loadout.reserve[2],30);
assert.equal(Loadout.shots.length,0);
const types=[['TEST',185]];
function checkMod(id,health){
 slot=id;Loadout.gear[id].mod=true;
 const e={x:0,z:1,hp:health,t:0,body:true};foes=[e];
 advanceShot(makeShot(),.2);return e
}
assert(checkMod(0,90).dead);
assert(checkMod(5,185).dead);assert.equal(checkMod(5,184).hp,72);
const chilled=checkMod(4,185);assert.equal(chilled.chill,2);assert.equal(chilled.chillFactor,.25);
hp=50;checkMod(3,80);assert.equal(hp,68);
slot=1;ammo=3;cool=0;Loadout.gear[1].mod=true;
fire=true;Loadout.trigger(.01);fire=false;
for(let n=0;n<2;n++){cool=0;Loadout.trigger(.1)}
assert.equal(Loadout.shots.map(s=>s.power).join(','),'36,36,72');
assert.equal(ammo,0);assert(!reload);
Loadout.reset();
`,{assert,cos:Math.cos,sin:Math.sin,hypot:Math.hypot,min:Math.min,max:Math.max,
 PI:Math.PI,abs:Math.abs,clamp:(a,b,c)=>Math.min(c,Math.max(a,b))});
console.log('Inspect interrupt, recoil, reload lock, magazine travel, auto-reload, focus, swaps, ammo, streaks, shop, fire modes and single-target headshots passed.');
