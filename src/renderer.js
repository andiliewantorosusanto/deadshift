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
uniform vec4 move;uniform float aspect;uniform vec3 eye;uniform vec4 view;uniform vec2 lens;uniform bool hand;
out vec3 P,N,Q;out vec3 local;out vec4 C;
vec3 turn(vec3 a){
 vec2 b=vec2(a.y*rot.w-a.z*rot.z,a.y*rot.z+a.z*rot.w);
 return vec3(a.x*rot.y+b.y*rot.x,b.x,b.y*rot.y-a.x*rot.x);
}
void main(){
 local=v;P=turn(v*size)+pos;N=turn(normalize(n/size));C=col;
 vec3 d=P-eye;float z=dot(d.xz,view.xy);
 Q=hand?P:vec3(dot(d.xz,vec2(view.y,-view.x)),d.y*view.w-z*view.z,z*view.w+d.y*view.z);
 gl_Position=vec4(Q.xy*lens,Q.z*1.001-.061,Q.z);
 if(hand){
 vec2 uv=v.xy;
 float z0=.29+.57*(1.-uv.y)+.15*(.42-uv.x)-.067*exp(-24.*pow(abs(uv.y-uv.x*.62),2.));
 vec2 offset=vec2((uv.x-.201)*1.5,-(uv.y-.074))*.523;
 float dip=move.y;
 float rot=move.x*.083-dip*.54;
 vec3 p=vec3((offset+vec2(.061-move.z*.061,-.102+move.z*.036))*z0,z0);
 p.z-=move.x*.048;
 p.xy=mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*p.xy;
 p.xy+=vec2(.006*sin(move.w)+dip*.061,-.005*cos(move.w*2.)+.024*move.x-.4*dip);
 gl_Position=vec4(p.x*2./aspect,p.y*2.,0.,p.z);
 }
}`);
compile(gl.FRAGMENT_SHADER,`
in vec3 P,N,Q;in vec4 C;uniform bool hand;uniform float shot;uniform vec3 goal;out vec4 outCol;
in vec3 local;
uniform sampler2D works, flesh,toolMap;uniform float evolution;
uniform vec3 eye;
uniform vec2 bodies[38];uniform int count;
vec3 tile(sampler2D atlas,vec2 uv,vec2 offset){
 vec2 st=1.-abs(mod(uv,2.)-1.);
 return textureGrad(atlas,offset+.011+st*.478,dFdx(uv)*.478,dFdy(uv)*.478).rgb;
}
float sq(vec2 p){return dot(p,p);}
void main(){
 if(hand){
 vec4 paint=texture(toolMap,local.xy);
 if(paint.a<.2)discard;
 float power=exp(-sq((local.xy-vec2(.516,.238))*vec2(13.,27.)));
 vec3 charge=mix(vec3(.85,.26,.01),vec3(.18,.62,.94),step(1.,evolution));
 if(evolution>=2.)charge=evolution>2.?vec3(.87,.53,.21):vec3(1.,.12,.03);
 vec3 color=paint.rgb*(vec3(.72,.79,.84)+shot*vec3(1.5,.68,.2)*(1.-local.y));
 color+=charge*power*(.19+evolution*.19);
 outCol=vec4(color,1.);return;
 }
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
 }else if(id==3.||id==4.){
 vec3 face=tile(flesh,front,vec2(id==3.?0.:.5,0.));
 base=mix(tile(flesh,front,vec2(0.,.5)),face,smoothstep(.05,.52,local.z));
 }else if(id==5.){
 base=tile(flesh,front,vec2(0.,.5))*.89;
 }else if(id==6.){
 base=tile(flesh,front,vec2(.5))*mix(vec3(.72),C.rgb*4.,.52);
 }else if(id==7.){
 base=tile(works,front,vec2(.5))*(.4+C.rgb*2.3);
 }else if(id==8.){
 vec3 tissue=tile(flesh,front,vec2(0.,.5));
 float veins=tile(works,front*.63,vec2(0.)).r;
 float pores=smoothstep(.22,.52,.53*veins+.47*tissue.r);
 float fres=pow(max(0.,dot(n,V)),2.);
 float heat=clamp((pores*.89+.21)*fres,0.,1.)*C.r;
 vec3 crust=vec3(.21,.049,.028)*tissue;
 vec3 lava=mix(vec3(.73,.081,.008),vec3(1.,.74,.25),smoothstep(.52,.98,heat));
 outCol=vec4(mix(crust,lava,smoothstep(.12,.49,heat))+.16*pow(max(0.,dot(n,normalize(V+vec3(-.45,.61,.2)))),16.),1.);
 return;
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
const model=textureMap('assets/launcher.png',2,'toolMap');
const coords=new Float32Array(76);
function mesh(kind){
 let data=[];
 function quad(a,b,c,d){data.push(...a,...b,...c,...c,...d,...a)}
 if(kind===6){
 function uv(i,j){return [i/48,j/32,1,0,0,1]}
 for(let i=0;i<48;i++)for(let j=0;j<32;j++)quad(uv(i,j),uv(i+1,j),uv(i+1,j+1),uv(i,j+1))
 }else if(!kind){
 for(let i=0;i<3;i++)for(let s of [-1,1]){
 function pt(x,y){let n=[0,0,0];n[i]=s;let p=n.slice();p[(i+1)%3]=x;p[(i+2)%3]=y;return [...p,...n]}
 quad(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1))}
 }else{
 let slices=[0,14,20,30,22,14][kind],m=[0,9,1,21,14,9][kind];
 function pt(i,j){
 let a=i*2*PI/slices,b=(j/m-.5)*PI,y=sin(b),r=kind===2?1:cos(b);
 let X=sin(a),Z=cos(a),px=r*X,pz=r*Z;
 if(kind===3){
 px*=.94+.13*y;
 pz*=1.+.09*y;
 if(Z>0)pz+=.14*Math.exp(-px*px*45-((y+.13)**2)*21)-.052*Math.exp(-((abs(px)-.32)**2+(y-.09)**2)*38);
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
const batches=[0,1,2,3,4,5,6].map(mesh);
function part(k,x,y,z,w,t,d,c,yaw=0,pitch=0,lit=0){
 let b=batches[k],a=b.a,i=b.i;
 a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=w/2;a[i++]=t/2;a[i++]=d/2;
 a[i++]=(c>>16)/255;a[i++]=((c>>8)&255)/255;a[i++]=(c&255)/255;a[i++]=lit;
 a[i++]=sin(yaw);a[i++]=cos(yaw);a[i++]=sin(pitch);a[i++]=cos(pitch);b.i=i
}
let instances=0;
function draw(hand){
 gl.uniform1i(U('hand'),hand);
 for(let b of batches){
 if(b.i){gl.bindVertexArray(b.vao);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.bufferData(gl.ARRAY_BUFFER,b.a.subarray(0,b.i),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLES,0,b.count,b.i/14);instances+=b.i/14}
 b.i=0}
}
