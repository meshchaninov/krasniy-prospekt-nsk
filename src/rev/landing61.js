   if(c.mode==='cross'){
     // Anticipate the riser while the shoe is still in swing. Both feet
     // traverse the edge, a half-cycle apart, with different takeoff points.
     const span61=cycleLength*k,path61=c.crossing.step61
     const origin=motion.progress61+span61*(.278-f)+15*k
     const crossing61=origin<0?-origin/span61:(path61.last-path61.first-origin)/span61
     const steps=tail>0&&crossing61>0&&crossing61<1
     const rising=origin>=0
     const quick=rising?crossing61<.5:crossing61>.5
     if(steps){
       // Draw the leg back during the lift, or bring it forward early
       // for the last part of the descent. No correction in stance.
       const advance=quick?.137:.062
       const easing=tail-advance*sin(PI*tail)*(rising?1:-1)
       v.z+=walk*cycleLength*(step(easing,0,1)-step(tail,0,1))
     }
     const ca=cos(angle),sa=sin(angle),sx=k*v.x,sz=k*(v.z+15)
     const X=x+ca*sx+sa*sz,Z=z-sa*sx+ca*sz
     const span=.094*co,tx=span*sin(angle+yaw),tz=span*cos(angle+yaw)
     const grade=(u,w)=>{
       const base=support61(u,w)
       return base>.14?base+raise61(u,w,base):base
     }
     const a=grade(X,Z),front=grade(X+tx,Z+tz),rear=grade(X-tx,Z-tz)
     // Maintain the supporting end when the shoe rocks over the lip.
     const top=max(a,front-span*max(0,-si),rear-span*max(0,si))
     offsetY=top+.004-motion.y
     if(steps){
       const h=rising?tail:1-tail
       const arc=.177*(quick?step(h,0,.335):step(h,.175,.615))
       offsetY+=max(0,arc-top)+.014*swing
     }
   }
