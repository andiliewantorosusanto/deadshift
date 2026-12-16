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
 let dx=gx-x,dz=gz-z,dist=hypot(dx,dz),angle=atan2(dx,dz)-yaw,pct=charge/[9,12,14,12][phase];
 txt(phase<3?'RELAY  0'+(phase+1)+' / 03':'FINAL  /  EVAC',32,40,14,teal);
 txt(names[phase]+'   '+Math.floor(pct*100)+'%',32,69,22);bar(32,83,218,pct,teal);
 txt(dist<1.75?'HOLD POSITION':'ENTER THE RING',32,110,13,teal);
 if(dist>=1.75){
 let behind=cos(angle)<=0,u=behind?(sin(angle)>0?W-52:52):clamp(cx+F*Math.tan(angle),52,W-52);
 txt((u<=52?'◀ ':u>=W-52?'▶ ':'◆ ')+Math.ceil(dist)+'m',u,H*.32,16,teal,'center')
 }
 txt('✚  '+Math.ceil(hp),32,H-49,28,hp<35?hot:paper);bar(32,H-31,166,hp/100,hot);
 txt(Loadout.names[slot]+'   /   '+Loadout.modes[slot],W-32,H-88,15,hot,'right');
 txt(reload?'RELOADING':slot===3?'MELEE':ammo+' / '+Loadout.capacity[slot],W-32,H-47,30,paper,'right');
 const labels=['1 AK-47','2 M4','3 GLOCK 17','4 KNIFE'].map((label,i)=>Loadout.owned[i]?label:label+' ['+Loadout.cost[i]+']');
 let offset=0;
 for(let i=3;i>=0;i--){
  txt(labels[i],W-32-offset,H-116,12,i===Loadout.target?paper:Loadout.owned[i]?'#afa99e':'#776960','right');
  offset+=labels[i].length*7+15
 }
 bar(W-202,H-31,170,reload?1-reload/1.22:slot===3?1:ammo/Loadout.capacity[slot],hot);
 txt(Loadout.points+' PT    [B] ARMORY',W-32,42,16,hot,'right');
 if(Loadout.recent>0)txt('+'+Loadout.reward+' PT',W-32,69,15,teal,'right');
 txt('F   /   LIGHT '+(flashlight?'ON':'OFF'),32,H-91,12,flashlight?teal:hot);
 if(debug)txt(kills+' DOWN   /   '+crit+' HEADSHOTS',W-32,93,14,paper,'right');
 if(tipTime>0&&tip!=='STAND INSIDE THE GREEN RING')txt(tip,cx,H*.22,16,teal,'center');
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
 if(debug){
 h.fillStyle='#061011df';h.fillRect(20,130,251,127);
 [fps+' FPS   '+(1000/fps).toFixed(1)+' ms   '+gl.drawingBufferWidth+'x'+gl.drawingBufferHeight,foes.length+' AI   '+instances+' instances',fx.length+' / 280 particles','X '+x.toFixed(1)+'   Z '+z.toFixed(1)+'   PT '+Loadout.points,'F4 resolution   F6 +5 foes'].forEach((s,i)=>txt(s,32,152+i*22,13,teal))
 }
}
// Keep pointer lock while shopping. Only the HUD changes until the player returns.
const Shop={
 open:false,index:0,message:'',
 toggle(){
  if(!this.open&&Loadout.swap){say('FINISH SWITCHING FIRST');return}
  this.open=!this.open;
  this.index=slot;this.message='';
  fire=aim=false;keys={};Loadout.release();
  if(this.open)this.draw()
 },
 select(i){
  this.index=i;
  if(!Loadout.buy(i)){
   this.message='NEED '+(Loadout.cost[i]-Loadout.points)+' MORE PT';
   this.draw();return
  }
  this.toggle()
 },
 draw(){
  const k=min(W/690,H/490,1.25);
  h.clearRect(0,0,W,H);h.save();
  h.fillStyle='rgba(3,6,8,.76)';h.fillRect(0,0,W,H);
  h.translate(W/2,H/2);h.scale(k,k);h.translate(-317,-221);
  const amber='#ff9b59',paper='#eeeade',dim='#abb5ad';
  function text(t,x,y,n,c=paper,right=false){
   h.font='bold '+n+'px monospace';h.fillStyle=c;h.textAlign=right?'right':'left';h.fillText(t,x,y)
  }
  h.fillStyle='#101516';h.fillRect(0,0,634,442);
  h.fillStyle=amber;h.fillRect(0,0,634,3);
  text('HOTEL ORISON   /   PAUSED',24,28,12,dim);
  text('ARMORY',24,65,29);text(Loadout.points+' PT',610,65,25,amber,true);
  text('KILL +1    HEADSHOT +2    /    UNLOCKS LAST THIS RUN',24,90,13,dim);
  for(let i=0;i<4;i++){
   const y=109+67*i,owned=Loadout.owned[i],active=i===this.index;
   h.fillStyle=active?'#39291f':'#1b2223';h.fillRect(20,y,594,62);
   h.fillStyle=active?amber:'#465050';h.fillRect(20,y,4,62);
   text(i+1,37,y+37,18,active?amber:dim);
   text(Loadout.names[i]+'  /  '+Loadout.modes[i],69,y+25,16);
   text(Loadout.details[i],69,y+46,13,dim);
   text(owned?(i===slot?'IN HAND':'EQUIP'):'BUY '+Loadout.cost[i]+' PT',598,y+36,15,owned?'#a3d3bb':amber,true)
  }
  text(this.message||'1–4  BUY / EQUIP     SCROLL + CLICK  SELECT',24,414,13,this.message?amber:dim);
  text('B  RETURN',610,414,13,paper,true);
  h.restore()
 }
};
function overlay(t,msg,action){
 Shop.open=false;Loadout.release();
 playing=false;fire=aim=false;keys={};$('title').textContent=t;$('brief').textContent=msg;$('start').textContent=action+'    →';$('menu').style.display='flex';if(document.pointerLockElement)document.exitPointerLock()
}
let paused=false;
function finish(win){paused=false;overlay(win?'EXTRACTED':'OVERRUN',kills+' kills · '+crit+' headshots · '+Math.floor(time)+' seconds. '+(win?'Hotel Orison is back online.':'Keep moving and aim for the head.'),'Retry')}
function pause(){if(playing){paused=true;overlay('PAUSED','Progress saved for this run. Return to the green ring to continue charging.','Resume')}}
$('start').onclick=()=>{
 if(!ac){ac=new AudioContext();noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=random()*2-1}
 ac.resume();if(!paused)reset();stamp=performance.now();frames=0;paused=false;playing=true;$('menu').style.display='none';ui.requestPointerLock?.()?.catch(()=>say('ARROWS TO TURN   /   CLICK TO RETRY MOUSE LOCK'))
};
document.onpointerlockchange=()=>{if(!document.pointerLockElement)pause()};
onblur=pause;oncontextmenu=e=>e.preventDefault();
onmousedown=e=>{if(!playing)return;
 if(Shop.open){if(e.button===0)Shop.select(Shop.index);return}
 if(e.button===0)Loadout.tap=.12;
 if(!document.pointerLockElement)ui.requestPointerLock?.()?.catch(()=>{});if(e.button===0)fire=true;if(e.button===2)aim=true};
