{
 const a=s.indexOf(' function radial(r,a)'),b=s.indexOf(' function overlap(a,b,pad',a)
 if(a<0||b<=a)throw Error('No simulation spline source')
 const setup='const roadRoutes20=(()=>{const routes=[]\n'+s.slice(a,b)+'\n return routes})()\n'+read('lane20.js')+'\nconst pavement20=approaches20(roadRoutes20)\n'
 s=s.slice(0,a)+s.slice(b)
 sub(' const routes=[],cars=[],moving=[]',' const routes=roadRoutes20,cars=[],moving=[]')
 sub('\nbakeRoads()','\n'+setup+'\nbakeRoads()')
 sub('  for(let {p,lanes} of data.roads){','  tread20(wheels)\n  for(let [index,{p,lanes}] of data.roads.entries()){')
 sub('   for(let lane=0;lane<l;lane++){','   if(![0,2,10,15,18,21,22,23,25,26,27,28,29,30].includes(index))for(let lane=0;lane<l;lane++){')
 sub('    vec3 pigment=vColor.rgb*',`    // Abrasion shared across segment boundaries. Avoid per-piece tone steps.
    vec2 laid=worldP.xz;
    float repairFade=texture2D(patchTex,laid*.093).b;
    float paintChips=texture2D(patchTex,laid*1.79).r;
    float patchLoss=smoothstep(.59,.8,paintChips*.43+repairFade*.39+grainMap.a*.18);
    paintOpacity*=clamp(.83+.31*repairFade-.78*patchLoss,.08,1.);
    vec3 pigment=vColor.rgb*`)
 sub('for(let i of [0,2,10,15,18,20,21,22,23,25,26,27]){',`linework20((p,q,w,central,i,k)=>{
 const {b,len}=edge(p,q)
 const wear=sin(.08*p[0]+.11*p[1]+.64*k)+.42*cos(p[0]*.17+p[1]*.24)
 const tone=central?0xf2f0e9:wear<-.91?0xc2bfb8:wear<-.23?0xd7d4ce:wear<.56?0xece9de:0xfffcf4
 b(.5*len,.008,0,central?len+.002:len-.046,.01,w,tone,paint)
})
for(let i of [20]){`)
}
