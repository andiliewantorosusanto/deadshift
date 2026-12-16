'use strict';
// Camera space in metres, +Z forward. A frame has a pivot and three local axes.
const Rig=(()=>{
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
 const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
 const mix=(a,b,k)=>add(a,mul(sub(b,a),k));
 const unit=a=>mul(a,1/(hypot(...a)||1));
 const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
 const axis=(m,[x,y,z])=>add(add(mul(m[1],x),mul(m[2],y)),mul(m[3],z));
 const point=(m,p)=>add(m[0],axis(m,p));
 const root=[[0,0,0],[1,0,0],[0,1,0],[0,0,1]];
 function frame(m,p,yaw=0,pitch=0,roll=0){
  const a=sin(yaw),b=cos(yaw),c=sin(pitch),d=cos(pitch),e=sin(roll),f=cos(roll);
  return [point(m,p),axis(m,[b*f-a*c*e,d*e,-a*f-b*c*e]),
   axis(m,[-b*e-a*c*f,d*f,a*e-b*c*f]),axis(m,[a*d,c,b*d])];
 }
 function between(a,b){
  let z=unit(sub(b,a)),x=unit(cross(abs(z[1])>.98?[1,0,0]:[0,1,0],z));
  return [mix(a,b,.5),x,cross(z,x),z]
 }
 return {point,root,frame,between,mix,mul,sub}
})();
