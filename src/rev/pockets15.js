  // Pattern positions use the same fitted torso rings as the centre zip.
  // Coordinates are in garment units, about 2.5 mm per unit. The near
  // index buffer alone contains the rolled edges, tape and hardware.
  function welt15(s,x1,x2,y1,y2,w,pull,finish){
   const length=y2-y1,drop=x2-x1
   const curve=identity===1?1.43:identity===11?-.84:.43
   const path=t=>x1+t*drop+curve*sin(t*PI)
   const cut=(t,across,depth,light,color)=>{
    const tilt=(drop+curve*PI*cos(t*PI))/length
    return [s*path(t)+across,y1+length*t-across*s*tilt,depth,light,color]
   }
   // Tapered facing, with the turned-in allowance concave between two lips.
   const rr=[.19,.67,1.12,1.57,1.63,.99,1.55,1.41,.53,.17]
   const ll=[.79,.59,.99,1.16,.76,.49,.81,1.09,.73,.94]
   const uu=[-.59,-.485,-.41,-.286,-.199,0,.198,.322,.461,.557]
   sew(9,11,(u,v)=>{
    let j=Math.round(9*u),t=1.058-v*1.116
    let taper=step(t,-.076,.006)*(1-step(t,.99,1.076))
    return cut(t,w*uu[j]*(.77+.23*taper),.22+rr[j]*taper,1+(ll[j]-1)*taper)
   })
   if(!pull)return
   // Woven zipper tape, with a narrow row of teeth between the tapes.
   let shade=identity===1?0x4e4b47:identity===10?0x493e34:0x26262a
   sew(4,11,(u,v)=>{
    let j=Math.round(u*4)
    let raised=j===2
    return cut(1.-v,w*(u-.5)*.314,raised?1.973:1.794,[.65,.74,1.59,.76,.48][j],shade)
   })
   // Slider, pivot bridge and a stamped pull with an actual opening.
   const tab=identity===1?0x555353:0x716d68
   let drift=(s<0?.14:-.051)+.062*sin(5*identity+s)
   let tTop=identity===2?.048:identity===11?.123:.016
   let anchor=s*path(tTop),y0=y1+tTop*length
   sew(4,3,(u,v)=>{
    let d=1.62+1.28*sin(PI*u)+.39*sin(PI*v)
    return [anchor+(u-.5)*(3.67+.82*v),y0+4.97-6.14*v,d,.73+.42*sin(PI*u),finish]
   },true)
   sew(2,2,(u,v)=>[anchor+(u-.5)*1.85,y0+6.34-4.71*v,2.93+.55*sin(PI*v),.93+.32*sin(PI*u),tab],true)
   sew(12,1,(u,v)=>{
    // Outer and inner rings wind in opposite order about the punched slot.
    const a=u*TAU,form=z=>Math.sign(z)*Math.pow(abs(z),.56)
    let f=form(sin(a)),height=8.29+(4.28-1.29*v)*f
    return [anchor+drift*height+(1.79-.981*v)*form(cos(a)),y0+height,3.38+.457*f+.33*v,.917+.442*cos(a-.32)-.24*v,tab]
   },true)
   // A short stop at the foot of the chain.
   sew(2,1,(u,v)=>cut(.984+.033*(1-v),w*.36*(u-.5),1.74+.53*sin(PI*u),.884+.263*sin(PI*u),finish),true)
  }
  sewing15=true
  for(let sign of [-1,1]){
   if(identity===1)welt15(sign,26.7,45.1,238,296,8.73,true,0x8e8b83)
   if(identity===2)welt15(sign,40.1,48.4,240,302,7.44,true,0x797775)
   if(identity===5)welt15(sign,39,48.2,251,313,6.88,true,0x524e4e)
   if(identity===10)welt15(sign,37,47,238,303,7.54,true,0x635952)
   if(identity===11)welt15(sign,34,48.5,243,302,6.97,true,0x949597)
   if(identity===3||identity===13){
    let top=belt-(identity===3?92:96)
    welt15(sign,29,50,top,belt-36,6.21,false)
   }
  }
  sewing15=false
