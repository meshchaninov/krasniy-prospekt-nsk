sub('const temporal=(()=>{',read('jointHistory14.js')+'\nconst temporal=(()=>{')
sub('const inputs={visibility10:', 'const inputs={motion14:strideHistory14.vectorMap,animated14:strideHistory14.active,visibility10:')
sub('uniform mat4 toOld;uniform vec2 texel;uniform float retain;', 'uniform mat4 toOld;uniform vec2 texel;uniform float retain,animated14;uniform sampler2D motion14;')
sub('if(!enabled){stamp=-1;U.img.value=frame.texture','if(!enabled){strideHistory14.release();stamp=-1;U.img.value=frame.texture')
sub('inputs.previousFrame.value=back.texture','strideHistory14.render(p,stamp)\n   inputs.previousFrame.value=back.texture')
sub('float blend=retain;',`float blend=retain;
 float jointPrior14=0.,valid14=0.;
 if(animated14>.5&&distance<43.){
   vec4 flow=texture2D(motion14,q);
   float error14=abs(flow.z-distance);
   float tolerance14=.006+.0057*distance;
   if(flow.a>.13&&error14<tolerance14&&all(lessThan(abs(flow.xy),vec2(.34)))){
      // Reject samples on the wrong side of an occluding edge.
      valid14=1.-smoothstep(.43*tolerance14,tolerance14,error14);
      hit.xy=mix(hit.xy,q+flow.xy,valid14);
      jointPrior14=flow.a;
   }
 }`)
sub('float want=zLinear(hit.z);','float want=mix(zLinear(hit.z),jointPrior14,valid14);')
sub('now=mix(now,bounded,blend);',`// Steeper history rejection for mismatched limbs crossing a background.
  blend*=1.-valid14*(.57*smoothstep(.009,.061,clearance)+.137*changes);
  now=mix(now,bounded,blend);`)

sub('let key=v.type*10+lod*2,o=batches[key],g=o.geometry','let key=v.type*10+lod*2,o=batches[key],g=o.geometry\n   if(v.path&&d<40)v.hull14=batches[v.type*10+2].geometry')
sub('if(lod<2)local(shadows,side*m.axle,.029',`if(v.path&&d<19){
     const band14=(m.bus&&z===m.r?15:10+m.rim)*10
     if(!v.axles14)v.axles14=Array.from({length:4},()=>({transform:new T.Matrix4()}))
     let q14=v.axles14[(side===1?2:0)+(z===m.r?1:0)]
     q14.mesh=batches[band14+2].geometry
     q14.transform.copy(mat)
    }
    if(lod<2)local(shadows,side*m.axle,.029`)
