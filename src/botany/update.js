 const focus=V(1e5,0,0)
 const stamp=new T.Matrix4()
 const neutral=color(1,1,1)
 function many(g,m,n,cast){
   if(m===leaf)g.setAttribute('turnover',new T.InstancedBufferAttribute(new Float32Array(n),1).setUsage(T.DynamicDrawUsage))
   let obj=new T.InstancedMesh(g,m,n)
   obj.castShadow=cast;obj.receiveShadow=true;obj.frustumCulled=false
   obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
   obj.customDepthMaterial=m===leaf?depth:woodyDepth
   Group.add(obj)
   return obj
 }
 for(let i=0;i<species.length;i++){
   let count=trees.filter(t=>t.family===i).length
   if(!count)continue
   batchesBySpecies[i]=species[i].map(([wood,green],lod)=>{
     let trunk=many(wood,lod===0&&i!==6?barkClose:bark,count,lod!==2)
     let crown=many(green,leaf,count,lod!==2)
     crown.setColorAt(0,neutral);crown.instanceColor.setUsage(T.DynamicDrawUsage)
     return {trunk,crown,count:0,greenCount:0}
   })
 }
 const lawnBatch=many(lawn.geo(),lawnMat,stalks.length,false)
 lawnBatch.setColorAt(0,neutral)
 for(let cell of groundCells.values()){
   const g=cell.geo(),m=many(g,leaf,1,false)
   m.setMatrixAt(0,stamp.identity());m.frustumCulled=true;m.computeBoundingSphere()
   layers.push(m)
 }
 function flushMesh(obj,n){
   obj.visible=!!n;obj.count=n
   if(n){obj.instanceMatrix.needsUpdate=true;if(obj.instanceColor)obj.instanceColor.needsUpdate=true}
 }
 function pushCanopy(t,lod,mask=0){
   const batch=batchesBySpecies[t.family][lod],i=batch.greenCount++,c=batch.crown
   c.setMatrixAt(i,t.matrix)
   c.setColorAt(i,t.color)
   c.geometry.attributes.turnover.setX(i,mask)
 }
 // A distant specimen is occluded only if its entire projected crown lies behind a single
 // long building face. Use both endpoint rays, the distance to the far corner and roof clearance.
 const faces=[]
 for(const {levels,p} of data.buildings){
   let height=Number(levels)*2.89
   if(!(height>10))continue
   for(let j=1;j<p.length;j++){
     let [x,z]=p[j-1],[u,v]=p[j]
     if((x-u)**2+(z-v)**2>121)faces.push({x,z,u,v,height})
   }
 }
 function projectFaces(){
   for(let f of faces){
     let x=f.x-focus.x,z=f.z-focus.z,u=f.u-focus.x,v=f.v-focus.z
     let dl=hypot(x,z),dr=hypot(u,v),s=x*v<z*u?-1:1
     f.far=max(dl,dr);f.lx=s*x/dl;f.lz=s*z/dl;f.rx=s*u/dr;f.rz=s*v/dr
   }
 }
 function occluded(t,d){
   let x=t.x-focus.x,z=t.z-focus.z,r=t.sphere.radius+.8,far=d-r
   for(let f of faces){
     if(!(f.far<far)||f.height<focus.y+1)continue
     if(f.lx*z-f.lz*x<r||x*f.rz-z*f.rx<r)continue
     if(f.height>focus.y+1+max(0,t.h*1.31-focus.y)*(f.far/max(1,far)))return true
   }
   return false
 }
 let quality=-1,azimuth=1e5,angle=0,inBlend=false
 return function update(){
   let q=opts.quality,heading=cam.rotation.y
   let limit=min(PI,Math.atan(Math.tan(cam.fov*PI/360)*cam.aspect)+.128+abs(cam.rotation.x)*1.14)
   let moved=quality!==q||focus.distanceToSquared(cam.position)>(inBlend?.022:.11)
   if(!moved&&abs(azimuth-heading)<.055&&abs(angle-limit)<.055)return
   quality=q;azimuth=heading;angle=limit
   const east=-sin(heading),south=-cos(heading),cone=cos(limit)
   focus.copy(cam.position)
   projectFaces()
   let scale=[.52,1,1.33,1.74][q]||1
   inBlend=false
   for(const group of batchesBySpecies)if(group)for(let batch of group)batch.count=batch.greenCount=0
   for(const t of trees){
     let d=t.sphere.center.distanceTo(focus),size=clamp(t.h/9,.42,1.45)
     if(d>min(558,282*scale+90)||t.family===6&&d>104*scale)continue
     const rel=d/(scale*size)
     t.lod=rel<(t.lod===0?26.8:24.2)?0:rel<(t.lod===1?96:89)?1:2
     // Retain shadow casters in both sun cascades. Cull the outer, shadow-free LOD by view cone.
     if(rel>101&&east*(t.x-focus.x)+south*(t.z-focus.z)+t.sphere.radius+2<cone*d)continue
     if(rel>101&&d>78&&occluded(t,d))continue
     let list=batchesBySpecies[t.family][t.lod],i=list.count++
     list.trunk.setMatrixAt(i,t.matrix)
     // Restrict overlap to a narrow band. The persistent branch graph
     // stays single-pass. Only the leaf sprays enter the coverage blend.
     if(rel>22&&rel<29||rel>84&&rel<101){
       const j=rel<29?0:1
       const w=j?T.MathUtils.smoothstep(rel,84,101):T.MathUtils.smoothstep(rel,22,29)
       if(w<.004)pushCanopy(t,j)
       else if(w>.996)pushCanopy(t,j+1)
       else{
         pushCanopy(t,j,-w)
         pushCanopy(t,j+1,w)
         inBlend=true
       }
     }else pushCanopy(t,t.lod)
   }
   for(const group of batchesBySpecies)if(group)for(let {trunk,crown,count,greenCount} of group){
     flushMesh(trunk,count);flushMesh(crown,greenCount)
     if(count){trunk.frustumCulled=true;trunk.computeBoundingSphere()}
     if(greenCount){
       crown.geometry.attributes.turnover.needsUpdate=true
       crown.frustumCulled=true;crown.computeBoundingSphere()
     }
   }
   let n=0
   for(let st of stalks){
     let d2=st.root.distanceToSquared(focus)
     if(d2>(24*scale)**2)continue
     if(east*(st.root.x-focus.x)+south*(st.root.z-focus.z)+2.1<cone*sqrt(d2))continue
     let h=st.h*clamp((25*scale-sqrt(d2))*.19,.02,1)
     lawnBatch.setMatrixAt(n,stamp.makeRotationY(st.a).scale(V(st.h,h,st.h)).setPosition(st.root))
     lawnBatch.setColorAt(n,neutral.setRGB(st.s,st.s,st.s));n++
   }
   flushMesh(lawnBatch,n)
   for(let m of layers)m.visible=m.boundingSphere.center.distanceTo(focus)<m.boundingSphere.radius+39*scale
 }
})()

