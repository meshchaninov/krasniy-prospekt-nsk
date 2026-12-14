// Loaded by the local QA server only, immediately after WebGLRenderer construction.
// This is a ledger of WebGL allocation requests. It cannot measure physical VRAM.
const storage22=(()=>{
 const gl=renderer.getContext()
 const records=new Map(),live={texture:0,renderbuffer:0,buffer:0},unknown=new Set()
 let highWater=0,atPeak={}
 const names={},sizes={}
 for(const [n,group] of Object.entries({
   1:'R8 R8UI R8I R8_SNORM RED ALPHA LUMINANCE',
   2:'RG8 RG8UI RG8I RG8_SNORM R16F R16UI R16I DEPTH_COMPONENT16 RGB565 RGBA4 RGB5_A1 LUMINANCE_ALPHA',
   3:'RGB8 RGB8I RGB8UI SRGB8 RGB',
   4:'RGBA8 RGBA8UI RGBA8I SRGB8_ALPHA8 RGBA RG16F RG16I RG16UI R32F R32UI R32I R11F_G11F_B10F RGB10_A2 RGB9_E5 DEPTH_COMPONENT24 DEPTH_COMPONENT32F DEPTH24_STENCIL8 DEPTH_STENCIL',
   6:'RGB16F RGB16UI RGB16I',
   8:'RGBA16F RGBA16I RGBA16UI RG32F RG32UI RG32I DEPTH32F_STENCIL8',
   12:'RGB32F RGB32I RGB32UI',
   16:'RGBA32F RGBA32I RGBA32UI'
 })){
  for(const name of group.split(' '))if(Number.isInteger(gl[name])){names[gl[name]]=name;sizes[gl[name]]=Number(n)}
 }
 function free(o){
   const r=records.get(o)
   if(r){live[r.kind]-=r.bytes;records.delete(o)}
 }
 function store(o,kind,bytes,key){
   if(!o){unknown.add('no binding '+kind);return}
   free(o)
   records.set(o,{kind,bytes,key});live[kind]+=bytes
   const total=live.texture+live.buffer+live.renderbuffer
   if(total>highWater){highWater=total;atPeak={...live}}
 }
 function bytesOf(format){
   if(!sizes[format])unknown.add(format)
   return sizes[format]||0
 }
 function track(method,log){
   const raw=gl[method]
   if(!raw)return
   gl[method]=function(...args){const value=raw.apply(gl,args);log(...args);return value}
 }
 for(const k of ['Buffer','Texture','Renderbuffer'])track('delete'+k,free)
 track('bufferData',(t,data,usage,offset=0,length=0)=>{
    const stride=data.BYTES_PER_ELEMENT||1
    let bytes=typeof data==='number'?data:length?length*stride:data.byteLength-offset*stride
    const bindings={[gl.ARRAY_BUFFER]:gl.ARRAY_BUFFER_BINDING,[gl.ELEMENT_ARRAY_BUFFER]:gl.ELEMENT_ARRAY_BUFFER_BINDING,[gl.UNIFORM_BUFFER]:gl.UNIFORM_BUFFER_BINDING}
    if(!bindings[t]){unknown.add('buffer '+t);return}
    store(gl.getParameter(bindings[t]),'buffer',bytes,t===gl.ARRAY_BUFFER?'vertex':t===gl.ELEMENT_ARRAY_BUFFER?'index':'uniform')
 })
 function surface(samples,fmt,w,h){
   const n=Math.max(1,samples)
   store(gl.getParameter(gl.RENDERBUFFER_BINDING),'renderbuffer',bytesOf(fmt)*w*h*n,[names[fmt],w,h,n].join('x'))
 }
 track('renderbufferStorage',(t,...args)=>surface(1,...args))
 track('renderbufferStorageMultisample',(t,...args)=>surface(...args))
 function allocate(t,levels,fmt,w,h,d=1){
   const cube=t===gl.TEXTURE_CUBE_MAP
   const k=cube?gl.TEXTURE_BINDING_CUBE_MAP:t===gl.TEXTURE_3D?gl.TEXTURE_BINDING_3D:t===gl.TEXTURE_2D_ARRAY?gl.TEXTURE_BINDING_2D_ARRAY:gl.TEXTURE_BINDING_2D
   if(fmt===0x8e8c||fmt===0x8e8d){
     let bytes=0
     for(let i=0;i<Math.trunc(levels);i++)bytes+=Math.ceil(Math.max(1,w>>i)/4)*Math.ceil(Math.max(1,h>>i)/4)*16
     store(gl.getParameter(k),'texture',bytes,[fmt===0x8e8d?'BPTC_sRGB':'BPTC',w,h,levels].join('x'))
     return
   }
   let texels=0
   for(let i=0;i<levels;i++)texels+=Math.max(1,w>>i)*Math.max(1,h>>i)*(t===gl.TEXTURE_3D?Math.max(1,d>>i):d)
   store(gl.getParameter(k),'texture',texels*bytesOf(fmt)*(cube?6:1),[names[fmt],w,h,d,levels,cube?6:1].join('x'))
 }
 track('texStorage2D',allocate)
 track('texStorage3D',allocate)
 // Observe explicitly sized two-dimensional allocations for temporary render
 // targets as well. Report anything we cannot size in the unknown list.
 track('texImage2D',(...a)=>{
   const [target,level,fmt,w,h]=a
   if(target!==gl.TEXTURE_2D||level!==0||a.length<9||!Number.isInteger(w)||!Number.isInteger(h)||!sizes[fmt]||fmt===gl.RGBA||fmt===gl.RGB){
     unknown.add('texImage2D '+[target,level,names[fmt]||fmt,a.length].join('/'));return
   }
   allocate(target,1,fmt,w,h)
 })
 for(const f of ['texImage3D','compressedTexImage2D','compressedTexImage3D','copyTexImage2D'])track(f,()=>unknown.add(f))
 return ()=>{
   const groups={}
   for(const {key,kind,bytes} of records.values()){
     const g=groups[kind+'/'+key]??={objects:0,bytes:0}
     g.objects++;g.bytes+=bytes
   }
   return {live:{...live},highWater,atPeak,unknown:[...unknown],groups}
 }
})()



