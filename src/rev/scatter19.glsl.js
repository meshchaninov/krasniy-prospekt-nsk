 vec4 read19=optics>.5?texelFetch(meter19,ivec2(0),0):vec4(.5,0.,0.,0.);
 float aperture19=exposure*read19.r*2.;
 if(air>.01){
   vec3 ray=vec3((2.*uv-1.)*scale19,-1.);
   float sunAngle=dot(normalize(ray),viewSun19);
   float radius=sqrt(max(.0,2.-2.*sunAngle));
   float reach=min(244.,z*length(ray))/244.;
   float phase19=max(0.,sunAngle);
   float glow19=.0;
   if(level19>.5&&sunAngle>.25){
    vec2 size19=vec2(textureSize(scatter19,0));
    vec2 pixel19=uv*size19-.5;
    ivec2 origin19=ivec2(floor(pixel19));
    vec2 pair19=fract(pixel19);
    float total19=.0;
    for(int j=0;j<4;j++){
     ivec2 o=ivec2(j&1,j>>1);
     vec2 tile=texelFetch(scatter19,clamp(origin19+o,ivec2(0),ivec2(size19)-1),0).rg;
     vec2 q=mix(1.-pair19,pair19,vec2(o));
     float dv=(reach-tile.y)/(.01+.095*reach);
     float weight=q.x*q.y/(1.+dv*dv);
     total19+=weight;
     glow19+=tile.x*weight*min(1.,reach/max(.001,tile.y));
    }
    glow19=(glow19+.003*reach)/(total19+.006);
   }else if(level19<.5)glow19=.49*reach;
   float forward19=.008*phase19+.148*pow(phase19,7.)+.351*pow(phase19,56.);
   float veil19=sunUV.z*read19.g*(.032*exp(-radius*2.13)+.367*exp(-radius*10.6));
   c+=vec3(1.,.696,.385)*(glow19*forward19+veil19);
 }
