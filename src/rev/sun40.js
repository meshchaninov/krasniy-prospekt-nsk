// Civil time in Novosibirsk, late August. Elapsed simulation time stops on pause.
const query40=new URLSearchParams(location.search).get('minute')
let chosen40=query40!==null&&/^\d{1,4}$/.test(query40)?clamp(+query40,0,1439):daylight32.value?976:1196
let origin40=0, minute40=chosen40, skyDirty40=true, ambient40=1, azimuth40=0
const minuteAt40=t=>(chosen40+floor((t-origin40)/60)+1440)%1440
const daylight40={value:0}, night40={value:0}, sunFade40={value:1}, poles40=[]
const smooth40=(lo,hi,x)=>T.MathUtils.smoothstep(x,lo,hi)
const dome40=new T.WebGLRenderTarget(2048,1024,{type,depthBuffer:false,wrapS:T.RepeatWrapping})
dome40.texture.mapping=T.EquirectangularReflectionMapping
const panorama40=new T.Scene(),quadCamera40=new T.OrthographicCamera(-1,1,1,-1,0,1)
const altitude40={value:0}, dawn40={value:0}
panorama40.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 depthWrite:false,depthTest:false,
 uniforms:{evening:{value:tex.sky},day:{value:tex.day},blend:daylight40,altitude:altitude40,dawn:dawn40,visibleSun:sunFade40},
 vertexShader:`varying vec2 tex40;void main(){tex40=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 tex40;uniform sampler2D evening,day;uniform float blend,altitude,dawn,visibleSun;
 void main(){
  float a=(tex40.x-.5)*6.2831853;
  float el=max(0.,tex40.y-.5)*3.14159265;
  float h=sin(el),cs=cos(el);
  float se=max(.004,altitude),angle=asin(se);
  float g=clamp(h*se+cs*cos(angle)*cos(a),0.,1.);
  // Move the bright patch of each panorama with the solar disc.
  float influence=pow(g,3.);
  float d=el+(.665-angle)*influence*blend;
  float e=el+(.0934-angle)*influence;
  vec3 raw=texture2D(day,vec2(fract(.59985352+tex40.x-.5),.5+d*.318309886)).rgb;
  float l=dot(raw,vec3(.213,.715,.072));
  vec3 noon=max(vec3(0.),mix(vec3(l),raw,1.23))*vec3(1.74,1.89,2.16)*(1.-.28*pow(g,6.));
  noon*=mix(.87,1.045,smoothstep(.19,.599,l));
  noon=mix(noon,vec3(.84,.9,.99),.69*exp(-h*21.));
  vec3 c=texture2D(evening,vec2(fract(.6383+tex40.x-.5),.51055+e*.314)).rgb;
  float L=max(.001,dot(c,vec3(.243,.66,.097)));
  float rel=.387*clamp(log2(L/.635),-2.6,1.7)-.348-.253*pow(g,7.);
  float gray=smoothstep(.61,.96,min(c.r,c.g)/max(.01,c.b));
  c*=exp2(rel*mix(.32,1.,gray)*(1.-.72*smoothstep(.26,2.5,L)));
  c*=1.-.37*pow(g,18.)*smoothstep(.14,.72,L);
  c*=vec3(1.414,1.594,1.898)*mix(vec3(1.),vec3(1.58,1.034,.653),pow(g,4.));
  c=mix(c,vec3(.74,.76,.79),.68*exp(-h*26.));
  c*=mix(vec3(1.),vec3(.96,.885,1.07),dawn);
  float twilight=smoothstep(-.165,.015,altitude);
  float golden=smoothstep(-.022,.093,altitude);
  vec3 night=vec3(.005,.012,.033)*(.5+min(l,1.)) + vec3(.034,.032,.037)*exp(-h*8.);
  vec3 dusk=vec3(.09,.164,.338)*(.42+min(l,1.15)) + vec3(1.1,.29,.08)*exp(-h*7.)*(.23+1.6*pow(g,5.));
  c=mix(mix(night,dusk,twilight*twilight),c,golden);
  c=mix(c,noon,blend);
  c+=visibleSun*mix(vec3(1.,.54,.19),vec3(1.,.91,.78),blend)*(.166*pow(g,55.)+mix(2.14,1.06,blend)*pow(g,950.));
  gl_FragColor=vec4(c,1.);
 }`
})))
function paint40(){
 if(!skyDirty40)return
 const target=renderer.getRenderTarget()
 renderer.setRenderTarget(dome40)
 renderer.render(panorama40,quadCamera40)
 renderer.setRenderTarget(target)
 skyDirty40=false
}
