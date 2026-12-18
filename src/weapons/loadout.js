'use strict';
const Loadout={
 limit:2,
 points:0,owned:[],reward:0,recent:0,pending:0,held:false,tap:0,
 count(){return this.owned.filter((v,i)=>v&&i!==3).length},
 loaded(i){return i===slot?ammo:this.rounds[i]},
 position(n){return weapons.findIndex((w,i)=>w.slot===n&&this.owned[i])},
 equip(n){
  const i=this.position(n);
  if(i<0){say('EMPTY SLOT   /   VISIT A SAFE ROOM');return}
  this.choose(i)
 },
 refund(i){return weapons[i].cost*.6},
 stats(i){
  const {power,speed,head}=weapons[i];
  return {id:i,power,speed,head}
 },
 earn(amount,head,source){
  // Preserve fractional credit across shots. Overkill earns no points.
  this.credit+=amount;
  this.reward=Math.floor(this.credit/50)+(head?(source.id===2?2:1):0);
  this.credit%=50;
  this.points+=this.reward;this.recent=.95;this.lastDamage=amount
 },
 available(i){return Tower.safe&&Number.isInteger(i)&&i>=0&&i<weapons.length&&!this.swap},
 buy(i){
  if(!this.available(i))return false;
  if(!this.owned[i]){
   if(this.position(weapons[i].slot)>=0||this.points<weapons[i].cost)return false;
   this.points-=weapons[i].cost;this.owned[i]=true;this.rounds[i]=weapons[i].capacity;
   sound(380,980,.22,.12)
  }
  this.choose(i);return true
 },
 sell(i){
  if(!this.available(i)||!this.owned[i]||i===3)return false;
  this.points+=this.refund(i);this.owned[i]=false;
  this.rounds[i]=0;
  if(slot===i){
   slot=this.target=3;ammo=reload=kick=View.contact=View.inspect=0;
   this.release();View.age=1
  }
  return true
 },
 release(){this.tap=this.pending=0;this.held=false},
 trigger(dt){
  const down=!!(fire||keys.KeyH);
  if(down&&!this.held)this.tap=.12;
  this.held=down;
  if(this.swap||reload){this.tap=this.pending=0;return}
  if(cool<=0){
   if(slot===1&&this.tap&&!this.pending){this.pending=min(3,ammo);this.sequence=0}
   if(this.pending||this.tap||((slot===0||slot===3||slot===4)&&down)){
    if(this.pending){this.pending--;this.sequence++}
    this.tap=0;shoot();
    if(slot===1&&!this.pending)cool=.32
   }
  }
  this.tap=max(0,this.tap-dt)
 },
 rounds:[],target:0,swap:0,queued:-1,
 reset(){
  slot=this.target=2;this.rounds=weapons.map(()=>0);ammo=weapons[2].capacity;
  this.credit=this.lastDamage=0;this.shots=[];
  this.swap=this.points=this.reward=this.recent=0;this.duration=.42;this.queued=-1;
  this.owned=weapons.map((_,i)=>i===2||i===3);this.release()
 },
 choose(i){
  if(!Number.isInteger(i)||i<0||i>=weapons.length)return;
  if(!this.owned[i]){say('B   /   UNLOCK '+weapons[i].name+'   '+weapons[i].cost+' PT');return}
  if(this.swap){this.queued=i;return}
  if(i===slot)return;
  this.pending=this.tap=0;this.target=i;this.swap=weapons[i].swap;this.duration=this.swap;
  View.inspect=0;
  sound(0,0,.114,.045,true);
 },
 update(dt){
  if(!this.swap)return;
  let last=this.swap;
  this.swap=max(0,last-dt);
  if(last>.268&&this.swap<=.268){
   reload=0;this.rounds[slot]=ammo;slot=this.target;ammo=this.rounds[slot];
   View.age=1;kick=0;
   sound(0,0,.08,.047,true);sound(slot===3?1350:420,158,.103,.107)
  }
  if(last>.079&&this.swap<=.079)sound(slot===3?1900:680,290,.081,.12);
  if(!this.swap){
   let i=this.queued;this.queued=-1;this.choose(i);
   if(!ammo&&slot!==3)loadMag()
  }
 }
};
let slot=2;
