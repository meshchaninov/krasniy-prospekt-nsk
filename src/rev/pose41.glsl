attribute float rig41;
attribute vec4 drivePose41;
mat3 twist41(vec3 axis,float angle){
 vec3 v=axis*sin(angle);
 return mat3(cos(angle))+(1.-cos(angle))*outerProduct(axis,axis)
       +mat3(0.,v.z,-v.y,-v.z,0.,v.x,v.y,-v.x,0.);
}
// Shortest arc from the resting bone to the solved one.
mat3 align41(vec3 u,vec3 v){
 u=normalize(u);v=normalize(v);
 vec3 w=cross(u,v);
 mat3 k=mat3(0.,w.z,-w.y,-w.z,0.,w.x,w.y,-w.x,0.);
 return mat3(1.)+k+k*k/(1.+dot(u,v));
}
void cabin41(inout vec3 p,inout vec3 n){
 if(rig41<.5||abs(drivePose41.w)<.5)return;
 float eye=abs(drivePose41.w);
 bool bus=eye>1.52;
 vec3 origin=vec3(bus?.655:drivePose41.w>0.?.395:-.394,eye,bus?4.592:.105);
 if(rig41<1.5){
   vec3 neck=origin+vec3(0.,-.081,-.006);
   mat3 look=twist41(vec3(0.,1.,0.),drivePose41.x)*twist41(vec3(1.,0.,0.),drivePose41.y);
   p=neck+look*(p-neck);n=look*n;
   return;
 }
 float cy=bus?.48:.9,sy=sqrt(1.-cy*cy);
 vec3 normal41=vec3(0.,sy,cy);
 mat3 spin=twist41(normal41,-drivePose41.z);
 vec3 center=bus?vec3(.674,1.268,5.024):origin+vec3(0.,-.303,.418);
 vec3 held=center+spin*(p-center);
 if(rig41<3.){
   p=held;n=spin*n;
   return;
 }
 float side=rig41>120.?-1.:1., f=rig41-(side<0.?128.:4.);
 if(f>=99.5){
   p=held;n=spin*n;
   return;
 }
 float angle=bus?.18:.428;
 vec3 radial=vec3(side*cos(angle),sin(angle)*cy,-sin(angle)*sy);
 vec3 tangent=vec3(-side*sin(angle),cos(angle)*cy,-cos(angle)*sy);
 vec3 wrist=center+((bus?.224:.165)+.019)*radial-.03*tangent-.066*normal41;
 vec3 elbow=origin+vec3(side*(bus?.238:.222),bus?-.503:-.436,bus?.159:.143);
 vec3 shoulder=origin+vec3(.181*side,-.214,.022);
 vec3 goal=center+spin*(wrist-center);
 vec3 arm=elbow-shoulder,fore=wrist-elbow;
 vec3 reach=goal-shoulder;
 float d=length(reach);
 vec3 direction=reach/d;
 float along=(dot(arm,arm)-dot(fore,fore)+d*d)*.5/d;
 vec3 pole=normalize(arm-dot(direction,arm)*direction);
 vec3 solved=direction*along+pole*sqrt(max(0.,dot(arm,arm)-along*along));
 mat3 upper=align41(arm,solved), lower=align41(fore,reach-solved);
 float mid=clamp(.02*f,0.,1.),grip=smoothstep(50.,100.,f);
 vec3 offset=mix(upper*(p-elbow),lower*(p-elbow),mid);
 p=mix(shoulder+solved+offset,held,grip);
 n=normalize(mix(mix(upper*n,lower*n,mid),spin*n,grip));
}
