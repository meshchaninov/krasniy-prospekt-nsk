{
 sub(" const goal41=[V(),V()]",read("steps61.js")+"\n const goal41=[V(),V()]")
 sub("const cycleLength=clamp(475+88*(speed-1.15)+14*sin(index*26.42),433,529)",`let cycleLength=clamp(475+88*(speed-1.15)+14*sin(index*26.42),433,529)
 if(c.crossing)cycleLength=align61(c,cycleLength,t)`)
 sub("const gait=dist/(k*cycleLength)+phaseBias,pulse=TAU*gait",`const gait=c.crossing?motion.progress61/(k*cycleLength)+.028+15/cycleLength:dist/(k*cycleLength)+phaseBias,pulse=TAU*gait`)
 swap("   if(motion.curb){\n    const sx=k*v.x,sz=k*(v.z+15)","   foot.elevation=offsetY",read("landing61.js"))
 sub("m.y=.004+before+(after-before)*T.MathUtils.smoothstep(-lo,-.49,.49)","m.y=.004+.17*T.MathUtils.smoothstep(before>after?lo:-lo,-.235,.49)")
 sub("min(drop,motion.curb?24:16)*k","min(drop,motion.curb?43:16)*k")
}
