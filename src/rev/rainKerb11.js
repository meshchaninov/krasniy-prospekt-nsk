// One profile shared by both sides of the carriageway. A shallow exposed
// bevel catches light above the paving and a damp band follows the gutter.
const kerbFace11=new T.Shape()
kerbFace11.moveTo(-.5,-.5)
for(let [x,y] of [[-.5,.444],[-.452,.5],[.452,.5],[.5,.444],[.5,-.5]])kerbFace11.lineTo(x,y)
kerbFace11.closePath()
const kerbGeo11=new T.ExtrudeGeometry(kerbFace11,{depth:1,steps:1,bevelEnabled:false})
kerbGeo11.rotateY(PI/2).translate(-.5,0,0)
const kerbMaterial11=concrete.clone()
kerbMaterial11.customProgramCacheKey=()=>'kerb11'
kerbMaterial11.onBeforeCompile=shader=>{
 shader.uniforms.rainGrain11={value:noise}
 shader.vertexShader='varying vec3 margin11;\n'+shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
  margin11=(instanceMatrix*vec4(position,1.)).xyz;
  vec2 anchor11=instanceMatrix[3].xz;
  vec2 blockUV11=anchor11*.192+vec2(abs(normal.x)>.86?position.z*.23:position.x,
        abs(normal.y)>.82?-position.z*.23:position.y*.192)*.656;
  vMapUv=blockUV11;
  vNormalMapUv=vMapUv;
  vRoughnessMapUv=vMapUv;
  vAoMapUv=vMapUv;`)
 shader.fragmentShader='uniform sampler2D rainGrain11; varying vec3 margin11;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  vec2 edge11=margin11.xz+margin11.y*vec2(.81,-.66);
  vec3 stone11=texture2D(rainGrain11,edge11*1.81).rgb;
  float pore11=texture2D(rainGrain11,edge11*10.92).a;
  float line11=margin11.y+.078*(stone11.r-.49)+.041*(pore11-.49);
  float under11=1.-smoothstep(.021,.104,line11);
  float salts11=(1.-smoothstep(.003,.021,abs(line11-.052)))*smoothstep(.44,.65,stone11.b);
  float bruise11=smoothstep(.561,.737,.34*pore11+.66*stone11.g);
  diffuseColor.rgb*=mix(vec3(1.12,1.093,1.064),vec3(.47,.403,.309),under11);
  diffuseColor.rgb*=1.04-.46*bruise11+.54*(pore11-.49)+.4*(stone11.r-.49);
  diffuseColor.rgb+=vec3(.034,.027,.018)*salts11;`)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  roughnessFactor=mix(roughnessFactor,.388,.74*under11+.19*bruise11);`)
}
