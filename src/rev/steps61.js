// Phase-lock the stance centres to the two kerb lines. Each actor
// has an integer number of steps between the edges. The end steps lie
// either side of the kerb, without a mid-stance change of height.
function measure61(actor,k,period){
 const {p,q}=actor,dx=q[0]-p[0],dz=q[1]-p[1],length=hypot(dx,dz),nx=dx/length,nz=dz/length
 const raised=d=>level(p[0]+nx*d,p[1]+nz*d)>.09
 function find(start,dir){
   let lo=start,hi=start
   for(let j=0;j<28&&raised(hi);j++)hi+=dir*.2
   for(let j=0;j<9&&!raised(lo);j++)lo-=dir*.2
   if(raised(hi)||!raised(lo))return start
   for(let j=0;j<15;j++){
     const mid=(lo+hi)/2
     if(raised(mid))lo=mid;else hi=mid
   }
   return (lo+hi)*.5
 }
 const first=find(0,1),last=find(length,-1)
 const span=last-first
 const count=max(1,Math.round(span/(k*period*.5)))
 return {first,last,nx,nz,period:2*span/(count*k)}
}
function align61(c,period,t){
 const route=c.crossing,m=c.motion
 const profile=route.step61??=measure61(route,c.k,period)
 const {nx,nz,first,last}=profile
 const u=(m.x-route.p[0])*nx+(m.z-route.p[1])*nz
 const {rev}=crossingPhase(route,t)
 m.progress61=rev?last-u:u-first
 m.road61=min(u-first,last-u)
 return profile.period
}
// Distance positive on the footway. The top face projects 105 mm into
// the street. A passing foot starts to rise before its toe reaches it.
function support61(x,z){
 const bank=kerbs12.get(floor(x/4)+512*floor(z/4))
 let high=level(x,z)
 if(!bank)return high
 for(const edge of bank){
   const dx=x-edge.x,dz=z-edge.z
   const u=abs(dx*edge.c-dz*edge.s)-edge.half
   const d=abs(dx*edge.s+dz*edge.c)-.108
   if(u>.129||d>.129)continue
   const range=hypot(max(0,u),max(0,d))
   high=max(high,edge.y*(1-T.MathUtils.smoothstep(range,.011,.124)))
 }
 return high
}
