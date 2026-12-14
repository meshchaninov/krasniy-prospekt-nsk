'use strict'
const {PI,sin,cos,abs,max,min,sqrt,hypot,pow}=Math,TAU=2*PI,fs=require('fs'),path=require('path'),zip=require('zlib')
const models=[
 // length, width, height, wheel radius, axle centers, windshield/rear glass foot and header, waist, rim style
 [4.44,1.73,1.485,.304,1.34,-1.285,1.104,.261,-1.69,-.905,.887,0], // B-class sedan
 [4.89,1.84,1.452,.331,1.477,-1.35,1.182,.285,-1.877,-.948,.889,1], // executive fastback
 [4.615,1.87,1.691,.361,1.359,-1.342,1.242,.428,-2.128,-1.664,1.004,2], // compact crossover
 [4.045,1.692,1.53,.297,1.218,-1.245,1.267,.426,-1.855,-1.438,.855,0], // import hatch
 [4.57,1.77,1.562,.317,1.414,-1.278,1.055,.309,-2.159,-1.782,.905,3], // five-door estate
 [4.746,1.898,1.738,.375,1.447,-1.385,1.181,.394,-2.181,-1.505,1.037,1], // SUV
 [12.155,2.5,3.475,.491,3.33,-2.76,0,0,0,0,0,4], // CNG low floor
 [12.155,2.5,3.32,.491,3.33,-2.76,0,0,0,0,0,4], // electric
 [12.155,2.5,3.17,.491,3.33,-2.76,0,0,0,0,0,4] // diesel
].map(([L,W,H,R,f,r,A,B,D,E,U,rim],id)=>({L,W,H,R,f,r,A,B,D,E,U,rim,id,bus:id>=6,trolley:id===7,axle:id>=6?1.058:W*.5-R*.393}))
let geo,buf,high,mid,far,N,sections=[],pack=[]
const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>v*s),sub=(a,b)=>a.map((v,i)=>v-b[i]),norm=a=>mul(a,1/(hypot(...a)||1)),cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
const m=(c,r=.5,k=0,mode=0)=>[(c>>16)&255,(c>>8)&255,c&255,Math.round(255*r),Math.round(255*k),mode]
const shell=m(0xffffff,.196,.521,1),enamel=m(0xffffff,.237,.31,1),rub=m(0x141517,.66),soot=m(0x0a0c0e,.79),felt=m(0x24252a,.86),alloy=m(0xa8a9a9,.28,.79),bright=m(0xcacbcc,.165,.94),steel=m(0x525962,.34,.71),trim=m(0x27292c,.48),piano=m(0x111317,.21,.12),glazing=m(0x1c343e,.079,.09,9),lowglass=m(0x212a32,.144,.43),tail=m(0x4e080a,.099,.39),head=m(0xc5cbca,.126,.67),beam=m(0xf4efde,.14,.37,2),brake=m(0x9e1216,.125,.39,3),turn=m(0xc87525,.2,.11,4),reg=m(0xeaece8,.36,.09,5),sign=m(0xffc368,.4,.1,6),edge=m(0xb90608,.135,.37,7),reflect=m(0xc1c3c4,.071,.95),seat=m(0x383c42,.92),wood=m(0x65544a,.47),brass=m(0xe59a25,.38,.42)
function begin(){geo=[{p:[],i:[]},{p:[],i:[]}]}
function patch(n,k,fn,mat,uv){
 if(mat===glazing&&far)mat=lowglass
 let {p,i}=geo[+(mat===glazing)],start=p.length
 for(let b=0;b<=k;b++)for(let a=0;a<=n;a++){
  let u=a/n,v=b/k,pt=fn(u,v),j=p.length
  p.push([...pt,0,0,0,...(uv?uv(u,v,pt):[u,v]),...mat])
  if(a&&b)i.push(j-n-2,j-n-1,j,j-n-2,j,j-1)
 }
 for(let b=0;b<=k;b++)for(let a=0;a<=n;a++){
  let j=start+b*(n+1)+a,ix=sub(p[j+(a<n?1:0)].slice(0,3),p[j-(a?1:0)].slice(0,3)),iy=sub(p[j+(b<k?n+1:0)].slice(0,3),p[j-(b?n+1:0)].slice(0,3)),nn=norm(cross(ix,iy))
  if(hypot(...nn)<.5)nn=[0,1,0]
  p[j].splice(3,3,...nn)
 }
}
function quad(a,b,c,d,mat){patch(1,1,(u,v)=>lerp(lerp(a,b,u),lerp(d,c,u),v),mat)}
function box(x,y,z,w,h,d,mat,rx=0,ry=0,rz=0){
 let v=[]
 for(let i=0;i<8;i++){
  let a=i&1?w/2:-w/2,b=i&2?h/2:-h/2,c=i&4?d/2:-d/2
  if(rx)[b,c]=[b*cos(rx)-c*sin(rx),b*sin(rx)+c*cos(rx)]
  if(ry)[a,c]=[a*cos(ry)+c*sin(ry),c*cos(ry)-a*sin(ry)]
  if(rz)[a,b]=[a*cos(rz)-b*sin(rz),b*cos(rz)+a*sin(rz)]
  v.push([x+a,y+b,z+c])
 }
 for(let f of [[0,1,3,2],[4,5,7,6],[0,4,6,2],[1,5,7,3],[0,1,5,4],[2,3,7,6]])quad(...f.map(i=>v[i]),mat)
}
function oval(x,y,z,w,h,d,mat,p=1,n=high?16:8,k=high?8:4){
 const f=a=>Math.sign(a)*abs(a)**p
 patch(n,k,(a,b)=>{let t=(b-.5)*3.135;return[x+w*f(cos(t)*cos(TAU*a)),y+h*f(sin(t)),z+d*f(cos(t)*sin(TAU*a))]},mat)
}
function tube(n,f,r,mat,k=high?6:4){
 let ref,frames=[]
 for(let i=0;i<=n;i++){
  let a=f(i/n),d=norm(sub(f(min(1,(i+.15)/n)),f(max(0,(i-.15)/n))))
  if(!ref)ref=abs(d[1])>.86?[1,0,0]:[0,1,0]
  let b=norm(cross(d,ref));ref=cross(b,d)
  frames.push([a,mul(b,r),mul(ref,r)])
 }
 patch(n,k,(u,v)=>{let [a,b,c]=frames[Math.round(u*n)];return add(a,add(mul(b,cos(v*TAU)),mul(c,sin(v*TAU))))},mat)
}
function line(a,b,r,mat,k){tube(1,u=>lerp(a,b,u),r,mat,k)}
function tire(style){
 const bus=style>=4,rear=style===5,n=high?56:mid?28:14,w=bus?.293:.336,rr=bus?.576:[.635,.675,.706,.64][style]
 const hoop=(x1,r1,x2,r2,mat)=>patch(n,1,(u,v)=>[mix(x1,x2,v),mix(r1,r2,v)*sin(u*TAU),mix(r1,r2,v)*cos(u*TAU)],mat)
 const tread=m(0x24262a,.648),side=m(0x212224,.577),lip=m(0x313233,.531)
 let rings=high?[[-w*.95,0],[-w,rr],[-w,.90],[-w*.9,.977],[-w*.75,1],[w*.75,1],[w*.91,.98],[w,.93],[w*1.024,.848],[w,.76],[w*.967,rr]]:[[-w,0],[-w,.91],[-w*.81,1],[w*.81,1],[w,.91],[w,rr]]
 for(let j=1;j<rings.length;j++)hoop(...rings[j-1],...rings[j],j<6?tread:side)
 if(rear&&!far){
  // Dual rears sit on a shared rim bed with a small air gap.
  for(let j=1;j<rings.length;j++){
   let [x0,r0]=rings[j-1],[x1,r1]=rings[j]
   hoop(x0-.648,r0,x1-.648,r1,j<6?tread:side)
  }
  hoop(-w,rr,-w-.648,rr,steel)
  if(high)for(let x of [-.16,-.051,.051,.16])hoop(x-.658,1.002,x-.638,1.002,soot)
 }
 if(high){
  for(let x of [-.18,-.062,.062,.18])hoop(x-.012,1.002,x+.012,1.002,soot)
  for(let i=0;i<52;i++)for(let s of [-1,1]){
   let a=i*TAU/52
   patch(2,1,(u,v)=>{let t=a+.027*u+.009*v+.017*sin(u*PI);return[s*(.075+.22*u),1.001*sin(t),1.001*cos(t)]},soot)
  }
  for(let r of [rr+.025,rr+.039,.901,.917])hoop(w*1.019,r-.005,w*1.019,r+.005,lip)
  for(let i=0;i<56;i++)patch(1,1,(u,v)=>{
   let a=TAU*(i+.21*u+.11*v)/56,r=.928+.042*u
   return [w*(1.01-.076*u),r*cos(a),r*sin(a)]
  },lip)
 }
 hoop(w*.965,rr+.025,w*1.024,rr,alloy)
 hoop(w*1.025,rr,w*1.025,rr-.037,bright)
 if(bus){
  const rim=m(0xa7a8a5,.385,.45),hub=m(0x848681,.347,.52),base=rear?-.011:.296,edgeX=rear?.172:.233
  hoop(w*1.024,rr-.037,edgeX,.507,rim)
  hoop(edgeX,.507,-.186,.507,steel)
  hoop(-.186,.507,-.186,0,soot)
  // Dished drive rims and shallow steering rims. The ventilation ports are real cutouts.
  if(high){
   for(let i=0;i<10;i++){
    let a=TAU*i/10
    const vent=(u,v,depth=0)=>{
     let t=(u+.125)*TAU,dx=cos(t),dy=sin(t),b=max(abs(dx),abs(dy)),h=mix(.0575,.107/b,v)
     let theta=a+dx*h*PI/1.07,r=.4+dy*h
     return [mix(base,edgeX,(r-.293)/.214)-depth,r*sin(theta),r*cos(theta)]
    }
    patch(16,1,(u,v)=>vent(u,v),rim)
    patch(16,1,(u,v)=>vent(u,.0,.026*v),steel)
   }
  }else{
   hoop(base,.293,edgeX,.507,rim)
   if(mid)for(let i=0;i<10;i++)oval((base+edgeX)*.5,.407*sin(i*TAU/10),.407*cos(i*TAU/10),.031,.06,.06,soot,1,6,3)
  }
  let out=rear?.295:.34
  hoop(base,.293,base+.023,.269,rim)
  hoop(base+.023,.269,base+.023,.177,hub)
  hoop(base+.023,.177,out,.152,steel)
  hoop(out,.152,out+.011,.13,rim)
  hoop(out+.011,.13,out+.011,0,hub)
  if(high){
   hoop(base+.024,.267,base+.024,.258,bright)
   hoop(out+.012,.119,out+.012,.108,steel)
   for(let i=0;i<10;i++){
    let a=TAU*i/10+PI/10
    const fastener=(r,x,size)=>{
     let yy=r*sin(a),zz=r*cos(a)
     patch(6,2,(u,v)=>[x+v*size*1.57,yy+size*sin(TAU*u)*(v<1?1:.79),zz+size*cos(TAU*u)*(v<1?1:.79)],steel)
     patch(6,1,(u,v)=>[x+size*1.57,yy+size*v*.79*sin(TAU*u),zz+size*v*.79*cos(TAU*u)],alloy)
     oval(x,yy,zz,.011,size*1.38,size*1.38,soot,.68,7,3)
    }
    fastener(.216,base+.026,.027)
    if(rear)fastener(.093,out+.014,.014)
   }
  }
 }else{
  hoop(w*1.025,rr-.037,w*.39,rr-.055,steel)
  hoop(w*.39,rr-.055,w*.39,0,soot)
  if(!far){
   hoop(w*.43,.513,w*.43,.13,m(0x797572,.39,.62))
   hoop(w*.442,.504,w*.442,.492,steel)
   if(high){
    for(let r of [.302,.384,.411,.441,.478])hoop(.15,r-.004,.15,r+.004,m(0x545859,.49,.63))
    // The brake carrier remains attached to the upright when the rim spins.
    let carrier=m(style===1?0x83362f:0x505254,.381,.39,45)
    oval(.179,.037,-.425,.056,.178,.087,carrier,.55,12,6)
    for(let y of [-.079,.135])box(.216,y,-.387,.038,.055,.111,carrier)
    let a=PI/[7,5,5,10][style],q=x=>[x,(rr-.063)*sin(a),(rr-.063)*cos(a)]
    line(q(.219),q(.348),.012,rub,5)
    line(q(.333),q(.358),.014,trim,5)
   }
  }
  const cnt=[7,5,5,10][style]
  for(let i=0;i<cnt;i++)for(let s of style===1||style===2?[-1,1]:[0]){
   let a=i*TAU/cnt
   let spoke=(u,v,o)=>{
    let r=mix(.135,rr-.018,u)
    let split=s*mix(.018,style===2?.237:.173,u**1.28)
    let elbow=[.051,-.061,.046,-.013][style]*sin(u*PI)
    let arc=(style===3?.119:.179)*(1-.712*u+.138*u**7)
    let b=a+elbow+split+mix(-1,1,v)*arc
    return [w*mix(.778,1.01,u)+.028*sin(u*PI)+.009*sin(v*PI)+o,r*sin(b),r*cos(b)]
   }
   patch(high?4:1,high?2:1,(u,v)=>spoke(u,v,0),style===2&&s===-1?steel:alloy)
   if(!far)for(let k of [0,1])patch(high?4:1,1,(u,v)=>spoke(u,k,-.071*v),steel)
   if(high)for(let k of [0,1])patch(4,1,(u,v)=>spoke(u,k+.106*v*(1-k*2),.0027),bright)
  }
  hoop(w*.812,.21,w*.93,.15,alloy);hoop(w*.93,.15,w*.93,0,steel)
  if(high){
   hoop(w*.94,.082,w*.94,.065,bright)
   for(let j=0;j<5;j++){
    let y=.142*sin(j*TAU/5),z=.142*cos(j*TAU/5)
    oval(w*.91,y,z,.019,.032,.032,soot,.7,8,4)
    oval(w*.952,y,z,.015,.019,.019,alloy,.51,6,3)
   }
   hoop(w*.946,.063,w*.946,0,piano)
   hoop(w*.95,.043,w*.95,.039,bright)
   for(let side of [-1,1])line([.322,.015,side*.034],[.322,-.017,0],.006,alloy,4)
  }
 }
}
function arches(s,m0,Y,side,lip){
 const {f,r,R,bus}=m0,rr=R+(bus?.089:.055)
 const t=high?24:mid?13:8
 for(let c of [f,r]){
  let point=(u,v)=>{let a=u*PI,z=c+rr*cos(a),y=R+rr*sin(a);return side(s,z,y,v)}
  patch(t,1,(u,v)=>point(u,-.11*R-v*.72*R),soot)
  patch(t,1,(u,v)=>point(u,.007-.045*v),rub)
  if(!far){
   tube(t,u=>point(u,.003),lip===rub?.024:.011,lip,high?7:4)
   for(let j of [-1,1]){
    let z=c+rr*j
    line(side(s,z,Y),side(s,z,R),lip===rub?.022:.009,lip)
    quad(side(s,z,Y),side(s,z,R),side(s,z,R,-.6*R),side(s,z,Y,-.6*R),soot)
   }
  }
 }
}
function sideStrip(s,m0,Y,side,top,start,end,mat){
 const {f,r,R,bus}=m0,rr=R+(bus?.089:.055),steps=high?22:mid?12:7
 let z=[start],bottom=[Y]
 for(let c of [r,f]){
  if(c-rr>=end||c+rr<=start)continue
  let last=z[z.length-1],n=far?1:high?6:3
  for(let i=1;i<=n;i++){z.push(mix(last,c-rr,i/n));bottom.push(Y)}
  for(let j=0;j<=steps;j++){z.push(c-rr*cos(j*PI/steps));bottom.push(R+rr*sin(j*PI/steps))}
  z.push(c+rr);bottom.push(Y)
 }
 let last=z[z.length-1],n=far?1:high?4:2
 for(let i=1;i<=n;i++){z.push(mix(last,end,i/n));bottom.push(Y)}
 let layers=bus||far?[0,1]:high?[0,.053,.12,.31,.59,.745,.84,.89,.942,.986,1]:[0,.16,.72,.89,1]
 // Fixed upper-belt lines preserve reflections over the wheel arches.
 let first=geo[0].p.length
 patch(z.length-1,layers.length-1,(u,v)=>{
   let j=Math.round(u*(z.length-1)),k=Math.round(v*(layers.length-1)),U=top(z[j]),t=layers[k]
   let y=mix(bottom[j],U,t)
   if(!bus)y=max(mix(bottom[j],U,t*t*t),mix(Y,U,t))
   return side(s,z[j],y)
 },mat)
 if(!bus&&!far){
  // Coincident points along each arch return need the continuous skin normal.
  const pts=geo[0].p
  for(let j=first;j<pts.length;j++){
   let p=pts[j],z=p[2],y=p[1],d=.0016
   let dz=sub(side(s,z+d,y),side(s,z-d,y)),dy=sub(side(s,z,y+d),side(s,z,y-d))
   p.splice(3,3,...norm(cross(dz,dy)))
  }
 }
}

