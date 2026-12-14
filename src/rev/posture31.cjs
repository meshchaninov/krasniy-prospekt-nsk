{
sub(' function orient19(yx,yy,yz,xx,xy,xz){',` // Reuse local vectors while solving the two free sleeves in the pelvis frame.
 const elbow31=V(),wrist31=V(),tip31=V(),basis31=new T.Quaternion()
 function orient19(yx,yy,yz,xx,xy,xz){`)
sub('   b[n+3].rotation.set(shoulder,yaw,out,\'ZXY\')\n   b[n+4].rotation.set(elbow,0,hinge)\n   b[n+5].rotation.set(wrist,turn,roll)',`
   const humerus=b[n+3],forearm=b[n+4],palm=b[n+5]
   if(!load){
     const dimensions31=o.userData.suit23[0]
     const girth31=dimensions31>=8?lineup[dimensions31-8][5]:dimensions[dimensions31][3]
     const hem31=dimensions31>=8?lineup[dimensions31-8][6]:dimensions[dimensions31][4]
     const coat31=T.MathUtils.smoothstep(hem31,324,358)
     const gesture31=reply*style.gesture*(1-.47*walk)
     const settle31=style.habit*idle*(1-.58*reply)
     // The elbow already rests fifteen units outside the shoulder in
     // bind pose. Let its abduction follow the fitted torso and relax
     // through mid-stance. The wrist lags behind the forward sweep.
     shoulder+=.062*walk+.022*idle-.018*style.relax
     elbow+=.031*walk-.037*lag*walk
     yaw+=side*(-.086-.052*style.relax-.042*walk*lag+.032*settle31)
     out=side*(-.041+.396*(girth31-1.)+.022*halfBeat-.019*walk*lag+
       .062*settle31+.12*gesture31)
     hinge=side*(.014-.038*settle31)
     wrist-=.044+.026*walk*lag
     roll+=side*(.052-.027*walk*sweep)
     humerus.rotation.set(shoulder,yaw,out,'ZXY')
     forearm.rotation.set(elbow,0,hinge)
     palm.rotation.set(wrist,turn,roll)
     // The waist follows the pelvis while the shoulders turn with the
     // rib cage. Evaluate the palm in pelvis space, including that twist.
     const spine31=b[1]
     const upper31=basis31.copy(spine31.quaternion).multiply(humerus.quaternion)
     elbow31.copy(humerus.position).applyQuaternion(spine31.quaternion)
        .add(spine31.position).add(tip31.copy(forearm.position).applyQuaternion(upper31)).divideScalar(k)
     upper31.multiply(forearm.quaternion)
     wrist31.copy(palm.position).applyQuaternion(upper31).divideScalar(k).add(elbow31)
     tip31.set(0,-45,3).applyQuaternion(palm.quaternion).applyQuaternion(upper31).add(wrist31)
     const gap31=T.MathUtils.smoothstep(abs(wrist31.z),18,69)
     const hand31=T.MathUtils.smoothstep(abs(tip31.z),24,69)
     const hip31=1.41*(1.-T.MathUtils.smoothstep(abs(tip31.z),13,33))
     const rim31=hip31+89.34+max(0,girth31-1)*54+3.89*coat31-16*gap31
     const leg31=hip31+92.8+max(0,girth31-1)*24+4.78*coat31+2*idle-21*hand31
     const ease31=.32*halfBeat+1.24*lag*walk+1.5*style.relax
     // Blend the two clearance limits near their intersection to avoid
     // a sharp change in lateral velocity as the palm passes the cuff.
     const outer31=(rim31-side*wrist31.x)/108,inner31=(leg31-side*tip31.x)/148
     const delta31=.5*(outer31+inner31+hypot(outer31-inner31,.021))
     const adjust31=clamp(delta31+ease31/111,-.17*(1-gesture31),.473)
     const share31=.391*adjust31-.019
     const distribute31=.5*(share31+hypot(share31,.014))
     out+=side*distribute31
     hinge+=side*(adjust31-1.82*distribute31)
     roll+=side*(.012*hip31-.11*adjust31)
   }
   humerus.rotation.set(shoulder,yaw,out,'ZXY')
   forearm.rotation.set(elbow,0,hinge)
   palm.rotation.set(wrist,turn,roll)`)
sub(" if(join29>=0&&row>join29){",` if(region==='arm'&&py>=215){
   // Compression on the inside of the sleeve where it meets the side
   // seam. The elbow bends in the deeper fore-aft section of the cloth.
   let pinch31=step(py,141,222)*(1-step(py,316,351))
   let inside31=max(0,-sign*d),outside31=max(0,sign*d)
   xx+=sign*pinch31*(7.41*inside31**2-1.96*outside31)
   zz+=pinch31*f*.63
 }
 if(join29>=0&&row>join29){`)
}
