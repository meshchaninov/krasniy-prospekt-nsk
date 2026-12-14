if(mobile68){
 // Finish the dynamically packed sign sheets before reducing their backing stores.
 for(const sheet of signs68)reduce68(sheet,safe68?512:1024)
 signs68.length=0
 // Rectangles in the portrait and product atlases are specified in source
 // pixels. All crops/UVs have been built by this point.
 for(const t of Object.values(tex)){
   if(t.isDataTexture)continue
   const portrait=t===tex.portraits||t===tex.profiles
   reduce68(t,portrait?(safe68?768:1536):safe68?512:1024)
 }
 if(safe68){
   renderer.shadowMap.enabled=false
   const simplified=new Set()
   scene.traverse(o=>{
     if(o.isLight)o.castShadow=false
     if(!o.isMesh)return
     for(const m of [o.material].flat())if(m?.isMeshStandardMaterial){
       if(simplified.has(m))continue
       simplified.add(m)
       const key=m.customProgramCacheKey()
       if(key==='pedestrian57')continue
       if(key==='zebra-wet'||key==='lane-wet'){
         m.map=null;m.color.setScalar(.37)
       }else if(m===asphalt)m.color.multiplyScalar(.56)
       m.onBeforeCompile=T.Material.prototype.onBeforeCompile
       m.customProgramCacheKey=T.Material.prototype.customProgramCacheKey
       m.normalMap=m.roughnessMap=m.aoMap=null
       m.metalness=Math.min(.18,m.metalness)
       const kind=streetMirror.reflectors.get(m)
       if(key==='tailoring33'){
         m.customProgramCacheKey=()=>'mobile-portrait'
         m.onBeforeCompile=portrait68
       }else if(kind&&kind!=='body'){
         m.customProgramCacheKey=()=>'mobile-glass-'+kind
         m.onBeforeCompile=shader=>glass68(shader,kind)
       }else if(o.geometry.hasAttribute('vehicleRGB')){
         m.clearcoat=0
         m.customProgramCacheKey=()=>'mobile-paint'
         m.onBeforeCompile=shader=>{
           shader.vertexShader='attribute vec3 vehicleRGB,finishData;\n'+shader.vertexShader.replace(
             '#include <color_vertex>', '#include <color_vertex>\n if(abs(finishData.z-1.)<.5)vColor.rgb=vehicleRGB;')
         }
       }
     }
   })
 }
 progress(94,'Подготовка неба')
 await new Promise(requestAnimationFrame)
 paint40();updateProbe()
 // Prewarm a bounded batch at a time with the actual light set and linear
 // output target. The group only references meshes, never reparents them.
 const queue=[],seen=new Set(),group=new T.Group()
 scene.updateMatrixWorld()
 cam.updateMatrixWorld()
 const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 scene.traverseVisible(o=>{
   if(!o.isMesh||!o.material||seen.has(o.material)||o.count===0)return
   if(o.frustumCulled&&!frustum.intersectsObject(o))return
   seen.add(o.material);queue.push(o)
 })
 renderer.setRenderTarget(frame)
 try{
   for(let i=0;i<queue.length&&!failed68;i+=24){
     group.children=queue.slice(i,i+24)
     progress(Math.floor(95+4*i/queue.length),'Подготовка материалов')
     const timer=setTimeout(()=>recover68('Слишком долгая подготовка графики. Попробуйте лёгкий режим.'),15000)
     try{await renderer.compileAsync(group,cam,scene)}
     finally{clearTimeout(timer)}
     await new Promise(requestAnimationFrame)
   }
 }finally{
   group.children=[]
   renderer.setRenderTarget(null)
 }
 progress(99,'Первый кадр')
}else progress(97,'Компиляция шейдеров')