// Cabin occupants. Face coordinates are registered to the iris line of each portrait.
// Only the front of the head is projected. Temples, cheeks, ears and hair wrap the skull.
// Anchor every joint to the steering ring in the wheel's own plane.
// +X points to the driver's left. The bus has a separate column rake.
function driverArm41(x,y,z,s,bus,skin,cloth,trim0,loft){
 const cy=bus?.48:.9,sy=sqrt(1-cy*cy),r=bus?.224:.165,thick=bus?.021:.017
 const center=bus?[.674,1.268,5.024]:[x,y-.303,.523]
 const theta=bus?.18:.428
 const R=[s*cos(theta),sin(theta)*cy,-sin(theta)*sy]
 const T=[-s*sin(theta),cos(theta)*cy,-cos(theta)*sy]
 const N=[0,sy,cy],p=add(center,mul(R,r))
 const at=(u,t,w)=>add(add(add(p,mul(R,u)),mul(T,t)),mul(N,w))
 const shoulder=[x+s*.181,y-.214,z+.022]
 const elbow=[x+s*(bus?.238:.222),y-(bus?.503:.436),z+(bus?.159:.143)]
 const wrist=at(.019,-.03,-.066)
 const start=()=>geo[0].p.length
 const tag=(j,q)=>{for(;j<start();j++)geo[0].p[j][14]=(s>0?4:128)+q}
 const rows=[
  [add(shoulder,[-s*.058,.039,-.002]),.046,0],[shoulder,.069,0],
  [lerp(shoulder,elbow,.24),.064,0],[lerp(shoulder,elbow,.56),.061,0],
  [lerp(shoulder,elbow,.805),.067,5],[lerp(shoulder,elbow,.874),.061,15],
  [elbow,.059,25],[lerp(elbow,wrist,.15),.061,39],[lerp(elbow,wrist,.314),.059,50],
  [lerp(elbow,wrist,.585),.051,50],[lerp(elbow,wrist,.736),.053,50],
  [lerp(elbow,wrist,.821),.042,53],[lerp(elbow,wrist,.874),.038,56]]
 const sleeve=high?rows:[0,1,3,6,8,10,12].map(j=>rows[j])
 const n=high?12:6
 let begin=start()
 loft(sleeve.map(t=>t[0]),sleeve.map(t=>t[1]),cloth,n)
 for(let j=begin;j<start();j++){
  const i=Math.floor((j-begin)/(n+1)),a=(j-begin)%(n+1)*TAU/n,pt=geo[0].p[j]
  const shade=1-.22*sin(PI*i/(sleeve.length-1))*(.48+.4*cos(a*3+i*.82))-.14*(i===sleeve.length-2)
  for(let k=8;k<11;k++)pt[k]=Math.round(pt[k]*shade)
  pt[14]=(s>0?4:128)+sleeve[i][2]
 }
 if(high){
  begin=start()
  loft([.834,.859,.956,.969].map(t=>lerp(elbow,wrist,t)),[.038,.042,.04,.034],trim0,11)
  tag(begin,60)
 }
 begin=start()
 const palm=[lerp(elbow,wrist,.84),wrist,at(.022,-.014,-.041),at(.023,0,-.024),at(.026,0,-.006),at(.023,0,.008)]
 const widths=[.029,.031,.036,.04,.04,.035],depths=[.028,.024,.022,.017,.012,.009]
 patch(high?11:7,5,(u,v)=>{
  let j=Math.round(v*5),a=u*TAU
  return add(palm[j],add(mul(T,widths[j]*cos(a)),mul(R,depths[j]*sin(a))))
 },skin)
 for(let j=begin;j<start();j++){
   let row=Math.floor((j-begin)/(high?12:8))
   geo[0].p[j][14]=(s>0?4:128)+[58,78,96,100,100,100][row]
 }
 begin=start()
 const finger=m(0xb98871,.66,0,11),crease=m(0x936856,.82,0,11)
 if(high){
  // Index to little finger, eccentric knuckles, curled distal phalanx.
  for(let k=0;k<4;k++){
   const t=.029-.0185*k
   const width=[.0101,.0104,.0096,.0082][k]
   const nodes=[[-.66,.57],[0,1],[.48,.97],[1.07,.91],[1.61,.87],[2.18,.822],[2.76,.79],[3.08,.72],[3.34,.48],[3.45,.08]]
   const samples=bus?6:8
   const first=start()
   patch(samples,nodes.length-1,(u,v)=>{
    const [a0,w]=nodes[Math.round(v*(nodes.length-1))]
    const a=a0-(k===3?.32:k===0?.123:0)*v
    const rr=thick+width*(.86+w*sin(u*TAU))+.002*sin(a*2+.09*k)
    return at(rr*cos(a),t+width*w*cos(u*TAU)+.003*v,rr*sin(a))
   },finger)
   for(let j=first;j<start();j++){
    let pt=geo[0].p[j],u=pt[6],v=pt[7]
    const tone=.87+.12*sin(u*TAU)-.07*cos(v*PI*6)
    for(let h=8;h<11;h++)pt[h]=Math.round(pt[h]*tone)
   }
  }
  // The pad of the thumb rests on the inside face of the rim.
  loft([at(.014,.006,-.046),at(-.005,.021,-.038),at(-.02,.034,-.027),at(-.026,.047,-.012),at(-.025,.058,.003),at(-.023,.063,.008)],
     [.018,.017,.014,.012,.011,.003],skin,8)
  tube(5,u=>at(.032,.021-.048*u,-.027-.008*u),.0014,crease,4)
 }else{
  loft([at(.025,0,-.017),at(.022,0,.005),at(.006,0,.022),at(-.016,0,.016)],[.029,.035,.028,.023],finger,5)
 }
 tag(begin,100)
}
function wheel41(cx,cy,cz,bus){
 const a=bus?.48:.9,b=sqrt(1-a*a),r=bus?.224:.165
 const p=(x,y,h=0)=>[cx+x,cy+y*a+h*b,cz-y*b+h*a]
 let start=geo[0].p.length
 tube(high?40:18,u=>p(r*cos(u*TAU),r*sin(u*TAU)),bus?.021:.017,rub,high?9:5)
 oval(cx,cy,cz,bus?.112:.087,bus?.061:.054,.053,trim,.69,high?14:8,high?7:4)
 for(let s of [-1,1]){
  line(p(s*.048,0),p(s*r,-.005),bus?.023:.019,trim)
  if(high){
   line(p(s*.077,-.008,-.016),p(s*.123,-.011,-.015),.006,steel)
   for(let i=0;i<3;i++)line(p(s*(.085+.012*i),.009,-.018),p(s*(.085+.012*i),-.001,-.018),.004,rub,4)
  }
 }
 line(p(0,-.025),p(0,-r),.019,trim)
 for(let j=start;j<geo[0].p.length;j++)geo[0].p[j][14]=2
}

