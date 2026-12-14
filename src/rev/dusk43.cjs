{
 // Keep the physical steel BSDF and isolate light from the local projectors.
 sub('const engraved=steelMasks.map(tex=>{',`glazing.onBeforeCompile=s=>{
   s.uniforms.illumination43=night40
   s.fragmentShader='uniform float illumination43;\\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',\`
   #include <emissivemap_fragment>
   float unit43=vMapUv.y*16.;
   float relay43=.96+.04*sin(floor(unit43)*7.9);
   float edge43=abs(2.*vMapUv.x-1.);
   float rim43=.84+.28*smoothstep(.6,1.,edge43);
   float tube43=1.-.065*cos(unit43*6.283185);
   totalEmissiveRadiance*=1.+illumination43*8.5*relay43*rim43*tube43*vec3(.94,.986,1.);
   \`)
 }
 const engraved=steelMasks.map(tex=>{`)
 sub("surface.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\n vec2 panelUV",`surface.onBeforeCompile=s=>{
   s.uniforms.illumination43=night40
   s.fragmentShader='uniform float illumination43;\\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',\`
   #include <emissivemap_fragment>
   vec2 panel43=vMapUv;
   float x43=panel43.x*2.-1., y43=panel43.y;
   // Twin upward beams, narrowing with the tapered silhouette.
   float span43=(1.-.955*y43)/(1.+3.8*y43);
   vec2 rays43=(x43*(1.-.955*y43)+vec2(-.51,.51))/(.32+3.4*y43);
   vec2 focus43=1./(1.+rays43*rays43);
   float wash43=(focus43.x+focus43.y)/(.94+4.12*y43);
   float edge43=smoothstep(.76,1.,abs(x43));
   float panelGain43=.94+.06*cos(floor(16.*y43)*4.3);
   totalEmissiveRadiance+=illumination43*panelGain43*diffuseColor.rgb*
     (vec3(1.,.918,.802)*(.10+.56*wash43)+vec3(.26,.38,.50)*edge43*(.33+span43));
   \`).replace('#include <roughnessmap_fragment>',\`#include <roughnessmap_fragment>
 vec2 panelUV`)
 sub('metalnessFactor*=1.-.836*matte;\n `)','metalnessFactor*=1.-.836*matte;\n `)}')
 sub('function changeScreen(t){',`const ledSpill43={value:C(0xff3647)}
 const colors43=[C(0xff3544),C(0xffca98),C(0xffe0be)]
 function changeScreen(t){`)
 sub('ledMix.value=T.MathUtils.smoothstep(t%10,8.8,9.997)','ledMix.value=T.MathUtils.smoothstep(t%10,8.8,9.997);ledSpill43.value.copy(colors43[k]).lerp(colors43[(k+1)%3],ledMix.value)')
 sub('shader.uniforms.lamps40=night40','shader.uniforms.lamps40=night40;shader.uniforms.ledSpill43=ledSpill43')
 sub('uniform float bounceTime32,lamps40;', 'uniform vec3 ledSpill43;uniform float bounceTime32,lamps40;')
 sub('iblIrradiance=iblIrradiance*(1.073-',`
 #ifdef MONUMENT43
 if(lamps40>.001){
   vec2 centre43=geomW.xz-vec2(.6,-1.1);
   float rho43=length(centre43);
   if(rho43<37. && zHeight<8.5){
     irradiance-=lamps40*field40.g*vec3(2.85,2.18,1.54)*(.3+.7*max(0.,geoN.y))*(1.-smoothstep(4.,12.,zHeight))*.76*(1.-smoothstep(32.,37.,rho43));
     irradiance+=vec3(.072,.081,.099)*lamps40*(1.-smoothstep(19.,34.,rho43));
     float normal43=dot(geoN.xz,centre43)/max(.01,rho43);
     float range43=max(0.,rho43-5.2);
     float cosine43=max(0.,geoN.y*(7.-zHeight)-normal43*range43);
     float spill43=cosine43/(3.+range43*range43+pow(max(0.,7.-zHeight),2.));
     float skirt43=1.-smoothstep(4.,5.5,rho43);
     float dots43=.8+.2*cos(24.*atan(centre43.y,centre43.x));
     float down43=skirt43*dots43*smoothstep(3.,4.,zHeight)*(1.-smoothstep(4.55,5.45,zHeight));
     irradiance+=lamps40*(ledSpill43*4.2*spill43*(1.-smoothstep(14.,19.,range43))*(1.-skirt43)+vec3(1.84,1.55,1.24)*down43);
   }
 }
 #endif
 iblIrradiance=iblIrradiance*(1.073-`)
 sub('if(receivers19.has(mat)||mat.userData.wide19)', 'if(mat===grass||mat===stone||mat===granite||mat===rim||mat.userData.island43)mat.defines={...mat.defines,MONUMENT43:1};if(receivers19.has(mat)||mat.userData.wide19)')
 sub('polishCoping(graniteStep)','graniteStep.userData.island43=true;polishCoping(graniteStep)')
 sub('function islandY(r)',`const islandLED43=standard(0xbebeb6,.38,.21,{emissive:0xfff3d7,emissiveIntensity:0})
 const smallLED43=standard(0xbebeb6,.38,.21,{emissive:0xffe7ba,emissiveIntensity:0})
 function islandY(r)`)
 sub('instance(rod,glass,lens.x,lens.y,lens.z,.148','instance(rod,islandLED43,lens.x,lens.y,lens.z,.148')
 sub(',.68,.022,.185,0x918e83,glass)',',.68,.022,.185,0x918e83,smallLED43)')
 sub('cylinder(h.x,5.363,h.z,.094,.013,0xb8b9b6,light)','cylinder(h.x,5.363,h.z,.094,.013,0xb8b9b6,smallLED43)')
 sub('led40.emissiveIntensity=night40.value*14','islandLED43.emissiveIntensity=night40.value*3.1;smallLED43.emissiveIntensity=night40.value*.55;led40.emissiveIntensity=night40.value*14')
}
