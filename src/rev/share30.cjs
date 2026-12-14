{
// In the authored crowd only the fingers and palms vary between the five
// activities of one outfit. Keep one set of body attributes per outfit.
// At both distances, draw only the same triangles as the original pose.
sub(" function makeCitizen(i,alt=false,gripping=false,carrying=false,restPack=0){",`
 const outfits30=new Map()
 function pose30(i,alt,role){
   const id=i+(alt?8:0)
   if(!outfits30.has(id))outfits30.set(id,makeCitizen(i,alt,false,false,0,true))
   const {g:whole,k,skeleton,street8:far,hands21,cuts30}=outfits30.get(id)
   // Each arm ends at its sleeve. Restore the original triangle order by
   // appending that sleeve's selected palm before continuing on the body.
   // Ranges in both index buffers are half-open.
   function cut(a,level){
     const keep=[],source=a.array
     let cursor=0,count=0
     for(const c of cuts30){
       const [start,end]=c.ranges[level]
       if(start>cursor){keep.push(source.subarray(cursor,start));count+=start-cursor}
       if(c.roles.includes(role)){keep.push(source.subarray(start,end));count+=end-start}
       cursor=end
     }
     keep.push(source.subarray(cursor));count+=source.length-cursor
     const array=new source.constructor(count)
     let dst=0
     for(const p of keep){array.set(p,dst);dst+=p.length}
     return new T.BufferAttribute(array,1)
   }
   const g=new T.BufferGeometry()
   for(const [name,attr] of Object.entries(whole.attributes))g.setAttribute(name,attr)
   g.setIndex(cut(whole.index,0))
   return {g,skeleton,k,street8:cut(far,1),hands21}
 }
 function makeCitizen(i,alt=false,gripping=false,carrying=false,restPack=0,shared30=false){
 const cuts30=[]`)
sub(' function palm8(side,bone,phone,carry){',' function palm8(side,bone,phone,carry,restPack=0){')
sub(' palm8(side,n+5,gripping&&side===-1,(carrying&&side===1)||restPack===side)',` if(shared30){
   function issue(roles,phone,carry,pack){
     copy8(index.length)
     const a=index.length,b=streetIndices8.length,first=Vtx.length/3
     palm8(side,n+5,phone,carry,pack)
     copy8(index.length)
     cuts30.push({first,roles,ranges:[[a,index.length],[b,streetIndices8.length]]})
   }
   // Role 0 is free, 1 phone, 2 bag, 3 right strap, 4 left strap.
   // Keep the free version last so the flexion rig points to its palm.
   if(side<0)issue([1],true,false,0)
   else issue([2],false,true,0)
   issue([side<0?4:3],false,true,side)
   issue(side<0?[0,2,3]:[0,1,4],false,false,0)
 }else palm8(side,n+5,gripping&&side===-1,(carrying&&side===1)||restPack===side,restPack)`)
// A coincident fingertip in two different poses is not a shading seam.
sub(" for(let j=0;j<nn.count;j++){\n   const h=[p.getX(j)",` const starts30=new Set(cuts30.map(c=>c.first))
 for(let j=0;j<nn.count;j++){
   if(starts30.has(j))adjacent.clear()
   const h=[p.getX(j)`)
sub(" return {g,skeleton,k,street8,hands21}"," return {g,skeleton,k,street8,hands21,cuts30}")
sub("avatars.set(key,makeCitizen(i,alt,activity===1,activity===2,restPack))","avatars.set(key,pose30(i,alt,key>>4))")
// All actors now own their index references, bound skeletons, and optional
// finger animation state. Drop source geometry and rig-generation closures.
sub("const bundles=new Map(),fixed=solids.slice(),mobile=[]",`outfits30.clear()
avatars.clear()
const bundles=new Map(),fixed=solids.slice(),mobile=[]`)
}