function occupant(x,y,z,bus=false,passenger=false,variant=0){
 if(far)return
 const mode=passenger?20+variant*4:10,girl=passenger&&(variant===0||variant===3),reading=passenger&&variant===3
 const face=m(0xffffff,.78,0,mode),skin=m(0xbd8e75,.81,0,mode+1),hair=m(passenger?[0x2d211e,0x705343,0x827b71,0x24201d][variant]:0x30251f,.69,0,mode+3)
 const clothes=m(passenger?[0x673038,0x424c38,0x4c505a,0x434958][variant]:0x344257,.79,0,mode+2),trim0=m(0x202127,.71,0,mode+2)
 const pants=m(variant===1?0x2e4052:0x292a31,.88,0,mode+2)
 const start=geo[0].p.length
 const profile=[[-.11,.013,.056,.034],[-.099,.038,.081,.008],[-.086,.052,.078,-.015],[-.065,.062,.082,-.022],[-.048,.067,.081,-.026],[-.036,.071,.079,-.027],[-.026,.073,.078,-.028],[-.015,.074,.077,-.027],[-.003,.074,.074,-.025],[.013,.075,.08,-.023],[.032,.076,.08,-.022],[.058,.076,.073,-.024],[.083,.067,.06,-.025],[.1,.049,.038,-.024],[.113,.013,-.002,-.019]]
 const n=high?(passenger?18:24):8,k=high?14:7,scale=girl?.942:1
 const row=v=>profile[Math.round(v*14)]
 patch(n,k,(u,v)=>{
  let [h,w,r,e]=row(v),a=(u-.5)*PI,dx=sin(a)*w*scale
  let nose=.023*Math.exp(-dx*dx*5100-(h+.035)**2*2190)+.011*Math.exp(-dx*dx*16400-(h+.006)**2*590)-.004*Math.exp(-((abs(dx)-.031)**2)*2200-h*h*6100)
  return [x+dx,y+h,z+e+(r-e)*pow(cos(a),.76)+nose]
 },face,(u,v,pt)=>[.5+(pt[0]-x)*5.46/scale,.501+(pt[1]-y)*4.16])
 patch(high?10:6,k,(u,v)=>{
  let [h,w,r,e]=row(v),a=(u-.5)*PI
  return [x-sin(a)*w*scale,y+h,z+e-.084*cos(a)*min(1,(.113-h)*22,(h+.11)*11.5)]
 },hair)
 // Irregular hairline, longer towards the nape and temples.
 patch(high?(passenger?23:34):10,high?8:4,(u,v)=>{
  let a=(u-.5)*TAU,c=cos(a),back=1-max(0,c)
  let bottom=.061-.101*back**1.3+.009*sin(3*a)-max(0,-c)*(girl?.061:.019)
  if(girl&&variant===0)bottom-=.089*back
  if(!passenger){
    // Fit the upper hairline to the temple and skull sections. The
    // original sphere cut into the forehead near the parting.
    const front=max(0,c)
    const temple=Math.exp(-((abs(a)-1.46)**2)*15)
    const lock=Math.exp(-((abs(a)-1.21)**2)*78)
    const edge=.061-.074*(1-front)**1.27-.052*max(-c,0)+.023*temple-.036*lock
            +(.006*sin(4*a-.21)+.0025*cos(16*a)+.0015*sin(31*a))
    const phi=v*PI*.5
    const h=edge+(.119-edge)*sin(phi)+.004*cos(3*a+v*3)*sin(PI*v)
    const rad=sqrt(max(.000001,1-((max(0,h-.029))/.0905)**2))
    const wave=1+.018*sin(13*a+3*v)+.011*sin(17*a-5*v)
    const fullness=1-.065*max(0,-h)/.085
    const rr=rad*wave*fullness
    return [x+.085*rr*sin(a)+.004*v,y+h,z-.019+(c>0?.108:.104)*c*rr]
  }
  let p=mix(Math.asin(max(-1,(bottom-.014)/.119)),1.56,v)
  let h=.014+.119*sin(p),radius=cos(p)**.81
  if(h<-.026&&girl)radius=max(.92,radius)
  let wave=radius+.019*sin(17*a+v*2.8)

  return [x+.082*scale*wave*sin(a),y+h+.006*cos(a)*v,z-.015+.105*c*wave]
 },hair)
 if(reading)oval(x,y+.059,z-.107,.057,.059,.049,hair,.88,11,6)
 for(let s of [-1,1]){
  if(high&&!passenger){
   // Helix and shallow bowl of the outer ear.
   let earStart=geo[0].p.length
   patch(12,6,(u,v)=>{
    let a=TAU*u,t=sin(a),r=[.001,.41,.63,.76,.86,.96,1][Math.round(v*6)]
    let relief=[.005,.007,.009,.013,.014,.01,-.003][Math.round(v*6)]
    return [x+s*(.071+relief+.004*r*t),y-.014+.031*r*t,z-.011+.016*r*cos(a)*(1+.112*t)-.004*t*r]
   },skin)
   for(let i=earStart;i<geo[0].p.length;i++){
     const p=geo[0].p[i]
     for(let j=8;j<=10;j++)p[j]=Math.round(p[j]*min(1,.66+.54*p[7]))
   }
  }else if(high)oval(x+s*.073*scale,y-.011,z-.013,.011,.029,.017,skin,.91,7,5)
  if(girl&&high)for(let q=0;q<3;q++)tube(5,u=>[x+s*(.065+.012*u+.007*sin(4*u)),y+.067-.151*u,z+.037-.026*u-q*.013],.006,hair,4)
  if(high&&passenger&&variant===1){
   tube(13,u=>[x+s*(.032+.032*cos(TAU*u)),y-.002+.019*sin(TAU*u),z+.087-.014*cos(TAU*u)],.0018,trim0,4)
   line([x+s*.064,y+.002,z+.073],[x+s*.077,y+.002,z-.014],.0017,trim0,4)
  }
 }
 if(!passenger){
  for(let i=start;i<geo[0].p.length;i++)geo[0].p[i][14]=1
 }
 if(!passenger&&high){
  for(let s of [-1,1])for(let j=0;j<(bus?2:6);j++){
   patch(4,1,(u,v)=>{
    const a=s*(1.045+.047*j+.085*v*(1-u)+.013*u)
    const h=.046-(.058+.017*sin(j*2.3))*u
    return [x+(.084-.007*u)*sin(a),y+h,z-.017+.108*cos(a)-.012*u]
   },hair)
  }
  for(let i=start;i<geo[0].p.length;i++)geo[0].p[i][14]=1
 }
 let yaw=passenger?[-.35,.36,-.14,-.29][variant]:-.034,pitch=passenger?[.025,.094,.097,.29][variant]:.024
 for(let pt of geo[0].p.slice(start))for(let i of [0,3]){
  let X=pt[i]-(i?0:x),Y=pt[i+1]-(i?0:y),Z=pt[i+2]-(i?0:z)
  let Z1=Y*sin(pitch)+Z*cos(pitch)
  pt[i]=(i?0:x+(.012*sin(yaw)))+X*cos(yaw)+Z1*sin(yaw)
  pt[i+1]=(i?0:y)+Y*cos(pitch)-Z*sin(pitch)
  pt[i+2]=(i?0:z+(reading?.055:.018))+Z1*cos(yaw)-X*sin(yaw)
 }
 // The torso leans slightly away from the backrest. A single ring loft makes jacket folds.
 const body=[[-.595,.086,.059],[-.54,.172,.119],[-.493,.178,.135],[-.456,.163,.131],[-.436,.172,.14],[-.37,.153,.115],[-.281,.176,.12],[-.225,.188,.116],[-.195,.176,.105],[-.166,.132,.085],[-.146,.073,.069]]
 if(!passenger){body[8]=[-.194,.199,.111];body[9]=[-.163,.166,.096];body[10]=[-.142,.067,.067]}
 patch(high?18:8,high?10:5,(u,v)=>{
  let [h,w,d]=body[Math.round(10*v)],a=u*TAU
  if(!passenger){
   w+=.004*sin(7*a+v*18)
   d+=.006*cos(13*a+v*21)
   h+=.008*sin(5*a)*sin(v*PI)-.028*v**5*abs(sin(a))
  }
  return [x+w*sin(a)*(girl?.916:1),y+h,z+.017+(reading?.048:.013)*v+d*cos(a)]
 },clothes)
 if(passenger)oval(x,y-.121,z+(reading?.029:.001),.053,.081,.055,skin,.9,9,4)
 else{
  const neckStart=geo[0].p.length
  patch(high?18:8,5,(u,v)=>{
   const [h,r,d]=[[-.199,.086,.023],[-.168,.071,.017],[-.146,.059,.014],[-.121,.054,.01],[-.099,.056,.001],[-.057,.058,-.008]][Math.round(v*5)]
   const a=u*TAU
   return [x+r*sin(a),y+h+.002*cos(3*a),z+d+r*(1.01+.037*sin(3*a))*cos(a)]
  },skin)
  for(let i=neckStart;i<geo[0].p.length;i++){
   let p=geo[0].p[i]
   for(let j=8;j<11;j++)p[j]=Math.round(p[j]*(.54+.33*sin(p[7]*PI)))
  }
  if(high){
   patch(22,4,(u,v)=>{
    const a=TAU*u,r=.069+.025*(1-v)+.004*sin(a*6+v*2)
    return [x+r*sin(a),y-.17+.049*v-.038*cos(a)-.005*sin(3*a),z+.022+r*cos(a)]
   },trim0)
   for(let s of [-1,1]){
    tube(9,u=>[x+s*(.065+.108*u),y-.155-.044*u,z+.073-.013*u],.005,trim0,4)
    tube(7,u=>[x+s*(.058-.049*u),y-.167-.061*u,z+.084+.072*u],.009,clothes,4)
   }
  }
 }
 if(high){
  if(passenger)tube(14,u=>[x+.077*sin(TAU*u),y-.15-.028*cos(TAU*u),z+(reading?.06:.025)+.075*cos(TAU*u)],.024,trim0,6)
  tube(8,u=>[x+.004*sin(TAU*u),y-.192-.333*u,z+(reading?.166:.149)+.018*sin(u*PI*3)],.003,trim0,4)
  box(x,y-.211,z+(reading?.173:.158),.009,.03,.006,m(0x878079,.27,.58,mode+2))
 }
 const hip=y-.553
 // Swept tapered sleeves, elongated knees and curled hands.
 function loft(points,radii,mat,n=high?10:6){
  const frames=points.map((a,j)=>{
   let d=norm(sub(points[min(j+1,points.length-1)],points[max(j-1,0)])),b=norm(cross(d,[1,0,0])),c=cross(b,d)
   return [a,mul(b,radii[j]),mul(c,radii[j])]
  })
  patch(n,points.length-1,(u,v)=>{let [a,b,c]=frames[Math.round(v*(frames.length-1))];return add(a,add(mul(b,sin(u*TAU)),mul(c,cos(u*TAU))))},mat)
 }
 for(let s of [-1,1]){
  if(passenger){
   let k=[x+s*.089,hip-.024,z+.307],foot=[x+s*.097,.758,z+.28]
   loft([[x+s*.081,hip,z-.05],[x+s*.085,hip,z+.127],k,add(k,[0,-.085,.018]),foot],[.092,.093,.082,.073,.054],pants)
   oval(...add(foot,[0,0,.053]),.066,.057,.125,trim0,.63,10,5)
  }
  if(!passenger){
    driverArm41(x,y,z,s,bus,skin,clothes,trim0,loft)
    continue
  }
  let a=[x+s*(girl?.154:.178),y-.221,z+.022],b=[x+s*(bus?.222:girl?.179:.201),y-.413,z+(passenger?.119:.16)]
  let c=passenger?[x+s*(reading?.039:.071)-(reading?.043:.0),y-(reading?.343:.444)-s*.016,z+(reading?.349:.255)]:[x+s*(bus?.195:.139),y-(bus?.285:.22),z+(bus?.428:.379)]
  let points=[add(a,[-s*.048,.045,0]),a,lerp(a,b,.47),lerp(a,b,.776),b,lerp(b,c,.226),lerp(b,c,.524),lerp(b,c,.696),lerp(b,c,.795),lerp(b,c,.827),lerp(b,c,.889)]
  let radii=[.043,.068,.061,.065,.062,.062,.051,.055,.049,.041,.037]
  let picks=high?[0,1,2,3,4,5,6,7,8,9,10]:[0,1,4,7,10]
  loft(picks.map(i=>points[i]),picks.map(i=>radii[i]),clothes)
  line(lerp(b,c,.843),c,.029,skin,7)
  oval(...c,.036,.042,.047,skin,.81,8,5)
  if(high){
   oval(...add(c,[-s*.021,.032,-.007]),.015,.023,.029,skin,.97,6,4)
   if(reading)for(let j=0;j<3;j++)oval(...add(c,[-s*.009,.011-j*.014,.034]),.026,.008,.014,skin,.92,6,4)
  }
 }
 if(reading){
  box(x-.048,y-.322,z+.343,.074,.151,.011,trim,-.36)
  box(x-.048,y-.319,z+.336,.069,.143,.004,m(0x49687d,.18,.22),-.36)
  oval(x-.074,y-.269,z+.327,.007,.007,.004,piano,.71,6,4)
 }
 if(passenger&&variant===0){
  let leather=m(0x553b2b,.49,.08)
  oval(x,y-.435,z+.183,.149,.092,.067,leather,.48,14,8)
  if(high)tube(13,u=>[x+.092*cos(PI*u),y-.363+.085*sin(PI*u),z+.188],.009,leather)
  box(x,y-.405,z+.252,.038,.023,.008,brass)
 }
}
// Alternative front clips and liftgates. Winding and each lamp's contact
// surface follow the bumper loft, including the undercut near the corners.
function coach17(id,sign,face,strip,insert,sideAt,G,Y,top,deck,shield,U,n){
 const dark=m(0x161a1f,.31,.56),matte=m(0x252528,.59,.08),lens=m(0x767f89,.128,.71),garnet=m(0x730f11,.206,.32)
 const satin=m(0xabacac,.32,.65),gunmetal=m(0x424247,.232,.76),white=m(0xd7d5c5,.22,.37),smoke=m(0x1a191d,.13,.39)
 const curve=(s,x,y,d)=>face(s*x,y,d)
 // Bands interpolate between authored contours, with a rolled edge.
 function border(s,points,u,v,d){
   let a=min(points.length-2,Math.floor(u*(points.length-1))),t=u*(points.length-1)-a
   let [x,h,l]=lerp(points[a],points[a+1],t)
   return curve(s,x,mix(l,h,v),d)
 }
 function band(s,p,d,c,u0=0,u1=1,v0=0,v1=1){
  let N=(p.length-1)*(high?5:mid?3:1)
  patch(N,high?4:2,(u,v)=>border(s,p,mix(u0,u1,u),mix(v0,v1,v),d),c)
 }
 function rr(s,x,y,w,h,d,c,k=.62){
  patch(high?24:mid?14:8,2,(u,v)=>{
   let a=u*TAU,q=t=>Math.sign(t)*pow(abs(t),k)
   return curve(s,x+q(cos(a))*w*v,y+q(sin(a))*h*v,d+.002*(1-v))
  },c)
 }
 const fronts=[
 [[.407,.819,.646],[.609,.849,.64],[.841,.892,.663],[.986,.895,.761]],
 [[.204,.768,.716],[.44,.791,.681],[.83,.885,.722],[.993,.906,.852]],
 [[.5,.85,.606],[.634,.873,.581],[.856,.883,.591],[.967,.82,.657]],
 [[.49,.734,.553],[.689,.853,.565],[.854,.938,.63],[.994,.916,.795]],
 [[.466,.846,.627],[.668,.87,.62],[.884,.861,.646],[.991,.854,.699]],
 [[.453,.819,.754],[.616,.82,.771],[.881,.869,.782],[.985,.935,.858]]
 ][id]
 const tails=[
 [[.431,.825,.603],[.572,.866,.599],[.859,.885,.63],[.986,.866,.663]],
 [[.013,.758,.715],[.506,.769,.72],[.794,.849,.656],[.991,.91,.792]],
 [[.586,.787,.687],[.729,.836,.666],[.844,.909,.521],[.991,.866,.562]],
 [[.578,.718,.483],[.749,.793,.469],[.902,.972,.492],[.992,.942,.746]],
 [[.664,.912,.522],[.817,.928,.481],[.944,.93,.502],[.994,.853,.635]],
 [[.25,.731,.641],[.648,.817,.666],[.76,.833,.552],[.991,.857,.704]]
 ][id]
 const grille=[
 [[0,.82,.626],[.29,.835,.636],[.433,.836,.689]],
 [[0,.751,.656],[.398,.796,.695],[.582,.827,.749]],
 [[0,.878,.543],[.387,.876,.548],[.531,.862,.607]],
 [[0,.677,.564],[.24,.717,.569],[.496,.722,.651]],
 [[0,.846,.57],[.39,.857,.588],[.477,.842,.65]],
 [[0,.818,.136],[.356,.813,.145],[.566,.787,.211],[.639,.777,.483]]
 ][id]
 const intake=[
 [[0,.428,.117],[.432,.422,.124],[.604,.406,.16]],
 [[0,.449,.094],[.436,.441,.114],[.716,.388,.131]],
 [[0,.353,.142],[.389,.353,.144],[.49,.336,.163]],
 [[0,.398,.107],[.389,.441,.149],[.557,.428,.302]],
 [[0,.342,.131],[.369,.337,.138],[.519,.31,.158]],
 [[0,.162,.089],[.469,.168,.096],[.68,.222,.118]]
 ][id]
 for(let s of [-1,1]){
  const p=sign>0?fronts:tails
  const ribbon=(lo,hi,d,c,a=.025,b=.977)=>band(s,p,d,c,a,b,lo,hi)
  const meridian=(u,v,d)=>border(s,p,u,v,d)
  if(sign>0){
   band(s,grille,.011,id===2?matte:dark)
   band(s,intake,.012,rub)
   if(!far){
    const louvre=(points,v,d,r,c)=>tube(high?13:7,u=>border(s,points,u,v,d),r,c,4)
    for(let i=0;i<5;i++)louvre(intake,.09+i*.19,.019,.0043,i===0?steel:dark)
    if(id===2){
     for(let j=0;j<4;j++){
      let x=.063+j*.128
      rr(s,x,.706,.051,.135,.023,steel,.35)
      rr(s,x,.707,.038,.116,.029,soot,.32)
      if(high)for(let v=0;v<6;v++)strip((x-.036)*s,(x+.036)*s,.625+.032*v,.632+.032*v,.033,dark)
     }
    }else if(id===5){
     for(let j=0;j<(high?11:6);j++){
      let x=j/(high?11:6)
      tube(10,v=>border(s,grille,x,.03+v*.926,.017),.007,gunmetal,4)
     }
     for(let i=0;i<5;i++)louvre(grille,.084+i*.179,.027,.012,i===4?satin:steel)
     tube(10,t=>border(s,grille,1,t,.02),.011,bright)
    }else{
     for(let i=0;i<(id===4?4:2);i++)louvre(grille,.186+i*(id===4?.208:.338),.021,.006,id===1?dark:steel)
    }
    louvre(grille,.985,.022,id===4?.019:.008,id===3?shell:id===2?dark:bright)
    if(id!==1)louvre(grille,.026,.023,.006,id===2?trim:alloy)
    // Fog lamp pockets and painted, contrasting bumper returns
    if(id===5||id===1){
     rr(s,.807,.471,.133,.215,.014,smoke,.32)
     if(id===5){
      for(let j=0;j<2;j++){
       let y=.536-.155*j
       rr(s,.801,y,.103,.069,.021,steel,.5)
       rr(s,.801,y,.089,.052,.025,head,.49)
       rr(s,.788,y,.047,.046,.031,j===0?beam:lens,1)
      }
     }else{
      for(let j=0;j<3;j++)tube(6,u=>curve(s,.69+.201*u,.317+j*.117+.055*u,.026),.009,gunmetal,4)
      tube(6,u=>curve(s,.883,.293+.343*u,.034),.006,beam)
     }
    }else{
     const x=id===2?.779:.765,y=id===2?.325:.284
     rr(s,x,y,.169,.108,.016,trim,.54)
     rr(s,x,y,.146,.084,.022,soot,.49)
     rr(s,x,y,.061,.073,.027,alloy,1)
     rr(s,x,y,.05,.062,.032,lens,1)
     rr(s,x,y,.034,.042,.038,head,1)
     if(high)for(let i=0;i<3;i++)strip((x-.129)*s,(x-.079)*s,y-.051+.042*i,y-.044+.042*i,.03,steel)
    }
   }
  }
  band(s,p,.013,piano)
  ribbon(.042,.952,.018,sign>0?lens:garnet)
  if(sign>0){
   if(id===1||id===5){
    ribbon(.217,.558,.024,beam)
    ribbon(.568,.763,.025,white)
    ribbon(.28,.77,.029,turn,.826,.942)
    if(id===1&&!far)for(let i=0;i<5;i++){
     let t=.197+.108*i
     ribbon(.149,.802,.038,piano,t,t+.088)
     ribbon(.37,.591,.047,beam,t+.009,t+.077)
    }
   }else{
    ribbon(.13,.87,.024,turn,.742,.93)
    ribbon(.147,.258,.025,id===3?beam:head,.086,.724)
    if(!far){
     let lamps=id===0?[[.532,.745,.094,.078],[.712,.761,.072,.077]]:id===2?[[.704,.727,.143,.146]]:id===3?[[.682,.705,.131,.137]]:[[.582,.744,.084,.091],[.775,.756,.086,.092]]
     for(let [x,y,w,h] of lamps){
      let power=id===0?.43:id===4?.65:1
      rr(s,x,y,w,h,.026,piano,power)
      rr(s,x,y,w*.94,h*.932,.029,bright,power)
      rr(s,x,y,w*.79,h*.792,.033,steel,power)
      rr(s,x,y,w*.607,h*.61,.036,head,power)
      rr(s,x,y,w*.363,h*.419,.04,beam,1)
      if(high){
       tube(17,t=>curve(s,x+w*.795*cos(t*PI),y+h*.781*sin(t*PI),.042),.0024,id===2?beam:satin,4)
       for(let q=0;q<10;q++){
        let a=TAU*q/10
        line(curve(s,x+w*.41*cos(a),y+h*.47*sin(a),.041),curve(s,x+w*.738*cos(a+.12),y+h*.684*sin(a+.12),.037),.002,alloy,3)
       }
      }
     }
    }
   }
  }else{
   if(id===1||id===5){
    ribbon(.65,.819,.024,edge,.001,.989)
    ribbon(.29,.487,.026,brake,.407,.93)
    ribbon(.17,.644,.023,turn,.83,.913)
    if(!far)for(let i=0;i<7;i++)ribbon(.242,.562,.03,tail,.45+.054*i,.461+.054*i)
   }else{
    ribbon(.087,.372,.024,brake)
    ribbon(.67,.936,.025,edge)
    ribbon(.401,.645,.025,id===4?turn:head,.054,.901)
    ribbon(.406,.645,.027,id===4?head:turn,.49,.927)
    if(id===2||id===3)ribbon(.127,.907,.037,brake,.819,.931)
    if(high)for(let i=0;i<21;i++)ribbon(.394,.652,.03,i%2?lens:garnet,.094+i*.034,.097+i*.034)
   }
   if(!far){
    rr(s,.76,.214,.125,.037,.012,tail,.6)
    rr(s,.76,.214,.102,.021,.017,garnet,.63)
   }
  }
  if(!far){
   // Continue the lamp around the outer corner. The passenger-side
   // indicators have the same optical stack as the driver's side.
   let depth=sign===1?[.07,.181,.111,.193,.097,.211][id]:[.173,.204,.14,.109,.086,.174][id]
   const point=(t,v,d)=>{
    let z=sign*(G-depth*t),y=meridian(1,v,0)[1]
    return sideAt(s,z,y+(sign===1?.02:-.024)*t,d)
   }
   patch(5,6,(u,v)=>{
    let q=lerp(meridian(.987,v,.022),point(0,v,.008),u)
    return add(q,[.006*s*sin(PI*u),0,.024*sign*sin(PI*u)])
   },sign===1?lens:tail)
   patch(7,3,(u,v)=>point(u,.5+(v-.5)*(1-u*u),.004),piano)
   patch(6,3,(u,v)=>point(u*.893,.5+.8*(v-.5)*(1-u*u),.008),sign===1?lens:garnet)
   patch(6,1,(u,v)=>point(u*.741,.5+(v-.37)*.257*(1-u*u),.011),sign===1?turn:brake)
   if(high){
    for(let v of [.033,.96])tube(18,t=>meridian(t,v,.022),.0029,trim,4)
    for(let x of [.316,.921]){insert(s*x,.463,.012,.014,.009,dark);insert(s*x,.463,.009,.011,.011,shell)}
   }
  }
 }
}


