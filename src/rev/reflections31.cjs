{
 // The glazing renderer draws two different perspectives in sequence.
 // They retain separate resolved textures with their own mip chains.
 // The transient 4x samples are needed only until the end of each render.
 // Explicitly opt in just those two targets, which share all attachments'
 // dimensions and formats. The main and water passes never join this pool.
 sub(" const cache=['pane','east'].map(tag=>{",` const glassSamples31=new Map()
 renderer.domElement.addEventListener('webglcontextrestored',()=>glassSamples31.clear())
 const cache=['pane','east'].map(tag=>{`)
 sub("   const matrix=new T.Matrix4(),normal=new T.Vector4(),tex={value:null},weight={value:0}",`   target.transientPool31=glassSamples31
   const matrix=new T.Matrix4(),normal=new T.Vector4(),tex={value:null},weight={value:0}`)
 sub('return {inspect:()=>cache.map(c=>[c.weight.value','return {samples31:()=>Array.from(glassSamples31,([key,s])=>[key,s.users]),inspect:()=>cache.map(c=>[c.weight.value')
 let lib=fs.readFileSync('dist/three.module.min.js','utf8')
 const replace31=(from,to)=>{
  if(lib.split(from).length!==2)throw Error('Three GL layout changed '+from)
  lib=lib.replace(from,()=>to)
 }
 const start='if(t.samples>0&&!1===j(t)){a.__webglMultisampledFramebuffer=e.createFramebuffer()'
 const end='z(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d)'
 replace31(start,`if(t.samples>0&&!1===j(t)){
 const pool31=t.transientPool31
 const key31=pool31&&[t.width,t.height,t.samples,c[0].format,c[0].type,t.depthBuffer,t.stencilBuffer].join('/')
 const shared31=pool31&&pool31.get(key31)
 if(shared31){
  shared31.users++
  a.sampleGroup31=shared31
  a.__webglMultisampledFramebuffer=shared31.frame
  a.__webglColorRenderbuffer=shared31.color
  a.__webglDepthRenderbuffer=shared31.depth
 }else{
 a.__webglMultisampledFramebuffer=e.createFramebuffer()`)
 replace31(end,`z(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)
 if(pool31){
  a.sampleGroup31={key:key31,users:1,frame:a.__webglMultisampledFramebuffer,color:a.__webglColorRenderbuffer,depth:a.__webglDepthRenderbuffer}
  pool31.set(key31,a.sampleGroup31)
 }
 }}}if(d)`)
 const free='if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)'
 replace31(free,`if(n.__webglDepthbuffer)e.deleteRenderbuffer(n.__webglDepthbuffer)
 const group31=n.sampleGroup31
 if(!group31||--group31.users===0){
 if(group31&&t.transientPool31.get(group31.key)===group31)t.transientPool31.delete(group31.key)
 if(n.__webglMultisampledFramebuffer)e.deleteFramebuffer(n.__webglMultisampledFramebuffer)
 if(n.__webglColorRenderbuffer)`)
 replace31('e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}const r=t.textures','e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}}const r=t.textures')
 fs.writeFileSync('dist/three.module.min.js',lib)
}
