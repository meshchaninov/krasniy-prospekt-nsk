{
 // The domestic atlas depicts furnished rooms at dusk. Map it onto the rear
 // plane in daylight, with separate aperture, curtain, cabinet and lamp depths.
 // Reuse the night-room definitions verbatim so the furniture cannot move
 // when the user changes the civil time.
 function roomPart53(a,b){
   const first=s.indexOf(a),last=s.indexOf(b,first+1)
   if(first<0||last<=first)throw Error('Missing geometry of the night rooms: '+a)
   return s.slice(first,last).replace(/\b([A-Za-z][A-Za-z0-9]*)44\b/g,'$153')
 }
 const geometry53=roomPart53('vec2 roomSlope44=','vec2 spot44=')
 const cabinet53=roomPart53('float z44=depth44*','radiance44*=1.-cabinet44')
 const lamp53=roomPart53('float zLamp44=depth44*','radiance44*=1.-.35*cord44')
 sub('vec3 insideLight;\n float tileId=',`vec3 insideLight;
 float daylightRoom53=0.;
 float tileId=`)
 sub('  // Cloth behind the glass.',`  // Working coordinates are metres in the wall basis. Roughness and
  // specular from the front leaf remain independent of the transmission.
  vec2 footprint53=fwidth(pane);
  float texel53=clamp(max(footprint53.x,footprint53.y),.001,.38);
  float fine53=1.-smoothstep(.024,.119,texel53);
  daylightRoom53=(1.-smoothstep(.0,.88,afternoon32))*(1.-smoothstep(.068,.177,texel53));
  if(daylightRoom53>.0001){
   bool office53=false;
   vec3 seed53=fract(sheetKey.zxy*vec3(5.13,7.32,9.73)+tileId*.221);
   ${geometry53}
   float aa53=.003+.81*texel53;
   ${cabinet53}
   ${lamp53}
   // Low contrast at oblique angles. Use an explicit mip in tile
   // coordinates and clamp to the gutter around each domestic photograph.
   vec2 atlas53=(vec2(mod(tileId,4.),floor(tileId/4.))+.057+.886*clamp(at53,0.,1.))/vec2(4.,3.);
   float span53=float(textureSize(domestic,0).x)*.25*texel53*(1.+first53/max(length(vViewPosition),.48));
   vec3 relief53=textureLod(domestic,atlas53,clamp(log2(max(1.,span53)),0.,4.2)).rgb;
   relief53/=1.+9.*dot(relief53,vec3(.21,.72,.07));
   vec3 paint53=mix(vec3(.97,.805,.63),vec3(.68,.795,.889),seed53.y);
   vec3 daylight53=mix(vec3(.089,.118,.164),vec3(.201,.215,.219),sheetKey.z);
   vec2 edge53=min(at53,1.-at53)*size53;
   float sky53=(.40+.60*at53.y)*(.35+.65/(1.+.67*first53*first53));
   float border53=mix(edge53.x,edge53.y,side53);
   vec3 room53=paint53*daylight53*sky53*(.56+.44*smoothstep(.0,.29,border53));
   room53*=1.-.21*side53-.33*rear53;
   room53+=relief53*(.59*rear53+.056);
   room53=mix(room53,daylight53*(.64+.36*paint53)*(.28+.66*sky53),ceiling53);
   // The solar streak is clipped by the opening in front of the hit.
   // Project the mullion and lintel onto side walls, sill and floor.
   float sunFace53=dot(sun16,N16);
   vec2 az53=vec2(dot(sun16,tangent16),sun16.y)/max(.05,sunFace53);
   vec2 aperture53=at53*size53+lo53+az53*first53;
   vec2 gap53=min(aperture53,desc.zw-aperture53);
   float softness53=.024+.031*first53+texel53*.97;
   float cut53=min(gap53.x,gap53.y);
   float frame53=abs(aperture53.x-.5*desc.z);
   float beam53=smoothstep(.043-softness53,.043+softness53,cut53)
     *smoothstep(.021-softness53,.021+softness53,frame53)
     *smoothstep(.02,.20,sunFace53)*smoothstep(.016,.10,sun16.y);
   room53+=paint53*vec3(.215,.189,.145)*beam53*(1.-ceiling53)*(.38+.62*fine53);
   // Contact shadow under the wardrobe cornice and around its door split.
   float wood53=(.23+.30*seed53.y)*(.92-.62*divider53);
   room53*=1.-cabinet53*(1.-wood53)*fine53;
   float fixtureMask53=1.-smoothstep(-aa53*2.,aa53*2.,shade53);
   room53*=1.-seen53*(.48*fixtureMask53+.29*cord53*step(.10,fixture53.y));
   // The original near-wall test is the frame reveal, not the back wall.
   float reveal53=.23+.77*smoothstep(.0,.125,reach);
   insideLight=mix(insideLight,room53*reveal53,daylightRoom53);
  }
  // Cloth behind the glass.`)
 sub('  insideLight=mix(insideLight,cloth16,coverage16*.77*step(.18,sheetKey.x)*smoothstep(.01,.108,reach));',`  // Partially translucent woven panels catch the sky on their outward
  // faces. Clamp their detail before the thread spacing reaches one pixel.
  vec2 fabric53=vec2(.02+.96*clamp(drape16.x,0.,1.),.02+.96*clamp(drape16.y,0.,1.));
  vec2 clothTile53=(vec2(1.,1.)+.083+.834*fabric53)/vec2(4.,3.);
  vec3 pattern53=textureLod(domestic,clothTile53,clamp(log2(max(1.,float(textureSize(domestic,0).x)*texel53*.25)),0.,4.)).rgb;
  float weave53=clamp(dot(pattern53,vec3(2.,4.,1.)),.0,.43);
  float net53=mix(.74,1.38,sheetKey.x)*(.62+.38*pane.y);
  float hem53=1.-smoothstep(.016,.037+.82*texel53,abs(drape16.y-.072));
  cloth16*=mix(1.,net53*(1.+fine53*(weave53-.10-.25*hem53)),daylightRoom53);
  float masked53=coverage16*.77*step(.18,sheetKey.x)*smoothstep(.01,.108,reach);
  insideLight=mix(insideLight,cloth16,masked53);`)
 sub('insideLight*vColor.rgb*(.8-.74*fresnel)*mix(.37,1.,wall)', 'insideLight*vColor.rgb*(.8-.74*fresnel)*mix(.37,1.,max(wall,daylightRoom53))')
}
