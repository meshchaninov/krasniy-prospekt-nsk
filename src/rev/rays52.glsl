varying vec2 q;
 uniform sampler2D beauty,zMap,surfaceNoise,waterMask52;
 uniform highp sampler3D atlas52;
 uniform vec2 invProj,texel;
 uniform mat4 world52;
 uniform vec3 sunTint;
 uniform float block52,doBounce,doRay,dayGain,nightGain,full52;
 float zAt(vec2 p){return .132/(1.-textureLod(zMap,p,0.).r*(1.-.132/850.));}
 vec3 xyz(vec2 p){return vec3((p*2.-1.)*invProj,-1.)*zAt(p);}
 vec3 axis(vec3 v,vec2 d){
   vec3 a=xyz(q+d)-v,b=v-xyz(q-d);
   return abs(a.z)<abs(b.z)?a:b;
 }
 vec2 screen52(vec3 p){return .5-.5*p.xy/(invProj*p.z);}
 // Directly intersect the reflected camera ray with the current depth field.
 // Bracket the front-to-back crossing and reject an unrelated surface hidden
 // behind a silhouette. The existing planar pass covers rays leaving the view.
 vec3 reflection52(vec3 v,vec3 n,vec3 base,vec3 world,vec3 N){
   float z=-v.z;
   if(N.y<.84||world.y>.243||world.y<-.19||z>53.)return vec3(0.);
   vec3 eye=normalize(v);
   float f=max(.0,1.+dot(eye,n));
   if(f<.13)return vec3(0.);
   float wet=clamp(1.-textureLod(waterMask52,q,0.).a,0.,1.);
   if(wet<.025)return vec3(0.);
   vec3 ripple=textureLod(surfaceNoise,world.xz*.213,0.).rgb;
   vec3 up=vec3(world52[0].y,world52[1].y,world52[2].y);
   vec3 ray=reflect(eye,normalize(mix(n,up,.86)+mix(.038,.003,wet)*(ripple-.5)));
   vec3 start=v+.026*up;
   float last=0.,reach=min(65.,8.+z*3.45);
   for(int j=0;j<24;j++){
    float t=(float(j)+1.)/24.;
    float len=.044+reach*t*t;
    vec3 p=start+ray*len;
    if(p.z>-.144)break;
    vec2 uv=screen52(p);
    float edge=max(abs(uv.x-.5),abs(uv.y-.5));
    if(edge>.498)break;
    float d=-p.z-zAt(uv);
    if(d>=0.){
     float lo=last,hi=len;
     for(int k=0;k<5;k++){
       float mid=(lo+hi)*.5;
       vec3 test=start+ray*mid;
       if(-test.z>zAt(screen52(test)))hi=mid;else lo=mid;
     }
     vec3 dest=start+ray*hi;
     uv=screen52(dest);
     float error=abs(dest.z+zAt(uv));
     float weight=(1.-smoothstep(.065,.18-.012*dest.z,error))*(1.-smoothstep(.39,.495,edge));
     weight*=smoothstep(.055,.25,dot(dest-v,up))*(1.-smoothstep(31.,53.,z));
     vec3 reflected=textureLod(beauty,uv,0.).rgb;
     float moisture=wet;
     float gain=(.052+.39*f*f*f)*moisture*weight;
     return (min(reflected,vec3(2.1))-base)*gain;
    }
    last=len;
   }
   return vec3(0.);
 }
 // Irradiance from walls including those outside this frame. Linear
 // interpolation between sun angles and between four probe heights.
 vec3 incident52(vec3 world,vec3 N){
   vec2 st=.5+(world.xz+N.xz*2.26)/480.;
   float fall=1.-smoothstep(.415,.499,max(abs(st.x-.5),abs(st.y-.5)));
   float y=world.y;
   float h=clamp((y-.85)/4.65,0.,1.)+clamp((y-5.5)/8.5,0.,1.)+clamp((y-14.)/15.,0.,1.);
   float k=floor(block52);
   float w=(h+.5+4.*k)/28.;
   vec4 a=texture(atlas52,vec3(st,w)),b=texture(atlas52,vec3(st,w+4./28.));
   vec4 sky=mix(a*a,b*b,fract(block52));
   return sky.rgb*sunTint*dayGain*fall*(.76+.24*N.y);
 }
 vec3 diffuse52(vec3 v,vec3 norm,vec3 world,vec3 N,vec3 base){
   // Solid angle quadrature on visible surfaces. Clip long segments
   // against the depth field to limit leaks through silhouettes.
   vec3 sum=vec3(0.);
   float pixels=clamp(1.68/(-v.z*2.*invProj.y),.012,.17);
   vec2 extent=pixels*vec2(invProj.y/invProj.x,1.);
   vec2 dir=vec2(1.,0.);
   float steps=full52>.5?16.:10.;
   for(int i=0;i<16;i++){
    if(float(i)>=steps)break;
    float f=(float(i)+.5)/steps;
    vec2 point=q+dir*extent*(.053+f*f);
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
    if(max(abs(point.x-.5),abs(point.y-.5))>.497)continue;
    vec3 remote=xyz(point),diff=remote-v;
    float d2=dot(diff,diff);
    if(d2>18.||d2<.0001)continue;
    vec3 L=diff*inversesqrt(d2);
    float incidence=max(0.,dot(norm,L)-.085);
    if(incidence<=.0)continue;
    vec3 halfway=.5*(remote+v);
    float clear=smoothstep(-.14,-.016,zAt(screen52(halfway))+halfway.z);
    float falloff=incidence*clear/(1.+.69*d2);
    vec3 src=textureLod(beauty,point,0.).rgb;
    sum+=falloff*min(src,vec3(1.38));
   }
   vec3 surface=sqrt(clamp(base,vec3(.003),vec3(.9)));
   vec3 light=incident52(world,N)+sum*((.51+.52*nightGain)/steps);
   // Limit additive fill on deep shadows and already illuminated surfaces.
   vec3 transfer=surface*light;
   vec3 limit=.003+base*.38;
   return transfer*limit/(transfer+limit)*(1.-smoothstep(60.,128.,-v.z));
 }
 void main(){
   vec3 v=xyz(q);float z=-v.z;
   if(z>128.){gl_FragColor=vec4(0.,0.,0.,z);return;}
   vec3 dx=axis(v,vec2(texel.x,0.)),dy=axis(v,vec2(0.,texel.y));
   vec3 n=cross(dx,dy);n*=inversesqrt(max(1.e-20,dot(n,n)));
   vec3 world=(world52*vec4(v,1.)).xyz,N=mat3(world52)*n;
   vec3 base=max(vec3(0.),textureLod(beauty,q,0.).rgb);
   vec3 delta=vec3(0.);
   if(doBounce>.5)delta=diffuse52(v,n,world,N,base);
   if(doRay>.5)delta+=reflection52(v,n,base,world,N);
   float valid=1.-smoothstep(.24,.88,max(abs(dx.z),abs(dy.z))/max(1.,z));
   gl_FragColor=vec4(delta*valid,z);
 }
