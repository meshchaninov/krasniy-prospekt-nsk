{
 // A third six-slice volume occupies the same texture unit. Its two moments
 // encode direction and the integral is split into warm and cool energy.
 sub("readBounce32(fetch('bounce32.bin'))","readBounce32(fetch('bounce32.bin')),readBounce32(fetch('night47.bin'))")
 sub('new Uint8Array(volume40.length*2)','new Uint8Array(volume40.length*3)')
 sub('combined40.set(second40,volume40.length)','combined40.set(second40,volume40.length);combined40.set(bounces32[2].image.data,volume40.length*2)')
 sub('height:416,depth:12','height:416,depth:18')
 sub('(slice+.5)/12.','(slice+.5)/18.')
 sub('(slice+6.5)/12.','(slice+6.5)/18.')
 const incident=`
 if(lamps40>.001){
   vec4 f47=texture(cityVolume,vec3(.5+(geomW.xz+geoN.xz*1.04)/624.,(min(slice,5.)+12.5)/18.));
   vec2 w47=vec2(f47.b,f47.a); w47*=w47;
   float lit47=w47.x*volumeEdge;
   float part47=clamp(w47.y/max(.0001,w47.x),0.,1.);
   vec2 dir47=(f47.rg-vec2(128./255.))*2.008/max(f47.b,.003);
   float fall47=clamp(.84+.77*dot(geoN.xz,dir47)+.22*geoN.y,.14,1.76);
   vec3 color47=mix(vec3(.66,.84,1.1),vec3(1.41,.91,.48),part47);
   float flux47=1.78*lit47/(.37+1.87*lit47);
   vec3 indirect47=color47*flux47*fall47;
   float opening47=(.24+.76*clearSky)*(.68+.32*geoN.y);
   vec3 diffuse47=vec3(.084,.118,.186)*opening47;
   irradiance+=lamps40*(indirect47+diffuse47)*(1.-contact);
 }`
 sub('// Diffuse landing spill.',incident+'\n // Diffuse landing spill.')
 const needles=`
 vec3 geomW=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
 vec3 geoN=(vec4(geometryNormal,0.)*viewMatrix).xyz;
 float zHeight=geomW.y;
 float slice=clamp((zHeight-.7)/2.3,0.,1.)+clamp((zHeight-3.)*.25,0.,1.)+
    clamp((zHeight-7.)/6.,0.,1.)+clamp((zHeight-13.)*.125,0.,1.)+clamp((zHeight-21.)*.1,0.,1.);
 vec2 coord47=geomW.xz/624.;
 float volumeEdge=1.-smoothstep(.41,.499,max(abs(coord47.x),abs(coord47.y)));
 float clearSky=1.,contact=0.;
 if(lamps40>.001){
  clearSky-=volumeEdge*texture(cityVolume,vec3(.5+coord47,(slice+.5)/18.)).b;
  vec2 pool47=texture2D(urbanLight,geomW.xz/760.+.5).gb;
  float stairs47=pool47.y*(1.-smoothstep(2.3,8.1,zHeight))*(.59-.39*geoN.y);
  float road47=pool47.x*(1.-smoothstep(9.3,17.,zHeight))*(.34+.66*max(.0,geoN.y));
  irradiance+=vec3(.81,.679,.535)*(.81*stairs47+.31*road47)*lamps40;
 }
 `+incident.replace('1.78*lit47/(.37+1.87*lit47)','2.85*lit47/(.34+6.75*lit47)').replace('vec3(1.41,.91,.48)','vec3(1.07,.87,.65)').replace('irradiance+=lamps40*(indirect47+diffuse47)*(1.-contact);',`
   float thin47=smoothstep(.023,.21,diffuseColor.g);
   float transmission47=.38+.56*max(0.,geoN.y)+.33*max(0.,dot(geoN.xz,dir47));
   float leaf47=mix(1.24,.51,thin47);
   irradiance+=lamps40*leaf47*(indirect47*transmission47+1.41*diffuse47);`)
 sub('leaf.onBeforeCompile=shader=>{',`leaf.onBeforeCompile=shader=>{
   shader.uniforms.cityVolume=city32
   shader.uniforms.urbanLight={value:urbanLight}
   shader.uniforms.lamps40=night40
   shader.fragmentShader='uniform highp sampler3D cityVolume;uniform sampler2D urbanLight;uniform float lamps40;\\n'+shader.fragmentShader`)
 sub('.replace(\'#include <lights_fragment_end>\',`#include <lights_fragment_end>\n       float underside=', '.replace(\'#include <lights_fragment_end>\',`'+needles+'\n #include <lights_fragment_end>\n       float underside=')
}
