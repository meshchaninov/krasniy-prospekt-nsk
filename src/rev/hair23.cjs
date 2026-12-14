{
 const m23=' const count17=new Uint16Array(16)'
 sub(m23,read('hair23.js')+'\n'+m23)
 // All headwear uses the same atlas-free features channel and patch layout.
 sub(" }else if(!receding)patchHair(68,14,tuft)",` }else if(cap){
  for(let part=0;part<panels23.length;part++){
   const [nx,ny]=panels23[part]
   patchHair(nx,ny,(u,v)=>[...hatPanel23(part,u,v,1,0,0),1,part*2+u,v])
  }
 }else if(!receding)patchHair(68,14,tuft)`)
 swap(" if(cap){\n   // Curved peak and a narrow stitched band around the crown."," if(i===1){\n   patchHair(24,12", "")
 sub("     colors.push(brush.r*level,brush.g*level,brush.b*level)","     if(cap)colors.push(1,1,1)\n     else colors.push(brush.r*level,brush.g*level,brush.b*level)")
 sub("  control[13]=hairTone",`  const style23=cap?millinery23(actor):0,part23=sample(14),crest23=sample(15)
  let firstHat23=-1
  control[13]=cap?style23:hairTone`)
 sub("   let low=step(y,59,89),center=1-step(side,7,29)",`   if(hair&&cap){
    if(firstHat23<0)firstHat23=n
    const code=face.getX(n),panel=floor(code*.5)
    ;[x,y,z]=hatPanel23(panel,code-panel*2,face.getY(n),style23,part23,turn)
   }
   let low=step(y,59,89),center=1-step(side,7,29)`)
 sub("    if(cap)y+=turn*step(z,37,59)*2.48",`    if(cap){
     y+=turn*step(z,37,59)*1.65
    }`)
 sub("   p.setXYZ(n,x*k,(691-top-y*vertical)*k,z*k)\n  }\n }",`   if(hair&&!cap){
    ;[x,y,z]=haircut23(x,y,z,look,actor,face.getX(n),turn,crest23,part23)
   }
   p.setXYZ(n,x*k,(691-top-y*vertical)*k,z*k)
  }
  if(firstHat23>=0){
    if(shape.attributes.normal===source.attributes.normal)shape.setAttribute('normal',source.attributes.normal.clone())
    shadeHat23(shape,firstHat23)
  }
 }`)
 // Under short cuts the hair fades before the neck ring meets the rear
 // of the skull. Keep both the registered ears and portrait side intact.
 sub("  if(i===4&&!alt)fall=max(fall",`  if(i===5||i===4||i===2||i===0){
   const under23=step(-f,.095,.664)
   const line23=1.38*sin(8.19*d+identity)+.74*sin(19.57*d)+1.78*abs(d)
   const age23=step(r,50.21+line23,71.32+.48*line23)
   fall+=under23*(age23-fall)
  }
  if(i===4&&!alt)fall=max(fall`)
 // Avoid expensive hair shading under the woven surfaces. Derivatives fade
 // the narrow seam and knitting patterns before they alias in distant views.
 sub(" if(photo.z < -2.5){\n   float fiber="," if(photo.z < -2.5 && photo.z > -3.5){\n   float fiber=")
 swap("    float meridian17=abs(fract(6.*photo.x+.5)-.5);","   }else{\n    vec2 root17=vMapUv;",`
    float patch23=floor(photo.x*.5);
    float u23=photo.x-2.*patch23;
    float v23=photo.y;
    bool knit23=tint17<0.;
    float variant23=abs(tint17);
    vec3 yarn23=knit23?
     (variant23<1.5?vec3(.235,.061,.035):variant23<2.5?vec3(.146,.157,.145):variant23<3.5?vec3(.185,.126,.056):vec3(.036,.048,.069)):
     (variant23<1.5?vec3(.033,.024,.025):variant23<2.5?vec3(.025,.041,.075):variant23<3.5?vec3(.083,.087,.048):vec3(.094,.027,.018));
    float line23=abs(fract(6.*u23+.5)-.5);
    float width23=fwidth(u23);
    float fine23=1.-smoothstep(.002,.017,width23);
    float thread23=1.-smoothstep(.001,.006,width23);
    if(knit23){
      float fold23=.013*sin(v23*9.3+u23*12.56637)*step(patch23,.5);
      float rib23=6.2831853*(u23+fold23)*(patch23>.5?93.:82.);
      float ridge23=.5+.5*cos(rib23);
      float yarnLoop23=cos(v23*(patch23>.5?113.:294.)+2.1*abs(sin(.5*rib23)));
      float woven23=.14*ridge23-.235*pow(1.-ridge23,4.)+.136*yarnLoop23*thread23;
      yarn23*=1.+fine23*woven23;
      if(patch23<.5){
       yarn23*=1.-.373*smoothstep(.784,.959,v23);
      }else if(patch23<1.5){
       yarn23*=1.16-.45*smoothstep(.72,.981,v23)-.293*(1.-smoothstep(.0,.17,v23));
      }else if(patch23<2.5){
       vec2 q23=abs(vec2(u23,v23)-.5);
       float hem23=smoothstep(.404,.471,max(q23.x,q23.y));
       yarn23=vec3(.142,.063,.023)*(1.-.51*hem23);
      }else if(patch23>3.5)yarn23=vec3(.036,.013,.004);
    }else{
      float twill23=sin((u23*126.+v23*43.)*6.2831853);
      yarn23*=1.+.124*twill23*thread23;
      if(patch23<.5){
       float seam23=1.-smoothstep(.006,.032,line23);
       float cord23=1.-smoothstep(.002,.008,abs(line23-.029));
       float trim23=.55+.45*cos(147.*v23);
       yarn23*=1.+fine23*(.73*cord23*trim23-.52*seam23)*smoothstep(.12,.41,v23);
      }else if(patch23<1.5){
       float hem23=smoothstep(.268,.441,abs(v23-.5));
       yarn23*=.862-.29*hem23+.39*hem23*thread23*(.5+.5*cos(701.*u23));
      }else if(patch23<2.5){
       float seam23=.5+.5*cos(74.*v23);
       yarn23*=mix(1.04,.57,smoothstep(.51,.697,v23))+.23*seam23*fine23;
      }else if(patch23>3.5){
       vec2 buckle23=abs(vec2((u23-.29)*6.2,(v23-.5)*.96));
       float metal23=1.-smoothstep(.067,.153,abs(max(buckle23.x,buckle23.y)-.348));
       yarn23=mix(.489*yarn23,vec3(.332,.284,.196),metal23);
      }
    }
    diffuseColor.rgb=yarn23;
`)
 sub("    diffuseColor.rgb*=vec3(1.+.369*tint17,1.+.288*tint17,1.+.241*tint17);",`    float warmth23=tint17*.5+.5;
    float white23=1.-smoothstep(.043,.387,dot(vColor.rgb,vec3(.32,.46,.22)));
    vec3 shade23=mix(vec3(.729,.703,.759),vec3(1.62,1.37,1.183),warmth23);
    diffuseColor.rgb*=mix(vec3(1.),shade23,.54+.459*white23);
    float root23=smoothstep(.69,.967,photo.y);
    diffuseColor.rgb*=1.+white23*(.14+.33*warmth23)-.16*root23;`)
 sub(" if(photo.z < -2.5 && photo.z > -3.5)roughnessFactor=.567;", " if(photo.z < -2.5 && photo.z > -3.5)roughnessFactor=.607;\n if(photo.z < -3.5)roughnessFactor=castFace17.y<0.?.938:.84;")
}
