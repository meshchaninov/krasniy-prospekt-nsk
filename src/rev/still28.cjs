sub('let drop21=false,dirty21=true','let drop21=false,dirty21=true,stillSize28=false')
sub('*(opts.quality===0?.8:1)*[1,.89,.775,.665][relief]','*(opts.quality===0?.8:1)*[1,.89,.775,.665][stillSize28?0:relief]')
sub("function loop(t){\n if(state==='panel'&&!capture&&!dirty21&&t-old<190){requestAnimationFrame(loop);return}",read('hold28.js')+"\nfunction loop(t){")
sub(' move(advance21);drive(state===',` // Retain the selected preset and reduced texture budget when necessary,
 // but let the saved JPEG use the requested pixel dimensions.
 const frozen28=state==='panel'||state==='photo'
 const want28=!!(relief&&(capture||(stillSize28&&frozen28)))
 if(stillSize28!==want28){stillSize28=want28;size()}
 move(advance21)
 if(exposure28.hold()){requestAnimationFrame(loop);return}
 drive(state===`)
sub("const samples=opts.quality>0&&relief===0?4:0","const samples=opts.quality>0&&(!relief||stillSize28)?4:0")
