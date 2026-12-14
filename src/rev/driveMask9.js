// Keep the court passages on the raised surface so they do not float above a step.
// The footprint follows the mapped centrelines. Widths and repairs are estimated.
const serviceLayer9={value:null}
function yardSurface9(){
 let rng=84844
 const random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
 const texture=textureCanvas(2048,2048,(g,w)=>{
  g.fillStyle='black';g.fillRect(0,0,w,w)
  g.translate(w/2,w/2);g.scale(w/512,w/512)
  g.lineJoin='round';g.lineCap='round'
  const stroke=(p,width,ink)=>{
   g.beginPath()
   for(let [x,z] of p)g.lineTo(x,z)
   g.lineWidth=width;g.strokeStyle=ink;g.stroke()
  }
  const outline=(p,col)=>{
   g.beginPath();for(let [x,z] of p)g.lineTo(x,z);g.closePath()
   g.fillStyle=col;g.fill()
  }
  for(const n of [6,7,8,9,10,11,12])outline(data.parking[n],'#ff0000')
  for(let [id,paved,p] of serviceWays9){
   const width=id==='112785810'?5.8:id==='1580762350'?3.71:id==='66985226'?4.1:3.68+.95*random()
   stroke(p,width,'#ff0000')
  }
  // Estimated hardstanding at entrances, carried back to the closest mapped drive.
  outline([[-137.36,-180.66],[-128.39,-182.03],[-119.1,-120.8],[-128.12,-119.27]],'#ff0000')
  stroke([[-124.1,-127.8],[-121.2,-108.1],[-121.7,-94.3]],4.43,'#ff0000')
  stroke([[106.5,82.3],[117.4,70.94],[127.7,39.9]],3.83,'#ff0000')
  stroke([[-140.6,-99],[-138.27,-107.44]],3.84,'#ff0000')
  stroke([[-141,-99],[-158,-104.3],[-168,-107.41]],4.3,'#ff0000')
  for(let j=0;j<2;j++){
   const d=3.24*j
   stroke([[-135.78+d,-179.1],[-126.87+d,-119.4]],.28,'#d20000')
  }
  // Set a fine low spot along each tyre track. Displace repairs off the axis.
  g.globalCompositeOperation='lighter'
  for(let [id,paved,p] of serviceWays9){
   pathLines(p,({p,len})=>{
    for(let side of [-1,1]){
     const route=[]
     for(let i=.14;i<len-.09;i+=2.06){
      const v=p(i,side*.822+.07*sin(i*.53)+.041*random())
      route.push([v.x,v.z])
     }
     stroke(route,.77,'#004800');stroke(route,.372,'#006900')
    }
    for(let i=2.25+random()*4;i<len-1;i+=3+random()*14){
     const pos=p(i,random()*2.41-1.205)
     const angle=atan2(p(1,0).z-p(0,0).z,p(1,0).x-p(0,0).x)
     g.save();g.translate(pos.x,pos.z);g.rotate(angle+.26*random()-.13)
     const x=.42+random()*1.64,y=.36+random()*.61
     outline([[-x,-y],[x*.97,-y*.97],[x,y*.94],[-x*.94,y]],'#0000d5')
     g.restore()
    }
   })
  }
  // Existing doors have stone thresholds and the garden courts retain footpaths.
  g.globalCompositeOperation='source-over'
  for(let {p} of data.buildings)stroke(p,2.13,'black')
  for(const [x,z,dx,dz,u,v] of solids){
   if(u>1.8||v>1.8||u+v<.24||hypot(x,z)<112)continue
   g.save();g.translate(x,z);g.rotate(atan2(dz,dx))
   g.fillStyle='black';g.fillRect(-u-.36,-v-.36,2*u+.72,2*v+.72);g.restore()
  }
 })
 texture.colorSpace=T.NoColorSpace;texture.flipY=false;texture.anisotropy=4
 serviceLayer9.value=texture
}