// A second body on each footprint. Keep the hub positions and swept
// envelope so replacement cars follow the same curves and stops.
const variant17=[
 // height, cowl, windscreen header, rear glass base and header, waist
 [1.451,1.037,.382,-1.564,-1.036,.862],
 [1.428,1.27,.219,-2.023,-.804,.923],
 [1.767,1.129,.591,-2.015,-1.765,1.033],
 [1.601,1.306,.334,-1.738,-1.531,.824],
 [1.644,1.03,.435,-1.953,-1.697,.888],
 [1.695,1.187,.289,-2.081,-1.227,1.084]
]
function car(M,alt=false){
 if(alt){
   const [H,A,B,D,E,U]=variant17[M.id]
   M={...M,H,A,B,D,E,U}
 }
 const {L,W,H,R,f,r,A,B,E,U,id}=M,wide=W*.5,F=L*.5,G=F-.225,D=max(M.D,-G+.058),Y=id===2||id===5?.225:.172
 const tall=id>=2,suv=id===2||id===5,fast=id===1,boxy=id===4, lip=suv?rub:shell
 const top=z=>U-(alt?[.018,.048,.013,.052,.019,.037][id]:.033)*z-(alt?[.073,.126,.044,.173,.057,.089][id]:[.094,.143,.074,.167,.102,.057][id])*max(0,(z-A)/(G-A))**2-.047*max(0,(D-z)/(D+G))**2
 const flare=z=>max(0,1-(min(abs(z-r),abs(z-f))/.664)**2)
 const width=(z,y)=>{
  let t=(y-Y)/(top(z)-Y),b=min(1,abs(z/G)),shoulder=(alt?.019:.013)*Math.exp(-((t-(alt?.764:.839))**2)*318)
  return wide-(alt?.022:.026)*b*b-(alt?[.034,.067,.026,.072,.031,.065][id]:.049)*b**8-.057*(1-t)**4-.057*t**7+.016*sin(t*PI*2)-.011*sin(t*PI)+shoulder+.019*flare(z)*(1-t*t)
 }
 const side=(s,z,y,d=0)=>[s*(width(z,y)+d),y,z]
 const cap=(s,u,v,d=0)=>{
  let t=2*u-1,Z=s*G,cy=top(Z),y=mix(Y,cy,v),crown=(1-t*t)*.046*v
  let shoulder=Math.exp(-((v-.791)**2)*94),chin=Math.exp(-((v-.313)**2)*104)
  let scoop=s<0?.042*Math.exp(-((v-.547)**2)*108)*max(0,1-abs(t/.59)**4):.019*Math.exp(-((v-.426)**2)*54)
  let overhang=.209-(s<0?.091:.086)*v**8-.089*(1-v)**5+.017*shoulder+.015*chin-scoop
  return [width(Z,y)*t,y+crown,Z+s*(d+overhang*sqrt(max(0,1-Math.abs(t)**(alt?[4.5,2.7,5.34,2.79,4.83,3.17][id]:3.32))))]
 }
 let roofX=wide*(alt?[.783,.709,.83,.774,.829,.751][id]:boxy?.801:suv?.788:.746)
 const roof=(s,u,v)=>[roofX*s*(.945+.055*sin(v*PI))*u,H-(alt&&id!==1?.042:.067)*u*u-.011*u**8-(alt?(id===1?.086:.059):.085)*(2*v-1)**2,mix(E,B,v)]
 const deck=(s,u,v)=>{
  let q=2*u-1,z=mix(s<0?D:A,s*G,v)
  let x=width(z,top(z))*q,y=top(z)+(.046+.041*(1-v))*(1-q*q)+(.019*Math.exp(-((abs(q)-.713)**2)*82)-.011*Math.exp(-((abs(q)-.551)**2)*86))*sin(PI*v)
  return lerp([x,y,z],cap(s,u,1),v**8)
 }
 function shield(s,u,v){
  let q=2*u-1,p=lerp(deck(s,u,0),roof(1,q,s<0?0:1),v)
  p[1]+=(s===1?.036:.023)*sin(v*PI)
  p[2]+=s*(.037+.089*(1-q*q))*sin(v*PI)
  return p
 }
 const windowAt=(s,u,v,h=0)=>{
  let x=lerp(shield(-1,s>0?1:0,v),shield(1,s>0?1:0,v),u)
  let z=mix(D,A,u)
  x[0]+=s*((width(z,top(z))-mix(width(D,top(D)),width(A,top(A)),u))*(1-v)+h+(.044*v+.032*sin(v*PI))*sin(u*PI))
  x[1]+=sin(u*PI)*v*.085
  return x
 }
 let n=high?26:mid?12:6, k=high?11:mid?5:3
 patch(n,k,(u,v)=>roof(1,2*u-1,v),shell)
 box(0,.293,0,W*.779,.236,L*.828,soot)
 box(0,.476,0,W*.87,.292,L*.408,soot)
 for(let s of [-1,1]){
  sideStrip(s,M,Y,side,top,-G,G,shell);arches(s,M,Y,side,lip)
  let cornerStart=geo[0].p.length
  patch(2*n,high?20:mid?8:4,(u,v)=>cap(s,u+.069*sin(TAU*(u-.5)),v),shell)
  if(!far){
   // Share the wing tangent at both ends of the bumper. The cap is wound
   // toward +Z on both ends, so its rear face needs the opposite outward sign.
   let samples=geo[0].p
   for(let j=cornerStart;j<samples.length;j++){
    let pt=samples[j],u=pt[6],sgn=u<.5?-1:1,y=pt[1],z=s*G,d=.0016
    let w=max(0,1-min(u,1-u)*n*1.41)
    if(w<=0)continue
    let dz=sub(side(sgn,z+d,y),side(sgn,z-d,y)),dy=sub(side(sgn,z,y+d),side(sgn,z,y-d))
    let n0=mul(norm(cross(dz,dy)),-s*sgn)
    pt.splice(3,3,...norm(lerp(pt.slice(3,6),n0,w)))
   }
  }
  patch(n,k,(u,v)=>deck(s,u,v),shell)
  patch(n,k,(u,v)=>shield(s,u,v),glazing)
  patch(n,k,(u,v)=>windowAt(s,u,v),glazing)
  // Integrated A/C pillars, window surrounds, chrome drip mouldings.
  patch(k,2,(v,u)=>windowAt(s,.953+.047*u-.013*v,v,.004),shell)
  patch(k,2,(v,u)=>windowAt(s,u*((tall?.091:.125)+(tall?.031:.071)*v),v,.004),shell)
  for(let u of [.487,...(tall?[.215]:[])]){
   let dz=(u===.487?.112:.059),b=u===.487?-.204:D+(A-D)*u
   patch(k,1,(v,t)=>{
    let i=mix(D,E,v),j=mix(A,B,v)
    return windowAt(s,(b-i+.087*(u===.487?-1:1)*v+(t-.5)*dz)/(j-i),v,.009)
   },piano)
  }
  tube(n,u=>windowAt(s,u,1),.027,shell)
  for(let u of [0,1]){
   tube(k,v=>shield(s,u,v),s>0?.027:.039,shell)
   if(!far){
    tube(k,v=>shield(s,u===0?.025:.975,v),.013,piano)
    tube(k,v=>shield(s,u===0?.035:.965,v),.005,trim)
   }
  }
  tube(n,u=>shield(s,u,0),.015,rub)
  tube(n,u=>shield(s,u,1),.014,piano)
  tube(n,u=>windowAt(s,u,0),.017,piano)
  if(!far){
   tube(n,u=>windowAt(s,u,.951),.015,rub)
   tube(n,u=>windowAt(s,u,0,.014),.008,fast||suv?bright:steel)
   tube(k,v=>windowAt(s,.949-.014*v,v,.006),.012,rub)
   tube(k,v=>windowAt(s,(tall?.091:.125)+(tall?.031:.071)*v,v,.009),.012,piano)
   if(tall&&id!==3&&!(alt&&id===5)){
    tube(n,t=>add(roof(s,.934,.047+.881*t),[0,.052*sin(t*PI)**.5,0]),.027,steel)
    tube(n,t=>add(roof(s,.934,.047+.881*t),[0,.067*sin(t*PI)**.5,0]),.014,alloy)
   }
   // Curved pressed shoulder and seams.
   for(let j of [0,1,2]){
    let z0=[max(r+.46,D+.36),-.203,A-.203][j]
    tube(k,v=>{let z=z0-(j===0?.466:.056)*v*v,y=mix(Y+.084,top(z),v);return side(s,z,y,.004)},.0035,trim)
   }
   tube(n,t=>{let z=mix(r+.469,f-.462,t);return side(s,z,Y+.084,.002)},.006,rub)
   tube(n,t=>{let z=mix(r+.41,f-.41,t);return side(s,z,Y+.051,.003)},.029,suv?rub:shell)
   if(suv)tube(n,t=>{let z=mix(r+.47,f-.47,t);return side(s,z,Y+.065,.032)},.009,alloy)
   if(high){
    if(s===(id===3?1:-1)){
     let z0=r-.11,h=top(z0)-.138
     let flap=t=>{let a=TAU*t,f=x=>Math.sign(x)*abs(x)**(suv?.575:.85)
      return side(s,z0+.087*f(cos(a)),h+.072*f(sin(a)),.002)}
     tube(19,flap,.0031,trim,4)
     let z=z0-.072
     line(side(s,z,h-.012,.003),side(s,z,h+.012,.003),.0036,steel,4)
    }
    tube(12,t=>{let z=mix(r+.449,f-.447,t);return side(s,z,Y+.019,.007)},.009,suv?trim:steel,4)
    for(let sign of [-1,1]){
     let z0=sign<0?-G:G,tip=sign<0?r-.413:f+.419
     let h=sign===1?.602:.442
     let point=t=>{let z=mix(z0,tip,t);return side(s,z,mix(Y,top(z),h-.049*t),.0038)}
     tube(7,point,.0033,trim,4)
     if(suv)patch(8,2,(u,v)=>{
      let z=mix(z0,tip,u),y=mix(Y,top(z),.004+.131*v)
      return side(s,z,y,.008)
     },rub)
    }
   }
   for(let j=0;j<2;j++){
    let z=j?-.035:max(r+.236,D+.599),y=top(z)-.118
    oval(...side(s,z,y,.001),.011,.041,.106,trim)
    oval(...side(s,z,y+.013,.013),.023,.022,.109,fast||id===5?bright:shell,.64)
    if(high){
      oval(...side(s,z+.074,y+.014,.034),.004,.007,.007,trim,1,7,4)
      tube(6,t=>side(s,z-.084+.169*t,y+.001,.03+.006*sin(t*PI)),.0027,fast?steel:trim,4)
    }
   }
   for(let u of [.125,.875])tube(k,v=>add(deck(s,u,v),[0,.003,0]),.004,rub)
   for(let j of [0,1]){
    let a=j?.41:.065,b=j?.913:.565
    if(s<0&&(!tall||j))continue
    tube(10,u=>add(shield(s,mix(a,b,u),.082+.024*sin(u*PI)),[0,.012,.012*s]),.009,trim)
    line(add(shield(s,b,.025),[0,.012,.015*s]),add(shield(s,(a+b)/2,.094),[0,.025,.026*s]),.011,rub)
   }
  }
  if(alt&&!far){
   // Fold above the sill, rubber trim strips, black arch spats
   if(id===0||id===4||id===2){
    let lo=r+.44,hi=f-.441,c=id===4||id===2?rub:enamel
    patch(n,2,(u,v)=>{
      let z=mix(lo,hi,u),y=Y+(top(z)-Y)*((id===2?.19:.349)+v*(id===2?.112:.057))
      return side(s,z,y,.011+.007*sin(v*PI))
    },c)
    tube(n,t=>{
      let z=mix(lo,hi,t)
      return side(s,z,Y+(top(z)-Y)*(id===2?.309:.405),.012)
    },.0046,id===2?steel:bright,4)
   }
   if(id===2||id===5)for(let z0 of [f,r]){
    patch(high?24:12,2,(u,v)=>{
     let a=PI*u,w=R+.057+.039*v
     return side(s,z0+cos(a)*w,R+sin(a)*w,.008+.012*(1-v))
    },trim)
   }
   if(id===4)for(let z of [.23,.762]){
    const crossPoint=t=>add(roof(1,t,z),[0,.086,0])
    line(crossPoint(-.953),crossPoint(.953),.022,steel,6)
    box(...crossPoint(s*.934),.084,.068,.077,trim)
   }
   if(id===2||id===4||id===3){
    const wall=(u,v)=>windowAt(s,u,v,.013)
    patch(k,1,(v,u)=>wall(.005+u*(id===3?.107:.074),v),id===2?trim:shell)
   }
  }
  // Teardrop mirror, reflective insert and repeater.
  let [mx,my,mz]=windowAt(s,.862,.092)
  line([mx,my,mz],[s*(wide+.09),my+.023,mz-.064],.045,rub)
  oval(s*(wide+.067),my+.057,mz-.041,.132,.072,.086,piano,.75,high?18:8,high?9:5)
  oval(s*(wide+.068),my+.072,mz-.025,.132,.065,.079,shell,.81,high?18:8,high?9:5)
  if(!far){
   oval(s*(wide+.071),my+.059,mz-.117,.11,.055,.014,reflect,.76)
   oval(s*(wide+.171),my+.062,mz+.003,.026,.008,.043,turn)
  }
  // Headlamp/tail assemblies with swept facets and concentric optics.
  let up=s>0?[.771,.751,.799,.709,.742,.773][id]:[.758,.749,.735,.682,.741,.706][id]
  const sideFn=side
  const face=(x,v,d)=>cap(s,.5+.5*x,v,d)
  const strip=(x1,x2,y1,y2,d,mat)=>patch(high?12:mid?6:3,1,(u,v)=>face(mix(x1,x2,u),mix(y1,y2,v),d),mat)
  const insert=(x,y,rx,ry,d,mat)=>patch(high?19:8,1,(u,v)=>face(x+cos(u*TAU)*rx*(.001+.999*v),y+sin(u*TAU)*ry*(.001+.999*v),d),mat)
  if(alt)coach17(id,s,face,strip,insert,sideFn,G,Y,top,deck,shield,U,n)
  else{
  for(let side of [-1,1]){
   const lens=(u,v,d)=>{
    let a=s>0?[.491,.354,.511,.421,.419,.493][id]:[.529,.268,.373,.599,.647,.192][id]
     let inner=pow(2*v-1,4),xx=mix(a+.039*inner,.994-.019*inner,u)
     let mid=s>0?up+[.139,.092,.077,.153,.103,.081][id]*u-.024*u*u:up+[.11,.038,.092,.143,.128,.066][id]*u+.023*u**3
     let range=s>0?[.231,.196,.166,.29,.237,.174][id]:[.228,.121,.226,.354,.29,.14][id]
     let ratio=s>0?.701+.327*sin(u*PI)-.085*u:mix([.561,.664,.35,.74,.78,.514][id],1,sin(u*1.963))
     let y=mid+(v-.5)*range*ratio
     return face(side*xx,y,d)
   }
   const applique=(a,b,l,h,d,c)=>patch((b-a)<.07?1:high?12:mid?7:4,(b-a)<.07?3:2,(u,v)=>lens(mix(a,b,u),mix(l,h,v),d),c)
   // Wrap the lens ends onto the painted wing.
   if(!far){
    let depth=(s<0?[.149,.115,.184,.128,.132,.126]:[.115,.135,.196,.128,.114,.144])[id]
    let rim=(u,v,d)=>{
     let z=s*(G-u*depth)
     let y=lens(1,v,.0)[1]+u*(s<0?.012:-.019)
     return sideFn(side,z,y,d)
    }
    let color=s<0?tail:steel
    patch(6,4,(u,v)=>rim(u,.5+(v-.5)*(1-u**2)*.891,.002),piano)
    patch(6,3,(u,v)=>rim(.912*u,.5+(v-.5)*(1-u**2)*.702,.005),color)
    patch(5,1,(u,v)=>rim(.793*u,.503+(.1+.133*v)*(1-u**2),.008),s<0?brake:head)
    patch(5,1,(u,v)=>rim(.709*u,.413-(.137-.099*v)*(1-u**2),.008),s<0?edge:turn)
    patch(2,5,(u,v)=>lerp(lens(.989,.078+.844*v,.017),rim(0,.128+.744*v,.004),u),color)
   }
   applique(0,1,0,1,.012,piano)
   applique(.017,.989,.045,.951,.019,s>0?steel:tail)
   if(s>0){
    applique(.055,.965,.481,.845,.024,head)
    applique(.11,.734,.203,.397,.024,steel)
    applique(.739,.969,.108,.457,.031,turn)
   }else{
    // Independent light pipes, smoked surrounds, reversing optic and segmented indicator.
    let cut=id===3||boxy?.327:.418
    applique(.046,.94,.693,.89,.026,brake)
    applique(.066,.921,.113,.239,.027,edge)
    applique(.823,.934,.207,.762,.027,brake)
    applique(.101,cut,.301,.577,.024,alloy)
    applique(cut+.028,.793,.301,.544,.028,steel)
    if(!far){
     tube(12,t=>lens(.075+.829*t,.797,.029),.004,edge,4)
     for(let h=0;h<9;h++){
      let b=mix(cut+.045,.765,h/9)
      applique(b,b+.022,.34,.52,.032,turn)
     }
    }
    if(high){
     tube(12,t=>lens(.091+.77*t,.638,.027),.0025,bright,4)
     tube(12,t=>lens(.085+.784*t,.167,.032),.0032,brake,4)
     for(let h=1;h<=9;h++){
      let b=mix(.101,cut,h/10)
      applique(b,b+.006,.326,.569,.029,head)
     }
    }
   }
   if(s>0){
    applique(.051,.899,.082,.185,.033,beam)
    if(!far){
     for(let a of (fast||id===5?[.18,.375,.561]:[.239,.566])){
      let disc=(w,h,d,c)=>patch(high?22:10,1,(u,v)=>lens(a+w*cos(u*TAU)*(.002+.998*v),.542+h*sin(u*TAU)*(.002+.998*v),d+.002*(1-v)),c)
      let rx=fast||id===5?.083:.119
      disc(rx*1.22,.342,.026,piano)
      disc(rx,.298,.029,bright)
      disc(rx*.87,.265,.031,steel)
      disc(rx*.68,.216,.034,head)
      disc(rx*.47,.161,.037,beam)
      if(high){
       // Projector glass and jewel-like scallops around the polished bezel.
       patch(18,3,(u,v)=>{
        let w=.467*v
        return lens(a+rx*w*cos(u*TAU),.542+.339*w*sin(u*TAU),.0374+.008*(1-v*v))
       },beam)
       tube(10,t=>lens(a+rx*.352*cos(.25+2.15*t),.562+.099*sin(.25+2.15*t),.044),.0017,bright,4)
       for(let i=0;i<12;i++)patch(1,1,(u,v)=>{
        let t=(i+u*.63)*TAU/12
        return lens(a+rx*(.527+.267*v)*cos(t),.542+(.165+.081*v)*sin(t),.036-.002*v)
       },i%2?alloy:head)
      }
     }
     if(high)for(let j=0;j<14;j++)applique(.769+.014*j,.773+.014*j,.119,.358,.034,alloy)
     const vent=(u,v,d)=>face(side*(mix(.618,.881,u)-.041*(1-v)**2+.016*(2*v-1)**2*(1-2*u)),.202+.182*v+.031*u,d)
     patch(8,5,(u,v)=>vent(u,v,.012),rub)
     patch(8,2,(u,v)=>vent(.042+.916*u,.134+.768*v,.019),piano)
     for(let j=0;j<3;j++)tube(8,t=>vent(.067+.869*t,.211+.246*j,.024),.005,steel,4)
     if(fast||suv)tube(8,t=>vent(.051+.902*t,.767,.032),.008,alloy)
     else{
      insert(.72*side,.301,.066,.071,.028,rub)
      insert(.72*side,.301,.049,.056,.033,bright)
      insert(.72*side,.301,.038,.045,.039,head)
     }
    }
   }else{
    strip(side*.694,side*.875,.227,.296,.012,piano);strip(side*.712,side*.866,.243,.283,.018,tail)
    if(high)tube(9,t=>lens(.079,.189+.65*t,.026),.004,brake,4)
    if(fast||id===5){strip(0,.284*side,.692,.768,.019,tail);strip(0,.273*side,.739,.752,.028,edge)}
    if(tall&&id!==3)strip(.59*side,.906*side,.123,.179,.012,piano)
   }
  }
  if(s>0){
   const grille=(u,v,d)=>{
     let xx=u*2-1
     let w=mix([.534,.514,.481,.492,.55,.439][id],[.476,.361,.516,.389,.424,.496][id],v)
     if(id===3||id===0)w-=.088*Math.exp(-((v-.541)**2)*22)
     if(suv)w-=.052*(2*v-1)**6
     return face(xx*w,mix(suv?.163:.125,suv?.869:.817,v)-.053*abs(xx)**4,d)
    }
   patch(n,8,(u,v)=>grille(u,v,.012),rub)
   for(let v of [0,1])tube(n,u=>grille(u,v,.019),fast?.016:.009,alloy)
   if(!far){
    for(let u of [0,1])tube(11,v=>grille(u,v,.022),.011,alloy)
    let cnt=[7,10,5,6,9,8][id]
    for(let i=1;i<cnt;i++){
     let t=i/cnt
     if((id===3||id===0||id===4)&&t>.211&&t<.6)continue
     tube(n,u=>grille(u,t,.022),id===2?.012:.006,id===2||id===3||id===1?alloy:steel,4)
    }
    if(high){
     let count=id===5?17:25
     for(let j=1;j<count;j++)tube(8,v=>grille(j/count,v,.021),id===5?.008:.004,id===5?bright:trim,4)
    }
    if(id===3||id===0||id===4){
     patch(n,5,(u,v)=>grille(u,.232+.333*v,.032),shell)
     tube(n,u=>grille(u,.566,.034),.007,alloy)
     tube(n,u=>grille(u,.221,.034),.004,steel)
    }
   }
  }
  }
  // Densify the return of the fascia and raise the strip along the local normal.
  // A purely longitudinal offset would bury the very ends in the side panels.
  const returnFace=(t,v,d)=>{
   let w=t**6,p=face(t,v,d*(1-w))
   p[0]+=t*d*w
   return p
  }
  if(far)strip(-.974,.974,.004,suv?.135:.071,.015,rub)
  else patch(n,2,(u,v)=>returnFace(sin((u-.5)*PI),mix(.004,suv?.135:.071,v),suv?.008:.012),rub)
  if(!far){
   let cut=suv?.127:.07
   tube(n,t=>face((t-.5)*1.915,cut+.017*sin(t*PI),.016),.008,steel)
   for(let j of [-1,1]){
    if(s>0)tube(12,u=>{
     let t=1-(1-u)**2
     return returnFace(j*(.536+.464*t),.532-.003*t+.073*t*t,.0038)
    },.0033,trim,4)
    if(s>0)tube(9,t=>face(j*(.585+.327*t),.158+.054*t**2,.018),.008,id===1||id===5?alloy:trim)
   }
  }
  if(s<0){
   if(!far){
    const bar=(u,v,d)=>face((u-.5)*mix(.867,1.045,v),.628+v*.044+.028*sin(u*PI),d)
    patch(n,2,(u,v)=>bar(u,v,.013),id===3?steel:piano)
    tube(n,t=>bar(t,.77,.019),.005,id===1||id===4?bright:shell)
    for(let i of [-1,1])oval(...face(.223*i,.631,.017),.027,.011,.008,head)
    oval(...face(.073,.638,.018),.024,.013,.01,rub)
   }
   tube(n,t=>{
    let x=sin((t-.5)*PI)
    return returnFace(x,.389+.053*x*x,.0038)
   },.0033,trim,4)
   tube(n,t=>face((t-.5)*1.928,.153+.024*(2*t-1)**2,.011),.007,suv?alloy:steel)
   for(let j of [-1,1]){
    tube(k,t=>face(j*(.555+.17*t+.038*sin(PI*t)),.408+.587*t,.007),.0036,trim)
    if(high&&id!==3)for(let c of [.353,.764]){insert(c*j,.317,.014,.017,.008,trim);insert(c*j,.317,.01,.014,.011,shell)}
   }
   if(suv||fast){
    strip(-.68,.68,.028,.175,.016,rub)
    for(let j=0;j<7;j++)strip(-.488+j*.161,-.482+j*.161,.056,.151,.019,steel)
   }
   if(!far)for(let side of suv?[-1,1]:[-1]){
    let [x,y,z]=face(.67*side,.094,.025)
    oval(x,y,z,.105,.044,.041,alloy,.78)
    oval(x,y,z-.015,.089,.036,.041,soot,.78)
   }
  }
  // Recessed plate holder and stamped registration. Upright both directions.
  let [x,y,z]=face(0,s>0?(alt?(id===3?.375:id===5?.408:.469):.419):.53,s>0?.051:.029)
  box(0,y,z,.551,.136,.041,rub)
  patch(1,1,(u,v)=>[(u-.5)*.52*s,y+(v-.5)*.112,z+s*.024],reg)
  let pos=face(0,s>0?(alt?[.72,.736,.72,.622,.714,.669][id]:.7):.806,.037)
  if(alt){
   let [a,b,c]=pos
   if(id===2||id===4){
    let w=id===2?.153:.11
    box(a,b,c,w,.049,.013,steel)
    box(a,b,c+.007*s,w*.946,.036,.008,piano)
    if(!far)for(let j=-2;j<=2;j++)box(a+w*j*.163,b,c+.013*s,.011,.016,.004,bright,0,0,-.32)
   }else{
    oval(...pos,.049,.039,.012,id===3?alloy:bright,.72)
    oval(a,b,c+.008*s,.043,.033,.009,id===1?steel:piano,.75)
    if(!far)for(let j of [-1,1])line([a+.032*j,b-.018,c+.019*s],[a,b+.021,c+.019*s],.005,bright)
   }
   if(!far&&s<0)for(let j=0;j<5;j++){
    let pt=face(.403+j*.03,.561,.013)
    box(...pt,.016,.015,.006,alloy,0,-.08)
   }
  }else{
  oval(...pos,.064,.036,.016,bright)
  oval(...add(pos,[0,0,.006*s]),.052,.028,.013,piano)
  if(!far){
   if(s===-1) {
    // Irregularly spaced stamped trim badges.
    for(let side of [-1,1])for(let j=0;j<(side>0?4:3);j++){
     const [a,b,c]=face(side*(.433-.037*j),.552,.011)
     box(a,b,c,.019,.018,.006,bright,0,-side*.14)
     box(a,b,c-.004,.013,.007,.003,steel,0,-side*.14)
    }
   }
   let [a,b,c]=pos
   for(let j of [-1,1])line([a+j*.052,b+.014,c+s*.022],[0,b-.016,c+s*.024],.008,alloy)
  }
  }
 }
 if(tall){
   patch(n,5,(u,v)=>{
    let p=shield(-1,u,.991)
    return [p[0]*(1-.042*v),p[1]+.037+.014*sin(v*PI)-.028*v,p[2]-.178*v]
   },shell)
   tube(n,t=>add(shield(-1,t,.991),[0,.003,-.172]),.012,piano)
   tube(10,t=>add(shield(-1,.331+t*.338,.991),[0,-.001,-.177]),.012,brake)
  }else{
   tube(10,t=>add(shield(-1,.377+t*.246,.119),[0,0,.024]),.019,brake)
  }
 if(far)return
 // The wheel position matches the palm centres of the driving rig. 
 // Driver height varies with the available headroom and seat rails.
 const handX17=id===3?-.394:.395
 const eye17=min(H-.257-(id===1?.02:0),U+(suv?.331:tall?.309:.279))
 const mount17=eye17-.303
 const column17=.523
 occupant(handX17,eye17,.105)
 wheel41(handX17,mount17,column17,false)
 if(high){
  const side=handX17<0?-1:1
  const beltPoint=(u,v)=>[handX17+side*(mix(.126,-.148,u)+.039*v),eye17-.151-u*.387+.022*v,.214+.063*sin(PI*u)**.81-.008*u]
  patch(19,1,beltPoint,m(0x26282c,.82,.06,12))
  tube(8,u=>beltPoint(u,.09),.0013,m(0x80756b,.71,0,12),3)
  patch(9,1,(u,v)=>lerp(beltPoint(0,v),[handX17+side*(.276+.039*v),eye17-.086,-.097],u),m(0x211f22,.63,0,12))
  const c=[handX17,mount17,column17]
  for(let i of [-1,1]){

   line(add(c,[i*.113,-.009,.064]),add(c,[i*.181,.025,.064]),.009,rub)
  }

  line(c,[handX17,U-.067,A-.282],.044,rub)
  // Quilted head restraints and sides of the roof liner.
  patch(16,7,(u,v)=>add(roof(1,u*1.98-.99,.024+.951*v),[0,-.032,0]),felt)
  for(let sign of [-1,1]){
   let head=roof(sign,.504,.879)
   box(head[0],head[1]-.055,head[2],.346,.033,.143,trim,-.127)
   tube(14,t=>add(windowAt(sign,t,.975),[-sign*.021,-.017,0]),.026,rub)
   let inner=(u,v)=>add(windowAt(sign,.037+.914*u,.006),[-sign*(.033+.046*v),-.011-.243*v,0])
   patch(16,3,inner,felt)
   tube(13,t=>inner(t,.054),.006,steel)
  }
 }


 let y0=U-.097
 box(0,y0,-.08,W*.811,.097,1.856,soot)
 oval(0,U-.048,A-.321,wide*.888,.115,.338,trim,.53)
 oval(id===3?-.389:.389,U+.019,A-.461,.248,.127,.169,rub,.71)
 box(0,U-.116,D+.215,W*.845,.184,.483,trim)
 for(let s of [-1,1])for(let j of [0,1]){
  let x=s*wide*.443,z=j?D+.459:-.117,h=U+(tall?.14:.117)
  oval(x,h-.241,z,.232,.294,.093,j?felt:seat,.5)
  oval(x,h+.03,z-.017,.139,.107,.081,j?seat:trim,.67)
  if(high){
   oval(x,h-.226,z+.074,.195,.211,.081,felt,.54)
   for(let a of [-1,1])line([x+a*.072,h-.083,z-.025],[x+a*.072,h,z-.025],.009,steel)
  }
 }
 if(high){
  let x=id===3?-.389:.389

  box(0,U+.051,A-.432,.228,.109,.027,piano)
  box(0,U+.051,A-.448,.212,.096,.005,m(0x1c2931,.13,.2))
  oval(0,H-.202,B+.083,.131,.038,.04,piano,.59)
  line([0,H-.199,B+.084],[0,H-.102,B+.036],.011,trim)
  oval(0,H-.029,E+.269,.027,.057,.123,piano)
  for(let j=0;j<11;j++)tube(12,t=>add(shield(-1,.051+.898*t,.107+j*.077),[0,.002,-.002]),.00088,m(0x654539,.7),3)
  // Follow the quarter-glass outline with a pressed channel and seal.
  for(let side of [-1,1]){
   tube(12,t=>add(windowAt(side,.03+.923*t,.045),[side*.006,0,0]),.007,trim)
   for(let s of [-1,1]){
     let corner=s>0?A-.184:D+.221
     let start=windowAt(side,(corner-D)/(A-D),.012)
     line(start,add(start,[.002*side,-.031,0]),.012,trim)
   }
  }
 }
}

