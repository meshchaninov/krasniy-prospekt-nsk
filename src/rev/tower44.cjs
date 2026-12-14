{
 swap("function instituteFront12(e,id,base,step,h,frame){","const windowVinyl10=",read('institute44.js'))
 sub('institute(e,id,ground,step,h)',`if(id===6)institute(side(pts[5],pts[8]),id,ground,step,h)
   else if(id===5||id===9)institute(e,id,ground,step,h)`)
 // The original parapet follows three separately rounded survey edges.
 // Move it behind the continuous apron without changing the roof seed.
 sub('roofDetail(e,h,classic,detail)',`if(i===17&&id>=6&&id<=8)
   roofDetail({...e,b:(x,y,z,...args)=>b(x,y,z-.28,...args)},h,classic,detail)
  else roofDetail(e,h,classic,detail)`)
 sub("bloom.addColorStop(0,'#342d26c8');bloom.addColorStop(1,'#2f292100')","bloom.addColorStop(0,'#342d266c');bloom.addColorStop(1,'#2f292100')")
 sub('return standard(0xffffff,.91,.012,{map,vertexColors:true,normalMap:tex.concrete_nor??null,normalScale:new T.Vector2(.11,.11)})',`const surface=standard(0xffffff,.91,.012,{map,vertexColors:true,normalMap:tex.concrete_nor??null,normalScale:new T.Vector2(.105,.105)})
 surface.onBeforeCompile=shader=>{
  shader.uniforms.mineral44={value:tex.concrete_diff}
  shader.vertexShader='varying vec3 precast44;\\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nprecast44=position;')
  shader.fragmentShader='varying vec3 precast44; uniform sampler2D mineral44;\\n'+shader.fragmentShader.replace('#include <map_fragment>',\`
  #include <map_fragment>
  // Old runoff under sills. Vertical flow follows gravity across the cast joints.
  vec2 metres44=vec2(-precast44.z,precast44.y);
  vec3 cast44=texture2D(mineral44,metres44*vec2(.126,.153)).rgb;
  vec3 run44=texture2D(mineral44,metres44*vec2(.281,.028)).rgb;
  float drip44=pow(smoothstep(.045,.26,run44.r),2.)*smoothstep(.35,1.,vMapUv.y);
  diffuseColor.rgb*=clamp(vec3(.78,.783,.77)+cast44*.92,vec3(.74),vec3(1.27))*(1.-.23*drip44);
  \`)
 }
 return surface`)
}
