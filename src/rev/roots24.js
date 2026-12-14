 // These two trees have lifted and split the existing 305 mm square slabs.
 // All new faces share the original tile, soil and vegetation batches.
 const flags24=new Shape()
 function joinWalk24(){
   const count=walk24.attributes.position.count
   for(const [name,source,size] of [['position',flags24.p,3],['normal',flags24.n,3],['uv',flags24.t,2]]){
     const old=walk24.attributes[name].array,joined=new Float32Array(old.length+source.length)
     joined.set(old);joined.set(source,old.length)
     walk24.setAttribute(name,new T.BufferAttribute(joined,size))
   }
   walk24.setIndex([...walk24.index.array,...flags24.i.map(i=>i+count)])
   walk24.computeBoundingSphere()
 }
 function rootPlate24(index24,limbs){
   const site=pits24[index24],{x,z,l,r,t,b,step}=site
   const lo=l*step,hi=r*step,far=t*step,near=b*step
   let local=(17483+index24*64391)>>>0
   const pick=(a=0,b=1)=>a+(b-a)*((local=Math.imul(local,1664525)+1013904223>>>0)/4294967296)
   const ramp=T.MathUtils.smoothstep
   const roots=limbs.filter(b=>b.level===-1).map(({pts})=>{
     const q=pts.at(-1),r=hypot(q.x,q.z)
     return {dx:q.x/r,dz:q.z/r,length:r}
   })
   // Soil extends just under the paving. Broken pieces tilt along the
   // exposed roots, with a narrow dark joint where a piece has settled.
   const size=index24?.693:.761
   function stress(u,v){
     let best=0
     for(const p of roots){
       const along=p.dx*(u-x)+p.dz*(v-z),side=p.dz*(u-x)-p.dx*(v-z)
       if(along<0||along>p.length+.43)continue
       best=max(best,(1-ramp(abs(side),.034,.224))*(1-ramp(along,p.length-.08,p.length+.43)))
     }
     return best
   }
   function gap(u,v){
     const a=atan2(u-x,v-z)
     return hypot(u-x,v-z)-size-.047*sin(4*a+index24*2.4)-.031*sin(9*a+.47)-.071*stress(u,v)
   }
   function earth(u,v){
     const d=hypot(u-x,v-z),k=stress(u,v)
     return .145+.017*(1-ramp(d,size-.17,size+.22))+.022*(1-ramp(d,size-.25,size-.05))+
        .009*k+.0023*sin(43*u+27*v)+.0021*cos(22*u-36*v)
   }
   const ground=[],tops=[]
   const n=5*(r-l),m=5*(b-t)
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
     const u=lo+(hi-lo)*i/n,v=far+(near-far)*j/m,d=hypot(u-x,v-z)
     const y=earth(u,v),g=gap(u,v),s=stress(u,v),at=soilGeo.k.length
     const light=pick(1.01,1.79)*(.28+1.12*ramp(d,size-.246,size-.005))*
       (1-.45*s)*(1-.48*ramp(g,-.077,.021))
     const normal=V(earth(u-.016,v)-earth(u+.016,v),.032,earth(u,v-.016)-earth(u,v+.016)).normalize()
     const pt=V(u,y,v)
     soilGeo.pt(pt,normal,color(1.13*light,.992*light,.861*light),u/1.18,-v/1.18)
     ground.push(pt)
     if(i&&j)soilGeo.quad(at-m-2,at-m-1,at,at-1)
   }
   // Match the actual soil triangles for the resting fragments and leaves.
   function floor24(u,v){
     const h=clamp((u-lo)*n/(hi-lo),0,n-.00001),k=clamp((v-far)*m/(near-far),0,m-.00001)
     const i=floor(h),j=floor(k),a=h-i,b=k-j,idx=i*(m+1)+j
     const across=a>b?ground[idx+m+1]:ground[idx+1]
     return (1-max(a,b))*ground[idx].y+abs(a-b)*across.y+min(a,b)*ground[idx+m+2].y
   }
   site.height24=(u,v,fallback)=>{
     if(u<lo||u>hi||v<far||v>near)return fallback
     let y=floor24(u,v)
     for(const [a,b,c] of tops){
       const ax=b.x-a.x,bx=c.x-a.x,az=b.z-a.z,bz=c.z-a.z
       const det=ax*bz-bx*az
       if(abs(det)<1e-12)continue
       const i=((u-a.x)*bz-(v-a.z)*bx)/det,j=((v-a.z)*ax-(u-a.x)*az)/det
       if(i>=0&&j>=0&&i+j<=1)y=max(y,a.y+i*(b.y-a.y)+j*(c.y-a.y))
     }
     return y+.0008
   }
   const sample=(u,v)=>V(u,0,v)
   function clip(poly,dist){
     const result=[]
     for(let i=0;i<poly.length;i++){
       const a=poly[i],b=poly[(i+1)%poly.length],d=dist(a.x,a.z),e=dist(b.x,b.z)
       if(d>=0)result.push(a)
       if((d>=0)!==(e>=0))result.push(a.clone().lerp(b,d/(d-e)))
     }
     return result
   }
   function surface(a,b,c,rock=true,gain=1){
     const g=rock?flags24:soilGeo,offset=g.k.length
     const normal=V().subVectors(b,a).cross(V().subVectors(c,a))
     if(normal.lengthSq()<1e-15)return
     normal.normalize()
     if(rock)tops.push([a,b,c])
     for(const p of [a,b,c]){
       if(rock)g.pt(V(p.x,p.y-.17,p.z),normal,color(1,1,1),p.x,-p.z)
       else g.pt(p,normal,color(gain*1.09,gain,gain*.91),p.x*1.42+p.y,-p.z*1.42+p.y)
     }
     g.i.push(offset,offset+1,offset+2)
   }
   const boundary=p=>p.x<=lo+.0001||p.x>=hi-.0001||p.z<=far+.0001||p.z>=near-.0001
   function slab(poly,broken,chip=false){
     if(poly.length<3)return
     const mid=V()
     for(let a of poly)mid.add(a)
     mid.divideScalar(poly.length)
     const u=mid.x,v=mid.z
     const strength=chip?1:1-ramp(gap(u,v),-.11,.42)
     const lift=chip?pick(.005,.017):(.003+stress(u,v)*.008+pick(-.004,.011))*strength
     const tilt=pick(-.049,.055)*strength,across=pick(-.058,.053)*strength
     const trim=chip?.0008:broken?.0065:.0018
     const height=chip?floor24(u,v)+lift:.17+lift
     // Subdivide the exposed edge, with a deeper bite where a loose chip
     // has broken away. Displacing along rays to the centre keeps the fan
     // non-overlapping even on a thin fragment.
     if(broken&&!chip){
       const edge=[]
       for(let i=0;i<poly.length;i++){
         const a=poly[i],b=poly[(i+1)%poly.length]
         edge.push(a)
         const outer=abs(a.x-b.x)<.0001||abs(a.z-b.z)<.0001
         if(outer)continue
         const len=a.distanceTo(b),n=max(1,Math.ceil(len/.047))
         const breakAt=pick(.2,.8)
         for(let j=1;j<n;j++){
           const f=(j+pick(-.31,.31))/n
           const p=a.clone().lerp(b,f),to=V().subVectors(mid,p)
           const depth=pick(.001,.019)+max(0,1-6*abs(f-breakAt))*pick(.025,.052)
           p.addScaledVector(to,min(.364,depth/max(.0001,to.length())))
           edge.push(p)
         }
       }
       poly=edge
     }
     const outline=[],inset=[]
     for(let p of poly){
       const dir=V().subVectors(mid,p),length=dir.length()
       const outer=!chip&&boundary(p)
       const q=p.clone().addScaledVector(dir,outer?0:min(.17,trim/max(.001,length)))
       const y=height+tilt*(q.x-u)+across*(q.z-v)
       q.y=outer?.17:y
       const bevel=chip?.002:broken?pick(.003,.009):pick(.002,.0062)
       const top=q.clone().addScaledVector(dir,outer?0:min(.13,bevel/max(.001,length)))
       if(!outer)q.y-=bevel*pick(.44,.97)
       outline.push(q);inset.push(top)
     }
     for(let i=0;i<poly.length;i++){
       const j=(i+1)%poly.length,a=outline[i],b=outline[j],p=inset[i],q=inset[j]
       if(broken&&!chip)surface(V(u,height,v),p,q)
       else if(i&&i<poly.length-1)surface(inset[0],p,q)
       surface(a,b,q);surface(a,q,p)
       const c=a.clone(),d=b.clone()
       c.y=d.y=.137
       const stain=chip?pick(1.27,2.54):pick(.81,1.62)
       surface(a,c,d,false,stain*.76);surface(a,d,b,false,stain)
     }
   }
   for(let i=l;i<r;i++)for(let j=t;j<b;j++){
     const a=i*step,d=(i+1)*step,c=j*step,e=(j+1)*step
     const u=(a+d)*.5,v=(c+e)*.5,g=gap(u,v)
     const square=[sample(a,c),sample(a,e),sample(d,e),sample(d,c)]
     const poly=clip(square,gap)
     if(poly.length<3)continue
     // A few radial tension cracks cross the joint. Separate their faces
     // physically, allowing the dirt below to show through the open seam.
     if(g<.281&&pick()<.32+.22*stress(u,v)){
       const dir=atan2(u-x,v-z)+pick(-.58,.56),bias=pick(-.081,.086)
       const test=(x,z)=>(x-u)*cos(dir)-(z-v)*sin(dir)+bias
       for(const sign of [-1,1])slab(clip(poly,(u,v)=>sign*test(u,v)),true)
     }else slab(poly,g<.14||poly.some(p=>gap(p.x,p.z)<.017))
   }
   // Angular paving chips and gravel collect in the sheltered hollows.
   for(let i of [0,1,2]){
     const az=[.63,2.811,4.24][i]+.28*index24+pick(-.237,.127)
     const direction=(t,d)=>sample(x+sin(az)*d+cos(az)*t,z+cos(az)*d-sin(az)*t)
     const c=direction(0,size),e=size-gap(c.x,c.z)-.084
     const split=pick(.075,.109)
     slab([direction(-split,e+.043),direction(.68*split,e+.053),direction(split,e-.007),
       direction(.57*split,e-.046),direction(-.62*split,e-.013)],true,true)
     slab([direction(-split-.013,e+.032),direction(-.82*split,e-.025),
       direction(-1.33*split,e-.079),direction(-1.38*split,e-.034)],true,true)
   }
   for(let j=0;j<224;j++){
     const a=pick(0,TAU),d=size+pick(-.154,.13),u=x+sin(a)*d,v=z+cos(a)*d
     const g=gap(u,v)
     if(g>.15||g<-.184)continue
     const wide=g<-.028?pick():1,h=wide<.119?pick(.017,.042):pick(.004,.016),w=h*pick(.52,1.13)
     const count=wide<.119?5:4,pts=[],yaw=pick(0,TAU)
     for(let i=0;i<count;i++){
       const q=TAU*i/count+pick(-.18,.18),m=pick(.68,1.1)
       const dx=sin(q)*h*m,dz=cos(q)*w*m
       pts.push(sample(u+dx*cos(yaw)-dz*sin(yaw),v+dz*cos(yaw)+dx*sin(yaw)))
     }
     if(wide<.119)slab(pts,true,true)
     else{
       const y=site.height24(u,v,.17)
       const top=V(u+h*.12,y+h*pick(.31,.83),v)
       const tint=pick(.93,4.63)
       for(let p of pts)p.y=y-.003
       for(let i=0;i<count;i++)surface(pts[i],pts[(i+1)%count],top,false,tint*pick(.64,1.24))
     }
   }
   for(let i=0;i<11;i++){
     const a=pick(0,TAU),d=size+pick(-.128,.09),u=x+sin(a)*d,v=z+cos(a)*d
     const p=V(u,site.height24(u,v,.17),v),yaw=pick(0,TAU),len=pick(.043,.102)
     if(i<4){
       if(gap(u,v)<.004)stalks.push({root:p,h:pick(.043,.087),a:yaw,s:pick(.69,.95)})
     }else{
       const slot=pick()<.5?18:19
       stem(cellAt(p),slot,p,H(yaw),H(yaw+PI/2),len,len*.72,V(0,pick(.003,.011),0),
        color(.71,.454,.217),.76,V(0,1,0),0,3)
     }
   }
 }
