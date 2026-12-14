// The renderer rejects back faces after vertex processing. Where every
// instance in a static draw agrees, omit that face before submission.
// Keep the original order of every surviving triangle, including its diagonal.
function createTrim32(){
 const catalog=new WeakMap(),identity=new T.Matrix4()
 const trace=new URLSearchParams(location.search).has('trace32')
 const api={enabled:true,stats:{},register}
 function catalogFor(geo){
   // The standard opaque depth shader consumes position only. Box seams
   // and cylinder caps can reuse the very same position in this pass.
   const p=geo.attributes.position,indices=geo.index.array
   const first=new Map(),shared=[]
   for(let i=0;i<p.count;i++){
     const key=p.getX(i)+','+p.getY(i)+','+p.getZ(i)
     if(!first.has(key))first.set(key,i)
     shared.push(first.get(key))
   }
   const variants=[]
   function indexed(mask,depth){
     const key=mask+(depth?64:0)
     if(variants[key])return variants[key]
     const out=[]
     for(const group of geo.groups){
       const face=geo===unit?group.materialIndex:group.materialIndex===0?-1:group.materialIndex+1
       if(face>=0&&mask&(1<<face))continue
       for(let j=group.start;j<group.start+group.count;j++)out.push(depth?shared[indices[j]]:indices[j])
     }
     const index=!mask&&!depth?geo.index:new T.Uint16BufferAttribute(out,1)
     return variants[key]={index,unique:new Set(out).size}
   }
   return {indexed,base:indexed(0,false)}
 }
 const box=catalogFor(unit),cylinder=catalogFor(rod)
 const basis=[new T.Vector3(),new T.Vector3(),new T.Vector3()]
 const center=new T.Vector3(),n=new T.Vector3()
 function register(obj){
   const g=obj.geometry,m=obj.material
   if((g!==unit&&g!==rod)||obj.count<16||m.transparent||m.wireframe||m.isShaderMaterial||
      m.displacementMap||m.onBeforeCompile!==T.Material.prototype.onBeforeCompile)return
   // Bound each local axis normal, and each of the two face offsets, in
   // world space. The normal comes from the Float32 transformed edges.
   const b=[]
   for(let axis=g===rod?1:0;axis<=(g===rod?1:2);axis++){
     b.push({axis,x0:Infinity,y0:Infinity,z0:Infinity,x1:-Infinity,y1:-Infinity,z1:-Infinity,
             plus0:Infinity,plus1:-Infinity,minus0:Infinity,minus1:-Infinity,tol:0})
   }
   const a=obj.instanceMatrix.array
   for(let i=0;i<obj.count*16;i+=16){
     center.fromArray(a,i+12)
     for(let j=0;j<3;j++)basis[j].fromArray(a,i+4*j)
     for(const q of b){
       const u=basis[(q.axis+1)%3],v=basis[(q.axis+2)%3]
       n.crossVectors(u,v).normalize()
       const extent=.5*n.dot(basis[q.axis]),d=n.dot(center)
       if(!(extent>0))return
       q.x0=min(q.x0,n.x);q.x1=max(q.x1,n.x)
       q.y0=min(q.y0,n.y);q.y1=max(q.y1,n.y)
       q.z0=min(q.z0,n.z);q.z1=max(q.z1,n.z)
       q.plus0=min(q.plus0,d+extent);q.plus1=max(q.plus1,d+extent)
       q.minus0=min(q.minus0,d-extent);q.minus1=max(q.minus1,d-extent)
       // Leave a generous margin for grazing faces and short projected
       // edges. Cylinder cap triangles have shorter edges than the radius.
       q.tol=max(q.tol,.005+(g===rod?.0016:.0008)/min(u.length(),v.length()))
     }
   }
   catalog.set(obj,{g,b,material:m,version:obj.instanceMatrix.version,matrix:obj.instanceMatrix,
                    table:g===unit?box:cylinder})
 }
 function hidden(b,camera,side){
   if(side===T.DoubleSide)return 0
   const orth=camera.isOrthographicCamera===true,p=camera.projectionMatrix.elements
   if((!orth&&!camera.isPerspectiveCamera)||!(p[0]*p[5]>0)||p[1]||p[4])return 0
   const w=camera.matrixWorld.elements,i=orth?8:12,x=w[i],y=w[i+1],z=w[i+2]
   const distance=orth?1:1+Math.sqrt(x*x+y*y+z*z),front=side===T.FrontSide
   let mask=0
   for(const q of b){
     const lo=(x<0?q.x1:q.x0)*x+(y<0?q.y1:q.y0)*y+(z<0?q.z1:q.z0)*z
     const hi=(x<0?q.x0:q.x1)*x+(y<0?q.y0:q.y1)*y+(z<0?q.z0:q.z1)*z
     const eps=q.tol*distance
     // Perspective uses the eye's signed distance to each plane.
     // Parallel rays use the direction to the light instead.
     if(front?hi+eps<(orth?0:q.plus0):lo-eps>(orth?0:q.plus1))mask|=1<<(2*q.axis)
     if(front?lo-eps>(orth?0:q.minus1):hi+eps<(orth?0:q.minus0))mask|=2<<(2*q.axis)
   }
   return mask
 }
 const raw=renderer.renderBufferDirect
 renderer.renderBufferDirect=function(camera,sc,g,m,obj,group){
   const r=api.enabled&&catalog.get(obj)
   if(!r||group||g!==r.g||g.index!==r.table.base.index||g.drawRange.start!==0||g.drawRange.count!==Infinity||
      m.wireframe||m.displacementMap||r.matrix!==obj.instanceMatrix||r.version!==obj.instanceMatrix.version||
      !obj.matrixWorld.equals(identity)||obj.count>r.matrix.count)return raw.call(this,camera,sc,g,m,obj,group)
   const depth=m.isMeshDepthMaterial&&!obj.customDepthMaterial&&!m.alphaTest&&!m.alphaHash&&!m.alphaMap&&
               m.onBeforeCompile===T.Material.prototype.onBeforeCompile
   if(!depth&&m!==r.material)return raw.call(this,camera,sc,g,m,obj,group)
   const base=r.table.base,alt=r.table.indexed(hidden(r.b,camera,m.side),depth)
   if(trace){
     const name=camera===cam?'eye':camera===mirror?'road':camera===closeSun.shadow.camera?'near':
                camera===sunlight.shadow.camera?'far':'glass'
     const row=api.stats[name]??={draws:0,trianglesBefore:0,trianglesAfter:0,verticesBefore:0,verticesAfter:0}
     row.draws++
     row.trianglesBefore+=obj.count*base.index.count/3;row.trianglesAfter+=obj.count*alt.index.count/3
     row.verticesBefore+=obj.count*base.unique;row.verticesAfter+=obj.count*alt.unique
   }
   // Three's binding-state setup uploads and binds the selected index.
   // Do not leak it to other users of the shared primitive or to CPU queries.
   if(alt===base)return raw.call(this,camera,sc,g,m,obj,group)
   g.index=alt.index
   try{return raw.call(this,camera,sc,g,m,obj,group)}
   finally{g.index=base.index}
 }
 return api
}

