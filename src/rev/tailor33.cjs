{
 // Work in the existing fitted panel. Preserve the traced edge, the arm
 // bind points and the inside of every sleeve at or below the bicep.
 swap('   const reach=(x3-x)*(1-.78*under)',' // Independent front and back shells share the same seam.',read('tailor33.js'))
 sub(' Vtx.push(xx*k,(691-py-hem)*k,zz*k)',` // The outside of a sweater slopes off the clavicle. Carry a small
 // habitual tilt on the torso so the sewn-in sleeve takes it up too.
 if(region==='body'&&bone===1&&py<181){
   const span33=step(abs(xx),24,60)*(1-step(py,142,181))
   hem+=span33*(1.94*sin(identity*2.23+1.27)*Math.sign(xx)+(i===6?-4.27:1.13))
 }
 Vtx.push(xx*k,(691-py-hem)*k,zz*k)`)
 // Insert before, not inside, the posture31 substitution so that its
 // in-memory comparison can still reverse that entire block.
 sub(" if(region==='arm'&&py>=215){",` if(region==='arm'&&py>=215&&py<279){
   // A pressed inner edge at the rib cage and an eased outer section.
   // The back of the triceps is fuller than the front of the upper arm.
   const band33=1-step(py,216,267)
   const edge33=max(0,sign*d)
   const cut33=(girl?5.94:3.73)-clamp((width-1)*17,-.74,1.32)
   const dart33=.88*sin(py*.233+2.41*f+identity*1.12)
   xx-=sign*edge33*band33*(cut33+dart33)
   zz-=f*edge33*band33*(1.52+.72*f)
 }
 if(region==='arm'&&py>=215){`)
 sub('shadow*=1.-.27*step(py,159,190)',`if(attach29){
      const inside33=step(-sign*d,.16,.86)
      const edge33=step(py,144,193)*(1-step(py,201,219))
      shadow*=1.-.098*inside33*edge33
    }
    shadow*=1.-.27*step(py,159,190)`)
}
