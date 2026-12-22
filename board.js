// Edit the adapter here. Refresh marked regions with python3 v2-tests/build_board.py.
(() => {
'use strict';
// <board3d:model>
// Dimensions in mm. Both sides use outward-facing, reader-local coordinates.
function makeModel(){
 const data=[], PI=Math.PI, sin=Math.sin,cos=Math.cos;
 const gold=1,steel=2,black=3,ink=4,pcb=5,edge=6,white=7,resin=8,brass=9,ceramic=10,blue=11,shadow=12;
 let side=1,part=0;
 function v(p,n,m){data.push(side*p[0],p[1],side*p[2],side*n[0],n[1],side*n[2],m,part)}
 function quad(a,b,c,d,n,m,o=n,p=o,q=n){v(a,n,m);v(b,o,m);v(c,p,m);v(c,p,m);v(d,q,m);v(a,n,m)}
 // Rings of a rounded extrusion. Normal varies across the specular edge bevel.
 function body(x,y,z,w,h,t,r,m,b=.045,k=3,circle=false,cap=true){
  b=Math.min(b,r*.85,t*.45); const outline=[];
  for(let j=0;j<4;j++)for(let i=0;i<=(circle?k-1:k);i++){
   const a=(j+i/k)*PI/2,nx=cos(a),ny=sin(a);
   outline.push([x+(j===0||j===3?1:-1)*(w/2-r)+r*nx,y+(j<2?1:-1)*(h/2-r)+r*ny,nx,ny]);
  }
  const steps=b?[[b,0,0,-1],[0,b,1,0],[0,t-b,1,0],[b,t,0,1]]:[[0,0,1,0],[0,t,1,0]];
  let last;
  for(const [d,dz,f,u] of steps){
   const row=outline.map(([a,e,n,l])=>[[a-d*n,e-d*l,z+dz],[n*f,l*f,u]]);
   if(last)for(let i=0;i<row.length;i++){
    const j=(i+1)%row.length;
    quad(last[i][0],last[j][0],row[j][0],row[i][0],last[i][1],m,last[j][1],row[j][1],row[i][1]);
   }
   if(cap&&(dz===0||dz===t))for(let i=0;i<row.length;i++){
    const n=[0,0,dz?1:-1];v([x,y,z+dz],n,m);v(row[i][0],n,m);v(row[(i+1)%row.length][0],n,m);
   }
   last=row;
  }
 }
 const disc=(x,y,z,r,h,m,b=.045,k=10)=>body(x,y,z,r*2,r*2,h,r,m,b,k,true);
 function ring(x,y,z,ri,ro,h,m){
  for(let j=0;j<64;j++){
   const a=j*PI/32,b=(j+1)*PI/32,at=(q,r,d)=>[x+cos(q)*r,y+sin(q)*r,z+d];
   quad(at(a,ri,0),at(b,ri,0),at(b,ri,h),at(a,ri,h),[-cos(a),-sin(a),0],m,[-cos(b),-sin(b),0]);
   quad(at(a,ri,h),at(b,ri,h),at(b,ro,h),at(a,ro,h),[0,0,1],m);
  }
 }
 // Faces and sidewall are separate. Circular cutouts are shared with the fragment shader.
 body(0,0,-.8,52,43,1.6,3.05,edge,.09,14,false,false);
 for(side of [1,-1]){
  quad([-26,-21.5,.8],[26,-21.5,.8],[26,21.5,.8],[-26,21.5,.8],[0,0,1],pcb);
  for(let i=-2;i<=2;i++){ring(i*10.7,-17.05,0,2.03,2.19,.817,gold);ring(i*10.7,-17.05,.817,2.065,2.13,.024,brass);}
 }
 side=1;
 function button(x,y,id){
  body(x,y,.8,6.35,6.35,1.77,.46,black,.15);
  for(const a of [-1,1])for(const b of [-1,1]){
   body(x+a*3.5,y+b*2.18,.81,1.22,1,.42,.18,steel,.1);
   body(x+a*3.14,y+b*2.18,1.04,.45,.76,.9,.08,steel);
  }
  body(x,y,2.56,6.15,6.15,.23,.44,steel,.065,5);
  for(const a of [-2.34,2.34])for(const b of [-2.34,2.34]){
   disc(x+a,y+b,2.75,.49,.25,black,.08,6);disc(x+a,y+b,2.99,.26,.02,ink,0,5);
  }
  disc(x,y,2.79,2.39,.09,shadow);disc(x,y,2.86,2.18,.12,steel);
  part=id;disc(x,y,2.93,1.93,1.65,black,.22,16);disc(x,y,4.575,1.51,.015,ink,0);ring(x,y,4.57,1.56,1.63,.024,black);part=0;
 }
 button(-17.75,3.1,1);button(17.75,3.1,2);
 // Individual solder ends, ceramic packages, reflector cups and diodes.
 for(let j=0;j<5;j++)for(let i=0;i<5;i++){
  const x=(i-2)*4.35,y=3.05+(2-j)*4.35;
  for(const s of [-1,1])body(x,y+s*.99,.807,1.15,.76,.27,.115,steel,.08,2);
  body(x,y,1.01,1.13,1.83,.39,.12,white,.09);
  body(x,y,1.397,.89,1.32,.08,.11,brass,.025);
  body(x,y,1.47,.8,1.19,.16,.13,20+j*5+i,.07);
 }
 // Gold touch pad, rounded oblong and two apertures in the print.
 body(0,17.8,.8,8.3,4.36,.055,2.18,gold,.02,16);
 body(0,17.8,.854,6.06,2.26,.024,1.13,black,.01,12);
 for(const x of [-1.3,1.3])disc(x,17.8,.878,.4,.02,gold,.008);
 disc(18.4,16.5,.8,1.04,.075,steel);disc(18.4,16.5,.87,.73,.04,shadow);
 body(14.4,16.5,.8,1.2,2,.27,.15,steel);body(14.4,16.5,1.06,.92,1.3,.31,.13,resin);
 // Reverse: QFN packages, perimeter solder lands, polarising dimple, oscillator.
 side=-1;
 function chip(x,y,size,pins){
  const pitch=(size-.72)/pins;
  for(let i=0;i<pins;i++)for(const a of [-1,1]){
   const d=pitch*(i+.5-pins/2),e=a*(size/2+.07);
   body(x+d,y+e,.805,pitch*.63,.64,.185,.04,steel,.025,1);
   body(x+e,y+d,.805,.64,pitch*.63,.185,.04,steel,.025,1);
  }
  body(x,y,.93,size,size,.87,.18,13,.11,3);
  disc(x-size/2+.56,y+size/2-.56,1.797,.22,.012,shadow,0,5);
 }
 chip(-5.2,1.3,7.04,12);chip(5.4,9.2,5.05,8);chip(15.6,-3.3,3.25,5);
 function smd(x,y,w=1.55,h=.77,m=ceramic){
  for(const sign of [-1,1])body(x+sign*w*.4,y,.81,w*.32,h+.06,.43,.075,steel,.05,1);
  body(x,y,.875,w*.69,h,.38,.06,m,.045,1);
 }
 for(const [x,y,count] of [[-11,5,7],[-8,-4.25,4],[-.3,6,7],[2,12,4],[9.4,11.5,5],[13,-1,5],[18.5,-2,4],[-22,-3,5],[21,9,4]]){
  for(let j=0;j<count;j++)smd(x,y-j*1.23,1.42,.68,j%3?ceramic:black);
 }
 for(let i=0;i<7;i++)smd(-19+i*2.06,9.65,1.43,.77,i%2?black:ceramic);
 body(-14.7,2.95,.81,3.75,3,.27,.3,black);body(-14.7,2.95,1.06,3.45,2.7,.78,.37,steel,.16,6);
 body(-18.4,16.5,.81,3.7,3,.96,.28,steel,.13);disc(-19.3,16.9,1.765,.33,.03,shadow);
 // Piezoceramic transducer inside raised speaker housing.
 body(6.65,-2.38,.81,9.4,9.4,2.55,.92,black,.28,8);
 disc(6.65,-2.38,3.34,4.19,.27,ink,.12,20);disc(6.65,-2.38,3.594,3.9,.085,black,.03,20);
 for(let j=-2;j<=2;j++)body(6.65,-2.38+j*1.04,3.674,5.65-Math.abs(j)*.95,.54,.06,.265,shadow,.02,6);
 // Open USB receptacle. The shell has separate walls, retention clips, tongue and pins.
 body(0,18.95,.83,7.85,5.96,.3,.14,steel,.075);
 for(const sign of [-1,1]){
  body(3.77*sign,18.95,1.12,.31,5.98,2.4,.1,steel,.07);
  body(4.15*sign,18.3,.812,.8,2,.64,.12,steel);
  body(2.1*sign,20.26,3.78,1.28,1.96,.04,.15,shadow,.015);
  body(2.1*sign,20.08,3.812,.92,1.64,.12,.1,steel);
 }
 body(0,16.34,1.09,7.39,.66,2.45,.14,black);body(0,18.95,3.5,7.85,5.96,.3,.14,steel,.085);
 body(0,19.02,1.61,5.93,4.95,.66,.18,ink);
 for(let i=-2;i<=2;i++){
  body(i*.77,19.58,2.255,.4,3.77,.1,.06,gold);
  body(i*.77,15.76,.82,.42,1.44,.33,.08,steel);
 }
 // Two-pin battery socket, open towards the board edge.
 body(15,17.66,.83,8.65,7.46,.72,.22,white,.12);
 for(const s of [-1,1]){
  body(15+3.96*s,17.66,1.42,.73,7.46,4.7,.17,white,.1);
  body(15+2.62*s,17.66,5.97,3.36,7.46,.72,.18,white,.12);
  body(15+1*s,17.84,3.37,.54,6.24,.55,.07,brass);
 }
 body(15,14.65,1.31,8.48,1.6,5.31,.14,white,.12);
 body(-9.13,17.91,.83,6.17,5.6,1.48,.35,black,.12);
 body(-9.13,17.92,2.3,5.98,5.42,.31,.33,steel,.09);
 disc(-9.13,17.92,2.58,1.86,1.48,black,.17);
 for(const x of [-17.75,17.75])for(const a of [-1,1])for(const b of [-1,1]){
  disc(x+a*3.25,3.1+b*2.2,.805,.79,.19,steel,.085,6);disc(x+a*3.25,3.1+b*2.2,.97,.46,.36,steel,.14,6);
 }
 return new Float32Array(data);
}

// Printed masks are painted in mm at startup. No bitmap assets or font requests.
function artwork(back){
 const a=document.createElement('canvas');a.width=2080;a.height=1720;
 const ctx=a.getContext('2d');ctx.setTransform(40,0,0,-40,1040,860);
 function box(x,y,w,h,color,r=0){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,r);ctx.fill()}
 function dot(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 function line(points,width,color){ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;for(const [x,y] of points)ctx.lineTo(x,y);ctx.stroke()}
 function word(s,x,y,size,col='#f3f4ea',font='bold'){ctx.save();ctx.translate(x,y);ctx.scale(1,-1);ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font+' '+size*40+'px system-ui';ctx.scale(1/40,1/40);ctx.fillStyle=col;ctx.fillText(s,0,0);ctx.restore()}
 box(0,0,52,43,'#111923');
 let seed=932;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(const s of [-1,1])for(let j=0;j<24;j++){
  const x=s*(1.4+j*.98),y=-10.7+rnd()*3.2,u=x-s*(.65+rnd()*2.1),v=y+Math.abs(x-u),t=1+rnd()*14;
  line([[x,-15],[x,y],[u,v],[u,t],[u-s*1.7,t+1.7]],.12+rnd()*.12,'#273846');
  dot(u-s*1.7,t+1.7,.21,'#616162');dot(u-s*1.7,t+1.7,.12,'#151b25');
 }
 for(let i=0;i<85;i++){const x=rnd()*48-24,y=rnd()*30-11;dot(x,y,.135,'#51505a');dot(x,y,.077,'#0d1018')}
 const g='#efb84a';
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const x=(j-1.5)*10.7+(i-1.5)*1.24;box(x,-18.48,1.02,6.5,g,.1);
 }
 for(let i=0;i<5;i++){
  const x=(i-2)*10.7*(back?-1:1);box(x,-17.2,5.57,9.84,g,.38);
  word(['0','1','2','3V','GND'][i],x,-13.58,1.65,'#231d1a');
 }
 function shade(x,y,w,h){ctx.save();ctx.shadowBlur=36;ctx.shadowColor='#000';ctx.shadowOffsetX=9;ctx.shadowOffsetY=17;box(x,y,w,h,'#070910',.15);ctx.restore()}
 if(back){
  for(const args of [[-5.2,1.3,7,7],[6.65,-2.38,9,9],[5.4,9.2,5,5],[15.6,-3.3,3,3],[15,17.66,8.5,7.3],[0,19,7.6,5.6],[-9.13,17.91,6.1,5.4]])shade(...args);
  line([[-24,19],[-22,19],[-22,13],[-20.8,13],[-20.8,19],[-16,19],[-16,13],[-14,13],[-14,19],[-13,19]],.45,'#e1dfc4');
  for(const [s,x,y] of [['USB',0,14.18],['RESET',-9.12,13.52],['BATTERY',15,12.9],['PROCESSOR',-5.2,-6.22],['SPEAKER',6.7,-8.15],['MOTION',15.6,-6.58],['RADIO',-17.1,11.27]])word(s,x,y,1.02);
  word('micro:bit',-17,-8.63,2.78);word('V2   •   AI LAB',-17,-10.9,1.06);
  word('−',12.15,12.82,1.2);word('+',18,12.82,1.4);
  // These regions, hidden beneath the chips, double as laser marking masks.
  for(const [x,y,d,lines] of [[-5.2,1.3,7,['NORDIC','nRF52833','BLE   M4']],[5.4,9.2,5,['USB','INTERFACE']],[15.6,-3.3,3.2,['XYZ']]]){
   box(x,y,d-.12,d-.12,'#202126',.16);
   lines.forEach((label,i)=>word(label,x,y+(lines.length/2-i-.5)*d*.18,d*.124,'#838588'));
  }
 }else{
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)shade(i*4.35,3.05+j*4.35,1.04,2.54);
  for(const s of [-1,1]){
   shade(s*17.75,3.1,6.24,6.24);box(s*17.75,-2.93,3.35,3.35,'#f6f7f2',.54);word(s<0?'A':'B',s*17.75,-2.93,2.74,'#131720');
   for(let i=0;i<6;i++)for(let j=0;j<4;j++)if(i+j<6&&rnd()>.18){const x=s*(23.4-1.72*i),y=-9.9+1.62*j;box(x,y,1.35,1.29,rnd()>.45?'#0ccdc0':'#287b90',.08)}
  }
  for(let i=0;i<7;i++)for(let j=0;j<4;j++)if((i+j)%3!==0)box(-23+i*1.76,19.1-j*1.76,1.5,1.5,i+j<5?'#18dbc0':'#368a97',.12);
  word('micro:bit',0,-9.53,2.38);word('MIC',18.4,14.03,1.01);
  dot(18.4,16.5,1.43,'#edefdf');dot(18.4,16.5,1.22,'#151922');
 }
 return a;
}
const lightSpace=`
vec3 lightCoords(vec3 point,vec3 light){
 vec3 right=normalize(cross(vec3(0,1,0),light));
 return vec3(dot(point,right),dot(point,cross(light,right)),-dot(point,light))/36.;
}`;
const cutouts=`
bool cutout(vec2 p){
 vec2 d=max(abs(p)-vec2(22.95,18.45),0.);
 float dx=mod(p.x+5.35,10.7)-5.35;
 return length(d)>2.99||length(vec2(dx,p.y+17.05))<2.031;
}`;
const depthVertex=`#version 300 es
layout(location=0) in vec3 pos;
layout(location=2) in float surface;
layout(location=3) in float key;
uniform mat3 rot;
uniform float press,sun;
out vec3 part;
${lightSpace}
void main(){
 part=vec3(pos.xy,surface);
 vec3 p=pos;if(key>0. && (int(key) & int(press))!=0)p.z-=.72;
 gl_Position=vec4(lightCoords(rot*p,normalize(vec3(sun,.94,1.25))),1.);
}`;
const depthFragment=`#version 300 es
precision highp float;
in vec3 part;
${cutouts}
void main(){if(abs(part.z-5.)<.1&&cutout(part.xy))discard;}`;
const vertex=`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in float surface;
layout(location=3) in float key;
uniform mat3 rot;
uniform vec2 scale,shift;
uniform float press;
out vec3 local,world,N;
flat out int mat;
void main(){
 mat=int(surface+.5);local=pos;
 if(key>0. && (int(key) & int(press))!=0)local.z-=.72;
 world=rot*local;N=rot*normal;
 float w=1.-world.z/117.;gl_Position=vec4(world.xy*scale+shift*w,-world.z/58.,w);
}`;
const fragment=`#version 300 es
precision highp float;
in vec3 local,world,N;
flat in int mat;
uniform sampler2D frontTex,backTex;
uniform highp sampler2DShadow shadowMap;
${lightSpace}
${cutouts}
float shadow(vec3 p,vec3 n,vec3 L,float nl){
 if(nl<.02)return 0.;
 vec3 coord=.5+.5*lightCoords(p+n*.079,L);
 coord.z-=.00026;
 float f=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)f+=texture(shadowMap,coord+vec3(vec2(i,j)*.0006,0.));
 return f/9.;
}
uniform float lights[25],sun;
uniform mat3 rot;
out vec4 outColor;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float strip(vec3 r,vec3 axis,float width,float rgh){return 1.-smoothstep(width,width+rgh,abs(dot(r,normalize(axis))));}
void main(){
 vec2 q=local.xy;vec3 base=vec3(.13,.14,.16);float metal=0.,rough=.45;
 bool back=local.z<0.;if(back)q.x=-q.x;
 float grain=hash(floor(q*92.))-.5;
 vec3 emit=vec3(0.);
 if(mat==5){
  if(cutout(q))discard;
  vec2 uv=vec2(q.x/52.,-q.y/43.)+.5;
  base=back?texture(backTex,uv).rgb:texture(frontTex,uv).rgb;
  metal=smoothstep(.1,.38,base.r-base.b);rough=.49-.2*metal;
  if(!back){
   vec2 cell=clamp(floor((q-vec2(0.,3.05))/4.35+2.5),0.,4.);
   float dist=length(q-vec2(0.,3.05)-(cell-2.)*4.35);
   emit=lights[int((4.-cell.y)*5.+cell.x)]*vec3(.85,.026,.003)*exp(-dist*1.36);
  }
 }else if(mat==1||mat==9){metal=1.;base=vec3(.96,.74,.32);rough=.235;}
 else if(mat==2){metal=.91;base=vec3(.79,.81,.83);rough=.24;}
 else if(mat==6){base=vec3(.36,.32,.23)+vec3(.055*sin(local.z*35.));}
 else if(mat==7){base=vec3(.89,.86,.79);rough=.39;}
 else if(mat==8){base=vec3(.48,.055,.036);rough=.19;}
 else if(mat==10){base=vec3(.55,.39,.27);}
 else if(mat==12){base=vec3(.018);rough=.85;}
 else if(mat==13){base=texture(backTex,vec2(q.x/52.,-q.y/43.)+.5).rgb;rough=.64;}
 else if(mat==4){base=vec3(.084,.089,.096);rough=.67;}
 else if(mat>=20){
  vec2 delta=q-vec2(float((mat-20)%5-2)*4.35,3.05+float(2-(mat-20)/5)*4.35);
  base=vec3(.58,.35,.225);rough=.16;
  emit=lights[mat-20]*(vec3(4.4,.062,.005)+vec3(3.,1.62,.43)*exp(-dot(delta,delta)*10.));
 }
 // Local-space finish; the milling and laminate stay put as the camera turns.
 vec3 n=normalize(N),V=normalize(vec3(0.,0.,117.)-world);
 float brush=hash(vec2(floor(q.y*115.),floor(q.x*.8)))-.5;
 if(mat==5){
  float weave=sin(q.x*46.)*sin(q.y*46.);
  float mask=1.-smoothstep(.11,.26,base.r);
  base*=1.+mask*(.05*weave+.07*grain);
  rough=mix(.4-.22*metal,.51,mask);
 }
 if(mat==4&&!back){
  vec2 d=q-vec2(sign(q.x)*17.75,3.1);
  float groove=sin(length(d)*71.);
  base+=.025+.012*groove;
  rough=.52+.09*groove;
 }
 if(mat>=20){
  vec2 d=(q-vec2(float((mat-20)%5-2)*4.35,3.05+float(2-(mat-20)/5)*4.35))*vec2(2.5,1.68);
  // Slight convex clear coat, dark reflector rim and gold bond wire.
  n=normalize(n+rot*vec3(d*.29,0.));
  float rim=smoothstep(.67,.95,max(abs(d.x),abs(d.y)));
  float wire=(1.-smoothstep(.008,.063,abs(d.x-.18*sin(d.y*3.))))*step(.05,d.y);
  base=mix(vec3(.62,.31,.19),vec3(.36,.09,.045),rim)+wire*vec3(.36,.31,.16);
  rough=.115;
 }
 n=normalize(n+rot*vec3(.009*grain,.022*metal*brush,0.));
 vec3 L=normalize(vec3(sun,.94,1.25)),R=reflect(-V,n);
 float nv=clamp(dot(n,V),0.,1.),nl=max(0.,dot(n,L));
 vec3 key=normalize(vec3(.86,.25,.57));
 float soft=strip(R,key,.105,rough*.68)*smoothstep(-.62,.1,R.y);
 float flag=strip(R,vec3(.91,-.36,-.44),.155,rough*.86);
 float edge=pow(1.-nv,3.);
 float ribbon=strip(R,vec3(.3,1.,.27),.018,.04+rough*.33);
 vec3 cold=vec3(.23,.74,1.),warm=vec3(1.,.55,.23);
 vec3 env=vec3(.09,.12,.18)+vec3(.38,.44,.5)*smoothstep(-.18,.84,R.y);
 env+=soft*vec3(2.62,2.8,3.)+flag*vec3(2.,1.87,1.59)+ribbon*cold*1.1;
 env+=cold*2.9*smoothstep(.63,1.,-R.x)+warm*2.5*smoothstep(.67,1.,R.x);
 vec3 alb=base*base;
 float nh=max(0.,dot(n,normalize(L+V)));
 float spec=pow(nh,mix(272.,20.,rough))*1.75+pow(nh,22.)*.19;
 // Satin solder mask reflects much less of the softbox than exposed metal.
 float coat=mat==5?.008:mat==4?.013:.025;
 vec3 F=mix(vec3(coat),alb,metal);F+=(1.-F)*edge*(1.-nv)*(1.-nv);
 float direct=shadow(world,n,L,nl);
 vec3 col=alb*(1.-metal)*(.29+nl*direct*1.09+max(0.,n.y)*.21)+F*(env*(1.-rough*.92)*(.48+.52*direct)+direct*spec);
 col+=edge*mix(cold,warm,smoothstep(-.3,.45,n.x))*.44;
 col*=1.+grain*.12+metal*(brush*.195+.28*nl);
 // Roll off bright metal before adding the LED emission, keeping the gold hue.
 col*=1.-metal*.27;
 col=col/(1.+col*.91);
 col+=emit/(1.+emit*.54);
 outColor=vec4(pow(max(col,vec3(0.)),vec3(.51)),1.);
}`;
// </board3d:model>

