'use strict';
// Animation and collision share a single pose. Dimensions are local half extents.
function pose(e){
 const t=types[e.t],a=atan2(x-e.x,z-e.z),s=t[3]*(.976+e.variation*.048);
 const phase=e.step,sw=sin(phase),side=e.limp,stagger=side*sw;
 const fall=min(1,e.dead*(e.ruptured?3.45:2.5));
 const lean=fall*(2-fall)*1.51+e.stun*1.05;
 const attack=sin(PI*clamp((1.22-e.wait)*2.3,0,1));
 const tired=.5+.5*sin(phase*.47+e.variation*4);
 const bob=.016*abs(sw)-.044*max(0,stagger)-attack*.063;
 const bend=(e.t===1?.31:e.t===3?.069:.152)+.068*tired+attack*.21;
 const sway=.045*sin(phase-.56)+side*.027*cos(phase*.48);
 const twist=.105*sin(phase+.6);
 const ca=cos(a),sa=sin(a),cl=cos(lean),sl=sin(lean);
 function point(u,v,w){
  const upper=clamp((v-.87)/.74,0,1);
  u+=sway*upper;
  w+=bend*upper+twist*u*upper;
  v+=bob*min(1,v/.86)-upper*(bend*.23+.03*tired);
  const depth=(w*cl-v*sl)*s;
  return [e.x+u*s*ca+depth*sa,.055+(v*cl+w*sl)*s,e.z-u*s*sa+depth*ca]
 }
 const weak=point(.015*side+.022*sin(phase*.72),1.687,.111+.018*cos(phase));
 const head={center:weak,yaw:a+.123*sin(phase*.63)+side*.048,
  pitch:.106+.092*sin(phase*.75+side)+attack*.13-lean-e.stun*1.43,
  radii:[.112*s,.147*s,.136*s]};
 const build=t[6];
 return {a,s,point,weak,head,lean,bend,build,attack,sw,side,twist}
}

// Transform the view ray into each scaled ellipsoid. Melee has a wider body
// contact area but uses exactly the same head silhouette as ranged attacks.
function traceInfected(e,origin,ray,melee){
 const {point,s,head,a,lean,build,bend}=pose(e);
 let distance=Infinity,critical=false;
 function ellipsoid(center,radii,yaw,pitch,isHead=false){
  const c=cos(yaw),b=sin(yaw),q=cos(pitch),p=sin(pitch);
  function transform(X,Y,Z){
   const l=X*b+Z*c;
   return [(X*c-Z*b)/radii[0],(Y*q+l*p)/radii[1],(l*q-Y*p)/radii[2]]
  }
  const u=transform(origin[0]-center[0],origin[1]-center[1],origin[2]-center[2]);
  const v=transform(...ray);
  const A=v[0]**2+v[1]**2+v[2]**2,B=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
  const C=u[0]**2+u[1]**2+u[2]**2-1;
  const disc=B*B-A*C;
  if(disc<0)return;
  const d=(-B-Math.sqrt(disc))/A;
  if(d>=0&&d<distance){distance=d;critical=isHead}
 }
 ellipsoid(head.center,head.radii,head.yaw,head.pitch,true);
 function body(u,v,w,rx,ry,rz,angle=0){
  const pad=melee?.045:0;
  ellipsoid(point(u,v,w),[rx*s+pad,ry*s,rz*s+pad],a,angle-lean)
 }
 body(0,1.198,.032,.24*build,.345,.163*build,bend);
 body(0,.86,0,.204*build,.19,.161*build);
 body(0,1.51,.065,.075,.095,.082);
 for(let j of [-1,1]){
  body(j*.239*build,1.323,.099,.093,.177,.132);
  body(j*.106,.59,.025,.11,.28,.13);
  body(j*.11,.238,0,.087,.207,.103)
 }
 return distance<Infinity?{distance,head:critical}:null
}

