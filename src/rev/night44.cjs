{
 // streetMirror.setup runs after windowGlass.onBeforeCompile. The window
 // branch still has the aperture, room atlas, and wall ray in scope here.
 const oldNight44 = `  float lit40=step(.64,sheetKey.y)*smoothstep(4.,7.,pixelWorld.y);
  outgoingLight+=afternoon32*lit40*gasket*mix(vec3(1.7,.87,.39),vec3(.92,.84,.71),sheetKey.x)*(.13+diffuseColor.rgb*1.32);`
 sub(oldNight44, read('night44.glsl'))
}
