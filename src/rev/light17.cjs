sub('function materialSet(n,scale,tint,wet=0){',read('roadLamps17.js')+'\nfunction materialSet(n,scale,tint,wet=0){')
sub(' Object.assign(s.uniforms,{refMap:roadImage',` if(wet===1){
   Object.assign(s.uniforms,{mapLamps17:roadLamps17.texture,originLamps17:roadLamps17.origin})
   s.fragmentShader="uniform highp sampler2D mapLamps17;uniform vec2 originLamps17;\\n"+s.fragmentShader
 }
 Object.assign(s.uniforms,{refMap:roadImage`)
sub('outgoingLight=mix(outgoingLight,min(spec,vec3(12.)),coverage*refl*safeUV);','outgoingLight=mix(outgoingLight,min(spec,vec3(12.)),coverage*refl*safeUV);\n`+(wet===1?`'+read('roadLamps17.glsl.js')+'`:\'\')+`')
sub('const {models,sections}=', 'const {models,sections,lamps17}=')
sub('  for(let b of lists){\n   b.visible=b.count>0','  roadLamps17.fill(cars,lamps17)\n  for(let b of lists){\n   b.visible=b.count>0')
