// Trace a path from each irradiance probe to the nearest opaque facade,
// then test visibility toward the sun. Integrate vertical bands analytically.
// Units are metres. Both sets of footprints use the production XZ basis.
'use strict'
const fs=require('node:fs'),z=require('node:zlib'),assert=require('node:assert/strict')
process.chdir(__dirname)
const {sin,cos,PI,min,max,abs,floor,hypot,atan2}=Math
const city=require('./dist/map.json'),far=require('./dist/district.json')
const n=192,spacing=2.5,N=88,h=10,grid=Array.from({length:N*N},()=>[]),faces=[]
const points=[.85,5.5,14,29],times=[395,535,675,815,955,1095,1235]
const sun=times.map(m=>{
 let lat=55.06*PI/180,decl=10.75*PI/180,ha=(m-815)*PI/720
 const y=sin(lat)*sin(decl)+cos(lat)*cos(decl)*cos(ha)
 const x=-sin(ha)*cos(decl),z=sin(lat)*cos(decl)*cos(ha)-cos(lat)*sin(decl),l=hypot(x,z)
 return [x/l,z/l,max(.004,y)/l,l]
})
const cell=x=>floor(x/h+N/2)
function solid(p,height,hex){
 const rgb=[16,8,0].map(s=>.54*(((hex>>s)&255)/255)**2.2)
 for(let i=0;i<p.length;i++){
  let [x,y]=p[i],[a,b]=p[(i+1)%p.length]
  const u=a-x,v=b-y,L=hypot(u,v)
  if(L<.02)continue
  const f={x,y,u,v,height,nx:-v/L,ny:u/L,rgb,tag:0}
  faces.push(f)
  for(let j=max(0,cell(min(y,b)));j<=min(N-1,cell(max(y,b)));j++)
   for(let k=max(0,cell(min(x,a)));k<=min(N-1,cell(max(x,a)));k++)grid[k+N*j].push(f)
 }
}
city.buildings.forEach((b,i)=>{
 if(i===1||i===11||abs(b.p.reduce((a,[x,y],j,p)=>a+(j?y*p[j-1][0]-x*p[j-1][1]:0),0))<75)return
 let floorH=[4,5,7].includes(i)?3.39:i===15?5.09:[8,12,13,17,23,44,45,50,55,61,65].includes(i)?3.59:3.01
 let elev=4.64+floorH*((+b.levels||({38:3,61:12,65:4,66:9})[i]||1)-1)
 solid(b.p,elev,({4:0xe2d9c6,5:0xd6d4ce,6:0xc1b5a1,7:0xdad5c7,8:0x957666,12:0xbcafa6,13:0xb9b9b0,15:0x966356,17:0xe3ccc2})[i]||0xcec4b3)
})
far.blocks.forEach(b=>solid(b.p,(+b.levels||(/apartments|residential|office/.test(b.type)?6:2))*3.09+1,0xbfbcb3))
let tag=0,hit,t,rays=0,shadows=0,hits=0
function trace(x,y,dx,dy,slope,roof){
 let i=cell(x),j=cell(y),a=dx>0?1:-1,b=dy>0?1:-1
 let sx=h/abs(dx),sy=h/abs(dy)
 let tx=dx===0?Infinity:((i-N/2+(a>0?1:0))*h-x)/dx
 let ty=dy===0?Infinity:((j-N/2+(b>0?1:0))*h-y)/dy
 tag++;hit=null;t=112
 let cutoff=0
 while(i>=0&&i<N&&j>=0&&j<N){
   const cells=grid[j*N+i]
   for(let k=0;k<cells.length;k++){
    const f=cells[k];if(f.tag===tag)continue;f.tag=tag
    const det=dx*f.v-dy*f.u
    if(abs(det)<1e-8)continue
    const ux=f.x-x,uy=f.y-y,d=(ux*f.v-uy*f.u)/det
    if(d<=.01||d>=t)continue
    const s=(ux*dy-uy*dx)/det
    if(s<0||s>1)continue
    if(roof){
     cutoff=max(cutoff,f.height-d*slope)
     if(cutoff>=roof)return roof
    }else{hit=f;t=d}
   }
   if(min(tx,ty)>=t||roof&&min(tx,ty)*slope>85)break
   if(tx<ty){tx+=sx;i+=a}else{ty+=sy;j+=b}
 }
 return cutoff
}
const result=Buffer.alloc(n*n*points.length*times.length*4)
const count=48,axes=Array.from({length:count},(_,i)=>[cos(2*PI*(i+.5)/count),sin(2*PI*(i+.5)/count)])
const avg=new Float64Array(4*points.length*times.length),band=new Float64Array(points.length)
for(let j=0;j<n;j++)for(let i=0;i<n;i++){
 const x=(i+.5-n/2)*spacing,y=(j+.5-n/2)*spacing
 avg.fill(0)
 for(let k=0;k<count;k++){
  let [dx,dy]=axes[k]
  trace(x,y,dx,dy,0,0);rays++
  if(!hit)continue
  const wall=hit,d=t
  hits++
  const side=(dx*wall.nx+dy*wall.ny)>0?-1:1
  const px=x+dx*d+wall.nx*side*.04,py=y+dy*d+wall.ny*side*.04
  const fade=max(0,1-d/112)
  for(let p=0;p<points.length;p++)band[p]=atan2(max(0,wall.height-points[p]),max(1.25,d))
  for(let a=0;a<sun.length;a++){
   const [sx,sy,slope,horiz]=sun[a]
   const cosI=max(0,side*(sx*wall.nx+sy*wall.ny))*horiz
   let cover=wall.height
   if(cosI>.001){shadows++;cover=trace(px,py,sx,sy,slope,wall.height)}
   for(let p=0;p<points.length;p++){
     const off=(a*4+p)*4,angular=band[p]
     if(!angular)continue
     const lit=max(0,angular-atan2(max(0,cover-points[p]),max(1.25,d)))
     const radiance=(lit*cosI+.08*angular)*fade
     for(let c=0;c<3;c++)avg[off+c]+=radiance*wall.rgb[c]
     avg[off+3]+=angular*fade
   }
  }
 }
 for(let q=0;q<avg.length;q++){
  let u=avg[q]/count*(q%4===3?.64:3.4)
  result[4*(j*n+i)+q%4+n*n*4*floor(q/4)]=min(255,Math.round(255*Math.sqrt(u)))
 }
}
assert(hits>rays*.26&&shadows>hits)
fs.writeFileSync('dist/transport52.bin',z.gzipSync(result,{level:8}))
console.log({faces:faces.length,rays,hits,shadows,bytes:result.length})

