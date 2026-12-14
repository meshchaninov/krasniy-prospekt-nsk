 // Re-use one set of patch indices across woven caps and cuffed hats.
 // Each garment is fitted once in bind space. The same vertices are used
 // for skinning, both distance levels, shadows and previous-frame motion.
 const panels23=[[60,12],[52,4],[26,6],[16,4],[12,2]]
 function millinery23(actor){
   // Keep the two people who meet at the southeast crossing distinct.
   if(actor===91)return -1
   if(actor===37||actor===42)return 2
   const pick=(actor*17+floor(actor/4)*7)%11
   return [1,-2,3,-3,2,4,-4,1,3,-2,2][pick]
 }
 function hatPanel23(part,u,v,style,lift,tilt){
   const knit=style<0
   const a=u*TAU,f=cos(a),d=sin(a)
   function edge(angle,level,extra){
     const x=sin(angle),z=cos(angle),back=.5-.5*z
     const low=(knit?39.1:36.3)+(knit?18.7:17.4)*back+tilt*1.72*x
     const lip=sin(PI*level)
     const band=(knit?19.7:6.1)
     const hem=T.MathUtils.smoothstep(level,.78,1)
     const tuck=(knit?2.87:.97)*T.MathUtils.smoothstep(level,.48,.74)*(1-hem)
     let r=(knit?2.26:1.13)*lip+extra
     r-=hem*(3.2+back*3.)
     return [(34.1+r)*x,low-band*(1-level)+.05*hem+tuck,-2.07+(40.3+r)*z]
   }
   if(part===0){
     const arc=PI*.5*v
     const back=.5-.5*f,root=1-cos(arc),crown=1-root
     let radius=max(.0012,sin(arc))**.845
     const seam=cos(6*a)*sin(arc*1.8)
     let height=(knit?33.2:32.9)+(knit?19.7:17.4)*back+tilt*1.72*d
     const top=knit?-16.9-5.1*lift:-4.75-1.5*lift
     const crease=sin(a*5+v*3.31+lift)*.66+.36*sin(a*9+v*4.47)
     const folds=sin(PI*v)
     let y=top+(height-top)*root
     let drift=0
     if(knit){
       y+=folds*(2.53*crease+1.79*seam)
       drift=tilt*5.1*crown
       radius*=1+.032*crease*folds
     }else{
       y+=folds*.44*seam
       radius*=1-.007*seam
     }
     const x=(34.45+folds*(knit?1.29:1.76))*radius*d+drift
     const z=-2.22+40.78*radius*f-(knit?8.6+lift*3.2:1.94)*crown-(knit?0:2.61*max(0,-f)*folds)
     return [x,y,z]
   }
   if(part===1)return edge(a,v,.25)
   if(part===2){
     if(knit){
       // Double-stitched woven cuff tab.
       const q=-.586+(u-.5)*.359
       return edge(q,.179+v*.492,.66+.19*sin(u*PI))
     }
     // Two faces and a radiused leading edge, with a droop at the corners.
     const j=Math.round(v*6)
     const s=[0,.525,.955,1,1.003,.947,0][j],depth=[0,0,.03,.31,1.08,1.43,1.46][j]
     const q=(u-.5)*2.365,x=sin(q),z=cos(q)
     return [x*(32.8+2.74*s),32.02+5.89*x*x+tilt*1.72*x+s*(4.01+lift*1.72+2.92*x*x)+depth,6.4+z*(28.21+(28.25+lift*3.4)*s)]
   }
   if(part===3){
     if(knit){
       // A paired bound edge to the crown seam, fading into the ribbing.
       const q=.014*(1-2*v)+.14
       const p=hatPanel23(0,q,.047+u*.669,style,lift,tilt)
       p[2]+=.46*sin(PI*v);p[1]-=.47*sin(PI*v)*(1-u)
       return p
     }
     const t=PI*v,r=sin(t)*2.53
     return [r*d,-4.72-1.5*lift-1.37*cos(t),-4.16+r*f]
   }
   if(knit)return edge(-.586+(u-.5)*.28,.352+.105*v,1.11)
   // A rear webbing adjuster lies against the lower band.
   return edge(PI+(u-.5)*1.034,.115+v*.613,1.01+.33*sin(PI*v))
 }
 function shadeHat23(geometry,start){
   const p=geometry.attributes.position,n=geometry.attributes.normal
   const dx=V(),dy=V(),a=V(),b=V()
   for(let part=0;part<panels23.length;part++){
     let [nu,nv]=panels23[part],stride=nu+1
     const closed=part<2
     for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
       const at=start+j*stride+i
       let left=i?at-1:closed?at+nu-1:at,right=i<nu?at+1:closed?at-nu+1:at
       dx.subVectors(a.fromBufferAttribute(p,right),b.fromBufferAttribute(p,left))
       dy.subVectors(a.fromBufferAttribute(p,j<nv?at+stride:at),b.fromBufferAttribute(p,j?at-stride:at))
       dy.cross(dx).normalize()
       if(dy.lengthSq()>.05)n.setXYZ(at,dy.x,dy.y,dy.z)
     }
     start+=stride*(nv+1)
   }
 }
 function haircut23(x,y,z,look,actor,texture,flow,body,part){
   // Preserve the photographed frontal edge. Scatter the crown and break
   // up the line above the nape, keeping each long lock attached at the root.
   const smooth=T.MathUtils.smoothstep
   const short=look===8||look===12||look===4
   const tied=look===1||look===9
   const long=look===3||look===7||look===11||look===14||look===15
   const height=1-smooth(y,2,38),front=smooth(z,7,31),rear=smooth(-z,9,32)
   const side=clamp(x*.03,-1,1)
   const direction=flow>0?1:-1
   const crown=(.5+.5*body)*height
   const arc=x*.205+.093*z+sin(.043*x+.061*z+actor)
   const wave=sin(arc)*.63+.37*cos(arc*2.34+actor*.81)
   if(tied){
    const bun=smooth(-z,30,49)*(1-smooth(y,18,45))
    x+=6.2*part*bun
    y+=(6*flow+2.13*wave)*bun
    z-=bun*(2.57*body+1.82)
   }
   if(!short){
    const fan=long?.87:tied?.33:1
    const pouf=height*(1-.58*front)*fan
    x+=pouf*(direction*(2.49+1.77*body)+1.68*side)
    y-=pouf*(1.81+3.92*crown+1.84*side*direction+1.31*wave)
    z+=pouf*((front-.61*rear)*(2.52+1.53*part)+wave)
    if(long){
     const end=smooth(y,49,121)
     x+=end*(1.74*part+1.14*side*sin(y*.09+texture*19+flow))
     z+=end*(1.27*sin(y*.157+part*4+texture*21)-.89)
     y+=end*(3.4*body+1.69*wave)
    }else{
     const taper=smooth(y,45,70)
     const edge=taper*(.41+.59*rear)
     y+=edge*(2.73*body+1.21*wave)
     z+=edge*(.83*body+.47*wave)
     x+=side*(1-taper)*(.74+.54*body+.52*wave)
    }
   }else{
    const soft=(1-front)*height*(.63+.37*body)
    y-=soft*(.66+.33*wave)
    x+=side*soft*.74
   }
   return [x,y,z]
 }
