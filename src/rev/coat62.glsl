#ifdef BOOK62
 // Isolate upper glazing from the street doors that share the coating.
 float footprint62=max(.006,max(length(dFdx(pixelWorld)),length(dFdy(pixelWorld))));
 if(pixelWorld.y>5.05){
   vec4 west62=wingHit62(pixelWorld,specDir,vec2(22.9,-111.4),vec2(26.,-1.8),footprint62);
   vec4 east62=wingHit62(pixelWorld,specDir,vec2(54.,-112.2),vec2(12.7,20.6),footprint62);
   vec4 wall62=west62.a>east62.a?west62:east62;
   float shine62=pow(clamp(1.-faceView,0.,1.),3.);
   
   float hinge62=smoothstep(.957,.996,dot(wn.xz,normalize(vec2(-1.,5.1))));
   vec3 coat62=mix(vec3(.899,.954,1.02),vec3(.804,.897,.942),sheetKey.z);
   vec3 field62=mix(outgoingLight*.22,heavens*coat62*(.202+.069*sheetKey.y),skyWeight);
   field62=mix(field62,wall62.rgb*coat62*.824,wall62.a);
   field62=mix(field62,incident*.77,amount*(1.-wall62.a*.72));
   // Only the surface seen through the opening can reflect the sky.
   // In the upper part of each pane rays instead hit the recessed soffit.
   float height62=mod(pixelWorld.y-5.06,3.459);
   float limit62=(2.17-height62)*max(faceView,.02)-.335*max(specDir.y,0.);
   float cutoff62=(1.-hinge62)*(1.-smoothstep(-.024-footprint62,.024+footprint62,limit62));
   vec3 lip62=vec3(.051,.061,.076)*(.14+.86*bounceTime32);
   field62=mix(field62,lip62,cutoff62*.88);
   // Plate variation only affects the outer reflection, never the room behind it.
   float transmission62=.312+.315*shine62+.132*wall62.a;
   diffuseColor.a=clamp(transmission62*(.94+.145*sheetKey.z)+cutoff62*.149,.22,.77);
   outgoingLight=field62*corner*(.87+.233*sheetKey.x);
 }
#endif
