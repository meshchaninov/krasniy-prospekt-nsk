 // Layer bent locks in scalp coordinates. Each row samples the same
 // underlying skull as the portrait, then its crown, ridge and ends
 // lift by different amounts. Length is in the original rig units.
 function plume33(){
  const pale=look===6||look===2
  const count=long?21:look===6?54:look===2?43:38
  const part=look===6?.36:look===0?-.31:.39*cos(look)
  for(let j=0;j<count;j++){
   const salt=2.39996323*j+look*.79
   const centre=TAU*(j+.5+.27*sin(salt*2.74))/count
   const high=j%3!==1
   const begin=high?.036+.11*(.5+.5*cos(salt)):.32+.14*sin(salt)
   const finish=(high?.692:long?.84:.977)+.092*cos(salt*2.47)
   const volume=(look===6?3.41:pale?2.63:long?1.92:2.11)*(1+.29*sin(salt*3.74))
   const span=(long?.183:.137)*(.96+.32*cos(salt*5.81))
   const side=sin(centre-part)
   const sweep=(high?.479:.176)*(.34*cos(salt)-.82*side+.16*sin(look))
   patchHair(2,6,(u,v)=>{
    const e=u*2-1,L=sin(v*PI),tip=step(v,.47,1),curl=sin(5.34*v+salt)
    const a=centre+e*span*(.56+.44*L-.549*tip)+sweep*(1-v)+L*.058*curl
    const t=min(.998,begin+(finish-begin)*v)
    const p=tuft(a/TAU,t)
    const ridge=volume*L*(.98-.53*e*e)+.43*tip-.64*(1-v)
    const radial=ridge*(.41+.59*step(t,.05,.51))
    p[0]+=radial*sin(a)
    p[2]+=radial*cos(a)
    p[1]-=ridge*(1.31-1.56*t)
    p[1]+=tip*(high?.49:2.2+1.93*cos(salt))
    p[3]*=(.84+.31*(1-e*e)+.18*cos(salt*3.1))*(1-.24*(1-v))
    // Keep the strand parameter constant along the bent surface.
    p[4]=(centre+e*span*.74)/TAU
    return p
   },1,j%4!==0)
  }
 }
 if(!receding&&!cap&&!buzz11)plume33()