const off = '0'.repeat(25);
const pads = [
  {name:'a', x:-17.75, y:3.1, z:4.58, bit:1},
  {name:'b', x: 17.75, y:3.1, z:4.58, bit:2},
  {name:'logo', x:0, y:17.8, z:.89, bit:4}
];

// Project the actual footprints into CSS pixels; keep a small touch margin.
function targets(project) {
  return pads.map(pad => {
    const logo = pad.name === 'logo';
    const outline = (dx,dy,z) => [[-dx,-dy],[dx,-dy],[dx,dy],[-dx,dy]]
      .map(([x,y]) => project(pad.x+x,pad.y+y,z));
    const faces = logo ? [outline(4.15,2.18,pad.z)]
                       : [outline(3.18,3.18,2.8),outline(2,2,pad.z)];
    const center = project(pad.x,pad.y,pad.z);
    return {pad,center,faces};
  });
}
function contains(face,x,y) {
  let inside = false;
  for (let i=0; i<4; i++) {
    const [ax,ay]=face[i], [bx,by]=face[(i+1)%4];
    const dx=bx-ax, dy=by-ay;
    const t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy || 1)));
    if (Math.hypot(x-ax-t*dx,y-ay-t*dy)<=4) return true;
    if ((ay>y)!==(by>y) && x<ax+dx*(y-ay)/dy) inside=!inside;
  }
  return inside;
}

