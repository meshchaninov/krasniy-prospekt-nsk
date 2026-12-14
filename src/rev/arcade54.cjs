{
 sub("function building(B,i){",["optics54.js","signs54.js","canopy54.js","stalls54.js","library54.js","stock54.js","street54.js"].map(read).join("\n")+"\nfunction building(B,i){")
 sub("  if(ads){\n   const width=len/ads.length",`  if(i===7&&id===6){
    // Old 13 openings consumed 345 facade draws, no global traffic ones.
    const old=archSeed,citySeed=seed
    front54(e,ground);stalls54(e)
    archSeed=old;seed=citySeed
    for(let j=0;j<345;j++)R()
  }else if(ads){
   const width=len/ads.length`)
 sub('drain(e,m?clamp(Math.round(j/m)*m,.162,len-.162):j,h,front)', 'drain(e,e.west30===6?[5.321,23.341,39.049,57.105][Math.floor(j/19.62)]:m?clamp(Math.round(j/m)*m,.162,len-.162):j,h,front)')
 sub('u=upper30;s=.321','u=upper30;s=e.west30===6?.524:.321')
 sub("const bodies35=new Map(outfits30)",`// The two umbrella vendors share the crowd's body rig and ground solver.
 {
   const angle=Math.atan2(41.4,46.7)
   for(const [model,u,d,turn] of [[5,21.57,3.5,.113],[4,31.24,3.5,-.217]]){
     const x=-86.4+u*cos(angle)+d*sin(angle),z=-57.5-u*sin(angle)+d*cos(angle)
     add(model,[[x,z]],0,0,angle+turn,'vendor')
   }
 }
 const bodies35=new Map(outfits30)`)
 sub('const activity=mode==="bench"?3:', 'const activity=mode==="vendor"?0:mode==="bench"?3:')
 sub('if(!activity&&(idx%4===1||idx%11===0))','if(mode!=="vendor"&&!activity&&(idx%4===1||idx%11===0))')
 // Share the actual ground solver with fixtures and scene replay.
 const start=s.indexOf('function level(x,z){'),end=s.indexOf('const collision=data.buildings',start)
 if(start<0||end<=start)throw Error('Expected level()')
 const terrain=s.slice(start,end)
 s=s.slice(0,start)+s.slice(end)
 sub('function inside(x,z,P){',terrain+'function inside(x,z,P){')
}
