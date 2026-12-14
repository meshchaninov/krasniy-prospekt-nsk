// Nearby people have up to two weighted joints per vertex. Save each
// joint's previous clip transform. The accessory meshes and
// distant actors still use the depth-limited camera reprojection.
const strideHistory14=(()=>{
 const target=new T.WebGLRenderTarget(1,1,{type,depthBuffer:true,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const prior=new T.Scene(),cache=new Map(),bound=new T.Sphere(V(),1.32)
 const cone=new T.Frustum(),m=new T.Matrix4(),dims=new T.Vector2()
 const vectorMap={value:null},active={value:0}
 let when=-Infinity,tick=0
 const vertexShader=`
 attribute vec4 skinIndex,skinWeight;
 uniform mat4 joint[15],lastJoint[15];
 varying vec4 was;
 void main(){
   int i=int(skinIndex.x),j=int(skinIndex.y);
   vec4 head=vec4(position,1.)*skinWeight.x;
   vec4 tail=vec4(position,1.)*skinWeight.y;
   gl_Position=joint[i]*head+joint[j]*tail;
   was=lastJoint[i]*head+lastJoint[j]*tail;
 }`
 const fragmentShader=`
 varying vec4 was;
 uniform vec2 reducedSize;
 void main(){
   if(was.w<=.135)discard;
   vec2 before=.5+.5*was.xy/was.w;
   gl_FragColor=vec4(before-gl_FragCoord.xy/reducedSize,1./gl_FragCoord.w,was.w);
 }`
 function create(c){
   const data={joint:{value:new Float32Array(240)},lastJoint:{value:new Float32Array(240)},reducedSize:{value:dims}}
   const material=new T.ShaderMaterial({uniforms:data,vertexShader,fragmentShader,side:T.DoubleSide})
   const shell=new T.Mesh(c.o.geometry,material)
   shell.matrixAutoUpdate=false;shell.frustumCulled=false;prior.add(shell)
   const item={data,shell,last:-1}
   cache.set(c,item)
   return item
 }
// Use the mid-distance opaque body, and track each wheel separately.
// The matrix includes steering, rotation and suspension orientation.
const rigidVS=`
uniform mat4 currentBody,previousBody;
varying vec4 was;
void main(){
 gl_Position=currentBody*vec4(position,1.);
 was=previousBody*vec4(position,1.);
}`
function rigidTraffic(p,ready){
 let count=0
 function part(key,geo,transform,moving){
   let it=cache.get(key)
   if(!it){
    const data={currentBody:{value:new T.Matrix4()},previousBody:{value:new T.Matrix4()},reducedSize:{value:dims}}
    const material=new T.ShaderMaterial({uniforms:data,vertexShader:rigidVS,fragmentShader,side:T.DoubleSide})
    const shell=new T.Mesh(geo,material)
    shell.matrixAutoUpdate=false;shell.frustumCulled=false;prior.add(shell)
    it={data,shell,last:-1};cache.set(key,it)
   }
   const u=it.data
   u.previousBody.value.copy(u.currentBody.value)
   u.currentBody.value.multiplyMatrices(p,transform)
   it.shell.visible=ready&&it.last===tick-1&&moving
   if(it.shell.visible)count++
   it.last=tick
 }
 for(const v of vehicles){
   if(!v.path||v.distance>38||!v.hull14)continue
   bound.center.copy(v.body.position);bound.center.y+=v.m.H*.46
   bound.radius=v.m.L*.59
   if(!cone.intersectsSphere(bound))continue
   part(v,v.hull14,v.body.matrix,v.speed>.042)
   if(strideHistory14.roll&&v.distance<17&&v.axles14)
    for(const a of v.axles14)part(a,a.mesh,a.transform,v.speed>.042)
 }
 bound.radius=1.32
 return count
}
 function release(){
  if(target.width>1)target.setSize(1,1)
  when=-Infinity;active.value=0;vectorMap.value=null
 }
 function render(p,stamp){
   active.value=0;vectorMap.value=null
   if(!strideHistory14.enabled)return
   for(const it of cache.values())it.shell.visible=false
   const ready=stamp>0&&now>when&&now-when<.153
   when=now;tick++;cone.setFromProjectionMatrix(p)
   let count=0
   for(const c of walkerBounds10){
    if(!c.e.visible||!c.o.visible||c.e.position.distanceToSquared(cam.position)>19*19)continue
    bound.center.copy(c.e.position);bound.center.y+=.92
    if(!cone.intersectsSphere(bound))continue
    const it=cache.get(c)||create(c),u=it.data,b=u.lastJoint.value
    u.lastJoint.value=u.joint.value;u.joint.value=b
    for(let j=0;j<15;j++){
     m.multiplyMatrices(p,c.b[j].matrixWorld).multiply(c.o.skeleton.boneInverses[j]).toArray(b,j*16)
    }
    it.shell.geometry=c.o.geometry
    it.shell.visible=ready&&it.last===tick-1
    if(it.shell.visible)count++
    it.last=tick
   }
   if(strideHistory14.traffic)count+=rigidTraffic(p,ready)
   if(!count)return
   dims.set(Math.ceil(w*.5),Math.ceil(h*.5))
   target.setSize(dims.x,dims.y)
   renderer.setRenderTarget(target);renderer.render(prior,cam)
   vectorMap.value=target.texture;active.value=1
 }
 return {release,render,vectorMap,active,target,enabled:true,traffic:true,roll:true}
})()
