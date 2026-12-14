// One chamfered tile and nine worn studs. The base and studs share
// the same UV scale and stone grain. All distances are in metres.
const top61=.18,tip61=top61+.006
const padsGeo61=(()=>{
 const pos=[],color=[],uv=[],index=[]
 function ring(coords,y,shade){
    const start=pos.length/3
    for(let [x,z] of coords){
      pos.push(x,y,z);uv.push(x*.98,z*.98)
      color.push(shade,shade,shade)
    }
    return {start,n:coords.length}
 }
 function join(a,b){
   for(let j=0;j<a.n;j++){
     const k=(j+1)%a.n
     index.push(a.start+j,b.start+j,b.start+k,a.start+j,b.start+k,a.start+k)
   }
 }
 function lid(a){
   for(let j=1;j<a.n-1;j++)index.push(a.start,a.start+j+1,a.start+j)
 }
 function square(width,bevel,y,shade){
   const d=width-bevel
   return ring([[width,d],[d,width],[-d,width],[-width,d],[-width,-d],[-d,-width],[d,-width],[width,-d]],y,shade)
 }
 let foot=square(.147,.0035,-.004,.31)
 for(let [r,y,k] of [[.147,.007,.53],[.1445,.0097,.96],[.143,.01,1.06],[.14,.01,.89],[.132,.01,.98]]){
   const head=square(r,.0035,y,k);join(foot,head);foot=head
 }
 lid(foot)
 for(const u of [-.089,0,.089])for(const v of [-.089,0,.089]){
   let last
   for(const [r,y,shade] of [[.0345,.01015,.98],[.0265,.01023,.71],[.024,.01036,.59],[.021,.0153,1.08],[.019,.016,1.17],[.016,.016,1.03]]){
     const edge=ring(Array.from({length:16},(_,j)=>[u+r*cos(TAU*j/16),v+r*sin(TAU*j/16)]),y,shade)
     if(last)join(last,edge);last=edge
   }
   lid(last)
 }
 const g=new T.BufferGeometry()
 for(let [key,items,k] of [['position',pos,3],['color',color,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(items,k))
 g.setIndex(index);g.computeVertexNormals()
 return g
})()
const padSurface61=standard(0xffffff,.68,0,{vertexColors:true,map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.19,.19)})
padSurface61.customProgramCacheKey=()=>'studs61'
padSurface61.onBeforeCompile=sh=>{
 sh.uniforms.wear61={value:noise}
 sh.vertexShader='varying vec3 local61;varying vec2 ground61;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
 local61=position;
 ground61=(instanceMatrix*vec4(position,1.)).xz;
 vMapUv=(ground61+position.yy)*.598;
 vNormalMapUv=vMapUv;`)
 sh.fragmentShader='uniform sampler2D wear61;varying vec3 local61;varying vec2 ground61;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
 vec3 grains=texture2D(map,vMapUv).rgb;
 vec3 wear=texture2D(wear61,ground61*1.62).rga;
 vec3 fines=texture2D(wear61,ground61*9.71).rga;
 vec2 relief=abs(local61.xz);
 float edge61=smoothstep(.113,.152,max(relief.x,relief.y)+.022*(fines.r-.5));
 float dust61=clamp(.36*edge61+.69*smoothstep(.48,.704,.72*wear.g+.28*fines.b+.08*edge61)+.13*wear.r,0.,1.);
 float chip61=smoothstep(.52,.684,.56*wear.b+.44*fines.r+.111*(edge61-.45));
 float rub61=smoothstep(.014,.016,local61.y);
 diffuseColor.rgb*=vec3(.74,.699,.635)*(.48+1.12*grains.g+.37*wear.r+.24*fines.g+.11*rub61);
 diffuseColor.rgb=mix(diffuseColor.rgb,grains*vec3(.48,.369,.21),clamp(.58*dust61+.51*chip61-.15*rub61,0.,.93));
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=clamp(.65-.17*rub61+.19*fines.r-.29*dust61,.28,.91);`)
}
function addPad61(p,a,off,i,row){
 const o=p(off,i*.302)
 const tint=[0xe6ae3b,0xdca538,0xe2ad48,0xdaaa49][(i+5+row*3)%4]
 instance(padsGeo61,padSurface61,o.x,.17,o.z,1,1,1,tint,a,1)
}