// One articulated pair at the curbside wheelchair entrance. The pivot is the local origin.
function middleLeaf(){
 let black=m(0x15191c,.26,.18)
 box(0,.447,-.311,.066,.247,.625,black)
 box(0,2.427,-.311,.057,.123,.625,rub)
 box(0,1.466,-.023,.076,1.826,.058,rub)
 box(0,1.466,-.596,.069,1.826,.066,rub)
 box(0,1.184,-.315,.052,.106,.528,black)
 box(0,.328,-.314,.072,.031,.623,steel)
 patch(1,1,(u,v)=>[0,.56+1.817*v,-.04-.542*u],glazing)
 if(!far){
   for(let a of [-1,1]){
    for(let y of [.613,1.345,2.257])box(.037*a,y,-.024,.024,.137,.034,steel)
    for(let h of [.697,1.388]){
     box(.044*a,h,-.42,.031,.047,.043,rub)
     line([.013*a,h,-.422],[.085*a,h,-.422],.013,steel)
    }
    line([.085*a,.685,-.422],[.085*a,1.397,-.422],.015,brass)
    box(.039*a,1.185,-.232,.006,.049,.223,brass)
    if(high){
     patch(1,1,(u,v)=>[.008*a,1.329+.048*v,-.313+a*.387*(u-.5)],m(0xf1ebdc,.63,0,43))
     for(let h of [.607,1.125,1.244,2.366])box(.011*a,h,-.315,.018,.014,.522,steel)
    }
    box(.034*a,.425,-.31,.011,.026,.477,trim)
   }
 }
}
function bus(M){
 let {id,L,W,H,f,r,R,trolley}=M,G=L*.5-.238,X=W*.5,Y=.245,roof=2.932,black=m(0x13181c,.22,.12),blue=m(0x204672,.57),cream=m(0xe6e6dd,.48),al=m(0xb5c1c7,.4,.56),cng=id===6
 let n=high?32:mid?18:10
 const side=(s,z,y,d=0)=>[s*(X+d-.035*max(0,1-(y-Y)*4)**2+.0026*sin((y-Y)*3.4)),y,z]
 const front=(s,u,y,d=0)=>[u*X,y,s*(G+(.238-.032*max(0,y-1.7)**2-.056*max(0,1-(y-Y)*5))*sqrt(max(0,1-u**8))+d)]
 const area=(s,a,b,l,h,d,c)=>patch(max(4,Math.ceil(n*.5*abs(b-a))),abs(h-l)<.22?1:high?4:2,(u,v)=>front(s,mix(a,b,u),mix(l,h,v),d),c)
 // Continuous radiused skirt, folded aluminium kick moulding, and wheel
 // openings tied to the existing 6.09 metre axle centres. Return at y=.49.
 function skirt(s,a,b){
  const bottom=[]
  let end=a
  for(let c of [r,f]){
   if(c+.58<=a||c-.58>=b)continue
   bottom.push([end,Y],[c-.58,Y])
   let N=high?23:12
   for(let k=0;k<=N;k++)bottom.push([c-.58*cos(k*PI/N),R+.58*sin(k*PI/N)])
   end=c+.58
  }
  bottom.push([end,Y],[b,Y])
  const bands=high?[Y,.302,.386,.49,.71,1.071,1.136]:[Y,.366,.49,1.136]
  patch(bottom.length-1,bands.length-1,(u,v)=>{
   const [z,h]=bottom[Math.round(u*(bottom.length-1))]
   return side(s,z,max(h,bands[Math.round(v*(bands.length-1))]))
  },enamel)
  // The repeated endpoints at the arch returns are intentionally coincident.
  let p=geo[0].p
  for(let i=p.length-bottom.length*bands.length;i<p.length;i++){
   let [x,y,z]=p[i]
   p[i].splice(3,3,...norm(cross([0,0,1],sub(side(s,z,y+.001),side(s,z,y-.001)))))
  }
 }
 const slate=m(0x37404a,.44,.27),gasket=m(0x1b2023,.59),sunken=m(0x070a0c,.76),edgeLight=m(0x819095,.27,.68)
 function wedge(s,y,z,w,h,d,c){
  patch(1,1,(u,v)=>side(s,z+w*(u-.5),y+h*(v-.5),d),c)
 }
 // Split the underfloor at the axles. Deep rear wheel dishes need clearance to x=.59 m.
 const floorSpans=[[-G,r-.571],[r+.571,-.923],[-.923,.44],[.44,f-.57],[f+.57,G]]
 for(let [a,b] of floorSpans){
  let x1=id===8&&a===-.923?-.427:-1.104
  box((1.104+x1)*.5,.507,(a+b)*.5,1.104-x1,.368,b-a,soot)
 }
 for(let c of [f,r])box(0,.507,c,1.122,.368,1.142,soot)
 if(id===8){
  box(-.821,.287,-.242,.834,.045,1.351,steel)
  box(-.364,.491,-.242,.143,.379,1.351,trim)
  box(-.427,.63,-.242,.039,.037,1.307,brass)
 }
 box(0,2.752,0,2.43,.166,L-.39,cream)
 // Rounded shoulders and rooftop plant.
 patch(n,1,(u,v)=>{let a=PI*(u-.5);return[X*sin(a),2.741+.216*cos(a),G*(2*v-1)]},enamel)
 if(cng||trolley){
  let h=cng?.314:.222
  oval(0,2.897+h*.5,cng?.007:.929,1.084,h,cng?5.335:2.682,enamel,.34,high?42:22,high?14:8)
  for(let j of [-1,1]){
   box(1.061*j,3.088,cng?.013:.978,.051,.113,cng?8.581:4.12,trim)
   if(!far)for(let b=0;b<(cng?49:22);b++){
    let z=(cng?-4.15:-.939)+b*.172
    patch(2,1,(u,v)=>[j*(1.082+.016*sin(u*PI)),3.026+.118*v,z+.021*(u-.5)],enamel)
   }
  }
 }else oval(0,2.919,-.312,.889,.223,2.43,cream,.4)
 if(trolley)for(let s of [-1,1]){
  let x=s*.339
  box(x,3.177,-1.129,.29,.346,.966,steel)
  line([x,3.284,-1.37],[x,3.513,-5.724],.043,trim)
  line([x,3.32,-1.33],[x,3.558,-5.724],.018,cream)
  oval(x,3.498,-5.48,.073,.07,.314,rub,.62)
  // Off-wire battery mode with poles latched on roof.
  line([x,2.93,-5.441],[x,3.567,-5.441],.035,steel)
 }
 for(let s of [-1,1]){
  arches(s,M,Y,side,rub)
  // Lower skin interrupted by three door wells.
  let spans=s<0?[[-G,-5.457],[-4.106,-.924],[.439,3.923],[5.371,G]]:[[-G,G]]
  for(let [a,b] of spans){
   if(far)sideStrip(s,M,Y,side,()=>1.136,a,b,enamel)
   else skirt(s,a,b)
   box(s*1.249,1.158,(a+b)/2,.027,.086,b-a,black)
   let intervals=[[a,b]]
   for(let wheel of [r,f])intervals=intervals.flatMap(([i,j])=>[[i,min(j,wheel-.596)],[max(i,wheel+.596),j]].filter(([k,l])=>l-k>.01))
   for(let [i,j] of intervals){
     box(s*1.232,.316,(i+j)*.5,.052,.042,j-i,rub)
    if(!far){
     box(s*1.237,.26,(i+j)*.5,.032,.016,j-i,steel)
     box(s*1.247,.349,(i+j)*.5,.013,.009,j-i,al)
     if(high){
      for(let k=i+.22;k<j-.113;k+=.597)wedge(s,.316,k,.012,.012,.031,edgeLight)
      wedge(s,.37,(i+j)*.5,j-i,.012,.012,gasket)
     }
    }
   }
   if(!far){
    for(let j=a+.113;j<b;j+=1.24){
     let wheel=min(abs(j-r),abs(j-f))
     let start=wheel<.58?R+sqrt(.58**2-wheel**2)+.018:.364
     patch(1,high?6:3,(u,v)=>side(s,j+.011*(u-.5),mix(start,1.113,v),.007),trim)
     if(high&&start<.961&&j+.17<b){
      wedge(s,1.032,j+.088,.106,.038,.008,slate)
      wedge(s,1.031,j+.088,.088,.024,.01,sunken)
      wedge(s,1.038,j+.088,.081,.008,.012,al)
      for(let k of [-1,1])wedge(s,1.033,j+.088+.046*k,.006,.006,.012,alloy)
     }
    }
   }
  }
  box(s*1.224,2.617,0,.066,.228,2*G,black)
  box(s*1.24,2.754,0,.027,.119,2*G,enamel)
  box(s*1.253,2.681,0,.021,.034,2*G,rub)
  box(s*1.255,2.797,0,.012,.019,2*G,alloy)
  if(!far){
   // Rain gutter above the uninterrupted band of bonded glazing.
   box(s*1.252,2.717,0,.023,.012,2*G,slate)
   if(s>0)box(s*1.258,1.158,0,.006,.012,2*G,steel)
   for(let c of [r,f]){
    // Black molded wheelwell trim and flexible trailing mudflap.
    const point=(t,d)=>side(s,c+.58*cos(PI*t),R+.58*sin(PI*t),d)
    patch(high?25:11,1,(u,v)=>{
      let t=.578+.034*v
      return side(s,c+t*cos(PI*u),R+t*sin(PI*u),.006)
    },gasket)
    box(s*1.04,.293,c-.621,.363,.282,.024,rub,.07)
    if(high){
     tube(26,t=>point(t,.025),.005,slate,4)
     for(let t of [.09,.29,.713,.912])oval(...point(t,.029),.003,.007,.007,steel,.82,5,3)
    }
   }
  }
  const panes=s<0?[-G,-5.457,-4.106,-2.415,-.924,.439,2.161,3.923,5.371,G]:[-G,-4.736,-3.372,-1.947,-.544,.909,2.35,3.837,4.86,G]
  for(let j=0;j<panes.length-1;j++){
   let a=panes[j],b=panes[j+1],w=b-a,z=(a+b)/2
   if(s<0&&j===4&&id===8){
    // Accessible vestibule sits below the raised seating. Keep the entire swept arcs clear.
    for(let k of [-1,1]){
     box(-1.239,1.395,z+k*.681,.101,2.204,.064,black)
     box(-1.242,1.362,z+k*.655,.059,2.069,.016,steel)
     if(!far){
      line([-.433,.427,z+k*.684],[-.433,2.469,z+k*.684],.019,brass)
      line([-.432,1.247,z+k*.684],[-1.191,1.247,z+k*.684],.019,brass)
     }
    }
    box(-1.247,.282,z,.092,.055,w,steel)
    box(-1.281,.289,z,.041,.021,w-.123,brass)
    box(-1.272,2.513,z,.081,.065,w+.117,cream)
    if(high){
     box(-.795,.31,z,.813,.009,1.249,m(0x3a3b3e,.8,0,44))
     for(let t=0;t<27;t++)box(-1.192+.029*t,.316,z,.013,.004,1.193,rub)
     for(let k of [-1,1]){
      box(-.79,.312,z+k*.629,.831,.009,.044,al)
      box(-1.264,1.31,z+k*.701,.028,2.044,.017,steel)
      box(-1.237,2.488,z+k*.589,.084,.016,.08,rub)
      box(-1.235,2.488,z+k*.557,.04,.017,.044,alloy)
      box(-1.203,.314,z+k*.451,.067,.006,.211,brass)
      for(let q=0;q<4;q++)oval(-1.301,.285,z+k*(.066+q*.149),.004,.006,.006,steel,1,6,3)
     }
     // Step edges end inside the moving door envelope.
     box(-.422,.473,z,.071,.071,1.21,steel)
     box(-.465,.494,z,.027,.026,1.189,brass)
     box(-.41,.649,z,.111,.041,1.247,al)
     for(let k of [-1,1])box(-.42,2.457,z+k*.484,.271,.045,.052,cream)
    }
    continue
   }
   if(s<0&&[1,4,7].includes(j)){
    for(let k of [-1,1]){
     let m0=z+k*w*.25
     box(s*1.235,.418,m0,.091,.375,.5*w,black)
     box(s*1.225,2.47,m0,.068,.196,.5*w,black)
     for(let u of [-1,1])box(s*1.252,1.493,m0+u*(w*.25-.044),.073,1.861,.088,rub)
     box(s*1.253,1.196,m0,.056,.144,w*.5,black)
     patch(1,1,(u,v)=>[s*1.252,.595+1.807*v,m0+(u-.5)*(.5*w-.165)],glazing)
     if(!far){
      line([s*1.101,.81,m0],[s*1.108,1.693,m0],.022,brass)
      for(let h of [.811,1.693])line([s*1.101,h,m0],[s*1.253,h,m0-.257*k],.016,brass)
      for(let h of [.587,.738,2.238])box(s*1.294,h,m0+.243*k,.033,.116,.056,steel)
     }
    }
    if(high)for(let k of [-1,1])patch(1,1,(u,v)=>[-1.26,1.358+.055*v,z+k*w*.25+(u-.5)*.421],m(0xf1ebdc,.63,0,43))
    box(s*1.249,.287,z,.091,.079,w,enamel)
    box(s*1.275,2.513,z,.084,.065,w+.133,cream)
    continue
   }
   let post=a+(s<0&&j===5&&id===8?.029:0)
   box(s*1.217,1.862,post,.071,1.441,.123,black)
   box(s*1.251,1.862,post,.019,1.359,.105,black)
   // Slightly bowed glass. The factory screen print rounds the corners
   // into the seals. Keep its existing UVs and the separate glass pass.
   patch(far?1:4,far?1:3,(u,v)=>[s*(1.244+.004*sin(u*PI)*sin(v*PI)),1.191+1.328*v,mix(a+.048,b-.044,u)],glazing)
   if(!far){
    for(let k of [-1,1]){
     let zs=k>0?b-.046:a+.046
     for(let h of [-1,1]){
      let ys=h>0?2.52:1.191
      patch(4,1,(u,v)=>[s*1.249,ys+.008*h-h*v*.083*(1-sin(u*PI*.5)),zs+.008*k-k*v*.083*(1-cos(u*PI*.5))],black)
     }
    }
   }
   if(!far&&w>1&&j%2===0){
    box(s*1.251,2.199,z,.021,.051,w,black)
    box(s*1.251,2.36,z,.024,.319,.036,black)
    if(high){
     for(let k of [-1,1]){
      box(s*1.255,2.354,z+k*.037,.014,.252,.012,steel)
      box(s*1.245,2.312,z+k*.079,.043,.042,.061,slate)
      wedge(s,2.315,z+k*.079,.037,.011,.019,al)
     }
    }
   }
   if(high&&w>.91){
    for(let h of [1.203,2.485]){
     box(s*1.225,h,z,.054,.024,w,black)
     box(s*1.194,h,z,.014,.019,w,steel)
    }
    if((s<0&&(j===2||j===5))||(s>0&&(j===2||j===6))){
     patch(1,1,(u,v)=>[s*1.249,2.018+.076*v,z-s*.326*(u-.5)],m(0xefefdf,.58,0,42))
     box(s*1.177,1.9,post,.051,.179,.056,trim)
     box(s*1.144,1.9,post,.028,.159,.032,m(0xad2519))
     box(s*1.142,1.976,post,.041,.032,.078,m(0xad2519))
    }
   }
   if(s<0&&j===6){
    box(-1.259,2.367,z,.029,.286,w,black)
    patch(1,1,(u,v)=>[-1.274,2.268+v*.217,z+(u-.5)*1.55],sign)
   }
  }
  for(let z of [-G,G])box(s*1.221,1.917,z,.062,1.643,.114,black)
  if(!far){
   for(let i of [-5.66,-3.956,-1.1,1,s<0?2.591:4.088,5.643]){
    oval(s*1.254,.719,i,.017,.033,.073,rub,.48,10,5)
    oval(s*1.272,.719,i,.014,.026,.062,turn,.52,12,5)
    if(high){
     for(let j=0;j<7;j++)box(s*1.285,.719,i+(j-3)*.015,.004,.034,.004,m(0xec8a26,.28,.32))
     for(let h of [-1,1])oval(s*1.281,.719,i+h*.053,.004,.005,.005,al,1,5,3)
    }
   }
   for(let j=0;j<11;j++)box(s*1.26,2.612,-5.061+j*.076,.018,.115,.039,steel)
   if(s>0)for(let j=0;j<11;j++)box(1.262,.445+.045*j,-5.025,.021,.026,1.089,trim)
   if(trolley||id===8)for(let [a,b] of spans)box(s*1.253,1.112,(a+b)/2,.016,.054,b-a,trolley?cream:blue)
   if(s<0){
    // Keep the accessibility labels clear of the service panel joints.
    for(let j of [5.652,1.326,-1.314]){
     patch(1,1,(u,v)=>[-1.259,.778+v*.201,j+.201*(u-.5)],m(0xfefefe,.39,.02,8))
    }
   }
   if(high){
    // Hinged service flap with a recessed lock, flush slotted grille,
    // and fleet number at the operator's end.
    const hatch=s>0?-1.057:2.221
    for(let h of [.541,.963])wedge(s,h,hatch,.417,.008,.008,steel)
    for(let z of [hatch-.207,hatch+.207]){
     wedge(s,.752,z,.008,.43,.008,slate)
     wedge(s,.955,z,.021,.014,.01,alloy)
    }
    oval(...side(s,hatch+.157,.738,.008),.005,.024,.024,slate,.71,8,3)
    wedge(s,.738,hatch+.157,.008,.022,.014,al)
    for(let k=0;k<6;k++){
     wedge(s,.869-k*.032,hatch-.034,.235,.013,.005,gasket)
     wedge(s,.878-k*.032,hatch-.034,.236,.006,.006,alloy)
    }
    if(s>0)patch(1,1,(u,v)=>side(s,4.731-.421*u,.85+.121*v,.009),m(0x32383c,.42,.12,40))
    for(let j of [1.142,1.771,2.736])box(s*1.256,2.773,j,.009,.014,.021,rub)
    for(let j of [1,2,3,4,5,6,7])tube(6,u=>front(s,.902+.03*u,1.312+j*.096,.009),.005,steel)
   }
  }
  // Front and rear cowls, seals, glazing and indicators.
  area(s,-1,1,Y,.943,0,enamel)
  area(s,-1,1,.943,1.057,0,black)
  if(s===1)area(1,-1,1,1.057,2.435,0,glazing)
  else{
   // A separate rear light above the tall engine box. The horizontal seal
   // and cooling cover sit below the glass and hide the raised boot.
   area(-1,-1,1,1.057,1.401,0,gasket)
   for(let k of [-1,1])area(-1,.722*k,k,1.401,2.435,0,black)
   area(-1,-.722,.722,1.401,2.435,0,glazing)
   if(!far){
    area(-1,-.727,.727,1.382,1.434,.012,black)
    area(-1,-.702,.702,2.389,2.446,.009,black)
    area(-1,-.69,.69,1.071,1.088,.011,slate)
    area(-1,-.629,.629,1.121,1.358,.008,sunken)
    for(let k of [-1,1]){
     area(-1,k*.683,k*.729,1.431,2.39,.011,black)
     area(-1,k*.728,k*.902,1.636,1.721,.031,slate)
     area(-1,k*.742,k*.889,1.65,1.703,.035,turn)
     area(-1,k*.719,k*.898,.478,.518,.031,head)
     area(-1,k*.691,k*.93,.331,.352,.016,gasket)
     area(-1,k*.573,k*.584,.303,.94,.01,trim)
     for(let h of [.426,.794])area(-1,k*.529,k*.564,h,h+.036,.012,steel)
     if(high){
      for(let j of [1.761,1.828,1.898,1.963])area(-1,k*.746,k*.887,j,j+.008,.035,tail)
      for(let h of [.738,.918])area(-1,k*.671,k*.885,h,h+.011,.034,alloy)
      for(let h of [1.434,2.296])area(-1,k*.635,k*.677,h,h+.083,.015,slate)
     }
    }
    for(let j=0;j<5;j++){
     let h=1.128+j*.046
     area(-1,-.621,.621,h,h+.022,.014,slate)
     if(high)area(-1,-.62,.62,h+.02,h+.025,.016,steel)
    }
    area(-1,-.972,.972,.313,.336,.012,rub)
    area(-1,-.603,.603,.665,.681,.013,trim)
    area(-1,-.078,.078,1.156,1.31,.022,black)
    for(let k of [-1,1])line(front(-1,k*.055,1.26,.028),front(-1,0,1.199,.028),.009,alloy)
    // Lower black ceramic border, emergency exit placard, demister grid.
    if(high){
     patch(3,1,(u,v)=>front(-1,.461-u*.292,2.182+.082*v,.011),m(0xf1ebe1,.6,0,42))
     for(let j=0;j<8;j++)area(-1,-.681,.681,1.487+.105*j,1.489+.105*j,.006,m(0x544b41,.73))
    }
   }
  }
  area(s,-1,1,2.435,2.711,0,black)
  area(s,-1,1,2.711,2.812,0,enamel)
  patch(n,5,(u,v)=>{let a=PI*(u-.5);return front(s,sin(a),2.812+.145*cos(a),.002)},enamel)
  for(let j of [-1,1]){
   area(s,j*.929,j,1.039,2.47,.006,black)
   area(s,j*.642,j*.948,.431,.781,.016,piano)
   area(s,j*.671,j*.913,.478,.728,.023,s===1?steel:tail)
   if(s===1){
    for(let a of [.739,.851]){
     let lens=(u,v,d)=>front(s,j*(a+.054*v*cos(u*TAU)),.609+.07*v*sin(u*TAU),d)
     patch(high?22:10,1,(u,v)=>lens(u,v,.031),rub)
     patch(high?22:10,1,(u,v)=>lens(u,.517+.336*v,.046-.011*v),alloy)
     patch(high?22:10,2,(u,v)=>lens(u,.484*v,.056-.008*v*v),beam)
     if(high){
      tube(20,t=>lens(t,.961,.034),.005,steel,5)
      tube(20,t=>lens(t,.853,.043),.004,bright,5)
      tube(20,t=>lens(t,.526,.046),.005,piano,5)
      tube(17,t=>lens(.09+.332*t,.363,.056),.002,head,4)
     }
    }
    area(s,j*.685,j*.911,.482,.509,.042,beam)
   }else{
    area(s,j*.679,j*.898,.545,.647,.041,brake)
    area(s,j*.679,j*.898,.681,.729,.041,edge)
    area(s,j*.721,j*.909,1.083,1.99,.022,black)
    area(s,j*.746,j*.887,1.76,1.963,.033,brake)
   }
   area(s,j*.872,j*.951,.698,.759,.042,turn)
   area(s,j*.822,j*.913,2.745,2.789,.012,turn)
  }
  if(s===1){
   if(!far){
    // Rubber lip around the bonded windscreen, contrasting bumper
    // return under the lamps, and narrow gasket around the destination box.
    for(let j of [-1,1]){
     const L=(x,y,w)=>front(1,x*j,y,w)
     patch(6,1,(u,v)=>L(.929-(.09+.023*v)*(1-sin(u*PI*.5)),1.057+(.115+.03*v)*(1-cos(u*PI*.5)),.014),black)
     patch(6,1,(u,v)=>L(.929-(.09+.023*v)*(1-sin(u*PI*.5)),2.435-(.115+.03*v)*(1-cos(u*PI*.5)),.014),black)
     area(1,j*.919,j*.932,1.112,2.408,.011,gasket)
     area(1,j*.612,j*.941,.401,.425,.016,steel)
     area(1,j*.707,j*.901,.353,.39,.035,sunken)
     area(1,j*.726,j*.884,.361,.378,.041,edgeLight)
     if(high){
      area(1,j*.679,j*.912,.467,.476,.027,alloy)
      for(let k of [.665,.917])for(let y of [.45,.761])oval(...L(k,y,.038),.008,.008,.005,alloy,.84,6,3)
      // Parked wiper pivot, raised linkage, blade backing and washer nozzle.
      oval(...L(.39,1.076,.04),.039,.019,.013,steel,.79,9,4)
      tube(5,t=>L(.392+.151*t,1.064+.099*t,.061),.006,edgeLight,4)
      tube(11,u=>front(1,.408*j-.376+.749*u,1.216+.2*u,.056),.005,slate,4)
      box(j*.496,1.077,6.109,.041,.023,.049,black)
     }
    }
    for(let y of [2.45,2.695])area(1,-.811,.811,y,y+.015,.008,slate)
    area(1,-.624,.624,.758,.774,.013,trim)
    area(1,-.607,.607,.783,.791,.014,alloy)
    area(1,-.552,.552,1.047,1.066,.014,gasket)
   }
   area(s,-.008,.008,1.042,2.451,.006,black)
   area(s,-.997,.997,.303,.335,.008,black)
   area(s,-.997,.997,.711,.733,.006,trim)
   if(high){
    area(s,-.521,.521,.858,.939,.014,trim)
    for(let j=0;j<3;j++)area(s,-.503,.503,.859+j*.027,.872+j*.027,.021,enamel)
    for(let k of [-1,1]){
     tube(12,t=>front(s,k*(.478+.135*t),.348+.584*t,.004),.004,steel,4)
     tube(9,t=>front(s,k*(.695+.176*t),.521,.039),.003,bright,4)
     for(let j=0;j<9;j++)tube(2,t=>front(s,k*(.881+j*.007),.708+.041*t,.044),.002,brass,4)
    }
   }
   area(s,.625,.909,.795,.897,.016,m(0x262829,.34,.12,40))
   area(s,-.416,.416,.353,.511,.008,rub)
   if(!far){
    for(let j of [-1,1]){
     area(1,j*.278,j*.573,.914,.962,.011,steel)
     area(1,j*.645,j*.93,.346,.396,.011,trim)
     area(1,j*.734,j*.862,.354,.391,.023,alloy)
     tube(5,u=>front(1,j*(.392+.151*u),1.064+.099*u,.048),.013,black)
    }
    for(let j=0;j<4;j++)area(s,-.395,.395,.365+.034*j,.378+.034*j,.019,steel)
    if(high)for(let j=-6;j<=6;j++){
     area(s,j*.058-.005,j*.058+.005,.358,.502,.022,gasket)
    }
    for(let j of [-1,1]){
     tube(6,u=>front(1,j*(.543-.135*u),1.163+.146*u,.046),.014,trim)
     tube(9,u=>front(1,.408*j-.382+.766*u,1.207+.203*u,.043),.015,rub)
    }
    oval(...front(1,0,.839,.019),.094,.061,.021,bright)
    for(let j of [-1,1])line(front(1,j*.041,.845,.051),front(1,0,.817,.051),.005,bright)
    oval(...front(1,0,.839,.035),.079,.045,.012,piano)
   }
  }else if(!far){
   for(let j=0;j<8;j++)area(s,-.52,.52,.749+.029*j,.765+.029*j,.017,steel)
  }
  patch(n,1,(u,v)=>front(s,(u-.5)*s*1.547,2.458+v*.227,.012),sign)
  let y=s===1?.622:.562
  box(0,y,s*(G+.253),.555,.14,.031,trim)
  patch(1,1,(u,v)=>[(u-.5)*s*.52,y+(v-.5)*.112,s*(G+.272)],reg)
  if(high){
   for(let j of [-1,1]){
    box(.271*j,y,s*(G+.272),.008,.118,.012,steel)
    box(0,y+j*.062,s*(G+.272),.548,.005,.013,steel)
   }
  }
  // Wing mirror arms.
  tube(7,u=>[s*(1.18+.318*u),2.583+.095*sin(u*PI),G+.261*u],.031,black)
  line([1.498*s,2.586,G+.26],[1.506*s,2.293,G+.28],.021,black)
  oval(s*1.495,2.202,G+.22,.126,.254,.083,black,.44)
  oval(s*1.49,2.211,G+.148,.11,.221,.019,reflect,.42)
  if(!far){
   oval(s*1.49,2.379,G+.271,.105,.062,.043,slate,.49,10,5)
   box(s*1.491,2.421,G+.296,.119,.021,.026,turn)
   box(s*1.491,2.108,G+.128,.205,.014,.023,gasket)
   oval(s*1.501,2.482,G+.275,.036,.073,.041,trim,.67,9,5)
  }
 }
 if(far)return
 occupant(.655,1.614,4.592,true)
 for(let [x,y,z,i] of [[-.847,1.674,2.236,0],[.853,1.676,-.15,1],[.852,1.688,1.424,2],[-.84,1.665,-1.749,3]])rider(x,y,z,i)
 standing()
 // Coaming, wheel boxes, conductor rail, paired forward-facing seats and stanchions.
 box(.32,1.01,5.431,1.472,.174,.58,trim)
 oval(.666,1.108,5.317,.318,.145,.324,rub,.54)
 box(.292,1.173,5.212,.173,.159,.133,piano,-.227)
 box(.292,1.173,5.141,.149,.123,.009,m(0x547393,.14,.29),-.227)
 line([.658,.874,5.228],[.674,1.268,5.024],.057,trim)
 wheel41(.674,1.268,5.024,true)
 // Driver's partition, ticket validator and low step.
 line([-.199,.61,4.311],[-.199,2.543,4.311],.024,brass)
 line([-.197,1.408,4.321],[-.198,1.408,5.274],.025,brass)
 box(-.199,1.288,4.709,.15,.252,.111,trim)
 box(-.277,1.309,4.709,.024,.153,.096,brass)
 box(.566,1.055,4.208,1.251,.991,.048,trim)
 patch(1,1,(u,v)=>[-.061+u*1.223,1.547+.637*v,4.206],glazing)
 box(0,.738,-5.297,2.21,1.319,.837,steel)
 box(0,2.508,-.1,.821,.114,10.8,cream)
 box(0,.982,-5.701,2.396,.319,.18,cream)
 const fabric=m(0x2e4d72,.84,0,41),pad=m(0x373a41,.81,0,44),molding=m(0x26292f,.57,.09)
 if(high){
  // A short sun blind clips to the upper left rail. Electronic fare
  // validator and document holder belong to the fixed dashboard.
  box(.673,2.29,5.77,.894,.221,.023,m(0x252c30,.76),-.14)
  box(.673,2.185,5.79,.902,.019,.021,steel)
  for(let j of [-1,1])box(.674+j*.342,2.428,5.767,.038,.119,.058,slate)
  line([.403,2.423,5.783],[.368,2.217,5.697],.017,trim)
  box(.367,2.161,5.682,.209,.117,.058,trim,-.19,-.32)
  box(.36,2.155,5.653,.194,.094,.018,reflect,-.19,-.32)
  box(-.034,1.227,5.599,.436,.245,.037,m(0x374352,.61),.092)
  box(-.039,1.228,5.621,.39,.219,.013,m(0xc8c7bc,.75),.092)
  for(let j=0;j<8;j++)box(-.059+.026*sin(j),1.164+.018*j,5.639,.263+.071*cos(j),.004,.002,slate)
  line([-.032,1.054,5.551],[-.032,1.234,5.551],.011,trim)
  for(let k of [-1,1])box(k*.177-.04,1.323,5.636,.025,.035,.013,trim)
  // Interior wheelwell liners. Hide the unlit inside of exterior paint
  // below the windows and give the shoulder rail a proper mounting edge.
  for(let s of [-1,1])for(let [a,b] of s>0?[[-5.43,5.61]]:[[-4.106,-.924],[.439,3.923]]){
   const liner=m(0x74818a,.61)
   let openings=[[a,b]]
   for(let c of [r,f])openings=openings.flatMap(([i,j])=>[[i,min(j,c-.619)],[max(i,c+.619),j]].filter(([k,l])=>l-k>.01))
   for(let [i,j] of openings){
    quad([s*1.17,.7,i],[s*1.17,.7,j],[s*1.17,1.091,j],[s*1.17,1.091,i],liner)
    quad([s*1.16,.7,i],[s*1.16,.7,j],[s*1.16,.791,j],[s*1.16,.791,i],gasket)
   }
   box(s*1.18,1.128,(a+b)/2,.029,.086,b-a,liner)
   box(s*1.16,1.174,(a+b)/2,.069,.034,b-a,trim)
   for(let h of [2.55,2.62])box(s*.92,h,(a+b)/2,.421,.08,b-a,cream)
  }
  for(let [a,b] of floorSpans){
   let x1=id===8&&a===-.923?-.422:-1.103
   box((1.103+x1)*.5,.694,(a+b)*.5,1.103-x1,.012,b-a,pad)
  }
  for(let c of [r,f])box(0,.694,c,1.122,.012,1.142,pad)
  for(let v of [-1,1]){
   box(v*.391,2.456,0,.035,.027,10.58,al)
   box(v*.32,2.451,0,.105,.023,10.55,m(0xecebe7,.62))
   for(let j=-4;j<5;j++)box(v*.313,2.451,j*1.131,.116,.029,.024,steel)
  }
  // Driver work area and a padded high-backed driver's seat.
  oval(.653,1.206,4.383,.253,.401,.108,trim,.44,12,8)
  oval(.653,1.604,4.378,.146,.128,.069,seat,.52,10,6)
  for(let k=0;k<9;k++)box(.241+k*.082,1.108,5.608,.048,.019,.093,k<4?steel:rub)
  for(let s of [-1,1])line([s*.606+.554,1.53,4.192],[s*.606+.554,2.493,4.192],.021,steel)
  box(.554,2.21,4.192,1.235,.047,.041,steel)
 }
 for(let s of [-1,1]){
  for(let c of [f,r]){
   box(s*.567,.859,c,.024,.374,1.142,trim)
   box(s*.872,1.029,c,.622,.045,1.142,molding)
   for(let k of [-1,1])box(s*.857,.852,c+k*.559,.59,.32,.022,trim)
  }
  line([s*.518,2.227,-5.2],[s*.518,2.227,5.144],.018,brass)
  for(let j=0;j<8;j++){
   let z=-4.115+j*1.226
   if(s===-1&&id===8&&j===3)z=-1.017
   line([s*.518,.681,z],[s*.518,2.568,z],.018,brass)
   if(high){
    let x=s*.518
    box(x,2.227,z,.051,.078,.074,molding)
    box(x,2.546,z,.084,.063,.094,steel)
    for(let h of [.719,.815,2.169,2.284])line([x,h-.015,z],[x,h+.015,z],.023,steel,8)
    if(j===2||j===4||j===6){
     oval(x,1.334,z,.051,.098,.041,molding,.44,8,5)
     oval(x-.042,1.356,z,.016,.044,.037,m(0xb1281a,.28),.77,9,5)
     box(x-.047,1.283,z,.008,.016,.04,brass)
    }
   }
   if(high)for(let i=0;i<(j%3?2:1);i++){
    let p=[s*.518,2.223,z+.432*i+.281]
    box(p[0],p[1],p[2],.05,.049,.033,steel)
    box(p[0],p[1]-.064,p[2],.019,.116,.031,trim)
    tube(13,u=>add(p,[0,-.157+.062*sin(TAU*u),.072*cos(TAU*u)*(1-.309*sin(TAU*u))]),.008,trim,4)
   }
  }
  for(let z of [-4.228,-3.479,-2.713,-1.936,-1.312,-.331,.444,1.243,2.055,2.861,3.66,4.529]){
   if(s<0&&(z< -4||z> -1.32&&z<.811||z>3.765)||s>0&&z>4.2)continue
   let x=s*(z>4?.67:.866),h=abs(z)>2.4?1.343:1.21
   oval(x,h,z,.219,.341,.081,z>4?trim:molding,.43,high?11:7,high?7:4)
   if(high){
    oval(x,h-.252,z+.152,.219,.074,.216,fabric,.56,12,6)
    oval(x,h-.286,z+.152,.214,.038,.212,molding,.43,8,3)
    oval(x,h+.011,z+.059,.194,.287,.045,fabric,.55,12,7)
    oval(x,h+.026,z-.064,.183,.253,.023,m(0x333a41,.59),.44,8,4)
    for(let k of [-1,1]){
     line([x+k*.132,h+.296,z],[x+k*.127,h+.358,z],.021,steel,6)
     oval(x+k*.142,h+.203,z-.083,.009,.009,.006,steel,.77,6,3)
    }
    if(abs(z-f)>.664&&abs(z-r)>.664)box(x,h-.421,z+.111,.081,.293,.137,steel)
    tube(12,u=>[x+.134*cos(u*PI),h+.298+.114*sin(u*PI)**.64,z],.016,brass)
   }
  }
 }


 // Turn a contiguous part of the packed, local mesh, normals included.
 // This keeps the portrait registered to the same head as in the car.
 function aim(pt,x,y,z,yaw,pitch){
  const a=cos(yaw),b=sin(yaw),c=cos(pitch),d=sin(pitch)
  for(let j of [0,3]){
   const X=pt[j]-(j?0:x),Y=pt[j+1]-(j?0:y),Z=pt[j+2]-(j?0:z)
   pt[j]=(j?0:x)+a*X+b*(Y*d+Z*c)
   pt[j+1]=(j?0:y)+Y*c-Z*d
   pt[j+2]=(j?0:z)+a*(Y*d+Z*c)-X*b
  }
 }
 function rider(x,y,z,v){
  let pts=geo[0].p,start=pts.length,mode=20+4*v
  occupant(x,y,z,false,true,v)
  const coat=m([0x753b36,0x546147,0x44495a,0x47586a][v],.82,0,mode+2)
  const scarf=m([0x907865,0x282a2d,0x6b6060,0x884e3f][v],.92,0,mode+2)
  const yaw=[-.35,-.69,.216,.062][v],pitch=[.035,-.068,.063,.243][v]
  let face=true
  for(let j=start;j<pts.length;j++){
   let pt=pts[j],h=pt[1]-y
   if(h<-.47)face=false
   if(face){
    aim(pt,x,y,z+(v===3?.055:.018),yaw,pitch)
    continue
   }
   // Pinched jacket panels and the compression folds in the elbows.
   if(pt[13]===mode+2&&h>-.52&&h<-.15&&pt[8]>45){
    let k=.985+.055*sin(h*91+pt[0]*25)+.032*cos(43*pt[2]-h*65)
    if(abs(pt[0]-x)<.14)pt[2]+=.003*sin(h*67+pt[0]*22)
    for(let l=0;l<3;l++)pt[l+8]=Math.round(coat[l]*k)
   }
   // Keep the phone dark on its back, diffuse illumination only on the screen.
   if(v===3&&pt[13]===0&&h>-.41&&h<-.218&&pt[2]>z+.296){
    const screen=pt[11]===Math.round(.18*255)
    pt.splice(8,5,...(screen?m(0x6f8da4,.65,.035):m(0x27292c,.68,.029)).slice(0,5))
   }
  }
  const center=z+(v===3?.046:.021)
  for(let k=0;k<(high?3:1);k++)tube(high?19:10,t=>{
   const a=t*TAU
   return [x+(.088-.005*k)*sin(a),y-.188+.026*k-.023*cos(a)+.009*sin(3*a+k),
     center+(.083+.004*k)*cos(a)]
  },.025,k===0?coat:scarf,high?5:4)
  if(!high)return
  for(let side of [-1,1]){
   const D=v===3?.046:.013
   tube(9,t=>[x+side*(.057+.111*t),y-.166-.041*t,center+.017-.02*t],.006,scarf,4)
   if(v<2||v===3)tube(12,t=>{
    const q=t*PI
    return [x+side*(.117-.027*sin(q)),y-.446+.241*t,z+.119+D*t-.051*(1-sin(q))]
   },.012,v===3?scarf:trim,5)
  }
  if(v===3){
   // A small ear stud and the camera rim on the back of the phone.
   oval(x-.076,y-.045,z+.019,.006,.009,.006,bright,.88,6,3)
   oval(x-.071,y-.267,z+.331,.007,.007,.004,slate,.82,6,3)
  }
  if(v===1){
   // A satchel on the far seat, visible in profile through the open door.
   oval(x-.043,y-.441,z+.174,.174,.089,.088,m(0x715038,.67),.39,12,7)
   tube(12,t=>[x-.027+.087*cos(PI*t),y-.386+.09*sin(PI*t),z+.166],.009,trim,4)
   box(x-.214,y-.448,z+.174,.017,.09,.118,m(0x543c30,.62))
   for(let h of [.419,.458])box(x-.221,y-h,z+.174,.009,.016,.036,alloy)
  }
 }
 function standing(){
  // One rider alongside the front partition of the middle vestibule.
  // He is outside the two 0.644 m swept arcs of the accessible doors.
  const x=-.139,z=1.017,y=2.197,dir=-2.587
  const pose=(a,h,d)=>[x+a*cos(dir)+d*sin(dir),h,z-a*sin(dir)+d*cos(dir)]
  const {p,i}=geo[0],start=p.length
  occupant(x,y,z,false,true,1)
  // The shared head includes the portrait, pinnae, hair and glasses.
  // Remove its seated body, then fit a standing body to this rail.
  let stop=start
  while(stop<p.length&&p[stop][1]>y-.41)stop++
  if(stop===p.length||stop===start)throw Error('Transit portrait boundary')
  p.length=stop
  while(i.at(-1)>=stop)i.pop()
  for(let j=start;j<stop;j++)aim(p[j],x,y,z+.018,dir-.47,.024)
  const coat=m([0x344450,0x715848,0x435857][id-6],.82,0,26)
  const knit=m([0x55505b,0x41454c,0x724735][id-6],.96,0,26),denim=m(0x344059,.83,0,26)
  const shoe=m(0x2e2926,.63),skin=m(0xba8d74,.78,0,25),bag=m(0x292d33,.71)
  oval(x,y+.061,z+.014,.088,.086,.111,knit,.87,high?16:9,high?7:4)
  tube(high?18:10,t=>[x+.082*sin(TAU*t),y+.035+.012*cos(TAU*t),z+.015+.107*cos(TAU*t)],.013,knit,5)
  oval(x,2.098,z,.074,.088,.068,skin,.91,8,5)
  const rows=[[1.484,.147,.081],[1.496,.205,.128],[1.552,.201,.127],[1.635,.187,.122],
    [1.672,.202,.144],[1.719,.182,.126],[1.837,.195,.137],[1.968,.211,.142],[2.013,.205,.119],[2.053,.162,.099],[2.075,.085,.077]]
  patch(high?18:9,10,(a,b)=>{
   const [h,w,d]=rows[Math.round(10*b)],t=TAU*a
   return pose((w+.007*sin(6*t+7*b))*sin(t),h+.012*cos(t*4-4*b),d*cos(t)+.057*(b-.63))
  },coat)
  tube(14,t=>pose(.102*sin(TAU*t),2.067-.036*cos(TAU*t),.024+.11*cos(TAU*t)),.037,trim,5)
  // Midsole, leather upper, trousers draped at the knees and ankle.
  function sleeve(pts,rs,mat){
   patch(high?10:7,pts.length-1,(a,b)=>{
    const j=Math.round(b*(pts.length-1)),p=pts[j],r=rs[j]
    const d=norm(sub(pts[min(pts.length-1,j+1)],pts[max(0,j-1)]))
    const t=norm(cross(d,[0,0,1])),k=cross(d,t)
    return add(p,add(mul(t,r*cos(a*TAU)),mul(k,r*sin(a*TAU))))
   },mat)
  }
  for(let j of [-1,1]){
   const ankle=j*.084
   sleeve([pose(j*.138,.769,ankle),pose(j*.133,.808,ankle),pose(j*.132,.87,ankle-.006),
      pose(j*.113,1.107,.072+ankle*.48),pose(j*.117,1.195,.06+ankle*.46),
      pose(j*.096,1.489,-.014),pose(j*.092,1.577,-.009)],[.067,.077,.064,.083,.074,.098,.092],denim)
   for(let h of [.731,.768])oval(...pose(j*.139,h,ankle+.057),.088,h<.75?.029:.056,.129,h<.75?trim:shoe,.72,9,4)
   const shoulder=pose(j*.18,1.976,.008),elbow=j>0?[-.461,1.751,1.071]:[.106,1.763,.82]
   const palm=j>0?[-.518,1.902,.81]:pose(-.103,1.904,.169)
   sleeve([pose(j*.126,2.007,0),shoulder,lerp(shoulder,elbow,.41),lerp(shoulder,elbow,.79),
     elbow,lerp(elbow,palm,.27),lerp(elbow,palm,.69),lerp(elbow,palm,.88)],
     [.047,.079,.07,.067,.075,.068,.055,.046],coat)
   line(lerp(elbow,palm,.84),palm,.029,skin)
   oval(...palm,.047,.053,.037,skin,.81,9,5)
   if(high){
    line(lerp(elbow,palm,.782),lerp(elbow,palm,.866),.047,trim)
    for(let k=0;k<4;k++)oval(...add(palm,[-.026,.029-.018*k,-.022]),.015,.009,.024,skin,.91,6,3)
    tube(11,t=>pose(j*(.119-.017*sin(PI*t)),1.639+.401*t,.101*sin(t*PI)+.031),.019,bag,5)
   }
  }
  if(high){
   tube(11,t=>pose(.004*sin(t*13),1.511+.478*t,.086+.07*t+.03*sin(t*PI)),.005,gasket,4)
   oval(...pose(0,1.817,-.189),.157,.252,.129,bag,.53,12,7)
   oval(...pose(0,1.74,-.282),.119,.097,.073,trim,.48,10,6)
   for(let k=0;k<12;k++){
    const a=TAU*k/12
    line([x+.086*sin(a),y+.041,z+.015+.11*cos(a)],[x+.084*sin(a),y+.083,z+.015+.102*cos(a)],.003,trim,4)
   }
  }
 }
}
const lamps17={}
function finish(id,lod){
 if(lod===0&&(id<9||id>=16)){
  lamps17[id]=[2,3].map(role=>{
   let pts=geo[0].p.filter(p=>p[13]===role&&p[0]>.317&&p[1]<1.17&&p[2]*(role===2?1:-1)>1.1)
   if(!pts.length)throw Error('empty lamp '+id+' '+role)
   return [0,1,2].map(i=>Math.round(pts.reduce((a,p)=>a+p[i],0)/pts.length*1000)/1000)
  })
 }

 for(let i=0;i<2;i++){
  let {p,i:indices}=geo[i]
  if(!p.length)continue
  if(id>=6&&id<=8&&!i&&!lod){
   const table=new Map(),dst=[],index=p.map(pt=>{
     if(pt[13]!==0){dst.push(pt);return dst.length-1}
     const key=[...pt.slice(0,3).map(x=>Math.round(4000*x)),...pt.slice(3,6).map(x=>Math.round(127*x)),...pt.slice(8)].join(',')
     if(!table.has(key)){table.set(key,dst.length);dst.push(pt)}
     return table.get(key)
   })
   p=dst;indices=indices.map(i=>index[i])
  }
  if(p.length>=65536)throw Error('mesh index overflow '+id+' '+p.length)
  // Little-endian packed positions (quarter mm), signed normals, sRGB, finish, role and atlas UV.
  let b=Buffer.alloc(20*p.length+indices.length*2)
  let o=0
  for(let pt of p){
   if(pt.slice(0,3).some(x=>Math.abs(x)>8)||pt.some(x=>!Number.isFinite(x)))throw Error('bad vertex '+id+' '+pt)
   for(let j=0;j<3;j++){b.writeInt16LE(Math.round(pt[j]*4000),o);o+=2}
   for(let j=3;j<6;j++)b.writeInt8(Math.round(pt[j]*127),o++)
   for(let j=8;j<14;j++)b.writeUInt8(pt[j],o++)
   b.writeUInt8(pt[14]||0,o++)
   for(let j=6;j<8;j++){b.writeUInt16LE(Math.round(pt[j]*65535),o);o+=2}
  }
  for(let k of indices){b.writeUInt16LE(k,o);o+=2}
  sections.push([id,lod,i,p.length,indices.length]);pack.push(b)
 }
}
for(let i=0;i<3;i++){
 high=i===0;mid=i===1;far=i===2
 for(let a of models){begin();a.bus?bus(a):car(a);finish(a.id,i)}
 for(let a of models.slice(0,6)){begin();car(a,true);finish(16+a.id,i)}
 begin();middleLeaf();finish(9,i)
 for(let j=0;j<6;j++){begin();tire(j);finish(10+j,i)}
}
console.table(sections.filter(r=>!r[2]).map(([model,lod,glass,verts,idx])=>({model,lod,verts,tris:idx/3})))
fs.writeFileSync(path.join(__dirname,'transport.bin'),zip.gzipSync(Buffer.concat(pack),{level:9}))
fs.writeFileSync(path.join(__dirname,'transport.json'),JSON.stringify({models,sections,lamps17}))



