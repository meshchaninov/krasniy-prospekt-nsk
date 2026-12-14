  // The road paint and stop stations stay registered to the surveyed guide.
  // A separate rear-axle rail rounds short joins in the guide, then is
  // re-sampled in metres. The body rotates around this rolling contact.
  const count=Math.ceil(L*2),step=L/count,rail=[],stations=[0]
  if(!closed){
   const kernel=[],source=[],sigma=4.1,span=Math.ceil(3.65*sigma/step)
   let norm=0
   for(let j=-span;j<=span;j++)norm+=kernel[j+span]=exp(-.5*(j*step/sigma)**2)
   for(let i=-span;i<=count+span;i++)source.push(sample(i*step))
   for(let i=0;i<=count;i++){
    let x=0,z=0
    for(let j=0;j<kernel.length;j++){
     const p=source[i+j],w=kernel[j]
     x+=w*p[0];z+=w*p[1]
    }
    x/=norm;z/=norm
    if(i)stations.push(stations[i-1]+hypot(x-rail[i-1].x,z-rail[i-1].z))
    rail.push({x,z})
   }
  }
  const radius=closed?hypot(pts[0].x-.6,pts[0].z+1.1):0
  const scale=closed?TAU*radius/L:stations[count]/L
  // Uniform cubic B-spline. Evaluate position, tangent and curvature from
  // the same polynomial so steering never samples a different bend.
  const px=[],pz=[],spacing=scale*step
  if(!closed){
   let i=1
   for(let k=-2;k<=count+2;k++){
    let at=k*spacing
    while(i<count&&stations[i]<at)i++
    const u=(at-stations[i-1])/(stations[i]-stations[i-1]),p=rail[i-1],q=rail[i]
    px.push(p.x+u*(q.x-p.x));pz.push(p.z+u*(q.z-p.z))
   }
  }
  function pose(at,base=2.68,rear=-base*.5){
   if(closed){
    const angle=TAU*at/L-Math.atan2(-rear,radius),s=sin(angle),c=cos(angle)
    return {x:.6+radius*s-rear*c,z:-1.1+radius*c+rear*s,s:c,c:-s,bend:1/radius}
   }
   let h=(at+rear/scale)/step,i=clamp(floor(h),0,count-1),t=h-i
   let a=i+1,b=i+2,c=i+3,d=i+4
   const ax=(px[a]+4*px[b]+px[c])/6,bx=(px[c]-px[a])*.5,
         cx=(px[a]-2*px[b]+px[c])*.5,dx=(px[d]-px[a]+3*(px[b]-px[c]))/6
   const az=(pz[a]+4*pz[b]+pz[c])/6,bz=(pz[c]-pz[a])*.5,
         cz=(pz[a]-2*pz[b]+pz[c])*.5,dz=(pz[d]-pz[a]+3*(pz[b]-pz[c]))/6
   const vx=bx+t*(2*cx+t*3*dx),vz=bz+t*(2*cz+t*3*dz),l=sqrt(vx*vx+vz*vz),s=vx/l,f=vz/l
   const bend=(f*(2*cx+6*t*dx)-s*(2*cz+6*t*dz))/(l*l)
   return {x:ax+t*(bx+t*(cx+t*dx))-rear*s,z:az+t*(bz+t*(cz+t*dz))-rear*f,s,c:f,bend}
  }
  // Back-propagate curvature limits in squared speed. Include the driver's
  // reaction and brake ramp in the lookahead, even across long transitions.
  function speeds(bus){
   const cap=new Float32Array(count+1)
   const lateral=bus?1.47:2.05,brake=bus?1.28:1.68
   for(let i=count;i>=0;i--){
    const p=pose(i*step,2.68,bus?-2.76:-1.32)
    const k=abs(p.bend),rad=hypot(p.x-.6,p.z+1.1)
    const limit=bus?7.45:closed?10:8.9
    const approach=limit+.11*max(0,rad-79)
    cap[i]=min(225,approach*approach,lateral/max(.0001,k),i===count?225:cap[i+1]+2*brake*spacing)
   }
   return cap
  }
  const auto=speeds(false),transit=speeds(true)
  function cruise(at,bus){
   let h=clamp(at/step,0,count),i=min(count-1,floor(h)),cap=bus?transit:auto
   return sqrt(cap[i]+(h-i)*(cap[i+1]-cap[i]))
  }

