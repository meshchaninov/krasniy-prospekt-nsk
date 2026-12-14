const parked=[]
for(let [A,B,D] of [[[-45,71.3],[-16,84.3],-1],[[-75,-49.7],[-44,-74.7],1],[[15,-84.2],[52,-68.3],1],[[-80.65,-29],[-79.8,25.8],-1],[[-28,-150],[-21.1,-106],-1]]){
 const {p,len,b,a}=edge(A,B)
 let count=floor(len/2.87),span=len/count
 for(let i=0;i<=count;i++){
  let u=i*span
  b(u,.012,D*2.82,.083,.012,5.26,0xf2efe7,paint)
  if(i<count&&rnd()>.176){
   let v=p(u+span*.5+range(-.056,.056),D*range(2.71,2.9))
   parked.push([v.x,v.z,a+(rnd()<.42?PI:0)+range(-.023,.023)])
  }
 }
}

// Extra rows within two mapped off-street parking polygons.
{
 const save=seed
 for(let [id,A,B,direction] of [[6,[138.4,-145.7],[196.86,-184.17],1],[6,[159.5,-138.3],[207.93,-171.4],-1],[6,[111.1,-111.16],[143.8,-133.21],1],[7,[-205.8,103.3],[-195.03,96.22],1]]){
  const {p,len,b,a}=edge(A,B)
  let count=floor(len/2.83),span=len/count
  for(let i=0;i<=count;i++){
   const u=i*span
   let at=p(u,2.73*direction)
   if(inside(at.x,at.z,data.parking[id]))b(u,.191,2.73*direction,.083,.008,5.2,0xc8c3a9,paint,1)
   if(i<count&&rnd()>.31){
    let pt=p(u+.5*span,direction*range(2.65,2.95))
    parked.push([pt.x,pt.z,a+(rnd()<.39?PI:0)+range(-.021,.021),id])
   }
  }
 }
 seed=save
}
