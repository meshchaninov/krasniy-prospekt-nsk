// Compact only finished static vertex data, once, before renderer upload.
// Static here includes the local shape of an instanced car or tree. Its
// changing transforms and per-instance attributes stay in separate buffers.
function compactMeshes35(scene){
 const eligible=new Set(),exclude=new Set()
 scene.traverse(o=>{
   const g=o.geometry
   if(!g?.index||g.attributes.position?.count<128)return
   const m=o.material
   if(!o.isMesh||o.isSkinnedMesh||Array.isArray(m)||m.isShaderMaterial||m.wireframe||
      g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color)exclude.add(g)
   else eligible.add(g)
 })
 const geometries=[...eligible].filter(g=>!exclude.has(g))
 const stats={normals:0,colors:0,indices:0,shared:0}
 // Four short lanes make an aligned 8-byte record. Normals use xyz.
 // Three interprets a fourth color lane as alpha, always exactly one.
 // Retain full floats for HDR colors and other out-of-range values.
 const normals=new Map(),colors=new Map()
 function pack(a,signed,cache){
   if(cache.has(a))return cache.get(a)
   const v=a.array,lo=signed?-1:0,scale=signed?32767:65535
   for(let j=0;j<v.length;j++)if(!(v[j]>=lo&&v[j]<=1))return a
   // Many vehicle normals originate in signed bytes. Reuse that width
   // only when a float32 round trip is exact for the entire stream.
   let byte=signed
   if(byte)for(let j=0;j<v.length;j++){
     if(Math.fround(Math.round(v[j]*127)/127)!==v[j]){byte=false;break}
   }
   const dst=byte?new Int8Array(a.count*4):signed?new Int16Array(a.count*4):new Uint16Array(a.count*4)
   const factor=byte?127:scale
   for(let j=0,k=0;j<v.length;j+=3,k+=4){
     dst[k]=Math.round(v[j]*factor)
     dst[k+1]=Math.round(v[j+1]*factor)
     dst[k+2]=Math.round(v[j+2]*factor)
     dst[k+3]=signed?0:factor
   }
   const attr=new T.BufferAttribute(dst,4,true)
   attr.name=a.name
   cache.set(a,attr)
   stats[signed?'normals':'colors']+=v.byteLength-dst.byteLength
   return attr
 }
 for(const g of geometries){
   for(const k of ['normal','color']){
     const a=g.attributes[k]
     if(a?.itemSize!==3||!(a.array instanceof Float32Array)||a.isInterleavedBufferAttribute||
        a.isInstancedBufferAttribute||a.normalized||a.usage!==T.StaticDrawUsage)continue
     const signed=k==='normal'
     g.setAttribute(k,pack(a,signed,signed?normals:colors))
   }
 }
 // Repeated panels use identical index streams starting at vertex zero.
 // Compare every element. For a strict prefix keep the source draw count,
 // which also propagates to the independent instanced shadow copies.
 const bank=[],shared=new Set()
 geometries.sort((a,b)=>b.index.count-a.index.count)
 for(const g of geometries){
   const index=g.index,v=index.array
   if(!(v instanceof Uint16Array)||index.usage!==T.StaticDrawUsage||
      g.drawRange.start!==0||g.drawRange.count!==Infinity||g.groups.length)continue
   let match=null
   for(const candidate of bank){
     const ref=candidate.array
     let i=0
     while(i<v.length&&v[i]===ref[i])i++
     if(i===v.length){match=candidate;break}
   }
   if(!match){bank.push(index);continue}
   if(match===index)continue
   if(match.count!==index.count)g.setDrawRange(0,index.count)
   g.setIndex(match)
   if(!shared.has(index)){
     stats.indices+=v.byteLength
     shared.add(index)
   }
   stats.shared++
 }
 return stats
}

