{
 // Dynamic state belongs only to low and high preset automatic scaling.
 // Full resolution Ultra, the fixed camera harness and manual settings keep
 // their normal LOD thresholds. Never reallocate between two adjacent frames.
 swap('let relief=0,slowTime=0,fastTime=0,observed=0','function size(){',`
let relief=0,slowTime=0,fastTime=0,observed=0,stressed21=0,quiet21=0
let drop21=false,dirty21=true
function tuneFrame(dt){
 if(!opts.autoScale||opts.quality===2||state!=='walk'||dt<=0){
   slowTime=fastTime=observed=stressed21=quiet21=0;return
 }
 const sample=min(.2,dt)
 observed+= (sample-observed)*(1-exp(-sample*3))
 quiet21+=sample
 stressed21=dt>.081?min(12,stressed21+1):max(0,stressed21-2)
 if(observed>1/25){slowTime+=sample;fastTime=0}
 else if(observed<1/43){fastTime+=sample;slowTime=0}
 else{slowTime=max(0,slowTime-sample);fastTime=0}
 const severe=stressed21>=5&&quiet21>.67
 if(((slowTime>1.46||severe)&&relief<3)||(fastTime>5.2&&relief>0)){
   relief=severe?3:relief+(slowTime>1.46?1:-1)
   quiet21=slowTime=fastTime=observed=stressed21=0
   size();count=-1;clock=0
 }
}`)
 sub('function size(){\n let aspect=innerWidth','function size(){\n dirty21=true;drop21=relief===3&&opts.autoScale&&opts.quality<2\n let aspect=innerWidth')
 sub('const farSize=min(renderer.capabilities.maxTextureSize,[2048,4096,6656][opts.quality])','const band21=drop21?0:opts.quality\n const farSize=min(renderer.capabilities.maxTextureSize,[2048,4096,6656][band21])')
 sub('[768,1280,2048][opts.quality]','[768,1280,2048][band21]')
 sub('const qsize=[1024,2048,4096][opts.quality]','const qsize=[1024,2048,4096][band21]')
 sub("if(d>[247,351,449][opts.quality])continue","if(d>(drop21?216:[247,351,449][opts.quality]))continue")
 sub("opts.localGlass&&opts.quality?104:21","opts.localGlass&&opts.quality&&!relief?104:21")
 sub("let near=[13,19,29][opts.quality]*(relief>=2?.72:1),med=[33,53,84][opts.quality]*(relief>=2?.71:1)","let near=drop21?10:[13,19,29][opts.quality]*(relief>=2?.72:1),med=drop21?28:[33,53,84][opts.quality]*(relief>=2?.71:1)")
 sub('if(opts.air&&opts.quality>0&&sunlight.shadow.map&&closeSun.shadow.map)','if(opts.air&&opts.quality>0&&!drop21&&sunlight.shadow.map&&closeSun.shadow.map)')
 sub('if((!opts.air||!opts.quality)&&scatter.width>1)','if((!opts.air||!opts.quality||drop21)&&scatter.width>1)')
 // With a 3-frame reflection cadence, avoid charging for both cascades,
 // a puddle camera and the main scene on the same frame as far as possible.
 swap(' renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=frameNo++', ' if(renderer.shadowMap.needsUpdate){',`
 const scaled21=drop21
 const restart21=dirty21||frameNo===0
 const skip21=scaled21?5:opts.quality===0?5:relief?3:1
 const interval21=scaled21?15:opts.quality===0?10:relief?6:[6,3,2][opts.quality]
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=frameNo++%skip21===0||restart21
 sunlight.shadow.needsUpdate=frameNo%interval21===1||restart21;sunlight.shadow.autoUpdate=false
 dirty21=false`)
 sub("if(opts.reflection&&(reflect.width===1||(opts.quality>0&&!relief)||frameNo%(relief>1?3:2)===1))","if(opts.reflection&&(restart21||reflect.width===1||(scaled21?frameNo%5===3||frameNo%5===0:(opts.quality>0&&!relief)||frameNo%(relief>1?3:2)===1)))")
 sub('start=i;[,x,z,yaw,pitch]=views[i]','dirty21=true;start=i;[,x,z,yaw,pitch]=views[i]')
 sub("if(name==='sound')syncSound()","dirty21=true;quiet21=stressed21=0\n if(name==='sound')syncSound()")
 sub(" if(state===\"panel\"&&!capture&&t-old<95){requestAnimationFrame(loop);return}"," if(state==='panel'&&!capture&&!dirty21&&t-old<190){requestAnimationFrame(loop);return}")
 // Keep traffic, gait, avatar and camera clocks consistent during long frames.
 sub(" if(state!=='panel'&&state!=='photo')now+=Math.min(dt,.1)\n move(Math.min(dt,.085));drive(state===\"panel\"||state===\"photo\"?0:Math.min(dt,.12))",` const advance21=min(dt,drop21?.15:.1)
 if(state!=='panel'&&state!=='photo')now+=advance21
 move(advance21);drive(state==="panel"||state==="photo"?0:advance21)`)
}
