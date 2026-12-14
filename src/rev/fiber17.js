 if(photo.z < -2.5){
   // The crown follows a broad parting. Continue the combed direction down
   // the sides instead of pinching every strand into a point on top.
   float tint17=castFace17.y;
   if(abs(photo.w-2.)<.1||abs(photo.w-6.)<.1)tint17*=.433;
   if(photo.z < -3.5){
    float meridian17=abs(fract(6.*photo.x+.5)-.5);
    float thread17=(1.-smoothstep(.011,.026,meridian17))*smoothstep(.12,.31,photo.y);
    float close17=1.-smoothstep(2.,8.,length(vViewPosition));
    diffuseColor.rgb*=mix(vec3(.74,.873,1.23),vec3(1.37,1.03,.84),.5+.5*tint17);
    diffuseColor.rgb*=1.-.27*thread17*close17;
   }else{
    vec2 root17=vMapUv;
    float part17=root17.x+.192*root17.y+1.24*sin(root17.y*.151+tint17*2.);
    float strand17=part17*7.52+.78*sin(.982*part17+.35*root17.y);
    float detail17=1.-smoothstep(1.5,6.4,fwidth(strand17));
    float top17=1.-smoothstep(.26,.781,photo.y);
    if(abs(photo.w-8.)>.1&&abs(photo.w-12.)>.1){
     float comb17=sin(part17*1.421+.46*sin(part17*.166+root17.y*.74))*.042+sin(strand17)*detail17*.167;
     diffuseColor.rgb*=1.+top17*comb17;
    }
    diffuseColor.rgb*=vec3(1.+.369*tint17,1.+.288*tint17,1.+.241*tint17);
   }
 }
 if(photo.z>0.00001){
