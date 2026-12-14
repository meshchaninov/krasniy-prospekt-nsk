float rand(vec2 uv);
 float distAt(vec2 uv);
 uniform float profile51,amount51,temperature51,diffusion51;
 uniform sampler2D small51,middle51,wide51;
 vec3 tent51(sampler2D source,vec2 uv){
   vec2 d=.86/vec2(textureSize(source,0));
   vec3 c=texture2D(source,uv+d).rgb+texture2D(source,uv-d).rgb;
   d.x=-d.x;
   return .25*(c+texture2D(source,uv+d).rgb+texture2D(source,uv-d).rgb);
 }
 vec3 optics51(vec3 v,vec2 uv){
   if(diffusion51<=0.)return v;
   vec3 nearLight=tent51(small51,uv),midLight=tent51(middle51,uv);
   vec3 longLight=tent51(wide51,uv);
   vec3 flux=.45*nearLight+.34*midLight+.21*longLight;
   // A small red return at the edge of overexposed areas of negative film.
   if(profile51==2.||profile51==5.)flux+=vec3(.67,.11,.025)*max(vec3(0.),nearLight-.68*v);
   float k=profile51==3.?.36:profile51==2.?.31:.228;
   return v+diffusion51*k*(flux-.35*min(v,flux));
 }
 // Work on scene-linear values so SDR photos and the extended path
 // share the same colour science. Preserve light ratios above white.
 vec3 stock51(vec3 v){
   if(amount51<=0.)return v;
   vec3 luma51=vec3(.2126,.7152,.0722);
   vec3 p=v*exp2(vec3(.36,.018,-.44)*temperature51);
   float y=dot(luma51,p);
   float t=y/(.28+y);
   float shade=1.-smoothstep(.10,.66,t),sun=smoothstep(.48,.92,t);
   float c=1.;
   if(profile51==5.){
    // Dusty amber sun, cooler shadow detail and olive foliage. Use a
    // luminance mask so deep reds and blue hour keep their own colour.
    float green=smoothstep(.01,.32,(p.g-max(p.r,p.b))/max(.035,y));
    float chroma=(max(max(p.r,p.g),p.b)-min(min(p.r,p.g),p.b))/max(.05,y);
    float neutral=1.-smoothstep(.25,1.25,chroma);
    vec3 split=mix(vec3(.835,1.02,1.125),vec3(1.144,1.021,.831),smoothstep(.10,.66,t));
    p*=mix(vec3(1.),split,.44+.56*neutral);
    p+=vec3(.17,-.031,-.055)*green*y;
    // Deeper low midtones with a soft toe and a long highlight rolloff.
    p*=.924+.14*smoothstep(.08,.48,t)-.23*sun;
    p+=vec3(.0015,.00205,.00235)*shade;
    c=1.052-.16*shade-.115*sun-.16*green;
   }else if(profile51==1.){
    // More separation between middle greys, less clipping in pale clouds.
    p*=mix(vec3(.983,1.01,1.05),vec3(1.034,1.006,.975),t);
    c=1.047-.096*sun;
    p*=1.+.036*shade+.044*t-.171*sun;
   }else if(profile51==2.){
    p*=vec3(1.076,1.02,.913)+vec3(-.15,.017,.21)*shade+vec3(.112,.008,-.096)*sun;
    p=mix(p,p.gbr,vec3(.029,.019,.056));
    p*=1.01+.13*shade-.21*sun;
    p+=vec3(.0042,.0049,.0061)*(1.-t);
    c=1.17-.14*sun;
   }else if(profile51==3.){
    float warmth=smoothstep(.028,.24,(p.r-p.b)/max(.02,y));
    vec3 cooled=mix(vec3(.776,1.061,1.182),vec3(1.16,1.012,.849),smoothstep(.22,.765,t));
    p*=mix(cooled,vec3(1.07,1.01,.928),.60*warmth*(1.-sun));
    p*=1.04+.34*shade-.20*sun;
    c=1.10-.17*shade;
   }else{
    float silver=dot(p,vec3(.313,.599,.088));
    p=vec3(silver*(.85+.35*t)+.0013);
   }
   p=mix(vec3(dot(luma51,p)),p,c);
   return max(vec3(0.),mix(v,p,amount51));
 }
 float grain51(vec2 pos,float lum){
   vec2 offset=vec2(27.71,71.43)*mod(floor(time*24.),149.);
   float a=rand(pos+offset),b=rand(pos.yx+offset.yx+vec2(43.,7.));
   float coarser=rand(floor(pos*.58)+offset+vec2(9.,3.));
   float density=.38+.62*(1.-smoothstep(.17,.88,lum));
   return (a+b-1.+.52*(coarser-.5))*density*(profile51==2.||profile51==4.?.118:.073);
 }
