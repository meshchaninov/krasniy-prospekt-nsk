 // Angular variables are solved per walker in metres, with the joint rig stored in atlas units.
 const {index,phaseBias,activity,prop}=c
 const stature=k/.00257,cycleLength=clamp(475+88*(speed-1.15)+14*sin(index*26.42),433,529)
 const gait=dist/(k*cycleLength)+phaseBias,pulse=TAU*gait
 const idle=1-walk,breathe=sin(t*1.9+offset),rest=sin(t*.86+offset)
 const lean=sin(t*.46+.84*index),twist=sin(v*.512+offset*1.1)
 const wait=activity===1?1:0, carry=activity===2?1:0
 const hipTurn=walk*.084*cos(pulse)+.041*lean*idle
 const bounce=walk*(10.4*cos(2*pulse-PI)-18.7)
 const shift=idle*(11*lean+8*sin(index*1.3321))-walk*12.7*sin(pulse-.108)
 b[0].position.set(k*shift,(338.7+bounce+idle*.49*breathe)*k,0)
 b[0].rotation.set(0,hipTurn,.028*walk*sin(pulse+.14)+idle*.024*lean,'YXZ')
 let attitude=.039+.028*sin(index*3.7)+.034*walk+.11*wait+.04*breathe*idle
 let sway=.03*walk*sin(pulse+.29)+idle*(.04*rest-.03*lean)
 b[1].rotation.set(attitude,-hipTurn*2.3+idle*(.09*twist+.051*lean)+.054*carry,sway)
 let glance=.245*sin(v*.317+index)+.18*sin(v*.77+index)*idle
 let readPhone=wait*(.55+.45*T.MathUtils.smoothstep(sin(v*.26),-.74,-.15))
 b[2].rotation.set(-attitude*.69+.064*sin(v*.343)+.54*readPhone+.03*walk*cos(pulse),glance*(1.-readPhone)-.20*readPhone+.061*walk*cos(pulse),-sway*.81+idle*.044*sin(v*.32))
 for(let j=0;j<2;j++){
 const n=3+j*6,f=(gait+j*.5)%1,side=j?1:-1
 const stance=.556,tail=max(0,(f-stance)/(1.-stance))
 const travel=cycleLength*(.5*stance-f+tail*tail*(3.-2*tail))
 const push=T.MathUtils.smoothstep(f,.374,.578)*(1-T.MathUtils.smoothstep(f,.58,.864))
 const heel=1.-T.MathUtils.smoothstep(min(f,1.-f),.017,.113)
 const swing=sin(PI*tail)
 const toeAngle=(.57*push-.163*heel)*walk
 // Keep the extreme toe or heel on the paving as the ankle rolls through the support phase.
 const lift=walk*swing*(.58+.42*cos(PI*tail))
 const ankle=33.5*cos(toeAngle)+(toeAngle>0?56:-23)*sin(toeAngle)+66*lift
 const targetZ=travel*walk+idle*side*(17+14*sin(1.773*index))+.79*side*36*hipTurn+stepOffset(toeAngle)
 const targetY=b[0].position.y/k+2-ankle+side*36*b[0].rotation.z
 const long=hypot(targetY,targetZ),reach=clamp(long,104,308.999)
 const knee=Math.acos(clamp((reach*reach-158*158-151*151)/(2*158*151),-1,1))
 const hip=-atan2(targetZ,targetY)-atan2(151*sin(knee),158+151*cos(knee))
 let lateral=side*(walk*(-.024)+.043*idle)-shift/300-b[0].rotation.z
 b[n].rotation.set(hip,-hipTurn,lateral,'YZX')
 b[n+1].rotation.x=knee
 b[n+2].rotation.set(toeAngle-hip-knee,side*(.064+.074*idle),-lateral-b[0].rotation.z)
 const foot=c.feet[j]
 foot.z=k*(targetZ+15-side*36*hipTurn)
 foot.x=k*side*(40+300*(idle*.043-walk*.024))
 foot.lift=lift+abs(toeAngle)*.54
 // Palm and elbow trajectories are out of phase with the leg on the same side.
 const hold=wait&&j===0,load=carry&&j===1
 const arm=TAU*f+.078,energy=(.26+.046*sin(index*1.77))*walk
 const relaxed=.08+.023*side+.045*rest
 let elbow=-.18-.17*walk+.094*walk*cos(arm)-.074*idle*twist
 let shoulder=energy*cos(arm)+relaxed
 if(hold){shoulder=-.29-.10*readPhone;elbow=-1.78-.128*readPhone}
 if(load){shoulder*=.59;elbow=-.168-.046*walk}
 b[n+3].rotation.set(shoulder,hold?.36:side*-.032,side*(load?.165:hold?.09:.052+.019*sin(arm)*walk),'ZXY')
 b[n+4].rotation.set(elbow,0,hold?.18:side*.012)
 b[n+5].rotation.set(hold?1.12:load?-shoulder-elbow-attitude:.07*sin(arm)*walk,hold?-.24:0,hold?-.05:load?-.151:0)
 }
 if(prop){
 prop.visible=distance<46
 if(prop.visible&&carry){
 let t0=6.9*t+index
 prop.rotation.set(.064*sin(t0)*walk,.13*sin(t*.87+index),.038*lean)
 }
 }
 function stepOffset(theta){return 25*sin(theta)}
 }

