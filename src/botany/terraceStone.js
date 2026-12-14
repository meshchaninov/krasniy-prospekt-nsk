// Add per-slab variation and dark damp borders to the existing filtered wet paving.
let updateSward=()=>{}
{
 const prior=stone.onBeforeCompile
 stone.customProgramCacheKey=()=>'granite-rings'
 stone.onBeforeCompile=function(shader,r){
   prior.call(this,shader,r)
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   vec2 apron=worldP.xz-vec2(.6,-1.1);
   float radPlaza=length(apron);
   float apronEdge=min(min(abs(radPlaza-46.),abs(radPlaza-36.)),min(abs(radPlaza-12.6),min(abs(radPlaza-24.3),abs(radPlaza-26.))));
   float edging=1.-smoothstep(.11,.43+.34*grainMap.r,apronEdge);
   float drip=1.-smoothstep(.11,.34,apronEdge);
   float mica=texture2D(grit,st*2.51).g;
   float flecks=texture2D(patchTex,st*4.1).r;
   vec2 modular=vec2(st.x,-st.y)*(48./5.26);
   float extension=fract(sin(dot(floor(modular),vec2(2.367,7.197)))*1641.6);
   float stepFilter=1.-smoothstep(.23,.88,max(fwidth(modular.x),fwidth(modular.y)));
   diffuseColor.rgb*=vec3(1.18,1.125,1.09)*(.79+.39*flecks+.62*mica);
   diffuseColor.rgb*=1.+stepFilter*(.34*extension-.17);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.46,.34),edging*(.61+.62*crag.b));
   diffuseColor.rgb*=1.-.33*drip;
   wetting=clamp(wetting+.18*edging+.11*(flecks-.5),0.,1.);
   #include <roughnessmap_fragment>`)
 }
}
// Top surface of an edging stone is damp along the cut, with pale flecks in the stone.
function polishCoping(m){
 m.customProgramCacheKey=()=>'porphyry-edge'
 m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{fleckTex:{value:tex.fine_diff},stoneNoise:{value:noise}})
   s.vertexShader='varying vec3 facePt;varying vec2 slabUV;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   facePt=(instanceMatrix*vec4(transformed,1.)).xyz;
   slabUV=uv;
   `)
   s.fragmentShader='varying vec3 facePt;varying vec2 slabUV;uniform sampler2D fleckTex,stoneNoise;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 edgeUV=facePt.xz+vec2(.78,1.14)*facePt.y;
   vec3 speck=texture2D(fleckTex,edgeUV*2.06).rgb;
   vec3 marks=texture2D(stoneNoise,edgeUV*.236).rgb;
   vec3 chips=texture2D(stoneNoise,edgeUV*6.1).rgb;
   vec2 fromEnd=.5-abs(slabUV-.5);
   float edgeDip=1.-smoothstep(.0,.064+.021*chips.r,min(fromEnd.x,fromEnd.y));
   float patina=smoothstep(.49,.686,.84*marks.b+.16*chips.b);
   diffuseColor.rgb*=vec3(2.02,2.16,2.34)*(.66+.49*chips.b+.56*speck.r)*(1.-.37*patina)*(1.-.24*edgeDip);
   diffuseColor.rgb+=vec3(.084)*smoothstep(.61,.725,chips.r);
   `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(.65-.34*patina+.1*(marks.g-.5),.26,.77);
   `)
 }
}