window.mountBoard = function mountBoard(root,{onButton=()=>{}}={}) {
  if (!root?.replaceChildren || typeof onButton !== 'function') {
    throw new TypeError('보드를 표시할 위치와 버튼 입력 함수를 확인하세요.');
  }
  const wrap=document.createElement('div');
  wrap.className='v2board';
  wrap.innerHTML=`
    <div class="vb-stage">
      <div class="vb-view">
        <canvas class="vb-studio" aria-hidden="true"></canvas>
        <canvas class="vb-model" tabindex="0" role="img" aria-label="가상 마이크로비트 · A, B, L(로고) 키로 입력 · 방향키로 회전"></canvas>
        <canvas class="vb-aura" aria-hidden="true"></canvas>
      </div>
      <div class="vb-tools" role="group" aria-label="보드 보기 설정">
        <button type="button" data-vb="reset" title="처음 시점으로 돌아가기">초기화</button>
        <button type="button" data-vb="spin" aria-pressed="false" title="자동 회전">회전</button>
        <button type="button" data-vb="macro" title="LED 확대 보기" aria-label="LED 확대 보기">LED</button>
        <button type="button" data-vb="rear" title="뒷면 보기">뒷면</button>
        <button type="button" data-vb="ports" title="단자 보기">단자</button>
        <button type="button" data-vb="less" aria-label="축소" title="축소">−</button>
        <button type="button" data-vb="more" aria-label="확대" title="확대">+</button>
        <label>조명<input data-vb="sun" type="range" min="-100" max="100" value="-42"></label>
        <button type="button" data-vb="wide" title="크게 보기" aria-label="크게 보기">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/><path d="m5 5 14 14M5 19 19 5"/>
          </svg>
        </button>
      </div>
    </div>
    <dialog class="vb-dialog" aria-label="보드 크게 보기"></dialog>`;
  root.replaceChildren(wrap);
  const find=selector=>wrap.querySelector(selector);
  const stage=find('.vb-stage'), shell=find('.vb-view'), dialog=find('.vb-dialog');
  const model=find('.vb-model'), aura=find('.vb-aura'), ctx=aura.getContext('2d');
  const controls=Object.fromEntries([...wrap.querySelectorAll('[data-vb]')].map(el=>[el.dataset.vb,el]));
  const leds=new Float32Array(25), held=new Map();
  let bits=off, gl=null, gpu=null, flat=null, frame=0, turn=false, prior=0;
  let yaw,pitch,roll,zoom,panX,panY,press=0,drag=null,locations=[],width=0,height=0;
  let visible=!window.IntersectionObserver;

// <board3d:camera>
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function link(g,v,f){
 const program=g.createProgram();
 for(const [type,code] of [[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){
  const sh=g.createShader(type);g.shaderSource(sh,code);g.compileShader(sh);
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
  g.attachShader(program,sh);g.deleteShader(sh);
 }
 g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));g.useProgram(program);
 return program;
}
function createGPU(){
 const g=gl,program=link(g,vertex,fragment);
 const loc=name=>g.getUniformLocation(program,name),data=makeModel();
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);
 [3,3,1,1].forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,32,[0,12,24,28][i])});
 for(let i=0;i<2;i++){
  const t=g.TEXTURE_2D;g.activeTexture(g.TEXTURE0+i);g.bindTexture(t,g.createTexture());
  g.texImage2D(t,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,artwork(i));g.generateMipmap(t);
  g.texParameteri(t,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(t,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(t,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);
  g.uniform1i(loc(i?'backTex':'frontTex'),i);
 }
 // One directional depth map, rebuilt only when the light or the model moves.
 const mapSize=1536,t=g.TEXTURE_2D;
 g.activeTexture(g.TEXTURE2);g.bindTexture(t,g.createTexture());
 g.texStorage2D(t,1,g.DEPTH_COMPONENT24,mapSize,mapSize);
 for(const p of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(t,p,g.LINEAR);
 g.texParameteri(t,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
 g.uniform1i(loc('shadowMap'),2);
 const map=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,map);
 g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,t,g.getParameter(g.TEXTURE_BINDING_2D),0);
 g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);
 if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('shadow map unavailable');
 g.bindFramebuffer(g.FRAMEBUFFER,null);
 const depth=link(g,depthVertex,depthFragment);
 const depthLoc=name=>g.getUniformLocation(depth,name);
 g.useProgram(program);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
 if(g.getError()!==g.NO_ERROR)throw Error('graphics resource unavailable');
 return {program,map,mapSize,depth,dRot:depthLoc('rot'),dPress:depthLoc('press'),dSun:depthLoc('sun'),count:data.length/8,rot:loc('rot'),scale:loc('scale'),shift:loc('shift'),press:loc('press'),lights:loc('lights[0]'),sun:loc('sun')};
}
function rotation(){
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cz=Math.cos(roll),sz=Math.sin(roll);
 return [cz*cy-sz*sx*sy,sz*cy+cz*sx*sy,-cx*sy,-sz*cx,cz*cx,sx,cz*sy+sz*sx*cy,sz*sy-cz*sx*cy,cx*cy];
}
// Bound the PCB and raised parts in perspective; allow deliberate zoom past the frame.
const bounds=[];
for(const [x,y,z,w,h,t] of [[0,0,0,26,21.5,.8],[0,19,-2.4,4,3,1.6],[-15,17.66,-3.7,4.4,3.8,3.1],[9.13,18,-2.5,3.2,3,1.7],[0,3.1,2.7,21.8,3.25,1.9],[-6.65,-2.38,-2.3,4.7,4.7,1.5]]){
 for(const a of [-w,w])for(const b of [-h,h])for(const c of [-t,t])bounds.push([x+a,y+b,z+c]);
}
function fit(m,w,h){
 let left=0,right=0,top=0,bottom=0;
 for(const [x,y,z] of bounds){
  const d=1-(x*m[2]+y*m[5]+z*m[8])/117;
  const X=(x*m[0]+y*m[3]+z*m[6])/d,Y=(x*m[1]+y*m[4]+z*m[7])/d;
  left=Math.min(left,X);right=Math.max(right,X);top=Math.max(top,Y);bottom=Math.min(bottom,Y);
 }
 const unit=.92*Math.min(w/Math.max(51,right-left),h/Math.max(43,top-bottom));
 return [unit*zoom,panX-unit*(left+right)/2/w,panY+unit*(top+bottom)/2/h];
}
// </board3d:camera>

  // Render the studio only when its size, light or output changes, not on every drag.
  const backdrop=find('.vb-studio');
  let setKey='',lux=null,onAir=false,motion=null,started=false;
  const moving=()=>window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;
  function scene(value,active=false){
    if(lux===value && active===onAir)return;
    if(value!==null&&!started){started=true;travel(-.33,-.22,.12,{entry:true})}
    if(value===null&&lux!==null&&motion)preset();
    lux=value;onAir=active;invalidate();
  }
  function studio(w,h){
    const key=[w,h,lux===null?-1:Math.round(lux/6),onAir].join('/');if(setKey===key)return;setKey=key;
    const d=Math.min(1.5,1250/w), c=backdrop.getContext('2d');
    backdrop.width=Math.ceil(w*d);backdrop.height=Math.ceil(h*d);c.scale(d,d);
    const t=lux==null?.28:lux/255, a=Math.min(w,h), blue='#39aaff',ice='#74fff0',amber='#ffb451';
    function haze(x,y,rx,ry,color,alpha){
      c.save();c.translate(x,y);c.scale(rx,ry);c.globalAlpha=alpha;
      const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
    }
    c.globalCompositeOperation='lighter';
    haze(.52*w,.44*h,w*.59,h*.64,blue,.46-t*.18);
    haze(.76*w,.29*h,w*.48,h*.58,amber,.03+.55*t);
    haze(.23*w,.48*h,w*.42,h*.48,ice,.21);
    // Seeded lens bokeh with vanishing-point rays and two pools of reflected light.
    let seed=991;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    for(let i=0;i<25;i++){
      const x=(.63+rnd()*.52)*w,y=rnd()*.84*h;
      c.fillStyle=t>.56?amber:blue;c.globalAlpha=.004+rnd()*.014;c.beginPath();c.moveTo(x,-1);c.lineTo(x+a*.07,-1);c.lineTo(x-h*.59,y);c.fill();
    }
    for(let i=0;i<152;i++){
      const x=rnd()*w,y=rnd()*h,r=(.4+rnd()**5*5)*Math.max(.78,a/430);
      haze(x,y,r*2.6,r*2.6,x>w*.58?amber:ice,.09+rnd()*.29);
    }
    const y=h*.909;
    haze(w*.5,y,w*.47,.093*h,blue,.42);haze(w*.5,y,w*.34,.05*h,onAir?'#ff6544':ice,.34);
    c.save();c.translate(w*.5,y);c.scale(a,a*.101);
    for(const r of [.63,.573,.51,.483,.392]){
      c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.strokeStyle=r===.51?ice:blue;c.globalAlpha=r===.51?.58:.32;c.lineWidth=.003;c.stroke();
    }
    c.restore();c.globalCompositeOperation='source-over';haze(.5*w,y,w*.37,.038*h,'#000819',.95);
  }
  function show(next) {
    if (typeof next!=='string' || !/^[01]{25}$/.test(next)) {
      throw new TypeError('보드에 표시할 무늬는 0과 1로 된 25자리여야 해요.');
    }
    if (bits===next) return;
    bits=next;
    for (let i=0;i<25;i++) leds[i]=Number(bits[i]);
    invalidate();
  }
  function invalidate() {
    if (visible && !document.hidden && !frame) frame=requestAnimationFrame(draw);
  }
  function visibility() {
    if (visible && !document.hidden) return invalidate();
    if (frame) cancelAnimationFrame(frame);
    frame=0;
    releaseAll();
  }
  function draw(time) {
    frame=0;
    if (!visible || document.hidden) return;
    const w=width=shell.clientWidth, h=height=shell.clientHeight;
    if (!w || !h) return;
    if(motion){
      const f=clamp((time-motion.at)/motion.ms,0,1),ease=f*f*(3-2*f);
      [yaw,pitch,roll,zoom,panX,panY]=motion.from.map((v,i)=>v+(motion.to[i]-v)*ease);
      if(f<1)invalidate();else motion=null;
    }
    if (turn) {
      yaw+=clamp(time-prior,0,50)*.00053;
      prior=time;
      invalidate();
    }
    const ratio=Math.min(2.1,Math.max(window.devicePixelRatio || 1,1.5),Math.sqrt(2450000/(w*h)));
    const W=Math.round(w*ratio), H=Math.round(h*ratio);
    if (aura.width!==W || aura.height!==H) { aura.width=W; aura.height=H; }
    ctx.setTransform(W/w,0,0,H/h,0,0);
    ctx.globalAlpha=1;
    ctx.clearRect(0,0,w,h);
    studio(w,h);
    if (gpu) draw3D(w,h,W,H);
    else drawFlat(w,h);
    for (const {pad,center:[x,y,k]} of locations) {
      if (!(press & pad.bit)) continue;
      ctx.globalAlpha=1;
      ctx.strokeStyle='#6deaff';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(x,y,Math.max(11,k*(pad.bit===4?4.8:3.5)),0,Math.PI*2);ctx.stroke();
    }
  }
  function draw3D(w,h,W,H) {
    if (model.width!==W || model.height!==H) { model.width=W; model.height=H; }
    const m=rotation(),[scale,u,v]=fit(m,w,h),light=Number(controls.sun.value)/50+(lux===null?0:(Math.round(lux/6)*6-65)*.009);
// <board3d:shadow>
 const key=[yaw,pitch,roll,press,light].join(':');
 if(key!==gpu.last){
  gl.bindFramebuffer(gl.FRAMEBUFFER,gpu.map);gl.viewport(0,0,gpu.mapSize,gpu.mapSize);
  gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(gpu.depth);
  gl.uniformMatrix3fv(gpu.dRot,false,m);gl.uniform1f(gpu.dSun,light);gl.uniform1f(gpu.dPress,press);
  gl.drawArrays(gl.TRIANGLES,0,gpu.count);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(gpu.program);gpu.last=key;
 }
 gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const project=(x,y,z)=>{const k=scale/(1-(x*m[2]+y*m[5]+z*m[8])/117);return [w*(.5+u)+k*(x*m[0]+y*m[3]+z*m[6]),h*(.5+v)-k*(x*m[1]+y*m[4]+z*m[7]),k]};
// </board3d:shadow>
    locations=m[8]>.06 ? targets(project) : [];
// <board3d:render>
 gl.uniformMatrix3fv(gpu.rot,false,m);gl.uniform2f(gpu.scale,scale*2/w,scale*2/h);gl.uniform2f(gpu.shift,u*2,-v*2);
 gl.uniform1f(gpu.sun,light);gl.uniform1f(gpu.press,press);gl.uniform1fv(gpu.lights,leds);
 gl.drawArrays(gl.TRIANGLES,0,gpu.count);
// </board3d:render>
// <board3d:glow>
 if(m[8]>.1)leds.forEach((on,i)=>{
  if(!on)return;
  const [x,y,k]=project((i%5-2)*4.35,3.05+(2-Math.floor(i/5))*4.35,1.63);
  const rad=k*3.85,g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,'#ff4816ba');g.addColorStop(.24,'#ff230952');g.addColorStop(1,'#ff140000');
  ctx.globalAlpha=clamp(m[8]*2,0,1);ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2);
 });
