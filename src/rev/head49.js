// Three-part traffic head on a split saddle, local Z toward the approach.
function state49(t,group){
 const h=lightPhase(t,group),active=h<30?2:h<32?1:0
 const remaining=Math.ceil((active===0?68:active===2?30:32)-h)
 return {active,remaining,blink:active===2&&h>=27&&h%1>.56}
}
function display49(group){
 // Share one atlas among all the heads serving the same phase.
 const map=textureCanvas(192,576,()=>{})
 const material=standard(0x20272a,.415,.09,{emissive:0xffffff,emissiveIntensity:2.06,emissiveMap:map})
 // Smoked, stippled lens and dark inter-pixel matrix. The LED bed
 // is recessed and receives little of the specular sun at midday.
 material.customProgramCacheKey=()=>'smoked-prism-49'
 material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 shine49=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
    outgoingLight-=.835*shine49;
    #include <opaque_fragment>`)
 }
 let previous=-1
 function refresh(t){
   const {active,remaining,blink}=state49(t,group)
   const stamp=active*128+remaining+(blink?64:0)
   if(stamp===previous)return
   previous=stamp
   const ctx=map.image.getContext('2d')
   ctx.fillStyle='#000';ctx.fillRect(0,0,192,576)
   const color=['#ff2414','#ffb51d','#15e99b'][active]
   // Circular emitter array recessed behind smoked polycarbonate.
   const y=96+192*active
   if(!blink){
     ctx.save()
     ctx.fillStyle=color
     ctx.globalAlpha=.21
     ctx.beginPath();ctx.arc(96,y,79,0,TAU);ctx.fill()
     ctx.globalAlpha=.99
     ctx.beginPath()
     for(let j=-13;j<=13;j++)for(let i=-13;i<=13;i++){
       const x=i*6+(j%2)*3,r=j*6
       if(x*x+r*r>77*77)continue
       ctx.moveTo(96+x+2.39,y+r);ctx.arc(96+x,y+r,2.39,0,TAU)
     }
     ctx.fill()
     ctx.restore()
   }
   if(active!==1){
     const bits=[63,6,91,79,102,109,125,7,127,111]
     ctx.fillStyle=color
     for(let d=0;d<2;d++){
       let digit=d?remaining%10:floor(remaining/10)
       if(!d&&!digit)continue
       const lines=[[0,-55,1],[26,-28,0],[26,28,0],[0,55,1],[-26,28,0],[-26,-28,0],[0,0,1]]
       for(let k=0;k<7;k++)if(bits[digit]&(1<<k)){
         let [x,r,h]=lines[k]
         for(let j=-4;j<=4;j++)for(let v=-1;v<=1;v++){
           ctx.beginPath()
           ctx.arc(96+(d?38:-38)+x+5.1*(h?j:v),288+r+5.1*(h?v:j),2.24,0,TAU)
           ctx.fill()
         }
       }
     }
   }
   map.needsUpdate=true
 }
 refresh(0)
 return {refresh,material}
}
const signals=[display49(0),display49(1)]
const signal49=(()=>{
 const pp=[],cc=[],nn=[],ii=[]
 function add(g,x,y,z,c){
   const tint=C(c),p=g.attributes.position,n=g.attributes.normal,k=pp.length/3
   for(let i=0;i<p.count;i++){
     pp.push(p.getX(i)+x,p.getY(i)+y,p.getZ(i)+z)
     nn.push(n.getX(i),n.getY(i),n.getZ(i))
     cc.push(tint.r,tint.g,tint.b)
   }
   for(let i=0;i<(g.index?.count??p.count);i++)ii.push(k+(g.index?g.index.getX(i):i))
 }
 const box49=(x,y,z,w,h,d,r,c)=>add(profile36(w,h,d,r),x,y,z,c)
 const band=(y,h,r,c)=>add(new T.CylinderGeometry(r,r,h,24),0,y,0,c)
 const tube=(a,b,r,c)=>{
   const d=b.clone().sub(a),m=a.clone().lerp(b,.5)
   add(new T.CylinderGeometry(r,r,d.length(),8).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize())),m.x,m.y,m.z,c)
 }
 const iron=0x4d5253,lip=0x222526,case49=0x343839,zinc=0x91918a
 for(let sy of [-1,1]){
   let y=sy*.51
   band(y,.063,.086,iron);band(y-.026,.008,.088,zinc);band(y+.026,.008,.088,zinc)
   box49(0,y,.114,.108,.058,.114,.007,iron)
   for(let j of [-1,1]){
    box49(j*.091,y,0,.053,.046,.024,.004,zinc)
    add(new T.CylinderGeometry(.011,.011,.045,6).rotateX(PI/2),j*.097,y,0,iron)
   }
 }
 // Folded pale border and three rear service covers. There is a gap to the pole.
 box49(0,0,.321,.429,1.228,.025,.011,0xb4b8af)
 box49(0,0,.339,.398,1.201,.019,.009,0x15191a)
 for(let k=-1;k<=1;k++){
   const y=k*.398
   box49(0,y,.242,.372,.393,.188,.031,case49)
   box49(0,y,.144,.33,.352,.021,.009,iron)
   box49(0,y,.132,.303,.32,.018,.007,0x383d3e)
   for(let j of [-1,1]){
     box49(j*.174,y,.171,.018,.289,.076,.005,0x292d2d)
     for(let sy of [-1,1]){
       box49(j*.151,y+sy*.134,.128,.024,.051,.027,.004,0x555858)
       add(new T.CylinderGeometry(.007,.007,.013,6).rotateX(PI/2),j*.151,y+sy*.134,.113,zinc)
       add(new T.CylinderGeometry(.006,.006,.012,6).rotateX(PI/2),j*.18,y+sy*.169,.351,iron)
     }
   }
   for(let j=0;j<4;j++)add(new T.BoxGeometry(.127,.008,.014),0,y+.089-j*.026,.119,lip)
   add(new T.TorusGeometry(.169,.011,6,48),0,y,.355,0x353a39)
   add(new T.TorusGeometry(.159,.006,5,48),0,y,.356,0x0e1010)
   // A short arched eyebrow, tapered at the sides. No straight blades
   // between the lenses to cut off their lower edges at street level.
   const lipPoints=[]
   for(let j=0;j<=24;j++){
     const a=(j/24-.5)*2.83
     let x=.176*sin(a),yy=y+.176*cos(a),d=.377+.129*cos(a)
     lipPoints.push(V(x,yy,d))
     if(j){
       const l=lipPoints[j-1],b=pp.length/3
       for(const [v,t] of [[l,.353],[l,l.z],[lipPoints[j],d],[lipPoints[j],.353]]){
         pp.push(v.x,v.y,t);nn.push(v.x/.176,(v.y-y)/.176,0);cc.push(.015,.018,.018)
       }
       ii.push(b,b+1,b+2,b,b+2,b+3)
       tube(l,lipPoints[j],.0026,iron)
     }
   }
 }
 const cord=new T.CatmullRomCurve3([V(-.06,.31,.02),V(-.106,.24,.058),V(-.097,-.29,.065),V(-.111,-.48,.073),V(-.104,-.65,.139),V(-.09,-.567,.197)])
 add(new T.TubeGeometry(cord,24,.009,8),0,0,0,0x171c1d)
 const body=new T.BufferGeometry()
 for(const [n,arr] of [['position',pp],['color',cc],['normal',nn]])body.setAttribute(n,new T.Float32BufferAttribute(arr,3))
 body.setIndex(ii)
 const lens=new T.BufferGeometry(),lp=[],uv=[],li=[]
 for(let k=0;k<3;k++){
  const a=lp.length/3
  for(let j=0;j<=48;j++){
    let u=j?cos(TAU*j/48):0,v=j?sin(TAU*j/48):0
    lp.push(.155*u,(1-k)*.398+.155*v,.353+(j?0:.012))
    uv.push(.5+.5*u,(2.5-k+.5*v)/3)
    if(j)li.push(a,a+j,a+(j%48)+1)
  }
 }
 lens.setAttribute('position',new T.Float32BufferAttribute(lp,3))
 lens.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 lens.setIndex(li);lens.computeVertexNormals()
 const shell=standard(0xffffff,.51,.245,{vertexColors:true,side:T.DoubleSide})
 return {shell,lens,body}
})()
function setLight(x,z,a,offset){
 const {block}=wall(x,z,a)
 cylinder(x,2.115,z,.078,4.23,0x858781);block(0,0,.19,.19)
 cylinder(x,4.237,z,.081,.021,0x474e4e)
 cylinder(x,.263,z,.103,.526,0x4b5152)
 cylinder(x,.528,z,.109,.031,0x777978)
 mesh(signal49.body,signal49.shell,x,3.6,z).rotation.y=a
 mesh(signal49.lens,signals[+!!offset].material,x,3.6,z,scene,false).rotation.y=a
}
