   if(paneKind13>.5&&coatValid13>.5){
    vec3 eye13=normalize(vViewPosition);
    float dist13=length(vViewPosition);
    float face13=saturate(dot(eye13,normal));
    float visor13=1.-smoothstep(.1,.26,1.-sealUV.y);
    float gain13=1.-smoothstep(11.,34.,dist13);
    float angle13=1.-face13;
    vec2 edges13=min(sealUV,1.-sealUV);
    bool wind13=abs(paneKind13-3.)<.3;
    bool rear13=paneKind13<1.5;
    vec2 chart13=vec2((rear13||wind13)?paneLocal.x:paneLocal.z,paneLocal.y);
    float diff13=min(edges13.x*2.3,edges13.y);
    float wide13=wind13?.034:.022;
    float seal13=1.-smoothstep(wide13-.006,wide13+.01,diff13);
    // Privacy tint is stronger behind the B pillar. The glass top strip
    // and frit layer have their own density, independent of the sky glare.
    float privacy13=rear13?1.:wind13?0.:1.-smoothstep(-.28,-.19,paneLocal.z);
    vec3 bronze13=mix(vec3(.877,.993,1.014),vec3(.742,.896,.977),privacy13);
    vec3 image13=sharpCoat13(normal,eye13,.11+.93*(1.-gain13));
    float power13=(.167+.134*angle13+.378*fresnel)*(.832+.181*gain13)*(wind13?.883:1.);
    outgoingLight=mix(outgoingLight*(wind13?.793:.87),image13*bronze13,power13);
    outgoingLight*=1.-.136*privacy13-.178*visor13;
    diffuseColor.a=clamp(.578+.132*privacy13+.304*fresnel+.067*visor13,.52,.976);
    if(dist13<15.){
     vec2 grid13=chart13*166.;
     float aa13=1.-smoothstep(.27,.9,dist13*.14);
     float dots13=1.-smoothstep(.142,.327,length(fract(grid13)-.5));
     seal13=max(seal13,(1.-smoothstep(wide13+.015,wide13+.048,diff13))*mix(.181,dots13,aa13));
     if(wind13){
      float mask13=abs(sealUV.x-.5)+.107*(1.-sealUV.y);
      float pod13=smoothstep(.818,.834,sealUV.y)*(1.-smoothstep(.039,.044,mask13));
      seal13=max(seal13,pod13);
     }
     vec2 chartW13=chart13;
     if(wind13||rear13)chartW13.y=sealUV.y*.796;
     float wet13=.67;
     if(wind13){
      vec2 arm13=vec2(sealUV.x*1.642,chartW13.y);
      float sweep13=min(length(arm13-vec2(.891,.013)),length(arm13-vec2(1.488,.013)));
      float wipe13=(1.-smoothstep(.767,.796,sweep13))*smoothstep(.094,.17,sealUV.y);
      wipe13*=1.-smoothstep(.89,.957,sealUV.x);
      wet13=.994-.946*wipe13;
      outgoingLight+=vec3(.012,.019,.025)*smoothstep(.73,.791,sweep13)*(1.-smoothstep(.791,.801,sweep13));
     }
     vec2 beads=beads13(chartW13*vec2(63.,61.))*wet13;
     float strength13=(1.-smoothstep(2.,8.5,dist13))*(1.-seal13);
     outgoingLight+=strength13*(beads.g*vec3(.283,.312,.343)-beads.r*min(outgoingLight,vec3(.263))*.572);
    }
    outgoingLight=mix(outgoingLight,vec3(.005,.008,.012)+image13*.024,.929*seal13);
    diffuseColor.a=mix(diffuseColor.a,.984,seal13);
   }
