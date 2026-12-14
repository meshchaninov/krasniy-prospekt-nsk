// Cut fescues. Local blade planes are tangent to the graded surface, with a
// root-to-tip gradient and a shared gust field across both levels of detail.
seed=363182
const grassClumps=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,color:0xffffff})
const fadeBand={value:6.5},meadowBand={value:30}
grassClumps.customProgramCacheKey=()=>'graded-grass'
grassClumps.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{cutTime:time,fadeBand,meadowBand})
 s.vertexShader='uniform float cutTime,fadeBand,meadowBand;attribute float band;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 vec2 rootAt=instanceMatrix[3].xz;
 vec2 off=(instanceMatrix*vec4(position.x,0.,position.z,0.)).xz;
 float here=length(rootAt-cameraPosition.xz);
 float limit=mix(meadowBand,fadeBand,band);
 float stand=1.-smoothstep(.65*limit,limit,here);
 float gust=sin(2.96*cutTime+rootAt.x*1.85+rootAt.y*.71)+.62*cos(cutTime*1.24+rootAt.y*1.93);
 float elevation=instanceMatrix[1].y;
 float grade=dot(off,normalize(rootAt-vec2(.6,-1.1)))*.175;
 transformed.y=position.y*stand-(grade+.008+.021*(1.-stand))/elevation;
 transformed.xz+=vec2(.136,.064)*gust*position.y*stand;
 `)
 // Smooth both faces toward the light intercepted by the top of the sward.
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
 #include <normal_fragment_begin>
 if(!gl_FrontFacing)normal=-normal;
 `)
}
function turfPatch(fine){
 const p=[],idx=[],rgb=[],n=[],band=[]
 for(let k=0;k<(fine?54:10);k++){
   let a=range(0,TAU),r=sqrt(rnd())*(fine?.178:.115)
   let x=r*cos(a),z=r*sin(a),heading=range(0,TAU),dx=cos(heading),dz=sin(heading)
   let height=range(.054,.122)*(1.-1.15*r),w=fine?range(.0021,.0048):range(.0036,.0074)
   const bow=height*range(.32,1.24),shade=range(.65,1.21),pale=rnd()<.105
   let l=p.length/3
   for(let [u,t,v] of [[-1,0,0],[1,0,0],[-.68,.59,.26],[.68,.59,.26],[0,1,1]]){
     p.push(x+w*u*dx-bow*v*dz,height*t,z+w*u*dz+bow*v*dx)
     n.push(-dz*(.75-.51*v),.72+t*.37,dx*(.75-.51*v))
     let light=shade*(.21+t*.96)
     rgb.push(light*(pale?1.49:.57+.34*t),light*(pale?.94:1.04),light*(pale?1.33:.63+.17*t))
     band.push(+fine)
   }
   idx.push(l,l+2,l+1,l+2,l+3,l+1,l+2,l+4,l+3)
 }
 const geo=new T.BufferGeometry()
 for(const [name,val,len] of [['position',p,3],['normal',n,3],['color',rgb,3],['band',band,1]])geo.setAttribute(name,new T.Float32BufferAttribute(val,len))
 geo.setIndex(idx)
 return geo
}
const turfGeo=turfPatch(false),underGeo=turfPatch(true),sections=Array.from({length:36},()=>[])
const bins=new Map()
const mixGrass=[0x96a543,0x83933b,0x7d932e,0x7c9637,0x9ba94a,0x7c9731,0x94a73d,0xa4ab44]
for(let i=0;i<40600;i++){
 const a=TAU*rnd(),r=sqrt(range(12.75**2,35.85**2))
 const outer=r>25,d=abs(sin(a-.145))
 const trim=min(outer?min(36-r,r-26):min(24.3-r,r-12.6),r*(d-(outer?.48818:.13955)))
 if(trim<.18||trim<.49&&rnd()>.64)continue
 const x=r*sin(a),z=r*cos(a)
 if(outer&&abs(sin((a-.145)*11.5))*r<6.2){
   const line=(r-27.1)/1.91
   if(line>-.16&&line<3.16&&abs(line-Math.round(line))<.147)continue
 }
 const e=.48*sin(.97*x+sin(z*.71))+.32*cos(z*2.65-x*1.81)+.2*cos(4.87*z+1.72*x)
 let h=range(.77,1.21)*(.99+.36*e+.12*cos(r*3.63))*(trim<.45?.67:1)
 const y=outer?.172+(36-r)*.175:1.93+(24.3-r)*(2.06/11.7)
 const record=[x+.6,y+sodHeight(x,z,r),z-1.1,h,e<-.65?0xb1ab5c:pick(mixGrass),rnd()*TAU]
 sections[floor(a*18/TAU)+(outer?18:0)].push(record)
 const key=floor((x+.6)/3)*100+floor((z-1.1)/3)
 if(!bins.has(key))bins.set(key,[])
 bins.get(key).push(record)
}
function placeTuft(mesh,i,[x,y,z,h,c,rot],fine){
 temp.position.set(x,y,z)
 temp.rotation.set(0,rot+(fine?1.26:0),0)
 temp.scale.set(1,fine?h*.87:h,1)
 temp.updateMatrix()
 mesh.setMatrixAt(i,temp.matrix)
 mesh.setColorAt(i,C(c))
}
const belts=[]
for(let patches of sections){
 if(!patches.length)continue
 const ob=new T.InstancedMesh(turfGeo,grassClumps,patches.length)
 patches.forEach((t,i)=>placeTuft(ob,i,t,false))
 ob.computeBoundingSphere();ob.receiveShadow=true
 scene.add(ob);belts.push(ob)
}
// Stream a single additional near-field batch from the spatial hash. Order
// and placement remain stable while turning or changing quality.
const maxFine=3900,understory=new T.InstancedMesh(underGeo,grassClumps,maxFine)
understory.frustumCulled=false;understory.receiveShadow=true;understory.instanceMatrix.setUsage(T.DynamicDrawUsage)
understory.count=0;understory.visible=false
scene.add(understory)
let prevX=-1000,prevZ=-1000,oldBand=0
updateSward=()=>{
 let x=cam.position.x,z=cam.position.z,scale=relief>1?.76:1
 const near=[3.75,6.4,8.8][opts.quality]*scale,dist=[17,30,43][opts.quality]*scale
 fadeBand.value=near;meadowBand.value=dist
 for(let b of belts){
   const sp=b.boundingSphere
   b.visible=sp.center.distanceTo(cam.position)<sp.radius+dist+.9
 }
 if(hypot(x-prevX,z-prevZ)<.52&&near===oldBand)return
 prevX=x;prevZ=z;oldBand=near
 let n=0,reach=near+.67
 for(let i=floor((x-reach)/3);i<=floor((x+reach)/3);i++)for(let j=floor((z-reach)/3);j<=floor((z+reach)/3);j++){
   let rows=bins.get(i*100+j)
   if(rows)for(let row of rows){
     if(n<maxFine&&(row[0]-x)**2+(row[2]-z)**2<reach*reach)placeTuft(understory,n++,row,true)
   }
 }
 understory.count=n;understory.visible=n>0
 if(n){understory.instanceMatrix.needsUpdate=true;understory.instanceColor.needsUpdate=true}
}
