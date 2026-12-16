'use strict';
// Static hotel geometry. Shared spatial bins keep movement and ray queries local.
const Hotel=(()=>{
 const cells=new Map(),solids=[],N=129,dist=new Int16Array(N*N),queue=new Int32Array(N*N);
 const key=(x,z)=>Math.floor(x)*128+Math.floor(z);
 function add(x,z,w,d,h){
  const box=[x-w/2,x+w/2,z-d/2,z+d/2,h];solids.push(box);
  for(let i=Math.floor(box[0]-.4);i<=box[1]+.4;i++)for(let j=Math.floor(box[2]-.4);j<=box[3]+.4;j++){
   let k=key(i,j);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(box)
  }
 }
 const empty=[];
 function reset(){cells.clear();solids.length=0;open=null;last=-1;dist.fill(32767)}
 function floorAt(x,z,r=.28){
  let y=0;
  for(const [l,u,b,t,h] of cells.get(key(x,z))||empty)
   if(x>l-r&&x<u+r&&z>b-r&&z<t+r)y=max(y,h);
  return y
 }
 function free(x,z,r=.28,y=0){
  if(abs(x)>16-r||abs(z)>16-r)return false;
  return floorAt(x,z,r)<=y
 }
 function move(x,z,u,v,r=.28,y=0){
  if(free(x+u,z,r,y))x+=u;
  if(free(x,z+v,r,y))z+=v;
  return [x,z]
 }
 function limit([x,y,z],[u,v,w],end){
  for(const [l,r,b,t,h] of solids){
   const a=(l-x)/(u||1e-9),c=(r-x)/(u||1e-9),d=(b-z)/(w||1e-9),e=(t-z)/(w||1e-9);
   const enter=max(0,min(a,c),min(d,e)),exit=min(end,max(a,c),max(d,e));
   if(enter<=exit&&min(y+v*enter,y+v*exit)<=h)end=enter
  }
  return end
 }
 function clear(x,z,X,Z){
  return limit([x,1.1,z],[X-x,0,Z-z],1)===1
 }
 const index=(x,z)=>Math.round(x*4)+64+N*(Math.round(z*4)+64);
 const px=k=>(k%N-64)/4,pz=k=>(Math.floor(k/N)-64)/4;
 let open,last=-1;
 function update(x,z){
  if(!open)open=Uint8Array.from(dist,(_,i)=>+free(px(i),pz(i),.32));
  let start=index(x,z);
  if(!open[start]){
   let best=Infinity;
   for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){
    let k=index(x,z)+i+j*N,d=hypot(px(k)-x,pz(k)-z);
    if(open[k]&&d<best){best=d;start=k}
   }
  }
  if(start===last)return;last=start;
  dist.fill(32767);dist[start]=0;queue[0]=start;
  let end=1;
  for(let i=0;i<end;i++){
   let k=queue[i];
   for(let j of [k-1,k+1,k-N,k+N])if(open[j]&&dist[j]===32767){
    queue[end++]=j;dist[j]=dist[k]+1
   }
  }
 }
 function direction(x,z,X,Z){
  const dx=X-x,dz=Z-z;
  let k=index(x,z),best=Infinity,angle;
  const distance=hypot(dx,dz)||1;
  // Look ahead along the descending distance field without cutting corners.
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
   let p=k+i+j*N,d=dist[p];
   if(!(d<32767))continue;
   const u=px(p)-x,v=pz(p)-z,len=hypot(u,v);
   if(len<.09||len>1.08)continue;
   let cost=d+len*3.15-.12*(dx*u+dz*v)/distance;
   if(cost>=best)continue;
   if(!free(x+.33*u,z+.33*v,.24)||!free(x+.67*u,z+.67*v,.24))continue;
   best=cost;angle=atan2(u,v)
  }
  return angle??atan2(dx,dz)
 }
 return {reset,floorAt,add,free,move,limit,clear,update,direction,reachable:(x,z)=>dist[index(x,z)]<32767}
})();
