const ramps=[.145,PI+.145]
function islandY(r){return r<12.6?4:r<24.3?1.93+(24.3-r)*.176:r<26?1.92:r<36?.17+(36-r)*.175:r<46?.145:0}
{
 const save=seed;seed=547
 // Two narrow flights, separated by the continuous intermediate walkway. The lower paved fan widens to the tram loop.
 const graniteStep=standard(0xe8dfd6,.69,.04,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.29,.29)})
 for(let a of ramps){
 const e=wall(.6,-1.1,a)
 for(const [lo,hi,k] of [[12.55,24.34,17],[26,36.1,14]]){
 let outer=lo===26,n=outer?48:14,span=outer?1.02:.28
 for(let i=0;i<k;i++){
 let r=lo+(hi-lo)*i/k,d=(hi-lo)/k,top=islandY(r)+.066
 for(let j=0;j<n;j++){
 let angle=a+span*((j+.5)/n-.5),w=(r+d)*span/n,{b}=wall(.6,-1.1,angle)
 b(0,top-.078,r+d/2,w-.005,.156,d+.014,pick([0xabb0b1,0xb3b5b5,0xb9b8b8,0xa7a6a4]),graniteStep)
 b(0,top-.018,r+d+.017,w,.026,.028,0xcac5b9,mat,1)
 if(!outer&&(j===0||j===n-1))b(0,top,r+d/2,w,.14,d,0x706759,graniteStep)
 }
 }
 }
 for(let side of [-1,1]){
 let last
 for(let i=0;i<=8;i++){
 let r=13+i*1.37,y=islandY(r),v=wall(.6,-1.1,a+side*.145).p(0,r,y)
 let top=v.clone().add(V(0,.94,0));bar(v,top,.032,0x797d80)
 if(last)bar(last,top,.041,silver)
 last=top
 }}
 }
 for(let k=0;k<46;k++){
 let a=k*TAU/46+.145
 let {b,p}=wall(.6,-1.1,a)
 let r=11.96
 b(0,4.065,r,.6,.11,.55,0x4b4b49);b(0,4.23,r,.236,.3,.189,dark,metal)
 let unitPos=p(0,r,4.42)
 instance(rod,metal,unitPos.x,unitPos.y,unitPos.z,.171,.31,.171,0x302f30,new T.Quaternion().setFromEuler(new T.Euler(-.41,a,0,'YXZ')),1)
 let lens=p(0,r-.059,4.567)
 instance(rod,glass,lens.x,lens.y,lens.z,.148,.012,.148,0xbdbdbc,new T.Quaternion().setFromEuler(new T.Euler(-.41,a,0,'YXZ')),1)
 if(abs(sin(a-.145))>.51)for(let i=0;i<5;i++){
 let z=27.1+i*1.91
 b(0,islandY(z)+.042,z,.93,.16,.34,0x605f5b)
 b(0,islandY(z)+.116,z+.053,.78,.035,.206,0xffe5c5,light)
 }}
 // Tapered curved blades with varied heights and bent normals.
 const bladeGeo=new T.BufferGeometry(),pos=[],bands=[],index=[]
 for(let i=0;i<13;i++){
 let x=range(-.22,.22),z=range(-.22,.22),a=rnd()*TAU,h=range(.045,.16),w=range(.003,.013),bend=range(.02,.135),dx=cos(a),dz=sin(a),l=pos.length/3
 for(let [u,v,t] of [[-w,0,0],[w,0,0],[-w*.6,.6,.26],[w*.6,.6,.26],[0,1,1]]){
 pos.push(x+dx*u+dz*bend*t,v*h-.013,z+dz*u-dx*bend*t)
 bands.push(.24+.83*v,.27+.76*v,.14+.46*v)}
 index.push(l,l+1,l+2,l+2,l+1,l+3,l+2,l+3,l+4)
 }
 bladeGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));bladeGeo.setAttribute('color',new T.Float32BufferAttribute(bands,3));bladeGeo.setIndex(index);bladeGeo.computeVertexNormals()
 const green=standard(0xf7f7ed,.93,0,{side:T.DoubleSide,vertexColors:true,emissive:0x121803,emissiveIntensity:.38})
 green.onBeforeCompile=s=>{s.uniforms.time=time;s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 transformed.x+=.18*position.y*sin(1.65*time+instanceMatrix[3].z+.43*instanceMatrix[3].x);`)}
 const tufts=Array.from({length:24},()=>[])
 for(let k=0;k<63000;k++){
 let a=rnd()*TAU,r=sqrt(range(12.69**2,35.93**2))
 if(r>24.17&&r<26.1||abs(sin(a-.145))<(r>26?.494:.142))continue
 let x=.6+r*sin(a),z=-1.1+r*cos(a)
 let size=range(.54,1.16)*(.83+.25*cos(x*.72+z*.97)+.11*sin(z*2.43))
 tufts[floor(a*24/TAU)].push([x,islandY(r),z,size,pick([0xb8bc57,0x677d22,0x859035,0x9eaa48,0x71792a,0x838a34])])
 }
 for(let group of tufts){
 if(!group.length)continue
 let ob=new T.InstancedMesh(bladeGeo,green,group.length)
 group.forEach(([x,y,z,h,c],i)=>{temp.position.set(x,y,z);temp.scale.set(.92,h,.92);temp.rotation.set(0,rnd()*TAU,0);temp.updateMatrix();ob.setMatrixAt(i,temp.matrix);ob.setColorAt(i,C(c))})
 ob.computeBoundingSphere();ob.receiveShadow=true;batches.push([ob,2]);scene.add(ob)
 }
 seed=save
}
