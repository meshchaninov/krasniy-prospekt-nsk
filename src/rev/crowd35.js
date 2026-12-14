// Each pooled body contains both sleeves and up to three versions of
// each hand. Put the common body first and the most-used palms next.
// Every index in both detail levels retains its original draw order.
function compactCrowd35(actors,pool){
 const wardrobe=new Map()
 for(const c of actors){
  const look=c.o.userData.suit23[0]
  if(!wardrobe.has(look))wardrobe.set(look,[])
  wardrobe.get(look).push(c)
 }
 const pose=c=>c.activity===1?1:c.activity===2?2:c.restPack===1?3:c.restPack===-1?4:0
 // The renderer binds vec4 attributes with two supplied components.
 // The skin shaders explicitly read only .xy. CPU bounds tests still
 // request four, so expose identical zeros for both missing slots.
 class JointPair35 extends T.BufferAttribute {
  getZ(){return 0}
  getW(){return 0}
 }
 for(const [look,list] of wardrobe){
  const {cuts30,g:body}=pool.get(look)
  const count=body.attributes.position.count,remap=new Uint16Array(count)
  const spans=[],limit=new Uint32Array(5)
  let next=0,src=0
  function append(lo,hi){
   if(hi<=lo)return
   spans.push([lo,hi,next])
   for(let j=lo;j<hi;j++)remap[j]=next++
  }
  for(const cut of cuts30){
   append(src,cut.first)
   src=cut.end35
  }
  append(src,count)
  const common=next
  const hands=cuts30.map(cut=>({...cut,uses:list.filter(c=>cut.roles.includes(pose(c))).length}))
  for(const cut of hands.sort((a,b)=>b.uses-a.uses)){
   if(!cut.uses)break
   append(cut.first,cut.end35)
   for(const id of cut.roles)limit[id]=next
  }
  const done=new Set()
  for(const c of list){
   const {levels8,art21}=c.o.userData
   if(art21)art21.first=remap[art21.first/3]*3
   const end=limit[pose(c)]
   if(end<=common)throw Error('Missing hand assignment')
   for(const g of levels8){
    const ix=g.index
    if(!done.has(ix)){
     for(let i=0;i<ix.count;i++)ix.array[i]=remap[ix.array[i]]
     done.add(ix)
    }
    for(const [key,attr] of Object.entries(g.attributes)){
     if(done.has(attr))continue
     done.add(attr)
     const own=key==='position'||key==='delta21'||key==='normal'&&attr!==body.attributes.normal
     const total=own?end:next,a=attr.array,n=attr.itemSize
     if(key==='skinIndex'||key==='skinWeight'){
      const index=key==='skinIndex'
      const pair=index?new Uint8Array(total*2):new Float32Array(total*2)
      for(const [lo,hi,dest] of spans){
       for(let i=lo,j=dest*2;i<hi;i++,j+=2){
        const u=i*4
        if(a[u+2]!==0||a[u+3]!==0||index&&(a[u]>14||a[u+1]>14))throw Error('Unexpected skin influence')
        pair[j]=a[u];pair[j+1]=a[u+1]
       }
      }
      // Keep the single attribute identity shared across poses and
      // levels. No rendering has taken place at this point.
      const packed=new JointPair35(pair,2)
      done.add(packed)
      for(const actor of list)for(const level of actor.o.userData.levels8)level.setAttribute(key,packed)
     }else{
      const packed=new a.constructor(total*n)
      for(const [lo,hi,dest] of spans){
       if(dest>=total)break
       packed.set(a.subarray(lo*n,hi*n),dest*n)
      }
      attr.array=packed;attr.count=total
     }
    }
   }
  }
 }
}
// This scene's only SkinnedMeshes are the pedestrians. Colour and depth
// use the same Three chunks. The velocity pass already consumes only xy.
function skinPairs35(chunks){
 for(const key of ['skinbase_vertex','skinning_vertex','skinnormal_vertex']){
  const lines=chunks[key].split('\n')
  const keep=lines.filter(line=>!/boneMat[ZW]/.test(line))
  if(lines.length-keep.length!==2)throw Error('Unexpected skin shader '+key)
  chunks[key]=keep.join('\n').replace('mat4 boneMatY = getBoneMatrix( skinIndex.y );',
    'mat4 boneMatY = mat4(0.); if(skinWeight.y != 0.) boneMatY = getBoneMatrix( skinIndex.y );')
 }
}
