'use strict';
const Loadout={
 limit:2,
 points:0,owned:[],reward:0,recent:0,pending:0,held:false,tap:0,
 count(){return this.owned.filter((v,i)=>v&&i!==3).length},
 loaded(i){return i===slot?ammo:this.rounds[i]},
 value(i){return weapons[i].cost+this.gear[i].spent},
 refund(i){return this.value(i)*.6},
 stats(i){
  const g=this.gear[i];
  return {id:i,power:Math.round(weapons[i].power*(1+g.damage*.35)),speed:weapons[i].speed*(1+g.velocity*.75),mod:g.mod}
 },
 earn(head,source){
  this.reward=(head?2:1)+(head&&source.id===2&&source.mod?1:0);
  this.points+=this.reward;this.recent=.95;
  if(source.id===3)hp=min(100,hp+(source.mod?18:8))
 },
 available(i){return Number.isInteger(i)&&i>=0&&i<weapons.length&&!this.swap},
 buy(i){
  if(!this.available(i))return false;
  if(!this.owned[i]){
   if(this.count()>=this.limit||this.points<weapons[i].cost)return false;
   this.points-=weapons[i].cost;this.owned[i]=true;this.rounds[i]=weapons[i].capacity;
   sound(380,980,.22,.12)
  }
  this.choose(i);return true
 },
 sell(i){
  if(!this.available(i)||!this.owned[i]||i===3)return false;
  this.points+=this.refund(i);this.owned[i]=false;
  this.rounds[i]=this.reserve[i]=0;this.gear[i]=this.blank();
  if(slot===i){
   slot=this.target=3;ammo=reload=kick=View.contact=View.inspect=0;
   this.release();View.age=1
  }
  return true
 },
 blank(){return {damage:0,velocity:0,mod:false,spent:0}},
 price(i,key){
  const g=this.gear[i];
  if(key==='ammo'&&i!==3&&this.reserve[i]<weapons[i].capacity*3)return weapons[i].pack;
  if(key==='damage'&&g.damage<2)return 10+g.damage*10;
  if(key==='velocity'&&i!==3&&!g.velocity)return 10;
  if(key==='mod'&&!g.mod)return 15;
  return 0
 },
 purchase(i,key){
  if(!this.available(i)||!this.owned[i])return false;
  const price=this.price(i,key);
  if(!price||this.points<price)return false;
  this.points-=price;
  if(key==='ammo'){
   this.reserve[i]=min(weapons[i].capacity*3,this.reserve[i]+weapons[i].capacity);
   if(slot===i&&!ammo)loadMag()
  }else{
   const g=this.gear[i];g.spent+=price;
   if(key==='mod')g.mod=true;else g[key]++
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
  this.gear=weapons.map(()=>this.blank());this.reserve=weapons.map(()=>0);
  this.reserve[2]=30;this.shots=[];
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
