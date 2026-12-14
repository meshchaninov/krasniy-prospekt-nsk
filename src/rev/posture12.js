 // The phone, its screen, and the gripping fingers share this reference frame.
 // The grip surrounds the bottom half of the handset, with the thumb on the glass.
 const mount12=new T.Euler(2.611,.028,-.086,'YXZ')
 const cradle12=V(45,77,34).applyEuler(mount12)
 const gripInv12=new T.Quaternion().setFromEuler(mount12).invert()
 const rotate12=new T.Euler(),q12=new T.Quaternion(),wrist12=V()
 function posture12(model,id,activity){
   // Build each person's posture constants once, independently of street RNG.
   const elder=model===6?.99:model===2?.544:model===4?.26:0
   const pace=sin(id*1.77),lean=sin(id*2.51+.81),sway=sin(id*4.73+1.21)
   const lively=activity===2?.942:1
   const p={elder,pace,lean,eyeUnits:116-dimensions[model][1]-47*(model===6?.88:1)}
   for(let j=0;j<2;j++){
     const s=j?1:-1,relax=sin(id*1.771+s*2.1)
     const pocket=(id%7===3||id%7===0||id%7===5)&&(id%2===j)
     p[j]={relax,habit:pocket?1:0,
      shoulder:.112+.067*relax+.032*s*lean,
      arc:lively*(.248+.048*pace+.024*s*sway-.042*elder),
      flex:.33+.093*relax+.071*elder+.033*s*lean,
      wrist:-.219+.126*relax,gesture:id%2===j?1:.32,
      phase:-.134+.064*sin(id+s)+.058*elder}
   }
   return p
 }
 function read12(c,raise,drift,breath,tilt){
   const b=c.b,upper=b[6],lower=b[7],wrist=b[8],head=b[2]
   // Express the desired screen angle in the reader's chest frame. Counter
   // rotation makes the phone follow the palm without flipping when lowered.
   const pitch=.952-(.148+.22*c.posture12.elder)*raise+.038*breath-.85*tilt
   const yaw=-.214+.057*drift
   q12.copy(upper.quaternion).multiply(lower.quaternion).invert()
   wrist.quaternion.setFromEuler(rotate12.set(pitch,yaw,-.087+.036*drift,'YXZ'))
   wrist.quaternion.multiply(gripInv12).premultiply(q12)
   // Locate the real screen centre after arm swing and aim the eyes from
   // the neck pivot. Looking away releases the gaze before lowering the hand.
   if(raise>.001){
    wrist12.set(0,.011,0).applyQuaternion(c.prop.quaternion).add(c.prop.position)
    wrist12.applyQuaternion(wrist.quaternion).add(wrist.position)
      .applyQuaternion(lower.quaternion).add(lower.position)
      .applyQuaternion(upper.quaternion).add(upper.position).sub(head.position)
    let range=hypot(wrist12.x,wrist12.z)
    let down=atan2(-wrist12.y,range)+Math.asin(min(.8,c.k*c.posture12.eyeUnits/wrist12.length()))-.123
    let toward=atan2(wrist12.x,wrist12.z)
    let focus=T.MathUtils.smoothstep(raise,.218,.994)
    head.rotation.x+=focus*(clamp(down,.258,.788)-head.rotation.x)
    head.rotation.y+=focus*(clamp(toward,-.441,.201)-head.rotation.y)
    head.rotation.z+=.042*focus*drift
   }
 }
