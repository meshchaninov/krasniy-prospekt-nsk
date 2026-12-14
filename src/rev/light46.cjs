{
 // Keep packing all labels on the same pages. Paper and metal have no
 // emissive layer. Batch them by page to avoid a material per sticker.
 sub('const entries45=[]','const entries45=[],letters46=[]')
 sub('const signSheets=[]',`const signSheets=[],paper46=new Map()
 function print46(w,h,paint){
   const a=plaque(w,h,paint),page=a[0]
   if(!paper46.has(page))paper46.set(page,standard(0xffffff,.645,.044,{map:page.map,vertexColors:true,alphaTest:.44}))
   a[0]=paper46.get(page)
   return a
 }`)
 for(const label of ['schedule','price','security','let t=plaque(208,268','keypad36','utilityTag','notice','hours','receipt11','hrs','poster','blueNumber=(road,num)=>']){
   const key=label.includes('plaque')?label:label+(label.endsWith('=>')?'':'=')+'plaque('
   if(!s.includes(key))throw Error(key)
   s=s.replaceAll(key,key.replace('plaque','print46'))
 }
 // Link light to the outward caps of the 3-D type, not to the metal returns.
 sub('const channel=standard(0xfffcf8,.34,.136,{vertexColors:true})',`const channel=standard(0xfffcf8,.34,.136,{vertexColors:true,emissive:0xfff4e6,emissiveIntensity:0})
   letters46.push(channel)
   channel.customProgramCacheKey=()=>'letters46'
   channel.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\\n totalEmissiveRadiance*=smoothstep(.68,.96,vColor.r);')
   }`)
 sub('function lampsAt40(){',`function lampsAt40(){
 for(const channel of letters46)channel.emissiveIntensity=.54*night40.value`)
 sub('bar(p(x,.694,3.205),p(x,.694,3.227),.079,j===3||j===8?0x91877b:0xe9d8bd,mat)',`const on46=j!==3&&j!==8
  bar(p(x,.694,3.205),p(x,.694,3.227),.079,on46?0xe9d8bd:0x91877b,on46?smallLED43:mat)
  if(on46){
    const o=p(x,.694)
    entries45.push([o.x,o.z,e.a,.72,.694,3.21,.36])
  }`)
 sub('for(const [x,z,a,w,s,y] of entries45){','for(const [x,z,a,w,s,y,flux=1] of entries45){')
 sub('g.scale(.67+.06*min(4,w),1.)','g.globalAlpha=flux;g.scale(.67+.06*min(4,w),1.)')
 // Hold onto the cube and the filtering pass between clock changes.
 // Keep the larger temporary sky allocation transient.
 sub('let radianceReady=false,probeTexture,cube32,attached32=false',`let radianceReady=false,probeTexture,cube32,attached32=false
 const filter46=new T.PMREMGenerator(renderer)
 let baked46=-1,eye46`)
 sub('let target=new T.WebGLCubeRenderTarget(256','let target=cube32||new T.WebGLCubeRenderTarget(256')
 sub('let cube=new T.CubeCamera(.4,500,target)','let cube=eye46??=new T.CubeCamera(.4,500,target)')
 sub('const pmrem=new T.PMREMGenerator(renderer);probeTexture=pmrem.fromCubemap(target.texture);pmrem.dispose()','probeTexture=filter46.fromCubemap(target.texture,probeTexture);baked46=minute40')
 sub('probeTexture?.dispose();probeTexture=null\n cube32?.dispose();cube32=null','// Refill the same targets on the next draw.')
 sub('function commit40(){\n clearTimeout(timer40)','function commit40(){\n clearTimeout(timer40)\n if(radianceReady&&baked46===minute40)return')
 sub("$(id).onchange=()=>{if(radianceReady)commit40()}",`// Native range inputs emit change on every key repeat. Wait until the
 // scrub stops before refreshing the reflection cube.
 $(id).onchange=()=>{clearTimeout(timer40);timer40=setTimeout(commit40,125)}`)
}
