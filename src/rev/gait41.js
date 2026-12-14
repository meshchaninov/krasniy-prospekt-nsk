 // Both feet are solved in the walker's heading frame. No state is
 // accumulated across renders, so an eye change or a pause cannot move
 // the planted foot. The same joints drive shadows and reprojection.
 const goal41=[V(),V()],hip41=V(),thigh41=new T.Quaternion(),axis41=new T.Euler()
 function legs41(c,gait,cycleLength,walk,idle,load41,body12){
  const {b,k,index,motion,feet}=c
  const {x,z,angle}=motion,step=T.MathUtils.smoothstep
  const width=30.8+3.1*body12.lean+body12.elder*2.9
  let drop=0
  for(let j=0;j<2;j++){
   const f=gait+j*.5-Math.floor(gait+j*.5),side=j?1:-1
   const stance=.556,tail=max(0,(f-stance)/(1-stance))
   const travel=cycleLength*(.5*stance-f+tail*tail*(3-2*tail))
   const release=step(f,.369,.619)*(1-step(f,.622,.838))
   const strike=1-step(min(f,1-f),.014,.105)
   const swing=sin(PI*tail)
   const pitch=walk*((.686-.104*body12.elder+.049*body12.pace)*release-.184*strike)
   const yaw=side*(.073+.087*idle+.023*body12[j].relax+.022*body12.elder)
   const co=cos(pitch),si=sin(pitch)
   // Support function of the three sole rings and the raised tread.
   // The contact point moves from the heel through the ball to the toe.
   const sole=pitch<0?max(34.08*co-18*si,33.27*co-25*si,33.87*co-21*si):
    max(34.08*co+38.7*si,33.94*co+46.8*si,32.94*co+51*si,
        31.598*co+55*si,28.288*co+60.6*si)
   const roll=33.6*si+(pitch<0?-23:53)*(1-co)
   // Lift the heel early. Let the flexing ankle carry the toe past
   // the supporting ankle at low clearance, then prepare the heel.
   const lift=walk*swing*(7.9+4.4*step(tail,.55,.85)+
     (15.2-4*body12.elder)*(1-step(tail,.06,.49)))
   const foot=feet[j],v=goal41[j]
   v.x=side*(walk*width+idle*(50+5.6*body12.pace))+sin(yaw)*roll
   v.z=walk*travel+idle*side*(17+14*sin(1.773*index))+cos(yaw)*roll
   let offsetY=0
   if(motion.curb){
    const sx=k*v.x,sz=k*(v.z+15)
    const contact=level(x+cos(angle)*sx+sin(angle)*sz,z-sin(angle)*sx+cos(angle)*sz)+.004
    offsetY=contact-motion.y+swing*max(0,.174-contact)*.89
   }
   foot.elevation=offsetY
   foot.x=k*v.x;foot.z=k*(v.z+15);foot.lift=lift/66+abs(pitch)*.54
   foot.pitch41=pitch;foot.yaw41=yaw
   v.y=sole+lift+(offsetY-.003)/k
   const n=3+j*6
   // Keep the full 158 and 151 unit link lengths. Solve the maximum
   // pelvis height from both ankles before orienting either thigh.
   hip41.copy(b[n].position).divideScalar(k).applyQuaternion(b[0].quaternion)
   v.sub(hip41)
   v.x-=b[0].position.x/k
   v.z-=b[0].position.z/k
   const limit=sqrt(max(1,308.41**2-v.x*v.x-v.z*v.z))
   const over=b[0].position.y/k-v.y-limit
   drop+=.5*(over-drop+hypot(over-drop,1.21))
  }
  b[0].position.y-=min(drop,motion.curb?24:16)*k
  for(let j=0;j<2;j++){
   const n=3+j*6,side=j?1:-1,v=goal41[j],foot=feet[j]
   // The knee tracks slightly inside the toe line. The three-unit
   // lateral difference between thigh and ankle pivots is retained.
   const heading=foot.yaw41*(.57+.23*idle)+.016*idle*load41
   const co=cos(heading),si=sin(heading)
   const across=co*v.x-si*v.z,forward=si*v.x+co*v.z,down=b[0].position.y/k-v.y
   const h=sqrt(max(1,across*across+down*down-9))
   const bank=atan2(across,down)-atan2(3*side,h)
   const bend=Math.acos(clamp((h*h+forward*forward-158*158-151*151)/(2*158*151),-.962,.9992))
   const pitch=-atan2(forward,h)-atan2(151*sin(bend),158+151*cos(bend))
   thigh41.setFromEuler(axis41.set(pitch,heading,bank,'YZX'))
   b[n].quaternion.copy(b[0].quaternion).invert().multiply(thigh41)
   b[n+1].rotation.set(bend,0,0)
   thigh41.multiply(b[n+1].quaternion).invert()
   b[n+2].quaternion.setFromEuler(axis41.set(foot.pitch41,foot.yaw41,0,'YXZ')).premultiply(thigh41)
  }
 }
