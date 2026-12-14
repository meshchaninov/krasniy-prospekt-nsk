// Rank the apparent area of the glazed façades. Merge coplanar strips and
// keep the last two selected planes while they remain visible.
const streetMirror=(()=>{
 const faces=[],wings=new Map(),reflectors=new WeakMap(),front=V(),eyeDir=V()
 const reflected=new T.PerspectiveCamera(),point=V(),plane=new T.Plane(),q4=new T.Vector4(),clip=new T.Vector4()
 const R={historyMatrix:{value:new T.Matrix4()},lastFrame:{value:null},useHistory:{value:0},skySheet:{value:sky},clockSheet:time}
 let ready=false,serial=0
 const cache=['pane','east'].map(tag=>{
   const target=new T.WebGLRenderTarget(2,2,{type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
   const matrix=new T.Matrix4(),normal=new T.Vector4(),tex={value:null},weight={value:0}
   Object.assign(R,{[tag+'Matrix']:{value:matrix},[tag+'Tex']:tex,[tag+'Normal']:{value:normal},[tag+'Weight']:weight})
   return {matrix,normal,tex,weight,target,dir:V(),eye:V(),last:-5,face:null}
 })
 function register(p,a,width,height=3){
   const n=V(sin(a),0,cos(a));if(p.y>4.8)return
   faces.push({p,a,n,r:width*.5,h:height*.5,d:p.dot(n)})
 }
 function lift(p,a,width,height){
   const n=V(sin(a),0,cos(a)),d=n.dot(p),key=Math.round(a*500)+'/'+Math.round(d*3)
   let w=wings.get(key)
   if(!w){w={a,n,d,p:V(),left:1e4,right:-1e4,top:0,base:1e4,area:0,elevated:true};wings.set(key,w);faces.push(w)}
   const u=p.x*n.z-p.z*n.x
   w.left=min(w.left,u-width*.5);w.right=max(w.right,u+width*.5)
   w.base=min(w.base,p.y-height*.5);w.top=max(w.top,p.y+height*.5)
   w.r=(w.right-w.left)*.5;w.h=(w.top-w.base)*.5;w.area+=width*height
   w.p.set(n.x*d+n.z*(w.left+w.r),w.base+w.h,n.z*d-n.x*(w.left+w.r))
 }
 const same=(f,g)=>f&&g&&abs(f.d-g.d)<.55&&f.n.dot(g.n)>.9999
 function pick(){
   let choice=null,next=null
   cam.getWorldDirection(front)
   for(const f of faces){
     const {p,n,r,h,d,elevated}=f
     const side=cam.position.dot(n)-d
     if(side<=.095||side>(elevated?85:27)||elevated&&f.area<47)continue
     const dx=p.x-cam.position.x,dz=p.z-cam.position.z,dy=p.y-cam.position.y
     const dist2=dx*dx+dz*dz+dy*dy
     if(dist2>((elevated?87:29)+r)**2)continue
     const len=sqrt(dist2),facing=-front.dot(n),angle=(front.x*dx+front.z*dz+front.y*dy)/len
     if(angle<.48-min(.72,(r+.47*h)/len)||facing<-.13)continue
     let score=(.19+clamp(angle,0,1)**3)*(.49+max(0,facing)*.61)*min(1.5,(elevated?min(r*h,f.area*.48):r*h)/(2+.145*dist2))
     if(elevated)score*=.54*(1-T.MathUtils.smoothstep(len,46,87))
     else score*=1-T.MathUtils.smoothstep(len,19,29)
     if(cache.some(c=>same(c.face,f)))score*=1.19
     if(score<.031)continue
     f.score=score
     if(!choice||score>choice.score){
       if(!same(f,choice))next=choice
       choice=f
     }else if(!same(f,choice)&&(!next||score>next.score))next=f
   }
   if(!choice)return [null,null]
   if(opts.quality!==2||!next||next.score<.083)return [choice,null]
   return same(cache[1].face,choice)||same(cache[0].face,next)?[next,choice]:[choice,next]
 }
 function history(valid,texture,matrix){
   ready=valid;R.lastFrame.value=valid?texture:null
   if(valid)R.historyMatrix.value.copy(matrix)
 }
 function render(){
   serial++
   R.useHistory.value=0
   for(const c of cache){c.tex.value=null;c.weight.value=0}
   if(!opts.localGlass||!opts.quality||relief>0)return
   const picks=pick()
   for(let i=0;i<2;i++){
     const f=picks[i],c=cache[i]
     if(!f){c.face=null;continue}
     const ratio=opts.quality===2?.68:.425
     const width=Math.ceil(w*ratio),height=Math.ceil(h*ratio)
     // Reproject the other wing through its own unchanged view/projection.
     // On a cut or wide turn repopulate both, avoiding any uninitialized samples.
     const update=!same(f,c.face)||serial-c.last>=2||!picks[1]||i===serial%2||
       c.dir.dot(front)<.9981||c.eye.distanceToSquared(cam.position)>.06||
       width!==c.target.width||height!==c.target.height
     if(!update)continue
     const {p,n,d,a}=f,gap=cam.position.dot(n)-d
     c.face=null
     reflected.copy(cam,false)
     reflected.position.copy(cam.position).addScaledVector(n,-2*gap)
     reflected.rotation.set(cam.rotation.x,2*a+PI-cam.rotation.y,-cam.rotation.z,'YXZ')
     reflected.updateMatrixWorld();reflected.updateProjectionMatrix()
     plane.setFromNormalAndCoplanarPoint(n,point.copy(p).addScaledVector(n,f.elevated?.115:.06))
     plane.applyMatrix4(reflected.matrixWorldInverse)
     clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
     const m=reflected.projectionMatrix.elements
     q4.set((Math.sign(clip.x)+m[8])/m[0],(Math.sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14])
     const scale=clip.dot(q4)
     if(scale<=.02)continue
     clip.multiplyScalar(2/scale)
     m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w
     reflected.projectionMatrixInverse.copy(reflected.projectionMatrix).invert()
     c.matrix.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse)
     c.normal.set(n.x,n.y,n.z,-d)
     const coverage=opts.quality===2?4:0
     if(c.target.samples!==coverage){c.target.dispose();c.target.samples=coverage}
     c.target.setSize(width,height)
     renderer.setRenderTarget(c.target);renderer.render(scene,reflected)
     c.last=serial;c.dir.copy(front);c.eye.copy(cam.position);c.face=f
   }
   for(let c of cache)if(c.face){
     c.weight.value=T.MathUtils.smoothstep(c.face.score,.031,.155)
     c.tex.value=c.target.texture
   }
 }

