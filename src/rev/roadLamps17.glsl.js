 // Local headlamp spill and broad reflection on the worn binder between puddles.
 vec2 grid17=(worldP.xz-originLamps17)*.25;
 float range17=length(cameraPosition-worldP);
 if(range17<82.&&min(grid17.x,grid17.y)>=0.&&max(grid17.x,grid17.y)<48.){
  vec4 indices17=texelFetch(mapLamps17,ivec2(grid17),0);
  vec3 eye17=normalize(cameraPosition-worldP);
  float rough17=clamp(.042+.118*(1.-filmLayer)-.023*puddle,.015,.22);
  vec3 light17=vec3(0.);
  vec3 micro17=normalize(vec3((warp.x+.013*(grainMap.r-.5))*.91,1.,(warp.y+.013*(grainMap.b-.5))*.91));
  vec3 target17=reflect(-eye17,micro17);
  for(int i17=0;i17<4;i17++){
   int p17=int(indices17[i17]);
   if(p17==0)continue;
   ivec2 t17=ivec2(p17%48,p17/48);
   vec4 loc17=texelFetch(mapLamps17,t17,0);
   vec2 delta17=st-loc17.xy;
   float depth17=dot(delta17,loc17.zw);
   if(depth17<=.02)continue;
   vec4 power17=texelFetch(mapLamps17,t17+ivec2(1,0),0);
   if(depth17>=power17.z)continue;
   bool tail17=power17.w<0.;
   vec2 across17=vec2(loc17.w,-loc17.z);
   vec3 color17=tail17?vec3(1.,.021,.007):vec3(.985,.961,.897);
   float envelope17=(1.-smoothstep(power17.z*.58,power17.z,depth17))*smoothstep(.05,tail17?.38:1.12,depth17);
   float level17=abs(power17.w)*envelope17*(1.-smoothstep(tail17?1.65:3.7,tail17?2.56:5.13,abs(dot(delta17,across17))));
   float width17=tail17?.586+.409*depth17:.284+.246*depth17;
   for(int side17=-1;side17<=1;side17+=2){
    vec2 dir17=delta17-across17*float(side17)*power17.x;
    float sideDistance17=dot(dir17,across17)/width17;
    float falloff17=1./(1.+sideDistance17*sideDistance17);
    float radius17=dot(dir17,dir17)+power17.y*power17.y;
    vec3 L17=vec3(-dir17.x,power17.y,-dir17.y)*inversesqrt(radius17);
    float diffuse17=(tail17?.031:.151)*L17.y/(1.+radius17*.091);
    vec3 deviation17=L17-target17;
    float cone17=rough17+.047*inversesqrt(radius17);
    float response17=1./(1.+dot(deviation17,deviation17)/(cone17*cone17));
    float specular17=(.043+.157*wetting+.534*filmLayer+.269*puddle)*response17*response17;
    light17+=level17*falloff17*falloff17*color17*(specular17+diffuse17*(.46+4.*binder.g));
   }
  }
  outgoingLight+=light17*(1.-smoothstep(58.,82.,range17))*(.673+.521*grainMap.g+.338*edgeGrain);
 }
