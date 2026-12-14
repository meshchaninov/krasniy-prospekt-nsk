 // Opportunistic growth at the joint between vertical masonry and wet paving.
 // Everything here is inferred wear. Thresholds and the swept area of the
 // garage doors stay clear. Use a private sequence, independent of the grove.
 const updateVolunteers13=(()=>{
   let seed=731837
   const draw=(a=0,b=1)=>a+(b-a)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   const cells=new Map()
   function sprout(q,h,grass,along,shadow=true){
     const {x,z}=q
     if(!walks.some(P=>inside(x,z,P)))return
     if(shadow&&data.buildings.some(b=>inside(x,z,b.p)))return
     if(shadow&&solids.some(([a,b,c,s,w,d])=>abs((x-a)*c+(z-b)*s)<w+.035&&abs((z-b)*c-(x-a)*s)<d+.035))return
     const ix=floor(x/16),iz=floor(z/16),key=ix*1000+iz
     if(!cells.has(key))cells.set(key,{x:ix*16+8,z:iz*16+8,list:[]})
     const tone=draw(.79,1.23),dry=draw()
     cells.get(key).list.push({q,h,grass,along,shadow,r:h*draw(.79,1.17),a:draw(0,TAU),
        tint:color(tone*(.83+.43*dry),tone*(1.04-.19*dry),tone*.82)})
   }
   function colony(p,u,v,width,h,a,y=.167,shadow=true){
     const n=2+floor(width*draw(5,9)),lean=draw(-.24,.24)
     for(let k=0;k<n;k++){
       const t=k?draw(-.5,.5):0
       const r=k?draw(.46,1)*(1-abs(t)*.53):1
       sprout(p(u+width*t,v+draw(-.016,.045)+abs(t)*lean*.12,y),r*h,draw()<.67,a,shadow)
     }
   }
   for(let [p,x,w,door,kind] of seams13){
     const mid=p(x,0)
     if(abs(mid.x)>217||abs(mid.z)>225)continue
     const tangent=p(x+1,0).sub(mid),a=atan2(-tangent.z,tangent.x)
     // Rain-splashed uprights between the garage leaves, rather than a
     // continuous green line. Limit spread according to pier width.
     const reach=w*.5-(door?door*.5+(kind?.165:.39):.04)
     if(reach<.19)continue
     for(let side of [-1,1]){
       if(draw()>(kind===2?.56:kind?.57:.39))continue
       const width=min(reach-.035,draw(.24,.99))
       const u=x+side*(w*.5-draw(.5*width+.015,reach-.5*width))
       colony(p,u,kind?.127:.107,width,draw(.156,kind?.281:.239),a)
     }
   }
   for(let [A,B] of rails13){
     const {p,len,a}=edge(A,B),count=Math.round(len/2.65)
     for(let k=0;k<=count;k++)if(draw()<.72)
       colony(p,len*k/count,draw()<.5?-.142:.104,draw(.17,.59),draw(.083,.19),a)
   }
   for(let [x,z,a] of footings13){
     if(!walks.some(P=>inside(x,z,P))||data.buildings.some(b=>inside(x,z,b.p)))continue
     const {p}=wall(x,z,a)
     for(let side of [-1,1]){
       colony(p,side*draw(.88,1.26),.962,draw(.29,.67),draw(.12,.196),a)
       colony(p,side*draw(.35,1.1),-1.005,draw(.28,.76),draw(.16,.228),a)
     }
   }
   for(let [x,z,a,w,d,turf] of beds13){
     const {p}=wall(x,z,a)
     for(let k=0;k<min(11,1+floor((w+d)*draw(.27,.56)));k++){
       const transverse=draw()>w/(w+d),sign=draw()<.5?-1:1
       const half=(transverse?d:w)*.5,side=(transverse?w:d)*.5
       const at=transverse?(u,v,y)=>p(sign*v,u,y):(u,v,y)=>p(u,sign*v,y)
       const u=draw(.37-half,half-.37),insideBed=draw()>.25
       if(insideBed)colony(at,u,side-.146,draw(.19,.63),draw(.113,.25),a,turf?.194:.179,false)
       else colony(at,u,side+.085,draw(.21,.52),draw(.082,.133),a-(transverse?PI*.5:0))
     }
   }
   // Tree root plates which break directly through the paving, without a
   // rectangular border. Place a few low rosettes at their irregular edge.
   for(let t of trees){
     if(t.family===6||t.matrix.elements[13]<.2||abs(t.x)>193||abs(t.z)>195)continue
     const radius=clamp(.064*t.h,.28,.641)
     for(let i=0;i<2;i++){
       const a=draw(0,TAU)
       for(let j=0;j<4;j++){
         const b=a+draw(-.36,.36),r=radius*draw(.72,1.09)
         sprout(V(t.x+sin(b)*r,.166,t.z+cos(b)*r),draw(.072,.181),j!==0,b,false)
       }
     }
   }
   // Damp joints between neighbouring garages. Allow a few blades to lean
   // out onto the apron from the middle of a wide brick pier, with bare
   // patches near the more frequently used personnel entrances.
   const saved=seed
   for(let [p,x,w,door,kind] of seams13){
     if(kind!==2||!door||x<w||w-door<1.01)continue
     const u=x-w*.5,at=p(u,.14),tangent=p(u+1,.14).sub(at)
     if(sin(at.x*1.33+at.z*.55)<-.31)continue
     const a=atan2(-tangent.z,tangent.x)
     colony(p,u,.162,draw(.3,.58),draw(.176,.272),a)
     sprout(p(u+draw(-.173,.173),.198,.167),draw(.14,.23),false,a)
   }
   // Broadleaf growth along the inside of a few partly shaded tree grates.
   for(let [x,z,a,w,d,turf] of beds13){
     if(turf||draw()<.37)continue
     const {p}=wall(x,z,a),sign=draw()<.5?-1:1
     for(let j=0;j<5;j++)
       sprout(p(draw(-.31,.31)*w,sign*(d*.5-draw(.13,.234)),.178),draw(.088,.192),j%3===1,a,false)
   }
   seed=saved
   seams13.length=rails13.length=beds13.length=0

   // One sheaf with arching narrow leaves and two partly dried seed spikes.
   // The oldest blades flop across the paving, young ones are more erect.
   const blades=new Shape(),rosette=new Shape()
   for(let i=0;i<17;i++){
     const a=i*2.4+draw(-.24,.24),r=draw(.052,.25),old=i<4
     const width=draw(.017,.044),height=old?draw(.19,.36):draw(.42,1.05)
     const spread=old?draw(.41,.73):draw(.057,.52)
     const droop=old?.87:draw(.038,.68),c=old&&i%2?color(.324,.226,.072):color(.141,.241,.046)
     const normal=H(a,.71).normalize(),across=H(a+PI*.5)
     for(let k=0;k<=3;k++){
       const t=k/3,v=H(a,height*t*(1-droop*t*t)-.039,r+spread*t**1.62)
       const first=blades.k.length
       for(let side of [-1,1]){
         const q=v.clone().addScaledVector(across,side*width*(1-.96*t*t)+.072*t*t)
         const n=normal.clone().addScaledVector(across,.38*side).normalize()
         blades.pt(q,n,c.clone().multiplyScalar((.17+1.05*t)*(1+.162*side)),0,0,t*.73)
       }
       if(k)blades.quad(first-2,first-1,first+1,first)
     }
   }
   for(let a of [.63,3.42]){
     const tip=H(a,draw(1.02,1.25),draw(.22,.42))
     for(let turn of [0,PI*.5]){
       let first=blades.k.length
       const right=H(a+turn),n=H(a+turn+PI*.5,.64).normalize()
       for(let [t,r,c] of [[-.034,.014,color(.043,.07,.012)],[.76,.009,color(.281,.263,.074)],
              [.81,.026,color(.344,.275,.094)],[.94,.021,color(.465,.398,.194)],[1,.002,color(.499,.432,.211)]]){
         const j=blades.k.length
         for(let sign of [-1,1])blades.pt(tip.clone().multiplyScalar(t).addScaledVector(right,r*sign),n,c,0,0,t*.84)
         if(j>first)blades.quad(j-2,j-1,j+1,j)
       }
     }
   }
   // Broadleaf pioneers. The existing atlas supplies dissected basal leaves
   // and smaller trifoliate shoots with different attachment angles.
   for(let i=0;i<12;i++){
     const a=i*2.4,young=i>7,l=young?draw(.41,.67):draw(.63,1.02)
     stem(rosette,young?16:17,H(a,-.032,.032),H(a,young?1.39:draw(.38,1.08)).normalize(),
       H(a+PI*.5),l,l*(young?.67:.315),V(0,-l*draw(.16,.34),0),
       color(.86,1,.72),.23,H(a+PI,1.24).normalize(),.36,3)
   }
   const capacity=512
   const grasses=many(blades.geo(),lawnMat,capacity,false),herbs=many(rosette.geo(),leaf,capacity,false)
   const shadeBatch=many(new T.PlaneGeometry(1.85,1.19).rotateX(-PI*.5),contactMat,capacity,false)
   for(let m of [grasses,herbs]){m.setColorAt(0,neutral);m.instanceColor.setUsage(T.DynamicDrawUsage)}
   const size=V()
   return (east,south,cone,scale)=>{
     const range=min(29,21*scale),start=range-5
     let n=0,k=0,oc=0
     for(let cell of cells.values()){
       if((cell.x-focus.x)**2+(cell.z-focus.z)**2>(range+11.4)**2)continue
       for(let v of cell.list){
         const dx=v.q.x-focus.x,dz=v.q.z-focus.z,d=sqrt(dx*dx+dz*dz)
         if(d>=range||dx*east+dz*south+1.7<cone*d)continue
         const fade=1-T.MathUtils.smoothstep(d,start,range)
         if(fade<.025)continue
         const obj=v.grass?grasses:herbs,j=v.grass?n++:k++
         if(j>=capacity)continue
         const r=v.r*fade
         obj.setMatrixAt(j,stamp.makeRotationY(v.a).scale(size.set(r,v.h*fade,r)).setPosition(v.q))
         obj.setColorAt(j,v.tint)
         if(v.shadow&&oc<capacity)shadeBatch.setMatrixAt(oc++,stamp.makeRotationY(v.along).scale(size.set(r,1,r)).setPosition(v.q.x,.171,v.q.z))
       }
     }
     flushMesh(grasses,min(n,capacity));flushMesh(herbs,min(k,capacity));flushMesh(shadeBatch,oc)
   }
 })()
