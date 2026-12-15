'use strict';
// Original character model. Run node tools/sculpt.cjs to bake the neutral rig.
const fs=require('node:fs'),path=require('node:path');
const {sin,cos,PI,exp,abs,max,min,hypot,pow}=Math;
const P=[],N=[],C=[],J=[],W=[],I=[],UV=[];
const joints=[[0,.91,0],[0,1.01,0],[0,1.42,.01],[0,1.55,.03],[0,1.62,.042]];
const parents=[-1,0,1,2,3],names=['Hips','Spine','Neck','Head','Jaw'];
for(const j of [-1,1]){
 const n=j<0?5:11;
 joints.push([j*.194,1.383,0],[j*.302,1.085,.006],[j*.362,.816,.04],[j*.096,.88,0],[j*.102,.473,.017],[j*.107,.091,0]);
 parents.push(1,n,n+1,0,n+3,n+4);
 for(const k of ['UpperArm','Forearm','Hand','Thigh','Calf','Foot'])names.push((j<0?'L_':'R_')+k);
}
const sub=(a,b)=>a.map((x,i)=>x-b[i]),unit=a=>a.map(x=>x/(hypot(...a)||1));
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const saturate=x=>max(0,min(1,x)),ease=x=>saturate(x)**2*(3-2*saturate(x));
const gauss=(x,y)=>exp(-x*x-y*y);
const skin=[.55,.492,.413],lip=[.265,.109,.092],rot=[.17,.079,.069],black=[.038,.029,.026],ivory=[.665,.574,.406];
const tint=(rgb,k)=>rgb.map(v=>v*k);
function vertex(p,c,b,mat,uv){
 P.push(...p);N.push(0,0,0);C.push(...c,mat);UV.push(...uv);
 const [a,d,w]=typeof b==='number'?[b,0,0]:b;
 J.push(a,d,0,0);W.push(1-w,w,0,0)
}
function tri(a,b,c){
 const pa=P.slice(3*a,3*a+3),pb=P.slice(3*b,3*b+3),pc=P.slice(3*c,3*c+3);
 const n=cross(sub(pb,pa),sub(pc,pa));
 for(const i of [a,b,c])for(let k=0;k<3;k++)N[3*i+k]+=n[k];
 I.push(a,b,c)
}
function surface(cols,rows,fn){
 const base=P.length/3;
 for(let j=0;j<=rows;j++)for(let i=0;i<cols;i++){
  fn(i*2*PI/cols,j,j/rows);
  if(j){const a=base+(j-1)*cols+i,b=base+(j-1)*cols+(i+1)%cols;
   tri(a,b,b+cols);tri(a,b+cols,a+cols)}
 }
}
function blob(x,y,z,w,h,d,c,b,mat=0,roll=0,cols=10){
 surface(cols,8,(a,j,t)=>{
  const u=(t-.5)*PI,X=sin(a)*cos(u)*w,Y=sin(u)*h;
  vertex([x+X*cos(roll)-Y*sin(roll),y+Y*cos(roll)+X*sin(roll),z+d*cos(a)*cos(u)],c,b,mat,[X*8,Y*8])
 })
}
// Horizontal cross sections [elevation, width, depth, offset X, offset Z].
function loft(profile,cols,bone,c,mat,warp){
 surface(cols,profile.length-1,(a,j,t)=>{
  const [y,w,d,x=0,z=0]=profile[j],u=sin(a),v=cos(a);
  let p=[x+w*u,y,z+d*v];
  if(warp)p=warp(p,a,t,j);
  vertex(p,typeof c==='function'?c(p,a,t,j):c,typeof bone==='function'?bone(p,a,t,j):bone,mat,[.5-.49*u,1-t])
 })
}
// Continuous trunk, trapezius and neck. The cloth ends beneath the collar.
const trunk=[[.813,.163,.116],[.838,.19,.137],[.879,.181,.124],[.916,.18,.125],[.946,.166,.118],[.966,.178,.134],[.99,.16,.114],[1.037,.158,.114],[1.054,.173,.125],[1.08,.164,.12],[1.116,.166,.121],[1.164,.17,.129],[1.221,.182,.132],[1.276,.197,.138],[1.316,.205,.134],[1.365,.225,.12],[1.394,.226,.105],[1.42,.201,.093],[1.441,.147,.085],[1.453,.098,.078],[1.467,.072,.063]];
loft(trunk,40,([x,y])=>[0,1,ease((y-.91)/.34)],([x,y],a,t)=>tint([.89,.88,.85],.91+.09*sin(38*y+sin(3*a))-.18*abs(sin(a))**5),1,
 ([x,y,z],a,t)=>[x+.005*sin(42*y+2*a),y+.012*sin(2*a+21*t)+.008*sin(5*a+t),z+.008*sin(55*y+3*a)+.006*sin(9*a+y*6)]);
