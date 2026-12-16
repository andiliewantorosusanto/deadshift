'use strict';
let flashlight=true,storm=0,voltage=1;
let x,z,yaw,pitch,hp,time,spawnIn,foes,fx,kills,crit,ammo,cool,reload,hit,hurt,kick,walk,focus,tip,tipTime,playing=false,debug=false,keys={},fire=false,aim=false,ac,noise,scale=1,W,H,F,eyeY,frames=0,fps=60,stamp=0,slow=0,critHit=false;
function say(t){tip=t;tipTime=2}
function reset(startFloor=1){
 View.reset();flashlight=true;
 x=0;z=-13.45;yaw=pitch=time=kills=crit=cool=reload=hit=hurt=kick=walk=focus=slow=0;
 hp=100;Impact.reset();spawnIn=2;foes=[];fx=[];eyeY=1.58;
 Tower.enter(startFloor,true)
}
