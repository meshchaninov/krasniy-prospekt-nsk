// Preserve the original vertex order for rasterisation. Match the
// entire tuple of position, tangent-space normal and face UV, including
// sign bits. Adjacent sides must not weld across a texture seam.
function profile36(w,h,d,radius){
 const g=new RoundedBoxGeometry(w,h,d,1,radius)
 if(g.index)return g
 const attributes=Object.entries(g.attributes).map(([key,a])=>[key,a,new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length)])
 const dictionary=new Map(),order=[],indices=[]
 for(let i=0;i<g.attributes.position.count;i++){
   let word=''
   for(const [,a,bits] of attributes)
     for(let j=0;j<a.itemSize;j++)word+=bits[i*a.itemSize+j]+'/'
   if(!dictionary.has(word)){
     dictionary.set(word,order.length)
     order.push(i)
   }
   indices.push(dictionary.get(word))
 }
 for(const [key,a] of attributes){
   const values=new Float32Array(order.length*a.itemSize)
   for(let j=0;j<order.length;j++){
     const offset=order[j]*a.itemSize
     values.set(a.array.subarray(offset,offset+a.itemSize),j*a.itemSize)
   }
   g.setAttribute(key,new T.BufferAttribute(values,a.itemSize))
 }
 g.setIndex(indices)
 return g
}
