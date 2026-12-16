// Both WebGL programs use the same lights. Work in wing coordinates to evaluate
// only nearby fixtures, regardless of how many rooms surround the garden.
const lighting=`
uniform vec3 weather;
float outside(vec3 p){return 1.-smoothstep(7.45,8.32,max(abs(p.x),abs(p.z)));}
vec3 fixture(vec3 d,vec3 n,vec3 V,vec3 tint,float wet){
 float r=dot(d,d);vec3 l=d*inversesqrt(.001+r);
 float spec=pow(max(dot(reflect(-V,n),l),0.),32.);
 return tint*max(0.,1.-r*.044)*(.16+.94*max(0.,dot(n,l))+spec*wet*5.)/(.52+r);
}
vec3 illumination(vec3 p,vec3 q,vec3 n,vec3 V,float wet){
 float r=length(q),outer=outside(p);
 vec3 moon=normalize(vec3(-.48,.84,-.27));
 vec3 light=vec3(.099,.109,.123)+outer*vec3(.32,.42,.51)*(.28+.58*max(dot(n,moon),0.)+weather.y);
 vec2 offset=q.xy/max(q.z,.001)-vec2(.014,-.043);
 float cone=length(offset);
 float beam=(.16*(1.-smoothstep(.19,.68,cone))+.51*(1.-smoothstep(.175,.315,cone))+.47*exp(-cone*cone*58.));
 light+=weather.x*vec3(1.,.94,.78)*beam*(.25+1.89*max(0.,dot(n,V)))/(1.+.014*r*r);
 vec2 a=abs(p.xz);
 bool east=a.x>a.y;
 float signWing=east?sign(p.x):sign(p.z);
 vec2 uv=(east?vec2(-p.z,p.x):p.xz)*signWing;
 float center=clamp(floor((uv.x-2.43)/7.+.5),-1.,1.)*7.;
 vec2 delta=vec2(center+2.43,10.56)-uv;
 vec2 dir=(east?vec2(delta.y,-delta.x):delta)*signWing;
 if(center> -1.&&uv.y<11.)light+=fixture(vec3(dir.x,2.14-p.y,dir.y),n,V,vec3(3.3,1.68,.69)*(center==0.?weather.z:1.),wet);
 if(uv.y>11.&&abs(uv.x)<10.5){
  vec2 m=vec2(round(uv.x/7.)*7.,14.96)-uv;
  vec2 d=(east?vec2(m.y,-m.x):m)*signWing;
  light+=fixture(vec3(d.x,1.91-p.y,d.y),n,V,vec3(.51,.77,.94),wet);
 }
 if(uv.y<10.){
  vec2 t=vec2(2.72,5.94)*(p.z>0.?1.:-1.)-p.xz;
  light+=fixture(vec3(t.x,3.13-p.y,t.y),n,V,vec3(7.4,4.07,1.65),wet);
 }
 return light;
}
vec3 air(vec3 col,float d){
 return mix(col,vec3(.057,.081,.095)+weather.y*vec3(.13,.18,.23),1.-exp(-d*d*.00107));
}
`;
function bindLights(program){
 gl.uniform3f(gl.getUniformLocation(program,'weather'),+flashlight,storm,voltage)
}
function weatherTick(){
 const t=time%29.3;
 storm=1.46*Math.exp(-((t-10.1)**2)/.044)+.53*Math.exp(-((t-10.54)**2)/.009);
 voltage=1-.74*Math.pow(max(0,sin(time*2.64)),16)*(.5+.5*sin(time*53));
}
