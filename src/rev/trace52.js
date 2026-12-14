const transport52=(()=>{
 const field=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const u={waterMask52:{value:frame.texture},beauty:U.img,zMap:U.depth,surfaceNoise:{value:noise},atlas52:{value:bakedAtlas52},texel:U.texel,
  invProj:{value:new T.Vector2()},world52:{value:cam.matrixWorld},sunTint:{value:sunlight.color},
  block52:{value:0},doBounce:{value:0},doRay:{value:0},dayGain:{value:0},nightGain:night40,full52:{value:0}}
 const trace=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:u,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`SHADER52`
 }))
 trace.frustumCulled=false
 U.transport52={value:field.texture};U.weight52={value:0}
 return ()=>{
   const bounce=opts.gi&&opts.bounce52,reflect=opts.rays52&&opts.reflection
   const active=hdr&&opts.quality>0&&!drop21&&(bounce||reflect)
   U.weight52.value=+active
   if(!active){if(field.width>1)field.setSize(1,1);return}
   u.doRay.value=+reflect;u.doBounce.value=+bounce
   u.dayGain.value=sunFade40.value*(.50-.043*daylight40.value)
   u.block52.value=clamp((minute40-395)/140,0,6)
   u.invProj.value.set(1/cam.projectionMatrix.elements[0],1/cam.projectionMatrix.elements[5])
   const high=opts.quality===2
   u.full52.value=+high
   const div=high?2:3
   field.setSize(Math.ceil(frame.width/div),Math.ceil(frame.height/div))
   renderer.setRenderTarget(field);renderer.render(trace,ortho)
 }
})()
