'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,'../src/'+name+'.js'),'utf8');
const types=read('world').split('const types=')[1].split('let x,z,yaw')[0];
const rig=read('rig').split(' const program=')[0]+' return {frame,point,root};})();';
vm.runInNewContext(rig+'const types='+types+read('infected')+`
let x=0,z=0,total=0;
const {PI,abs,cos,sin,hypot,atan2,max,min}=Math;
const clamp=(n,l,h)=>min(h,max(n,l));
function check(e,pos,expected,melee=false){
 let o=[x,1.58,z],d=pos.map((v,i)=>v-o[i]);
 const hit=traceInfected(e,o,d.map(v=>v/hypot(...d)),melee);
 assert.equal(hit?.head,expected,JSON.stringify({e,pos,hit}));
 total++
}
for(let t=0;t<5;t++)for(let phase=0;phase<12;phase++)for(let dist of [1.2,4,11]){
 const e={t,step:phase*.53,variation:phase/12,limp:phase%2?1:-1,x:dist*.6,z:dist*.8,
 wait:phase%3===0?1:0,stun:phase%4===0?.08:0,dead:0};
 const p=pose(e);
 check(e,p.head.center,true);
 check(e,p.point(0,1.23,.03),false);
 check(e,p.point(0,.94,0),false);
 for(const j of [-1,1])check(e,Rig.point(p.bones[j<0?5:11],[.23*j*(1+.86*(p.build-1)),1.31,0]),false);
 check(e,p.point(.106,.59,.025),false);
 check(e,p.head.center,true,true);
 check(e,p.point(0,1.23,.03),false,true);
}
console.log(total+' head and body hit checks passed.');
`,{assert,console})
