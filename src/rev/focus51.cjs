{
 // Store inverse focus distance in the fourth meter lane only during AF.
 // The five-point median rejects a passing cable or thin railing.
 sub('const delta={value:0},old=', 'const focus51={value:0};let activeFocus51=false;const delta={value:0},old=')
 sub('const evaluate=quad({prior:old,','const evaluate=quad({focus51,prior:old,')
 sub('uniform sampler2D tiles,prior,zMap;',`uniform sampler2D tiles,prior,zMap;
   uniform float focus51;
   float centreFocus51(){
    float sample51[5];
    vec2 radius=vec2(.026,.034);
    sample51[0]=texture2D(zMap,vec2(.5)).r;
    sample51[1]=texture2D(zMap,vec2(.5)+radius).r;
    sample51[2]=texture2D(zMap,vec2(.5)-radius).r;
    sample51[3]=texture2D(zMap,vec2(.5)+vec2(radius.x,-radius.y)).r;
    sample51[4]=texture2D(zMap,vec2(.5)+vec2(-radius.x,radius.y)).r;
    for(int i=0;i<3;i++)for(int j=i+1;j<5;j++){
      float low=min(sample51[i],sample51[j]);
      sample51[j]=max(sample51[i],sample51[j]);sample51[i]=low;
    }
    return clamp((1.-sample51[2]*(1.-.132/850.))/.132,.005,2.);
   }`)
 sub('gl_FragColor=vec4(wanted*.5,solar,(avg+10.)/11.,high);',`if(focus51>.5){
    float target51=centreFocus51()*.5;
    if(focus51<1.5&&delta>=0.)target51=mix(before.a,target51,1.-exp(-delta*8.));
    high=target51;
   }
   gl_FragColor=vec4(wanted*.5,solar,(avg+10.)/11.,high);`)
 sub('if(!opts.cinema){ready=false;return}',`const auto51=opts.cinema&&!opts.original51&&opts.profile51&&opts.amount51>0&&opts.aperture51>0&&opts.distance51===0
  focus51.value=auto51?(activeFocus51&&state==='walk'?1:2):0
  activeFocus51=auto51
  if(!opts.cinema){ready=false;return}`)
 sub('profile51:{value:0},amount51:', 'aperture51:{value:0},distance51:{value:0},profile51:{value:0},amount51:')
 sub('U.profile51.value=p',`U.aperture51.value=opts.aperture51*.01*amt
  U.distance51.value=opts.distance51?1./distance51(opts.distance51):0
  U.profile51.value=p`)
 sub('uniform float profile51,amount51,','uniform float aperture51,distance51,profile51,amount51,')
 sub('vec3 tent51(',`vec3 defocus51(vec3 centre,vec2 uv,float z){
   float f=distance51==0.?texelFetch(meter19,ivec2(0),0).a*2.:distance51;
   float diopter=1./max(z,.25);
   float radius=min(6.8,abs(f-diopter)*10.8)*aperture51;
   if(radius<.36)return centre;
   vec2 step51=texel*(radius*clamp(.0009259/texel.y,.57,1.5));
   vec3 sum=centre;
   float weight=1.;
   vec2 unit51=vec2(1.,0.);
   for(int i=0;i<16;i++){
    float disk=sqrt((float(i)+.5)/16.);
    vec2 sampleUV=uv+unit51*step51*disk;
    float other=1./max(distAt(sampleUV),.25);
    float coc=abs(other-f)*10.8*aperture51;
    // Reject foreground leakage into the background and samples of
    // sharply focused objects at the edge of a blurred foreground.
    float k=1.-smoothstep(.009,.038+.15*diopter,other-diopter);
    k*=smoothstep(-.4,.5,coc-radius*disk+.33);
    vec3 light=texture2D(img,sampleUV).rgb;
    k*=1.+.48*smoothstep(.8,3.,dot(light,vec3(.2126,.7152,.0722)));
    sum+=light*k;weight+=k;
    unit51=mat2(-.737369,.67549,-.67549,-.737369)*unit51;
   }
   return mix(centre,sum/weight,smoothstep(.36,1.28,radius));
 }
 vec3 tent51(`)
 sub('c*=1.-min(.54,occ*.083)*ao;', 'if(aperture51>0.)c=defocus51(c,uv,z);\n c*=1.-min(.54,occ*.083)*ao;')
}
