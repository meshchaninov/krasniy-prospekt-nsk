{
 sub(' const entries45=[],letters46=[]',read('portable60.js')+'\n const entries45=[],letters46=[]')
 sub('const P=[],I=[],RGB=[],{p,b}=e\n let state=5461','const P=[],I=[],RGB=[],{p}=e,{b,bar,finish}=portable60(e)\n let state=5461')
 sub('e.block(u,4.31,width+.034,.926)','e.block(u,4.31,width+.034,.926);floors60.add(solids.at(-1))')
 sub('mesh(g,cloth,o.x,0,o.z,scene,true)','mesh(g,cloth,o.x,0,o.z,market60,true);finish()')
 sub('for(let [x,z,c,s,w,d] of solids){\n if(abs(w-.5175)',`for(const obstacle of solids){
 const [x,z,c,s,w,d]=obstacle
 if(floors60.has(obstacle)){
   const mask=mesh(pl,shadow,x,.177,z,market60,false)
   mask.scale.set(.61+3.29*w,.61+3.28*d,1)
   mask.quaternion.copy(floorRot(atan2(-s,c)))
   continue
 }
 if(abs(w-.5175)`)
 sub('for(let s of solids)border(...s.slice(0,6))','for(let s of solids)if(!floors60.has(s))border(...s.slice(0,6))')
 sub('for(let [a,b,c,s,w,d] of solids){\n if(abs((X-a)',`for(const o of solids){
 if(!market60.visible&&floors60.has(o))continue
 const [a,b,c,s,w,d]=o
 if(abs((X-a)`)
 sub("add(model,[[x,z]],0,0,angle+turn,'vendor')","add(model,[[x,z]],0,0,angle+turn,'vendor');vendors60.push(citizens.at(-1))")
 sub(' for(const h of c.edges){\n  const x=m.x-h[0]',` for(const h of c.edges){
   if(!market60.visible&&floors60.has(h))continue
   const x=m.x-h[0]`)
 sub('for(const o of c.edges)gap=min(gap,fieldGap(o,x,z))','for(const o of c.edges)if(market60.visible||!floors60.has(o))gap=min(gap,fieldGap(o,x,z))')
 sub(' updateLocomotion(t)\n shoeMarks.count=0;', ' trade60(citizens)\n updateLocomotion(t)\n shoeMarks.count=0;')
 sub(' minute40=m\n tune60(m)',' minute40=m\n tune60(m)\n trade60(walkerBounds10)')
 // Replace the cup-shaped dummy items in the second optician.
 swap('    for(let l=0;l<=1;l++){\n       const a=r+', '     }\n   }\n }\n if(i===2){',`    const y=1.01+k*.263
    for(let l=0;l<=1;l++){
       const a=r+(l-.5)*.159
       const tone=[0x273c45,0x85452a,0x263738,0x462d31,0x433e36][(k+3*l)%5]
       if(k%2===0){
         small(a,y+.03,z-.378,.144,.028,.076,tone)
         object(lampGlobe,a,y+.052,z-.378,.072,.021,.036,tone)
       }else{
         const D=z-.362
         small(a,y+.031,D,.097,.031,.089,0xccc3a8)
         for(let t of [-1,1]){
           let h=a+t*.025
           small(h,y+.108,D,.044,.133,.052,l===0?0x9fc4c7:0xe6d8c9)
           small(h,y+.137,D+.029,.044,.041,.008,tone)
           small(h,y+.082,D+.029,.027,.008,.007,0x4e544c)
         }
       }`)
}
