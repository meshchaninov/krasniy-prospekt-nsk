{
 sub("function building(B,i){",["portrait53.js","bronze53.js","guest53.js","facade53.js"].map(read).join("\n")+"\nfunction building(B,i){")
 sub("  if(levels<2)continue","  if(i===7&&id===6){prospect53(e,ground,step,h);continue}\n  if(levels<2)continue")
 sub("const U=clamp(Math.round(u/pitch)*pitch,.187,e.len-.187)","const U=e.west30===6?[5.321,23.341,39.049,57.105].reduce((a,b)=>abs(a-u)<abs(b-u)?a:b):clamp(Math.round(u/pitch)*pitch,.187,e.len-.187)")
 sub("  u=U;s=.321","  u=U;s=e.west30===6?.524:.321")
 sub("if(classic){\n     for(let [y,d,c]", "if(classic){\n     if(e.west30!==6)for(let [y,d,c]")
 sub("run(len/2,ground+.25,.334,len+.127,.108,.35,0xb1ab9f)", "if(e.west30!==6)run(len/2,ground+.25,.334,len+.127,.108,.35,0xb1ab9f)")
 sub("const c=C(id===5?0xf4e1cc:id===6?0xfff4df:0xefe9d9).multiplyScalar(1.325*sunken)","const c=C(k===0?0xaaa6a2:0xf6eedc).multiplyScalar(1.13*sunken)")
 sub('decal(x,ground+R()*(h-ground)+.1,.012,.58,1.15,get(fractures))', 'if(e.west30===6){R();R()}else decal(x,ground+R()*(h-ground)+.1,.012,.58,1.15,get(fractures))')
 sub('if(R()<.54)panel(x-.355,ground+1.08+R()', 'if(R()<.54)if(e.west30===6){R();R();R();R()}else panel(x-.355,ground+1.08+R()')
}
