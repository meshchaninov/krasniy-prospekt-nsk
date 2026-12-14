{
 // The lane paint and crossings rely on the scene's direct child-added hook.
 sub("if(geo!==unit&&geo!==rod&&geo!==pl)continue", "if(geo!==unit&&geo!==rod&&geo!==pl||m===paint||m.map?.isCanvasTexture&&m.bumpMap===m.map)continue")
 sub(" const bytes=await new Response(file.body.pipeThrough", " let bytes=await new Response(file.body.pipeThrough")
 sub(" const shadowTex=textureCanvas(256,512", " fields=null;bytes=null\n const shadowTex=textureCanvas(256,512")
 sub('   if(!opts.localGlass||!opts.quality||relief>0)return',`   // Allow brief occlusions and camera turns without churning render targets.
   const dormant=!opts.localGlass||!opts.quality||relief>0
   for(let i=0;i<2;i++){
     const slot=cache[i]
     if(slot.target.width>2&&(opts.quality<i+1||!opts.localGlass||serial-slot.last>92)){
       slot.target.setSize(2,2);slot.last=-5;slot.face=null
     }
   }
   if(dormant)return`)
 sub('    if(!active.value)return\n    U.ao.value=0', '    if(!active.value){if(target.width>1)target.setSize(1,1);return}\n    U.ao.value=0')
 sub('  grade.value=opts.quality\n  if(opts.air&&opts.quality>0', '  grade.value=opts.quality\n  if((!opts.air||!opts.quality)&&scatter.width>1)scatter.setSize(1,1)\n  if(opts.air&&opts.quality>0')
 sub(' if(opts.reflection&&((opts.quality>0&&!relief)||frameNo%',` if(!opts.reflection&&reflect.width>1){roadImage.value=null;reflect.setSize(1,1)}
 if(opts.reflection&&(reflect.width===1||(opts.quality>0&&!relief)||frameNo%`)
 sub(' mirror.copy(cam,false);mirror.position.y=',` if(reflect.width===1){const m=[.32,.59,1.][opts.quality]*(relief?.74:1);reflect.setSize(Math.ceil(w*m),Math.ceil(h*m))}
 mirror.copy(cam,false);mirror.position.y=`)
}
