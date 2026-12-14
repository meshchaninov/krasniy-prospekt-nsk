// Check lanes against the district and both sides of the new landscaped median.
process.chdir(__dirname)
const srcTest=require('fs').readFileSync('verify.cjs','utf8').split("console.log('N'")[0]
eval(srcTest+`
const district=require('../rev/dist/district.json')
const pathText=require('fs').readFileSync('../rev/median.js','utf8')
const P=JSON.parse(pathText.split('const northApron=')[1].split('\\n')[0])
let hits=0,spots=0,minEdge=1e4
for(let r of routes.slice(2)){
 for(let j=0;j<=r.L;j+=.5){
  let {x,z,s,c}=r.pose(j)
  if(hypot(x,z)<150)continue
  let w=[4,5,10].includes(r.id)?1.54:1.2
  spots++
  for(let h of [-w,0,w]){
    let X=x+h*c,Z=z-h*s
    if(inside(X,Z,P)){if(hits++<6)console.log('median',r.id,X,Z)}
    for(let b of district.blocks)if(inside(X,Z,b.p)){if(hits++<6)console.log('district',r.id,b.id,X,Z)}
    for(let i=1;i<P.length;i++){
      let [a,b]=P[i-1],dx=P[i][0]-a,dz=P[i][1]-b
      let t=clamp(((X-a)*dx+(Z-b)*dz)/(dx*dx+dz*dz),0,1)
      minEdge=min(minEdge,hypot(X-a-dx*t,Z-b-dz*t))
    }
  }
 }
}
console.log({spots,hits,minEdge})
if(hits)process.exitCode=1
`)
