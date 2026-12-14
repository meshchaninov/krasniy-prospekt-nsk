// Distances along the surveyed centreline, in metres. The chassis spans
// the two bogie pivots. Its centre is inside the curve on the turning loop.
function tramService65(rail){
 const L=rail.getLength(),at=s=>rail.getPointAt(clamp(s/L,0,1))
 function pose(s){
   const a=at(s-3.76),b=at(s+3.76),dx=b.x-a.x,dz=b.z-a.z,k=1/hypot(dx,dz)
   return {x:(a.x+b.x)/2,z:(a.z+b.z)/2,s:dx*k,c:dz*k,l:7.46,w:1.33}
 }
 const stop=531,initial=516
 const v={at:initial,bound:pose(initial),speed:5.2,braking:false,dwell:0,door:0,served:false,trips:0,bell:0,rolling:0}
 // [road id, hold line along the lane, approach and release along the rail].
 // Already committed road traffic clears the junction first.
 const signals=[
   [10,654,303,362],[3,648,306,371],[1,116,310,377],[0,109,313,385],
   [0,38,518,631],[1,89,565,638],[3,629,575,643],[10,641,586,651]
 ]
 function yieldCars(r,car,slow){
   for(const [id,line,first,last] of signals){
     if(id!==r.id||v.at<first||v.at>last)continue
     let d=line-car.at-car.bound.l
     if(r.closed&&d< -r.L*.5)d+=r.L
     if(d>=-.05&&d<52)slow(d,0,1.35)
   }
 }
 function occupied(x,z,p=v.bound,margin=.31){
   const dx=x-p.x,dz=z-p.z
   return abs(dx*p.c-dz*p.s)<p.w+margin&&abs(dx*p.s+dz*p.c)<p.l+margin
 }
 function advance(dt,t,walker,cars,overlap){
   if(v.dwell>0){
     const prev=v.dwell
     v.dwell=max(0,v.dwell-dt)
     if(prev>1.55&&v.dwell<=1.55)v.bell++
     v.door=T.MathUtils.smoothstep(min(8-v.dwell,v.dwell-.63),.12,1.17)
     return
   }
   const s=v.at,velocity=v.speed
   let limit=s<265||s>705?12.2:s<320||s>648?8.5:s>597&&s<642?4.25:6.5
   let room=v.served?Infinity:stop-s
   for(const [line,exit] of [[282,308],[661,688]]){
     const d=line-s
     if(d<0||d>65)continue
     const phase=lightPhase(t,16)
     if(phase>=30||phase+(exit-s)/max(velocity,3)>32)room=min(room,d)
   }
   if(s<265)limit=min(limit,sqrt(8.5**2+2.1*(265-s)))
   if(s>578&&s<597)limit=min(limit,sqrt(4.25**2+2*(597-s)))
   const look=3+velocity+velocity*velocity/2.6
   const nearby=[]
   for(const c of cars){
     const a=c.bound
     if(abs(a.x-v.bound.x)<look+17&&abs(a.z-v.bound.z)<look+17)nearby.push(a)
   }
   const obstacles=[]
   if(walker)obstacles.push(walker)
   if(s>245&&s<320||s>625&&s<710)for(const c of onFoot)if(c.id===3)obstacles.push(crossingLocation(c,t))
   for(let h=0;h<=look;h+=1.15){
     const b=h?pose(s+h):v.bound
     if(nearby.some(a=>overlap(b,a,.12))||obstacles.some(p=>occupied(p.x,p.z,b,.52))){
       room=min(room,max(0,h-1.8));break
     }
   }
   // Service braking, independent of animation frame rate. Snap only
   // the last few millimetres at the platform to avoid creeping.
   const target=min(limit,sqrt(2.48*room))
   let speed=clamp(target,velocity-dt*1.85,velocity+dt*.98)
   let shift=min(room,(speed+velocity)*dt*.5)
   const next=pose(s+shift)
   if(nearby.some(a=>overlap(next,a,.035))||obstacles.some(p=>occupied(p.x,p.z,next,.30)))shift=0
   if(shift<1e-6)speed=0
   v.at+=shift;v.rolling+=shift;v.braking=speed<velocity-.001||speed<.05;v.speed=speed
   if(shift>0)v.bound=next
   if(!v.served&&v.at>=stop-.005){v.served=true;v.speed=0;v.dwell=8}
   if(v.at>L-10){v.at=10;v.bound=pose(10);v.served=false;v.trips++}
 }
 return {v,advance,occupied,at,pose,yieldCars,L}
}
const tram65=tramService65(rail)
