// Keep the full sources available. Only Low or High under sustained load
// can move to cheaper texture levels. Never resize text, people or vehicle
// plates. Canvas resizing uses the same image orientation as the source.
const textureBudget22=(()=>{
 const sources=new Map(),queue=[]
 function record(t){
   if(!t?.image||sources.has(t))return
   const image=t.image
   if(!image.width||!image.height||image.width*image.height<500000)return
   sources.set(t,{image,half:false})
 }
 for(const t of [edgeMoisture.value,roadsMask.value,serviceLayer9.value,urbanLight])record(t)
 for(const [k,t] of Object.entries(tex))if(/_(diff|arm|ard|nor)$/.test(k)||k==='twigs'||k==='distant')record(t)
 const work=[...sources.entries()].sort((a,b)=>b[1].image.width*b[1].image.height-a[1].image.width*a[1].image.height)
 let last=false
 function select(){
   const target=opts.quality===0||drop21
   if(last===target){if(opts.quality===0&&queue.length)drain();return}
   last=target
   queue.length=0
   for(const pair of work)if(pair[1].half!==target)queue.push(pair)
   // Do not let a quality switch leak lower resolution maps into Ultra.
   if(!target||opts.quality===0)drain()
 }
 function drain(count=Infinity){
   while(queue.length&&count-->0){
     const [t,item]=queue.shift(),source=item.image
     let image=source
     if(last){
       image=document.createElement('canvas')
       image.width=Math.ceil(source.width/2);image.height=Math.ceil(source.height/2)
       const g=image.getContext('2d')
       if(!g)continue
       g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
       g.drawImage(source,0,0,image.width,image.height)
     }
     const prior=t.image
     t.dispose()
     t.image=image;t.needsUpdate=true
     item.half=last
     if(prior!==source)prior.width=prior.height=1
   }
 }
 return {select,drain,status(){
   let pixels=0,small=0
   for(const [t,v] of work){pixels+=t.image.width*t.image.height;small+=+v.half}
   return {small,pixels,total:work.length,pending:queue.length}
 }}
})()
