function blindMaterial62(lit){
 const mat=standard(0xffffff,.82,.0,{vertexColors:true})
 mat.customProgramCacheKey=()=>'louvers62-'+lit
 mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 coords62;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ncoords62=uv;')
   s.fragmentShader='varying vec2 coords62;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     // Slats dim smoothly as their projected period falls below two pixels.
     vec2 uv62=coords62;
     float pitch62=uv62.y/.041;
     float aa62=1.-smoothstep(.19,.63,fwidth(pitch62));
     float fold62=(.19*cos(6.283*pitch62)-.061*sin(12.566*pitch62))*aa62;
     float groove62=1.-smoothstep(0.,.012+fwidth(uv62.x),uv62.x);
     float weave62=.035*cos(93.*uv62.x+uv62.y*2.)*(1.-smoothstep(.015,.045,fwidth(uv62.x)));
     vec3 fabric62=outgoingLight-.71*reflectedLight.directDiffuse-.86*reflectedLight.directSpecular;
     fabric62=max(fabric62,vec3(.002))+.082*diffuseColor.rgb*bounceTime32;
     ${lit?'fabric62+=diffuseColor.rgb*vec3(.96,.834,.512)*(.08+lamps40*.57);':''}
     outgoingLight=fabric62*(.96+weave62+(uv62.y<2.4?fold62:-.3*groove62));
     #include <opaque_fragment>`)
 }
 return mat
}
const shade62=blindMaterial62(false),occupied62=blindMaterial62(true)
