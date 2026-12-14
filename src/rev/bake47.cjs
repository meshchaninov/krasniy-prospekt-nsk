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
// Reconstruct the same occupancy keys that the renderer uses, to float precision.
// Input is the world-space geometry exported by the emit47 QA pass.
const rows=require('./emit47.json')
const {fround:F,sqrt}=Math
function key(stamp){
 const fract=x=>F(x-floor(x))
 const a=[.1031,.1030,.0973].map(c=>fract(F(F(stamp)*F(c))))
 const b=a.map((x,i)=>F(x*F(a[(i+1)%3]+F(33.33))))
 const d=F(F(b[0]+b[1])+b[2]),v=a.map(x=>F(x+d))
 return [fract(F(F(v[0]+v[1])*v[2])),fract(F(F(v[0]+v[0])*v[1])),fract(F(F(v[1]+v[0])*v[0]))]
}
// First angular moment in the horizontal plane, total incoming energy and warm share.
const field=new Float32Array(area*L*4),stats={window:0,canopy:0,street:0}
function deposit(type,x,y,z,nx,nz,energy,tint,radius){
 stats[type]++
 const u=x/pitch+N/2-.5,v=z/pitch+N/2-.5
 const reach=radius/pitch,r2=radius*radius
 const step=type==='street'?6:type==='canopy'?2.3:2
 const lo=max(0,Math.ceil(u-reach)),hi=min(N-1,floor(u+reach))
 for(let j=max(0,Math.ceil(v-reach));j<=min(N-1,floor(v+reach));j++)for(let i=lo;i<=hi;i++){
   const dx=(i-u)*pitch,dz=(j-v)*pitch,h2=dx*dx+dz*dz,dot=nx*dx+nz*dz
   if(h2>=r2||(type!=='street'&&dot<=0))continue
   const k=i+j*N,h=sqrt(h2)
   // Test visibility once per column. Buildings occlude all samples below their projected roofs.
   let blocked=-1
   if(h>3.5){
    for(let t=2.1;t<h-.72;t+=1.18){
     const f=t/h,idx=round(u+(i-u)*f)+N*round(v+(j-v)*f),roof=high[idx]
     if(roof>.1)blocked=max(blocked,y+(roof-y)/f)
    }
   }
   for(let l=0;l<L;l++){
     const altitude=heights[l]
     if(altitude<max(blocked,high[k]-.32))continue
     const dy=altitude-y,d2=h2+dy*dy
     if(d2>=r2)continue
     const inv=1/sqrt(d2+.26),ramp=1-d2/r2
     let cosine=type==='street'?.46+.54*max(0,-dy*inv):dot*inv
     if(type==='canopy')cosine=(.4+.6*cosine)*(.45+.55*max(0,-dy*inv))
     const power=energy*cosine*ramp*ramp/(step*step+d2)
     const q=4*(k+area*l)
     field[q]-=power*dx*inv;field[q+1]-=power*dz*inv
     field[q+2]+=power;field[q+3]+=power*tint
   }
 }
}
for(const [x,y,z,nx,nz,w,h,stamp,id,green] of rows.emit47){
 if(y<4.01||!(id<12||id===27||id===28))continue
 const [red,occ]=key(stamp),office=id>=12
 const a=office?max(occ>.82?1:0,min(1,max(0,(green-.27)/.25))):+(occ>=.64)
 if(a<.001)continue
 const area=min(14,w*h)
 deposit('window',x+.36*nx,y,z+.36*nz,nx,nz,area*a*(office?.228:.30),office?.41-.34*red:.94-.79*red,24)
}
for(const [x,z,a,w,s,y,flux=1] of rows.doors47)deposit('canopy',x,y-.45,z,sin(a),cos(a),flux*(3.24+min(1.45,w)),.88,16)
for(const [x,z] of rows.roads47)deposit('street',x,11.94,z,0,0,21,.86,32)
// Two separable diffusion passes preserve large gradients while filling raster and contact seams.
let tmp=new Float32Array(field.length)
for(let off of [4,N*4]){
 for(let k=0;k<field.length;k++){
  let i=(k/off|0)%N
  tmp[k]=.56*field[k]+.22*(field[i?k-off:k]+field[i===N-1?k:k+off])
 }
 field.set(tmp)
}
const packed=Buffer.alloc(field.length)
for(let q=0;q<field.length;q+=4){
 const l=field[q+2],gain=min(1,sqrt(l/1.5))
 for(let t=0;t<2;t++)packed[q+t]=128+round(127*field[q+t]*gain/max(.0001,l))
 packed[q+2]=round(255*gain)
 packed[q+3]=round(255*min(1,sqrt(field[q+3]/1.5)))
}
for(let [x,z] of [[-137,18],[-141,15],[-134,-5],[49,81],[0,0]]){
 const k=4*(floor(N/2+x/pitch)+floor(N/2+z/pitch)*N)
 console.log(x,z,heights.map((_,l)=>+field[k+area*4*l+2].toFixed(3)))
}
const payload=zlib.gzipSync(packed,{level:8})
fs.writeFileSync('dist/night47.bin',payload)
console.log(stats,payload.length)
