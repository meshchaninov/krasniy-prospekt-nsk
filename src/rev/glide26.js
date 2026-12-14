// Sweep short segments against nearby people. Resolve along the contact
// tangent, retaining the outward component when starting inside a crowd.
function step26(dt){
 let dx=vx*dt,dz=vz*dt
 if(dx*dx+dz*dz<1e-16)return
 const near=[],photo=state==='photo'
 if(!photo||fly<=1.03)for(const c of walkerBounds10){
   if(!c.e.visible)continue
   let {x:u,z:v}=c.e.position
   if(abs(u-x)>1.32||abs(v-z)>1.32)continue
   let R=photo?.568:.842
   if(!photo&&c.motion.free)R=.917
   const a=x-u,b=z-v,d=a*a+b*b
   if(d<(R+.138)**2)near.push([u,v,R,min(R*R,d)])
 }
 // Two overlapping comfort zones must leave a way out. Contract
 // only in the overlap, without admitting a step through a body.
 if(near.length>1){
   const closest=sqrt(min(...near.map(row=>row[3])))
   for(const row of near){
     row[2]=min(row[2],max(.58,closest))
     row[3]=min(row[3],row[2]*row[2])
   }
 }
 if(near.length){
   for(let j=0;j<2;j++)for(const [u,v,R] of near){
     const a=x-u,b=z-v,r=hypot(a,b)
     if(r<1e-7)continue
     const k=-(a*dx+b*dz)/r-max(0,r-R)
     if(k>0){dx+=k*a/r;dz+=k*b/r}
   }
 }
 function legal(X,Z){
   for(const [u,v,R,d] of near)if((X-u)**2+(Z-v)**2+1e-8<d)return false
   return clear(X,Z)
 }
 if(legal(x+dx,z+dz)){x+=dx;z+=dz}
 else if(dx&&legal(x+dx,z))x+=dx
 else if(dz&&legal(x,z+dz))z+=dz
}
