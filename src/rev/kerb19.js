// Road inlets along the approach streets. The survey does not locate
// individual castings. Use the existing candidate sites and bank geometry.
const inlets19=(()=>{
 const banks=[],sites=[],sectors=new Map()
 const sidewalk=(x,z)=>walks.some(P=>inside(x,z,P))
 for(const P of walks.slice(0,5))pathLines(P,({p,a,len})=>{
   if(len<2.4)return
   const o=p(0,0)
   banks.push({x:o.x,z:o.z,c:cos(a),s:sin(a),a,p,len})
 })
 function nearCrossing(x,z){
   for(const [A,B,lo,hi] of footways){
     const dx=B[0]-A[0],dz=B[1]-A[1],len=hypot(dx,dz)
     const u=((x-A[0])*dx+(z-A[1])*dz)/len
     const d=((x-A[0])*dz-(z-A[1])*dx)/len
     if(abs(d)<2.86&&u>lo-1.1&&u<hi+1.1)return true
   }
   return false
 }
 function add({x,z}){
   let best=1.52,bank,offset
   for(const e of banks){
     const u=clamp((x-e.x)*e.c-(z-e.z)*e.s,.89,e.len-.89)
     const d=hypot(e.x+e.c*u-x,e.z-e.s*u-z)
     if(d<best){best=d;bank=e;offset=u}
   }
   if(!bank)return
   // Move clear of the two transverse parking stripes on the south-west bank.
   if(bank.x===-68&&bank.z===61)offset-=1.01
   const probe=bank.p(offset,.43),flip=sidewalk(probe.x,probe.z)
   const o=bank.p(offset,flip?-.433:.433)
   const {p,a}=wall(o.x,o.z,bank.a+(flip?PI:0))
   if(nearCrossing(o.x,o.z)||sites.some(t=>hypot(t.x-o.x,t.z-o.z)<6.5))return
   for(const u of [-.68,.68])for(const d of [-.295,.38]){
     const test=p(u,d)
     if(sidewalk(test.x,test.z))return
   }
   sites.push(o)
   const key=floor((atan2(o.z,o.x)+PI)*6/TAU)%6
   if(!sectors.has(key))sectors.set(key,{pos:[],uv:[],rgb:[],idx:[]})
   const {pos,uv,rgb,idx}=sectors.get(key)
   let state=(Math.round((o.x+255)*302149+(o.z+255)*152417))>>>0
   const draw=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
   // The local +Z axis always faces the carriageway. No surface rises
   // more than two centimetres above the road plane.
   function vert(u,v,h,color,gain=1){
     const q=p(u,v,h),c=C(color).multiplyScalar(gain),i=pos.length/3
     pos.push(q.x,q.y,q.z);uv.push(q.x*.78,q.z*.78);rgb.push(c.r,c.g,c.b)
     return i
   }
   function quad(a,b,c,d){idx.push(a,b,d,b,c,d)}
   function flat(u,v,w,d,y,c){
     quad(vert(u-w,v-d,y,c),vert(u-w,v+d,y,c),vert(u+w,v+d,y,c),vert(u+w,v-d,y,c))
   }
   function join(outside,inside){
     for(let i=0;i<outside.length;i++){
       const n=(i+1)%outside.length
       quad(outside[i],outside[n],inside[n],inside[i])
     }
   }
   // Sawcut and small broken chips at the edge of the repair. The
   // back of the mortar bed extends under the existing curb bevel.
   const size=.058+draw()*.052
   const blend=[0xaba7a3,0xb6afa4,0x929599,0xb3b2af][floor(draw()*4)]
   let border=[],bed=[],joint=[]
   for(let k=0;k<4;k++){
     const n=k%2?8:5
     for(let i=0;i<n;i++){
       const f=i/n*2-1,u=[-1,f,1,-f][k],v=[f,1,-f,-1][k]
       const onSide=!(k%2)||!i,onEnd=(k%2)||!i
       const du=onSide?size*(!i?.48+.29*draw():.65+.76*draw()):0
       const dv=onEnd?v<0?.049:size*(!i?.43+.31*draw():.65+.76*draw()):0
       const tint=.72+.56*draw()
       border.push(vert(u*(.5+du),v*(.28+dv),.0015,0x676768,tint))
       bed.push(vert(u*(.494+du*.84),v*(.277+dv*.84),.0045+.003*draw(),blend,tint))
       joint.push(vert(.491*u,.275*v,.0065,0x736a61,tint))
     }
   }
   join(border,bed);join(bed,joint)
   function rim(w,d,h,c,b=.024){
     return [[-w,-d+b],[-w,d-b],[-w+b,d],[w-b,d],[w,d-b],[w,-d+b],[w-b,-d],[-w+b,-d]].map(([u,v])=>vert(u,v,h,c,.79+.31*draw()))
   }
   const iron=draw()<.43?0xb19c89:0xa39e94
   // Gap, chamfered frame, inner shoulder and a dark recess.
   flat(0,0,.492,.276,.003,0x171619)
   const edge=rim(.484,.269,.005,0x433831),lip=rim(.478,.263,.018,0xc4afa1)
   const flange=rim(.441,.224,.018,iron),throat=rim(.434,.217,.004,0x282327)
   join(edge,lip);join(lip,flange);join(flange,throat)
   // Tapered bearing ribs with a dark web and a polished rolling surface.
   function rib(at,along,half,depth,y){
     let prev
     for(const [f,h,c] of [[-1,.0033,0x332c29],[-.77,y,iron],[.77,y,0xc7beb1],[1,.0033,0x433831]]){
       const next=[-depth,depth].map(d=>along?vert(-d,at+f*half,h,c):vert(at+f*half,d,h,c))
       if(prev)quad(prev[0],prev[1],next[1],next[0])
       prev=next
     }
   }
   const count=draw()<.52?15:17
   for(let k=0;k<count;k++)rib((k+.5-count*.5)*.875/count,false,.236*.875/count,.223,.014)
   rib(0,true,.016,.44,.0165)
   for(const side of [-1,1]){
     rib(side*.206,true,.013,.44,.016)
     // Pair of hinge knuckles and lifting notches in the opposite rail.
     flat(side*.327,-.242,.044,.024,.019,0x766255)
     flat(side*.327,-.242,.036,.013,.020,0xc8b199)
     flat(side*.318,.243,.039,.011,.0195,0x282525)
   }
   return {p,a}
 }
 function finish(){
   // Fill gaps along the radials outside the original short chords.
   for(const [x,z] of [[6,129],[11.5,164],[17,199],[3.7,-119],[-1,-149],[-6.6,-186],
     [100,-90],[131,-111],[160,-130],[185,-148],[189,-111],
     [116,-62],[140,-78],[166,-96],[83,-20],[65,-68],
     [-116,-45],[-147,-55],[-183,-66],[-121,-57],[-158,-69],[-191,-80],
     [-115,65],[-148,87],[-178,108],[-206,151],[15,-86]])add({x,z})
   const coating=standard(0xffffff,.53,.33,{vertexColors:true,map:tex.road_diff,normalMap:tex.road_nor,normalScale:new T.Vector2(.26,.26)})
   for(const {pos,uv,rgb,idx} of sectors.values()){
     const g=new T.BufferGeometry()
     g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
     g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
     g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
     g.setIndex(idx);g.computeVertexNormals()
     instance(g,coating,0,0,0,1,1,1,0xffffff,0,2)
   }
 }
 return {add,finish}
})()
