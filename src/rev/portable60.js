// The freestanding tables are seasonal dressing. All opaque parts are
// children of a single visibility root, including the contact masks.
const market60=new T.Group(),floors60=new Set(),vendors60=[]
market60.name='Уличные прилавки'
scene.add(market60)
function trade60(people){
 const was=market60.visible
 let show=minute40>=490&&minute40<1200
 if(show&&!was){
   // Never assemble on top of a player who has moved into the footprint
   // after closing, including when pausing or reversing the time slider.
   for(const [x,z,c,s,w,d] of floors60){
     function busy(X,Z){
       const u=(X-x)*c+(Z-z)*s,v=(Z-z)*c-(X-x)*s
       return abs(u)<w+.47&&v<d+.47&&v> -1.57
     }
     if(busy(cam.position.x,cam.position.z)||people.some(c=>c.mode!=='vendor'&&!c.motion.hidden&&busy(c.motion.x,c.motion.z))){show=false;break}
   }
 }
 if(was!==show){
   market60.visible=show
   dirty21=true
 }
 for(const v of vendors60)v.motion.hidden=!show
}
function portable60(e){
 const sets=new Map(),m=new T.Object3D()
 function put(g,material,tint,loc,scale,rot){
   const key=g.id+'/'+material.id
   if(!sets.has(key))sets.set(key,[g,material,[]])
   m.position.copy(loc);m.scale.set(...scale);m.quaternion.copy(rot)
   m.updateMatrix()
   sets.get(key)[2].push([m.matrix.clone(),C(tint)])
 }
 const turn=new T.Quaternion().setFromAxisAngle(up,e.a)
 function b(x,y,z,W,H,D,tint,material=mat){
    put(unit,material,tint,e.p(x,z,y),[W,H,D],turn)
 }
 function bar(a,b,r,tint,material=metal){
    const axis=b.clone().sub(a)
    put(rod,material,tint,b.clone().lerp(a,.5),[r,axis.length(),r],new T.Quaternion().setFromUnitVectors(up,axis.normalize()))
 }
 function finish(){
   for(const [g,mat,items] of sets.values()){
     const o=new T.InstancedMesh(g,mat,items.length)
     items.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c)})
     o.computeBoundingSphere();o.castShadow=true;o.receiveShadow=true;market60.add(o)
   }
 }
 return {b,bar,finish}
}
