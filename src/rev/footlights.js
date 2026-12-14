// Two shared lamp faces. Update the canvas only at the next LED state or second.
const crossDisplays=[0,1].map(group=>{
 let lamp=textureCanvas(192,448,()=>{}),last=-1
 function refresh(t){
  const phase=lightPhase(t,group),green=phase>=34
  const seconds=Math.ceil((green?68:34)-phase)
  const blink=green&&seconds<=4&&phase%1>.61
  let code=seconds+64*green+128*blink
  if(last===code)return
  last=code
  const ctx=lamp.image.getContext('2d')
  ctx.fillStyle='#121516';ctx.fillRect(0,0,192,448)
  ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=16
  const red='#ff271d',mint='#15ec86'
  for(let j=0;j<=1;j++){
   let lit=Boolean(j)===green&&!blink
   ctx.save();ctx.translate(96,94+260*j)
   ctx.fillStyle='#080b0c';ctx.beginPath();ctx.arc(0,0,89,0,TAU);ctx.fill()
   ctx.strokeStyle=ctx.fillStyle=lit?(j?mint:red):'#26282a'
   ctx.beginPath();ctx.arc(j?-5:0,-52,13,0,TAU);ctx.fill()
   let paths=j?[[[-6,-27],[6,13],[33,53]],[[1,13],[-19,33],[-27,57]],[[-40,3],[-19,-4],[-7,-28],[21,-7],[37,7]]]:[[[0,-26],[0,13]],[[0,-21],[-22,-19],[-21,13]],[[0,-21],[22,-19],[21,13]],[[-10,6],[-10,58]],[[10,6],[10,58]]]
   for(let pts of paths){ctx.beginPath();for(let p of pts)ctx.lineTo(...p);ctx.stroke()}
   ctx.restore()
  }
  ctx.fillStyle=green?mint:red;ctx.textAlign='center';ctx.font='bold 75px monospace'
  ctx.fillText(String(seconds).padStart(2,'0'),96,251)
  ctx.fillStyle='rgba(8,13,15,.41)'
  for(let i=0;i<448;i+=5)ctx.fillRect(0,i,192,1)
  for(let i=0;i<192;i+=5)ctx.fillRect(i,0,1,448)
  lamp.needsUpdate=true
 }
 refresh(0)
 return {lamp,refresh}
})
for(let [startP,endP,lo,hi,g] of footways){
 let L=hypot(endP[0]-startP[0],endP[1]-startP[1]),dx=(endP[0]-startP[0])/L,dz=(endP[1]-startP[1])/L
 for(let d of [-1,1]){
  let u=d>0?lo-.5:hi+.5,k=d*2.27
  let x=startP[0]+dx*u-dz*k,z=startP[1]+dz*u+dx*k
  let a=atan2(-d*dz,d*dx),pole=wall(x,z,a+PI/2)
  pole.b(0,2.13,.146,.338,.816,.216,0x1c2121,metal,1)
  pole.b(0,2.13,.253,.351,.846,.016,0x464948,metal,1)
  for(let j of [-1,1]){
   pole.b(0,2.13+.275*j,.014,.098,.052,.156,0x737771,metal,1)
   pole.b(.15*j,2.13,.289,.018,.831,.094,0x1d2223,metal,1)
   if(j===1)pole.b(0,2.513,.337,.344,.023,.162,0x242628,metal,1)
  }
  pole.label(0,2.13,.263,.308,.73,crossDisplays[g].lamp,'','','',2.28)
  cylinder(x,.344,z,.095,.363,0x505352)
  cylinder(x,.539,z,.081,.042,0xb0aaaa)
  let {b,label,block}=wall(x,z,a)
  cylinder(x,1.78,z,.053,3.45,0xaeb3b5)
  b(0,3.16,.072,.985,.985,.057,0x686767,metal)
  label(0,3.16,.105,.97,.97,crossing)
  block(0,0,.177,.177)
  for(let dy of [-.31,.31]){
   b(0,3.16+dy,.027,.84,.038,.041,0x9a9d97,metal,1)
   for(let sx of [-.33,.33])b(sx,3.16+dy,.005,.039,.046,.045,0xbabbb5,metal,1)
  }
 }
}
