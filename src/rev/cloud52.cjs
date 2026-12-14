{
 // The environment remains in the renderer's solar frame for PMREM. Fetch
 // both HDR sources in the same fixed world frame, with their photographic
 // suns suppressed. The only moving light is then the analytical sun.
 sub('const panorama40=new T.Scene()', 'const bearing52={value:0}\nconst panorama40=new T.Scene()')
 sub('uniforms:{evening:{value:tex.sky}', 'uniforms:{bearing52,evening:{value:tex.sky}')
 sub('renderer.setRenderTarget(dome40)', 'bearing52.value=-azimuth40;renderer.setRenderTarget(dome40)')
 sub('uniform float blend,altitude,dawn,visibleSun;', `uniform float blend,altitude,dawn,visibleSun,bearing52;
 const vec3 weight52=vec3(.213,.715,.072);
 // Estimate the lower cloud optical depth relative to the clear part of
 // the photographic sky. Sampling by direction keeps the pole continuous.
 float clear52(float h){return .104+.243*exp(-h*3.55);}
 vec2 address52(vec3 v){
  return vec2(.20725+atan(v.z,v.x)*.159154943,.502+.3169*asin(clamp(v.y,0.,1.)));
 }
 float density52(vec3 dir){
  vec3 s=texture2D(day,address52(dir)).rgb;
  return smoothstep(.02,1.56,log2(max(.001,dot(s,weight52))/clear52(dir.y)));
 }
 // A small fBm perturbation in direction space breaks up the soft
 // edges of the 2k plates. No UV discontinuities on the horizon.
 float hash52(vec3 p){
   p=fract(p*vec3(.1031,.103,.0973));
   p+=dot(p,p.yxz+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float noise52(vec3 p){
   vec3 i=floor(p),f=fract(p);
   f=f*f*(3.-2.*f);
   vec3 d=vec3(1.,0.,0.);
   vec4 lo=vec4(hash52(i),hash52(i+d.xyz),hash52(i+d.yxz),hash52(i+d.xxy));
   i.z+=1.;
   vec4 hi=vec4(hash52(i),hash52(i+d.xyz),hash52(i+d.yxz),hash52(i+d.xxy));
   vec4 q=mix(lo,hi,f.z);
   vec2 edge=mix(q.xz,q.yw,f.x);
   return mix(edge.x,edge.y,f.y)-.5;
 }`)
 swap('  // Move the bright patch of each panorama', '  gl_FragColor=vec4(c,1.);',`  float az=a+bearing52;
  vec3 ray=vec3(cs*cos(az),h,cs*sin(az));
  vec3 solar=vec3(cos(angle)*cos(bearing52),se,cos(angle)*sin(bearing52));
  float horizon52=exp(-h*12.);
  float twilight=smoothstep(-.165,.015,altitude);
  float golden=smoothstep(-.022,.093,altitude);
  if(tex40.y<.49){
    gl_FragColor=vec4(mix(mix(vec3(.036,.042,.066),vec3(.37,.274,.36),twilight),
                      vec3(.75,.79,.87),golden),1.);
    return;
  }
  vec3 low=texture2D(day,address52(ray)).rgb;
  float l=max(.001,dot(low,weight52));
  // Neutralise the overexposed cores of both original HDR panoramas.
  // Keep the softer texture and illumination of the surrounding clouds.
  vec3 flatLow=mix(low/l,vec3(1.),smoothstep(1.4,4.,l));
  float low52=l/(1.+.86*max(0.,l-.56));
  vec3 high=texture2D(evening,vec2(.10925+az*.159154943,.51055+el*.314)).rgb;
  float L=max(.001,dot(high,weight52));
  vec3 flatHigh=mix(high/L,vec3(1.,1.,1.035),smoothstep(.61,2.23,L));
  float high52=L/(1.+1.43*max(0.,L-.377));
  float cloud=smoothstep(.02,1.56,log2(l/clear52(h)));
  float veil=smoothstep(.07,.39,high52-.27*exp(-h*6.));
  float weather=.54*noise52(ray*39.)+.30*noise52(ray*95.+11.)+.16*noise52(ray*232.);
  float variation=weather*smoothstep(.047,.22,h);
  vec3 along=solar-ray*dot(solar,ray);
  float n1=density52(normalize(ray+.036*along));
  float n2=density52(normalize(ray+.129*along));
  float opening=1.-.62*n1-.38*n2;
  float side=cloud*(opening-.30);
  float fine=(.58*cloud+.39*veil+2.25*cloud*(1.-cloud))*variation;
  float rim=visibleSun*(.64*side+.16*cloud*opening*pow(g,6.));
  // Daylight. Retain blue gaps and light the sunward boundary of each bank.
  vec3 noon=max(vec3(0.),mix(vec3(1.),flatLow,1.20))*low52*vec3(1.45,1.63,1.92);
  noon*=mix(.93,1.04,smoothstep(.19,.599,l))*(1.+.355*fine+rim);
  // Cool shadow under deep banks. Keep the silver rim facing the sun.
  float shade52=(.54*n1+.46*n2)*cloud;
  noon*=1.-.32*shade52*(.75+.25*smoothstep(.16,.61,h));
  noon+=vec3(.043,.05,.065)*veil*(1.-cloud);
  noon=mix(noon,vec3(.84,.9,.99),.69*exp(-h*21.));
  // A second, much thinner high layer receives low-angle orange light.
  float gray=smoothstep(.61,.96,min(flatHigh.r,flatHigh.g)/max(.01,flatHigh.b));
  float rel=.365*clamp(log2(high52/.635),-2.4,1.7)-.295;
  vec3 c=flatHigh*high52*exp2(rel*mix(.32,1.,gray))*vec3(1.20,1.39,1.74);
  c*=mix(vec3(1.),vec3(1.45,1.01,.72),pow(g,3.));
  c*=mix(vec3(1.),vec3(.96,.885,1.07),dawn);
  c*=1.+.42*variation*veil;
  vec3 underside=mix(vec3(.266,.32,.44),vec3(.622,.589,.612),min(1.,low52));
  vec3 sunset=vec3(1.03,.43,.143)*(.4+.9*opening)*(.18+.82*pow(g,3.));
  c=mix(c,(underside+sunset)*(1.+.62*fine+rim-.36*shade52),cloud*.68);
  c=mix(c,vec3(.74,.76,.79),.68*exp(-h*26.));
  vec3 night=vec3(.005,.012,.033)*(.54+.52*cloud+.28*veil)
             +vec3(.046,.034,.031)*exp(-h*5.3)*(.64+cloud*1.23);
  night*=1.+.42*fine;
  vec3 dusk=vec3(.077,.141,.322)*(.71+.44*veil)+vec3(.94,.273,.084)*exp(-h*6.4)*(.21+1.44*pow(g,5.));
  vec3 lowDusk=vec3(.127,.151,.239)+vec3(.655,.23,.145)*pow(g,4.)*(.19+opening);
  dusk=mix(dusk,lowDusk*(1.+.63*fine),.77*cloud);
  c=mix(mix(night,dusk,twilight*twilight),c,golden);
  c=mix(c,noon,blend);
  // Approximate the forward lobe of water droplets without moving the
  // photographic cloud silhouettes as the clock changes.
  float phase=.053*inversesqrt(max(.004,1.6241-1.58*g));
  float mie=phase*phase*phase*118.;
  vec3 solarTint=mix(vec3(1.,.523,.175),vec3(1.,.905,.765),blend);
  c+=visibleSun*solarTint*(.58+cloud*.49)*(.30*pow(g,8.)+mie*.39);
  c+=visibleSun*solarTint*(.159*pow(g,55.)+mix(2.04,1.16,blend)*pow(g,950.));
`)
 // Project a bounded horizontal wind displacement onto a cloud deck.
 // The same mapping drives the main camera, puddles and window reflections.
 const wind52=`vec2 moving52(vec3 ray,vec3 solar,float seconds){
  // Bound the excursion even over very long walks. A large translation
  // could fold the projection where the solar glare is held in place.
  float phase52=seconds*.0091;
  vec2 wind52=.09*vec2(sin(phase52),.54*(cos(phase52)-1.));
  float h=max(ray.y,0.);
  float pin=smoothstep(.944,.997,dot(ray,solar));
  ray.xz+=wind52*h*(1.-pin);
  ray=normalize(ray);
  float a=atan(ray.z,ray.x)-atan(solar.z,solar.x);
  return vec2(.5+a*.159154943,.5+asin(clamp(ray.y,0.,1.))*.318309886);
 }`
 sub('uniform float time;varying vec3 d;', 'uniform float time;varying vec3 d;\n'+wind52)
 swap(' float shift=time*.000064',' vec3 c=texture2D(photo,uv).rgb;', ' vec2 uv=moving52(v,sun,time);')
 sub('uniform sampler2D eastTex,skySheet;',wind52+'\n   uniform sampler2D eastTex,skySheet;')
 swap('float a10=atan(specDir.z,specDir.x)-atan(solar32.z,solar32.x);','vec3 heavens=textureLod(skySheet,sky10,0.).rgb;', 'float v10=max(0.,specDir.y);\nvec2 sky10=moving52(specDir,solar32,clockSheet);')
}
