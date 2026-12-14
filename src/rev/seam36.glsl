 // Follow the existing edge and inlet on the first leg of OSM way 66985226.
 // Measured in metre coordinates along and across the access way. Rain
 // sweeps dirt into the concrete gutter and exposes gravel on its lip.
 vec2 local36=st-vec2(-149.9,-71.9);
 float along36=dot(local36,vec2(.3106746,-.9505163));
 float side36=dot(local36,vec2(.9505163,.3106746));
 if(along36>1.8&&along36<24.7&&side36>1.03&&side36<2.82){
   float end36=smoothstep(1.97,3.,along36)*(1.-smoothstep(23.8,24.5,along36));
   float ch36=2.04-side36;
   float rough36=.56*flakeNoise+.44*grainMap.a-.49;
   float mouth36=length(vec2(.68*(along36-18.386),side36-1.809));
   float dip36=1.-smoothstep(.15,.85,mouth36+rough36*.43);
   float band36=abs(ch36+.088*rough36);
   float shade36=(1.-smoothstep(.0,.183,band36))*end36;
   float run36=(1.-smoothstep(.034,.369,band36+.13*rough36))*end36;
   float apron36=(1.-smoothstep(.071,.11,abs(ch36+.073+.04*rough36)))*end36;
   float stem36=(1.-smoothstep(.026,.211,abs(ch36-.174+.29*rough36)))*end36;
   float sand36=smoothstep(.49,.678,flakes.a+.32*rough36);
   vec3 cut36=vec3(.074,.061,.044)+.49*granules+.044*rough36;
   diffuseColor.rgb=mix(diffuseColor.rgb,cut36,clamp(apron36+.55*shade36*sand36+.35*stem36*sand36,0.,1.));
   diffuseColor.rgb*=1.-.36*shade36-.116*run36-.22*dip36;
   basin+=.123*run36+.058*stem36+.044*dip36-.052*apron36;
   low+=.066*run36+.063*dip36;
   gritNormal+=vec2(.95,-.31)*(.085*stem36+.263*rough36*run36);
 }
