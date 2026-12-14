{
 swap(" vec2 changedUV=vMapUv+floor(lot.xy*6.)/6.;"," // Ground-level occlusion, eave runoff",read("slabs61.glsl"))
 sub(" // Infill where the asphalt has been cut",read("wick61.glsl")+"\n // Infill where the asphalt has been cut")
 sub("float rubbed=(.57+.29*weather11+.61*(flakeNoise-.5))","float rubbed=(.72+.24*weather11+.48*(flakeNoise-.5))")
 sub("vec3(.302,.211,.186)","vec3(.269,.193,.172)")
 sub("gritNormal=gritNormal*.82+bevel*(2.38*rubbed);","gritNormal=gritNormal*.82+bevel*(2.41*rubbed);")

 sub("1.-.132*groove-.262*joint+.34*lip35","1.-.229*groove-.156*joint+.34*lip35")
 // Do not give saturated joints a mirror finish. Deep water can still
 // cover the entire slab and reflect across those same boundaries.
 sub(" float rim=(1.-smoothstep(.002,.016+footprint,abs(heightField-.557))","\n`+(n==='tiles'?"+JSON.stringify(`
 float shelter61=1.-max(serviceFill,smoothstep(.543,.652,heightField-.048*grout-.022*edge61));
 float trapped61=shelter61*clamp(.41*edge61+.93*grout+.32*mortar11,0.,1.);
 puddle*=1.-.92*trapped61;
 filmLayer*=1.-.42*trapped61;
 wetting=max(wetting,trapped61*.76);
 diffuseColor.rgb*=1.-.081*trapped61;
 `)+":'')+`\n float rim=(1.-smoothstep(.002,.016+footprint,abs(heightField-.557))")
}
