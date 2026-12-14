sub('49.8,81.45,.686,.046','49.4,81.76,.475,.048')
sub('-46,-71,-1.125,.153','-42.6,-81.1,-1.236,.172')
sub('-41,16,-1.21,.264','-35.2,21.2,-1.052,.306')
sub('-4.2,100,-.065,.092','37.8,103.2,.221,.047')
sub('95,-42,1.568,.06','104,-47.7,1.684,.047')
sub("lens:66,motion:55,grain:32,sharp:18","lens:47,motion:43,grain:23,sharp:21,cinema:true,blur:false")
sub("['flash','Фонарь']","['cinema','Оптика и зерно'],['blur','Размытие в движении'],['flash','Фонарь']")
sub("const U={extended:", "let lastYaw=0,lastPitch=0\nconst U={optics:{value:1},velocity:{value:new T.Vector2()},extended:")
sub('uniform vec2 texel;uniform vec3 sunUV;', 'uniform vec2 texel,velocity;uniform float optics;uniform vec3 sunUV;')
sub("vec2 fringe=d*r*.004*lens;", "vec2 fringe=d*r*.0029*lens;")
sub("c+=glow*.009;",`c+=glow*.009*optics;
 if(dot(velocity,velocity)>.00000001){
 vec3 blur=vec3(0.);float weight=0.;
 for(int j=-3;j<=3;j++){
 vec2 loc=uv+velocity*(float(j)/3.);
 float test=1.-smoothstep(.15,.87,abs(z-distAt(loc))/max(1.,z));
 blur+=texture2D(img,loc).rgb*test;weight+=test;}
 c=mix(c,blur/max(.5,weight),.64);}
 c=mix(c,avg,min(.28,r*r*.95)*lens);
 `)
sub("U.ao.value=+opts.ao;U.air.value=+opts.air",`U.ao.value=+opts.ao;U.air.value=+(opts.cinema&&opts.air)
 U.optics.value=+opts.cinema
 if(!opts.cinema){U.lens.value=U.grain.value=U.sharp.value=0}
 U.velocity.value.set(0,0)
 if(opts.cinema&&opts.blur&&state==='walk'&&dt>.001&&abs(yaw-lastYaw)<.24&&abs(pitch-lastPitch)<.24)U.velocity.value.set((yaw-lastYaw)/cam.aspect,pitch-lastPitch).multiplyScalar(.0038/dt).clampLength(0,.012)
 lastYaw=yaw;lastPitch=pitch`)
sub("adapt+=(ev-adapt)*(1-exp(-dt*2.8))",`let nearWall=collision.some(([,l,r,t,b])=>x>l-3&&x<r+3&&z>t-3&&z<b+3)
 ev*=1.+.087*Number(nearWall)-.059*max(0,dir.dot(sunDir))
 adapt=opts.cinema?adapt+(ev-adapt)*(1-exp(-dt*(ev>adapt?1.83:3.3))):2**opts.ev`)
sub("c=mix(c,vec3(dot(c,vec3(.23,.68,.09))),.085);","c=mix(c,vec3(dot(c,vec3(.23,.68,.09))),.119);")
sub("vec3(.4545)","vec3(.459,.455,.454)")
sub("(.59*r+.42*r*r)","(.47*r+.35*r*r)")
sub("frame.samples=opts.quality>0?4:0","frame.samples=opts.quality>0?4:0")
sub("let m=[.34,.57,.8]","let m=[.32,.59,1.]")
sub("if(!i&&innerWidth/innerHeight<1.3)yaw=.344;","if(!i&&innerWidth/innerHeight<1.3)yaw=.55;")
sub("if(opts.reflection){","if(opts.reflection&&(opts.quality>0||frameNo%2===1)){")
sub("let aspect=innerWidth/innerHeight,ratio=Math.min(devicePixelRatio,1.65)*opts.res/100","let aspect=innerWidth/innerHeight,ratio=Math.min(devicePixelRatio,1.65)*opts.res/100*(opts.quality===0?.8:1)")
sub("sway=0,lookX=0","sway=0,lean=0,lookX=0")
sub("let f=mod*(photo?0:sway)","let f=mod*(photo?0:sway);lean+=((vx*cos(yaw)-vz*sin(yaw))*.008-lean)*(1-exp(-dt*6.9))")
sub("f*.012*cos(step)","f*.009*cos(step)-lean*mod")
sub("if(eye>terrain){dy-=dt*9.8;eye=max(terrain,eye+dy*dt)}else{dy=0;eye+=(terrain-eye)*u}","eye+=(terrain-eye)*(1-exp(-dt*13.2))")
sub("u=1-exp(-dt*11)","u=1-exp(-dt*8.9)")
