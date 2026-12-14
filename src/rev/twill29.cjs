{
 // The cap leaves the lower scalp visible. Match the fitted nape here too.
 for(const suffix of ["?28:14","&&back&&(region==='neck'", "?-1.304:-1", "?1+.2*step(-f", "){\n  const feature=g.attributes.featuresUV", "){\n   uv[uv.length-2]=f"]){
   sub('identity===4'+suffix,'(identity===4||i===5)'+suffix)
 }
 sub('if(look===4&&abs(face.getZ(n)+1.234)','if((look===4||look%8===5)&&abs(face.getZ(n)+1.234)')
 // Stop the shoulder of the sleeve reaching the background edge of the photograph.
 sub('  if(identity===5)ty+=29*(1.-step(py,144,211))',`  if(identity===5)ty+=29*(1.-step(py,144,211))
  ty+=([12,12,10,15,11,1,18,16][i])*(1-step(py,144,201))`)
 sub('  y=min(y,[249,256,243,257,242,251,268,253][i])','  y+=[10,11,10,12,12,13,11,14][i]*(1-step(py,144,200))\n  y=min(y,[249,256,243,257,242,251,268,253][i])')
 // No new attributes. Sleeves always have full dye coverage, so encode
 // circumferential distance in their spare mask, restoring it in the vertex stage.
 sub("profileUV.push(ink23,fade23,region==='strap23'", "profileUV.push(ink23,region==='arm'?2+(a+PI*.5)/TAU:fade23,region==='strap23'")
 sub('atlas17=vec4(0.);\n #ifdef USE_SKINNING',`atlas17=vec4(0.);
 if(abs(photo.z)<.00001 && profileUV.y>1.5 && profileUV.z<-.5){
   atlas17=vec4((profileUV.y-2.)*74.,position.y*244.,position.z*22.,1.);
   portraitSide.y=1.;
 }
 #ifdef USE_SKINNING`)
 sub('    vec2 uvFine=vMapUv*vec2(1583.,2307.);',`    vec2 warp=vMapUv*vec2(974.,976.);
    vec2 uvFine=vMapUv*vec2(1583.,2307.);
    if(atlas17.w>.5){
      // Joined rings have integer thread counts. Both sides meet at
      // the selvedge, and the weave remains fixed through elbow flexion.
      warp=atlas17.xy+vec2(.21*sin(atlas17.z),atlas17.z);
      uvFine=warp*vec2(2.,2.43);
    }`)
 sub('    vec2 warp=vMapUv*vec2(974.,976.);\n    float weave8','    float weave8')
 sub('(.16*wool+.078*weave8)','(.16*wool+(.078+.037*atlas17.w)*weave8)')
 sub('[.029,.914],[.016,.692],[0,.68]','[.029,.952],[.016,.814],[0,.76]')
 sub('4.6*round*ease','3.37*round*ease')
 sub('3.59*ease+2.82*outer','2.32*ease+1.95*outer')
}
