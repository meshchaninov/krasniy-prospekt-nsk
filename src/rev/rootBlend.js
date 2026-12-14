const gardenKerb=standard(0xbebbbc,.78,.06)
 gardenKerb.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{kerbGrain:{value:tex.fine_diff},kerbBase:{value:tex.concrete_diff},kerbNoise:{value:noise}})
   s.vertexShader='varying vec3 kerbPt; varying vec2 corner;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   kerbPt=(instanceMatrix*vec4(transformed,1.)).xyz;
   corner=uv;
   `)
   s.fragmentShader='varying vec3 kerbPt; varying vec2 corner; uniform sampler2D kerbGrain,kerbNoise,kerbBase;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 st=kerbPt.xz+kerbPt.y*vec2(.824,1.121);
   vec3 grain=texture2D(kerbGrain,st*2.42).rgb;
   vec3 base=texture2D(kerbBase,st*1.74).rgb;
   vec3 stains=texture2D(kerbNoise,st*.62).rgb;
   float pores=texture2D(kerbNoise,st*12.).b;
   vec2 ed=.5-abs(corner-.5);
   float cornerWear=(1.-smoothstep(.002,.045+.051*pores,min(ed.x,ed.y)));
   float dark=smoothstep(.433,.72,stains.g*.74+.26*pores);
   float dampline=smoothstep(.184,.225,kerbPt.y+pores*.017);
   diffuseColor.rgb*=mix(vec3(.28,.235,.18),vec3(1.),dampline)*(.4+1.87*base+3.3*grain)*(.989-.47*dark+.74*(pores-.42))*(1.-.24*cornerWear);
   `)
 }
 soil.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{rootNoise:{value:noise},undergrass:{value:tex.grass_diff}})
  s.vertexShader='varying vec3 atRoot;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\natRoot=position;')
  s.fragmentShader='uniform sampler2D rootNoise,undergrass; varying vec3 atRoot;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 xz=atRoot.xz;
   vec3 disturbance=texture2D(rootNoise,xz*2.163).rgb;
   float grit=texture2D(rootNoise,xz*9.63).a;
   float cover=1.-smoothstep(.199,.241,atRoot.y+.084*(disturbance.g-.498)+.032*(grit-.47));
   float soilMix=smoothstep(.193,.202,atRoot.y)*cover;
   vec3 lawn=texture2D(undergrass,xz*vec2(.71,-.71)).rgb;
   diffuseColor.rgb=mix(diffuseColor.rgb,lawn*vec3(.52,.798,.41),.926*soilMix);
  `)
 }
