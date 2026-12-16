'use strict';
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
 txt('F'+String(T.level).padStart(2,'0')+' / '+(floors.length-1)+'   '+T.floor.title,32,40,14,teal);
 txt(T.task[3].toUpperCase()+count,32,69,19);
 const total=T.floor.tasks.length;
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
 txt(weapons[slot].name+'   /   '+weapons[slot].mode,W-32,H-88,15,hot,'right');
 txt(reload?'RELOADING':slot===3?'MELEE':ammo+' / '+Loadout.reserve[slot],W-32,H-47,30,paper,'right');
 const labels=weapons.map(({name:n},i)=>Loadout.owned[i]?(i+1)+' '+(i===3?'KNIFE':n):'');
 let offset=0;
 for(let i=labels.length-1;i>=0;i--)if(labels[i]){
  txt(labels[i],W-32-offset,H-116,12,i===Loadout.target?paper:'#afa99e','right');
  offset+=labels[i].length*7+15
 }
 if(slot!==3&&!Loadout.reserve[slot]&&!reload)txt(ammo?'NO RESERVE   /   B TO RESTOCK':'EMPTY   /   B FOR AMMO   •   4 KNIFE',W-32,H-141,13,hot,'right');
 bar(W-202,H-31,170,reload?1-reload/1.22:slot===3?1:ammo/weapons[slot].capacity,hot);
 txt(Loadout.points+' PT    [B] ARMORY',W-32,42,16,hot,'right');
 if(Loadout.recent>0)txt('+'+Loadout.reward+' PT',W-32,69,15,teal,'right');
 txt('F   /   LIGHT '+(flashlight?'ON':'OFF'),32,H-91,12,flashlight?teal:hot);
 if(debug)txt(kills+' DOWN   /   '+crit+' HEADSHOTS',W-32,93,14,paper,'right');
 if(tipTime>0)txt(tip,cx,H*.22,16,teal,'center');
 for(let e of foes)if(!e.dead){
 let [u,v,w]=pose(e).weak;u-=x;w-=z;v-=eyeY;let d=u*sin(yaw)+w*cos(yaw),l=u*cos(yaw)-w*sin(yaw),q=d*cos(pitch)+v*sin(pitch);
 if(q>0.2){
 let px=cx+l*F/q,py=cy-(v*cos(pitch)-d*sin(pitch))*F/q,r=min(100,F*.31/q);
 if(debug&&hypot(px-cx,py-cy)<r*.9)txt(types[e.t].name,cx,cy-54,12,hot,'center')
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
