{
 sub('[-32,-87,.85]','[-38.5,-88.5,.85]')
 sub('block(0,0,1.14,.62)\n   const color=','block(0,0,1.35,.77)\n   const color=')
 sub('   // The north-west box stands on asphalt, below the raised pavers.\n   const toe=id===1?-.004:.167','   const toe=.167')
 // Advance the right indicator before the tangent point at an exit.
 sub('v.turn=!r.closed&&rad>57&&rad<94&&a.x*a.s+a.z*a.c>0',`v.turn=!r.closed&&rad<94&&a.x*a.s+a.z*a.c>0
   if(!r.closed&&rad<85){
    const ahead=r.pose(v.at+clamp(s*2.15,10,23),v.m.f-v.m.r,v.m.r)
    const exiting=ahead.x*ahead.s+ahead.z*ahead.c>0&&hypot(ahead.x-.6,ahead.z+1.1)>rad+2
    v.turn=exiting&&(v.turn||ahead.bend<-.001)
   }`)
 sub('now+v.serial*.133)%.94<.44','now+v.serial*.133)%(.814+.049*cos(v.serial*5))<.395')
 sub('v.speed=v.vel\n  }\n }\n return {cars,moving,routes,tick,overlap,gates}',`v.speed=v.vel
   // Substep sprung mass separately from the wheel carriers. Load
   // transfers over several frames, including a small rebound on release.
   if(!v.ride37)v.ride37={pitch:0,roll:0,vp:0,vr:0}
   let h=v.ride37,f=v.bus?7.25:9.85
   let pitch=clamp(-v.acc*(v.bus?.00395:.00328),-.013,.016)
   let roll=clamp(v.bound.bend*v.speed*v.speed*(v.bus?.0082:.0063),-.023,.023)
   h.vp+=dt*(f*f*(pitch-h.pitch)-1.36*f*h.vp)
   h.vr+=dt*(f*f*(roll-h.roll)-1.54*f*h.vr)
   h.pitch+=dt*h.vp;h.roll+=dt*h.vr
  }
 }
 return {cars,moving,routes,tick,overlap,gates}`)
 swap('   let pitch=clamp(-v.acc*.0031','   root.position.set(a.x,v.elevation',`   let pitch=(v.ride37?.pitch||0)+.00086*(sin(phase)+.39*sin(phase*1.79))*travel
   let roll=v.ride37?.roll||0`)
}
