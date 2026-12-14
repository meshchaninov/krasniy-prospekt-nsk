const aisles9=[]
for(let [id,surface,points] of serviceWays9){
 let width=id==='112785810'?5.8:id==='1580762350'?3.71:id==='66985226'?4.1:3.68+.95*((Number(id)*.63841)%1)
 pathLines(points,e=>aisles9.push({...e,id,width}))
}
function clearance9(x,z){
 let d=999
 for(let {p,len,a,width} of aisles9){
  let o=p(0,0),u=x-o.x,v=z-o.z
  if(abs(u)>len+7||abs(v)>len+7)continue
  let h=clamp(u*cos(a)-v*sin(a),0,len)
  d=min(d,hypot(u-h*cos(a),v+h*sin(a))-width*.5)
 }
 return d
}
// Push inferred tree positions away from the mapped wheel paths.
// Leave continuous planted borders, roadways and confirmed planted pits intact.
function movePit9(x,z,h,pit){
 if(max(abs(x),abs(z))>241||hypot(x,z)<96)return [x,z]
 const margin=pit?1.18:.88
 let best=clearance9(x,z)
 if(best>=margin)return [x,z]
 let answer=[x,z]
 for(let r=.4;r<=6.5;r+=.44){
  for(let i=0;i<24;i++){
   let a=PI*i/12,u=x+r*sin(a),v=z+r*cos(a),gap=clearance9(u,v)
   if(gap<=best||gap<margin*.69)continue
   if(data.parking.some(p=>inside(u,v,p)))continue
   if(trees.some(t=>hypot(t.x-u,t.z-v)<3.93))continue
   if(solids.some(([x,z,c,s,w,d])=>abs((x-u)*c+(z-v)*s)<w+1.47&&abs((z-v)*c-(x-u)*s)<d+1.47))continue
   let ok=true
   for(let sample=0;sample<10;sample++){
    const px=u+1.88*cos(sample*PI*.2),pz=v+1.88*sin(sample*PI*.2)
    if(!walks.some(p=>inside(px,pz,p))||data.buildings.some(b=>inside(px,pz,b.p))){ok=false;break}
   }
   if(!ok)continue
   answer=[u,v];best=gap
   if(best>=margin)return answer
  }
 }
 return answer
}
