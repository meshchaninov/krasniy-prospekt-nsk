process.chdir(__dirname)
const file=require('fs').readFileSync('verify.cjs','utf8')
eval(file.split("console.log('N'")[0]+`
for(let [a,b] of [[[1,100],[35,95]],[[-39,-96],[7,-103]],[[-108,49],[-90,73]],[[85,-79],[103,-53]],[[-99,-49],[-102,-38]]]){
 let L=hypot(a[0]-b[0],a[1]-b[1]),cx=(b[0]-a[0])/L,cz=(b[1]-a[1])/L,road=[]
 for(let j=-7;j<L+8;j+=.25){
 let x=a[0]+j*cx,z=a[1]+j*cz
 if(!walks.some(p=>inside(x,z,p)))road.push([j,x,z].map(a=>a.toFixed(1)))
 }
 console.log(a,b,L.toFixed(1),road[0],road.at(-1))
 for(let r of routes){
  for(let j=1;j<r.L;j++){
   let [x,z]=r.sample(j),[u,v]=r.sample(j-1)
   let f=(x-a[0])*cx+(z-a[1])*cz,w=(x-a[0])*cz-(z-a[1])*cx,y=(u-a[0])*cz-(v-a[1])*cx
   if(f<-5||f>L+5||w*y>0)continue
   let t=j-w/(w-y)
   console.log(r.id,f.toFixed(1),'to stop',r.lights.map(([s])=>(t-s).toFixed(1)),r.users.filter(v=>Math.abs(v.at-t)<9).map(v=>[v.serial,(v.at-t).toFixed(2)]))
  }
 }
}
`)

