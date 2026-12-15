'use strict';
// Minimal reader for the packed, uncompressed mesh produced by tools/sculpt.cjs.
const InfectedModel=(()=>{
 const program=gl.createProgram(),vao=gl.createVertexArray();
 const matrices=new Float32Array(17*16),uniform=name=>gl.getUniformLocation(program,name);
 let count=0;
 function shader(type,source){
  const obj=gl.createShader(type);
  gl.shaderSource(obj,'#version 300 es\nprecision highp float;\n'+source);gl.compileShader(obj);
  if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(obj));
  gl.attachShader(program,obj)
 }
 shader(gl.VERTEX_SHADER,`
 layout(location=0)in vec3 position;layout(location=1)in vec3 normal;
 layout(location=2)in vec3 paint;layout(location=3)in float surface;
 layout(location=4)in vec4 bone;layout(location=5)in vec4 weight;layout(location=6)in vec2 uv;
 uniform mat4 bones[17];uniform vec3 eye;uniform vec4 view;uniform vec2 lens;
 uniform vec4 style;
 out vec3 P,N,Q,L,C;out vec2 st;flat out float material;
 void main(){
  vec3 v=position;
  float trunk=(1.-smoothstep(1.39,1.55,v.y))*smoothstep(.48,.84,v.y);
  v.x*=1.+(style.x-1.)*trunk*.86;
  v.z*=1.+(style.x-1.)*trunk*1.76;
  float skull=smoothstep(1.52,1.61,v.y);
  v.x*=1.+skull*(.17*(style.x-1.)+.09*(style.w-.5));
  v.z+=skull*(style.w-.5)*.013;
  mat4 m=bones[int(bone.x)]*weight.x+bones[int(bone.y)]*weight.y;
  P=(m*vec4(v,1.)).xyz;N=mat3(m)*normal;C=paint;L=position;st=uv;material=surface;
  vec3 d=P-eye;float z=dot(d.xz,view.xy);
  Q=vec3(dot(d.xz,vec2(view.y,-view.x)),d.y*view.w-z*view.z,z*view.w+d.y*view.z);
  gl_Position=vec4(Q.xy*lens,Q.z*1.001-.061,Q.z);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 in vec3 P,N,Q,L,C;in vec2 st;flat in float material;
 uniform sampler2D atlas,cloth,dermis;
 uniform vec4 style;uniform vec3 eye;uniform float flash;
 out vec4 outCol;
 vec3 sampleTile(sampler2D t,vec2 p,vec2 offset){
  vec2 q=1.-abs(mod(p,2.)-1.);
  return textureGrad(t,offset+.018+.463*q,dFdx(p)*.463,dFdy(p)*.463).rgb;
 }
 void main(){
  vec3 n=normalize(N),V=normalize(eye-P);
  if(dot(n,V)<0.)n=-n;
  vec3 base=C;
  vec2 patchUV=vec2(mod(style.y,2.),floor(style.y*.5))*.5;
  float wet=.0;
  if(material<.5){
   vec2 p=vec2(L.x+L.z*.27,L.y+L.z*.18);
   vec3 pores=sampleTile(dermis,p*5.3,vec2(0.,.5));
   float stain=sampleTile(atlas,p*3.3+style.ww,vec2(.0)).r;
   base*=vec3(.89,.99,1.01)*(.48+pores*1.02);
   if(style.z==3.)base*=vec3(.66,.6,.61);
   if(L.y>1.53){
    float spot=smoothstep(.41,.67,stain)*smoothstep(.12,.41,pores.r);
    base=mix(base,base*vec3(.55,.21,.18),spot*.8);
    vec3 f=(L-vec3(0.,1.646,.042))*1000.;
    float hairline=46.+.36*f.z+47.*style.w+6.*sin(f.x*.09)+51.*(pores.r-.3);
    float scalp=smoothstep(hairline-21.,hairline+9.,f.y);
    float front=smoothstep(25.,75.,f.z);
    float streak=abs(f.x+40.-.13*f.y+6.*sin(f.y*.1)+13.*(pores.r-.4));
    float tear=(1.-smoothstep(2.,11.,streak)) * smoothstep(-90.,-34.,f.y)*(1.-smoothstep(3.,15.,f.y));
    float bite=1.-smoothstep(18.,49.,length(vec2(f.x,(f.y+71.)*.86))+56.*(pores.r-.33));
    if(C.r>.31 && C.b<.5 && C.g<.54)base=mix(base,vec3(.25,.058,.039)*(.47+pores.r),front*max(bite*.78,tear));
    base*=1.28;
    if(style.z!=2.)base=mix(base,vec3(.079,.068,.054)*(.51+pores.r),scalp);
    wet=.09;
    if(C.b>.5||L.y<1.61)wet=.2;
   }
  }else if(material<2.5){
   vec2 u=material<1.5?vec2(.5-L.x*2.14,1.-(L.y-.84)*1.6):vec2(.068+.059*st.x,.12+.72*st.y);
   base*=sampleTile(cloth,u,patchUV)*1.15;
   if(material<1.5&&L.z<0.)base=mix(base,sampleTile(cloth,vec2(.08+.08*st.x,st.y),patchUV),smoothstep(.0,.065,-L.z));
  }else{
   base*=.56+1.5*sampleTile(atlas,L.xy*3.+L.z*.8,vec2(.5));
  }
  float dist=length(Q);
  float beam=smoothstep(.861,.988,Q.z/dist)/(1.+dist*dist*.036);
  vec3 sun=normalize(vec3(-.74,.68,.28));
  vec3 light=vec3(.23,.26,.29)+vec3(.82,.94,1.07)*max(0.,dot(n,sun));
  light+=vec3(1.,.935,.86)*beam*(.14+.99*max(0.,dot(n,normalize(V+vec3(.38,.48,0.)))));
  light+=flash*vec3(2.,1.,.4)/(1.+dist*.35);
  vec3 color=base*light*1.32+wet*pow(max(dot(reflect(-V,n),sun),0.),23.);
  color*=.64+.36*smoothstep(.02,1.28,P.y);
  float haze=1.-exp(-dist*dist*.00155);
  outCol=vec4(mix(color,vec3(.11,.145,.16),haze),1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 const ready=fetch('assets/infected.glb?v=5').then(r=>{if(!r.ok)throw Error('Missing infected model');return r.arrayBuffer()}).then(bytes=>{
  const data=new DataView(bytes),length=data.getUint32(12,true);
  const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,length)));
  const mesh=doc.meshes[0].primitives[0];
  if(doc.skins[0].joints.length!==17)throw Error('Skeleton mismatch');
  function stream(key,target){
   const a=doc.accessors[key],v=doc.bufferViews[a.bufferView];
   gl.bindBuffer(target,gl.createBuffer());
   gl.bufferData(target,new Uint8Array(bytes,28+length+v.byteOffset,v.byteLength),gl.STATIC_DRAW);
   return a
  }
  gl.bindVertexArray(vao);
  ['POSITION','NORMAL','COLOR_0','_SURFACE','JOINTS_0','WEIGHTS_0','TEXCOORD_0'].forEach((name,i)=>{
   const a=stream(mesh.attributes[name],gl.ARRAY_BUFFER);
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,[3,3,3,1,4,4,2][i],a.componentType,false,0,0)
  });
  count=stream(mesh.indices,gl.ELEMENT_ARRAY_BUFFER).count;gl.bindVertexArray(null)
 });
 function draw(){
  gl.useProgram(program);gl.bindVertexArray(vao);
  gl.uniform3f(uniform('eye'),x,eyeY,z);
  gl.uniform4f(uniform('view'),sin(yaw),cos(yaw),sin(pitch),cos(pitch));
  gl.uniform2f(uniform('lens'),2*F/W,2*F/H);
  gl.uniform1f(uniform('flash'),slot===3?0:max(0,kick*3-2));
  gl.uniform1i(uniform('atlas'),0);gl.uniform1i(uniform('dermis'),1);gl.uniform1i(uniform('cloth'),3);
  for(const e of foes){
   const u=e.x-x,v=e.z-z,d=u*sin(yaw)+v*cos(yaw);
   if(d< -2||abs(u*cos(yaw)-v*sin(yaw))>2+(max(d,0)+2)*W/(2*F))continue;
   const {bones,build}=pose(e);
   for(let i=0;i<17;i++){
    let k=i*16;
    for(const j of [1,2,3,0]){
     const b=bones[i][j];matrices[k++]=b[0];matrices[k++]=b[1];matrices[k++]=b[2];matrices[k++]=j===0?1:0
    }
   }
   gl.uniformMatrix4fv(uniform('bones[0]'),false,matrices);
   gl.uniform4f(uniform('style'),build,types[e.t][5],e.skin,e.variation);
   gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);instances++
  }
  gl.useProgram(prog)
 }
 return {ready,draw}
})();
