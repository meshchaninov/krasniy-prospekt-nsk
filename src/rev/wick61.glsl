 // On older flags the corners curl away from the bed. Water wicks
 // through fines in the joint even on days with little surface water.
 float worn61=smoothstep(.425,.646,.27*broad.g+.43*crag.b+.30*flakes.r);
 float seam61=min(border.x,border.y)+.11*(flakeNoise-.5)+.036*(grainMap.b-.5);
 float wetEdge61=(1.-smoothstep(.005,.04+.144*worn61,seam61))*detailMask;
 float edge61=wetEdge61*(.37+.63*hollow61);
 float rust61=smoothstep(.42,.669,.53*grainMap.r+.31*flakes.b+.16*flakeNoise);
 float clean61=smoothstep(.38,.68,.51*flakes.g+.26*crag.r+.23*grainMap.b);
 float pocket61=smoothstep(.32,.694,.37*crag.a+.4*flakes.a+.23*broad.r+.11*edge61);
 float low61=pocket61*(.43+.57*worn61);
 float wash61=clamp(.14*edge61+.43*low61+.31*wash,.0,1.);
 vec3 ochre61=vec3(.101,.069,.042)+vec3(.7,.56,.35)*granules;
 float debris61=wetEdge61*rust61*(.36+.43*lineWear+.23*worn61);
 diffuseColor.rgb=mix(diffuseColor.rgb,ochre61,.47*debris61);
 diffuseColor.rgb*=1.-.22*edge61-.093*low61-.09*grime;
 // A narrow mineral line beyond a drying patch. Keep clear mortar dry
 // relative to the water trapped at chipped mouths of the joints.
 float salt61=(1.-smoothstep(.01,.071,abs(low61-.354+.39*(grainMap.g-.48))))*clean61;
 diffuseColor.rgb+=vec3(.026,.021,.016)*salt61*near61;
 basin+=.046*wash61+.005*edge61+.032*low61-.024*(1.-worn61);
 low+=.037*wash61+.038*low61+.019*edge61-.013*(1.-pocket61);
 gritNormal+=.25*debris61*vec2(2.*grainMap.r-1.,2.*flakeNoise-1.);
 // Joint fines and fragments scatter the reflected light.
 microTilt-=.123*debris61+.076*joint;
 roughSample+=.064*edge61-.028*clean61;
 // A triangular spall at a corner. The aggregate in the bedding,
 // fractured surface and exposed arris are sampled independently.
 vec2 corner61=mix(.5+local61,.5-local61,step(.5,lot.rg));
 float risk61=smoothstep(.53,.735,.37*flakes.r+.39*crag.b+.24*broad.r+.48*grime+.47*wash+.21*curb);
 float chance61=fract(17.91*lot.b+lot.g*5.17+lot.r*9.17);
 float damage61=smoothstep(.943,.963,chance61+.099*risk61)*near61;
 if(damage61>.002){
    float length61=.084+.164*lot.g+.13*risk61;
    vec2 plane61=vec2(.69+lot.r,.63+lot.b);
    float distance61=dot(corner61,plane61)-length61+
      (.123*(flakeNoise-.5)+.072*(grainMap.r-.5)+.042*edgeGrain);
    float aa61=min(.025,.004+.49*far61);
    float cut61=1.-smoothstep(-aa61,aa61,distance61);
    float cleft61=1.-smoothstep(.002,.014+aa61,abs(distance61));
    float glint61=1.-smoothstep(.003,.021+aa61,abs(distance61-.019));
    float ash61=smoothstep(.29,.665,flakeNoise+grainMap.b-.5);
    float missing61=smoothstep(.52,.69,fract(lot.x*12.59));
    vec3 dirt61=vec3(.039,.029,.018)+granules*vec3(.74,.62,.54)+.207*aggregate;
    vec3 fragment61=diffuseColor.rgb*(.61+.17*ash61)+.23*granules;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(fragment61,dirt61,missing61),cut61*damage61);
    diffuseColor.rgb*=1.-.72*cleft61*damage61+.29*glint61*damage61;
    gritNormal+=damage61*(.47*(glint61-.41*cleft61)*normalize(plane61)*(2.*step(.5,lot.rg)-1.)+
      .59*cut61*vec2(grainMap.g-.5,flakeNoise-.5));
    basin+=.044*damage61*(.9*missing61*cut61+cleft61);
    low+=.034*damage61*cut61;
    microTilt-=.098*damage61*cut61;
 }

