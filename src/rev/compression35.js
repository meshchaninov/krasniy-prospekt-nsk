// Already flipped into GL coordinates and filtered in linear light. The
// original files remain independently usable if BC7 isn't available.
const surface35=await (async()=>{
 const fallback=()=>null
 if(new URLSearchParams(location.search).has('raw35')||!renderer.extensions.has('EXT_texture_compression_bptc'))return fallback
 try{
   const response=await fetch('surfaces35.bin')
   if(!response.ok)return fallback
   const buffer=await response.arrayBuffer()
   const size=new DataView(buffer).getUint32(0,true)
   const index=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,size)))
   const textures=new Map()
   for(const [name,[width,height,offset]] of Object.entries(index)){
     let position=4+size+offset
     const levels=[]
     for(let w=width,h=height;;w=max(1,w>>1),h=max(1,h>>1)){
       const bytes=Math.ceil(w/4)*Math.ceil(h/4)*16
       levels.push({width:w,height:h,data:new Uint8Array(buffer,position,bytes)})
       position+=bytes
       if(w===1&&h===1)break
     }
     const t=new T.CompressedTexture(levels,width,height,T.RGBA_BPTC_Format)
     t.needsUpdate=true
     textures.set(name,t)
   }
   return name=>textures.get(name)
 }catch(error){console.warn('BC7',error);return fallback}
})()
