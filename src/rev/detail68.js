// The clothing UVs are not conventional texture coordinates on heads.
// Keep the registered front and profile UVs without the full animation shader.
function portrait68(s){
 s.uniforms.faces68={value:tex.portraits}
 s.uniforms.sides68={value:tex.profiles}
 const vary='varying vec4 face68; varying vec3 side68;\n'
 s.vertexShader=vary+'attribute vec4 featuresUV; attribute vec3 profileUV;\n'+
   s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
   face68=featuresUV; side68=profileUV;`)
 s.fragmentShader=vary+'uniform sampler2D faces68,sides68;\n'+
   s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(face68.z>0. || abs(face68.z+1.234)<.001){
     vec3 front68=texture2D(faces68,face68.xy).rgb;
     diffuseColor.rgb=mix(vec3(.46,.25,.169),front68,face68.z>0.?face68.z:1.);
   }
   if(side68.z>0.){
     vec3 profile68=texture2D(sides68,side68.xy).rgb;
     diffuseColor.rgb=mix(diffuseColor.rgb,profile68,side68.z);
   }`)
}

// Reuse the time-of-day panorama for moving vehicles and fallback glazing.
// The normal mobile path uses the full architectural shaders for buildings.
function glass68(s,kind){
 const room=kind==='window'
 const car=kind==='autoGlass'
 s.uniforms.sky68=photo32
 s.uniforms.sun68=sun32
 let vary=''
 if(room){
   s.uniforms.night68=night40
   s.uniforms.rooms68={value:tex.rooms}
   s.uniforms.shops68={value:tex.interiors}
   vary='varying vec3 opening68;\n'
   s.vertexShader=vary+'attribute vec4 opening;\n'+
    s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    opening68=vec3(uv.x-2.*step(1.5,uv.x),uv.y,opening.x);`)
 }
 s.fragmentShader=vary+'uniform sampler2D sky68; uniform vec3 sun68; uniform float night68;\n'+
   (room?'uniform sampler2D rooms68,shops68;\n':'')+
   s.fragmentShader.replace('#include <opaque_fragment>',`{
   vec3 view68=normalize(vViewPosition);
   vec3 ray68=(vec4(reflect(-view68,normal),0.)*viewMatrix).xyz;
   float grazing68=pow(1.-clamp(abs(dot(view68,normal)),0.,1.),4.);
   float angle68=atan(ray68.z,ray68.x)-atan(sun68.z,sun68.x);
   vec2 uv68=vec2(.5+angle68*.159154943,.5+asin(clamp(ray68.y,.025,1.))*.318309886);
   vec3 light68=texture2D(sky68,uv68).rgb;
   light68=light68/(1.+.33*light68)*vec3(.69,.86,.96);
   float skyWeight68=mix(.10,1.,smoothstep(-.05,.38,ray68.y));
   ${room?`
     vec2 pane68=clamp(opening68.xy,.02,.98);
     float id68=floor(opening68.z+.5);
     float shop68=mod(max(id68-12.,0.),18.);
     vec2 homeUV=(vec2(mod(id68,4.),floor(id68/4.))+pane68)/vec2(4.,3.);
     vec2 shopUV=(vec2(mod(shop68,3.),5.-floor(shop68/3.))+pane68)/vec2(3.,6.);
     vec3 inside68=id68<12.?texture2D(rooms68,homeUV).rgb:texture2D(shops68,shopUV).rgb;
     float lit68=id68<12.?step(.54,fract(id68*.618)):.92;
     outgoingLight=outgoingLight*.38+inside68*(.27+night68*lit68*.91);
     outgoingLight=mix(outgoingLight,light68,(.21+.54*grazing68)*skyWeight68);
   `:`
     float weight68=${car?'.42':'.35'}+.36*grazing68;
     outgoingLight=mix(outgoingLight,light68,weight68*skyWeight68);
     diffuseColor.a=mix(diffuseColor.a,.9,grazing68);
   `}
   }
   #include <opaque_fragment>`)
}
