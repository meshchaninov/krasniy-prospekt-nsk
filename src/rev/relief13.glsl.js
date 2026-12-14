  // Blend two differently oriented scans in world space, keeping relief
  // in the same tangent frame. The secondary scan varies across repair cuts.
  mat2 angle13=mat2(.5878,.809,-.809,.5878);
  vec2 yardMap=baseUV+.448*cut+.037*flakes.gr;
  vec2 yardB=angle13*(st*.236+.024*crag.gb)+vec2(.21,.653);
  float alt13=smoothstep(.416,.558,crag.r*.41+flakes.a*.263+broad.b*.327-.24*cut);
  vec3 gritBase=mix(textureGrad(repairAlbedo,yardMap,ju,jv).rgb,textureGrad(repairAlbedo,yardB,angle13*ju*.74,angle13*jv*.74).rgb,alt13);
  vec2 oldN=mix(textureGrad(repairRelief,yardMap,ju,jv).rg*2.-1.,(textureGrad(repairRelief,yardB,angle13*ju*.74,angle13*jv*.74).rg*2.-1.)*angle13,alt13);
  float grease13=smoothstep(.036,.174,service.b+.093*(grainMap.r-.5)+.067*(flakeNoise-.47))*(1.-smoothstep(.183,.318,service.b));
  float chip13=smoothstep(.5,.7,grainMap.a*.5+flakes.a*.27+flakeNoise*.23);
  float ledge13=smoothstep(.684,.925,service.r)*(1.-smoothstep(.849,.993,service.r));
  float detached13=clamp(ledge13*1.54+bevel+.76*scar,0.,1.);
  float rubble13=detached13*(.254+.746*chip13);
  float water13=.5*(broad.b-.49)+.41*(crag.g-.466)+.083*(grainMap.g-.51);
  vec3 chipBase=gritBase*vec3(1.084,1.044,.994)+.227*granules+vec3(.007,.005,.004);
  vec3 gritMix=chipBase*(1.13-.139*rut-.285*cut-.35*bevel-.54*scar-.29*grime-.21*rubble13);
  gritMix*=mix(vec3(1.),vec3(.56,.472,.398),grease13*.92);
  gritMix+=rubble13*(vec3(.053,.031,.013)+granules*.488)*(.26+chip13);
  float spread=clamp(.57*grainMap.g+.16*flakes.a+.264*flakeNoise,0.,1.);
  gritMix=mix(gritMix,vec3(.116,.074,.041),smoothstep(.55,.747,spread)*(.73*bevel+.32*grime));
  diffuseColor.rgb=mix(diffuseColor.rgb,gritMix,serviceFill);
  gritNormal=mix(gritNormal,oldN*(.92-.24*rut)+(.285+.61*rubble13)*vec2(aggregate.r-.1,grainMap.a-.48),serviceFill);
  grout=mix(grout,.64*bevel+.4*scar+.21*rubble13,serviceFill);
  basin=mix(basin,.439*crag.a+.223*broad.g+.194*flakes.r+.112*grainMap.a+.064*rut+.06*wash+.074*scar-.061*cut+.085*grease13+.176*water13,serviceFill);
  low=mix(low,.51*broad.r+.307*crag.g+.153*flakes.b+.08*wash+.051*rut+.042*scar+.114*water13,serviceFill);
  microTilt=mix(microTilt,.08*rut-.06*cut+.139*grease13,serviceFill);
