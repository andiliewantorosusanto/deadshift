'use strict';
window.onerror=(m,f,l)=>document.querySelector('#err').textContent=m+' line '+l;
const $=s=>document.getElementById(s), gl=$('scene').getContext('webgl2',{antialias:true,alpha:false}),ui=$('ui'),h=ui.getContext('2d');
if(!gl)throw Error('WebGL 2 is required. Enable browser graphics acceleration.');
const {sin,cos,PI,hypot,atan2,min,max,abs,random}=Math,clamp=(a,l,r)=>max(l,min(a,r));
const prog=gl.createProgram();
function compile(type,src){
 let s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)
}
compile(gl.VERTEX_SHADER,`
layout(location=0)in vec3 v;layout(location=1)in vec3 n;
layout(location=2)in vec3 pos;layout(location=3)in vec3 size;
layout(location=4)in vec4 col;layout(location=5)in vec4 rot;
uniform vec3 eye;uniform vec4 view;uniform vec2 lens;
out vec3 P,N,Q;out vec3 local;out vec4 C;
vec3 turn(vec3 a){
 vec2 b=vec2(a.y*rot.w-a.z*rot.z,a.y*rot.z+a.z*rot.w);
 return vec3(a.x*rot.y+b.y*rot.x,b.x,b.y*rot.y-a.x*rot.x);
}
void main(){
 local=v;P=turn(v*size)+pos;N=turn(normalize(n/size));C=col;
 vec3 d=P-eye;float z=dot(d.xz,view.xy);
 Q=vec3(dot(d.xz,vec2(view.y,-view.x)),d.y*view.w-z*view.z,z*view.w+d.y*view.z);
 gl_Position=vec4(Q.xy*lens,Q.z*1.001-.061,Q.z);
}`);
compile(gl.FRAGMENT_SHADER,`
in vec3 P,N,Q;in vec4 C;uniform float shot;uniform vec3 goal;out vec4 outCol;
in vec3 local;
uniform sampler2D works, flesh, faces, clothes;
uniform vec3 eye;
uniform vec2 bodies[38];uniform int count;
vec3 tile(sampler2D atlas,vec2 uv,vec2 offset){
 vec2 st=1.-abs(mod(uv,2.)-1.);
 return textureGrad(atlas,offset+.011+st*.478,dFdx(uv)*.478,dFdy(uv)*.478).rgb;
}
float sq(vec2 p){return dot(p,p);}
void main(){
 vec3 n=normalize(N),V=normalize(eye-P);
 float dist=length(Q),id=-C.a;
 vec3 base=C.rgb;
 vec2 uv=abs(n.y)>.65?P.xz:(abs(n.x)>.65?vec2(P.z,-P.y):vec2(P.x,-P.y));
 vec2 front=vec2(.5-local.x*.429,.46-local.y*.472);
 bool ground=id==1.;
 float wet=0.;
 if(ground){
 vec3 floorTex=tile(works,P.xz*.243,vec2(0));
 base=floorTex*.84;
 wet=smoothstep(.12,.4,floorTex.g);
 if(abs(abs(P.x)-3.)<.055 && fract(P.z*.32)<.72 && floorTex.r>.27)base*=vec3(1.55,1.22,.64);
 }else if(id==2.){
 base=tile(works,uv/5.4,vec2(.5,0))*.94;
 }else if(id>=10.&&id<18.){
  float f=mod(id-10.,4.);
  vec2 offset=vec2(mod(f,2.),floor(f*.5))*.5;
  vec2 faceUV=vec2(.5-local.x*.445,.442-local.y*.562);
  vec3 face=tile(faces,clamp(faceUV,.006,.994),offset);
  vec3 scalp=tile(flesh,front,vec2(0.,.5))*C.rgb*1.44;
  base=mix(scalp,face,smoothstep(.0,.5,local.z));
  base=mix(base,vec3(dot(base,vec3(.27,.62,.11))),.21)*vec3(.91,.99,1.);
  wet=.14;
 }else if(id>=24.){
  float f=id-24.;
  vec2 offset=vec2(mod(f,2.),floor(f*.5))*.5;
  vec2 uvSleeve=vec2(.089+.063*local.x,.49-.245*local.y);
  vec3 cloth=tile(clothes,uvSleeve,offset);
  base=mix(cloth,C.rgb,.26);
 }else if(id>=20.){
  float f=id-20.;
  vec2 offset=vec2(mod(f,2.),floor(f*.5))*.5;
  vec3 clothing=tile(clothes,vec2(.5-.48*local.x,.5-.49*local.y),offset);
  base=mix(C.rgb*.63,clothing,smoothstep(-.15,.47,local.z));
 }else if(id==5.){
  base=tile(flesh,front,vec2(0.,.5))*C.rgb*vec3(1.27,1.42,1.51);
 }else if(id==7.||id==9.){
  base=tile(works,front,vec2(.5))*C.rgb*2.39;
 }else if(C.a==0.){
 vec3 metal=tile(works,uv*.54,vec2(0.,.5));
 base=base*(.38+metal*3.35);
 wet=.22;
 }
 vec3 moon=normalize(vec3(-.54,.82,.34));
 float diff=max(0.,dot(n,moon));
 vec3 light=vec3(.18,.207,.235)+diff*vec3(.43,.51,.59);
 float beam=smoothstep(.867,.992,Q.z/dist);
 float lamp=beam/(1.+dist*dist*.036);
 light+=vec3(1.,.92,.79)*lamp*(.56+.82*max(dot(n,V),0.));
 vec3 g=P-goal;light+=vec3(.16,.47,.39)/(1.+dot(g,g)*.54);
 vec3 a=vec3(abs(P.x)-11.,P.y-2.,mod(P.z+5.,10.)-5.);
 light+=vec3(4.7,1.32,.32)/(1.+dot(a,a)*.56);
 vec3 b=vec3(mod(P.x+4.,8.)-4.,P.y-3.5,abs(P.z)-12.45);
 light+=vec3(3.5,1.55,.54)/(1.+dot(b,b)*.78);
 float rim=pow(1.-abs(dot(n,V)),3.);
 vec3 refl=reflect(-V,n);
 vec3 shine=vec3(.46,.61,.73)*pow(max(0.,dot(refl,moon)),18.);
 shine+=vec3(1.,.78,.51)*pow(max(0.,dot(refl,normalize(-b))),34.);
 if(ground||P.y<.06){
 float shadow=1.;
 for(int i=0;i<38;i++){
 if(i>=count)break;
 vec2 d=P.xz-bodies[i];
 shadow*=.12+.88*smoothstep(0.,1.,sq(d*vec2(1.35,2.22)));
 }
 light*=max(.035,shadow);
 shine*=shadow;
 }
 light*=.58+.42*smoothstep(-.1,1.35,P.y);
 if(id>=3.&&id<=7.)light+=vec3(.2,.27,.32)*rim;
 vec3 color=base*(light+shot*vec3(2.,1.,.4)/(1.+dist*.35)+max(C.a,0.))+shine*wet*.51;
 if(id>=10.&&id<18.){
  color+=base*vec3(.14,.17,.19);
  if(id>=14.)color+=vec3(.99,.49,.18)*smoothstep(.035,.61,rim)*(.61+.33*smoothstep(2.,10.,dist));
 }
 vec3 fog=mix(vec3(.095,.131,.15),vec3(.225,.267,.29),smoothstep(-.15,.53,Q.y/dist));
 float haze=1.-exp(-dist*dist*.00155);
 outCol=vec4(mix(color,fog,haze),1.);
}`);
gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
const U=k=>gl.getUniformLocation(prog,k);
function textureMap(src,unit,name){
 const img=new Image(),tex=gl.createTexture();
 gl.uniform1i(U(name),unit);
 img.onload=()=>{
 gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 let ext=gl.getExtension('EXT_texture_filter_anisotropic');
 if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 };
 img.src=src;return img
}
const environment=textureMap('assets/materials.png',0,'works'),character=textureMap('assets/infected.png',1,'flesh');
const portraits=textureMap('assets/portraits.png',2,'faces'),uniforms=textureMap('assets/wardrobe.png',3,'clothes');
const coords=new Float32Array(76);
function mesh(kind){
 let data=[];
 function quad(a,b,c,d){data.push(...a,...b,...c,...c,...d,...a)}
if(!kind){
 for(let i=0;i<3;i++)for(let s of [-1,1]){
 function pt(x,y){let n=[0,0,0];n[i]=s;let p=n.slice();p[(i+1)%3]=x;p[(i+2)%3]=y;return [...p,...n]}
 quad(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1))}
 }else{
 let slices=[0,14,20,30,22,14][kind],m=[0,9,1,21,14,9][kind];
 function pt(i,j){
 let a=i*2*PI/slices,b=(j/m-.5)*PI,y=sin(b),r=kind===2?1:cos(b);
 let X=sin(a),Z=cos(a),px=r*X,pz=r*Z;
 if(kind===3){
 px*=.945+.098*y;
 pz*=1.+.035*y;
 if(Z>0)pz+=.085*Math.exp(-px*px*45-((y+.086)**2)*28)-.052*Math.exp(-((abs(px)-.37)**2+(y-.18)**2)*38);
 }
 if(kind===4||kind===5){
 y=j/m*2-1;
 let profile=kind===4?[.68,.8,.76,.73,.74,.76,.8,.87,.93,.97,1,.99,.91,.54,.31]:[.57,.64,.72,.8,.94,1,.97,.93,.78,.55];
 px=X*profile[j];pz=Z*profile[j];
 }
 return [px,y,pz,X*(kind===2?1:cos(b)),kind===2?0:y*(kind>=4?.45:1),Z*(kind===2?1:cos(b))]
 }
 for(let i=0;i<slices;i++)for(let j=0;j<m;j++){
 quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1));
 if(kind===2)for(let s of [-1,1])for(let k of [i,i+1,-1])data.push(k<0?0:sin(k*2*PI/slices),s,k<0?0:cos(k*2*PI/slices),0,s,0)
 }}
 let vao=gl.createVertexArray();gl.bindVertexArray(vao);
 function buffer(){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);return b}
 function attr(i,n,stride,offset){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride*4,offset*4);if(i>1)gl.vertexAttribDivisor(i,1)}
 buffer();gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);attr(0,3,6,0);attr(1,3,6,3);
 let b=buffer();attr(2,3,14,0);attr(3,3,14,3);attr(4,4,14,6);attr(5,4,14,10);
 return {vao,b,count:data.length/6,a:new Float32Array(14*12000),i:0,static:0}
}
const batches=[0,1,2,3,4,5].map(mesh);
function part(k,x,y,z,w,t,d,c,yaw=0,pitch=0,lit=0){
 let b=batches[k],a=b.a,i=b.i;
 a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=w/2;a[i++]=t/2;a[i++]=d/2;
 a[i++]=(c>>16)/255;a[i++]=((c>>8)&255)/255;a[i++]=(c&255)/255;a[i++]=lit;
 a[i++]=sin(yaw);a[i++]=cos(yaw);a[i++]=sin(pitch);a[i++]=cos(pitch);b.i=i
}
let instances=0;
function draw(){
 for(let b of batches){
 if(b.i){gl.bindVertexArray(b.vao);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.bufferData(gl.ARRAY_BUFFER,b.a.subarray(0,b.i),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLES,0,b.count,b.i/14);instances+=b.i/14}
 b.i=0}
}
