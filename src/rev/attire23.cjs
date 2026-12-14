{
 const original23=" let idx=citizens.length,ward=floor(idx/8)"
 swap(original23," if(!activity&&(idx%4===1||idx%11===0)){"," let idx=citizens.length")
 sub(' function identity17(',read('dyes23.js')+'\n function identity17(')
 sub('  const alternate=slot?', '  dye23(marker,actor,look,sequence,o)\n  const alternate=slot?')
 sub('  profileUV.push(0,0,material)',`  const lower23=region==='leg'||(region==='body'&&bone===0)
  const ink23=lower23?-swatches23[identity][1]:cloth?swatches23[identity][0]:0
  const inset23=(!back&&region==='body'&&!lower23)?[16,0,0,0,0,0,0,24,22,17,0,0,0,0,0,0][identity]:0
  let fade23=inset23?step(abs(xx),inset23-4,inset23+9):1
  if(!back&&region==='body'&&!lower23&&(identity===3||identity===15))fade23=step(abs(xx)+.43*(py-134),23,33)
  profileUV.push(ink23,fade23,material)`)
 sub('    profileUV.push(0,0,metal?-.352:-.844)','    profileUV.push(color===undefined?swatches23[identity][0]:0,1,metal?-.352:-.844)')
 sub('    complexion11=driver11[1].xyz;atlas17=driver11[2];castFace17=driver11[3].xyz;',`    complexion11=driver11[1].xyz;atlas17=driver11[2];castFace17=driver11[3].xyz;
  }else if(abs(photo.z)<.00001 && abs(profileUV.x)>1.){
    mat4 cloth23=getBoneMatrix(15.);
    float paint23=profileUV.x>0.?cloth23[1].w:cloth23[3].w;
    if(paint23>.5){
     vec3 ref23=mod(floor(abs(profileUV.x)/vec3(65536.,256.,1.)),256.)/255.;
     vec3 dye23=mod(floor(paint23/vec3(16384.,128.,1.)),128.)/127.;
     castFace17=pow((ref23+.055)/1.055,vec3(2.4));
     complexion11=pow((dye23+.055)/1.055,vec3(2.4));
     motion11=vec4(position.xyz,1.+floor(paint23/2097152.));
    }`)
 sub('    vec2 uvFine=vMapUv*vec2(1583.,2307.);',`    if(motion11.w>.5){
      // Convert the previous cloth into a neutral texture of its creases
      // and highlighted threads. Attenuate dye at unusually bright marks.
      vec3 luma23=vec3(.233,.678,.089);
      float base23=dot(castFace17,luma23);
      float ratio23=(dot(diffuseColor.rgb,luma23)+.001)/(base23+.001);
      float cover23=portraitSide.y*(1.-smoothstep(2.2,5.7,ratio23));
      vec3 pigment23=complexion11;
      if(motion11.w>1.5){
        float y23=motion11.y+.131*abs(motion11.x)-.064*motion11.z;
        float aa23=max(.0013,.67*fwidth(y23));
        if(motion11.w<2.5){
          float shoulder23=smoothstep(1.334-aa23,1.334+aa23,y23);
          float welt23=1.-smoothstep(.0016,.0026+aa23,abs(y23-1.329));
          pigment23=mix(pigment23,pigment23*vec3(.21,.25,.31),shoulder23);
          pigment23+=vec3(.125,.126,.118)*welt23*.003/(aa23+.002);
        }else{
          float band23=1.-smoothstep(.029-aa23,.029+aa23,abs(y23-1.27));
          float hem23=1.-smoothstep(.003,.004+aa23,abs(abs(y23-1.27)-.038));
          pigment23+=vec3(.243,.235,.206)*(band23+.38*hem23)*min(1.,.039/aa23);
        }
      }
      // Leave a little of the original dye's local chroma in the result.
      vec3 material23=pigment23*min(ratio23,2.68)+.11*(diffuseColor.rgb-castFace17*ratio23);
      diffuseColor.rgb=mix(diffuseColor.rgb,max(vec3(.001),material23),cover23);
    }
    vec2 uvFine=vMapUv*vec2(1583.,2307.);`)
 sub("cloth.customProgramCacheKey=()=>'faces17'","cloth.customProgramCacheKey=()=>'tailoring23'")
 sub("float z=local.y/k;","float z=-local.y/k;")
 const a=s.indexOf('function fence(A,B){'),b=s.indexOf('fence([36,86.75]',a)
 const rails=s.slice(a,b).replaceAll(',metal)',',galvanized23)').replace('.018,0x898b89)','.018,0x898b89,galvanized23)')
 swap('function fence(A,B){','fence([36,86.75]',"const galvanized23=standard(0xffffff,.57,.38,{envMapIntensity:.84})\n"+rails)
}
