{
 sub(" const avatars=new Map(),citizens=[]",read('posture12.js')+"\n const avatars=new Map(),citizens=[]")
 sub(" const palmScale=girl?.943:1,orientation=phone?new T.Euler(.897,.008,-.09):null"," const palmScale=girl?.943:1,orientation=phone?mount12:null")
 sub("if(phone)q.applyEuler(orientation).add(V(30,-68,19))","if(phone)q.applyEuler(orientation).add(cradle12)")
 sub("const outer=phone?V(0,0,1):V(side,0,0)","const outer=phone?V(-1,0,0):V(side,0,0)")
 sub("if(thumb&&phone)normal=outer.clone().negate()", "if(thumb&&phone)normal=V(-.37,0,-.93).applyEuler(orientation)")
 sub("group.rotation.set(.897,.008,-.09);group.position.set(.03,-.068,.019)","group.rotation.copy(mount12);group.position.copy(cradle12).multiplyScalar(.001)")
 sub("let q=(isPalm?.92:.845)+.095*ac+.063*as","let q=(isPalm?.934:.881)+.098*ac+.063*as")
 sub("q*=j===0?.61:j===3||j===5?.934:1.","q*=j===0?.54:j===3||j===5?.866:1.")
 sub("const a=j===count-3?.702:.492","const a=j===count-3?.76:.554")
 sub("emit(p,c,-.54,-1.17)","emit(p,c,-.31,-1.17)")
 swap("   digit([[-31,31,-72,23,28]","  }else if(carry){",read('grip12.js'))
 swap("   // Relaxed fingers fan apart and curl","  }\n }\n palm8(side,",read('fingers12.js'))
 sub("citizens.push({index,restPack,activity","citizens.push({posture12:posture12(i,index,activity),index,restPack,activity")
 sub(" function poseRest(c,j,pack,k){",` function poseRest(c,j,pack,k){
  const solved=c.posture12[j],saved=solved.pose,n0=6+j*6
  if(saved){
    c.b[n0].quaternion.copy(saved[0]);c.b[n0+1].quaternion.copy(saved[1]);c.b[n0+2].quaternion.copy(saved[2]);return
  }`)
 sub("const target=pack?V(s*79,104,63)","const target=pack?V(s*76,110+solved.relax*4,62)")
 sub("const pole=pack?V(s*.84,-1,.256)","const pole=pack?V(s*(.434+.043*solved.relax),-1,-.19)")
 sub("palm.quaternion.copy(qB).invert().multiply(handQ)","palm.quaternion.copy(qB).invert().multiply(handQ)\n  solved.pose=[arm.quaternion.clone(),elbow.quaternion.clone(),palm.quaternion.clone()]")
 sub("const phone=wait*(1-T.MathUtils.smoothstep(cos(.67*t+index+.37*cos(v*.63)),.2,.67))",`const body12=c.posture12,elder12=body12.elder
 const phone=wait*(1-T.MathUtils.smoothstep(cos((.53+body12.pace*.062)*t+index+.37*cos(v*.63)),.27,.81))`)
 sub("const line=.16+.84*phone","const line=phone")
 sub(" b[1].rotation.set(attitude+.017*reply",` const restTilt12=.044*body12.pace+.021*body12[0].relax
 attitude+=elder12*(.088+.027*idle)+.018*body12.pace-.036*wait*(1-phone)
 sway+=body12.lean*(.021*walk+.041*idle)-carry*.026
 b[1].rotation.set(attitude+.017*reply`)
 sub("idle*(.055*twist+.045*lean)+.054*carry", "idle*(.055*twist+.045*lean+restTilt12)+.054*carry")
 sub(".551*readPhone+.024*walk*cos(pulse)+nod", ".551*readPhone+.024*walk*cos(pulse)+nod+.095*elder12+.028*body12.lean")
 swap(" const arm=TAU*f-.146","\n }\n if(!activity&&distance<110)",read('swing12.js'))
 sub("let t0=pulse-.56","let t0=pulse-.78")
 sub("prop.rotation.set(.064*sin(t0)*walk,.13*sin(t*.87+index),.038*lean)","prop.rotation.set(.079*sin(t0)*walk,.073*sin(t*.87+index),.027*lean)")
}
