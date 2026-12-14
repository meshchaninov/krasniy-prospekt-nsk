 // Slot 15 is an expression control, kept in the existing 8x8 skinning texture.
 const share11='varying vec4 motion11; varying vec3 complexion11;\n'
 s.vertexShader=share11+'attribute vec3 profileUV; varying vec3 portraitSide; attribute vec4 featuresUV; varying vec4 photo;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
 portraitSide=profileUV; photo=featuresUV;
 motion11=vec4(0.);complexion11=vec3(0.);
 #ifdef USE_SKINNING
  if(photo.z>.00001||photo.z < -2.5){
    mat4 driver11=getBoneMatrix(15.);
    motion11=driver11[0];
    complexion11=driver11[1].xyz;
  }
 #endif
 `).replace('#include <begin_vertex>',`#include <begin_vertex>
 if(photo.z>.00001){
   vec2 fp11=vMapUv;
   float forehead11=1.-smoothstep(15.,41.,abs(fp11.x));
   float mandible11=smoothstep(photo.w-3.,photo.w+13.,fp11.y)*forehead11;
   transformed.y-=.0046*motion11.w*mandible11;
   transformed.z-=.0019*motion11.w*mandible11;
   float cheek11=1.-smoothstep(5.,25.,abs(abs(fp11.x)-32.));
   float smile11=1.-smoothstep(0.,29.,abs(fp11.y-photo.w+7.));
   transformed.y+=.00144*cheek11*smile11*complexion11.x;
 }
 `)
 s.fragmentShader=share11+'uniform sampler2D profileAtlas; varying vec3 portraitSide; uniform sampler2D features; uniform float gazeClock; varying vec4 photo;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float eyeGloss11=0.;