loft([[1.385,.087,.078,0,.002],[1.446,.073,.064,0,.01],[1.495,.059,.057,0,.021],[1.55,.057,.059,0,.034],[1.631,.067,.075,0,.034]],26,([x,y])=>[2,3,ease((y-1.485)/.12)],tint(skin,.71),0);
loft([[.771,.109,.085],[.804,.166,.122],[.866,.183,.122],[.908,.173,.127],[.935,.17,.115]],30,0,[.145,.163,.157],3);
loft([[.86,.185,.135],[.865,.187,.137],[.902,.185,.135],[.906,.18,.131]],32,0,[.095,.079,.058],3);
for(let j of [-1,1]){
 const n=j<0?5:11;
 // Single weighted sleeve from shoulder through elbow and cuff.
 const arm=[[.799,.043,.044,.365,.041],[.824,.044,.046,.361,.04],[.87,.048,.051,.352,.033],[.94,.058,.064,.333,.019],[.998,.065,.067,.316,.012],[1.044,.054,.06,.31,.009],[1.086,.057,.064,.301,.006],[1.113,.063,.071,.297],[1.136,.077,.08,.29],[1.16,.069,.078,.284],[1.171,.077,.082,.28],[1.193,.069,.077,.273],[1.23,.075,.081,.259],[1.29,.079,.09,.24],[1.353,.088,.101,.213],[1.392,.085,.093,.194],[1.424,.074,.078,.174],[1.439,.049,.057,.153],[1.441,.001,.001,.134]];
 const armBone=([x,y])=>y>1.32?[n,1,ease((.229-abs(x))/.115)]:y>.92?[n+1,n,ease((y-1.01)/.16)]:[n+2,n+1,ease((y-.783)/.082)];
 const armWarp=([x,y,z],a)=>[x+.003*cos(a*5+y*25),y+.008*sin(a*2+y*13),z+.003*cos(a*6+y*31)];
 let sleeve=j<0?7:4;
 let rows=arm.map(([y,w,d,x,z])=>[y,w,d,x*j,z]);
 loft(rows.slice(0,sleeve+1),20,armBone,tint(skin,.91),0,armWarp);
 loft(rows.slice(sleeve),22,armBone,[.86,.85,.81],2,armWarp);
 const cuff=rows[sleeve];
 loft([-.009,0,.018,.026].map((v,i)=>[cuff[0]+v,cuff[1]+(i===1?.013:.008),cuff[2]+.01,cuff[3],cuff[4]]),20,armBone,[.72,.71,.67],2,armWarp);
 loft([[.702,.025,.038,.389*j,.046],[.727,.031,.049,.384*j,.048],[.773,.028,.046,.373*j,.041],[.815,.037,.041,.363*j,.04],[.836,.038,.041,.36*j,.04]],14,armBone,skin,0);
 for(let f=0;f<4;f++){
  let z=.012+f*.023,l=.066+.024*sin(.8*f),x=.391*j;
  loft([[.704-l,.001,.001,x-.024*j,z+.019],[.716-l,.008,.009,x-.018*j,z+.016],[.747-l,.01,.01,x+.002*j,z+.004],[.702,.011,.011,x,z],[.722,.013,.012,x-.009*j,z]],8,n+2,tint(skin,.81),0)
 }
 blob(.353*j,.741,.092,.017,.049,.018,skin,n+2,0,-j*.19);
 // Trouser folds concentrated around knees, groin and boots.
 const leg=[[.093,.061,.07],[.168,.073,.076],[.191,.084,.083],[.205,.073,.072],[.237,.078,.084],[.31,.079,.086],[.364,.086,.09],[.403,.081,.084],[.429,.084,.086],[.45,.077,.082],[.482,.081,.093],[.502,.085,.093],[.526,.08,.087],[.574,.087,.092],[.683,.095,.108],[.758,.1,.112],[.797,.104,.119],[.862,.102,.116],[.913,.077,.084],[.929,.036,.048]];
 loft(leg.map(([y,w,d])=>[y,w,d,(.108-.013*y)*j,.02*gauss((y-.48)/.1,0)]),22,
  ([x,y])=>y>.73?[n+3,0,ease((y-.769)/.147)]:y>.25?[n+4,n+3,ease((y-.403)/.137)]:[n+5,n+4,ease((y-.086)/.112)],
  [.176,.184,.187],3,([x,y,z],a,t)=>[x+.005*sin(4*a+41*t),y+.011*sin(2*a+32*t),z+.005*sin(5*a+24*t)]);
 loft([[.003,.001,.001],[.007,.065,.144],[.028,.07,.149],[.061,.068,.142],[.087,.067,.129],[.113,.068,.082],[.16,.069,.075],[.18,.074,.078],[.193,.064,.067]].map(([y,w,d])=>[y,w,d,.107*j,y>.11?0:.066]),18,n+5,[.109,.094,.08],3);
}
// Skull sections in millimetres, chin to crown. Front and rear curves are
// independent so the jaw, temples and cranium read in profile.
const skull=[[-115,12,83,44],[-110,26,96,22],[-102,39,101,1],[-94,48,98,-11],[-86,55,92,-23],[-79,59,94,-32],[-72,60,82,-38],[-64,62,72,-45],[-58,64,76,-52],[-52,65,95,-58],[-47,66,101,-62],[-41,67,100,-67],[-34,68,98,-74],[-27,70,95,-79],[-20,73,94,-84],[-12,75,95,-88],[-4,76,93,-91],[4,76,91,-94],[11,75,92,-96],[18,75,96,-98],[23,76,100,-99],[29,77,103,-100],[37,78,102,-101],[48,79,100,-101],[60,79,96,-99],[72,77,89,-94],[82,74,81,-89],[94,68,69,-80],[106,56,54,-68],[116,40,34,-49],[122,24,16,-32],[125,2,-6,-10]];
const Y=1.646,Z=.042;
const face=(x,y,z,w,h,d,c,b=3,r=0,k=12)=>blob(x*.001,Y+y*.001,Z+z*.001,w*.001,h*.001,d*.001,c,b,0,r,k);
surface(64,skull.length-1,(a,j)=>{
 let [y,w,front,back]=skull[j],v=cos(a),x=w*sin(a),u=abs(x);
 let z=v>0?front*pow(v,.74):back*-v;
 const socket=gauss((u-32)/20,(y-7)/14),brow=gauss((u-32)/26,(y-24-u*.09)/8);
 const cheek=gauss((u-47)/19,(y+13)/15),hollow=gauss((u-48)/18,(y+39)/22);
 const bridge=gauss(x/10,(y+6)/27),mouth=gauss(x/32,(y+62)/12);
 const crinkle=gauss((u-23+.43*(y+31))/3.9,(y+39)/22);
 let color=skin;
 if(v>0){
  z+=v*(13*brow-22*socket+15*cheek-17*hollow+19*bridge-9*crinkle-12*mouth);
  if(y<-45&&y>-85)z-=16*gauss(x/32,(y+65)/15);
  const shade=.98-.76*socket-.38*hollow-.92*mouth-.5*crinkle+.035*sin(a*11+y*.4);
  color=tint(skin,max(.1,shade));
  if(x<0&&y<4&&y>-57)color=tint(color,1-.52*gauss((x+43)/12,(y+27)/26));
 }
 y+=sin(a*3+.3)*1.6;
 vertex([x*.001,Y+y*.001,Z+z*.001],color,[3,4,ease((-y-64)/21)*ease((v+.1)/.67)],0,[a,y*.01]);
});
for(const j of [-1,1]){
 // Shadowed orbits, milky corneas, eyelids, sculpted ears, nasal wings.
 face(j*32,6,71,18,10,8,black);
 face(j*32,6,74.2,11.8,6.3,9.4,[.63,.642,.57],3,-j*.14,16);
 face(j*32,6,83,4.3,4.4,1.2,[.34,.377,.36]);
 face(j*30,8,84,1,1,.62,[.91,.94,.84]);
 face(j*32,14,77,19,5.6,6.3,tint(skin,.67),3,j*.19);
 face(j*32,-.8,77,16,4,5.8,tint(lip,.83),3,j*.11);
 face(j*74,-7,-1,12,32,19,tint(skin,.82),3,-j*.15);
 face(j*81,-7,9,5,18,8,tint(lip,.65));
 face(j*10,-25,106,9,8,10,tint(skin,.83));
 face(j*8,-29,112,4,3.3,4,black);
}
face(0,-9,103,9,22,11,skin);
face(0,-21,113,10,10,10,skin);
face(0,-60,78,32,22,12,[.047,.018,.017]);
face(0,-80,87,29,5,8,lip,4);
face(0,-46,96,30,4,7,lip);
for(let i=-4;i<=4;i++){
 let x=i*7.35,z=96-i*i*.58;
 if(i!==-3)face(x,-53+abs(i)*.73,z,3.95,6.2+cos(i*5),4.5,tint(ivory,.81+.14*cos(i)),3,i*.05,8);
 if(i!==2)face(x,-75+abs(i)*.7,z-5,3.7,5.3,4,tint(ivory,.76),4,-i*.05,8)
}
// Indexed geometry with smooth surface normals. Store weights, colour, UV
// and surface material selection separately for editable glTF import.
for(let i=0;i<N.length;i+=3)N.splice(i,3,...unit(N.slice(i,i+3)));
const json={asset:{version:'2.0',generator:'Deadshift Infected Sculpt'},scene:0,scenes:[{nodes:[0,1]}],
 nodes:[{name:'Kiln infected',mesh:0,skin:0}],meshes:[{primitives:[]}],skins:[],buffers:[],bufferViews:[],accessors:[]};
