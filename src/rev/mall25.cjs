{
 sub("const step=classic?3.39:i===6?3.025:officeB?3.59:3.007","const step=classic?3.39:i===6?3.025:i===15?5.09:officeB?3.59:3.007")
 sub("function building(B,i){",read('mallCrown25.js')+'\n'+read('centre25.js')+'\nfunction building(B,i){')
 sub('  if(i===17&&id<=4){',`  if(i===15&&id>=3&&id<=5){
    // Keep the existing pseudo-random building sequence for adjacent
    // frontage, measured at the endpoints of each mapped segment.
    let save25=archSeed
    centre25(e,id,pts,h,plate)
    plate=null
    archSeed=save25
    for(let j=0;j<[220,203,13][id-3];j++)R()
    continue
  }
  if(i===17&&id<=4){`)
}
