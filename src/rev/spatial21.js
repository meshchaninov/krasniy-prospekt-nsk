function flush(){
 // A global group of thousands of boxes, or even a 90 m block of
 // detail, can overlap every camera. Split only the highest-value
 // opaque sets. All decisions are made once at load time.
 const roots=new Map(),queue=[],limit=44
 const meter={groups:0,tightened:0,instances:0,triangles:0,drawsAdded:0,parts:[]}
 const xs=new Float32Array(16),transform=new T.Matrix4(),one=new T.Sphere()
 function originalBound({arr,geo}){
   // Identical to InstancedMesh.computeBoundingSphere(), including
   // the Float32 conversion and noncommutative order of Sphere.union.
   if(!geo.boundingSphere)geo.computeBoundingSphere()
   const whole=new T.Sphere().makeEmpty()
   for(const pair of arr){
     xs.set(pair[0].elements);transform.fromArray(xs)
     whole.union(one.copy(geo.boundingSphere).applyMatrix4(transform))
   }
   return whole
 }
 function node(g,arr,tri){
   // Only unit blocks, cards and cylindrical stock enter here.
   // Enclose the complete local primitives, including rotated ends.
   const w=g===rod?1:.5,d=g===pl?0:w
   let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
   let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity,f=Infinity,h=-Infinity
   for(let i=0;i<arr.length;i++){
     const m=arr[i][0].elements,x=m[12],y=m[13],z=m[14]
     const sx=w*abs(m[0])+.5*abs(m[4])+d*abs(m[8])
     const sy=w*abs(m[1])+.5*abs(m[5])+d*abs(m[9])
     const sz=w*abs(m[2])+.5*abs(m[6])+d*abs(m[10])
     l=min(l,x-sx);r=max(r,x+sx);b=min(b,y-sy);t=max(t,y+sy);f=min(f,z-sz);h=max(h,z+sz)
     x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)
   }
   const xAxis=x1-x0>z1-z0
   // 10 cm slack dominates Float32 rounding at district scales.
   const sphere=new T.Sphere(V((l+r)*.5,(t+b)*.5,(f+h)*.5),.5*hypot(r-l,t-b,h-f)+.1)
   return {sphere,g,arr,tri,n:arr.length,axis:xAxis?12:14,span:max(x1-x0,z1-z0),mid:xAxis?(x1+x0)*.5:(z1+z0)*.5}
 }
 function offer(root){
   if(root.n*root.tri<6900||root.span<33)return
   const a=[],b=[]
   for(const pair of root.arr)(pair[0].elements[root.axis]<root.mid?a:b).push(pair)
   if(!a.length||!b.length)return
   const left=node(root.g,a,root.tri),right=node(root.g,b,root.tri)
   // Estimate saved submissions from the drop in projected extent,
   // weighted by geometry. Penalise many tiny single-street clusters.
   const r=root.sphere.radius
   const reduction=1-(left.n*left.sphere.radius+right.n*right.sphere.radius)/(root.n*r)
   const score=root.n*root.tri*reduction*min(1,root.span/78)
   if(score>1600)queue.push({root,left,right,score})
 }
 function fit(obj,sphere){
   // The corners of a whole block's AABB are often empty. Bound the
   // individual transformed primitives instead. Work from the submitted
   // Float32 matrix, with the same conservative margin as above.
   const a=obj.instanceMatrix.array,c=sphere.center
   const w=obj.geometry===rod?1:.5,d=obj.geometry===pl?0:w
   let radius2=0
   for(let i=0;i<a.length;i+=16){
     const x=abs(a[i+12]-c.x)+w*abs(a[i])+.5*abs(a[i+4])+d*abs(a[i+8])
     const y=abs(a[i+13]-c.y)+w*abs(a[i+1])+.5*abs(a[i+5])+d*abs(a[i+9])
     const z=abs(a[i+14]-c.z)+w*abs(a[i+2])+.5*abs(a[i+6])+d*abs(a[i+10])
     radius2=max(radius2,x*x+y*y+z*z)
   }
   sphere.radius=Math.sqrt(radius2)+.1
   return sphere
 }
 for(const entry of batch.values()){
   const {geo,m,arr}=entry
   if(geo!==unit&&geo!==rod&&geo!==pl)continue
   if(m.transparent||m.alphaTest||m.displacementMap||m.isShaderMaterial||!m.depthWrite||!m.depthTest||m.blending!==T.NormalBlending)continue
   const tri=geo.index.count/3
   if(arr.length*tri<384)continue
   const root=node(geo,arr,tri)
   roots.set(entry,root);offer(root)
 }
 while(queue.length&&meter.drawsAdded<limit){
   let best=0
   for(let i=1;i<queue.length;i++)if(queue[i].score>queue[best].score)best=i
   const {root,left,right}=queue.splice(best,1)[0]
   root.children=[left,right];root.arr=null
   meter.drawsAdded++;offer(left);offer(right)
 }
 function emit(parent,{geo,m,lod},arr,sphere){
   const obj=new T.InstancedMesh(geo,m,arr.length)
   for(let i=0;i<arr.length;i++){
     obj.setMatrixAt(i,arr[i][0]);obj.setColorAt(i,arr[i][1])
   }
   obj.castShadow=m!==light&&lod!==2&&geo!==pl;obj.receiveShadow=true
   if(sphere)obj.boundingSphere=fit(obj,sphere)
   parent.add(obj)
   return obj
 }
 for(const entry of batch.values()){
   const {lod,arr}=entry,root=roots.get(entry)
   if(!root?.children){
     const obj=emit(scene,entry,arr)
     if(lod||root)obj.computeBoundingSphere()
     const original=obj.boundingSphere
     if(root&&fit(obj,root.sphere).radius<.97*original.radius){
       obj.boundingSphere=root.sphere
       meter.parts.push({parent:obj,original,tri:root.tri,n:root.n,cells:[obj]})
       meter.tightened++;meter.instances+=root.n;meter.triangles+=root.n*root.tri
     }
     if(lod)batches.push([obj,lod,original])
     continue
   }
   // The previous distance test still applies exactly once per
   // original set, never to its individual child cells.
   const parent=new T.Object3D()
   parent.boundingSphere=originalBound(entry)
   scene.add(parent)
   if(lod)batches.push([parent,lod])
   const record={parent,original:parent.boundingSphere,tri:root.tri,n:root.n,cells:[]}
   meter.parts.push(record);meter.groups++;meter.instances+=root.n;meter.triangles+=root.n*root.tri
   function visit(v){
     if(v.children){visit(v.children[0]);visit(v.children[1]);return}
     record.cells.push(emit(parent,entry,v.arr,v.sphere))
   }
   visit(root)
 }
 // QA may sample the change in submitted geometry for any pass.
 // The sample is optional and has no frame-loop work.
 meter.measure=camera=>{
   const fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   let before=0,after=0,draws=0
   for(const {parent,original,tri,n,cells} of meter.parts){
     if(!parent.visible)continue
     if(fr.intersectsSphere(original)){before+=tri*n;draws--}
     for(const m of cells)if(fr.intersectsSphere(m.boundingSphere)){after+=tri*m.count;draws++}
   }
   return {before,after,draws}
 }
 // Release the construction lists even when the diagnostic callback is kept.
 roots.clear();queue.length=0;batch.clear()
 flush.spatial21=meter
}
