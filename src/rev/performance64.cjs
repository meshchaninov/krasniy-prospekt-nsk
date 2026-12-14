{
 // Schedule requests before procedural construction. Do not introduce new
 // random draws or reorder material creation while assets are in flight.
 html=html.replace('</head>', ['three.core.min.js','three.module.min.js','RGBELoader.js','RoundedBoxGeometry.js','output.js']
   .map(f=>'<link data-start64 rel="modulepreload" href="./'+f+'">').join('')+'</head>')
 const downloads=[
   ["fetch('district.json').then(r=>r.json())",'district64'],
   ["new T.TextureLoader().loadAsync('Razliv-12.svg')",'cover64'],
   ["readBounce32(fetch('transport52.bin'),192,28)",'atlas64'],
   ["Promise.all([readBounce32(fetch('irradiance.bin')),readBounce32(fetch('bounce32.bin')),readBounce32(fetch('night47.bin'))])",'volumes64']
 ]
 for(const [request,key] of downloads)if(key!=='cover64')sub('await '+request,'await '+key)
 swap(" const file=await fetch('transport.bin')"," const {cars,moving,tick}=trafficSystem(models)",
   " let bytes=await cars64,fields=new DataView(bytes);cars64=null")
 sub('const tex={},loader=',`
 // Handle errors at the matching await, including rejections before
 // execution reaches the corresponding part of the scene.
 function early64(p){p.catch(()=>{});return p}
 let cars64=early64(fetch('transport.bin').then(file=>{
   if(!file.ok)throw Error('Модели транспорта')
   return new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 }))
 ${downloads.map(([expr,name])=>'const '+name+'=early64('+expr+')').join('\n')}
 const tex={},loader=`)
 sub('const surface35=await (async()=>','const surfaces64=(async()=>')
 sub('let complete=0',`let complete=0
 const skies64=new Map(files.filter(f=>f.endsWith('hdr')).map(f=>[f,early64(new RGBELoader().loadAsync(f))]))
 const surface35=await surfaces64`)
 sub('await (sky?new RGBELoader():loader).loadAsync(f)','await (sky?skies64.get(f):loader.loadAsync(f))')
 sub('quality:1,autoScale:true','quality:2,autoScale:true')
 sub('Адаптивный масштаб (кроме Ультра)','Адаптивный масштаб · Ультра 60 FPS')
 // A fixed Ultra remains available by turning off adaptation. Reuse
 // projection matrices along with their images when skipping a pass.
 sub('let w=0,h=0,adapt=1',`let w=0,h=0,adapt=1
 const realtime64=()=>opts.quality===2&&opts.autoScale&&!stillSize28
 const roadScale64=()=>realtime64()?.60:[.32,.59,1.][opts.quality]*(relief?.74:1)
 const roadEye64=V(),roadAngle64=new T.Quaternion()
 `)
 s=s.replaceAll('m=[.32,.59,1.][opts.quality]*(relief?.74:1)','m=roadScale64()')
 sub('const ratio=opts.quality===2?.68:.425','const ratio=realtime64()?.54:opts.quality===2?.68:.425')
 sub('const coverage=opts.quality===2?4:0','const coverage=opts.quality===2&&!realtime64()?4:0')
 sub('serial-c.last>=2||!picks[1]||i===serial%2||','(realtime64()?serial-c.last>=6||frameNo%3===0&&(!picks[1]||i===Math.floor(frameNo/3)%2):serial-c.last>=2||!picks[1]||i===serial%2)||')
 // Stagger the near and distant shadow maps against the wet street pass.
 // Always refresh on a camera cut, a light change or a target resize.
 swap(' renderer.shadowMap.needsUpdate=frameNo++%skip21',' dirty21=false',`
 const fast64=realtime64(),cut64=restart21||dt>.2
 const sun64=sunlight.intensity>0
 const change64=sunlight.shadow.needsUpdate||closeSun.shadow.needsUpdate
 const near64=fast64?sun64&&frameNo%3===1&&frameNo%9!==7:frameNo%skip21===0
 const far64=fast64?sun64&&frameNo%9===7:near64&&frameNo%interval21===0
 frameNo++
 renderer.shadowMap.needsUpdate=near64||far64||cut64||change64
 closeSun.shadow.autoUpdate=false
 closeSun.shadow.needsUpdate=near64||cut64||change64
 sunlight.shadow.needsUpdate=far64||cut64||change64;sunlight.shadow.autoUpdate=false`)
 sub('if(renderer.shadowMap.needsUpdate){\n let u=closeSun.target.position','if(closeSun.shadow.needsUpdate){\n let u=closeSun.target.position')
 sub('if(opts.reflection&&(restart21||reflect.width===1||(scaled21?frameNo%5===3||frameNo%5===0:(opts.quality>0&&!relief)||frameNo%(relief>1?3:2)===1))){',`
 const road64=fast64?frameNo%3===1||cam.position.distanceToSquared(roadEye64)>.04||
  abs(cam.quaternion.dot(roadAngle64))<.99955:
  scaled21?frameNo%5===3||frameNo%5===0:(opts.quality>0&&!relief)||frameNo%(relief>1?3:2)===1
 if(opts.reflection&&(cut64||reflect.width===1||road64)){
 roadEye64.copy(cam.position);roadAngle64.copy(cam.quaternion)`)

 // Let temporal subpixel AA carry moving frames. The still camera and
 // fixed preset also retain multisample coverage for small silhouettes.
 sub('const samples=opts.quality>0&&(!relief||stillSize28)?4:0',
     'const samples=realtime64()&&hdr&&opts.temporal?0:opts.quality>0&&(!relief||stillSize28)?4:0')
 sub('Never change the requested preset or the fixed Ultra profile.', 'Ultra targets 60 Hz. A fixed profile ignores the governor.')
 sub('function tuneFrame(dt){',`
 let elapsed64=0,frames64=0,headroom64=0,cool64=0,scaleStep64=0
 function tuneFrame(dt){
  if(opts.quality===2){
    if(!opts.autoScale||state!=='walk'||dt<=0||dt>.18||document.hidden){
      frames64=elapsed64=headroom64=0;return
    }
    if(cool64>0){cool64-=dt;return}
    elapsed64+=dt;frames64++
    if(elapsed64<.85)return
    const hz=frames64/elapsed64
    headroom64=hz>71?headroom64+1:0
    const next=clamp(scaleStep64+(hz<59?(hz<47?2:1):headroom64>=5?-1:0),0,3)
    frames64=elapsed64=0
    if(next!==scaleStep64){
      scaleStep64=next;headroom64=0;cool64=.8;size();clock=0;count=-1
    }
    return
  }`)
 sub('[1,.89,.775,.665][stillSize28?0:relief]', '(opts.quality===2?[1,.91,.82,.74]:[1,.89,.775,.665])[stillSize28?0:opts.quality===2?scaleStep64:relief]')
 sub("['res','quality','fov','autoScale']", "['res','quality','fov','autoScale','temporal']")
 sub('relief=slowTime=fastTime=observed=0;', 'scaleStep64=elapsed64=frames64=headroom64=cool64=relief=slowTime=fastTime=observed=0;')
 sub('const want28=!!(relief&&(capture||(stillSize28&&frozen28)))',
     "const want28=!!((relief||opts.quality===2&&opts.autoScale)&&(capture||state==='photo'||(stillSize28&&frozen28)))")

 // Explicitly allow both cascades when capturing environment probes.
 sub('refl.value=0;renderer.shadowMap.autoUpdate=false;', 'refl.value=0;closeSun.shadow.needsUpdate=sunlight.shadow.needsUpdate=true;renderer.shadowMap.autoUpdate=false;')
 // Only update the scene graph once across the mirror, glazing and main camera.
 sub(' if(!opts.reflection&&reflect.width>1)',`
 scene.updateMatrixWorld()
 scene.matrixWorldAutoUpdate=false
 try{
 if(!opts.reflection&&reflect.width>1)`)
 sub('streetMirror.stop();cavity10.render();','streetMirror.stop()}finally{scene.matrixWorldAutoUpdate=true}cavity10.render();')
 // Upload common surfaces while the renderer would otherwise be idle.
 sub("tex[f.split('.')[0]]=t;progress", "tex[f.split('.')[0]]=t;if(!sky&&t.isCompressedTexture)renderer.initTexture(t);progress")
 // Resolve only the sub-pixel detail level in the secondary cameras.
 sub('const viewTrim10=(()=>{','const viewTrim10=(()=>{const skipped64=[]')
 sub('try{renderer.render(scene,camera)}',`const omit64=skipped64
   if(camera!==cam&&realtime64()&&!inPass){
     for(const [obj,lod,bound] of batches){
       if(lod<2||!obj.visible)continue
       const b=bound||obj.boundingSphere,d=b.radius+(lod===3?22:42)
       if(b.center.distanceToSquared(cam.position)>d*d){obj.visible=false;omit64.push(obj)}
     }
   }
   try{renderer.render(scene,camera)}`)
 sub('inPass=false\n     for(const {m,count,attrs,source,slot}', 'inPass=false\n     for(const o of omit64)o.visible=true;omit64.length=0\n     for(const {m,count,attrs,source,slot}')
}
