// Evaluate the field after temporal accumulation so it never enters
// material history or the specular ray source.
sub('screenScene.add(new T.Mesh(new T.PlaneGeometry(2,2)',read('camera19.js')+'\nscreenScene.add(new T.Mesh(new T.PlaneGeometry(2,2)')
sub('temporal.finish();renderer.setRenderTarget(null)','temporal.finish();camera19.resolve(dt);renderer.setRenderTarget(null)')
sub('float distAt(vec2 uv){return .132/',`uniform sampler2D meter19,scatter19;
 uniform vec2 scale19;
 uniform vec3 viewSun19;
 uniform float level19;
 float distAt(vec2 uv){return .132/`)
swap(' let ev=1.024*2**opts.ev',' for(let n of [\'sharp\',\'grain\',\'lens\'])', ' U.exposure.value=2**opts.ev')
swap(' if(sunUV.z>.001&&air>.01){',' if(extended>.5){',read('scatter19.glsl.js'))
sub('c)*exposure*1.32','c)*aperture19*1.32')
sub(' c=film(max(vec3(0.),c)*exposure);',` vec3 current=max(vec3(0.),c)*aperture19;
 // Keep cloud detail where the former fit clipped to pure white.
 vec3 bend19=max(current-.78,vec3(0.));
 current-=.614*bend19*bend19/(bend19+1.62);
 c=film(current);`)
sub('c=clamp((c-.28)*1.053+.285,0.,1.);',`c=(c-.28)*1.053+.285;
 vec3 shoulder19=max(vec3(0.),c-.86);
 c=clamp(c-shoulder19*shoulder19/(shoulder19+.335),0.,1.);`)
sub(' c+=glow*.009*optics;', ' c+=glow*.0057*optics;')
sub('vec3(.693,.805,.867)','vec3(.776,.814,.842)')
sub(' vec4 proj=mproj*vec4(worldP,1.);', ` vec3 incoming19=reflectedLight.indirectDiffuse;
 float weight19=(1.-.82*puddle)*smoothstep(.043,.434,(incoming19.b-incoming19.r)/max(.01,incoming19.b));
 weight19*=1.-smoothstep(.028,.19,reflectedLight.directDiffuse.r);
 outgoingLight+=incoming19*vec3(.267,.136,-.072)*weight19;
 vec4 proj=mproj*vec4(worldP,1.);`)
for(let n=0;n<2;n++)sub('vec3(1.66,1.92,2.34)*mix(vec3(1.),vec3(1.89,1.02,.54)','vec3(1.414,1.594,1.898)*mix(vec3(1.),vec3(1.58,1.034,.653)')
sub('pow(g,55.)*.9+pow(g,800.)*3.+pow(g,30000.)*24.', 'pow(g,55.)*.292+pow(g,800.)*2.14+pow(g,30000.)*24.')
sub('.9*pow(glint10,55.)+2.7*pow(glint10,800.)','.292*pow(glint10,55.)+2.14*pow(glint10,800.)')
sub('float g=max(dot(v,sun),0.);',`float g=clamp(dot(v,sun),0.,1.);
 vec2 delta19=vec2(.008,.005);
 vec3 smoothSky19=.25*(texture2D(photo,uv+delta19).rgb+texture2D(photo,uv-delta19).rgb+
   texture2D(photo,uv+delta19*vec2(-1.,1.)).rgb+texture2D(photo,uv-delta19*vec2(-1.,1.)).rgb);
 c+=clamp(c-smoothSky19,-c*.37,c*.53)*.327;
 c*=1.-.37*pow(g,18.)*smoothstep(.14,.72,dot(c,vec3(.28,.64,.08)));`)
sub('outgoingLight=mix(reflectedCoat,.147*outgoingLight+.658*incident,amount)*corner;',`outgoingLight=mix(reflectedCoat,.147*outgoingLight+.658*incident,amount)*corner;
  vec3 knee19=max(vec3(0.),outgoingLight-1.044);
  outgoingLight-=knee19*knee19/(knee19+1.664);`)
sub('scene.fog=new T.FogExp2(0xabb7c7,.00294)',`scene.fog=new T.FogExp2(0xa8b4c1,.00252)
 // Radial range avoids making the same roof clearer as it nears the
 // side of the picture. Interpolate a vector, not the vertex lengths.
 for(let k of ['fog_pars_fragment','fog_pars_vertex','fog_vertex','fog_fragment']){
  T.ShaderChunk[k]=T.ShaderChunk[k].replace('varying float vFogDepth;', 'varying vec3 viewRange19;')
   .replace('vFogDepth = - mvPosition.z;', 'viewRange19 = mvPosition.xyz;')
  if(k==='fog_fragment')T.ShaderChunk[k]=T.ShaderChunk[k].replace('#ifdef USE_FOG','#ifdef USE_FOG\\nfloat vFogDepth=length(viewRange19);')
 }`)

