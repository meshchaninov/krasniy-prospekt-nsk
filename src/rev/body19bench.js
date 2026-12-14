 // Support the palms on the actual thigh axes, including the asymmetry
 // of the shanks. Spread the hands slightly and let one trail the other.
 const {target,pole}=grip19
 if(index===6&&j===0){
   target.set(-109,-6,46)
   orient19(.28,.8,-.64,.12,-1,-.16)
 }else{
   const bias=c.posture12[j].relax
   const slide=103+6*bias+3.4*weight+4*a*nod
   target.set(a*(10+2*bias),-slide,45.8+.92*bias).applyQuaternion(b[n].quaternion)
   target.addScaledVector(b[n].position,1/k)
   orient19(a*(.117+.081*bias-sin(spread)),.026+cos(hip)+.022*nod,-1,.174+.093*bias,a,.174*a)
 }
 pole.set(a*(.42+.068*weight*a),-1,-.62)
 arm19(c,j,true)
