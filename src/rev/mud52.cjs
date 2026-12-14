{
 // Both shaders work in metres. Reuse the wheel, drain and downpipe
 // masks so the dirt follows the gutters, not the original texture UVs.
 // Keep paint compositing after the mud layer in the road shader.
 const common=`
 // Two margins left by receding water. Grit settles on the high side,
 // wet organic fines cover the lower bank. Fresh wheel paths stay clear.
 float ripple52=.58*(grainMap.a-.49)+.31*(flakes.b-.49)+.11*edgeGrain;
 float run52=smoothstep(.35,.71,.48*crag.r+.31*flakes.g+.21*broad.r+.39*ripple52);
 float shelf52=(1.-smoothstep(.009,.056+footprint,abs(heightField-.522+.095*ripple52)));
 float vein52=clamp(bank52*(.64+.73*run52+.56*ripple52)+.27*shelf52*run52,0.,1.);
 float land52=smoothstep(.11,.69,vein52+.23*(grainMap.g-.49))*grainRange11;
 float ridge52=abs(vein52-.51+.33*ripple52);
 float fringe52=(1.-smoothstep(.019,.125,ridge52))*grainRange11;
 float sand52=clamp((.39+.55*run52)*land52+.19*fringe52,0.,1.);
 float fines52=clamp(.84*sand52+.33*shelf52*run52*grainRange11,0.,.9);
 float dry52=(1.-smoothstep(.46,.607,heightField+.11*ripple52));
 vec3 sludge52=mix(vec3(.024,.016,.010),vec3(.144,.099,.057),dry52);
 vec3 loose52=sludge52*(.67+.56*grainMap.r)+aggregate*vec3(.54,.43,.32);
 diffuseColor.rgb=mix(diffuseColor.rgb,loose52,fines52);
 diffuseColor.rgb*=1.-.37*fringe52-.21*land52*(1.-run52);
 diffuseColor.rgb+=vec3(.043,.031,.016)*shelf52*land52*(.48+edgeGrain);
 // Sparse angular sand and gravel with an undercut, a small bright
 // facet and contact darkening. Cull below pixel scale before hashing.
 float footprint52=max(length(dFdx(st)),length(dFdy(st)));
 float near52=1.-smoothstep(.004,.016,footprint52);
 float fragment52=0.;
 if(near52>.001&&vein52>.072){
   vec2 uv52=mat2(.928,.373,-.373,.928)*st*23.41;
   vec3 seed52=fract(floor(uv52).xyx*vec3(.1031,.103,.0973));
   seed52+=dot(seed52,seed52.yzx+33.33);
   vec3 h52=fract((seed52.xxy+seed52.yzz)*seed52.zyx);
   float chance52=smoothstep(.08,.83,vein52)*(.43+.54*run52)+.09*vein52;
   float pick52=1.-smoothstep(chance52-.11,chance52+.11,h52.z);
   vec2 p52=(fract(uv52)-.5)-.51*(h52.xy-.5);
   float stone52=fract(dot(h52.xy,vec2(26.69,8.92)));
   float radius52=.044+.117*stone52*stone52;
   float width52=max(.017,footprint52*14.);
   float bevel52=max(length(p52*vec2(.94,1.27)),abs(p52.x+.96*p52.y));
   float relief52=near52*pick52*(1.-.47*puddle);
   fragment52=relief52*(1.-smoothstep(radius52-width52,radius52+width52,bevel52));
   float base52=1.-smoothstep(radius52,radius52+.082+width52,bevel52);
   diffuseColor.rgb*=1.-.65*base52*relief52;
   vec3 dust52=mix(vec3(.031,.022,.016),vec3(.219,.186,.137),fract(97.8*h52.x));
   diffuseColor.rgb=mix(diffuseColor.rgb,dust52,fragment52);
   gritNormal+=fragment52*vec2(p52.x,-p52.y)*3.85;
 }
 gritNormal+=(grainMap.ag-.49)*.42*sand52;
 float raised52=clamp(sand52*(.44+.37*dry52)+fragment52*.76,0.,1.);
 filmLayer*=1.-.54*raised52;
 puddle*=1.-.39*raised52;
 `
 const road=`
 float bank52=clamp((.98*curb+.37*joint+.17*surfaceOil)*(1.-.8*min(track,1.)),0.,1.);
 `
 const flags=`
 float bank52=clamp(.62*curb+.6*deposit.b+.57*wash+.33*grime+.21*mortar11+.29*grout*weather11,0.,1.);
 `
 sub(' wetting=max(wetting,.93*filmLayer);',
     "\x60+(wet===1?"+JSON.stringify(road)+":n==='tiles'?"+JSON.stringify(flags)+":' float bank52=.25*curb;')+\x60"+common+
     ' wetting=max(wetting,.93*filmLayer);')
 sub('roughnessFactor=mix(roughnessFactor,.102+.056*grainMap.a,puddle);',
     'roughnessFactor=mix(roughnessFactor,.102+.056*grainMap.a,puddle);\n roughnessFactor=mix(roughnessFactor,.69+.13*dry52,.75*raised52);')
 // Horizontal splashes and short vertical rivulets on the actual kerb
 // faces. Keep the bevel and the worn top surface comparatively clean.
 sub('diffuseColor.rgb+=vec3(.034,.027,.018)*salts11;',`diffuseColor.rgb+=vec3(.034,.027,.018)*salts11;
  vec2 splash52=texture2D(rainGrain11,margin11.xz*3.17+margin11.y*.128).rb;
  float throat52=smoothstep(.47,.69,.63*splash52.x+.37*stone11.r+.21*(pore11-.5));
  float reach52=1.-smoothstep(.064,.174,line11-.037*(splash52.y-.5));
  float stain52=reach52*(.19+.76*throat52);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.34,.237),stain52);
  diffuseColor.rgb+=vec3(.061,.042,.021)*smoothstep(.57,.72,pore11)*reach52;`)
}
