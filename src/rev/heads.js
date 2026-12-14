 // Register each expression independently against the face's brow, philtrum and jaw.
 const faceCoordinates=[
 [160,10,156,237,291,1.01],[474,13,163,241,292,.955],[786,13,150,230,286,1.067],[1103,16,161,237,288,.986],
 [162,330,454,536,590,1.03],[478,318,454,535,589,1.026],[784,324,465,546,599,.993],[1106,320,457,536,590,.967],
 [164,635,768,851,915,1.02],[475,628,782,858,907,.945],[787,631,764,847,905,1.035],[1108,641,770,849,904,.955],
 [161,947,1075,1155,1219,.978],[476,946,1082,1161,1217,.995],[789,952,1086,1163,1208,.97],[1107,953,1087,1165,1212,.954]
 ]
 for(let cloth of [skin,second]){
 cloth.customProgramCacheKey=()=>'portrait-v3'
 cloth.onBeforeCompile=s=>{
 s.uniforms.features={value:tex.portraits};s.uniforms.gazeClock=time
 s.vertexShader='attribute vec4 featuresUV; varying vec4 photo; varying float blinkPhase;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
 photo=featuresUV;
 blinkPhase=fract(0.5+sin(featuresUV.w*3.3)*8.27);
 `)
 s.fragmentShader='uniform sampler2D features; uniform float gazeClock; varying vec4 photo; varying float blinkPhase;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 if(photo.z>0.001){
 vec2 pt=photo.xy;
 float dy=pt.y-photo.w;
 float blink=1.-smoothstep(.003,.019,abs(fract(gazeClock*(.184+.134*blinkPhase)+blinkPhase)-.5));
 pt.y+=blink*.012*(1.-smoothstep(0.,.013,abs(dy)));
 vec3 faceTex=texture2D(features,pt).rgb;
 diffuseColor.rgb=mix(diffuseColor.rgb,faceTex,photo.z);
 }`)
 }
 }
