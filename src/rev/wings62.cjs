{
 sub('bookSpine.customProgramCacheKey=', 'bookSpine.defines={...bookSpine.defines,BOOK62:1}\nbookSpine.customProgramCacheKey=')
 sub('vec2 warp19=(sheetKey.xy-.5)*.026+.008*(sheetLocal-.5);','vec2 warp19=(sheetKey.xy-.5)*.009+.006*(sheetLocal-.5);')
 sub('   // Walk along a reflected ray','   #ifdef BOOK62\n'+read('wingHit62.glsl')+'\n  #endif\n   // Walk along a reflected ray')
 sub('  vec3 knee19=max(vec3(0.),outgoingLight-1.044);',read('coat62.glsl')+'\n  vec3 knee19=max(vec3(0.),outgoingLight-1.044);')
 sub('  float uncovered=1.-step(11.5,tileId)',`  float book62=step(26.5,tileId)*step(tileId,28.5)*step(5.,pixelWorld.y)*step(pixelWorld.x,67.)*step(22.5,pixelWorld.x)*step(pixelWorld.z,-91.)*step(-114.,pixelWorld.z);
  if(book62>.5){
    // Unlit office bays are in shade behind the return, irrespective of sun angle.
    vec3 room62=max(vec3(0.),outgoingLight-.79*reflectedLight.directSpecular);
    room62*=vec3(.61,.69,.74)*(.66+.38*sheetKey.z);
    float top62=mod(pixelWorld.y-5.06,3.459);
    float dark62=1.-smoothstep(1.72,2.215,top62)*.53;
    outgoingLight=room62*dark62;
  }
  float uncovered=1.-step(11.5,tileId)`)
 sub('  float roomF=(.106+.548*edgeF)*variance10;', '  float roomF=(.106+.548*edgeF)*variance10*(1.-.92*book62);')
}
