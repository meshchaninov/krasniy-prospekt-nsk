sub("const files=[","const files=['memorial.webp',")
swap("let ramps=","const route=",read("landscape.js"))
swap("let granite=","progress(78,",read("stele.js"))
sub('hypot(X-.6,Z+1.1)<5.8','hypot(X-.6,Z+1.1)<5.48')
sub('0xc1b07f','0xa8c87f')
sub("if(!wet)return m",`if(n==='grass'){
 m.onBeforeCompile=s=>{
 s.uniforms.variation={value:noise}
 s.fragmentShader='uniform sampler2D variation;\\n'+s.fragmentShader.replace('#include <map_fragment>',\`#include <map_fragment>
 vec2 p=vMapUv;
 vec3 v=texture2D(variation,p*.064).rgb*.66+texture2D(variation,p*.2).rgb*.34;
 float worn=smoothstep(.48,.68,v.r);
 diffuseColor.rgb*=mix(vec3(.84,1.02,.87),vec3(1.57,1.14,.78),worn)*(.37+1.15*v.b);
 \`)
 }
 }
 if(!wet)return m`)
sub("const files=[","const files=['etch.webp',")
swap('let granite=','let memorial=',read('underpass.js'))
swap('for(const led of [memorial','progress(78,',read('ribbon.js')+'\n'+read('column.js'))
