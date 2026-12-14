 const grip19={target:V(),pole:V(),shoulder:V(),dir:V(),bend:V(),axis:V(),fore:V(),
   x:V(),y:V(),z:V(),basis:new T.Matrix4(),palm:new T.Quaternion(),a:new T.Quaternion(),b:new T.Quaternion()}
 // The fingertips run along local -Y. Aim the metacarpals first, then
 // project the back of the hand onto the remaining perpendicular plane.
 function orient19(yx,yy,yz,xx,xy,xz){
   const {x,y,z,palm,basis}=grip19
   y.set(yx,yy,yz).normalize()
   x.set(xx,xy,xz)
   x.addScaledVector(y,-x.dot(y)).normalize()
   z.crossVectors(x,y)
   palm.setFromRotationMatrix(basis.makeBasis(x,y,z))
 }
 // Common two-link reach, in the rib cage or pelvis frame. Shoulder,
 // elbow and wrist rotations only. Use fixed scratch storage for the crowd.
 function arm19(c,j,seated){
   const {target,pole,shoulder,dir,bend,axis,fore,palm,a,b}=grip19
   const k=c.k,n=6+j*6,spine=c.b[1],upper=c.b[n],elbow=c.b[n+1],hand=c.b[n+2]
   shoulder.copy(upper.position)
   if(seated)shoulder.applyQuaternion(spine.quaternion).add(spine.position)
   shoulder.divideScalar(k)
   dir.subVectors(target,shoulder)
   const u=elbow.position.length()/k,v=hand.position.length()/k
   const reach=clamp(dir.length(),abs(u-v)+.05,u+v-.05)
   dir.normalize()
   pole.addScaledVector(dir,-dir.dot(pole)).normalize()
   const run=(u*u+reach*reach-v*v)/(2*reach)
   bend.copy(dir).multiplyScalar(run).addScaledVector(pole,sqrt(max(0,u*u-run*run)))
   fore.copy(dir).multiplyScalar(reach).sub(bend).normalize()
   a.setFromUnitVectors(axis.copy(elbow.position).normalize(),bend.normalize())
   b.setFromUnitVectors(axis.copy(hand.position).normalize(),fore)
   if(seated)upper.quaternion.copy(spine.quaternion).invert().multiply(a)
   else upper.quaternion.copy(a)
   elbow.quaternion.copy(a).invert().multiply(b)
   hand.quaternion.copy(b).invert().multiply(palm)
 }
 function rest19(c,t,folded,beat,lead,attention,nod,breathe,lean,twist,walk){
   const {target,pole,palm,axis}=grip19
   const id=c.index,step=T.MathUtils.smoothstep
   if(folded){
     // A beat in the conversation releases the upper hand. It clears the
     // other sleeve before rolling palm up, then settles as the listener replies.
     const turn=sin(beat-.19)*(lead?1:-1)
     const stress=sin(3.78*t+id+.43*twist)
     const open=attention*step(turn,-.127,.917)*(.878+.087*stress+.035*lean)
     const free=open*(1-open)
     const lift=2.32*breathe+1.81*twist+9*nod
     target.set(-49+56*open+1.72*lean,113+lift+(25+6*stress)*open,88+45*open+30*free)
     pole.set(.21-.072*open,-.77,.67-.083*open)
     orient19(1-.28*open,.06-.49*open+.05*twist,.598-1.262*open,-.598,-1.26*open,1-.21*open)
     arm19(c,1,false)
     // Keep the lower hand under the moving elbow. The upper arm is
     // expressed in chest space, so the support never lags a frame behind.
     target.copy(c.b[13].position).applyQuaternion(c.b[12].quaternion).add(c.b[12].position).divideScalar(c.k)
     target.x-=9.5+2*open
     target.y-=33-.41*lift
     target.z+=16+4.5*open
     pole.set(-.21-.048*open,-.77,.63+.04*open)
     orient19(-1,-.28-.083*open+.038*breathe,.67-.028*lean,-.67,.16*open,-1)
     arm19(c,0,false)
   }else{
     // The pack strap is attached to the spine. Move the grip along the
     // two webbing segments flanking y=.282, compensating for wrist roll.
     const s=c.restPack,j=+(s>0),relax=c.posture12[j].relax
     const settle=step(sin(.816*t+id*1.791+.33*twist),.324,.996)
     const tug=settle*(.81+.19*breathe)
     const h=.292+.011*relax+.006*breathe+.038*tug+.004*lean
     const d=h-.282,fit=clamp(c.k*387,.918,1.088)
     const tilt=-.094+.036*twist-.044*tug
     orient19(s,-.202-.125*tug+.04*lean,tilt,-tilt,.06*s*twist,s)
     target.set(s*(.122-d*(d>0?.01887:.06579)),h,.119-d*(d>0?.07547:-.18421)).multiplyScalar(fit)
     target.x+=.003*s
     target.z+=.024
     axis.set(.005*s,-.074,.014).applyQuaternion(palm)
     target.sub(axis).divideScalar(c.k)
     pole.set(s*(.534+.039*relax+.059*tug+.036*lean),-1,-.17+.088*twist+.09*walk)
     arm19(c,j,false)
   }
 }
