// Lighting circuits for the eight shop interiors on the diagonal frontage.
// Hours are local weekdays. The switch lead/lag and overnight display
// power are estimates. A card and its lighting always use the same clock.
const circuit60={
 optical:[540,1200,.058,'Озерки','#195053'],
 kiosk:[480,1320,.041],
 bmk:[600,1260,.064,'БМК МАРКЕТ','#a91b26'],
 eye:[600,1200,.139,'Счастливый взгляд','#db4429'],
 deli:[450,1260,.074,'Торговая площадь','#a61f1e'],
 coffee:[415,1385,.31,'SKURATOV','#322920'],
 book:[540,1260,.097,'Читай-город','#1263a4'],
 fabric:[600,1140,.048]
}
const power60={value:new Float32Array(8)}
function tune60(m){
 Object.values(circuit60).forEach(([open,close,idle],i)=>{
    const start=T.MathUtils.smoothstep(m,open-18+i%5,open-3)
    const end=1-T.MathUtils.smoothstep(m,close+3,close+14+(i*7)%13)
    power60.value[i]=idle+(1-idle)*start*end
 })
}
tune60(minute40)
function dayCard60(kind){
 const [a,b,,title,color]=circuit60[kind]
 if(!title)return null
 const hh=m=>String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
 return [title,hh(a)+' – '+hh(b),color]
}
const arcBasis60={value:new T.Vector4()}
function bind60(shader){
 shader.uniforms.power60=power60
 shader.uniforms.arcBasis60=arcBasis60
 shader.fragmentShader=`
 uniform float power60[8];
 uniform vec4 arcBasis60;
 vec2 frontage60(vec2 xz){
   vec2 d=xz-arcBasis60.xy;
   return vec2(dot(d,arcBasis60.zw),dot(d,vec2(-arcBasis60.w,arcBasis60.z)));
 }
 float shop60(float u){
   if(u<16.88)return u<5.41?power60[0]:u<9.74?power60[1]:power60[2];
   if(u<38.53)return u<23.84?power60[3]:u<27.74?power60[4]:power60[5];
   return u<52.61?power60[6]:power60[7];
 }
 float case60(vec3 P){
    vec2 t=frontage60(P.xz);
    if(t.x<1.43||t.x>60.32||t.y>-.18||t.y< -3.24||P.y>4.15)return 1.;
    // Clip at the cut-through to the grocer on the adjoining street.
    if(t.x<2.10&&t.x+.58*t.y<-.42)return 1.;
    return shop60(t.x);
 }
 `+shader.fragmentShader
}
const shopTube60=flat(0xffffff)
shopTube60.customProgramCacheKey=()=>'fluorescent60'
shopTube60.onBeforeCompile=shader=>{
 bind60(shader)
 shader.vertexShader='varying vec3 tube60;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec4 p60=vec4(position,1.);
 #ifdef USE_INSTANCING
 p60=instanceMatrix*p60;
 #endif
 tube60=(modelMatrix*p60).xyz;`)
 shader.fragmentShader='varying vec3 tube60;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 float d60=case60(tube60);
 outgoingLight*=.014+1.11*d60*d60;
 #include <opaque_fragment>`)
}