onmouseup=e=>{if(!e.button)fire=false;if(e.button===2)aim=false};
onmousemove=e=>{if(playing&&!Shop.open){View.look(e.movementX,e.movementY);let m=.0021*(1-focus*.38);yaw+=e.movementX*m;pitch=clamp(pitch-e.movementY*m,-1.29,1.29)}};
onkeydown=e=>{
 if(!playing||e.repeat)return;
 if(e.code==='KeyB'){Shop.toggle();return}
 if(Shop.open){
  if(/^Digit[1-4]$/.test(e.code))Shop.select(Number(e.code.slice(-1))-1);
  if(e.code==='Escape')Shop.toggle();
  return
 }
 keys[e.code]=true;
 if(e.code==='Space')Loadout.tap=.12;
 if(/^Digit[1-4]$/.test(e.code))Loadout.choose(+e.code.slice(-1)-1);
 if(!Loadout.swap&&e.code==='KeyV'&&!reload&&!fire&&!keys.Space&&!aim&&!View.inspect)View.inspect=1.96;
 if(e.code==='KeyF'){flashlight=!flashlight;sound(820,140,.048,.08)}
 if(e.code==='KeyR')loadMag();if(e.code==='Escape')pause();
 if(['F3','F4','F6'].includes(e.code))e.preventDefault();
 if(e.code==='F3')debug=!debug;
 if(e.code==='F4'){scale=scale===1?1.25:scale===1.25?.75:1;resize()}
 if(debug&&e.code==='F6')for(let i=0;i<5&&foes.length<38;i++)spawn(i)
};
onwheel=e=>{
 if(!playing||!e.deltaY)return;
 e.preventDefault();
 const dir=e.deltaY>0?1:3;
 if(Shop.open){Shop.index=(Shop.index+dir)%4;Shop.message='';Shop.draw();return}
 let next=Loadout.target;
 do{next=(next+dir)%4}while(!Loadout.owned[next]);
 Loadout.choose(next)
};
onkeyup=e=>keys[e.code]=false;
addEventListener('resize',()=>{if(Shop.open)Shop.draw()});
let last=0;
function tick(now){
 let dt=min(.06,(now-last)/1000);last=now;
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
