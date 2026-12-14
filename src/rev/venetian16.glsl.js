 // Compare the angular spread of the old rough lobe with a polished
 // pane. The sun has a finite apparent size. Integrate over a small
 // angular footprint for each pixel instead of sampling a point light.
 if(tileId<12.){
  float leaves16=desc.z>2.?(abs(desc.y-.248)<.0004?3.:4.):2.;
  float st16=pane.x*leaves16;
  vec2 pane16=vec2(fract(st16),pane.y);
  float id16=floor(st16);
  vec3 seed16=fract(sheetKey*vec3(4.18,3.19,2.735)+id16*vec3(.453,.623,.175));
  vec3 N16=normalize((vec4(normal,0.)*viewMatrix).xyz);
  vec3 view16=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
  vec3 tangent16=vec3(N16.z,0.,-N16.x);
  vec2 jitter16=(seed16.xy-.5)*.012+(sheetKey.xy-.5)*.011+(pane16-.5)*(.003+seed16.z*.007);
  vec3 bow16=normalize(N16+vec3(0.,jitter16.y,0.)+jitter16.x*tangent16);
  vec3 sun16=normalize(vec3(-.976,.0933,-.197));
  vec3 dev16=reflect(-view16,bow16)-sun16;
  float footprint16=clamp(fwidth(st16),0.,1.);
  float width16=.006+.009*seed16.b+.009*footprint16;
  float fall16=1./(1.+dot(dev16,dev16)/(width16*width16));
  vec3 direct16=reflectedLight.directSpecular;
  float age16=.72+.28*sheetKey.x;
  outgoingLight=max(vec3(0.),outgoingLight-direct16);
  float solar16=max(0.,direct16.r);
  vec3 solarTint16=direct16/max(.001,solar16);
  float radiance16=solar16*(.0011+fall16*fall16*1.84)*age16;
  outgoingLight+=solarTint16*(radiance16/(1.+.129*radiance16));
  // Cloth behind the glass. Keep the folds fixed on the wall as the
  // eye moves and fade the pattern when a pleat is smaller than a pixel.
  vec2 drape16=pane+offset*(.075+.081*sheetKey.y);
  float retreat16=.032*sin(3.142*drape16.y)+.012*sin(7.*drape16.y);
  float left16=.045+.347*sheetKey.y*sheetKey.y-retreat16;
  float right16=.974-.318*sheetKey.z+retreat16;
  float coverage16=1.-smoothstep(left16-.014,left16+.012,drape16.x)+smoothstep(right16-.014,right16+.012,drape16.x);
  if(sheetKey.y>.84)coverage16=.947;
  float phase16=drape16.x*(65.+sheetKey.z*64.)+sheetKey.y*4.+2.2*retreat16;
  float pleat16=sin(phase16)+.417*sin(phase16*2.06+.55)+.26*cos(phase16*.652);
  vec3 cloth16=mix(vec3(.258,.226,.193),vec3(.122,.164,.218),sheetKey.x)*(.64+.47*sheetKey.z);
  cloth16*=.895+.208*pleat16*(1.-smoothstep(.022,.119,footprint16));
  cloth16*=.57+.43*smoothstep(.0,.169,min(pane.x,1.-pane.x));
  insideLight=mix(insideLight,cloth16,coverage16*.77*step(.18,sheetKey.x)*smoothstep(.01,.108,reach));
  insideLight*=mix(vec3(1.04,.95,.91),vec3(.87,.98,1.1),seed16.x);
  float seal16=min(pane16.x,1.-pane16.x);
  float black16=1.-smoothstep(.009,.016+footprint16*.36,seal16);
  outgoingLight*=1.-.47*black16*(1.-smoothstep(.022,.09,footprint16));
 }

