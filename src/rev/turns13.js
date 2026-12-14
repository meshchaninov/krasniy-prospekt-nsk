// Use the blue channel below the repair range for oil patches and the
// green channel for swept tracks. No additional full-frame texture access.
const stain13=(x,z,a,w,h,d)=>{
 g.save();g.translate(x,z);g.rotate(a);g.scale(w,h)
 const f=g.createRadialGradient(.06,-.02,.12,0,0,1)
 f.addColorStop(0,'rgba(0,0,255,'+d+')');f.addColorStop(.57,'rgba(0,0,255,'+(d*.6)+')');f.addColorStop(1,'rgba(0,0,255,0)')
 g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore()
}
const apron13=edge([-128.11,-121.89],[-137.04,-180.16])
for(let j=0;j<13;++j){
 const u=j*4.34+1.91
 for(let side of [-1,1]){
  let track=[]
  const r=2.3+side*.814+.32*random()
  const turn=j%3===2?-1:1
  for(let i=0;i<=18;i++){
   let t=i*PI/36,v=apron13.p(u+turn*(2.42-r*cos(t))+random()*.067,1.57+r*sin(t))
   track.push([v.x,v.z])
  }
  stroke(track,.763,'#001600');stroke(track,.36,'#002a00')
 }
 let v=apron13.p(u+random()-.5,.38+random()*3.54)
 stain13(v.x,v.z,random()*2,.59+.65*random(),.47+random()*.52,.15)
 if(j%4===0)stain13(v.x+.11,v.z-.41,random(),.66,.61,.091)
}
for(let side of [-1,1]){
 const rut13=[]
 for(let i=0;i<30;i++){
   const q=apron13.p(i*1.96,4.53+side*.814+.54*sin(i*.28))
   rut13.push([q.x,q.z])
 }
 stroke(rut13,1.16,'#001700');stroke(rut13,.492,'#003000')
}
for(let [id,,points] of serviceWays9){
 pathLines(points,({len,p,a})=>{
   if(len<10)return
   for(let u=random()*6+2;u<len;u+=random()*11+5.2){
    let v=p(u,(random()-.5)*2.55)
    stain13(v.x,v.z,-a+random()-.5,.66+1.05*random(),.28+random()*.58,.108+.11*random())
   }
 })
}
for(let [x,z] of access13){
 stain13(x,z,0,1.21,1.13,.188)
}
for(let i=0;i<6;i++){
 const q=apron13.p(6.17+i*9.13,.72+random()*4.7)
 g.save();g.translate(q.x,q.z);g.rotate(-apron13.a+.11*random())
 const w=1.21*random()+.696,h=.38+random()*.97
 outline([[-w,-h],[w,-h],[w*.98,h],[-.79*w,h],[-w,.56*h]],'#0000d2')
 g.restore()
}
