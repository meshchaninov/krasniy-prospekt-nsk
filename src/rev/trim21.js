// Use the actual frustum of each light, glass panel, road mirror and eye.
// Keep an intact CPU copy for motion, shadow passes and the next camera.
// Three uploads an instance stream once per frame serial. Shadow passes
// therefore have their own streams, sharing the original vertex buffers.
const viewTrim10=(()=>{
 const frustum=new T.Frustum(),combined=new T.Matrix4(),matrix=new T.Matrix4(),bounds=new T.Sphere()
 let entries=null,inPass=false
 function stream(m){
   const tags=['instanceMatrix']
   if(m.instanceColor)tags.push('instanceColor')
   for(const [k,v] of Object.entries(m.geometry.attributes))if(v.isInstancedBufferAttribute)tags.push(k)
   return tags.map(k=>m[k]||m.geometry.attributes[k])
 }
 function shadowCopy(m){
   const src=m.geometry,g=new T.BufferGeometry()
   g.setIndex(src.index)
   g.drawRange={...src.drawRange}
   for(const [k,v] of Object.entries(src.attributes))g.setAttribute(k,v.isInstancedBufferAttribute?v.clone():v)
   const mesh=new T.InstancedMesh(g,m.material,m.instanceMatrix.count)
   if(m.instanceColor)mesh.instanceColor=m.instanceColor.clone()
   mesh.frustumCulled=false;mesh.customDepthMaterial=m.customDepthMaterial
   mesh.castShadow=true;mesh.receiveShadow=m.receiveShadow
   mesh.userData.trim10=true
   return {mesh,attrs:stream(mesh)}
 }
 function setup(){
   entries=[]
   scene.traverse(m=>{
     if(!m.isInstancedMesh||!m.userData.trim10)return
     const g=m.geometry
     if(!g.boundingSphere)g.computeBoundingSphere()
     const attrs=stream(m)
     const e={m,attrs,base:g.boundingSphere,visible:false,count:0,slot:-1,
        indices:new Uint32Array(m.instanceMatrix.count),
        source:attrs.map(a=>new a.array.constructor(a.array.length)),
        shadows:m.castShadow?[shadowCopy(m),shadowCopy(m)]:null}
     entries.push(e)
   })
 }
 function fill(e,out,f){
   const {count,base,source,indices}=e
   let n=0
   for(let i=0;i<count;i++){
     matrix.fromArray(source[0],16*i)
     bounds.copy(base).applyMatrix4(matrix)
     bounds.radius+=.16+.14*bounds.radius
     if(f.intersectsSphere(bounds))indices[n++]=i
   }
   if(!n||out===e.attrs&&n===count)return n
   for(let j=0;j<out.length;j++){
     const attr=out[j],dst=attr.array,src=source[j],len=attr.itemSize
     for(let i=0;i<n;i++){
       const offset=len*indices[i],p=len*i
       for(let k=0;k<len;k++)dst[p+k]=src[offset+k]
     }
     attr.clearUpdateRanges();if(out!==e.attrs)attr.addUpdateRange(0,n*len);attr.needsUpdate=true
   }
   return n
 }
 // updateMatrices has just produced the real cascade frustum, including
 // the quantised origin. Only the traversal for that light sees this mesh.
 for(const [index,light] of [closeSun,sunlight].entries()){
   const shadow=light.shadow,update=shadow.updateMatrices
   shadow.updateMatrices=function(...args){
     const ret=update.apply(this,args)
     if(inPass){
       const f=this.getFrustum()
       for(const e of entries){
         if(!e.shadows||!e.count)continue
         const {mesh,attrs}=e.shadows[index],m=e.m
         mesh.count=fill(e,attrs,f);mesh.visible=mesh.count>0
         mesh.matrixWorld.copy(m.matrixWorld)
         mesh.layers.mask=m.layers.mask
         m.parent.children[e.slot]=mesh
       }
     }
     return ret
   }
 }
 function draw(camera){
   if(draw.keep){renderer.render(scene,camera);return}
   if(!entries)setup()
   frustum.setFromProjectionMatrix(combined.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   inPass=renderer.shadowMap.needsUpdate
   for(const e of entries){
     const {m,attrs,source}=e
     e.count=0;e.slot=-1
     if(!m.visible||!m.count)continue
     // The first draw establishes the transparent-sort centre in Three.
     // Freeze it from the whole batch, before temporarily packing for this view.
     if(m.boundingSphere===null)m.computeBoundingSphere()
     e.count=m.count
     if(inPass&&e.shadows)e.slot=m.parent.children.indexOf(m)
     for(let j=0;j<attrs.length;j++)source[j].set(attrs[j].array.subarray(0,m.count*attrs[j].itemSize))
     m.count=fill(e,attrs,frustum)
     if(!m.count)m.visible=false
   }
   try{renderer.render(scene,camera)}
   finally{
     inPass=false
     for(const {m,count,attrs,source,slot} of entries){
       if(!count)continue
       if(slot>=0)m.parent.children[slot]=m
       if(!m.count)m.visible=true
       else if(m.count!==count){
          for(let j=0;j<attrs.length;j++){
            const attr=attrs[j],n=attr.itemSize*count
            attr.array.set(source[j].subarray(0,n))
            // Counts can grow next tick. Do not carry a partial upload across a camera cut.
            attr.clearUpdateRanges();attr.needsUpdate=true
          }
       }
       m.count=count
     }
   }
 }
 return draw
})()

