process.chdir(__dirname)
const file=require('fs').readFileSync('verify.cjs','utf8')
eval(file.split("console.log('N'")[0]+`
for(let r of routes){
 let pts=[],tight=[],minR=100,k
 for(let j=1;j<r.L-3;j++){
 let a=r.pose(j),b=r.pose(j+1),rad=1/(hypot(a.s-b.s,a.c-b.c)+1e-4)
 if(rad<minR){minR=rad;k=[j,a.x.toFixed(1),a.z.toFixed(1)]}
 if(rad<8&&(tight.length===0||j-tight.at(-1)[0]>3))tight.push([j,a.x.toFixed(1),a.z.toFixed(1),rad.toFixed(1)])
 if(j%10===0&&hypot(a.x,a.z)<99)pts.push(j+'@'+round(a.x)+','+round(a.z))
 }
 console.log(r.id,minR.toFixed(1),k,JSON.stringify(tight))
 if(r.id>2)console.log(pts.join(' '))
}
function round(a){return Math.round(a)}
`)

