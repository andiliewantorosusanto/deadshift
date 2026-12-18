'use strict';
const Menu={
 routes:[{floor:1,radius:2.7},{floor:6,radius:3},{floor:12,radius:6}],
 screen:'loading',scenery:0,clock:0,lastFrame:null,
 defaults:{volume:100,sensitivity:100,quality:1,motion:!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,operator:0},
 init(){
  let saved;
  try{saved=JSON.parse(localStorage.getItem('deadshift.menu'))}catch{}
  const p=this.prefs={...this.defaults};
  if(saved){
   for(const key of ['volume','sensitivity'])if(Number.isFinite(saved[key]))p[key]=clamp(saved[key],key==='volume'?0:25,key==='volume'?100:250);
   if([.75,1,1.25].includes(saved.quality))p.quality=saved.quality;
   if(typeof saved.motion==='boolean')p.motion=saved.motion;
   if(Number.isInteger(saved.operator)&&Operators.roster[saved.operator])p.operator=saved.operator
  }
  for(const key of ['volume','sensitivity','quality','motion']){
   $(key).oninput=()=>{this.prefs[key]=key==='motion'?$(key).checked:+$(key).value;this.apply()}
  }
  $('defaults').onclick=()=>{this.prefs={...this.defaults,operator:Operators.index};this.apply()};
  $('prev').onclick=()=>this.cycle(-1);
  $('next').onclick=()=>this.cycle(1);
  $('settings').onclick=()=>{this.previous=this.screen;this.show('options')};
  $('back').onclick=()=>this.show(this.screen==='options'?this.previous:'home');
  $('leave').onclick=()=>{
   if(paused&&!window.confirm('End this run and return to the main menu?'))return;
   this.home()
  };
  $('start').onclick=deploy;
  $('menu').classList.add('loaded');
  $('start').disabled=false;
  this.apply();this.home()
 },
 apply(){
  const p=this.prefs;
  try{localStorage.setItem('deadshift.menu',JSON.stringify(p))}catch{}
  for(const key of ['sensitivity','volume']){
   $(key).value=p[key];$(key+'Value').textContent=p[key]+'%'
  }
  $('quality').value=p.quality;$('motion').checked=p.motion;
  if(masterGain)masterGain.gain.value=p.volume/100;
  if(scale!==p.quality){scale=p.quality;resize()}
  Operators.index=p.operator;
  $('survivor').textContent=Operators.current.name;
  $('number').textContent='Survivor 0'+(p.operator+1)+' / 0'+Operators.roster.length;
  this.lastFrame=null
 },
 cycle(dir){
  const n=Operators.roster.length;
  this.prefs.operator=(Operators.index+dir+n)%n;this.apply()
 },
 home(){
  paused=false;reset();foes=[];flashlight=false;h.clearRect(0,0,W,H);
  this.scenery=Math.floor(random()*this.routes.length);
  this.clock=0;this.show('home')
 },
 show(screen){
  this.screen=screen;
  const home=screen==='home',options=screen==='options';
  const still=paused||screen==='result'||(options&&this.previous==='result');
  $('menu').hidden=false;$('menu').classList.toggle('still',still);
  $('primary').hidden=options;
  $('selector').hidden=!home;
  $('options').hidden=!options;
  $('settings').hidden=false;$('leave').hidden=home;$('back').hidden=!options;
  if(home){
   $('title').textContent='DEADSHIFT';$('start').textContent='Start';
   $('brief').textContent='Hotel Orison  /  Twelve floors to rooftop rescue.'
  }
  if(still){$('location').textContent='F'+Tower.level+' / '+Tower.floor.title;return}
  const {floor}=this.routes[this.scenery];
  if(Tower.level!==floor){Tower.level=floor;Tower.build()}
  $('location').textContent='F'+String(floor).padStart(2,'0')+' / '+Tower.floor.title;
  this.lastFrame=null;this.preview(0)
 },
 preview(now){
  if(paused||!['home','options'].includes(this.screen)||this.screen==='options'&&this.previous==='result')return;
  if(this.lastFrame!==null){
   if(!this.prefs.motion||now-this.lastFrame<40)return;
   this.clock+=min(.1,(now-this.lastFrame)/1000)
  }
  this.lastFrame=now;
  const {radius,floor}=this.routes[this.scenery];
  time=this.clock;yaw=.51+time*.105;pitch=floor===12?-.13:.08;
  x=-radius*sin(yaw);z=-radius*cos(yaw);eyeY=floor===12?2.4:1.55;
  render(true);
  if(this.screen==='home')Operators.draw(time)
 }
};
addEventListener('resize',()=>{Menu.lastFrame=null});
