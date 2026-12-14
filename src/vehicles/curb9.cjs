// Check the actual revised sidewalk outline against the moving fleet.
process.chdir(__dirname)
const prefix=require('fs').readFileSync('verify.cjs','utf8').split("console.log('N'")[0]
eval(prefix+`
const active=fs.readFileSync('../rev/dist/main.js','utf8')
const nw=JSON.parse(active.split('const walks=')[1].split('\\n]\\n')[0]+'\\n]')[4]
let hist={},hits=0,count=0,lowest=1e5
for(let path of routes){
 for(let j=0;j<path.L;j+=.25){
   const {x,z,s,c}=path.pose(j)
   if(x>0||x<-95||z>=-90||z<-318)continue
   const half=[4,5,10].includes(path.id)?1.54:1.28
   for(const q of [-half,0,half]){
    let a=x+c*q,b=z-s*q
    if(inside(a,b,nw))hits++
    count++
    for(let k=1;k<nw.length;k++){
     const [u,v]=nw[k-1],[m,n]=nw[k]
     if(v===n||b<min(n,v)||b>max(n,v))continue
     const edge=u+(m-u)*(b-v)/(n-v)
     lowest=min(lowest,a-edge)
     const d=Math.floor(b/10)*10
     hist[d]=min(hist[d]??100,a-edge)
    }
   }
 }
}
console.log({count,hits,lowest})
console.log(Object.entries(hist).map(([z,k])=>z+' '+k.toFixed(2)).join(', '))
if(hits>0)process.exitCode=1
`)

