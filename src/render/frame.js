'use strict';
function resize(){
 W=innerWidth;H=innerHeight;
 let dpi=min(2,devicePixelRatio||1);
 ui.width=Math.round(W*dpi);ui.height=Math.round(H*dpi);h.setTransform(dpi,0,0,dpi,0,0);
 let quality=min(dpi,Math.sqrt(4200000/(W*H)))*scale;
 $('scene').width=Math.round(W*quality);$('scene').height=Math.round(H*quality);gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
}
onresize=resize;resize();
function render(preview=false){
 let [gx,gz]=Tower.goal();F=H*(.873+.39*focus+.019*Math.exp(-Impact.age*19)*sin(Impact.age*53));instances=0;
 weatherTick();bindLights(prog);
 gl.clearColor(.048+storm*.18,.072+storm*.21,.089+storm*.24,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 gl.uniform3f(U('eye'),x,eyeY,z);gl.uniform3f(U('goal'),gx,Tower.kind==='jump'?-100:.6,gz);gl.uniform4f(U('view'),sin(yaw),cos(yaw),sin(pitch),cos(pitch));gl.uniform2f(U('lens'),2*F/W,2*F/H);gl.uniform1f(U('shot'),slot===3?0:max(0,kick*3-2));
 for(let i=0;i<foes.length;i++){coords[2*i]=foes[i].x;coords[2*i+1]=foes[i].z}
 gl.uniform2fv(U('bodies[0]'),coords);gl.uniform1i(U('count'),foes.length);
 for(let b of batches){b.a.set(b.world);b.i=b.world.length}
 if(!preview)Tower.draw();
 if(Tower.layout==='lobby'||Tower.layout==='roof')
 for(let i=0;i<480;i++){
 let y=7-((i*1.79+time*8)%7);
 let rx=(i*3.731%15)-7.5+y*.085,rz=(i*8.4823%15)-7.5;
 box(rx,y,rz,.009,.14,.009,0x778991,1.57,.085,.3)
 }
 for(const s of Loadout.shots){
  if(s.travel<.6)continue;
  const p=s.origin.map((v,i)=>v+s.ray[i]*s.travel);
  oval(...p,.027,.027,.18,s.id===4?0x62ffe4:0xffbf72,atan2(s.ray[0],s.ray[2]),-Math.asin(s.ray[1]),1.8)
 }
 for(let f of fx){
  const bright=f.c===orange||f.c===white;
  let r=bright?.013:.032;
  oval(...f.p,r,r,bright?.135:.063,f.c,atan2(f.v[0],f.v[2]),-atan2(f.v[1],hypot(f.v[0],f.v[2])),bright?2.1:0)
 }
 drawLegs();draw();InfectedModel.draw();if(preview)return;gl.clear(gl.DEPTH_BUFFER_BIT);View.render();hud(gx,gz)
}
