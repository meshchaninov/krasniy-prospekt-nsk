{
 // The project's colour and shadow programs share Three's shader chunks.
 // Restrict this specialization to the known two-influence skeleton.
 if((s.match(/new T\.SkinnedMesh\b/g)||[]).length!==1)throw Error('Recheck skin layout before adding another skinned model')
 sub('cuts30.push({first,roles,ranges:', 'cuts30.push({first,end35:Vtx.length/3,roles,ranges:')
 // Shared grip tubes already use matching local coordinates. Mirrored
 // straps can share a draw only when their depth scales also match.
 sub(' function accessory(index,activity,b){',`
 function joinParts35(parts,mirror=false){
  const g=new T.BufferGeometry(),indices=[]
  for(const key of Object.keys(parts[0].attributes)){
   const size=parts[0].attributes[key].itemSize
   const values=new Float32Array(parts.reduce((n,p)=>n+p.attributes[key].array.length,0))
   let offset=0
   for(const p of parts){
    const a=p.attributes[key].array
    values.set(a,offset)
    if(!offset&&mirror&&(key==='position'||key==='normal')){
      for(let j=0;j<a.length;j+=size)values[j]*=-1
    }
    offset+=a.length
   }
   g.setAttribute(key,new T.BufferAttribute(values,size))
  }
  let base=0
  for(const p of parts){
   const a=p.index.array,flip=!base&&mirror
   for(let j=0;j<a.length;j+=3){
    indices.push(base+a[j],base+a[j+(flip?2:1)],base+a[j+(flip?1:2)])
   }
   base+=p.attributes.position.count
  }
  g.setIndex(indices)
  return g
 }
 const gripPair35=joinParts35(handles8)
 const webbing35=joinParts35([strap8,strap8],true)
 const packs35=new Map()
 function accessory(index,activity,b){`)
 sub(' for(let h of handles8)mesh(h,gripMat,0,0,0,group,false)',' mesh(gripPair35,gripMat,0,0,0,group,false)')
 sub(` const pack=mesh(packShape,standard(c,.83),0,.215,-.165,back,true)
 let pocket=mesh(packPocket,standard(c,.73),0,.13,-.248,back,true)
 for(let s of [-1,1]){

 let material8=pack.material.clone();material8.vertexColors=true;let strap=mesh(strap8,material8,0,0,0,back,false)
 let fit=clamp(k*387,.918,1.088)
 strap.scale.set(s*fit,fit,fit*(restPack===s?1:.92))
 strap.material.side=T.DoubleSide
 }`,` if(!packs35.has(c))packs35.set(c,[standard(c,.83),standard(c,.73),standard(c,.83,0,{vertexColors:true,side:T.DoubleSide})])
 const [shell35,pocket35,ribbon35]=packs35.get(c)
 mesh(packShape,shell35,0,.215,-.165,back,true)
 mesh(packPocket,pocket35,0,.13,-.248,back,true)
 const fit=clamp(k*387,.918,1.088)
 if(!restPack)mesh(webbing35,ribbon35,0,0,0,back,false).scale.set(fit,fit,.92*fit)
 else for(let s of [-1,1]){
  mesh(strap8,ribbon35,0,0,0,back,false).scale.set(s*fit,fit,fit*(restPack===s?1:.92))
 }`)
 sub('outfits30.clear()\navatars.clear()',`const bodies35=new Map(outfits30)
outfits30.clear()
avatars.clear()
{
${read('crowd35.js')}
 compactCrowd35(citizens,bodies35)
 bodies35.clear()
 skinPairs35(T.ShaderChunk)
}`)
}
