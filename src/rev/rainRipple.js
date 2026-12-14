 `+(n==='tiles'?`
 // Each awning has six streamlets. Match the visible falling drops and let
 // the expanding capillary waves disappear into dry, rough stone.
 for(int j=0;j<6;j++){
   vec3 source=dripPosition[j];
   vec2 radial=st-source.xy;
   float span=length(radial);
   float lifespan=clamp(source.z*1.58,0.,1.);
   float phase=span-.413*lifespan;
   float band=sin(phase*219.)*exp(-abs(phase)*24.);
   float amp=band*(1.-lifespan)*smoothstep(0.,.012,lifespan)*smoothstep(0.,.05,span);
   warp+=.019*amp*radial/(span+.002)*max(.22*wetting,puddle)*(1.-smoothstep(9.,16.,length(cameraPosition-worldP)));
 }
 `:'')+`
