// The bottom 48 rows index a 4 m grid around the viewer. Each cell has
// four entries for pairs of lamps. Two RGBA records per pair follow in
// the top sixteen rows. Reuse the array allocation in every frame.
const roadLamps17=(()=>{
 const dim=48,base=dim*dim,values=new Float32Array(dim*64*4)
 const tex=new T.DataTexture(values,dim,64,T.RGBAFormat,T.FloatType)
 tex.magFilter=tex.minFilter=T.NearestFilter
 tex.generateMipmaps=false;tex.needsUpdate=true
 const score=new Float32Array(base*4),anchor=new T.Vector2()
 let count=0
 function fill(cars,lights){
   values.fill(0,0,base*4)
   score.fill(1e6)
   count=0
   anchor.set(4*floor(cam.position.x/4)-96,4*floor(cam.position.z/4)-96)
   if(opts.quality>0)for(let v of cars){
    if(!v.path||v.distance>83||!lights[v.body17])continue
    // Off-camera vehicles can skip render batching. Their lamps may
    // still reach the frame or appear in a shop reflection.
    v.body.updateMatrix()
    const a=v.bound,frame=v.body.matrix.elements
    for(let n of [0,1]){
     const [w,h,z]=lights[v.body17][n]
     let dx=a.s*(n?-1:1),dz=a.c*(n?-1:1)
     let x=frame[12]+frame[8]*z+frame[4]*h,y=frame[13]+frame[9]*z+frame[5]*h,q=frame[14]+frame[10]*z+frame[6]*h
     const limit=n?3.8:12.
     let reach=limit
     // Trim the lobe at the facing body, allowing for its yaw on curves.
     for(let b of cars){
      if(b===v)continue
      let o=b.bound,g=o.x-x,j=o.z-q,front=g*dx+j*dz
      if(front<0||front>reach+7.)continue
      const side=abs(g*dz-j*dx),cosA=abs(o.s*dx+o.c*dz),sinA=abs(o.s*dz-o.c*dx)
      let through=o.w*cosA+o.l*sinA-side
      if(through>0.)reach=min(reach,max(.22,front-o.l*cosA-o.w*sinA+.28)+max(0.,.65-through)*2.)
     }
     if(reach<.34||count>=384)continue
     const j=base+2*count++,at=j*4
     values[at]=x;values[at+1]=q;values[at+2]=dx;values[at+3]=dz
     values[at+4]=w;values[at+5]=y;values[at+6]=reach
     values[at+7]=(n?(v.braking?-1.54:-.195):v.bus?1.21:1.)*(1-T.MathUtils.smoothstep(v.distance,64,83))
     const endX=x+dx*reach,endZ=q+dz*reach
     const radius=n?2.58:5.16
     const x0=max(0,floor((min(x,endX)-radius-anchor.x)*.25)),x1=min(47,floor((max(x,endX)+radius-anchor.x)*.25))
     const z0=max(0,floor((min(q,endZ)-radius-anchor.y)*.25)),z1=min(47,floor((max(q,endZ)+radius-anchor.y)*.25))
     for(let l=z0;l<=z1;l++)for(let i=x0;i<=x1;i++){
      const gx=anchor.x+4*i+2-x,gz=anchor.y+4*l+2-q,d=gx*dx+gz*dz,t=abs(gx*dz-gz*dx)
      if(d< -2.84||d>reach+2.84||t>radius+2.84)continue
      let error=t*t+.16*d*d+max(0,-d,d-reach)**2*4,offset=4*(l*dim+i)
      let worst=offset
      for(let b=1;b<4;b++)if(score[offset+b]>score[worst])worst=offset+b
      if(error<score[worst]){score[worst]=error;values[worst]=j}
     }
    }
   }
   tex.needsUpdate=true
 }
 return {fill,texture:{value:tex},origin:{value:anchor},stats:()=>count}
})()
