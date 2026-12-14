// Shared print sheet, with all text drawn at its actual panel aspect ratio.
const metro7Print=textureCanvas(2048,1024,g=>{
 function panel(x,y,w,h,bg,paint){
  g.save();g.translate(x,y);g.fillStyle=bg;g.fillRect(0,0,w,h)
  g.beginPath();g.rect(0,0,w,h);g.clip()
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f7faf7'
  paint(w,h);g.restore()
 }
 function text(t,x,y,size,width,style='bold'){
  g.font=style+' '+size+'px Arial';g.fillText(t,x,y,width)
 }
 function M(x,y,w,ink){
  g.save();g.translate(x,y);g.scale(w/134,w/134);g.beginPath()
  for(let [i,[a,b]] of [[-67,42],[-37,-47],[0,3],[37,-47],[67,42],[42,42],[30,0],[0,40],[-30,0],[-42,42]].entries())i?g.lineTo(a,b):g.moveTo(a,b)
  g.closePath();g.fillStyle=ink;g.fill();g.restore()
 }
 for(let n=1;n<=4;n++)panel((n-1)*512,0,512,104,'#046745',()=>{
  M(53,54,69,'white');text('В Х О Д',246,56,67,247);text('№ '+n,440,56,50,114)
 })
 panel(0,108,512,104,'#b01e20',()=>{
  g.fillStyle='#faf5ea';g.beginPath();g.arc(54,52,34,0,TAU);g.fill();g.fillStyle='#ac2421';g.fillRect(28,44,52,16)
  g.fillStyle='#fff';text('ПРОХОДА НЕТ',295,56,56,392)
 })
 for(let k=0;k<2;k++){
  panel(k*1016,218,1016,128,'#d7d5c9',()=>{
   let s=k?'ЗАЕЛЬЦОВСКАЯ':'МЕТРОПОЛИТЕН'
   g.shadowColor='#71675d';g.shadowBlur=4;g.shadowOffsetY=4
   g.fillStyle='#403b37';text(s,509,71,103,941)
   g.shadowBlur=0;g.shadowOffsetY=0;g.fillStyle='#242b2d';text(s,508,68,103,941)
  })
  panel(k*516,352,512,360,k?'#075678':'#932922',()=>{
   g.strokeStyle='#efe8d6';g.lineWidth=2;g.strokeRect(11,11,490,338)
   text('НОВОСИБИРСКИЙ',256,48,28,472)
   text('МЕТРОПОЛИТЕН',256,83,40,472)
   g.fillStyle='#ebcf92';g.fillRect(39,110,434,4)
   g.fillStyle='#fff'
   if(k){
    text('РЕЖИМ РАБОТЫ МЕТРО',256,150,27,410)
    text('05:45 – 00:00',256,198,55,448)
    text('Придерживайте двери',256,276,34,458)
    text('при входе',256,312,31,454,'normal')
   }else{
    text('ВЫХОД В ГОРОД',256,174,45,458)
    text('Пожалуйста,',256,245,32,443,'normal')
    text('придерживайте двери',256,288,34,447)
   }
  })
 }
 panel(1032,352,288,384,'#efe7d3',()=>{
  M(144,112,207,'#c72828')
  g.fillStyle='#222b30';text('МЕТРО',144,233,52,252);text('ЗАЕЛЬЦОВСКАЯ',144,293,27,245)
  g.fillStyle='#ae3531';g.fillRect(24,331,240,7)
 })
 panel(520,108,760,104,'#d4e2e6',()=>{
  g.fillStyle='#182935';text('К ПОЕЗДАМ',342,57,61,555);text('↓',693,44,92,87)
 })
 panel(1288,108,752,104,'#172b39',()=>{
  text('ВЫХОД В ГОРОД',319,56,59,578);text('↑',692,44,92,86)
 })
 panel(1328,352,712,661,'#daddd6',()=>{
  g.fillStyle='#233744';g.fillRect(0,0,712,78);g.fillStyle='white'
  text('ЛЕНИНСКАЯ ЛИНИЯ',355,45,44,673)
  g.fillStyle='#ae3733';g.fillRect(100,115,18,371)
  ;['Заельцовская','Гагаринская','Красный проспект','Площадь Ленина','Октябрьская','Речной вокзал'].forEach((t,i)=>{
   let y=121+i*71
   g.fillStyle=i===2?'#308055':'#ae3733';g.beginPath();g.arc(109,y,16,0,TAU);g.fill()
   g.fillStyle='#fff';g.beginPath();g.arc(109,y,8,0,TAU);g.fill()
   g.fillStyle='#263236';g.textAlign='left';text(t,146,y+2,33,474,i?'normal':'bold')
  })
  g.fillStyle='#af3531';text('↓',93,518,64,94)
  text('В сторону площади Маркса',139,554,31,513)
 })
 panel(0,740,985,272,'#1b3441',()=>{
  text('Заельцовская',488,95,98,919);text('Станция метрополитена',494,198,51,920,'normal')
  g.fillStyle='#cf3423';g.fillRect(0,251,985,21)
 })
})
const metro7Ink=standard(0xf8f6f4,.56,.024,{map:metro7Print,emissive:0xffffff,emissiveMap:metro7Print,emissiveIntensity:.122})
const metro7Rects=new Map()
function metro7Decal(p,a,u,y,s,w,h,x0,y0,rw,rh){
 const key=x0*1024+y0
 if(!metro7Rects.has(key)){
  const g=new T.PlaneGeometry(),uv=g.attributes.uv
  for(let i=0;i<4;i++)uv.setXY(i,(x0+2+(rw-4)*uv.getX(i))/2048,1.-(y0+2+(rh-4)*(1-uv.getY(i)))/1024)
  metro7Rects.set(key,g)
 }
 let q=p(u,s,y)
 instance(metro7Rects.get(key),metro7Ink,q.x,q.y,q.z,w,h,1,0xffffff,a)
}

