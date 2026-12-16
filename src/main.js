'use strict';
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
