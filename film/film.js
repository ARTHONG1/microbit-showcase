'use strict';
const screenEl=document.getElementById('film'), c=screenEl.getContext('2d',{alpha:false});
const W=1920,H=1080,pi=Math.PI,tau=2*pi,{sin,cos,pow}=Math;
const bank={}, limit=x=>Math.min(1,Math.max(0,x)), smooth=x=>(x=limit(x),x*x*(3-2*x)), fade=(t,a,b)=>smooth((t-a)/(b-a));
let seed=381,rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const dust=Array.from({length:1800},()=>[rnd(),rnd(),rnd(),rnd()]);
const gold='#ffc67b',ice='#8deaff';
const demo=['0101011111111110111000100','0010001110111110101001010','0010001010111110101000100','1000101010001000101010001','0111010001101011000101110','0010000100111110010000100','1111110101111110101001010','0000001010000001000101110','0010001110101010010000100','1111100000011100000000100'];
let marks=Array.from({length:20},()=>null),active=0;
const pattern=i=>marks[i]||demo[i%demo.length];
function layer(alpha,fn,glow=false){if(alpha<=0)return;c.save();c.globalAlpha*=limit(alpha);if(glow)c.globalCompositeOperation='lighter';fn();c.restore()}
function rect(color,x=0,y=0,w=W,h=H){c.fillStyle=color;c.fillRect(x,y,w,h)}
function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function line(x,y,u,v,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function img(key,x=960,y=540,s=1){const im=bank[key];c.drawImage(im,x-W*s/2,y-H*s/2,W*s,H*s)}
function bloom(x,y,r,col,a=1,aspect=1){layer(a,()=>{c.translate(x,y);c.scale(1,aspect);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(.16,col+'82');g.addColorStop(.5,col+'23');g.addColorStop(1,col+'00');rect(g,-r,-r,2*r,2*r)},true)}
function star(x,y,r,col=gold){bloom(x,y,r,col,.58);bloom(x,y,r*2.6,col,.6,.014);bloom(x,y,r*.28,'#fff7db',1);circle(x,y,r*.034,'#fff')}
function words(str,x,y,size,weight=600,color='#fff',align='center',spacing=0){c.font=`${weight} ${size}px Light, sans-serif`;c.textAlign=align;c.letterSpacing=spacing+'px';c.fillStyle=color;c.fillText(str,x,y);c.letterSpacing='0px'}
function caption(str,t,a,b){let f=fade(t,a,a+.63)*fade(t,b,b-.5);layer(f,()=>{const g=c.createLinearGradient(0,780,0,1080);g.addColorStop(0,'#00040c00');g.addColorStop(1,'#00030ef2');rect(g,0,780,W,300);c.shadowColor='#020811';c.shadowBlur=14;words(str,960,939+16*(1-f),47,600,'#fff')})}
function planet(x,y,w){c.drawImage(bank.earth,x-w/2,y-w/2,w,w)}
function sparks(t,num=165,col=gold){layer(.83,()=>{for(let i=0;i<num;i++){let [a,b,p,q]=dust[i],x=a*W+18*sin(t*.32+q*65),y=((b+1-(t*.007*(.5+p))%1)%1)*H; c.globalAlpha=(.45+.45*sin(p*55+t))*(.5+q*.47);circle(x,y,.4+p**6*3,col)}},true)}
function led(x,y,size,bits,color,bright=true){for(let i=0;i<25;i++){let x1=x+(i%5-2)*size/5,y1=y+(Math.floor(i/5)-2)*size/5;if(bits[i]==='1'){if(bright)bloom(x1,y1,size*.21,color,.65);circle(x1,y1,size*.061,bright?'#fff6d2':color)}else circle(x1,y1,size*.021,'#527487')}}
function orbit(t,s,show){
 const sx=960+330*(1-s),sy=303+60*s;
 img('sky',960+14*cos(.23*t),528,1.08);planet(sx,sy,955+180*s);
 bloom(sx+340,sy-236,224,'#439deb',.26);
 img('mountains',960+10*sin(t*.27),550-20*s,1.065+s*.025);
 let zoom=1.06+.12*s,cx=960+220*(1-s),cy=530-35*s;
 img('city',cx,cy,zoom);layer(.10+show*.90,()=>img('windows',cx,cy,zoom),true);
 img('ridge',946-26*s,545-35*s,1.15+.2*s);
 const fx=cx,fy=cy-144*zoom;star(fx,fy,36+show*138+7*sin(t*3));
 bloom(1358-175*s,596,410,'#ffa35f',.33+show*.45,.33);
 if(show>0){bloom(cx,cy+230,704,'#ffae53',show*.44,.28);bloom(cx,fy,530,'#ffc46c',show*.22);}
 return [fx,fy];
}
// Orbiting light relay. The facets, hinges, rotating rings and light matrix are projected from 3D.
function relay(x,y,r,t,bits,open=1,turn=0){
 const yaw=.22*sin(t*.7)+turn, tilt=.15*cos(t*.53),roll=.09*sin(t*.9);
 function proj(a,b,d){let u=a*cos(yaw)+d*sin(yaw),z=d*cos(yaw)-a*sin(yaw),v=b*cos(tilt)+z*sin(tilt);z=z*cos(tilt)-b*sin(tilt);let k=r*4/(4-z);return [x+k*(u*cos(roll)-v*sin(roll)),y+k*(u*sin(roll)+v*cos(roll)),z,k]}
 const faces=[];
 function poly(ps,col,edge='#815637',w=1){const a=ps.map(p=>proj(...p));faces.push([a.reduce((v,p)=>v+p[2],0)/a.length,()=>{c.beginPath();for(let p of a)c.lineTo(p[0],p[1]);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=w;c.strokeStyle=edge;c.stroke()}])}
 function ring(radius,depth,width,phase,angle,tilt,mat,offset=0){const point=(a,v,d)=>[v*cos(a),v*sin(a)*cos(tilt)-d*sin(tilt),v*sin(a)*sin(tilt)+d*cos(tilt)+offset];for(let i=0;i<90;i++){let a=i*tau/90+phase,b=a+tau/89.8;let col=mat[(i%15===0)?3:cos(a+angle)>.55?0:cos(a+angle)<-.58?2:1];poly([point(a,radius,depth),point(b,radius,depth),point(b,radius-width,depth),point(a,radius-width,depth)],col,col,.85)}}
 const metal=['#b97842','#5c3827','#221916','#ffdf88'],silver=['#b1dbe2','#487789','#172738','#7fdcff'];
 ring(1.26,0,.021,t*.25,0,1.05+.5*cos(t*.4),silver);
 ring(1.05,0,.038,-t*.43,1.7,.7*sin(t*.5),metal);
 for(let j=0;j<8;j++){
  let a=j*pi/4+t*.14;const pt=(v,w,z)=>[v*cos(a)-w*sin(a),v*sin(a)+w*cos(a),z];let tip=.88+.53*open+(j%2?.18:0),dep=.62-open*.85;
  const verts=[[.54,-.15,.02],[.91,-.245,.12],[tip,0,dep],[.91,.245,.12],[.54,.15,.02],[.88,0,.23]];
  for(let i=0;i<5;i++){let col=(i%2?silver:metal)[Math.floor(1.49+1.4*cos(a+t*.3+i*2))];poly([pt(...verts[i]),pt(...verts[(i+1)%5]),pt(...verts[5])],col,'#e7dcb16e',1.5)}
  poly([pt(.75,-.024,.24),pt(tip-.065,0,dep+.055),pt(.75,.024,.24)],'#ffe29d','#ffb751',1);
 }
 for(let j=0;j<24;j++){let a=j*tau/24,b=a+tau/24;const p=(a,r,d)=>[r*cos(a),r*sin(a),d];poly([p(a,.72,.1),p(b,.72,.1),p(b,.56,.42),p(a,.56,.42)],j%3===0?'#875433':'#173547','#b79257');poly([p(a,.56,.42),p(b,.56,.42),[0,0,.42]],'#041522','#08192b')}
 ring(.555,.44,.026,t*.2,1.8,0,metal);ring(.496,.45,.009,-t*.32,1.8,0,silver);
 for(let i=0;i<25;i++) {let [u,v,z,k]=proj((i%5-2)*.148,(Math.floor(i/5)-2)*.148,.46);faces.push([z,()=>{if(bits[i]==='1'){bloom(u,v,k*.16,gold,.88);circle(u,v,k*.044,'#fff8de')}else circle(u,v,k*.023,'#385977')}])}
 faces.sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]());
}
// A single time axis drives both real-time playback and the frame-by-frame movie.
function frame(){c.setTransform(screenEl.width/W,0,0,screenEl.height/H,0,0);rect('#01040b')}
function shade(){let g=c.createLinearGradient(0,0,1180,0);g.addColorStop(0,'#010611f2');g.addColorStop(.52,'#02091aba');g.addColorStop(1,'#01061700');rect(g,0,0,1180,H)}
function vignette(){let g=c.createRadialGradient(960,500,406,960,500,1110);g.addColorStop(0,'#01020a00');g.addColorStop(1,'#00030ac9');rect(g)}
function hero(t=0){frame();orbit(t,0,.36);shade();bloom(1330,475,410,'#ffa14c',.45);relay(1330,475+10*sin(t),233,t+1.9,pattern(active),1,.16);sparks(t);vignette()}
function radio(t){
 const k=(t-8)/8; img('sky',940,520,1.18);planet(290-110*k,822-70*k,1900+230*k);
 const x=810-56*k,y=365-122*k;star(x,y,90,ice);
 layer(.65,()=>{for(let i=0;i<5;i++){
 let r=((i+k*9)%5)/5;c.strokeStyle=`rgba(117,207,255,${(1-r)*.65})`;c.lineWidth=2;c.beginPath();c.arc(x,y,80+r*940,-.88,1.08);c.stroke()}},true);
 const gain=fade(t,8,9.4)*fade(t,15.9,14.9);
 for(let j=0;j<114;j++){
 let a=j/113,h=2+gain*(10+66*sin(a*11-t)**2)*(sin(a*49+t*5)*cos(a*142-t*6))**2*sin(a*pi);
 let u=1115+j*5;line(u,480-h,u,480+h,j<k*114?gold:ice,2.9)}
 layer(gain,()=>{words('지구에서 온 첫 교신',1400,331,38,600,'#f5fcff','center',3);words('E A R T H     /     0 1',1400,592,19,500,ice,'center',4)});sparks(t,120,ice)
}
function tracking(t){
 let k=(t-16)/8,u=fade(t,16,18.6),v=fade(t,21.8,24);img('sky',980,650,1.42);planet(-220,1280,2140);
 const x=1000-40*u,y=449+12*sin(t),r=112+150*u+v*v*575;
 for(let j=0;j<3;j++){
  c.beginPath();for(let i=0;i<=W;i+=6){let a=(i-960)/300,ang=a*4+t*2.4;let h=sin(ang+j*.44)*cos(ang*.42+j*.31)*sin(i/W*pi)*262;c.lineTo(i,y+h+36*j-34)}c.strokeStyle=['#76daffc0','#ffc065b8','#ffffff5c'][j];c.lineWidth=2;c.stroke()
 }
 bloom(x,y,560,ice,.25);bloom(x,y,386,gold,.53*u);sparks(t,200);
 let bits=pattern(active).split('').map((b,i)=>t>18.45+i*.065?b:'0').join('');relay(x,y,r,t,bits,u,-1.55*(1-u));
 bloom(x,y,780,'#ffdfa4',fade(t,23.32,24)*1.8);
}
function flight(t){
 const k=(t-24)/8,q=k+k*k*.39, x=960+sin(k*tau)*135,y=485+70*cos(k*tau);
 img('sky',955,445,1.45);rect('#02082280');bloom(x,y,570,ice,.29);bloom(x,y,351,gold,.52);
 layer(1,()=>{for(let i=0;i<1250;i++){const [a,b,d,e]=dust[i],z=.08+((d+3-q)%1),dx=cos(a*tau)*b*485/z,dy=sin(a*tau)*b*450/z;
 const l=.016+.07*e/z;c.globalAlpha=limit(.12+1-z)*b;line(x+dx,y+dy,x+dx*(1+l),y+dy*(1+l),e>.69?gold:ice,.5+e*2.1)}},true);
 for(let j=0;j<20;j++){
  let a=j*2.4+.4*k,z=.07+((j*.05+2-q*.86)%1),dx=cos(a)*205/z,dy=sin(a)*167/z;
  layer(fade(z,.98,.62)*fade(z,.09,.27),()=>{const col=j%3===0?ice:gold;line(x+dx*.6,y+dy*.6,x+dx,y+dy,col+'55',2);bloom(x+dx,y+dy,80/z,col,.27);led(x+dx,y+dy,52/z,pattern(j),col,false)})
 }
 star(x,y,110+fade(t,30.6,32)*435);bloom(x,y,1150,'#ffdfa4',1.5*fade(t,24.7,24))
}
function city(t){
 const k=fade(t,32,38),s=t<40?.25+.75*k:1-fade(t,42,50),on=fade(t,40,41.8);
 const [x,y]=orbit(t,s,on);
 if(t<40){
  let d=fade(t,32.4,38.85);rect(`rgba(0,3,11,${.96*d})`);
  let f=fade(t,32,38.9),u=960+650*(1-f),v=y-(1-f)*400;
  star(u,v,44+68*sin(f*pi));layer(fade(t,33.6,35)*fade(t,39.4,38.4),()=>led(x,y+190,136,pattern(active),gold));
  return
 }
 const flash=fade(t,40,40.25)*fade(t,42,40.25);
 bloom(x,y,1550,'#ffcf80',flash*1.35);bloom(x,y,1060,'#ffdf98',flash,.08);
 for(let i=0;i<3;i++){
 let a=limit((t-40-i*.38)/2.95);layer(sin(a*pi)*.85,()=>{c.beginPath();c.ellipse(x,y+312,1540*a,369*a,0,0,tau);c.lineWidth=5*(1-a)+1;c.strokeStyle='#ffe2a0';c.shadowColor='#ffc05e';c.shadowBlur=22;c.stroke()},true)}
 const gone=fade(t,49,47);if(gone>0){
 for(let i=0;i<20;i++){
  const n=i%10,row=Math.floor(i/10),a=(n-4.5)/4.5,u=960+a*(row?789:735),v=115+row*175+111*a*a;
  let f=fade(t,40.7+(i*.135),41.6+(i*.135));if(!f)continue;
  layer(f*gone,()=>{const px=x+(u-x)*f,py=y+(v-y)*f, col=active===i?'#fff0be':row?ice:gold;
  const beam=c.createLinearGradient(px,py,px,y+390);beam.addColorStop(0,col+'22');beam.addColorStop(1,col+'aa');line(px,py+46,px,y+280+40*sin(i*2),beam,1.5);star(px,y+280+40*sin(i*2),27,col);
  let halo=c.createRadialGradient(px,py,28,px,py,88);halo.addColorStop(0,'#000c1edb');halo.addColorStop(1,'#000c1e00');rect(halo,px-88,py-88,176,176);bloom(px,py,107,col,.21);led(px,py,(i===active?105:74)*f,pattern(i),col,true)})
 }}
 sparks(t,240);
 if(t>=47.4){layer(fade(t,47.4,49.3),()=>{shade();relay(1350,453+12*sin(t),189+12*sin(t*.38),t,pattern(active));});
 layer(fade(t,48.5,50.25),()=>{words('별빛 탐사대    /    AI 프로젝트',226,330,26,600,ice,'left',4);words('첫빛',208,572,229,830,'#fff7df','left',12);words('F I R S T    L I G H T',228,651,31,500,gold,'left',6);star(608,407,62)})}
}
function drawFrame(t){
 frame();if(t<8){orbit(t,.53*fade(t,0,9),0);sparks(t,60,ice);layer(fade(t,.5,2)*fade(t,7,5.2),()=>{words('달 기지 01',141,272,51,650,'#f4faff','left',5);words('지구에서  384,400 km',144,328,28,450,ice,'left',3);line(144,209,247,209,gold,3)})}
 else if(t<16)radio(t);else if(t<24)tracking(t);else if(t<32)flight(t);else city(t);
 vignette();for(let a of [8,16,32])layer(1-fade(Math.abs(t-a),0,.44),()=>rect('#01040a'));
 for(const [a,b,text] of [[1.15,4.65,'달 기지, 내 목소리 들려?'],[4.75,7.96,'난 다음 수송선을 타고 갈 새 대원이야.'],[8.37,11.46,'내가 거기서 손을 흔들면,'],[11.48,15.98,'너희 달에선 무슨 일이 일어나?'],[16.65,20.28,'우린 AI에게 움직임을 가르쳤어.'],[20.33,23.85,'누군가는 작은 인사를,'],[24.42,27.95,'누군가는 신나는 춤을.'],[28.15,31.95,'같은 달, 스무 개의 다른 대답.'],[32.64,37.92,'이제 네가 한번 움직여 볼래?'],[43.57,47.95,'와… 내 손짓에 달이 깨어났어!'],[49.46,55.55,'어서 와. 여기는 우리가 만든 달이야.']])caption(text,t,a,b);
 layer(Math.max(.72*fade(t,.92,0),fade(t,54.67,56)),()=>rect('#01030a'))
}
window.drawFrame=drawFrame;
window.ready=Promise.all([...['sky','mountains','city','windows','ridge','earth'].map(async key=>{let im=new Image();const src='assets/'+key+(key==='earth'?'.png':'.webp');im.src=src;try{await im.decode()}catch{im=new Image();im.src=src;await im.decode()}bank[key]=im}),document.fonts.load('600 32px Light')]);
