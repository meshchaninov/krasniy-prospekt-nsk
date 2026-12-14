{
 // Centre the long vehicle's swept path between the two adjacent exit lanes.
 sub('[-72.2,38.2],...sw(1)','[-72.73,37.92],...sw(1)')
 swap('  function pose(s,base=2.68){','  const path={L,extra,core,pose', read('lane37.js'))
 sub('const path={L,extra,core,pose','const path={L,extra,core,cruise,scale,pose')
 sub('let o=v.path.pose(t,v.m.f-v.m.r)','let o=v.path.pose(t,v.m.f-v.m.r,v.m.r)')
 sub('v.speed=path.closed?v.limit:8.4','v.speed=min(path.closed?v.limit:8.4,path.cruise(t,v.bus));v.roll37=new Float64Array(4)')
 sub('v.speed=min(8.4,sqrt(4*gap))','v.speed=min(v.speed,sqrt(4*gap))')
 sub('cap=rad<83?min(v.limit,v.bus?7.45:r.closed?10:8.9):v.limit','cap=min(v.limit,r.cruise(v.at,v.bus),r.cruise(v.at+s*.68,v.bus))')
 sub('let shift=dt*v.vel,q=v.at+shift','let shift=dt*v.vel,q=v.at+shift/v.path.scale')
 sub('}else{v.at=q;v.bound=b;v.dist+=shift}',` }else{
    if(shift>0){
     const a=v.bound,m=v.m,da=atan2(a.c*b.s-a.s*b.c,a.c*b.c+a.s*b.s)
     // Wheel speeds are the longitudinal and lateral components of a
     // rigid body's velocity about the rear axle, integrated per substep.
     for(let i=0;i<4;i++){
      const along=shift+(i<2?1:-1)*m.axle*da,across=(i&1)?0:(m.f-m.r)*da
      v.roll37[i]+=sqrt(along*along+across*across)
     }
    }
    v.at=q;v.bound=b;v.dist+=shift
   }`)
 swap('   let bend=0\n   if(v.path){','   let pitch=clamp(-v.acc','   const bend=a.bend||0')
 sub('side*v.dist/r+restingAngle','side*(v.roll37?v.roll37[(side===1?2:0)+(z===m.r?1:0)]:0)/r+restingAngle')
}