// All vestibules use actual layered geometry, clipped at the masonry reveal.
// Project along the same camera rays into the gap between glazing and building shell.
// This keeps the existing exterior, floor and collision hulls completely intact.
const metro7Rooms=new Map()
const metro7Interior=new T.ShaderMaterial({
 uniforms:{plate:{value:metro7Print},stoneMap:{value:tex.concrete_diff},grainMap:{value:noise}},
 side:T.DoubleSide,
 vertexShader:`
 attribute vec3 tint;
 attribute vec2 dimensions;
 attribute float finishType;
 varying vec3 tone;
 varying vec3 local;
 varying vec3 eyePos;
 varying vec2 span;
 varying float finish;
 varying vec2 printUV;
 void main(){
  tone=tint;finish=finishType;printUV=uv;span=dimensions;
  mat3 worldToHall=transpose(mat3(modelMatrix));
  eyePos=worldToHall*(cameraPosition-modelMatrix[3].xyz);
  local=position;
  vec4 pos=modelViewMatrix*vec4(position,1.);
  // Perspective is unchanged. The compressed range ends 31 cm behind the reveal.
  pos.w=1.-position.z/(max(0.,eyePos.z)+.31);
  gl_Position=projectionMatrix*pos;
 }`,
 fragmentShader:`
 uniform sampler2D plate,stoneMap,grainMap;
 varying vec3 tone,local,eyePos;
 varying vec2 span,printUV;
 varying float finish;
 void main(){
  if(eyePos.z<=.003)discard;
  vec2 point=mix(eyePos.xy,local.xy,eyePos.z/(eyePos.z-local.z));
  if(abs(point.x)>span.x||point.y<.0||point.y>span.y)discard;
  vec3 albedo=tone;
  float d=-local.z;
  vec2 st=vec2(local.x+local.z*.89,local.y+.73*local.z);
  float flecks=texture2D(grainMap,st*.81).r;
  if(finish<.5){
   vec3 stone=texture2D(stoneMap,st*.38).rgb;
   albedo*=.48+1.6*stone+.21*flecks;
   albedo*=.76+.24*abs(sin(1.64*d-.53));
  }else if(finish<1.5){
   albedo*=.85+.21*flecks;
  }else if(finish<2.5){
   albedo*=texture2D(plate,printUV).rgb;
  }else if(finish<3.5){
   vec3 n=normalize(cross(dFdx(local),dFdy(local)));
   vec3 h=normalize(eyePos-local);
   albedo*=.43+.73*abs(n.y)+.78*pow(1.-abs(dot(n,h)),3.);
  }else if(finish<4.5){
   vec3 rough=texture2D(stoneMap,local.xz*.42).rgb;
   albedo*=.72+1.13*rough+.221*flecks;
   albedo+=vec3(.087,.085,.074)*pow(max(0.,cos(local.x*4.2)),13.)*abs(sin(d*3.4));
  }
  if(finish<4.5){
   // Light intervals along the tiled corridor, and the soft shadows at the tiled skirting.
   albedo*=mix(.67,1.,smoothstep(.0,.23,abs(span.x-abs(local.x))+abs(local.y-.04)));
   albedo*=.89+.14*pow(max(0.,cos(4.028*(d-.745))),2.);
   albedo*=.59+.41*min(1.,max(0.,local.y+.31));
   albedo*=1.-.34*smoothstep(4.,8.,d);
  }
  gl_FragColor=vec4(albedo,1.);
 }`
})
function metro7Hall(p,a,mid,half,side,num){
 const id=half+'_'+side
 if(!metro7Rooms.has(id)){
  let pos=[],tones=[],uv=[],sizes=[],kind=[],index=[]
  const W=half-.033
  function tile(points,color,k=1,lum=.46,r=[0,0,1,1]){
   const n=pos.length/3,c=C(color).multiplyScalar(lum)
   for(let i=0;i<4;i++){
    const [x,y,d]=points[i]
    pos.push(x,y,-d);tones.push(c.r,c.g,c.b);sizes.push(W,3.07);kind.push(k)
    uv.push((r[0]+2+(i===1||i===2?r[2]-4:0))/2048,1.-(r[1]+2+(i<2?r[3]-4:0))/1024)
   }
   index.push(n,n+1,n+2,n,n+2,n+3)
  }
  const front=(x,y,d,w,h,...args)=>tile([[x-w/2,y,d],[x+w/2,y,d],[x+w/2,y+h,d],[x-w/2,y+h,d]],...args)
  const top=(x,y,d,w,l,...args)=>tile([[x-w/2,y,d],[x+w/2,y,d],[x+w/2,y,d+l],[x-w/2,y,d+l]],...args)
  const sided=(x,y,d,h,l,...args)=>tile([[x,y,d],[x,y,d+l],[x,y+h,d+l],[x,y+h,d]],...args)
  const rear=8.4
  front(0,-2.12,rear,2*W,5.4,0x69594f,0)
  front(0,.17,8.37,1.59,.44,0xffffff,2,.76,[0,740,985,272])
  top(0,3.065,0,2*W,rear,0x5a5957)
  top(0,-.004,0,2*W,2.72,0x473a32)
  for(let k=0;k<5;k++)for(let l=0;l<4;l++){
   top((l-1.5)*.5*W,0,k*.544,.5*W-.004,.54,0xb99780,4,.41)
  }
  for(let i=0;i<3;i++)top(0,.003,2.463+i*.058,2*W,.037,0xf5c739,1,.52)
  for(let j=0;j<20;j++){
   let d=2.72+.28*j,y=-j*.093
   front(0,y-.096,d,2*W,.096,0x634f43,0,.35)
   top(0,y-.093,d,2*W,.28,0xaa9688,4)
   top(0,y-.091,d,2*W,.019,j%8===0?0xc2a547:0x777067,3,.8)
  }
  for(let s of [-1,1]){
   sided(W*s,-1.98,0,5.07,rear,0x776d63,1)
   for(let j=0;j<10;j++){
    let d=j*.84,y=-max(0,d-2.72)*.32
    sided(s*(W-.013),y-.49,d,1.014,.833,0x897161,0,.291)
    sided(s*(W-.016),.509,d,.024,.833,0xbbad91,3,.72)
    sided(s*(W-.019),1.894,d,.012,.839,0x4d443f,3,.82)
    for(let k=0;k<4;k++)sided(s*(W-.011),.52+.636*k,d,.628,.835,0xe1d7c7,0,.395+.027*((k+j)%3))
    sided(s*(W-.02),1.906,d,.113,.839,0x9d3331,1)
   }
   for(let t of [s===1?2.46:.53]){
    sided(s*(W-.032),.947,t,1.211,.828,0x392e2b,1)
    sided(s*(W-.043),.981,t+(s>0?.791:.032),1.139,-s*.759,0xffffff,2,.689,[1328,352,712,661])
   }
   const rail=s*(W-.147)
   for(let j=0;j<5;j++){
    let d=.11+j*1.53
    sided(s*(W-.038),2.834,d,.032,1.528,0x9b9891,3)
    sided(s*(W-.04),2.912,d,.069,1.475,0x514c43,3)
   }
   for(let j=0;j<7;j++){
    let d=2.04+.91*j,y=-max(0,d-2.72)*.332
    front(rail,y,d,.034,.931,0x93918e,3,.76)
    sided(rail+.014,y,d,.931,.03,0x888582,3)
   }
   for(let [t,z,h,k] of [[2.02,2.72,.946,.946],[2.72,8.35,.946,-.944]]){
    tile([[rail,h-.053,t],[rail,k-.053,z],[rail,k,z],[rail,h,t]],0xb9b3a9,3,.52)
    tile([[rail-.027,h,t],[rail-.027,k,z],[rail+.027,k,z],[rail+.027,h,t]],0xe4e0d4,3,.87)
   }
  }
  // Ceiling soffits, light diffusers and an inner set of windbreak doors.
  for(let j=0;j<16;j++){
   let d=j*.52
   top(0,3.056,d,2*W,.506,0xbebcba,1,.29)
   if(j%3===1){
    top(0,3.042,d+.112,1.47,.239,0x5c5d5b,3)
    for(let k=0;k<3;k++)top(0,3.035,d+.134+k*.072,1.406,.054,0xfff5db,5,1.87)
   }
  }
  const n=half>1.5?3:2
  for(let i=0;i<=n;i++){
   let x=W*(2*i/n-1)
   front(x,0,1.68,.06,3.056,0xbbbbb6,3,.49)
   sided(x-.024,0,1.68,3.05,.105,0x67635c,3)
   if(i<n){
    front(x+.018,.011,1.67,.013,3.032,0x393930,1)
    front(x+W/n,.009,1.702,2*W/n,.192,0xa19f94,3,.578)
    front(x+W/n,1.42,1.702,2*W/n-.08,.087,0x9a2825,1)
    front(x+.14,.79,1.66,.035,.583,0xb1afa5,3)
   }
  }
  front(0,2.04,1.675,2*W,.091,0xbbbbb6,3)
  front(0,2.549,1.458,1.75,.275,0x151b20,1)
  front(0,2.562,1.451,1.706,.243,0xffffff,2,.83,side===1?[520,108,760,104]:[1288,108,752,104])
  for(let s of [-1,1])front(.597*s,2.822,1.473,.022,.239,0x35373e,3)
  let g=new T.BufferGeometry()
  for(const [name,data,n] of [['position',pos,3],['tint',tones,3],['dimensions',sizes,2],['finishType',kind,1],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,n))
  g.setIndex(index)
  metro7Rooms.set(id,g)
 }
 let o=p(mid,.947,.417)
 let hall=mesh(metro7Rooms.get(id),metro7Interior,o.x,o.y,o.z,scene,false)
 hall.receiveShadow=false;hall.rotation.y=a
}

