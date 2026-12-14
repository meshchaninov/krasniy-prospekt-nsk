// A glance anticipates the coming bend while the steering follows
// the front axle. Limit hand travel to the range of a two-handed grip.
function pose41(v,bend,t,slot,i){
 const m=v.m
 if(!v.path||v.distance>86){slot.setXYZW(i,0,0,0,0);return}
 const base=m.f-m.r,a=v.bound
 const ahead=v.path.pose(v.at+clamp(v.speed*1.14+3,4,16),base,m.r)
 const diff=atan2(ahead.s*a.c-ahead.c*a.s,ahead.s*a.s+ahead.c*a.c)
 const phase=t+v.serial*5.43
 const glance=sin(phase*.731)*smooth40(.58,.95,cos(phase*.463))*(.163-.09*min(1,v.speed*.24))
 const yaw=clamp(.63*diff+.021*sin(phase*1.08)+glance,-.48,.48)
 const pitch=.012*sin(phase*1.83)+.021*cos(phase*.441)+clamp(-v.acc*.008,-.018,.036)
 const spin=.635*Math.tanh(Math.atan(bend*base)*(m.bus?6.7:15.4))
 const eye=wheelEyes41[v.body17]
 slot.setXYZW(i,yaw,pitch,spin,eye)
}
