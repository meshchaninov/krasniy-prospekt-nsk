// A single static batch per neighbourhood. Coordinates are measured in metres,
// with depth increasing INTO the building from the inside of the outer glass.
// The stock texture is used only on merchandise, with the ribs, pelmets, tops,
// floors, returns, door reveals, spot rails and counter equipment modelled separately.
const roomTex11=textureCanvas(1664,1280,(g,w,h)=>{
 g.fillStyle='white';g.fillRect(0,0,w,h);g.drawImage(tex.shelving.image,0,0)
 const tags=['ВИНО','ОВОЩИ И ФРУКТЫ','МОЛОЧНЫЕ ПРОДУКТЫ','АКСЕССУАРЫ','НАПИТКИ','ФРУКТЫ','МОЛОКО И КЕФИР','ЧЕХЛЫ','КАССА','ОБСЛУЖИВАНИЕ','СЫРЫ','НАУШНИКИ']
 tags.forEach((v,i)=>{
  g.fillStyle='#101010';g.fillRect(1264,8+i*62,392,58)
  g.fillStyle='#fafafa';g.font='bold 29px Arial';g.textAlign='center'
  g.fillText(v,1460,48+i*62,355)
 })
 for(let k=0;k<2;k++){
  let r=g.createRadialGradient(1460,890+k*252,2,1460,890+k*252,179)
  ;(k?['#ffffff','#fafafa','#acacac','#242424']:['#161616','#3a3a3a','#bebebe','#fff']).forEach((v,i)=>r.addColorStop([0,.36,.68,1][i],v))
  g.fillStyle=r;g.fillRect(1264,767+k*252,392,245)
 }
})
roomTex11.anisotropy=8
const stock11=new T.MeshBasicMaterial({map:roomTex11,vertexColors:true,side:T.DoubleSide})
function fitShop11(e,x,rear,w,T,kind,n,right=0,code=''){
 const mobile=kind==='ma'||kind==='mf',wine=kind==='wine',milk=kind==='milk',fruit=kind==='fruit'
 const id=wine?0:fruit?1:milk?2:3
 const accent=wine?0x742638:fruit?0x556236:milk?0x136991:kind==='mf'?0x058a50:0xc1202a
 const led=C(milk?0xe2efff:mobile?0xfffaf3:0xffe1b1).multiplyScalar(2.78)
 const edge=wine?0x614233:fruit?0x986640:milk?0x9faab1:0xcfcecc
 const D=(right?3.86:3.21)+.214*(n%3),L=-w/2,R=w/2,f=.263,h=min(T-.04,2.898+.079*(n%4))
 const eye=e.p(x,3.27)
 volumes11.push([eye.x,eye.z,e.a,-.025,1.6,64,code||kind])
 const uv=(l,t,r,b)=>[l/1664,1-b/1280,r/1664,1-t/1280],neutral=uv(1591,1,1592,2),pool=uv(1265,1021,1654,1260)
 const point=(u,y,d)=>[x+u,y,rear-d]
 function quad(A,B,C,D,c,sh=null,coord=neutral){
  e.face(stock11,[A,B,C,D],c,coord,sh)
 }
 function wall(a,b,d,k,y,t,c,sh=null,coord){
  quad(point(a,y,d),point(b,y,k),point(b,t,k),point(a,t,d),c,sh,coord)
 }
 const plank=(a,b,d,k,y,c,sh=null,coord)=>quad(point(a,y,d),point(b,y,d),point(b,y,k),point(a,y,k),c,sh,coord)
 function casework(u,d,width,depth,y,H,c,top=c){
  let a=u-width/2,b=u+width/2,q=d-depth*.5,r=d+depth*.5
  wall(a,b,q,q,y,y+H,c,[.47,.47,.87,.87])
  for(let v of [a,b])wall(v,v,q,r,y,y+H,c,[.44,.28,.58,.78])
  plank(a,b,q,r,y+H,top,[.92,.92,.73,.73])
  plank(a,b,q,r,y,C(c).multiplyScalar(.18))
 }
 // Full-depth floor, linoleum squares and a shallow kick shadow.
 const floorColor=wine?0x997c68:milk?0x859093:0xaaa498
 plank(L-.01,R+.01,.0,D+.01,f-.003,0x53483e)
 const cols=Math.ceil(w/.64),rows=Math.ceil(D/.64)
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  let a=L+i*w/cols,d=.018+j*(D-.018)/rows
  let lum=(u,z)=>.16+.69*sin(PI*(u+.5)/(cols+1))*sin(PI*(z+.8)/(rows+1.2))
  plank(a+.002,a+w/cols-.002,d,d+(D-.018)/rows-.003,f,C(floorColor).multiplyScalar(.89+.09*sin(i*4.1+j*31)),[lum(i,j),lum(i+1,j),lum(i+1,j+1),lum(i,j+1)])
 }
 wall(L,R,D,D,f,T,0x8f7c68,[.11,.11,.32,.32])
 if(h<T)wall(L,R,.11,.11,h,T,0x5a544c,[.9,.9,.39,.39])
 for(let a of [L,R]){
  wall(a,a,.005,D,f-.05,T,wine?0x79604c:0xa8a59a,[.1,.38,.75,.23])
  let u=a*.989
  wall(u,u,.254,D,.279,.389,0x403731)
  wall(u,u,.74,D,2.405,2.5,accent)
 }
 plank(L,R,0,D,h,0x7a7265,[.14,.14,.44,.44])
 for(let i=0;i<3;i++){
  let d=.63+i*(D-1.36)/2
  plank(L,R,d-.57,d+.57,h-.004,wine?0x8d714c:milk?0xa6b0b4:fruit?0xa99781:0xaaa9a5,null,pool)
  plank(L,R,d-.612,d-.592,h-.006,0x645f56)
  for(let sign of [-1,1]){
   let u=sign*w*.238
   if(mobile||milk||fruit&&n%2===0){
    casework(u,d,.71,.365,h-.064,.063,0xb1adad)
    plank(u-.337,u+.337,d-.169,d+.169,h-.065,led)
   }else{
    casework(u,d,.91,.06,h-.06,.059,0x4a4540)
    for(let step of [-.3,.24]){
     casework(u+step,d,.112,.107,h-.179,.125,0x302a22)
     plank(u+step-.048,u+step+.048,d-.046,d+.046,h-.18,led)
     wall(u+step-.049,u+step+.049,d-.055,d-.055,h-.18,h-.16,led)
    }
   }
  }
 }
 // Merchandise in individually recessed ranks on the back and both returns.
 // Each row gets its own depth, with illuminated noses on selected courses.
 function rack(u,z,du,dz,length,slot,seed,bright){
  const ys=[[7,122,232,342,459,589],[7,114,214,309,398,493,587],[602,757,878,969,1061,1158,1246],[602,740,886,1039,1196]][slot]
  let phone=slot===3,flank=du===0,short=flank&&(seed%3===0||fruit)
  const offset=(slot%2===0?7:635),span=phone?597:610
  const start=phone?.935:.42,stop=phone?2.095:slot===2?2.176:short?1.902:2.27
  const tint=C(slot===0?0xffdac3:slot===1?0xffebc8:0xf7fcff).multiplyScalar(bright*(slot===0?.87:slot===1?.64:.42))
  const P=(s,y,r)=>point(u+s*du+r*dz,y,z+s*dz-r*du)
  function field(a,b,y,t,r,c,f,coord){
   quad(P(a,y,r),P(b,y,r),P(b,t,r),P(a,t,r),c,f,coord)
  }
  function flange(y,r,q,c){
   quad(P(.004,y,r),P(length-.004,y,r),P(length-.004,y,q),P(.004,y,q),c,[.84,.84,.37,.37])
  }
  field(0,length,.28,stop+.242,-.005,edge,[.24,.24,.66,.66])
  field(0,length,start-.092,start,.094,edge,[.49,.49,1,1])
  flange(start,.095,-.006,edge)
  for(let j=0;j<ys.length-1;j++){
   const y=k=>stop-(stop-start)*(ys[k]-ys[0])/(ys.at(-1)-ys[0])
   let top=y(j),bottom=y(j+1),dist=.027+.015*sin(seed*3.17+j*5),w0=min(span,length*[279,255,361,449][slot]),l=offset+(span-w0)*(.5+.48*cos(j*13.5+seed*11.4))
   let row=(phone&&seed%2&&j<2)?1-j:slot===0?(j+seed)%5:slot===1&&seed%3===2?5-j:j
   field(.006,length-.006,bottom,top,dist,tint,[.42,.56,.87,.736],uv(l,ys[row]+1,l+w0,ys[row+1]-1))
   if(!phone){
    flange(bottom+.009,.111,dist-.001,edge)
    flange(bottom-.011,.111,dist-.004,0x37281d)
    field(.001,length-.001,bottom-.011,bottom+.009,.111,edge)
    if(!j||slot===0||slot===2)field(.002,length-.002,bottom-.013,bottom-.008,.112,led)
   }
  }
  let y=stop+.024
  field(0,length,stop,y+.221,.116,slot===2?0x136991:accent,[.57,.57,.9,.9])
  flange(stop,.119,-.002,0x42332b)
  field(.014,length-.014,stop-.013,stop,.115,led)
  let title=slot+(seed%2?4:0)
  if(seed%3===1&&slot>1)title=slot+8
  let a=min(.595,length*.408),m=length*.5
  if(!flank&&(seed===n||mobile&&seed===n+2))field(m-a,m+a,y+.024,y+.024+a*.297,.119,0xeee7d7,null,uv(1267,10+title*62,1652,64+title*62))
  for(let v of [.017,length-.017]){
   field(v-.017,v+.017,.283,y+.22,.122,edge,[.28,.28,1,1])
   quad(P(v,.34,.118),P(v,.34,0),P(v,y+.218,0),P(v,y+.218,.118),C(edge).multiplyScalar(.41))
   field(v-.013,v-.007,start,stop,.123,slot===2?led:0xb4a38d)
  }
 }
 const nc=max(1,Math.round((w-.18)/(mobile?1.39:1.9))),width=(w-.18)/nc
 for(let i=0;i<nc;i++){
  let a=L+.09+width*i
  let shift=(n+i)%3*.066
  let mixed=fruit&&n%3===0&&i===0&&nc>1
  rack(a,D-.316-shift,1,0,width,mixed?2:id,n+i,.92+.12*sin(i*4+n))
 }
 for(let s of [-1,1]){
  let d=s===1?D-.688:.792,span=D-1.48
  if(w<2.4&&s===right)continue
  let u=s*(R-.206)
  if(s===((n%2===0)?-1:1)&&w>2.3){
   // Staff passage. A deep jamb and a steel door with a push plate.
   const at=(a,b,z,c,y,t,lev)=>wall(z,z,a,b,y,t,c,lev)
   let v=s*(R-.063),p=.931+.19*(n%3)
   at(.72,D-.44,v,wine?0x665149:fruit?0xa49073:0xa6a3a1,.31,h,[.16,.14,.54,.87])
   at(p,p+1.01,v-s*.019,0x322e2f,.27,2.421)
   at(p+.045,p+.966,v-s*.033,0x767573,.284,2.367,[.33,.26,.73,.68])
   at(p+.25,p+.76,v-s*.037,0x333538,1.446,2.109)
   at(p+.27,p+.74,v-s*.038,0x69706d,1.475,2.08,[.19,.29,.82,.76])
   at(p+.111,p+.199,v-s*.042,0xb7afa6,.98,1.291)
   at(p+.127,p+.276,v-s*.055,0xcecbbe,1.088,1.114)
   at(.78,D-.49,v-s*.041,accent,2.486,2.535)
   continue
  }
  rack(u,d,0,-s,span,fruit&&n%3===2?2:id,n+2+s,.58)
  let a=s*(R-.338)
  wall(a,s*R,.783,.783,f,fruit?2.147:mobile?2.34:2.497,edge,[.21,.15,.35,.63])
  wall(a,s*R,.78,.78,2.035,2.205,accent)
  wall(a,s*R,.779,.779,2.034,2.045,led)
 }
 // Pull the sales desk forward, opposite the door swing.
 if(!right&&n%3===0)return
 let side=right?-right:n%2?-1:1
 let wide=min(1.49,w*.439),a=side*(R-.478-wide*.5),d=1.53+.126*(n%4)
 casework(a,d,wide,.577,f,.68,accent)
 casework(a,d,wide+.023,.607,.943,.07,edge,0xddd1c2)
 wall(a-wide*.5,a+wide*.5,d-.297,d-.297,.85,.884,0xd3c2ae)
 wall(a-wide*.5,a+wide*.5,d-.298,d-.298,.897,.906,led)
 const label=mobile?9:8
 wall(a-wide*.29,a+wide*.29,d-.3,d-.3,.57,.57+wide*.09,0xf9ecd4,null,uv(1267,9+62*label,1654,63+62*label))
 let pc=a+side*wide*.217
 casework(pc,d,.263,.203,1.013,.022,0x252323)
 casework(pc,d,.067,.065,1.035,.276,0x444344)
 casework(pc,d,.413,.062,1.135,.257,0x282729)
 wall(pc-.19,pc+.19,d-.032,d-.032,1.15,1.38,0x20262c,[.37,.31,.84,.62])
 for(let i=0;i<3;i++)wall(pc-.168,pc+.026+i*.02,d-.034,d-.034,1.332-.025*i,1.34-.025*i,i===0?0x7fbac6:0x537582)
 let terminal=a-side*wide*.186
 casework(terminal,d-.109,.134,.163,1.013,.093,0x474849)
 casework(terminal,d-.12,.103,.098,1.106,.018,0xb4bec1)
}

