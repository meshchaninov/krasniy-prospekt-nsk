 // Arched mast and canted luminaire. Dimensions inferred from the
 // silhouette in the Institute photo, no manufacturer's CAD was available.
 const housing29=standard(0xffffff,.405,.557,{vertexColors:true})
 const fixture29=(()=>{
   const vertices=[],colors=[],indices=[]
   function emit(x,y,z,c){
     vertices.push(x,y,z)
     colors.push(c.r,c.g,c.b)
   }
   // The shell wraps a die-cast nose, domed gear compartment, gasket,
   // and a narrower throat on the pipe. Its underside is nearly flat.
   const rings=[
    [-.14,.001,.001,0x434844],[-.138,.059,.062,0x565b57],[-.128,.067,.066,0x90928c],
    [-.104,.067,.066,0x797c77],[-.10,.058,.056,0x3d4242],[-.064,.063,.058,0x626663],
    [-.05,.103,.079,0x585d5b],[.03,.141,.107,0x636663],[.142,.17,.138,0x81817b],
    [.221,.177,.137,0x7a7e7b],[.231,.175,.125,0x444746],[.242,.18,.126,0x80817b],
    [.309,.184,.127,0x92958e],[.67,.18,.11,0x777b7a],[.755,.174,.102,0x6b706e],
    [.82,.15,.086,0x828781],[.849,.114,.074,0x91958e],[.866,.064,.063,0x545653],
    [.872,.001,.001,0x4e5250]
   ]
   const N=16,shape=x=>Math.sign(x)*abs(x)**.594
   for(let i=0;i<rings.length;i++){
     const [l,width,height,paint]=rings[i]
     for(let j=0;j<N;j++){
       const theta=j*TAU/N,dy=shape(sin(theta)),dz=shape(cos(theta))
       let down=i<6||i===rings.length-1?height:min(.077,height)
       let y=dy*(dy>0?height:down)
       const tint=C(paint).multiplyScalar(j===0||j===8?.59:j===15||j===9?.38:dy<0?.73:1)
       emit(l,y,dz*width,tint)
       if(i){
         const a=(i-1)*N+j,b=(i-1)*N+(j+1)%N
         indices.push(a,a+N,b,b,a+N,b+N)
       }
     }
   }
   // Underside flanges, recessed optical trays, prismatic lens rows.
   // Shared local geometry makes every head follow the tilt of its arm.
   function land(x,z,L,W,y,h,color,r=.008){
     const start=vertices.length/3
     for(const [t,d,shade] of [[0,0,.47],[.79,0,.85],[1,min(.004,h),1.13]]){
       let a=L*.5-d,b=W*.5-d,q=min(a*.7,b*.7,r),k=0
       for(let [u,v] of [[-a+q,-b],[a-q,-b],[a,-b+q],[a,b-q],[a-q,b],[-a+q,b],[-a,b-q],[-a,-b+q]]){
         emit(x+u,y-t*h,z+v,C(color).multiplyScalar(shade))
         if(t){
           let a=vertices.length/3-1,b=a+(k===7?-7:1)
           indices.push(a-8,b-8,a,b-8,b,a)
         }
         k++
       }
     }
     for(let k=1;k<7;k++)indices.push(start+16,start+16+k,start+17+k)
   }
   land(.48,0,.652,.32,-.034,.052,0x4c504e,.04)
   land(.489,0,.59,.284,-.084,.012,0x191d1e,.026)
   for(let l=0;l<2;l++){
     const x=.35+l*.276
     land(x,0,.259,.253,-.094,.011,0x8b938e,.02)
     land(x,0,.24,.23,-.104,.007,0x343d3d,.017)
     for(let row=-1;row<=1;row++){
       land(x,row*.073,.225,.061,-.109,.011,0xb3b8ac)
     }
   }
   for(let side of [-1,1])for(let i=0;i<3;i++)land(.212+i*.266,side*.146,.018,.018,-.085,.007,0x999b98)
   land(.06,0,.113,.119,-.071,.016,0x424845)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.setIndex(indices);g.computeVertexNormals()
   return g
 })()
 function arm29(p,side,angle){
   const rise=new T.CubicBezierCurve3(p(0,0,9.64),p(.033*side,0,11.18),
     p(.62*side,0,11.545),p(1.883*side,0,12.119))
   const run=rise.getPoints(18)
   strand(run,.052,0x595b56)
   clampBar(run[0],run[2],.078,0x464946)
   clampBar(run[15],run[16],.064,0x5a5b57)
   const end=run[18],heading=angle+(side===1?0:PI)
   const rotation=new T.Quaternion().setFromEuler(new T.Euler(0,heading,.427,'YXZ'))
   instance(fixture29,housing29,end.x,end.y,end.z,1,1,1,0xffffff,rotation)
 }
