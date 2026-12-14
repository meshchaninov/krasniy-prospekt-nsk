   // Test the player's position against the swept front of this vehicle.
   // A straight ray along the current heading misses someone on a bend
   // and can stop the car for people standing on the adjoining pavement.
   if(walker){
    const X=walker.x-a.x,Z=walker.z-a.z,D2=X*X+Z*Z
    const range=11+a.l+s*(1.24+s/3.78)
    if(D2<range*range&&X*a.s+Z*a.c>-.47){
     const d=sqrt(D2)
     // Distance to first contact is bounded below by the chord length
     // minus the bumper reach. Long vehicles need the full corner arc.
     const start=max(0,d-a.l-1.55),end=min(range,1.48*d+1.5)
     for(let ahead=start;ahead<end;ahead+=.42){
      const p=ahead===0?a:r.pose(v.at+ahead/r.scale,v.m.f-v.m.r,v.m.r)
      const dx=walker.x-p.x,dz=walker.z-p.z,along=dx*p.s+dz*p.c
      if(along<-.26)break
      if(along>a.l+.61)continue
      const side=max(0,abs(dx*p.c-dz*p.s)-a.w)
      if(side*side+max(0,along-a.l)**2>.61**2)continue
      slow(ahead+max(-.18,along-a.l),0,1.63)
      break
     }
    }
   }
