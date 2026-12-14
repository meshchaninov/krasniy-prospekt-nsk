// Reuse the unfiltered street capture for the specular layer. The cube
// sampler stays unbound until the camera's six render passes have ended.
const coatRadiance13={value:null},coatValid13={value:0}
function bindCoat13(shader){
 Object.assign(shader.uniforms,{coatRadiance13,coatValid13})
 shader.fragmentShader=`
 uniform highp samplerCube coatRadiance13;
 uniform float coatValid13;
 vec3 sharpCoat13(vec3 n,vec3 view13,float blur){
   vec3 ray=(vec4(reflect(-view13,n),0.)*viewMatrix).xyz;
   // Match the low and high frequency exposures of the street panorama.
   vec3 reflected13=textureLod(coatRadiance13,ray,blur).rgb;
   float sky13=smoothstep(.088,.49,ray.y);
   vec3 lit13=reflected13*mix(vec3(.94,.981,1.014),vec3(.986,1.061,1.147),sky13);
   return mix(lit13,vec3(dot(lit13,vec3(.27,.61,.12))),.08+.121*sky13);
 }
 // Water beads are pinned to the part in its own coordinate system.
 // A dark contact rim and a bright upper arc fit inside each droplet.
 vec2 beads13(vec2 panel13){
   vec2 cell=floor(panel13),u=fract(panel13);
   vec3 h=fract(cell.xyx*vec3(.133,.219,.117));
   h+=dot(h,h.yzx+32.43);
   vec3 seed=fract((h.xxy+h.yxx)*h.zyx);
   vec2 q=u-.5+.418*(seed.rg-.5);
   q.x*=1.19;
   float size=.053+.208*seed.b*seed.b;
   float d=length(q)/size;
   float rim=smoothstep(.46,.93,d)*(1.-smoothstep(.89,1.25,d));
   float light=1.-smoothstep(.055,.684,length(q/size-vec2(.142,.42)));
   return vec2(rim,light)*smoothstep(.269,.679,seed.b);
 }
 `+shader.fragmentShader
}
