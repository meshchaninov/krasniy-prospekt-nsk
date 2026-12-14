process.chdir(__dirname)
// Verify moving vehicle bodies against simulated pedestrian positions including the waiting points.
const file=require('fs').readFileSync('verify.cjs','utf8')
eval(file.split("console.log('N'")[0].replace('inside,walks})','inside,walks,onFoot,crossingLocation,lightPhase})')+`
let {onFoot,crossingLocation,lightPhase}=sim
let hits=0,bad=0,paused=0,signals=0
for(let [i,a] of onFoot.entries()){
 if(a.trip+a.delay>=34)console.log('too long',i)
 for(let [x,z] of [a.p,a.q])if(!walks.some(p=>inside(x,z,p)))console.log('off sidewalk',i,x,z)
}
let hz=+(process.argv[3]||30),dur=+(process.argv[2]||400)
for(let k=0;k<hz*dur;k++){
 let t=k/hz
 tick(1/hz,t,null)
 for(let [j,a] of onFoot.entries()){
  let p=crossingLocation(a,t)
  for(let v of cars)if(abs(v.bound.x-p.x)<8&&abs(v.bound.z-p.z)<8&&overlap(p,v.bound,.13)){
   if(hits++<12)console.log('hit',j,t.toFixed(3),p.x.toFixed(1),p.z.toFixed(1),v.serial,v.path?.id,v.speed.toFixed(2))
  }
  if(p.walking&&lightPhase(t,a.g)<32)bad++
 }
}
for(let v of moving)if(v.dist<dur*2.55)paused++
console.log({seconds:dur,hz,hits,bad,paused})
`)

