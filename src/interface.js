function hud(gx,gz){
 let cx=W/2,cy=H/2,teal='#bad9cb',hot='#ec995f',paper='#fff7e8';
 h.clearRect(0,0,W,H);
 let grad=h.createRadialGradient(cx,cy,H*.18,cx,cy,W*.64);grad.addColorStop(0,'transparent');grad.addColorStop(1,hurt>0?'rgba(190,20,5,.74)':'rgba(0,6,9,.79)');h.fillStyle=grad;h.fillRect(0,0,W,H);
 for(const [lx,lz,ly,park] of lights){
  const u=lx-x,w=lz-z,v=ly-eyeY,d=u*sin(yaw)+w*cos(yaw),q=d*cos(pitch)+v*sin(pitch);
  if(q<.6||Hotel.limit([x,eyeY,z],[u,v,w],1)<.998)continue;
  const px=cx+(u*cos(yaw)-w*sin(yaw))*F/q,py=cy-(v*cos(pitch)-d*sin(pitch))*F/q,r=F*(park?1.86:1.09)/q;
  const glow=h.createRadialGradient(px,py,0,px,py,r);
  glow.addColorStop(0,'#ffdc9d94');glow.addColorStop(.23,'#ff993526');glow.addColorStop(1,'#ff741600');
  h.fillStyle=glow;h.fillRect(px-r,py-r,2*r,2*r)
 }
 h.shadowColor='#020506';h.shadowBlur=3;
 function txt(t,u,v,n=14,c=paper,align='left'){h.fillStyle=c;h.font='bold '+n+'px Consolas, monospace';h.textAlign=align;h.fillText(t,u,v)}
 function bar(u,v,r,p,c){h.fillStyle='#162327';h.fillRect(u,v,r,5);h.fillStyle=c;h.fillRect(u,v,r*clamp(p,0,1),5)}
 const T=Tower,kind=T.kind,dist=hypot(gx-x,gz-z),angle=atan2(gx-x,gz-z)-yaw;
 const timed=kind==='rest'||kind==='survive',hold=kind==='hold'||kind==='gate';
 const count=kind==='hunt'?'   '+min(T.duration,kills-T.startKills)+'/'+T.duration:
  timed||hold?'   '+Math.ceil(max(0,T.duration-T.progress))+'s':'';
 txt('F'+String(T.level).padStart(2,'0')+' / 12   '+floors[T.level][0],32,40,14,teal);
 txt(T.task[3].toUpperCase()+count,32,69,19);
 const total=floors[T.level].length-1;
 bar(32,83,246,(T.index+T.fraction)/total,teal);
 const hint=T.rest?'B SHOP   /   E LEAVE EARLY':kind==='jump'?'SPACE   /   LAND ON THE STRIPES':
  kind==='hunt'?'ELIMINATE THE INFECTED':kind==='survive'?'STAY ALIVE   /   KEEP MOVING':
  hold&&dist<1.55?'HOLD POSITION':T.carry?'CARRYING   /   REACH THE RING':kind==='board'?'ENTER THE LANDING ZONE':'REACH THE RING';
 txt(hint,32,110,13,T.carry?hot:teal);
 if(dist>=1.55&&!timed&&kind!=='hunt'){
 let behind=cos(angle)<=0,u=behind?(sin(angle)>0?W-52:52):clamp(cx+F*Math.tan(angle),52,W-52);
 txt((u<=52?'◀ ':u>=W-52?'▶ ':'◆ ')+Math.ceil(dist)+'m',u,H*.32,16,teal,'center')
 }
 txt('✚  '+Math.ceil(hp),32,H-49,28,hp<35?hot:paper);bar(32,H-31,166,hp/100,hot);
 txt(Loadout.names[slot]+'   /   '+Loadout.modes[slot],W-32,H-88,15,hot,'right');
 txt(reload?'RELOADING':slot===3?'MELEE':ammo+' / '+Loadout.reserve[slot],W-32,H-47,30,paper,'right');
 const labels=Loadout.names.map((n,i)=>Loadout.owned[i]?(i+1)+' '+(i===3?'KNIFE':n):'');
 let offset=0;
 for(let i=labels.length-1;i>=0;i--)if(labels[i]){
  txt(labels[i],W-32-offset,H-116,12,i===Loadout.target?paper:'#afa99e','right');
  offset+=labels[i].length*7+15
 }
 if(slot!==3&&!Loadout.reserve[slot]&&!reload)txt(ammo?'NO RESERVE   /   B TO RESTOCK':'EMPTY   /   B FOR AMMO   •   4 KNIFE',W-32,H-141,13,hot,'right');
 bar(W-202,H-31,170,reload?1-reload/1.22:slot===3?1:ammo/Loadout.capacity[slot],hot);
 txt(Loadout.points+' PT    [B] ARMORY',W-32,42,16,hot,'right');
 if(Loadout.recent>0)txt('+'+Loadout.reward+' PT',W-32,69,15,teal,'right');
 txt('F   /   LIGHT '+(flashlight?'ON':'OFF'),32,H-91,12,flashlight?teal:hot);
 if(debug)txt(kills+' DOWN   /   '+crit+' HEADSHOTS',W-32,93,14,paper,'right');
 if(tipTime>0)txt(tip,cx,H*.22,16,teal,'center');
 for(let e of foes)if(!e.dead){
 let [u,v,w]=pose(e).weak;u-=x;w-=z;v-=eyeY;let d=u*sin(yaw)+w*cos(yaw),l=u*cos(yaw)-w*sin(yaw),q=d*cos(pitch)+v*sin(pitch);
 if(q>0.2){
 let px=cx+l*F/q,py=cy-(v*cos(pitch)-d*sin(pitch))*F/q,r=min(100,F*.31/q);
 if(debug&&hypot(px-cx,py-cy)<r*.9)txt(types[e.t][0],cx,cy-54,12,hot,'center')
 }
 if(hypot(l,d)<5&&d<hypot(l,d)*.78){
 let a=atan2(l,d);h.strokeStyle=hot;h.lineWidth=3;h.beginPath();h.arc(cx,cy,93,a-1.67,a-1.47);h.stroke()
 }}
 if(View.flash>.01){
 let [mx,my,mz]=View.muzzle;
 let X=cx+.82*H*mx/mz,Y=cy-.82*H*my/mz,r=H*.167*View.flash;
 let burn=h.createRadialGradient(X,Y,0,X,Y,r);
 burn.addColorStop(0,'#ffffee');burn.addColorStop(.15,'#ffce74ee');burn.addColorStop(.44,'#ff8e3444');burn.addColorStop(1,'#ff790000');
 h.fillStyle=burn;h.fillRect(X-r,Y-r,r*2,r*2)
 }
 h.save();h.translate(cx,cy);h.fillStyle=paper;h.fillRect(-1,-1,2,2);
 for(let i=0;i<4;i++){h.fillStyle=paper;h.fillRect(6+kick*6,-.65,5,1.3);if(hit>0&&!critHit){h.save();h.rotate(.785);h.fillStyle=critHit?hot:paper;h.fillRect(11,-1.5,12,3);h.restore()}h.rotate(PI/2)}h.restore();
 if(Impact.age<.6){
  let u=Impact.age,alpha=1-smooth(.31,.6,u);
  h.save();h.translate(cx,cy);h.globalAlpha=alpha;
  let r=11+19*Math.exp(-u*24);
  h.shadowBlur=8;h.shadowColor='#ff5919';
  for(let j=0;j<4;j++){
   h.rotate(j===0?PI*.25:PI*.5);
   h.fillStyle='#ff7736';h.fillRect(r,-2.1,13,4.2);h.fillStyle='#fff8d4';h.fillRect(r,-.85,10,1.7)
  }
  h.restore();
  h.save();h.globalAlpha=alpha;
  let bump=12*Math.exp(-u*22);
  let label='HEADSHOT'+(Impact.chain>1?'  ×'+Impact.chain:'');
  txt(label,cx,cy+57+bump,16,hot,'center');
  h.restore()
 }
 if(T.level>1&&T.elapsed<.55){
  const side=W*.5*(1-smooth(.03,.55,T.elapsed));
  h.fillStyle='#101617';h.fillRect(0,0,side,H);h.fillRect(W-side,0,side,H);
  h.fillStyle='#b19666';h.fillRect(side,0,2,H);h.fillRect(W-side-2,0,2,H)
 }
 if(debug){
 h.fillStyle='#061011df';h.fillRect(20,130,251,127);
 [fps+' FPS   '+(1000/fps).toFixed(1)+' ms   '+gl.drawingBufferWidth+'x'+gl.drawingBufferHeight,foes.length+' AI   '+instances+' instances',fx.length+' / 280 particles','X '+x.toFixed(1)+'   Z '+z.toFixed(1)+'   PT '+Loadout.points,'F4 resolution   F6 +5 foes'].forEach((s,i)=>txt(s,32,152+i*22,13,teal))
 }
}
// Keep pointer lock while shopping. Only the HUD changes until the player returns.
const Shop={
 open:false,index:0,message:'',confirm:false,
 toggle(){
  if(!this.open&&Loadout.swap){say('FINISH SWITCHING FIRST');return}
  this.open=!this.open;this.index=slot;this.confirm=false;this.message='';
  fire=aim=false;keys={};Loadout.release();
  if(this.open)this.draw()
 },
 select(i){this.index=i;this.confirm=false;this.message='';this.draw()},
 act(key){
  const L=Loadout,i=this.index,owned=L.owned[i];
  this.message='';
  if(key!=='sell')this.confirm=false;
  if(key==='equip'){
   if(L.buy(i)){this.toggle();return}
   this.message=L.count()>=L.limit?'CARRY LIMIT   /   Sell a gun first':'Need '+(L.cost[i]-L.points)+' more PT'
  }else if(!owned)this.message='Purchase this weapon first';
  else if(key==='sell'){
   if(i===3)this.message='The knife stays with you';
   else if(!this.confirm){
    this.confirm=true;this.message='X again to sell for '+L.refund(i)+' PT. Ammo and upgrades will be lost.'
   }else if(L.sell(i)){
    this.confirm=false;this.message='Sold   /   '+L.names[i]
   }
  }else{
   const price=L.price(i,key);
   if(!price)this.message='Unavailable or at maximum';
   else if(!L.purchase(i,key))this.message='Need '+(price-L.points)+' more PT';
   else{this.message=key==='ammo'?'Reserve stocked':'Upgrade installed';sound(470,870,.16,.09)}
  }
  this.draw()
 },
 draw(){
  const L=Loadout,i=this.index,g=L.gear[i],w=L.stats(i),owned=L.owned[i],knife=i===3;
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
  text(Tower.rest?'RECOVERY   /   '+Math.ceil(Tower.duration-Tower.progress)+'s   /   HP '+Math.ceil(hp):'HOTEL ORISON   /   PAUSED',24,29,12,dim);
  text('ARMORY',24,65,30);text(L.count()+' / 2 GUNS    +    KNIFE',312,61,14,mint);
  text(L.points+' PT',875,63,26,amber,true);
  text('KILL +1    HEADSHOT +2    FLOOR +8',24,90,13,dim);
  text('RESALE 60%   /   AMMO EXCLUDED',875,90,13,dim,true);
  L.names.forEach((name,j)=>{
   const y=110+j*54,active=i===j;
   rect(22,y,268,49,active?'#39291f':'#1b2223');rect(22,y,4,49,active?amber:'#465050');
   text(j+1,36,y+29,16,active?amber:dim);text(name,60,y+21,15);
   text(L.modes[j],60,y+38,11,dim);
   text(j===slot?'IN HAND':L.owned[j]?'OWNED':L.cost[j]+' PT',279,y+30,13,L.owned[j]?mint:amber,true)
  });
  text(L.names[i],313,134,22);
  text(owned?knife?'MELEE':L.loaded(i)+' + '+L.reserve[i]+' RESERVE':'BUY '+L.cost[i]+' PT',873,133,16,amber,true);
  text(L.details[i],313,157,14,dim);
  function row(y,code,label,key){
   let cost=L.price(i,key);
   rect(311,y,565,37,'#1b2223');
   text(code,324,y+24,15,owned&&cost?amber:dim);text(label,360,y+24);
   text(cost?cost+' PT':'MAX',860,y+24,14,cost>0&&cost<=L.points?mint:dim,true)
  }
  const next=Math.round(L.power[i]*(1+.35*(g.damage+1)));
  row(175,'D','Damage   '+w.power+(g.damage<2?' → '+next:'')+'   /   '+g.damage+' of 2','damage');
  if(!knife){
   row(218,'V','Speed   '+w.speed+(g.velocity?'':' → '+w.speed*1.75)+' units/s','velocity');
   const pack=min(L.capacity[i],3*L.capacity[i]-L.reserve[i]);
   row(261,'A','Reserve   +'+pack+'   /   '+L.reserve[i]+' of '+3*L.capacity[i],'ammo')
  }else text('Always carried   /   No ammo required',324,254,14,mint);
  row(304,'M',g.mod?'Signature installed':'Signature modifier','mod');
  text(L.mods[i],315,364,14,g.mod?mint:paper);
  if(owned&&!knife)text('X   SELL   +'+L.refund(i)+' PT',315,408,15,this.confirm?amber:dim);
  text(owned?'ENTER   EQUIP':'ENTER   BUY & EQUIP',873,408,15,amber,true);
  text(this.message||'Upgrades apply only to the selected weapon for this run.',24,458,15,this.message?amber:mint);
  text('1–6 / SCROLL   SELECT      ENTER / CLICK   BUY OR EQUIP      B   RETURN',24,492,14,dim);
  h.restore()
 }
};
function overlay(t,msg,action){
 Shop.open=false;Loadout.release();
 playing=false;fire=aim=false;keys={};$('title').textContent=t;$('brief').textContent=msg;$('start').textContent=action+'    →';$('menu').style.display='flex';if(document.pointerLockElement)document.exitPointerLock()
}
let paused=false;
function finish(win){paused=false;overlay(win?'EXTRACTED':'OVERRUN','Floor '+Tower.level+' · '+kills+' kills · '+crit+' headshots · '+Math.floor(time)+' seconds. '+(win?'Helicopter extraction complete.':'Keep moving and aim for the head.'),'Retry')}
function pause(){if(playing){paused=true;overlay('PAUSED','Your floor and gear are saved for this run.','Resume')}}
$('start').onclick=()=>{
 if(!ac){ac=new AudioContext();noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=random()*2-1}
 ac.resume();if(!paused)reset();stamp=performance.now();frames=0;paused=false;playing=true;$('menu').style.display='none';ui.requestPointerLock?.()?.catch(()=>say('ARROWS TO TURN   /   CLICK TO RETRY MOUSE LOCK'))
};
document.onpointerlockchange=()=>{if(!document.pointerLockElement)pause()};
onblur=pause;oncontextmenu=e=>e.preventDefault();
onmousedown=e=>{if(!playing)return;
 if(Shop.open){if(e.button===0)Shop.act('equip');return}
 if(e.button===0)Loadout.tap=.12;
 if(!document.pointerLockElement)ui.requestPointerLock?.()?.catch(()=>{});if(e.button===0)fire=true;if(e.button===2)aim=true};