function zombie(e){
 const {s,a,point,head,lean,bend,attack,sw,side,twist,build}=pose(e);
 const t=types[e.t],shirt=t[7],skin=e.skin===3?0x655044:0xa89987;
 const pants=e.t===2?0x242b36:0x313236,boot=0x1f1d1b;
 const close=hypot(e.x-x,e.z-z)<9;
 function limb(u,v,w,r,l,d,c,p=0,k=1,id=0){
  part(k,...point(u,v,w),r*s,l*s,d*s,c,a,p-lean,-id)
 }
 // Fit articulated segments between animated joint centres.
 function link(A,B,r,d,c,id,k=5,extra=.034){
  let dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2];
  part(k,(A[0]+B[0])*.5,(A[1]+B[1])*.5,(A[2]+B[2])*.5,r*s,hypot(dx,dy,dz)+extra*s,d*s,c,
   atan2(dx,dz),atan2(hypot(dx,dz),dy),-id)
 }

 limb(0,1.183,.036,.496*build,.708,.329*build,shirt,bend*.95,4,20+t[5]);
 limb(0,.863,.012,.418*build,.214,.328*build,pants,.04,1,7);
 limb(0,.909,.018,.432*build,.055,.339*build,boot,0,2);
 limb(0,.908,.189*build,.073,.048,.025,0x726653,0,0);
 link(point(0,1.407,.024),head.center,.143,.154,skin,5);
 const [rx,ry,rz]=head.radii;
 part(3,...head.center,2*rx,2*ry,2*rz,skin,head.yaw,head.pitch,-(10+e.skin+(e.t===0&&!e.dead?4:0)));
 function detail(u,v,w,r,l,d,color,k=1,id=0){
  const pitch=head.pitch,rot=head.yaw,z0=w*cos(pitch)+v*sin(pitch);
  part(k,head.center[0]+s*(u*cos(rot)+z0*sin(rot)),head.center[1]+s*(v*cos(pitch)-w*sin(pitch)),
   head.center[2]+s*(z0*cos(rot)-u*sin(rot)),s*r,s*l,s*d,color,rot,pitch,-id)
 }
 if(e.skin!==2){
  detail(0,.071,-.045,.21,.169,.193,0x221f1d,1,9);
  if(e.skin===1||e.t===4)detail(0,-.033,-.109,.257,.373,.143,0x251e1c,1,9)
 }
 for(let j of [-1,1]){
  if(close)detail(j*.103,-.013,-.002,.039,.073,.046,skin,1,5);
  if(e.skin===1||e.t===4){
   for(let i=0;i<4;i++)detail(j*(.098+.006*i),-.018-i*.017,.009-.029*i,.044,.25+.041*sin(i*7+j),.071,0x231f1c,1,9)
  }
  const odd=j===side,arm=.32+attack*(odd?1.07:.74)-j*sw*.35+(odd?.52:-.15)+.16*cos(e.step*.52+j);
  let u=j*.239*build,ys=1.375+j*.032*sw-.04*(odd?0:1);
  const shoulder=point(u,ys,.034),elbow=point(u+j*.026,ys-.319*cos(arm),.034+.319*sin(arm));
  const b=arm+.43+.26*cos(e.step*.73+j);
  const wy=ys-.319*cos(arm)-.293*cos(b),wz=.034+.319*sin(arm)+.293*sin(b);
  const wrist=point(u-j*.024,wy,wz);
  limb(u*.89,ys,.032,.185,.192,.205,shirt,.1,1,24+t[5]);
  link(point(u*.88,ys+.012,.024),point(j*.074,1.443,.018),.145,.184,shirt,24+t[5],1,.073);
  link(elbow,shoulder,.148,.162,shirt,24+t[5]);
  const covered=e.t===2||(!odd&&e.t!==3);
  link(wrist,elbow,.111,.118,covered?shirt:skin,covered?24+t[5]:5);
  part(1,...elbow,.14*s,.14*s,.14*s,shirt,a,0,-24-t[5]);
  const curl=b-.39;
  link(point(u-j*.036,wy-.12*cos(curl),wz+.12*sin(curl)),wrist,.09,.061,skin,5,1);
  if(close)limb(u-j*.068,wy-.085*cos(curl),wz+.085*sin(curl)+.023,.033,.076,.038,skin,-curl-.55,1,5);
  if(close)for(let i=-1;i<=2;i++){
   let len=.177+.015*cos(i*1.65);
   limb(u-j*.036+i*.021,wy-len*cos(curl),wz+len*sin(curl),.024,.103,.024,skin,-curl+.28,1,5)
  }
  const stride=j*sw*(odd?.201:.253),lift=max(0,-j*cos(e.step))*(odd?.048:.118);
  const hip=point(j*.108,.856,.001),knee=point(j*.118,.465+lift*.63,stride*.59+.049+lift*.43);
  const ankle=point(j*.126,.091+lift,stride);
  link(knee,hip,.204*min(build,1.16),.219,pants,7,5,.074);
  link(ankle,knee,.157,.169,pants,7,5,.061);
  part(1,...knee,.163*s,.166*s,.186*s,pants,a,0,-7);
  limb(j*.126,.059+lift,stride+.043,.143,.148,.291,boot,-stride*.39,1,7);
  limb(j*.126,.004+lift,stride+.043,.145,.038,.282,black,-stride*.39,0);
 }
}
