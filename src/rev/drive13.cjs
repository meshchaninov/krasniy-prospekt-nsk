sub('const serviceLayer9=', 'const access13=[[-127.95,-136.44],[-131.62,-162.59],[-104.72,-89.11],[69.36,125.25],[52.23,151.79],[136.51,-39.8],[-61.53,-109.2]]\nconst serviceLayer9=')
sub('// Existing doors have stone thresholds',read("turns13.js")+'\n  // Existing doors have stone thresholds')
swap('  vec2 yardMap=baseUV+', '\n }\n\n if(abs(plaza.x)<10.',read('relief13.glsl.js'))
sub('\nflush()\nconst drops','\n'+read('casting13.js')+'\nflush()\nconst drops')
eval(read('garage13.cjs'))
eval(read('automotive13.cjs'))
eval(read('volunteer13.cjs'))
sub('const y=door?.185:1.525','seams13.push([p,x,w,door?W:0,garage?2:1])\n const y=door?.185:1.525')
// This short inferred drive ended underneath the existing roots. Stop at
// the paved landing. The mapped route alongside it keeps its original width.
sub('stroke([[-140.6,-99],[-138.27,-107.44]],3.84','stroke([[-140.6,-99],[-138.94,-103.11]],3.84')
sub('const access13=', 'const outlets13=[]\nconst access13=')
sub('const pipe=(v,s=.137)=>p(x,s,v)','const pipe=(v,s=.137)=>p(x,s,v)\n outlets13.push(d=>p(x,d,.17))')
sub('  for(let {p:perimeter} of data.buildings)pathLines(perimeter,({p,a,len})=>{',`
  // Bring the runoff stain out from the actual downpipe shoe into
  // the pavers. These do not participate in the shared random stream.
  for(let [index,point] of outlets13.entries()){
   const v=point(1).sub(point(0)),a=atan2(v.z,v.x)
   const step=1.1+.31*sin(1.5*index)
   for(let j=0;j<9;j++){
    const q=point(.259+step*j*.129)
    q.x+=v.z*.132*sin(.53*j+index)*j/8
    q.z-=v.x*.113*sin(.53*j+index)*j/8
    stain11(q,a,.349,.183+.019*j,.53-j*.03,true)
   }
   stain11(point(.283),a,.55,.357,.46)
   stain11(point(step+.279),a+.235,.748,.539,.673,true)
  }
  for(let {p:perimeter} of data.buildings)pathLines(perimeter,({p,a,len})=>{`)
