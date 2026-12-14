{
 sub(' if(receding||look===0||look===2||look===6||look===10)locks26()', ' if(receding)locks26()\n'+read('locks33.js'))
 // Stagger the lower edge and draw the underlying layer back from
 // the tips. A few independent, finer locks separate after mid-length.
 sub('curtain(startArc+span*u,v,-.385),.785)', 'curtain(startArc+span*u,v*(.918+.021*sin(u*35+look)),-.385),.669)')
 sub('let angle=center+strip*half*(1-.434*step(v,.854,1))',`let angle=center+strip*half*(1-.849*step(v,.754,1))+.053*step(v,.51,1)*sin(h*2.57+look)`)
 sub('peak*1.49+2.27*strip*jitter+2.44*jitter','peak*2.22+2.27*strip*jitter+4.38*jitter')
 sub('  // Short wisps break up the smooth silhouette',`  for(let h=0;h<21;h++){
   const seed=h*2.39996+look
   const axis=startArc+span*(h+.33+.16*cos(seed))/21
   const y0=.194+.13*sin(4.18*seed)
   const out=.045+.066*sin(seed*3.78)
   patchHair(2,7,(u,v)=>{
    const e=2*u-1,belly=sin(v*PI),tip=step(v,.68,1)
    const theta=axis+out*v+.043*belly*sin(5.09*v+seed)+e*.039*(.74+.26*belly-.719*tip)
    const t=y0+(.987-y0)*v
    const p=curtain(theta,t,.16+2.58*step(v,.03,.5)+.93*sin(seed*2.66+v*4.1),.31*(1-e*e),cos(seed))
    p[1]+=tip*(2.37+4.42*sin(seed))
    p[3]*=.84+.19*cos(seed*4.53)+.11*(1-e*e)
    p[4]=(axis+.038*e)/TAU
    return p
   },1,true)
  }
  // Short wisps break up the smooth silhouette`)
 sub('let width=.019+.005*cos(seed)','let width=.014+.006*cos(seed)')
 sub('let thick=.29+.42*sin(u*PI)*sin(v*PI)','let thick=.39+.91*sin(u*PI)*sin(v*PI)+.43*v')
 sub('v*v*(.71+.838*sin(seed*.83)+.514*cos(q*2.29))','v*v*(1.48+1.32*sin(seed*.83)+.792*cos(q*2.29))')
 sub("cloth.customProgramCacheKey=()=>'tailoring26'", "cloth.customProgramCacheKey=()=>'tailoring33'")
 sub(' vec2 combSlope26=vec2(0.);',' vec2 combSlope26=vec2(0.);\n vec3 guide33=vec3(0.);\n float lustre33=0.;')
 sub('   if(cropped26){\n\n     edge29=',`   // Resolve a broad layer before the fine filaments drop below a pixel.
   // Tangent is the derivative along a constant coordinate of the comb.
   float broad33=1.-smoothstep(.074,.23,px26);
   float streak33=cos(phase26*11.+seed26+.43*sin(t26*4.));
   float shadow33=sin(phase26*19.+t26*1.79+seed26);
   float weight33=cropped26?.26:(abs(photo.w-8.)<.1||abs(photo.w-12.)<.1)?.17:1.;
   float relief33=weight33*broad33*(.121*streak33+.105*shadow33);
   diffuseColor.rgb*=1.+relief33;
   vec3 tangent33=dFdx(vViewPosition)*axis26.y-dFdy(vViewPosition)*axis26.x;
   float size33=dot(tangent33,tangent33);
   guide33=tangent33*inversesqrt(max(1.e-18,size33));
   lustre33=weight33*(.32+.68*broad33)*smoothstep(1.e-17,1.e-14,size33)
             *clamp(.81+.96*relief33+.24*comb26,.34,1.27);
   if(cropped26){

     edge29=`)
 sub('roughnessFactor=.607+.115*edge29;', 'roughnessFactor=.655+.115*edge29-.112*lustre33;')
 // Re-shape only illumination already visible through the renderer's
 // shadow maps. Cap and skin fragments retain their original radiance.
 sub(" if(portraitSide.z<-.24&&portraitSide.z>-.47)metalnessFactor=.539;\n`)",` if(portraitSide.z<-.24&&portraitSide.z>-.47)metalnessFactor=.539;
\`).replace('#include <opaque_fragment>',\`
 #if NUM_DIR_LIGHTS > 0
 if(lustre33>.001){
   vec3 V33=normalize(vViewPosition);
   vec3 L33=directionalLights[0].direction;
   vec3 h33=V33+L33;
   h33*=inversesqrt(max(1.e-6,dot(h33,h33)));
   float crest33=dot(guide33,h33);
   float flash33=exp2(-49.*crest33*crest33);
   float inner33=exp2(-14.*(abs(crest33)-.16)*(abs(crest33)-.16));
   float fresnel33=1.-clamp(dot(V33,normal),0.,1.);
   float energy33=lustre33*(1.-edge29);
   vec3 beam33=reflectedLight.directSpecular*(1.36*flash33-.57)
        +reflectedLight.indirectSpecular*(.52*inner33-.33);
   vec3 glint33=reflectedLight.directDiffuse*(.138*flash33+.065*inner33)*vec3(1.,.94,.87);
   outgoingLight+=energy33*(beam33+glint33+.085*fresnel33*inner33*reflectedLight.indirectDiffuse);
 }
 #endif
 #include <opaque_fragment>
\`)`)
}
