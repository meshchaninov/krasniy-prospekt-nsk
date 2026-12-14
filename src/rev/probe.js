// A hemi-visibility approximation baked from real building footprints, plus warm first bounce from the western elevations.
const urbanLight=textureCanvas(1536,1536,(g,n)=>{
 g.translate(n/2,n/2);g.scale(n/480,n/480);g.lineJoin='round'
 for(const {p,levels} of data.buildings){
 g.beginPath();for(const [x,z] of p)g.lineTo(x,z);g.closePath()
 let h=Number(levels)||3
 for(let [w,alpha] of [[8*h,.11],[3.8*h,.136],[h*1.25,.18],[1.4,.245],[.49,.26]]){
 g.lineWidth=w;g.strokeStyle='rgba(255,255,255,'+alpha+')';g.stroke()}
 g.fillStyle='rgba(255,255,255,.21)';g.fill()
 }
})
urbanLight.flipY=false;urbanLight.colorSpace=T.NoColorSpace
let radianceReady=false,probeTexture
function updateProbe(){
 if(radianceReady)return
 radianceReady=true
 let done=new Set()
 scene.traverse(o=>{if(!o.isMesh)return
 for(const mat of [o.material].flat()){
 if(!mat?.isMeshStandardMaterial||done.has(mat))continue;done.add(mat)
 const original=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>key+'-bounce'
 mat.onBeforeCompile=function(shader,r){
 original.call(this,shader,r)
 shader.uniforms.urbanLight={value:urbanLight}
 shader.fragmentShader='uniform sampler2D urbanLight;\n'+shader.fragmentShader.replace('#include <lights_fragment_end>',`
 vec3 geomW=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
 float blocked=texture2D(urbanLight,geomW.xz/480.+.5).a*(1.-smoothstep(1.,26.,geomW.y));
 vec3 bent=(vec4(geometryNormal,0.)*viewMatrix).xyz;
 float bounce=clamp(.48-.35*bent.y+.22*bent.x,0.,1.);
 irradiance=irradiance*(1.-blocked*.68)+vec3(.60,.32,.16)*bounce*(.19+blocked*.77);
 iblIrradiance=iblIrradiance*(1.-blocked*.51);
 #include <lights_fragment_end>
 `)
 }
 }})
 // Captured once at the edge of the tram island before the first visible frame.
 let target=new T.WebGLCubeRenderTarget(256,{type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 let cube=new T.CubeCamera(.4,500,target)
 cube.position.set(28,4,33)
 closeSun.position.copy(sunDir).multiplyScalar(288)
 refl.value=0;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 cube.update(renderer,scene)
 const pmrem=new T.PMREMGenerator(renderer);probeTexture=pmrem.fromCubemap(target.texture);pmrem.dispose();target.dispose()
 scene.environmentRotation.y=0;scene.environment=probeTexture.texture
}