const metro7Leaf=standard(0x929e9e,.104,.38,{envMapIntensity:1.27,transparent:true,depthWrite:false,opacity:.294,side:T.FrontSide})
streetMirror.reflectors.set(metro7Leaf,'pane')
metro7Leaf.onBeforeCompile=sh=>{
 sh.uniforms.metro7Dirt={value:noise}
 sh.vertexShader='varying vec2 doorCoord;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n doorCoord=uv;')
 sh.fragmentShader='uniform sampler2D metro7Dirt; varying vec2 doorCoord;\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>',`
  vec2 d=abs(doorCoord-.5)*2.;
  float line=texture2D(metro7Dirt,doorCoord*vec2(4.3,.294)).r;
  float finger=texture2D(metro7Dirt,doorCoord*vec2(.82,1.943)).b;
  float edgeDust=smoothstep(.88,.996,max(d.x,d.y));
  float grime=.18*edgeDust+.12*smoothstep(.56,.79,line)+.115*smoothstep(.61,.73,finger);
  diffuseColor.a+=grime;
  float roughnessFactor=roughness+grime;
 `)
}
const metro7Polish=standard(0xffffff,.262,.725,{envMapIntensity:1.41})
const metro7Step=standard(0xffffff,.37,.081,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.19,.19)})
const metro7Stud=new T.CylinderGeometry(1,1,1,6)
function metro7Door(b,p,a,u,w,side,num){
 const knob=u+w*.361
 function rodAt(x,y,z,X,Y,Z,r,c=0xb9b9b3,m=metro7Polish){
  bar(p(x,z,y),p(X,Z,Y),r,c,m,2)
 }
 function screw(x,y,z,r){
  const at=p(x,z,y)
  instance(metro7Stud,metal,at.x,y,at.z,r,.004,r,0x969691,q.setFromUnitVectors(up,p(0,1).sub(p(0,0)).normalize()),2)
 }
 const front=1.105
 for(let k of [-1,1]){
  const x=u+w*k*.47
  b(x,1.976,1.041,.048,3.081,.12,0xb6b7b3,metal)
  b(x-k*.026,1.974,1.092,.009,3.061,.016,0x2d3333,mat,2)
  b(x+k*.017,1.975,1.104,.004,3.074,.006,0xe2e0d8,metro7Polish,2)
  b(x+k*.033,1.423,1.071,.013,1.967,.032,0x272b2b,mat,1)
  for(let y of [.523,1.036,2.353,2.61,3.389])screw(x,y,1.106,.005)
 }
 // Lower kickplate, pull rail, pivot knuckles and hydraulic closer.
 b(u,.528,1.061,w-.076,.189,.086,0x9a9a94,metal)
 b(u,.625,1.067,w-.083,.012,.072,0xd2d0c9,metro7Polish)
 b(u,.424,1.086,w-.072,.018,.036,0x282b2c)
 b(u,1.035,1.063,w-.073,.024,.069,silver,metal)
 for(let k of [-1,1])for(let y of [.462,.589])screw(u+k*w*.399,y,1.106,.006)
 b(u,2.376,.966,w*.308,.058,.079,0x676963,metal,1)
 b(u-.118,2.38,.911,.047,.055,.049,0x303332,metal,2)
 rodAt(u-.118,2.405,.899,u+w*.358,2.439,.982,.009,0x424541)
 for(let h of [.674,1.391,2.212]){
  let x=u-w*.469
  b(x+.018,h,front,.072,.124,.014,0x8e8d87,metal,2)
  rodAt(x,h-.086,1.126,x,h+.086,1.126,.017)
  for(let t of [-1,1]){
   rodAt(x,h+t*.04,1.126,x,h+t*.048,1.126,.018,0x414241)
   screw(x+.035,h+t*.04,1.116,.006)
  }
 }
 b(knob,1.46,1.058,.088,.737,.035,0x605f59,metal,1)
 b(knob,1.46,1.079,.076,.716,.009,0xb1aca0,metal,2)
 for(let h of [1.162,1.756]){
  rodAt(knob,h,1.084,knob,h,1.105,.036,0xaaa8a0)
  rodAt(knob,h,1.106,knob,h,1.172,.019)
  rodAt(knob,h,.983,knob,h,.948,.016,0x90918a)
  for(let s of [-1,1])screw(knob+s*.022,h+.051,1.085,.004)
 }
 for(let t of [-1,1]){
  let y=1.46+t*.293
  for(let i=0;i<5;i++){
   let r=i*PI*.1,h=r+.1*PI
   rodAt(knob,y+t*.016*cos(r),1.17+.016*sin(r),knob,y+t*.016*cos(h),1.17+.016*sin(h),.018)
  }
 }
 rodAt(knob,1.166,1.186,knob,1.754,1.186,.019,0xddd8ca)
 rodAt(knob,1.162,.947,knob,1.756,.947,.017)
 for(let h of [1.193,1.727])rodAt(knob,h-.011,1.186,knob,h+.011,1.186,.02,0x817e74)
 b(u,2.09,1.046,w*.834,.184,.021,0x30322f)
 metro7Decal(p,a,u,2.09,1.058,w*.826,.169,side>0?(num-1)*512:0,side>0?0:108,512,104)
 b(u,1.986,1.049,w*.835,.024,.013,0xf1d140)
 b(u-.046,1.578,1.043,.426,.304,.013,0x303435)
 metro7Decal(p,a,u-.046,1.578,1.051,.416,.295,side>0?516:0,352,512,360)
}
