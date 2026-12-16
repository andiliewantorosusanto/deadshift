'use strict';
function overlay(t,msg,action){
 Shop.open=false;Loadout.release();
 playing=false;fire=aim=false;keys={};$('title').textContent=t;$('brief').textContent=msg;$('start').textContent=action;Menu.show(paused?'pause':'result');if(document.pointerLockElement)document.exitPointerLock()
}
let paused=false;
function finish(win){paused=false;overlay(win?'EXTRACTED':'OVERRUN','Floor '+Tower.level+' · '+kills+' kills · '+crit+' headshots · '+Math.floor(time)+' seconds. '+(win?'Helicopter extraction complete.':'Keep moving and aim for the head.'),'Retry')}
function pause(){if(playing){paused=true;overlay('PAUSED','Your floor and gear are saved for this run.','Resume')}}
function deploy(){
 if(!ac){ac=new AudioContext();masterGain=ac.createGain();masterGain.connect(ac.destination);masterGain.gain.value=Menu.prefs.volume/100;noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=random()*2-1}
 ac.resume();if(!paused)reset(Menu.routes[Menu.route].floor);stamp=performance.now();frames=0;paused=false;playing=true;$('menu').hidden=true;Menu.screen='game';ui.requestPointerLock?.()?.catch(()=>say('ARROWS TO TURN   /   CLICK TO RETRY MOUSE LOCK'))
};
document.onpointerlockchange=()=>{if(!document.pointerLockElement)pause()};
onblur=pause;oncontextmenu=e=>e.preventDefault();
onmousedown=e=>{if(!playing)return;
 if(Shop.open){if(e.button===0)Shop.act('equip');return}
 if(e.button===0)Loadout.tap=.12;
 if(!document.pointerLockElement)ui.requestPointerLock?.()?.catch(()=>{});if(e.button===0)fire=true;if(e.button===2)aim=true};
onmouseup=e=>{if(!e.button)fire=false;if(e.button===2)aim=false};
onmousemove=e=>{if(playing&&!Shop.open){View.look(e.movementX,e.movementY);let m=.0021*Menu.prefs.sensitivity/100*(1-focus*.38);yaw+=e.movementX*m;pitch=clamp(pitch-e.movementY*m,-1.29,1.29)}};
onkeydown=e=>{
 if(e.repeat)return;
 if(!playing){
  if(e.code==='Escape'&&['maps','options'].includes(Menu.screen))$('back').onclick();
  const dir=e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0;
  if(dir&&Menu.screen==='home')Menu.cycle(dir);
  if(dir&&Menu.screen==='maps')Menu.select((Menu.route+dir+Menu.routes.length)%Menu.routes.length);
  return
 }
 if(e.code==='KeyB'){Shop.toggle();return}
 if(Shop.open){
  if(/^Digit[1-9]$/.test(e.code)&&Number(e.code.slice(-1))<=weapons.length)Shop.select(Number(e.code.slice(-1))-1);
  const action={Enter:'equip',KeyD:'damage',KeyV:'velocity',KeyM:'mod',KeyA:'ammo',KeyX:'sell'}[e.code];
  if(action)Shop.act(action);
  if(e.code==='Escape')Shop.toggle();
  return
 }
 keys[e.code]=true;
 if(e.code==='Space'){e.preventDefault();Tower.jump=true}
 if(e.code==='KeyH')Loadout.tap=.12;
 if(e.code==='KeyE'&&Tower.rest){Tower.enter(Tower.level+1);return}
 if(/^Digit[1-9]$/.test(e.code)&&Number(e.code.slice(-1))<=weapons.length)Loadout.choose(+e.code.slice(-1)-1);
 if(!Loadout.swap&&e.code==='KeyV'&&!reload&&!fire&&!keys.KeyH&&!aim&&!View.inspect)View.inspect=1.96;
 if(e.code==='KeyF'){flashlight=!flashlight;sound(820,140,.048,.08)}
 if(e.code==='KeyR')loadMag();if(e.code==='Escape')pause();
 if(['F3','F4','F6'].includes(e.code))e.preventDefault();
 if(e.code==='F3')debug=!debug;
 if(e.code==='F4'){Menu.prefs.quality=scale===1?1.25:scale===1.25?.75:1;Menu.apply()}
 if(debug&&!Tower.rest&&e.code==='F6')for(let i=0;i<types.length&&foes.length<38;i++)spawn(i)
};
onwheel=e=>{
 if(!playing||!e.deltaY)return;
 e.preventDefault();
 const n=weapons.length,dir=e.deltaY>0?1:n-1;
 if(Shop.open){Shop.select((Shop.index+dir)%n);return}
 let next=Loadout.target;
 do{next=(next+dir)%n}while(!Loadout.owned[next]);
 Loadout.choose(next)
};
onkeyup=e=>keys[e.code]=false;
addEventListener('resize',()=>{if(Shop.open)Shop.draw()});
