// Offline visibility and low-frequency radiance volume derived from the same OSM footprints.
// One texel every 1.5 metres, six vertical samples. Run from any directory with Node.
const fs=require('fs'),zlib=require('zlib')
process.chdir(__dirname)
const city=require('./dist/map.json'),far=require('./dist/district.json')
const N=416,area=N*N,pitch=1.5,heights=[.7,3,7,13,21,31],L=heights.length
const high=new Float32Array(area),occluder=new Float32Array(area)
const {min,max,floor,hypot,cos,sin,PI,round,abs}=Math
function raster(pts,height){
 const v=pts.map(([x,z])=>[x/pitch+N/2,z/pitch+N/2])
 for(let row=max(0,floor(min(...v.map(p=>p[1]))));row<min(N,max(...v.map(p=>p[1])));row++){
   let cut=[],y=row+.5
   for(let i=0;i<v.length;i++){
    let [x1,y1]=v[i],[x2,y2]=v[(i+1)%v.length]
    if((y1>y)!=(y2>y))cut.push(x1+(x2-x1)*(y-y1)/(y2-y1))
   }
   cut.sort((a,b)=>a-b)
   for(let j=1;j<cut.length;j+=2)for(let x=max(0,round(cut[j-1]));x<min(N,round(cut[j]));x++)high[row*N+x]=max(high[row*N+x],height)
 }
}
for(let [i,b] of city.buildings.entries()){
 if(i===1||i===11)continue
 const step=i===15?5.09:[4,5,7].includes(i)?3.39:[8,12,13,15,17,23,44,45,50,55,61,65].includes(i)?3.59:3.025
 raster(b.p,4.65+step*((+b.levels||({38:3,61:12,65:4,66:9})[i]||1)-1))
}
for(let b of far.blocks)raster(b.p,(+b.levels||(/apartments|residential|office/.test(b.type)?6:2))*3.09+1)
// Height of the solar shadow front, tracing west to east across each map row.
for(let y=0;y<N;y++)for(let x=0;x<N;x++){
 let k=x+y*N,m=0
 for(let t=1;t<=min(204,x);t++){
   let z=y-round(t*.197/.976)
   if(z<0)break
   m=max(m,high[x-t+z*N]-t*pitch*.0933/.976)
 }
 occluder[k]=m
}
const directions=40
const paths=Array.from({length:directions},(_,i)=>{
 const a=(i+.5)*2*PI/directions,dx=cos(a),dz=sin(a)
 let steps=[]
 for(let d=1;d<=102;d+=max(1,d*.127)){
   let u=round(dx*d),v=round(dz*d),metres=hypot(u,v)*pitch
   steps.push({u,v,delta:u+v*N,r:1/metres,attenuation:1/(1+metres*.016)})
 }
 return {dx,dz,sun:max(0,.976*dx+.197*dz),steps}
})
let field=new Float32Array(area*L*4),other=field.slice()
let peaks=new Float32Array(L),wall=new Float32Array(L)
for(let z=0;z<N;z++)for(let x=0;x<N;x++){
 let k=x+z*N
 for(let ray of paths){
  peaks.fill(0);wall.fill(0)
  for(let s of ray.steps){
   if(x+s.u<0||x+s.u>=N||z+s.v<0||z+s.v>=N)break
   let p=k+s.delta,roof=high[p];if(roof<.8)continue
   for(let j=0;j<L;j++){
    const y=heights[j],slope=(roof-y)*s.r
    if(slope<=peaks[j])continue
    const h=slope*slope/(1+slope*slope),v=peaks[j]**2/(1+peaks[j]**2)
    const shade=max(peaks[j],(occluder[p]-y)*s.r)
    const lit=max(0,h-shade*shade/(1+shade*shade))
    wall[j]+=ray.sun*lit*s.attenuation+.045*(h-v)
    peaks[j]=slope
    if(slope>8&&j===L-1)break
   }
   if(peaks[L-1]>8)break
  }
  for(let j=0;j<L;j++){
    let t=4*(k+area*j),f=peaks[j]**2/(1+peaks[j]**2)
    field[t]-=f*ray.dx/directions;field[t+1]-=f*ray.dz/directions
    field[t+2]+=f/directions;field[t+3]+=wall[j]/directions
  }
 }
 if(high[k]<1&&occluder[k]<.8)field[k*4+3]+=.038
}
// Broad secondary diffusion from adjacent samples. Keep the primary directional term sharper.
for(let j=0;j<10;j++){
 const offset=j%2?4:4*N
 for(let i=0;i<field.length;i++){
  let c=i%4
  if(c!==3&&j>=4){other[i]=field[i];continue}
  const k=(i>>2),a=(j%2?k:k/N|0)%N
  other[i]=(a===0||a===N-1)?field[i]:(field[i]*2+field[i-offset]+field[i+offset])*.25
 }
 ;[field,other]=[other,field]
}
const data=Buffer.alloc(field.length)
for(let i=0;i<field.length;i++){
 const channel=i%4,v=field[i]
 data[i]=round(255*min(1,max(0,channel<2?v*1.36+.5:channel===2?v:v*3.21)))
}
const raw=zlib.gzipSync(data,{level:8})
fs.writeFileSync('dist/irradiance.bin',raw)
console.log('Baked light volume',raw.length)
