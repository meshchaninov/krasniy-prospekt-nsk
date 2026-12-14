 // Smaller asymmetries at the shoulder persist during the transition to rest.
 const style=body12[j],arm=TAU*f+style.phase
 const sweep=cos(arm),lag=sin(arm),wave=style.arc*walk
 const halfBeat=style.relax*.55+.45*rest
 let swing12=wave*(sweep+.113*(sweep*sweep*2.-1.))
 let shoulder=style.shoulder+swing12+.031*rest
 let elbow=-style.flex-walk*(.105+.145*elder12)+walk*(.094*sweep+.048*lag)-.063*idle*twist
 let yaw=side*(.044+.085*style.relax)
 let out=side*(.041+.021*style.relax+.025*lag*walk)
 let hinge=side*(.005+.018*halfBeat)
 let wrist=.132+.069*lag*walk+.034*halfBeat
 let turn=side*(style.wrist+.159*sweep*walk)
 let roll=side*(-.024-.031*style.relax)
 if(hold&&distance<46){
   const lift=phone,raise=T.MathUtils.smoothstep(lift,0,.94)
   const drift=.58*lean+.42*twist
   shoulder=-.058-.242*raise+.037*drift
   elbow=-1.162-.795*raise+.043*rest
   b[n+3].rotation.set(shoulder,.37+.061*drift,-.049,'ZXY')
   b[n+4].rotation.set(elbow,.064,.056+.059*raise)
   read12(c,lift,drift,breathe,attitude)
 }else{
   if(load){
     // Keep the load below the hand. Small wrist compensation lets the bag
     // swing behind the arm without moving the hand away from the handle.
     shoulder=.049+.566*swing12+.017*rest
     elbow=-.177-.036*walk+.018*twist
     yaw=-.041
     out=.139+.017*lag*walk;hinge=.014
     wrist=-shoulder-elbow-attitude+.025*lag*walk
     turn=.01*rest;roll=-.154-sway
   }else{
     if(style.habit&&idle>0){
       // One elbow drifts back toward a jacket opening as weight shifts.
       const settle=idle*(.86+.14*lean)*(1-.58*reply)
       shoulder+=.139*settle
       elbow-=.409*settle
       yaw-=side*.108*settle
       hinge-=side*.082*settle
       turn+=side*.268*settle
       wrist+=.136*settle
     }
     if(reply>.001){
       // One hand stresses a phrase and then subsides. The quieter arm
       // counterbalances it instead of mirroring the speaker's gesture.
       const pulse12=.728+.235*sin(4.02*t+index)+.064*nod
       const raise=reply*style.gesture*(1-.47*walk)
       const arc=raise*pulse12
       shoulder-=.26*arc
       elbow-=1.324*arc
       yaw+=side*(-.258*raise+.142*arc*twist)
       out+=side*(.102*arc+.034*raise)
       hinge-=side*.038*raise
       wrist+=.175*raise+.109*arc*rest
       turn+=side*(.949*arc+.17*raise*lean)
       roll+=side*(.11*arc+.036*raise)
     }
   }
   b[n+3].rotation.set(shoulder,yaw,out,'ZXY')
   b[n+4].rotation.set(elbow,0,hinge)
   b[n+5].rotation.set(wrist,turn,roll)
 }
