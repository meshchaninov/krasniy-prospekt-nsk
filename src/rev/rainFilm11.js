 // Broken films pool on millimetre-scale lows. The band narrows in
 // close-up, then fades into the distant aggregate instead of aliasing.
 float heightField=.717*basin+.283*low-pitted;
 float grainRange11=1.-smoothstep(.033,.18,max(length(dFdx(st)),length(dFdy(st))));
 float capillary11=.077*(flakes.g-.49)+.081*(grainMap.b-.49)+.052*(grainMap.r-.49);
 float surfGrit11=smoothstep(.092,.172,aggregate.g+.031*(grainMap.b-.49))*grainRange11;
 float perimeter11=1.-smoothstep(.021,.095,abs(heightField-.552));
 heightField+=perimeter11*(capillary11-.019*surfGrit11);
 float footprint=clamp(fwidth(heightField)*.835,.002,.028);
 float wetting=smoothstep(.371,.58,low+.362*(basin-.49)+.224*capillary11);
 float filmLayer=smoothstep(.47,.563,heightField);
 float puddle=smoothstep(.548-footprint*.28,.574+footprint*.39,heightField);
 float rim=(1.-smoothstep(.002,.016+footprint,abs(heightField-.557)))*(.72+.43*grainMap.b);
 float tide=(1.-smoothstep(.002,.011+footprint,abs(heightField-.532)))*smoothstep(.417,.637,flakes.a+.36*(grainMap.r-.49));
 vec2 meniscus11=(grainMap.rg-.49)*(.075*rim+.043*surfGrit11)*grainRange11;