// </board3d:glow>
  }

  // Keep the 2D surface independent of the GPU, including during restoration.
  function drawFlat(w,h) {
    if (!flat) flat=artwork(false);
    const k=.91*Math.min(w/52,h/43)*zoom, cx=w*(.5+panX), cy=h*(.5+panY);
    locations=targets((x,y)=>[cx+x*k,cy-y*k,k]);
    ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);
    ctx.beginPath();ctx.roundRect(-26,-21.5,52,43,3);
    for (let i=-2;i<=2;i++) {ctx.moveTo(i*10.7+2.03,17.05);ctx.arc(i*10.7,17.05,2.03,0,Math.PI*2);}
    ctx.clip('evenodd');
    ctx.drawImage(flat,-26,-21.5,52,43);
    function box(x,y,w,h,r,color) {
      ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x-w/2,-y-h/2,w,h,r);ctx.fill();
    }
    box(0,17.8,8.3,4.36,2.18,'#ffd476');box(0,17.8,6.06,2.26,1.13,'#191e28');
    for (const s of [-1,1]) {
      box(s*1.3,17.8,.8,.8,.4,'#ffd476');
      const x=s*17.75, down=press & (s===-1?1:2);
      box(x,3.1,6.35,6.35,.55,'#a5b2bf');
      for (const i of [-1,1]) for (const j of [-1,1]) box(x+i*2.34,3.1+j*2.34,.85,.85,.425,'#202734');
      box(x,3.1,4.78,4.78,2.39,'#333844');
      box(x,down?3.1:3.4,3.98,3.98,1.99,down?'#146699':'#121823');
    }
    leds.forEach((on,i)=>{
      const x=(i%5-2)*4.35, y=3.05+(2-Math.floor(i/5))*4.35;
      box(x,y,1.22,2.56,.18,'#b2a696');box(x,y,1.4,1.93,.2,on?'#ff4223':'#7e4534');
      if (!on) return;
      const g=ctx.createRadialGradient(x,-y,0,x,-y,3.7);
      g.addColorStop(0,'#ffdda2');g.addColorStop(.33,'#ff2b0bb8');g.addColorStop(1,'#ff150000');
      ctx.fillStyle=g;ctx.fillRect(x-3.7,-y-3.7,7.4,7.4);
    });
    ctx.restore();
  }

  function spin(on) {
    motion=null;turn=on;
    prior=performance.now();
    controls.spin.setAttribute('aria-pressed',String(on));
    controls.spin.textContent=on?'멈춤':'회전';
    controls.spin.title=on?'회전 멈춤':'자동 회전';
    invalidate();
  }
  function preset(y=-.31,p=-.23,r=.055) {
    spin(false);
    yaw=y;pitch=p;roll=r;zoom=1;panX=panY=0;
  }
  function resetView() {
    releaseAll();
    controls.sun.value='-42';
    preset();
  }
  function changeZoom(next) {
    motion=null;
    zoom=clamp(next,.65,3.6);
    if (zoom<=1) panX=panY=0;
    invalidate();
  }
  function travel(y,p,r,{entry=false,scale=1,offset=0}={}){
    if(!gpu||!moving()){
      preset(y,p,r);zoom=scale;panY=offset;return;
    }
    spin(false);const from=entry?[-1.09,-.51,.27,.71,0,-.02]:[yaw,pitch,roll,zoom,panX,panY];
    const angle=y+Math.round((from[0]-y)/(2*Math.PI))*2*Math.PI;
    motion={at:performance.now(),from,to:[angle,p,r,scale,0,offset],ms:entry?950:630};invalidate();
  }
  controls.reset.onclick=resetView;
  controls.macro.onclick=()=>travel(.22,-.32,-.065,{scale:1.85,offset:.13});
  controls.rear.onclick=()=>travel(Math.PI+.21,-.24,-.06);
  controls.ports.onclick=()=>travel(Math.PI-.26,1.12,.03);
  controls.spin.onclick=()=>spin(!turn);
  controls.sun.oninput=invalidate;
  controls.less.onclick=()=>changeZoom(zoom/1.22);
  controls.more.onclick=()=>changeZoom(zoom*1.22);

  // The top layer escapes parent clipping and makes the rest of the lab inert.
  function wide(on) {
    releaseAll();
    if (on) {
      wrap.style.height=stage.offsetHeight+'px';
      dialog.append(stage);
      dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
      wrap.prepend(stage);
      wrap.style.height='';
    }
    controls.wide.title=on?'크게 보기 닫기 (Esc)':'크게 보기';
    controls.wide.setAttribute('aria-label',controls.wide.title);
    controls.wide.focus({preventScroll:true});
    invalidate();
  }
  controls.wide.onclick=()=>wide(!dialog.open);
  dialog.oncancel=e=>{e.preventDefault();wide(false);};

  function hit(e) {
    if (!locations.length) return;
    const b=model.getBoundingClientRect();
    const x=(e.clientX-b.left)*width/b.width, y=(e.clientY-b.top)*height/b.height;
    let nearest, best=Infinity;
    for (const {pad,center,faces} of locations) {
      const distance=Math.hypot(x-center[0],y-center[1]);
      if (distance<best && (distance<=13 || faces.some(face=>contains(face,x,y)))) {
        nearest=pad;best=distance;
      }
    }
    return nearest;
  }
  function hold(id,pad) {
    if (held.has(id)) return;
    held.set(id,pad);
    if (press & pad.bit) return;
    press|=pad.bit;
    invalidate();
    onButton(pad.name,true);
  }
  function release(id) {
    const pad=held.get(id);
    if (!pad) return;
    held.delete(id);
    if ([...held.values()].includes(pad)) return;
    press&=~pad.bit;
    invalidate();
    onButton(pad.name,false);
  }
  function releaseAll() {
    drag=null;
    model.style.cursor='';
    for (const id of [...held.keys()]) release(id);
  }
  model.onpointerdown=e=>{
    if (e.button!==0 || drag) return;
    if (turn||motion) spin(false);
    const pad=e.shiftKey?null:hit(e);
    if (!pad && held.size) return;
    model.setPointerCapture(e.pointerId);
    if (pad) return hold(e.pointerId,pad);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,panX,panY,pan:e.shiftKey || !gpu || zoom>1};
  };
  model.onpointermove=e=>{
    if (!drag) {
      model.style.cursor=hit(e)?'pointer':'';
      return;
    }
    if (drag.id!==e.pointerId) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    model.style.cursor='grabbing';
    if (drag.pan) {
      panX=clamp(drag.panX+dx/width,-zoom*.4,zoom*.4);
      panY=clamp(drag.panY+dy/height,-zoom*.4,zoom*.4);
    } else {
      yaw=drag.yaw+dx*.011;pitch=clamp(drag.pitch+dy*.011,-1.55,1.55);
    }
    invalidate();
  };
  function pointerEnd(e) {
    if (e.pointerId===drag?.id) {
      drag=null;
      model.style.cursor='';
    }
    release(e.pointerId);
  }
  model.onlostpointercapture=pointerEnd;
  window.addEventListener('pointerup',pointerEnd,true);
  window.addEventListener('pointercancel',pointerEnd,true);
  window.addEventListener('blur',releaseAll);
  model.onblur=releaseAll;
  model.onkeydown=e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const pad=pads[['KeyA','KeyB','KeyL'].indexOf(e.code)];
    if (pad) {
      e.preventDefault();
      if (!e.repeat) hold(e.code,pad);
      return;
    }
    const delta={ArrowLeft:[-.13,0],ArrowRight:[.13,0],ArrowUp:[0,-.13],ArrowDown:[0,.13]}[e.key];
    if (!gpu || !delta) return;
    e.preventDefault();spin(false);
    yaw+=delta[0];pitch=clamp(pitch+delta[1],-1.55,1.55);
  };
  model.onkeyup=e=>release(e.code);
  model.onwheel=e=>{
    if (!dialog.open || e.ctrlKey || e.metaKey) return;
    e.preventDefault();changeZoom(zoom*Math.exp(-.0015*e.deltaY));
  };

  function mode() {
    stage.classList.toggle('vb-flat',!gpu);
    model.title=gpu?'드래그로 회전 · 확대한 뒤 드래그로 이동':'3D를 사용할 수 없어 정면으로 표시해요.';
    model.setAttribute('aria-label','가상 마이크로비트 · A, B, L(로고) 키로 입력'+(gpu?' · 방향키로 회전':' · 2D 정면'));
    locations=[];
    invalidate();
  }
  function boot() {
    try {
      gl=model.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true});
      gpu=gl && createGPU();
    } catch {
      gpu=null;
    }
    if (gpu) flat=null;
    mode();
  }
  model.addEventListener('webglcontextlost',e=>{
    e.preventDefault();gpu=null;releaseAll();preset();mode();
  });
  model.addEventListener('webglcontextrestored',boot);
  document.addEventListener('visibilitychange',visibility);
  if (window.ResizeObserver) new ResizeObserver(invalidate).observe(shell);
  else window.addEventListener('resize',invalidate);
  if (window.IntersectionObserver) {
    new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      visibility();
    }).observe(shell);
  }
  resetView();boot();
  return {show,scene,reset(){resetView();show(off);}};
};
})();
