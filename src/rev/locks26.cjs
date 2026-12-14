{
 const txt=read('locks26.js')
 swap('  // Closely cropped grey hair follows the actual skull rings',' if(i===1){\n   patchHair(24,12',`  patchHair(59,19,crop26)
 }
${txt}
 if(receding||look===0||look===2||look===6||look===10)locks26()
`)
 // An angle that varies over the scalp also varies the spacing of the
 // streaks. Use separate screen-space cutoffs for each band. Keep the
 // clipped back lighter near the skin but fade the underlying hair paint.
 sub("  if(i===4&&!alt)fall=max(fall",`  if(identity===4){
   const nape26=step(-f,.15,.87)
   const fade26=step(r,43+6*nape26,63+8*nape26+sin(d*17))
   fall+=step(-f,.025,.43)*(fade26-fall)
  }
  if(i===4&&!alt)fall=max(fall`)
 swap('   float fiber=photo.x*6.2831853',' }else if(photo.z<-.5)diffuseColor.rgb=vec3(photo.xy,photo.w);',`
   float a26=photo.x*6.2831853,t26=photo.y;
   bool cropped26=abs(photo.w-4.)<.1;
   float seed26=photo.w+castFace17.y*.83;
   float back26=cropped26?1.:smoothstep(-.8,.45,-cos(a26));
   float tilt26=mix(.048,.095,back26);
   float path26=a26+tilt26*(sin(3.81*t26+seed26+2.*a26)
                  +.43*sin(4.36*t26+5.*a26+seed26)+.131*cos(12.*a26-6.*t26));
   float wake26=sin(path26*16.+t26*6.)+.35*cos(path26*29.+t26*3.);
   float phase26=path26+.0072*wake26+.0053*sin(37.*a26+6.*t26);
   float px26=fwidth(phase26);
   float coarse26=1.-smoothstep(.019,.069,px26);
   float mid26=1.-smoothstep(.006,.023,px26);
   float fine26=1.-smoothstep(.0018,.009,px26);
   float bundle26=sin(phase26*47.+wake26)*.109+cos(phase26*77.-2.63*t26)*.09;
   float accent26=sin(phase26*156.+sin(23.*t26+a26*17.))*.16+cos(phase26*217.-t26*6.)*.146;
   float thread26=cos(phase26*391.+.48*sin(173.*phase26))*.164+sin(phase26*541.+t26*11.)*.172;
   float comb26=coarse26*(bundle26+.109*wake26)+mid26*accent26+fine26*thread26;
   float grain26=mix(.16,.857,smoothstep(.05,.55,t26));
   if(cropped26)grain26=1.13;
   diffuseColor.rgb=vec3(1.+clamp(grain26*comb26,-.63,.942));
   float ridge26=coarse26*(.058*cos(47.*phase26+wake26)-.044*sin(77.*phase26-2.63*t26))+
            mid26*(.078*cos(phase26*156.)-.091*sin(phase26*217.));
   vec2 axis26=vec2(dFdx(phase26),dFdy(phase26));
   combSlope26=axis26*(grain26*ridge26/max(.00014,length(axis26)));
   if(cropped26){
     float base26=smoothstep(.696,.985,t26+.021*wake26+.067*comb26);
     diffuseColor.rgb*=mix(vec3(.93,.99,1.064),vec3(1.62,1.26,1.103),base26);
   }
`)
 sub(' float eyeGloss11=0.;',' float eyeGloss11=0.;\n vec2 combSlope26=vec2(0.);')
 const cut=' if(photo.z < -3.5)roughnessFactor=castFace17.y<0.?.938:.84;'
 sub(cut,cut+"\n`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>"+`
 if(photo.z < -2.5 && photo.z > -3.5){
   vec3 tilt26=vec3(combSlope26,0.);
   normal=normalize(normal+tilt26-normal*dot(normal,tilt26));
 }`)
}
