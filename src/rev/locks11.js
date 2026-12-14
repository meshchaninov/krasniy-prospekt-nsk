 if(long){
  // Broad overlapping sheets lie beneath individual arc-shaped locks. Adjacent
  // clumps have correlated length and direction, diverging at the ends.
  const length=({3:132,7:102,11:116,14:88,15:121})[look],startArc=look===7?1.121:look===11?1.17:1.075
  const curl=look===11?1:look===7?.13:look===3?.69:.34
  function curtain(theta,t,layer=0,peak=0,jitter=0){
   let u=theta/TAU
   let root=tuft(u,.626)
   let side=sin(theta),back=cos(theta)
   let fall=step(t,0,.434),bend=step(t,.456,1)
   let clump=sin(7*theta+look)+.45*cos(9*theta+.6*look)
   let tips=sin(14*theta-look)+.66*sin(21*theta+.78*look)+.61*jitter
   let y=root[1]+(length-root[1]+(1.94+3.07*curl)*clump+(1.73+1.1*curl)*tips-2.57*abs(side)-.7*layer)*t
   let wave=sin(12*t+2.4*theta+look+clump*.5)
   let curve=sin(5.1*t+3.91*theta)
   let flow=.079*sin(4.9*t+theta*3.22+look)+curl*.137*wave
   let a=theta+flow*t+(.026+.023*curl)*peak*sin(3.72*t+theta)
   let bevel=layer*(1+peak)
   let radial=(.71+curl)*clump+sin(37*theta+flow)*.39+bevel+.71*jitter
   let x=(35.5+radial+curl*curve+2.48*bend)*sin(a)
   let z=(38.5+radial+1.27*wave)*cos(a)-3.45-2.61*bend+6*sin(theta)*curl*bend
   // Long front locks are pulled forward by the shoulder. A bob turns inward.
   let front=step(back,-.26,.58)
   z+=bend*(look===7?-4.7:4.01)*front
   x+=side*bend*(look===7?-3.94:3.66)
   let light=(.77+.073*clump+.065*jitter+.116*peak+.086*wave+.074*layer)*(.87+.18*fall)
   return [root[0]+(x-root[0])*fall,y,root[2]+(z-root[2])*fall,light,u+.0024*wave,t]
  }
  let span=TAU-2*startArc
  patchHair(54,14,(u,v)=>curtain(startArc+span*u,v,-.385),.785)
  for(let h=0;h<24;h++){
   let t=(h+.52)/24,center=startArc+t*span
   let jitter=.63*sin(h*2.193+look)+.411*sin(h*.73)
   let half=(span/24)*(.705+.073*jitter)
   patchHair(4,12,(u,v)=>{
    let strip=(u-.5)*2,peak=1-strip*strip
    let angle=center+strip*half*(1-.434*step(v,.854,1))
    let p=curtain(angle,v,1.28+.35*jitter,peak,jitter)
    p[1]+=step(v,.637,1)*(peak*1.49+2.27*strip*jitter+2.44*jitter)
    return p
   },.979)
  }
  // Short wisps break up the smooth silhouette at the part and temples.
  for(let side of [-1,1])for(let q=0;q<4;q++){
    let seed=q*1.71+side*2.75+look
    patchHair(2,10,(u,v)=>{
     let a=startArc+.057*q+(.022+.009*cos(seed))*(u*2-1)*(1-.913*v)
     let p=curtain(side===1?a:TAU-a,v*.983,1.15+1.81*sin(seed+3.7*v),sin(PI*u),sin(seed))
     p[2]+=v*(1.64+2.77*sin(seed+v*3.43))
     return p
    },1.11,true)
  }
 }else if(!cap&&!receding&&!buzz11){
   // Truncate the geometric hair layer into short staggered locks, leaving
   // the finer texture from the photographic forehead visible underneath.
   for(let q=0;q<33;q++){
    let center=(q+.3)/33,seed=look*7.38+q*6.71
    let width=.019+.005*cos(seed)
    patchHair(2,4,(u,v)=>{
     let a=center+width*(2*u-1)*(1-.92*v)+(.006+.005*cos(seed*5.3))*v
     let p=tuft(a,.753+.247*v)
     let thick=.29+.42*sin(u*PI)*sin(v*PI)
     p[0]+=sin(TAU*a)*thick
     p[1]+=v*v*(1.4+.86*sin(seed*.83)+.614*cos(q*2.29))
     p[2]+=cos(TAU*a)*thick
     return p
    },.79+.146*sin(seed),true)
   }
 }
