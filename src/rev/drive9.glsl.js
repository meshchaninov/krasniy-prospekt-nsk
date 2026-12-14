 vec2 serviceUV=(st+vec2(grainMap.g-.49,grainMap.b-.5)*.083)/512.+.5;
 vec3 service=texture2D(yardMask9,serviceUV).rgb;
 float serviceFill=smoothstep(.402,.586,service.r+.18*(flakeNoise-.49))*(1.-smoothstep(248.,256.,max(abs(st.x),abs(st.y))));
 if(serviceFill>0.){
  float cut=smoothstep(.37,.53,service.b+.41*(grainMap.a-.5));
  float rut=smoothstep(.073,.616,service.g);
  float bevel=(1.-smoothstep(.02,.46,abs(service.r-.5)));
  float scar=(1.-smoothstep(.012,.144,abs(service.b-.38)))*.59;
  vec2 yardMap=baseUV+.448*cut+.044*flakes.gr;
  vec3 gritBase=textureGrad(repairAlbedo,yardMap,ju,jv).rgb;
  vec2 oldN=textureGrad(repairRelief,yardMap,ju,jv).rg*2.-1.;
  vec3 chipBase=gritBase*vec3(1.084,1.044,.994)+.289*granules+vec3(.008,.006,.004);
  vec3 gritMix=chipBase*(1.21-.19*rut-.28*cut-.35*bevel-.54*scar-.29*grime);
  float spread=clamp(.57*grainMap.g+.16*flakes.a+.264*flakeNoise,0.,1.);
  gritMix=mix(gritMix,vec3(.116,.074,.041),smoothstep(.55,.747,spread)*(.73*bevel+.32*grime));
  diffuseColor.rgb=mix(diffuseColor.rgb,gritMix,serviceFill);
  gritNormal=mix(gritNormal,oldN*(.93-.27*rut)+.317*vec2(aggregate.r-.1,grainMap.a-.48),serviceFill);
  grout=mix(grout,.7*bevel+.4*scar,serviceFill);
  basin=mix(basin,.482*crag.a+.205*broad.g+.18*flakes.r+.096*grainMap.a+.077*rut+.06*wash+.066*scar-.052*cut,serviceFill);
  low=mix(low,.535*broad.r+.313*crag.g+.107*flakes.b+.08*wash+.064*rut+.043*scar,serviceFill);
  microTilt=mix(microTilt,.08*rut-.06*cut,serviceFill);
 }
