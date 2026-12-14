// Coordinates are bound to the finger rings. Flexion changes the position
// and lighting without sliding the cuticle or skin folds across the mesh.
if(photo.z < -1.13 && photo.z > -1.18 && portraitSide.z<-.5){
  vec2 st=portraitSide.xy;
  float a=6.2831853*st.x;
  float across=sin(a),y=st.y;
  if(photo.z< -1.155){
    vec2 edge=vec2(abs(st.x-.5)*2.,st.y);
    float root=smoothstep(.0,.34,y-.08*edge.x*edge.x);
    float white=smoothstep(.85,.96,y+.10*edge.x*edge.x);
    diffuseColor.rgb*=mix(vec3(.753,.601,.562),vec3(.94,1.01,1.034),root);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.58,.426,.322),white*.58);
    diffuseColor.rgb*=1.-.25*smoothstep(.76,1.,edge.x);
  }else{
    float palm=step(1.5,y);
    y-=palm*2.;
    vec2 fine21=vec2(across,y)*mix(vec2(12.,81.),vec2(28.,109.),palm);
    float pix=max(length(dFdx(fine21)),length(dFdy(fine21)));
    float detail=1.-smoothstep(.87,3.46,pix);
    float dorsum=smoothstep(-.66,.6,cos(a));
    float jitter=sin(5.*a+y*16.2)*.0037+.0045*sin(a*2.9+1.3);
    float crease=0.;
    float flush21=0.;
    if(palm<.5){
     float d=min(abs(y-.438-jitter),abs(y-.662-.6*jitter));
     float m=abs(y-.14-.028*across*across);
     float bend=min(d,abs(y-.457-.4*jitter));
     crease=1.-smoothstep(.002,.015+.002*pix,bend);
     flush21=.86*exp(-d*d*179.)+.71*exp(-m*m*102.)+.46*smoothstep(.76,.87,y);
     crease*=.65+.33*abs(cos(a));
     diffuseColor.rgb*=.887+.113*smoothstep(.091,.223,y);
    }else{
     // Tendons emerging from the cuff, two wrist lines and oblique flexion folds.
     float fan=across*(.82+.27*y)+.057*sin(5.*y);
     float ribs=cos(11.34*fan+.26)*smoothstep(.25,.55,y)*(1.-smoothstep(.72,.89,y));
     diffuseColor.rgb*=1.+.062*dorsum*ribs;
     float d=min(abs(y-.139+.018*across+jitter),abs(y-.19+.029*across+jitter));
     float f=min(abs(y-.586+.141*across+.092*across*across),abs(y-.65-.054*across+jitter));
     crease=(1.-smoothstep(.001,.013,d))*.63+(1.-smoothstep(.002,.018,f))*(1.-dorsum)*.71;
     flush21=.31+.59*smoothstep(.515,.798,y);
    }
    float fleck=fract(52.982*fract(dot(floor(fine21*1.032),vec2(.06711056,.00583715))))-.5;
    float mottling=sin(.72*fine21.x+.7*sin(.64*fine21.y))*cos(.56*fine21.y+.31*fine21.x);
    diffuseColor.rgb*=vec3(.96,.942,.919)+flush21*vec3(.052,-.031,-.038);
    diffuseColor.rgb*=1.+detail*(.095*fleck+.039*mottling-.226*crease);
  }
}
