{
 // Source in kalinin/dist stays unmodified. Change the directional-light
 // sampler binding in this pinned Three build only. Targets without a
 // depth texture keep their original color binding.
 const lib=fs.readFileSync('../kalinin/dist/three.module.min.js','utf8')
 const key='a.directionalShadowMap[l]=x,'
 if(lib.split(key).length!==2)throw Error('Unexpected directional light layout')
 fs.writeFileSync('dist/three.module.min.js',lib.replace(key,'a.directionalShadowMap[l]=E.shadow.map?.depthTexture||x,'))
 sub('T.ShaderChunk.shadowmap_pars_fragment+=',`// WebGL2 guarantees a renderable depth texture. This scene has two
// directional shadow casters, both with conventional depth in [0,1].
function sunTarget30(light){
 const shadow=light.shadow
 if(shadow.map)return
 const {x:w,y:h}=shadow.mapSize
 const depth=new T.DepthTexture(w,h,T.UnsignedIntType)
 depth.magFilter=depth.minFilter=T.NearestFilter
 depth.name='Sun depth '+w
 // The pinned renderer also requires a colour attachment. A single
 // channel is sufficient since only the depth surface will be sampled.
 shadow.map=new T.WebGLRenderTarget(w,h,{format:T.RedFormat,
   minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:depth})
 shadow.camera.updateProjectionMatrix()
 shadow.needsUpdate=true
}
T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace(
 'unpackRGBAToDepth( texture2D( depths, uv ) )','textureLod( depths, uv, 0. ).r')
T.ShaderChunk.shadowmap_pars_fragment+=`)
 sub('unpackRGBAToDepth(texture2D(shadows,origin.xy+uv))','textureLod(shadows,origin.xy+uv,0.).r')
 sub('unpackRGBAToDepth(texture2D(shade,b.xy))','textureLod(shade,b.xy,0.).r')
 sub('unpackRGBAToDepth(texture2D(cover,a.xy))','textureLod(cover,a.xy,0.).r')
 sub('cover.value=sunlight.shadow.map.texture;shade.value=closeSun.shadow.map.texture','cover.value=sunlight.shadow.map.depthTexture;shade.value=closeSun.shadow.map.depthTexture')
 sub(' renderer.setSize(w,h,false)\n const samples=opts.quality',` sunTarget30(sunlight);sunTarget30(closeSun)
 renderer.setSize(w,h,false)
 const samples=opts.quality`)
}