onmouseup=e=>{if(!e.button)fire=false;if(e.button===2)aim=false};
onmousemove=e=>{if(playing&&!Shop.open){View.look(e.movementX,e.movementY);let m=.0021*(1-focus*.38);yaw+=e.movementX*m;pitch=clamp(pitch-e.movementY*m,-1.29,1.29)}};
onkeydown=e=>{
 if(!playing||e.repeat)return;
 if(e.code==='KeyB'){Shop.toggle();return}
 if(Shop.open){
  if(/^Digit[1-6]$/.test(e.code))Shop.select(Number(e.code.slice(-1))-1);
  const action={Enter:'equip',KeyD:'damage',KeyV:'velocity',KeyM:'mod',KeyA:'ammo',KeyX:'sell'}[e.code];
  if(action)Shop.act(action);
  if(e.code==='Escape')Shop.toggle();
  return
 }
 keys[e.code]=true;
 if(e.code==='Space'){e.preventDefault();Tower.jump=true}
 if(e.code==='KeyH')Loadout.tap=.12;
 if(e.code==='KeyE'&&Tower.rest){Tower.enter(Tower.level+1);return}
 if(/^Digit[1-6]$/.test(e.code))Loadout.choose(+e.code.slice(-1)-1);
 if(!Loadout.swap&&e.code==='KeyV'&&!reload&&!fire&&!keys.KeyH&&!aim&&!View.inspect)View.inspect=1.96;
 if(e.code==='KeyF'){flashlight=!flashlight;sound(820,140,.048,.08)}
 if(e.code==='KeyR')loadMag();if(e.code==='Escape')pause();
 if(['F3','F4','F6'].includes(e.code))e.preventDefault();
 if(e.code==='F3')debug=!debug;
 if(e.code==='F4'){scale=scale===1?1.25:scale===1.25?.75:1;resize()}
 if(debug&&!Tower.rest&&e.code==='F6')for(let i=0;i<5&&foes.length<38;i++)spawn(i)
};
onwheel=e=>{
 if(!playing||!e.deltaY)return;
 e.preventDefault();
 const n=Loadout.names.length,dir=e.deltaY>0?1:n-1;
 if(Shop.open){Shop.select((Shop.index+dir)%n);return}
 let next=Loadout.target;
 do{next=(next+dir)%n}while(!Loadout.owned[next]);
 Loadout.choose(next)
};
onkeyup=e=>keys[e.code]=false;
addEventListener('resize',()=>{if(Shop.open)Shop.draw()});
let last=0,shopClock=0;
function tick(now){
 let dt=min(.06,(now-last)/1000);last=now;
 if(playing&&Shop.open&&Tower.rest){
  const remaining=Math.ceil(Tower.duration-Tower.progress),before=Math.ceil(hp);
  const dtShop=clamp((now-shopClock)/1000,0,.5);
  time+=dtShop;Tower.elapsed+=dtShop;Tower.recover(dtShop);
  if(Shop.open&&(Math.ceil(hp)!==before||Math.ceil(Tower.duration-Tower.progress)!==remaining))Shop.draw()
 }
 shopClock=now;
 if(playing&&!Shop.open){
 frames++;if(now-stamp>650){fps=max(1,Math.round(frames*1000/(now-stamp)));frames=0;stamp=now}
 step(dt);if(playing)render()
 }
 requestAnimationFrame(tick)
}
$('start').disabled=true;
Promise.all([InfectedModel.ready,...[environment,character,uniforms].map(im=>im.decode())]).then(()=>{
 reset();foes=[];x=1.04;z=-7.34;yaw=-.45;pitch=.226;
 const preview=()=>{if(!playing&&$('title').textContent==='DEADSHIFT')render(true)};
 preview();addEventListener('resize',preview);
 $('menu').classList.add('loaded');
 $('start').disabled=false;$('start').textContent='Deploy   →'}).catch(()=>{$('err').textContent='Could not load the model or textures. Open the hosted game or use a local HTTP server.'});
requestAnimationFrame(tick)
