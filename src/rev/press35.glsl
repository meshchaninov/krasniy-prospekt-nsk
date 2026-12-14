 // Weathered embossed flags between the eastern retail windows and
 // railing. Change material only along whole joints. Leave the other
 // streets, service patches and transplanted tree pits independent.
 vec2 pressSite=(slabId+.5)*vec2(.305,-.305);
 if(pressSite.x>82.3&&pressSite.x<102.1&&pressSite.y> -43.8&&pressSite.y<7.8){
   vec2 dieOffset=.0022*(grainMap.gb-.49)+.0023*(flakes.ba-.49)+.0057*(lot.xy-.5);
   vec2 stampUV=.5*slab+dieOffset;
   vec2 dx35=gx*3.,dy35=gy*3.;
   vec2 dw=vec2(.001953125,0.);
   float depth35=textureGrad(roughnessMap,stampUV,dx35,dy35).b;
   vec2 bevel=vec2(
     textureGrad(roughnessMap,stampUV+dw,dx35,dy35).b-textureGrad(roughnessMap,stampUV-dw,dx35,dy35).b,
     textureGrad(roughnessMap,stampUV+dw.yx,dx35,dy35).b-textureGrad(roughnessMap,stampUV-dw.yx,dx35,dy35).b);
   float rubbed=(.57+.29*weather11+.61*(flakeNoise-.5))*(1.-.75*spalled);
   rubbed*=.79+.24*smoothstep(.38,.59,flakes.r+.45*(grainMap.g-.48))+.221*(lot.y-.49);
   rubbed*=1.-.64*joint;
   float lip35=length(bevel)*rubbed;
   float groove=depth35*rubbed;

   float eroded=clamp(.926-.32*lineWear-.31*darkJoint-.31*break11-.17*wash,0.,1.);
   vec3 tone=vec3(.302,.211,.186)*(1.+.53*(grainMap.r-.5)+.27*tint+.32*(flakes.r-.5));
   diffuseColor.rgb=mix(diffuseColor.rgb,tone,.41*eroded*(1.-grout));
   diffuseColor.rgb*=vec3(1.045,.973,.992)*(1.-.132*groove-.262*joint+.34*lip35);
   gritNormal=gritNormal*.82+bevel*(2.38*rubbed);
   grout=max(grout,.224*groove);
   basin+=.044*groove;
   low+=.016*groove;
   roughSample+=.063*groove;
 }
