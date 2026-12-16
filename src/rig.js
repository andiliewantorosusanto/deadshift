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
 const program=gl.createProgram();
 function shader(t,src){
  let s=gl.createShader(t);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`
 layout(location=0) in vec3 v;layout(location=1) in vec3 n;
 layout(location=2) in vec3 pos;layout(location=3) in vec3 size;
 layout(location=4) in vec3 A;layout(location=5) in vec3 B;layout(location=6) in vec3 D;
 layout(location=7) in vec4 color;
 uniform vec2 lens;
 out vec3 P,N,L;out vec4 C;out vec3 normal;
 void main(){
  mat3 basis=mat3(A,B,D);
  L=v*size;P=pos+basis*L;N=basis*n;normal=n;C=color;
  gl_Position=vec4(P.xy*lens,P.z*1.01-.046,P.z);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 in vec3 P,N,L,normal;in vec4 C;
 uniform sampler2D atlas;uniform float exposure;uniform float flash;uniform vec3 origin;out vec4 result;
 void main(){
  vec3 n=normalize(N),v=normalize(-P);
  if(dot(n,v)<0.)n=-n;
  vec3 a=abs(normal);vec2 uv=a.z>.7?L.xy:(a.y>a.x?L.xz:L.yz);
  bool fabric=C.a==1. || C.a==2.;
  vec2 st=uv*(fabric?4.4:2.85)+.5;
  vec2 uv2=(1.-abs(mod(st,2.)-1.))*.448+vec2(fabric?.525:.025,.525);
  vec3 map=texture(atlas,uv2).rgb;
  float grit=dot(map,vec3(.29,.59,.12));
  vec3 cool=normalize(vec3(-.62,.88,-.21));
  vec3 warm=normalize(vec3(.75,.57,.36));
  float edge=pow(1.-max(dot(n,v),0.),3.);
  float key=max(0.,dot(n,cool));
  float fill=max(0.,dot(n,warm));
  vec3 albedo=C.rgb*(.55+grit*1.52);
  if(C.a==-3.&&a.x>.75){
   float rib=sin((L.z-L.y*L.y*2.18)*294.);
   albedo*=.72+.35*smoothstep(-.3,.6,rib);
  }
  if(C.a==-1.){
   float t=uv.y*367.+sin(uv.x*105.+uv.y*75.)*3.+sin(uv.x*315.+uv.y*86.);
   albedo*=.86+.14*sin(t)+.07*sin(t*2.41)+.13*sin(t*.23);
  }
  vec3 diffuse=albedo*(vec3(.32,.34,.4)+vec3(.91,1.05,1.22)*key+vec3(.94,.62,.38)*fill);
  float metal=fabric?.12:(C.a==3.?.32:1.);
  vec3 refl=reflect(-v,n);
  vec3 shine=vec3(.55,.7,.82)*pow(max(0.,dot(refl,cool)),14.)+vec3(1.,.62,.29)*pow(max(0.,dot(refl,warm)),16.);
  shine+=vec3(.43,.54,.65)*pow(max(0.,refl.y),8.);
  vec3 light=diffuse+metal*(.24+grit)*(shine+.26*edge)+vec3(.05,.064,.08)*edge;
  if(C.a==-2.){
   float facet=smoothstep(-.0003,.0003,L.z);
   float glint=pow(max(0.,1.-abs(L.y*7.-refl.y*.35)),5.);
   light=vec3(.7,.78,.86)*(.33+.3*facet+.19*grit+.37*glint+.1*refl.x);
  }
  if(C.a==2.)light*=.8+.2*sin(uv.x*1850.)*sin(uv.y*1850.);
  if(C.a>=4.)light=C.rgb*(C.a-3.);
  vec3 r=origin-P;
  light*=exposure;
  light+=flash*vec3(1.,.43,.11)*(.14+max(0.,dot(normalize(r),n)))*.14/(.045+dot(r,r));
  result=vec4(light,1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 // Rounded plate, smooth tube, ellipsoid, tapered sleeve and six-sided hardware.
 function geometry(kind){
  const vertices=[];
  const rounded=kind===0,segments=[24,32,18,32,6,4,24,24][kind];
  const rings=kind>=6?20:kind===5?5:kind===2?12:kind===3?32:5;
  function vertex(i,j){
   let a=i*PI*2/segments,c=cos(a),s=sin(a),u=j/rings,b=(u-.5)*PI;
   if(kind>=6){
    let k=Math.floor(i/6),q=(k+(i%6)/5)*PI*.5;
    let X=cos(q),Z=sin(q),r=kind===6?1.73:.48;
    let x=(k===0||k===3?.82:-.82)+.18*X,z=(k<2?.87:-.87)+.13*Z;
    return [x,1-2*u,z+r*u*u,X,u*r*.43*Z,Z]
   }
   if(kind===5){
    let r=[.8,1,1,.83,.52,.004][j],y=[-1,-.72,.26,.59,.831,1][j],q=(i+.5)*PI*.5;
    return [c*r,y,s*r+.28*max(0,y),cos(q),.16,sin(q)]
   }
   if(kind===2){let v=[c*cos(b),s*cos(b),sin(b)];return [...v,...v]}
   if(kind===3){
    let f=.86-.22*u+.036*sin(28*u+sin(a*3))+.03*sin(48*u+a*2)+.017*sin(9*a+u);
    return [c*f,s*f,2*u-1,c,s,.13-.21*cos(28*u+sin(a*3))-.27*cos(48*u+a*2)]
   }
   let radius=[0,.925,1,1,.925,0][j],z=[-1,-1,-.937,.937,1,1][j];
   let x=c,y=s;
   if(rounded){
    let k=Math.floor(i/6),t=(k+(i%6)/5)*PI*.5;
    c=cos(t);s=sin(t);x=(k===0||k===3?.77:-.77)+.23*c;y=(k<2?.77:-.77)+.23*s;
   }
   return [x*radius,y*radius,z,j===2||j===3?c:0,j===2||j===3?s:0,j<2?-1:j>3?1:0]
  }
  for(let i=0;i<segments;i++)for(let j=0;j<rings;j++){
   let a=vertex(i,j),b=vertex((i+1)%segments,j),c=vertex((i+1)%segments,j+1),d=vertex(i,j+1);
   vertices.push(...a,...b,...c,...a,...c,...d)
  }
  let vao=gl.createVertexArray();gl.bindVertexArray(vao);
  function buffer(){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);return b}
  function attr(i,k,stride,offset){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,gl.FLOAT,false,4*stride,4*offset);if(i>1)gl.vertexAttribDivisor(i,1)}
  buffer();gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);attr(0,3,6,0);attr(1,3,6,3);
  let buf=buffer();for(let i=2;i<=7;i++)attr(i,i===7?4:3,19,(i-2)*3);
  return {vao,buf,count:vertices.length/6,data:new Float32Array(19*512),cursor:0}
 }
 const groups=[0,1,2,3,4,5,6,7].map(geometry);
 function part(kind,m,p,size,col,mat=0){
  let g=groups[kind],i=g.cursor,d=g.data;
  d.set(point(m,p),i);d.set(mul(size,.5),i+3);
  d.set(m[1],i+6);d.set(m[2],i+9);d.set(m[3],i+12);
  d[i+15]=(col>>16)/255;d[i+16]=((col>>8)&255)/255;d[i+17]=(col&255)/255;d[i+18]=mat;
  g.cursor=i+19
 }
 function link(kind,a,b,w,t,col,mat){
  part(kind,between(a,b),[0,0,0],[w,t,hypot(...sub(b,a))],col,mat)
 }
 const uniform=name=>gl.getUniformLocation(program,name);
 function draw(tip,flash){
  gl.useProgram(program);gl.uniform2f(uniform('lens'),1.64*H/W,1.64);
  gl.uniform1f(uniform('exposure'),(flashlight?.66:.31)+storm*.21);
  gl.uniform3fv(uniform('origin'),tip);gl.uniform1f(uniform('flash'),flash);
  gl.uniform1i(uniform('atlas'),0);
  for(let g of groups)if(g.cursor){
   gl.bindVertexArray(g.vao);gl.bindBuffer(gl.ARRAY_BUFFER,g.buf);
   gl.bufferData(gl.ARRAY_BUFFER,g.data.subarray(0,g.cursor),gl.DYNAMIC_DRAW);
   gl.drawArraysInstanced(gl.TRIANGLES,0,g.count,g.cursor/19);instances+=g.cursor/19;g.cursor=0
  }
  gl.useProgram(prog)
 }
 return {point,root,frame,between,mix,part,link,draw}
})();
