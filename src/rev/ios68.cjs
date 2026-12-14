{
 html=html.replace('<div id="status">Загрузка</div>', '<div id="status">Загрузка</div><button class="pill" style="margin-top:12px" id="retry68" hidden>Перезапустить в лёгком режиме</button>')
 sub('const canvas=$(\'world\'),renderer=',read('ios68.js')+'\nconst canvas=$(\'world\'),renderer=')
 sub("function progress(v,t){","function progress(v,t){if(failed68)return;")
 sub("function fail(e){", "function fail(e){if(mobile68){recover68('Не удалось загрузить город. '+(e?.message||e));console.error(e);return}")
 sub('const hdr=!!renderer.extensions',`
 if(mobile68){
   Object.assign(opts,{quality:0,temporal:false,air:false,localGlass:!safe68,reflection:false,
     rays52:false,bounce52:false,ao:false,diffusion51:0})
   renderer.debug.onShaderError=(gl,p,v,f)=>{
     console.error('Shader',gl.getProgramInfoLog(p),gl.getShaderInfoLog(v),gl.getShaderInfoLog(f))
     recover68('Safari не смог подготовить один из материалов.')
   }
 }
 const hdr=!!renderer.extensions`)
 sub('if(hdr)outputDevice','if(hdr&&!mobile68)outputDevice')
 sub('signSheets.push(a)','signSheets.push(a);if(mobile68)signs68.push(tx)')
 sub('const issue56=await cover64','const issue56=await cover64;if(mobile68)reduce68(issue56,safe68?512:1024)')
 sub('const paint=new T.MeshPhysicalMaterial({vertexColors:true,roughness:1,metalness:1', 'if(mobile68)reduce68(atlas,safe68?512:1024)\n const paint=new T.MeshPhysicalMaterial({vertexColors:true,roughness:1,metalness:1')
 sub('radianceReady=true\n if(!attached32)', 'radianceReady=true\n if(safe68){baked46=minute40;return}\n if(!attached32)')
 sub('new Map(files.filter(f=>f.endsWith(\'hdr\'))','new Map((mobile68?[]:files).filter(f=>f.endsWith(\'hdr\'))')
 sub("if(new URLSearchParams(location.search).has('raw35')","if(mobile68||new URLSearchParams(location.search).has('raw35')")
 sub('await Promise.all(files.map(async f=>{','await loadSet68(files,async f=>{')
 sub("}))\nlet sky=daylight32", "})\nlet sky=daylight32")
 sub('await (sky?skies64.get(f):loader.loadAsync(f))',`await (sky?skies64.get(f)||new RGBELoader().loadAsync(f):loader.loadAsync(f))
 if(mobile68){
   if(sky)reduce68(t,safe68?256:512)
   else if(/_(diff|nor|arm|ard)\\.jpg$|^(twigs|distant|interiors|rooms|shops)\\.webp$/.test(f))
     reduce68(t,/^(rooms|interiors|shops)\\.webp$/.test(f)?(safe68?512:1024):!safe68&&f==='twigs.webp'?1024:safe68?256:512)
 }`)
 sub('t.anisotropy=8;t.wrapT','t.anisotropy=mobile68?2:8;t.wrapT')
 sub('new T.WebGLRenderTarget(2048,1024,','new T.WebGLRenderTarget(mobile68?512:2048,mobile68?256:1024,')
 sub('const atlas64=early64(', 'const atlas64=mobile68?null:early64(')
 // Paint square masks at their final resolution. The strokes are in metres.
 s=s.replaceAll('textureCanvas(3072,3072,(g,w)=>','textureCanvas(mobile68?768:3072,mobile68?768:3072,(g,w)=>')
 for(const key of ['const texture=','const urbanLight='])sub(key+'textureCanvas(2048,2048,',key+'textureCanvas(mobile68?512:2048,mobile68?512:2048,')
 sub('let t=new T.CanvasTexture(b);t.colorSpace',`let t=new T.CanvasTexture(b)
 // All other large canvases are static except the live plaque atlas.
 if(mobile68&&!(w===2048&&h===2048)){
   // Preserve one extra mip on the two-row clothing atlas.
   if(w===2172&&h===1448)reduce68(t,safe68?543:1086)
   else reduce68(t,safe68&&w*h>1200000||w===768&&h===192?512:1024)
 }
 t.colorSpace`)
 sub('if(!t?.image||sources.has(t))return','if(mobile68||!t?.image||sources.has(t))return')
 sub('if(!cap){offset+=20*count+2*n;', 'if(!cap||mobile68&&lod===0){offset+=20*count+2*n;')
 sub('if(!lod&&eyeFloor41<9)','if(lod===(mobile68?1:0)&&eyeFloor41<9)')
 sub('const eye=wheelEyes41[v.body17]','const eye=wheelEyes41[v.body17]??1.05')
 sub('const wheelLOD38=lod','if(mobile68)lod=max(1,lod)\n   const wheelLOD38=lod')
 sub('return [0,1,2].map(lod=>{','return levels68(lod=>{')
 for(const type of ['evergreen','variant'])sub('species.push([0,1,2].map('+type+'))','species.push(levels68('+type+'))')
 sub('t.lod=rel<','t.lod=!mobile68&&rel<')
 sub('if(rel>22&&rel<29||rel>84&&rel<101)', 'if(!mobile68&&rel>22&&rel<29||rel>84&&rel<101)')
 sub('const filter46=new T.PMREMGenerator(renderer)','const filter46=mobile68?null:new T.PMREMGenerator(renderer)')
 sub('// Captured on light changes',`if(mobile68){
   // Keep precomputed bounce lighting. Skip the six full-scene draws,
   // environment filtering, and the second set of shader variants.
   baked46=minute40
   return
 }
 // Captured on light changes`)
 sub('if(receivers19.has(mat)||mat.userData.wide19)','if(!mobile68&&(receivers19.has(mat)||mat.userData.wide19))')
 sub('const farSize=min(renderer.capabilities.maxTextureSize,','const farSize=min(renderer.capabilities.maxTextureSize,mobile68?1536:Infinity,')
 sub('min([768,1280,2048][band21],renderer.capabilities.maxTextureSize)', 'min(mobile68?640:[768,1280,2048][band21],renderer.capabilities.maxTextureSize)')
 sub('const qsize=[1024,2048,4096][band21]', 'const qsize=mobile68?768:[1024,2048,4096][band21]')
 sub('const samples=realtime64()', 'const samples=mobile68?0:realtime64()')
 // Avoid a full-float colour attachment on devices that only support FP16.
 s=s.replaceAll('target(1,1,hdr?T.FloatType:type)','target(1,1,hdr&&!mobile68?T.FloatType:type)')
 sub('w=Math.round(innerWidth*ratio);',`if(mobile68){
   const budget=safe68?195000:[405000,520000,680000][opts.quality]
   ratio=min(ratio,Math.sqrt(budget/(innerWidth*innerHeight)))
 }
 w=Math.round(innerWidth*ratio);`)
 sub('hemi.intensity=ambient40*(opts.gi?', 'hemi.intensity=ambient40*(mobile68?1.45:1)*(opts.gi?')
 sub('function loop(t){','function loop(t){\n if(failed68)return')
 sub("if(frameNo===2){\n  $('load')",`if(frameNo===2&&!failed68){
  ready68()
  $('load')`)
 // A single nearby shop reflection, reprojected between updates. Keep it out
 // of startup and skip it completely when the frame budget is under pressure.
 sub('if(side<=.095||side>(elevated?85:27)',`if(mobile68&&(elevated||side>14))continue
     if(side<=.095||side>(elevated?85:27)`)
 sub('if(score<.031)continue',`if(mobile68)score*=1-T.MathUtils.smoothstep(len,9,15)
     if(score<.031)continue`)
 sub('if(opts.quality!==2||!next','if(mobile68||opts.quality!==2||!next')
 sub('const dormant=!opts.localGlass||!opts.quality||relief>0',`const mirrors68=mobile68?1:opts.quality
   const dormant=!opts.localGlass||!mirrors68||relief>0||(mobile68&&frameNo<4)`)
 sub('slot.target.width>2&&(opts.quality<i+1','slot.target.width>2&&(mirrors68<i+1')
 sub('const ratio=realtime64()?.54:', 'const ratio=mobile68?.32:realtime64()?.54:')
 sub('!same(f,c.face)||(realtime64()?', '!same(f,c.face)||(mobile68?serial-c.last>=4:realtime64()?')
 sub('const coverage=opts.quality===2&&!realtime64()?4:0','const coverage=!mobile68&&opts.quality===2&&!realtime64()?4:0')
 sub('const red=0xa4231e,cream=',"if(mobile68)streetMirror.reflectors.set(glass,'autoGlass')\n const red=0xa4231e,cream=")
 sub('const kind=reflectors.get(material)\n  if(!kind)return',`const kind=reflectors.get(material)
  if(!kind)return
  if(mobile68&&kind==='autoGlass')return glass68(shader,kind)`)
 sub("progress(97,'Компиляция шейдеров')",read('detail68.js')+'\n'+read('start68.js'))
}
