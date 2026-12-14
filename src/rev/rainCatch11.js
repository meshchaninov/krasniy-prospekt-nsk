 // Existing blue channel holds mineral deposits. Green holds runoff.
 // Trace shallow washes along kerbs and toward the building downpipes.
 {
  let state11=817299
  const draw11=(a,b)=>a+(b-a)*((state11=Math.imul(state11,1664525)+1013904223>>>0)/4294967296)
  const sediment11=g.createRadialGradient(0,0,0,0,0,1)
  sediment11.addColorStop(0,'#0000fb');sediment11.addColorStop(.56,'#000099');sediment11.addColorStop(1,'#000000')
  function stain11(pt,a,width,height,amount,rain=false){
   if(max(abs(pt.x),abs(pt.z))>229)return
   g.save();g.translate(pt.x,pt.z);g.rotate(a);g.scale(width,height)
   g.globalAlpha=amount;g.fillStyle=rain?fall:sediment11
   g.fillRect(-1,-1,2,2);g.restore()
  }
  for(let poly of walks){
   g.save()
   g.beginPath();for(let [x,z] of poly)g.lineTo(x,z)
   g.strokeStyle='#0000cc';g.globalAlpha=1;g.lineWidth=.412;g.stroke()
   g.strokeStyle='#000048';g.lineWidth=.833;g.stroke()
   g.restore()
   pathLines(poly,({p,a,len})=>{
    if(len<2.1)return
    let q=p(len*.5,.29),side=inside(q.x,q.z,poly)?1:-1
    for(let u=draw11(.4,3);u<len;u+=draw11(2.31,6.27)){
     let length=draw11(1.11,4.2)
     stain11(p(u,side*.19),-a,length,draw11(.25,.64),draw11(.39,.86))
     if(draw11(0,1)<.52){
      let k=draw11(-.83,.83)
      stain11(p(u+k*.4,side*.68),-a-side*k,draw11(.49,1.46),draw11(.29,.66),draw11(.21,.41),true)
     }
    }
   })
  }
  for(let {p:perimeter} of data.buildings)pathLines(perimeter,({p,a,len})=>{
   if(len<6.)return
   let q=p(len*.5,.23),side=inside(q.x,q.z,perimeter)?-1:1
   for(let u=draw11(.41,2.3);u<len;u+=draw11(9.92,19.14)){
    let reach=draw11(1.4,3.63),tilt=draw11(-.59,.59)
    const at=t=>p(u+tilt*t,side*(.33+t*reach))
    const start=at(0)
    if(max(abs(start.x),abs(start.z))>230)continue
    stain11(start,-a,1.17,.63,.55)
    for(let t=.07;t<.98;t+=.19){
     stain11(at(t),-a+PI*.5-side*tilt/reach,.61,.196+.214*t,.32,true)
    }
    stain11(at(.94),-a+tilt,draw11(.79,1.7),.69,.48,true)
    stain11(at(1.03),-a+tilt,draw11(.61,1.2),.72,.39)
   }
  })
 }
