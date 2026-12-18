'use strict';
// Keep pointer lock while shopping. Only the HUD changes until the player returns.
const Shop={
 open:false,index:0,message:'',confirm:false,
 toggle(){
  if(!this.open&&!Tower.safe){say('ARMORY   /   SAFE ROOMS & STAIR LANDINGS ONLY');return}
  if(!this.open&&(fire||keys.KeyH||Loadout.pending||View.contact)){say('RELEASE FIRE FIRST');return}
  if(!this.open&&Loadout.swap){say('FINISH SWITCHING FIRST');return}
  this.open=!this.open;this.index=slot;this.confirm=false;this.message='';
  fire=aim=false;keys={};Loadout.release();
  if(this.open)this.draw()
 },
 select(i){this.index=i;this.confirm=false;this.message='';this.draw()},
 act(key){
  if(!this.open||!Tower.safe)return;
  const L=Loadout,i=this.index,owned=L.owned[i];
  this.message='';
  if(key!=='sell')this.confirm=false;
  if(key==='equip'){
   if(L.buy(i)){this.toggle();return}
   this.message=L.position(weapons[i].slot)>=0?'SLOT OCCUPIED   /   Sell the current weapon first':'Need '+(weapons[i].cost-L.points)+' more PT'
  }else if(!owned)this.message='Purchase this weapon first';
  else if(key==='sell'){
   if(i===3)this.message='The knife stays with you';
   else if(!this.confirm){
    this.confirm=true;this.message='X again to sell for '+L.refund(i)+' PT.'
   }else if(L.sell(i)){
    this.confirm=false;this.message='Sold   /   '+weapons[i].name
   }
  }
  this.draw()
 },
 draw(){
  const L=Loadout,i=this.index,w=L.stats(i),owned=L.owned[i],knife=i===3;
  const k=min(W/930,H/555,1.36);
  h.clearRect(0,0,W,H);h.save();
  h.fillStyle='rgba(3,6,8,.83)';h.fillRect(0,0,W,H);
  h.translate(W/2,H/2);h.scale(k,k);h.translate(-450,-258);
  const amber='#ff9b59',paper='#eeeade',dim='#abb5ad',mint='#a3d3bb';
  function text(t,x,y,n=14,c=paper,right=false){
   h.font='bold '+n+'px monospace';h.fillStyle=c;h.textAlign=right?'right':'left';h.fillText(t,x,y)
  }
  function rect(x,y,width,height,color){h.fillStyle=color;h.fillRect(x,y,width,height)}
  rect(0,0,900,516,'#101516');rect(0,0,900,3,amber);
  text(Tower.rest?'RECOVERY   /   '+Math.ceil(Tower.duration-Tower.progress)+'s   /   HP '+Math.ceil(hp):'SAFE ZONE',24,29,12,dim);
  text('ARMORY',24,65,30);text(L.count()+' / '+L.limit+' GUNS    +    KNIFE',312,61,14,mint);
  text(L.points+' PT',875,63,26,amber,true);
  text('50 DAMAGE +1 PT    HEADSHOT +1 BONUS',24,90,13,dim);
  text('RESALE 60%    /    UNLIMITED RESERVE',875,90,13,dim,true);
  weapons.forEach(({name},j)=>{
   if(Math.floor(j/6)!==Math.floor(i/6))return;
   const y=110+(j%6)*54,active=i===j;
   rect(22,y,268,49,active?'#39291f':'#1b2223');rect(22,y,4,49,active?amber:'#465050');
   text(weapons[j].slot,36,y+29,16,active?amber:dim);text(name,60,y+21,15);
   text(weapons[j].mode,60,y+38,11,dim);
   text(j===slot?'IN HAND':L.owned[j]?'OWNED':weapons[j].cost+' PT',279,y+30,13,L.owned[j]?mint:amber,true)
  });
  text(weapons[i].name,313,134,22);
  text(owned?knife?'MELEE':L.loaded(i)+' / ∞':'BUY '+weapons[i].cost+' PT',873,133,16,amber,true);
  text(weapons[i].details,313,157,14,dim);
  const item=weapons[i];
  const category=['','PRIMARY','SECONDARY','KNIFE'][item.slot];
  text('SLOT '+item.slot+'   /   '+category,315,202,16,mint);
  text('DAMAGE  '+w.power+'      HEAD  ×'+w.head+'      MAG  '+(item.capacity||'—'),315,242,16);
  text(knife?'MELEE':'SPEED  '+w.speed+' m/s      RESERVE  ∞',315,273,15,dim);
  text('INNATE TRAIT',315,324,13,amber);
  text(item.modifier,315,353,15,mint);
  if(owned&&!knife)text('X   SELL   +'+L.refund(i)+' PT',315,408,15,this.confirm?amber:dim);
  text(owned?'ENTER   EQUIP':'ENTER   BUY & EQUIP',873,408,15,amber,true);
  text(this.message||'One primary, one secondary and a knife.',24,458,15,this.message?amber:mint);
  text('↑ ↓ / SCROLL   SELECT      ENTER / CLICK   BUY OR EQUIP      B   RETURN',24,492,14,dim);
  h.restore()
 }
};
