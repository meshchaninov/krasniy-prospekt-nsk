// Afternoon and sunset share geometry and live simulation time.
{
sub("const tex={},loader=",`const daylight32={value:+(new URLSearchParams(location.search).get('light32')==='day')}
const tex={},loader=`)
sub("'sky.hdr',","'sky.hdr','day.hdr',")
sub("const sky=tex.sky",`let sky=daylight32.value?tex.day:tex.sky
const photo32={value:sky}
for(const sky of [tex.sky,tex.day]){`)
sub("scene.environmentIntensity=.65","}\nscene.environmentIntensity=.65")
sub("const sunDir=V(-.976,.0933,-.197).normalize()",`const sunDir=V()
const sun32={value:sunDir}`)
sub("sunlight.position.copy(sunDir).multiplyScalar(691)","")
sub('const flashlight=new',`function orient32(){
 const day=daylight32.value
 sky=photo32.value=day?tex.day:tex.sky
 if(day)sunDir.set(-.64,.617,.46).normalize()
 else sunDir.set(-.976,.0933,-.197).normalize()
 right19.set(0,1,0).cross(sunDir).normalize()
 up19.copy(sunDir).cross(right19).normalize()
 sunlight.position.copy(sunDir).multiplyScalar(691)
 sunlight.color.setHex(day?0xffedd4:0xffca91)
 closeSun.color.copy(sunlight.color)
 sunlight.intensity=day?5.08:7.18
 hemi.color.setHex(day?0xc1d9ff:0xb2ccff)
 hemi.groundColor.setHex(day?0xeee1ce:0xe9c5a7)
 hemi.intensity=day?1.54:1.23
 scene.environmentRotation.y=day?(.5998535-.5)*TAU-atan2(sunDir.z,sunDir.x):-2.94-.869
 scene.environmentIntensity=.65
 // Elevation projects the footprint of the district onto a taller rectangle.
 Object.assign(sunlight.shadow.camera,day?{left:-332,right:332,top:213,bottom:-179}:{left:-395,right:395,top:92,bottom:-52})
 Object.assign(closeSun.shadow.camera,day?{left:-39,right:39,top:26,bottom:-24}:{left:-39,right:39,top:21,bottom:-18})
 for(const light of [sunlight,closeSun]){
  light.shadow.needsUpdate=true
  light.shadow.camera.updateProjectionMatrix()
 }
}
orient32()
const flashlight=new`)
sub("photo:{value:sky},time,sun:{value:sunDir}","photo:photo32,time,sun:sun32,afternoon32:daylight32")
sub("uniform sampler2D photo;uniform vec3 sun;","uniform sampler2D photo;uniform vec3 sun;uniform float afternoon32;")
sub("vec3 c=texture2D(photo,uv).rgb;float g=clamp(dot(v,sun),0.,1.);",`float g=clamp(dot(v,sun),0.,1.);
 if(afternoon32>.5){
   float shift=time*.000064*smoothstep(.08,.35,h)*(1.-smoothstep(.90,.985,g));
   uv=vec2(.59985352+a*.159154943+shift,.5+asin(min(1.,h))*.318309886);
 }
 vec3 c=texture2D(photo,uv).rgb;`)
sub("float L25=max(.001,dot(c,",`if(afternoon32>.5){
  c*=vec3(2.69,2.80,2.93);
  c+=vec3(1.,.91,.78)*(.17*pow(g,55.)+1.06*pow(g,1200.)+28.*smoothstep(.999981,.999996,g));
  gl_FragColor=vec4(mix(c,vec3(.84,.9,.99),.69*exp(-h*21.)),1.);
  return;
 }
 float L25=max(.001,dot(c,`)
sub("skySheet:{value:sky},clockSheet:time","skySheet:photo32,clockSheet:time,afternoon32:daylight32,solar32:sun32")
sub("uniform sampler2D eastTex,skySheet;","uniform sampler2D eastTex,skySheet;uniform float afternoon32;uniform vec3 solar32;")
sub('vec3 sun16=normalize(vec3(-.976,.0933,-.197));','vec3 sun16=solar32;')
sub("float glint10=max(0.,dot(specDir,vec3(-.976,.0933,-.197)));",`float glint10=clamp(dot(specDir,solar32),0.,1.);
if(afternoon32>.5){
  float shift=clockSheet*.000064*smoothstep(.08,.35,v10)*(1.-smoothstep(.90,.985,glint10));
  sky10=vec2(.59985352+(atan(specDir.z,specDir.x)-atan(solar32.z,solar32.x))*.159154943+shift,.5+asin(min(1.,v10))*.318309886);
}`)
sub("vec3 heavens=textureLod(skySheet,sky10,0.).rgb*",`vec3 raw32=textureLod(skySheet,sky10,0.).rgb;
vec3 heavens=raw32*`)
sub("vec3 tint10=mix",`if(afternoon32>.5)heavens=raw32*vec3(2.69,2.8,2.93)+vec3(1.,.91,.78)*(.17*pow(glint10,55.)+1.06*pow(glint10,1200.));
vec3 tint10=mix`)
sub("register,lift,reflectors,history,render,setup,begin()",`register,lift,reflectors,history,render,setup,
 reset32(){ready=false;for(let c of cache){c.face=null;c.last=-50;c.tex.value=null;c.weight.value=0}},
 begin()`)
sub("lastMinute=minute","lastMinute=minute;clockTick.minute32=minute")
sub("const minute=floor(t/60)+1196","const minute=floor(t/60)+(daylight32.value?976:1196)")
sub("const irradianceField=await (async()=>{","async function readBounce32(response){")
sub("const stream=(await fetch('irradiance.bin')).body.pipeThrough","const stream=(await response).body.pipeThrough")
sub("})()\nlet radianceReady=false,probeTexture",`}
const bounces32=await Promise.all([readBounce32(fetch('irradiance.bin')),readBounce32(fetch('bounce32.bin'))])
const city32={value:bounces32[daylight32.value]}
let radianceReady=false,probeTexture,cube32,attached32=false`)
sub("const receivers19=new Set",`if(!attached32){
 attached32=true
 const receivers19=new Set`)
sub("shader.uniforms.cityVolume={value:irradianceField}","shader.uniforms.cityVolume=city32;shader.uniforms.bounceTime32=daylight32")
sub("'uniform highp sampler3D cityVolume;","'uniform float bounceTime32;uniform highp sampler3D cityVolume;")
sub("irradiance=irradiance*(.564+",`if(bounceTime32>.5){
  float bounceSide32=.64*geoN.x-.46*geoN.z;
  float diffuse32=clamp(.62-.42*geoN.y+.11*bounceSide32,0.,1.);
  secondary=vec3(1.06,.911,.753)*hemiInfo.a*(.76+.26*bounceSide32)+vec3(.29,.254,.222)*diffuse32*(.67+.72*skyOcclusion);
 }
 irradiance=irradiance*(.564+`)
sub("// Captured once at the edge",`}
 // Captured on light changes at the edge`)
sub("coatRadiance13.value=target.texture","cube32=target;coatRadiance13.value=target.texture")
sub("hemi.intensity=opts.gi?1.54:.55","hemi.intensity=opts.gi?(daylight32.value?1.82:1.54):.55")
sub("return {resolve,read:()=>prior}","return {resolve,reset32(){ready=false},read:()=>prior}")
sub("start(dt){\n   enabled=hdr", "reset32(){stamp=-1},start(dt){\n   enabled=hdr")
html=html.replace('<div id="options">',`<label>Время суток<select id="day32"><option value="1">День</option><option value="0">Вечер</option></select></label><div id="options">`)
sub("function menu(mode){",`$('day32').value=String(daylight32.value)
$('day32').onchange=()=>{
 const next=+$('day32').value
 if(next===daylight32.value)return
 daylight32.value=next
 sky.dispose()
 city32.value.dispose()
 city32.value=bounces32[next]
 scene.environment=null
 probeTexture?.dispose()
 cube32?.dispose()
 coatValid13.value=0;coatRadiance13.value=null
 orient32()
 streetMirror.reset32();temporal.reset32();camera19.reset32()
 dirty21=true;radianceReady=false
 clockTick(now)
}
function menu(mode){`)
}

