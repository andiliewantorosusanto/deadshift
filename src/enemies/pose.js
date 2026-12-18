'use strict';
// Neutral pivots match the GLB skeleton. Bone transforms operate on bind-space vertices.
const pivots=[[0,.91,0],[0,1.01,0],[0,1.42,.01],[0,1.55,.03],[0,1.62,.042]];
for(const j of [-1,1])pivots.push([j*.194,1.383,0],[j*.302,1.085,.006],[j*.362,.816,.04],[j*.096,.88,0],[j*.102,.473,.017],[j*.107,.091,0]);
function pose(e){
 const t=types[e.t],a=e.heading??atan2(x-e.x,z-e.z),s=t.height*(.976+e.variation*.048);
 const {point:apply,frame,root}=Rig;
 const side=e.limp,phase=e.step,sw=sin(phase),weight=cos(phase),q=e.clock??phase;
 const speed=e.motion??1,build=t.build;
 const smoothstep=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 const fall=smoothstep(e.dead/(e.ruptured?.54:.72));
 const hitBack=e.stun*1.74,alive=1-fall;
 const elapsed=1.22-e.wait;
 const attack=smoothstep(elapsed/.29)*(1-smoothstep((elapsed-.31)/.47))*alive;
 const drag=(.5+.5*sin(q*1.97+e.variation*8));
 const sway=.032*weight*speed+.009*sin(q*1.5);
 const h=-.043-.027*abs(sw)*speed-.029*max(0,sw*side)-.044*attack;
 const lean=(e.sprint?.17:0)+t.lean+.083*drag+.34*attack-hitBack;
 const bones=[];
 function joint(id,parent,yaw=0,pitch=0,roll=0){
  const v=pivots[id],f=frame(parent,v,yaw,pitch,roll);
  f[0]=apply(f,[-v[0],-v[1],-v[2]]);
  bones[id]=f
 }
 const vault=e.air?1.27*max(0,1-e.fall/.64):0;
 const world=frame(root,[e.x+(e.sx||0)*vault,.01+(e.air||0)+(e.hop||0),e.z+(e.sz||0)*vault],a);
 const base=frame(world,[sway*s,h*s+.13*fall,-.04*fall],0,1.53*fall,.15*side*fall);
 for(let i=1;i<4;i++)base[i]=base[i].map(n=>n*s);
 joint(0,base,-.075*sw*speed,0,-.042*weight*speed+(e.hop||0)*(e.lane||0)*.47);
 joint(1,bones[0],.219*sw*speed+.076*sin(q*1.53),-lean*alive,.085*weight*speed+.062*side);
 joint(2,bones[1],-.053*sw,-.09*alive,-.086*side);
 joint(3,bones[2],-.09*sw+.205*sin(q*1.23+side)+.057*sin(phase*2),lean*.75+.038+.084*sin(phase+.8)+hitBack*1.57,.125*sin(q*1.71+side)+side*.107);
 joint(4,bones[3],0,-(.045+.11*drag+.21*attack+.046*cos(phase*2)));
 // One foot travels back at the same speed as the root during stance.
 // During swing solve the hip and knee angles against a raised ankle target.
 for(let j of [-1,1]){
  const n=j<0?5:11,odd=j===side;
  const u=((phase/(2*PI)+(j<0?.5:0))%1+1)%1;
  const stance=.558,arc=clamp((u-stance)/(1-stance),0,1);
  const reach=(u<stance?.5-u/stance:smoothstep(arc)-.5)*.558*speed;
  const lift=sin(arc*PI)**2*(odd?.065:.119)*speed;
  const dy=.789+h-lift;
  const knee=2*Math.acos(clamp(hypot(reach,dy)/.789,.02,1));
  const thigh=atan2(reach,dy)+knee*.49;
  joint(n+3,bones[0],0,thigh*alive+.14*fall,.04*weight*speed);
  joint(n+4,bones[n+3],0,-knee*alive-.26*fall);
  joint(n+5,bones[n+4],0,(knee-thigh-.22*sin(arc*PI*2))*alive);
  const lag=sin(phase-.54)*j*speed;
  const raise=(odd?.76:.28)+.31*lag+.12*sin(q*2.2+j);
  joint(n,bones[1],-.093*j,raise+attack*(odd?.84:.97)+.12*fall,j*(-.22+.091*sin(phase+.32)));
  joint(n+1,bones[n],-.19*j,(odd?.32:.24)+.114*sin(phase-1+j)+.16*attack,-.067*j);
  joint(n+2,bones[n+1],.13*j,-.31+.14*sin(q*2.65+j),j*.106)
 }
 const weak=apply(bones[3],[0,1.647,.047]);
 const head={center:weak,radii:[.085*s,.126*s,.113*s],axes:bones[3].slice(1)};
 function point(u,v,w){
  if(v<.805){
   const n=u<0?5:11;
   return apply(bones[n+(v>.47?3:4)],[u,v,w])
  }
  return apply(bones[v>.95?1:0],[u,v,w])
 }
 return {bones,s,weak,head,build,point,a,lean,bend:lean}
}
function traceInfected(e,origin,ray,melee){
 const {head,point,s,bones,build}=pose(e);
 let distance=Infinity,critical=false;
 function test(center,radii,axes,isHead=false){
  let A=0,B=0,C=-1;
  for(let k=0;k<3;k++){
   const n=axes[k],scale=s*radii[k];
   const u=((origin[0]-center[0])*n[0]+(origin[1]-center[1])*n[1]+(origin[2]-center[2])*n[2])/scale;
   const v=(ray[0]*n[0]+ray[1]*n[1]+ray[2]*n[2])/scale;
   A+=v*v;B+=u*v;C+=u*u
  }
  const D=B*B-A*C;
  if(D<0)return;
  const d=(-B-Math.sqrt(D))/A;
  if(d>=0&&d<distance){distance=d;critical=isHead}
 }
 test(head.center,head.radii,head.axes,true);
 function body(i,x,y,z,r,h,d){
  const pad=melee?.034:0;
  test(Rig.point(bones[i],[x,y,z]),[(r+pad)*s,h*s,(d+pad)*s],bones[i].slice(1))
 }
 body(1,0,1.208,0,.21*build,.268,.144*build);
 body(0,0,.916,0,.174*build,.164,.13);
 body(2,0,1.479,.021,.059,.069,.06);
 for(const j of [-1,1]){
  const n=j<0?5:11;
  body(n,.233*j*(1+.86*(build-1)),1.307,0,.102,.154,.112);
  body(n+1,.331*j*(1+.86*(build-1)),.954,.019,.07,.165,.063);
  body(n+3,j*.105,.677,.012,.104,.251,.115);
  body(n+4,j*.11,.28,0,.088,.217,.096)
 }
 return distance<Infinity?{distance,head:critical}:null
}
