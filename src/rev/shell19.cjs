// The narrow list of shadow casters predates the new cladding and
// masonry materials. Include solid surfaces and the opaque room
// backing. Exclude artwork, coatings, transparent signage and trim.
sub('  mesh(g,m,0,0,0,scene,m===render||m===office||m===windowGlass)',`  const solid19=m===render||m===office||m===windowGlass||
   (m.isMeshStandardMaterial&&!m.transparent&&!m.alphaTest&&!m.emissiveMap&&m!==light)
  mesh(g,m,0,0,0,scene,solid19)`)
sub('T.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin', 'T.ShaderChunk.shadowmap_pars_fragment+=\x60\\n'+read("penumbra19.glsl.js")+'\\n\x60\nT.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin')
sub('if(fade<1.)lit=mix(getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,1.,vDirectionalShadowCoord[1]),lit,fade);', `if(fade<1.){
  float central;
  #ifdef DISK19
   central=sunPenumbra19(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowBias,vDirectionalShadowCoord[1]);
  #else
   central=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,1.,vDirectionalShadowCoord[1]);
  #endif
  lit=mix(central,lit,fade);
 }`)
sub(' let done=new Set()\n scene.traverse(o=>{if(!o.isMesh)return',` const receivers19=new Set([asphalt,tile,stone,grass,concrete,mat])
 let done=new Set()
 scene.traverse(o=>{if(!o.isMesh)return`)
sub('done.add(mat)\n const original=mat.onBeforeCompile',`done.add(mat)
 if(receivers19.has(mat)||mat.userData.wide19)mat.defines={...mat.defines,DISK19:1}
 const original=mat.onBeforeCompile`)
sub("function loop(t){\n if(state===\"panel\"","progress(97,'Подготовка материалов')\nawait new Promise(requestAnimationFrame)\nfunction loop(t){\n if(state===\"panel\"")

sub('  const solid19=m===render',`  if([render,bookSkin,instituteStone,podium18,aggregate12,windowGlass].includes(m))m.userData.wide19=true
  const solid19=m===render`)
