process.chdir(__dirname)
const file=require('fs').readFileSync('verify.cjs','utf8')
eval(file.split("console.log('N'")[0].replace('inside,walks})','inside,walks,footways})')+`
for(let [a,b,lo,hi,g] of sim.footways){
 let L=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L
 for(let d of [1,-1]){
  let u=(d>0?lo-.5:hi+.5),k=d*2.27
  let x=a[0]+dx*u-dz*k,z=a[1]+dz*u+dx*k
  let short=200,rid
  for(let r of routes)for(let j=0;j<r.L;j+=.23){
   let p=r.sample(j),dist=hypot(p[0]-x,p[1]-z)
   if(dist<short){short=dist;rid=r.id}
  }
  console.log(x.toFixed(2),z.toFixed(2),+walks.some(p=>inside(x,z,p)),rid,short.toFixed(2))
 }
}
`)

