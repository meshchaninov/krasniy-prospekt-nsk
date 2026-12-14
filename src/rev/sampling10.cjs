sub('const temporal=(()=>{',read('horizon10.js')+'\nconst temporal=(()=>{')
sub('streetMirror.stop();temporal.finish()','streetMirror.stop();cavity10.render();temporal.finish()')
sub('const inputs={previousFrame:', 'const inputs={visibility10:cavity10.visibility,cavityActive:cavity10.active,previousFrame:')
sub('uniform sampler2D here,previousFrame,zBuffer;','uniform sampler2D here,previousFrame,zBuffer,visibility10; uniform float cavityActive;')
sub('vec3 loadC(vec2 uv){return clamp(texture2D(here,uv).rgb,vec3(0.),vec3(32.));}',`vec3 loadC(vec2 uv){
   vec3 rgb=clamp(texture2D(here,uv).rgb,vec3(0.),vec3(32.));
   if(cavityActive>.5){
     float ao=texture2D(visibility10,uv).r;
     float glare=smoothstep(.22,1.45,dot(rgb,vec3(.23,.68,.09)));
     rgb*=mix(ao,1.,.58*glare);
   }
   return rgb;
 }`)
sub('  float changes=smoothstep(.17,1.32,delta);',`  float changes=smoothstep(.17,1.32,delta);
  // Preserve subpixel coverage at the seams of stationary geometry. Move
  // less history into a newly visible region or an independently moving form.
  float still=1.-smoothstep(.83,2.81,move);
  float aligned=(1.-smoothstep(.006,.024,clearance))*still;
  aligned*=1.-smoothstep(.31,.69,delta);
  bounded=mix(bounded,clamp(history.rgb,lo-.012,hi+.012),.6*aligned);
  changes*=1.-.67*aligned;\n  blend+=.122*aligned*smoothstep(.66,.698,blend);`)