let chunks=[],length=0;
function accessor(values,type,format=5126){
 const bytes=Buffer.from(new ({5126:Float32Array,5123:Uint16Array,5121:Uint8Array}[format])(values).buffer);
 const k=json.bufferViews.length;json.bufferViews.push({buffer:0,byteOffset:length,byteLength:bytes.length});
 chunks.push(bytes);length+=bytes.length;while(length%4){chunks.push(Buffer.alloc(1));length++}
 json.accessors.push({bufferView:k,componentType:format,type,count:values.length/({SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[type])});return k
}
const attr={POSITION:accessor(P,'VEC3'),NORMAL:accessor(N,'VEC3'),COLOR_0:accessor(C.filter((_,i)=>i%4!==3),'VEC3'),
 _SURFACE:accessor(C.filter((_,i)=>i%4===3),'SCALAR'),JOINTS_0:accessor(J,'VEC4',5121),WEIGHTS_0:accessor(W,'VEC4'),TEXCOORD_0:accessor(UV,'VEC2')};
for(const f of ['min','max'])json.accessors[0][f]=[0,1,2].map(k=>Math[f](...P.filter((_,i)=>i%3===k)));
json.meshes[0].primitives.push({attributes:attr,indices:accessor(I,'SCALAR',5123)});
let inv=[];
joints.forEach(([x,y,z],i)=>{
 const p=parents[i],node={name:names[i],translation:p<0?[x,y,z]:sub(joints[i],joints[p])};
 json.nodes.push(node);
 if(p>=0)(json.nodes[p+1].children??=[]).push(i+1);
 inv.push(1,0,0,0,0,1,0,0,0,0,1,0,-x,-y,-z,1);
});
json.skins.push({inverseBindMatrices:accessor(inv,'MAT4'),joints:joints.map((_,i)=>i+1),skeleton:1});
json.buffers.push({byteLength:length});
let data=JSON.stringify(json);while(data.length%4)data+=' ';
const words=(...v)=>Buffer.from(new Uint32Array(v).buffer);
const glb=Buffer.concat([words(0x46546c67,2,28+data.length+length,data.length,0x4e4f534a),Buffer.from(data),words(length,0x004e4942),...chunks]);
fs.writeFileSync(path.join(__dirname,'../assets/infected.glb'),glb);
console.log(P.length/3,'vertices',I.length/3,'triangles',glb.length,'bytes');
