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
`+read('animation')+game+`
function drawLauncher(gun,cell,cycle,flash){
 distance=Math.hypot(...cell[0].map((v,i)=>v-gun[0][i]));
 return Rig.point(gun,[0,0,.48])
}
function drawArms(){}
let x=0,z=0,phase=0,time=0,walk=0,focus=0,ammo=2,reload=0,fire=false,aim=false,
 cool=0,kick=0,slow=0,hit=0,hurt=0,tipTime=0,yaw=0,pitch=0,eyeY=1.58,
 foes=[],fx=[],spawnIn=99,tier=0,mags=[16],pads=[[20,20]],keys={},distance;
function sound(){}
View.inspect=1.96;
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
fire=false;step(.04);assert.equal(ammo,16);assert.equal(reload,0);
ammo=1;shoot();assert(reload>0);assert.equal(ammo,0);
step(1.3);assert.equal(ammo,16);
aim=true;step(.11);View.render();
assert(Math.abs(View.muzzle[0])<.001);
`,{assert,cos:Math.cos,sin:Math.sin,hypot:Math.hypot,min:Math.min,max:Math.max,
 PI:Math.PI,abs:Math.abs,clamp:(a,b,c)=>Math.min(c,Math.max(a,b))});
console.log('Inspect interrupt, recoil, reload lock, cell travel, auto-reload and focus passed.');
