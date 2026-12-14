// Trim the large dynamic batches to the frustum for this particular view.
// Shadow maps are submitted with the complete scene. Pack the matrices,
// colours and custom instance attributes in lockstep for the remaining draws.
const viewTrim10=(()=>{
 const frustum=new T.Frustum(),combined=new T.Matrix4(),matrix=new T.Matrix4(),bounds=new T.Sphere()
 // Three advances its frame counter before shadow submission. A caster already uploaded at this serial is cached until the next render.
 let entries=null,submitted=-1
 function setup(){
   entries=[]
   scene.traverse(m=>{
     if(!m.isInstancedMesh||!m.userData.trim10)return
     const geometry=m.geometry
     if(!geometry.boundingSphere)geometry.computeBoundingSphere()
     const attrs=[m.instanceMatrix,m.instanceColor,...Object.values(geometry.attributes).filter(a=>a.isInstancedBufferAttribute)].filter(Boolean)
     const slots=attrs.map(attr=>({attr,a:attr.array,n:attr.itemSize,copy:new attr.array.constructor(attr.array.length)}))
     entries.push({m,slots,count:0,index:new Uint32Array(m.instanceMatrix.count),base:geometry.boundingSphere})
   })
 }
 function draw(camera){
   if(renderer.shadowMap.needsUpdate){renderer.render(scene,camera);submitted=renderer.info.render.frame;return}
   if(draw.keep){renderer.render(scene,camera);return}
   if(!entries)setup()
   frustum.setFromProjectionMatrix(combined.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   for(const e of entries){
     const {m,index,slots,base}=e
     e.count=0
     if(!m.visible||!m.count||m.castShadow&&submitted===renderer.info.render.frame)continue
     let write=0
     for(let i=0;i<m.count;i++){
       m.getMatrixAt(i,matrix)
       bounds.copy(base).applyMatrix4(matrix)
       // Include the extent swept by the wind shader and tyre deflection.
       bounds.radius+=.11+.13*bounds.radius
       if(frustum.intersectsSphere(bounds))index[write++]=i
     }
     if(write===m.count)continue
     e.count=m.count;m.count=write
     if(write===0){m.visible=false;continue}
     for(let j=0;j<slots.length;j++){
       const {a,n,attr,copy}=slots[j]
       copy.set(a.subarray(0,n*write))
       for(let i=0;i<write;i++)if(index[i]!==i)a.copyWithin(n*i,n*index[i],n*(index[i]+1))
       attr.needsUpdate=true
     }
   }
   try{renderer.render(scene,camera)}
   finally{
     for(let i=0;i<entries.length;i++){
       const {m,count,slots}=entries[i]
       if(!count)continue
       if(m.count===0)m.visible=true
       else for(let j=0;j<slots.length;j++){
         const {a,n,copy,attr}=slots[j]
         a.set(copy.subarray(0,n*m.count));attr.needsUpdate=true
       }
       m.count=count
     }
   }
 }
 return draw
})()


