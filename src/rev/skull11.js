 // Extra rings around the eyelids, nasal cartilages and chin. The rear is
 // deliberately lower resolution. Distant levels reuse alternating rings.
 const faceRows11=[97,95,93,91,89,86,83,80,78,76,75,73,72,70,68,66,64,63.1,62,60.6,59,57,55,52,50,48,47,46,44.5,43,41,38,33,28,23,18,14,8,3,0]
 const interpolate11=y=>{
  if(y>94)return [top+y*s,y===97?.22:10,y===97?.25:12,0,5, y===97?.49:.71]
  const n=max(1,skull.findIndex(p=>p[0]<=y))
  const p=skull[n-1],b=skull[n],t=(p[0]-y)/(p[0]-b[0])
  const mix=j=>(p[j]||0)*(1-t)+(b[j]||0)*t
  return [top+y*s,mix(1),mix(2),0,mix(4)]
 }
 surface(faceRows11.map(interpolate11),2,'face',1,42)
