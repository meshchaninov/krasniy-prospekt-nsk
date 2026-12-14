 // Solve a resting elbow in torso space for a folded arm or hand on webbing.
 function poseRest(c,j,pack,k){
  const b=c.b,n=6+j*6,arm=b[n],elbow=b[n+1],palm=b[n+2],s=j?1:-1
  const target=pack?V(s*55,72,69):V(-s*49,j?103:66,j?82:76)
  const aim=target.multiplyScalar(k).sub(arm.position)
  const len=aim.length(),dir=aim.clone().normalize()
  const pole=pack?V(s*.394,-1,.23):V(s*.21,-.77,.67)
  pole.addScaledVector(dir,-dir.dot(pole)).normalize()
  const u=elbow.position.length(),v=palm.position.length()
  const along=(u*u+len*len-v*v)/(2*len)
  const bend=dir.multiplyScalar(along).addScaledVector(pole,sqrt(max(0,u*u-along*along)))
  const qA=new T.Quaternion().setFromUnitVectors(elbow.position.clone().normalize(),bend.clone().normalize())
  const qB=new T.Quaternion().setFromUnitVectors(palm.position.clone().normalize(),aim.sub(bend).normalize())
  const handZ=pack?V(s,0,.11):V(0,1,0)
  const handY=pack?V(s*.27,-.97,.18).normalize():V(s,j?.06:-.28,j?.52:.67).normalize()
  const handX=V().crossVectors(handY,handZ).normalize()
  handZ.crossVectors(handX,handY)
  const handQ=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(handX,handY,handZ))
  arm.quaternion.copy(qA)
  elbow.quaternion.copy(qA).invert().multiply(qB)
  palm.quaternion.copy(qB).invert().multiply(handQ)
 }

