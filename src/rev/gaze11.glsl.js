 if(photo.z < -2.5){
   // Gentle value and hue differences within the same family of hair colours.
   float tint11=complexion11.y;
   diffuseColor.rgb*=vec3(1.+.238*tint11,1.+.153*tint11,1.+.08*tint11);
 }
 if(photo.z>0.00001){
   vec2 pt=photo.xy;
   vec2 p11=vMapUv;
   vec2 eye11=vec2(abs(p11.x)-38.,p11.y);
   float close11=1.-smoothstep(3.8,10.6,length(vViewPosition));
   float eyeMask11=(1.-smoothstep(12.,21.,abs(eye11.x)))*(1.-smoothstep(4.1,10.7,abs(eye11.y)))*close11;
   float open11=motion11.w*close11;
   float smile11=complexion11.x*close11;
   float line11=1.-smoothstep(2.,29.,abs(p11.x));
   float lipY11=p11.y-photo.w;
   float lipMask11=1.-smoothstep(3.,17.,abs(lipY11));
   float corner11=smoothstep(6.,25.,abs(p11.x))*(1.-smoothstep(25.,42.,abs(p11.x)));
   lipY11+=2.22*smile11*corner11;
   float shift11=lipMask11*(2.22*smile11*corner11-2.84*line11*open11*smoothstep(-2.,3.,lipY11));
   pt.y-=shift11/1254.;
   // The pupils move within the eyelid, not with the brows or face outline.
   pt+=vec2(-motion11.y,motion11.z)*eyeMask11/1254.;
   vec3 faceTex=texture2D(features,pt).rgb;
   float span11=1.-smoothstep(12.,20.,abs(eye11.x));
   float arc11=1.65*pow(min(1.,abs(eye11.x)/18.),2.);
   float blink11=motion11.x*close11*span11;
   if(blink11>.001){
    float lineY11=mix(-7.2+arc11,3.24-arc11,motion11.x);
    float lid11=blink11*(1.-smoothstep(lineY11-1.36,lineY11+1.58,eye11.y))*
     smoothstep(-12.1,-7.33,eye11.y);
    vec3 skin11=texture2D(features,photo.xy+vec2(0.,(9.46+eye11.y*.78)/1254.)).rgb;
    float lash11=1.-smoothstep(.18,1.34,abs(eye11.y-lineY11));
    faceTex=mix(faceTex,skin11*vec3(1.051,1.022,1.008),lid11);
    faceTex*=1.-.72*lash11*blink11;
   }
   vec2 eyeShift11=eye11-vec2(sign(p11.x)*motion11.y,motion11.z);
   float glint11=1.-smoothstep(.15,1.53,length(eyeShift11+vec2(sign(p11.x)*1.6,1.73)));
   eyeGloss11=eyeMask11*(1.-motion11.x);
   faceTex+=vec3(.219,.251,.309)*glint11*eyeGloss11;
   float parted11=1.-smoothstep(0.,1.47,abs(lipY11-1.31*line11*open11)-1.95*line11*open11);
   faceTex=mix(faceTex,vec3(.045,.016,.012),parted11*line11*open11*.93);
   faceTex*=vec3(1.+.041*complexion11.z,1.+.006*complexion11.z,1.-.019*complexion11.z);
   diffuseColor.rgb=mix(vec3(.46,.25,.169),faceTex,photo.z);
 }
