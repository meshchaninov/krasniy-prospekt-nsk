const deltaAngle=(a,b)=>atan2(sin(a-b),cos(a-b))
const guide=V(),tangent=V()
let lastMotion=-100
function placeWalker(c,t,dt,reset){
 const {path,mode,speed,start,len,door,motion:m}=c
 if(!path)return
 const cross=mode==='cross'
 const wait=door?5:2.17
 const ramp=cross?0:door?.39:.634
 const trip=len/speed+ramp
 let part=t+start*(trip+wait),rev=part%(2*(trip+wait))>=trip+wait,ts=part%(trip+wait)
 if(cross)({rev,ts}=crossingPhase(c.crossing,t))
 const s=min(ts,trip)
 const dist=cross?s*speed:s<ramp?.5*speed*s*s/ramp:s>trip-ramp?len-.5*speed*sq(trip-s)/ramp:speed*(s-.5*ramp)
 let u=clamp(dist/len,0,1);if(rev)u=1-u
 path.getPointAt(u,guide);path.getTangentAt(u,tangent)
 if(cross){
  const pt=crossingLocation(c.crossing,t)
  guide.x=pt.x;guide.z=pt.z
 }
 let hidden=false
 if(door){
  let d=door,reach=(1.-u)*len,amount=1-T.MathUtils.smoothstep(reach,.98,2.24)
  if(ts>trip)amount=rev?0:1-T.MathUtils.smoothstep(min(ts-trip,trip+wait-ts),.1,1.55)
  d.pivot.rotation.y=d.a+d.right*amount*1.439
  hidden=!rev&&ts>trip+.14&&ts<trip+wait-.14
 }
 let r=clamp((ts-trip)/wait,0,1),turn=r*r*(3-2*r)
 let heading=atan2(tangent.x,tangent.z)+(rev?PI:0)+PI*turn
 let v=clamp(min(ts,trip-ts)/(cross?.28:ramp),0,1)
 // Bias to the right on a shared path to establish a passing side.
 let side=cross||door||c.lateral?0:-(.318+.075*sin(c.index*7.62))*T.MathUtils.smoothstep(min(dist,len-dist),0,1.58)*(rev?-1:1)
 const ox=guide.x+side*tangent.z,oz=guide.z-side*tangent.x
 const init=reset||m.hidden||hidden
 m.hidden=hidden;m.heading=heading;m.pivot=sin(r*PI)
 m.prevX=m.x;m.prevZ=m.z
 m.lock=door?(1-T.MathUtils.smoothstep((1-u)*len,.96,2.31)):0
 if(init||cross){
  m.x=ox;m.z=oz
 }else{
  let damp=exp(-dt*(1.78+6*m.lock))
  m.x=ox+(m.x-m.gx)*damp
  m.z=oz+(m.z-m.gz)*damp
 }
 if(init){
  m.angle=heading;m.walk=v;m.vx=sin(heading)*v*speed;m.vz=cos(heading)*v*speed
  m.dist=c.offset+((rev?1:0)+floor(part/(2*(trip+wait)))*2)*len+dist
 }
 m.gx=ox;m.gz=oz
}
function separate(m,b,gap,step,anticipate){
 let dx=m.x-b.x,dz=m.z-b.z
 if(abs(dx)>2.64||abs(dz)>2.64)return
 const d=hypot(dx,dz)
 if(d<.00001){dx=.001;dz=0}
 let w=m.free?(b.free?.5:1):0,k=b.free?(m.free?.5:1):0
 if(!w&&!k)return
 if(anticipate){
   const vx=m.vx-b.vx,vz=m.vz-b.vz
   const ahead=clamp(-(dx*vx+dz*vz)/(vx*vx+vz*vz+.001),0,1.14)
   const x=dx+vx*ahead,z=dz+vz*ahead
   let sep=hypot(x,z)
   if(ahead>.01&&sep<.942&&d>.27){
    const left=cos(m.heading),forward=-sin(m.heading)
    const side=(x*left+z*forward)<0?-1:1
    const strength=side*step*min(.947,(.945-sep)*1.43)*(1-T.MathUtils.smoothstep(ahead,.47,1.14))
    m.x+=w*strength*left;m.z+=w*strength*forward
    b.x-=k*strength*left;b.z-=k*strength*forward
   }
 }
 if(d>=gap)return
 const shift=(gap-d)/max(.001,d)
 m.x+=dx*w*shift;m.z+=dz*w*shift;b.x-=dx*k*shift;b.z-=dz*k*shift
}
function avoidHardEdges(c){
 const m=c.motion
 if(m.hidden)return
 const clearance=.361-.233*m.lock
 for(const h of c.edges){
  const x=m.x-h[0],z=m.z-h[1]
  if(abs(x)>h[4]+h[5]+.7||abs(z)>h[4]+h[5]+.7)continue
  const a=x*h[2]+z*h[3],b=z*h[2]-x*h[3]
  const dx=h[4]+clearance-abs(a),dz=h[5]+clearance-abs(b)
  if(dx<=0||dz<=0)continue
  if(dx<dz){let j=dx*(a<0?-1:1);m.x+=j*h[2];m.z+=j*h[3]}
  else{let j=dz*(b<0?-1:1);m.x-=j*h[3];m.z+=j*h[2]}
 }
}
const player={free:false,vx:0,vz:0}
function updateLocomotion(t){
 const dt=t-lastMotion
 if(dt===0)return
 const reset=dt<=0||dt>.201
 lastMotion=t
 for(const c of citizens)placeWalker(c,t,dt,reset)
 player.x=cam.position.x;player.z=cam.position.z
 const pairs=[]
 for(let i=0;i<citizens.length;i++){
  let c=citizens[i],m=c.motion
  if(m.hidden)continue
  if(m.free&&state==='walk'&&abs(m.x-player.x)<2.5&&abs(m.z-player.z)<2.5)pairs.push(m,player,.86)
  for(let j=0;j<i;j++){
   const b=citizens[j].motion
   if(b.hidden||(!m.free&&!b.free)||abs(m.x-b.x)>2.82||abs(m.z-b.z)>2.82)continue
   if(m.free)pairs.push(m,b,.636)
   else pairs.push(b,m,.636)
  }
 }
 for(let j=0;j<(reset?5:3);j++){
   for(let a=0;a<pairs.length;a+=3)separate(pairs[a],pairs[a+1],pairs[a+2],dt,j===0&&!reset)
   for(const c of mobile)avoidHardEdges(c)
 }
 for(const c of citizens){
  const {motion:m,door}=c
  if(m.hidden)continue
  if(c.path&&!reset){
    let dx=m.x-m.prevX,dz=m.z-m.prevZ,shift=hypot(dx,dz)
    let maxMove=dt*max(1.68,c.speed+.258)
    if(shift>maxMove&&m.free){
     const f=maxMove/shift;dx*=f;dz*=f;shift=maxMove;m.x=m.prevX+dx;m.z=m.prevZ+dz
    }
    const acceleration=1-exp(-dt*13)
    m.vx+=acceleration*(dx/dt-m.vx);m.vz+=acceleration*(dz/dt-m.vz)
    let gait=clamp(hypot(m.vx,m.vz)/c.speed,0,1)
    m.walk+=acceleration*(gait-m.walk)
    let aim=m.heading
    if(gait>.36)aim+=clamp(deltaAngle(atan2(m.vx,m.vz),aim),-.66,.66)*gait*.87
    let diff=deltaAngle(aim,m.angle)
    m.angle+=clamp(diff*(1-exp(-13*dt)),-2.88*dt,2.88*dt)
    m.dist+=shift+.458*m.pivot*dt
  }
  m.y=level(m.x,m.z)+.004+(door?.129*(1-T.MathUtils.smoothstep(hypot(m.x-door.pivot.position.x,m.z-door.pivot.position.z),.61,1.13)):0)
  if(c.mode==='cross'){
   // Blend the body's level over a stride, then let the ankles find the step individually.
   const x=sin(m.heading),z=cos(m.heading)
   const test=d=>level(m.x+x*d,m.z+z*d)
   const before=test(-.49),after=test(.49)
   m.curb=before!==after
   if(m.curb){
    let lo=-.49,hi=.49
    for(let n=0;n<7;n++){
     const mid=(lo+hi)*.5
     if(test(mid)===before)lo=mid;else hi=mid
    }
    m.y=.004+before+(after-before)*T.MathUtils.smoothstep(-lo,-.49,.49)
   }
  }
 }
}

