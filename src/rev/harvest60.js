// BMK fruit department. One indexed, depth-tested batch in each bay.
// Heights and shelf clearances are in metres in the frontage frame.
function harvest60(e,x,z,B,entry,small,strip){
 const {p,decal}=e,positions=[],colours=[],index=[]
 let seed=entry?632631:109123
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const vary=r=>(rnd()*2-1)*r
 function put(u,h,d,c,gain){
   const n=positions.length/3
   positions.push(u-x,h,d-z)
   colours.push(min(1,c.r*gain),min(1,c.g*gain),min(1,c.b*gain))
   return n
 }
 function grid(n,m,sample,closed=false){
   const stride=closed?n:n+1
   for(let j=0;j<=m;j++)for(let i=0;i<stride;i++){
     const k=sample(i/n,j/m,i,j)
     if(!j||(!i&&!closed))continue
     const prev=i?k-1:k+stride-1
     index.push(prev-stride,k-stride,k,prev-stride,k,prev)
   }
 }
 // Each row starts at the base. Shape the apple's shoulder and stem dimple,
 // the orange's flattened poles or the narrower pear neck, depending on cultivar.
 const apple=[[.01,-.79],[.41,-.92],[.75,-.69],[.975,-.23],[1,.25],[.85,.66],[.56,.875],[.24,.81],[.01,.67]]
 const orange=[[.01,-.946],[.422,-.87],[.791,-.596],[.986,-.19],[.994,.191],[.807,.591],[.45,.859],[.19,.939],[.01,.92]]
 const pear=[[.01,-.84],[.435,-.908],[.867,-.598],[1,-.077],[.914,.383],[.642,.823],[.474,1.268],[.295,1.469],[.01,1.495]]
 const profile=[apple,orange,pear,apple]
 const colours60=[
   [0xa7291a,0xd9341d,0xb82417,0xb54123,0x972521],
   [0xdf7614,0xf09615,0xeb6e0d,0xec7b0c,0xdf5a0d],
   [0xbab24d,0xa5a744,0xc3b345,0xc29e3e,0xabb044],
   [0x96ad36,0x7e9c2c,0x92ae34,0xa2b543,0x9eaf37]
 ]
 const wood=C(0x623d1c),leaf=C(0x4e7222)
 function produce(fruit,neighbours,kind){
   const {u,h,d,r,upper}=fruit,shape=profile[kind],phase=rnd()*TAU
   const colour=C(colours60[kind][floor(rnd()*5)]).multiplyScalar(.84+.27*rnd())
   const blush=C([0xe78621,0xf4af24,0xb85522,0xe2bc37][kind])
   const strength=[.39,.1,.4,.23][kind]*rnd()
   const {tiltX,tiltZ}=fruit
   const near=neighbours.filter(q=>q!==fruit&&(q.u-u)**2+(q.h-h)**2+(q.d-d)**2<.125**2)
   grid(upper?12:10,8,(a,t,k,j)=>{
     const angle=phase+TAU*a,[width,y]=shape[j]
     const spread=r*width*(1+.023*cos(5*angle+phase)*(.47+abs(y))+.012*cos(3*angle))
     const lean=max(0,y)
     const U=u+spread*sin(angle)+r*tiltX*lean,D=d+spread*cos(angle)+r*tiltZ*lean
     const H=h+r*(y+.026*width*sin(5*angle+phase))
     // Approximate the occlusion cone of adjacent pieces. The colour is
     // baked into the same positions used for daytime and night rendering.
     let ao=.53+.44*T.MathUtils.smoothstep(y,-.71,.72)
     for(const other of near){
       const r2=(U-other.u)**2+(D-other.d)**2+(H-other.h)**2
       const gap=max(0,r2/(other.r*other.r)-1)
       ao*=1-.54/(1+2.85*gap)
     }
     const skin=colour.clone().lerp(blush,strength*max(0,cos(angle-phase+.16*y))**2)
     if(j===8||!j)ao*=kind===1?.87:.47
     return put(U,H,D,skin,ao*(1.04+vary(.09)))
   },true)
   if(!upper&&rnd()<.56)return
   const peak=shape[8][1],U=u+tiltX*peak*r,D=d+tiltZ*peak*r,H=h+peak*r-.002
   const reach=kind===1?.005:kind===2?.026:.022,v=sin(phase),w=cos(phase)
   grid(5,2,(s,t)=>{
     const width=(kind===1?.0058:.0022)*(1-.45*t)
     return put(U+t*reach*.37*v+width*sin(TAU*s),H+t*reach,D+t*reach*.37*w+width*cos(TAU*s),kind===1?leaf:wood,.58+.41*t)
   },true)
   if(kind!==1&&rnd()<(upper?.21:.14)){
     const len=.029+rnd()*.02
     grid(4,2,(s,t)=>{
       const width=.009*sin(PI*s)*(2*t-1)
       return put(U+(reach*.24+s*len)*v+width*w,H+.67*reach+.01*sin(4*s)+.004*s-abs(width)*.52,
         D+(reach*.24+s*len)*w-width*v,leaf,(.82+.26*s)*(t===.5?1.14:.81))
     })
   }
 }
 // Resolve support against tapered, inclined fruit profiles. A spherical
 // approximation leaves the oranges hanging or cuts into the necks of pears.
 // For each lower ring find the highest crossing of the neighbour's skin.
 function contact(a,b,shape){
   if((a.u-b.u)**2+(a.d-b.d)**2>((a.r+b.r)*1.25)**2)return -Infinity
   let y=-Infinity
   for(let j=0;j<4;j++)for(let n=0;n<3;n++){
     const t=n/3,R=a.r*(shape[j][0]*(1-t)+shape[j+1][0]*t)
     const offset=a.r*(shape[j][1]*(1-t)+shape[j+1][1]*t)
     const du=a.u+a.tiltX*max(0,offset)-b.u,dd=a.d+a.tiltZ*max(0,offset)-b.d
     let gap=-1,H=0
     for(let k=2;k<shape.length;k++){
       const r=b.r*shape[k][0],h=b.r*shape[k][1],lean=max(0,h)
       const overlap=R+r-hypot(du-b.tiltX*lean,dd-b.tiltZ*lean)
       if(overlap>=0)y=max(y,b.h+h-offset)
       else if(gap>=0)y=max(y,b.h+H+(h-H)*gap/(gap-overlap)-offset)
       H=h;gap=overlap
     }
   }
   return y
 }
 // Two small battens and three planks under a dark fibreboard liner. The
 // front edges have actual grain variation, pin heads and separated rails.
 function crate(u,base,d,W,D,kind,k){
   const left=u-W*.5,right=u+W*.5,front=d+D*.5,back=d-D*.5
   const tone=C([0xb38959,0xa97f50,0xc29b68,0x91663f,0xb5885c][k%5])
   small(u,base+.009,d,W,.018,D,0x694c31)
   small(u,base+.036,d,W-.027,.038,D-.025,0x3d3020)
   for(const sign of [-1,1]){
     const side=u+sign*(W*.5-.007)
     small(side,base+.077,d-.008,.014,.122,D-.018,tone)
     for(const edge of [back+.023,front-.023]){
       small(side-sign*.012,base+.073,edge,.016,.14,.019,0x86613f)
     }
   }
   small(u,base+.075,back+.007,W-.028,.12,.014,0x835f3c)
   for(const j of [0,1]){
     const y=base+.018+j*.043,woodTone=tone.clone().multiplyScalar(.9+vary(.13))
     small(u,y+.019,front-.007,W,.038,.014,woodTone)
     grid(18,7,(a,b)=>{
       const grain=sin(39*b+1.27*sin(8*a+3*k)+2.56*a)
       return put(left+W*a,y+.038*b,front+.0008,woodTone,
         (.82+.14*grain+.07*sin(11*b+8*a)+vary(.058))*(b===0?.62:b===1?1.26:1))
     })
     for(const point of [left+.02,right-.02]){
       small(point,y+.019,front+.0018,.006,.006,.002,0x59422e)
     }
   }
   // Stagger the base packing. Size is bounded by adjacent slots and the
   // liner, so fruit sit on the liner and stay inside the corner battens.
   const fruits=[],cols=entry?4:5,rows=3
   const dx=(W-.052)/cols,dz=(D-.05)/rows,limit=min(dx,dz)*.48
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     const r=limit*(.874+.124*rnd())
     const X=u+(i+.5-cols*.5)*dx+vary(dx*.495-r)
     const Z=d+(j-1)*dz+vary(dz*.495-r)
     fruits.push({u:X,d:Z,r,h:base+.055-r*profile[kind][1][1],upper:false,tiltX:vary(.125),tiltZ:vary(.113)})
   }
   // Drop the upper pieces into the gaps. Use the highest support at
   // the chosen horizontal position, including fruit on the same layer.
   for(let i=0;i<cols-1;i++)for(let j=0;j<rows-1;j++){
     if(rnd()<(k%4===1?.34:.13))continue
     const r=limit*(.906+.106*rnd()),X=u+(i+1-cols*.5)*dx+vary(.006),Z=d+(j-.5)*dz+vary(.005)
     const item={u:X,d:Z,r,upper:true,tiltX:vary(.19),tiltZ:vary(.154)}
     let Y=base,side=base
     for(const f of fruits){
       if(f.upper)side=max(side,contact(item,f,profile[kind]))
       else Y=max(Y,contact(item,f,profile[kind]))
     }
     if(Y>base+.12&&side<Y+.004){
       item.h=Y-.00075
       fruits.push(item)
     }
   }
   for(const fruit of fruits)produce(fruit,fruits,kind)
   // Clip-on tickets sit ahead of the timber, facing the pavement.
   const ticket=u+vary(.075),h=base+.055
   small(ticket,h,front+.006,.121,.076,.008,0x342b21)
   small(ticket,h+.039,front+.009,.127,.006,.015,0xad9374)
   decal(ticket,h,front+.011,.115,.069,cards[6+kind])
 }
 if(entry){
   // Short tiered end-caps set behind the two detector posts. Leave the
   // approach to the door and the centre of the aisle completely clear.
   for(const sign of [-1,1]){
     const U=x+sign*.884,D=z-1.73
     const top=sign<0?.871:.796
     small(U,B+(top-B)*.5,D,.404,top-B,.62,0x563824)
     small(U,top-.024,D,.426,.048,.656,0x89623f)
     small(U,top+.139,D-.181,.407,.278,.293,0x65462f)
     small(U,top+.278,D-.181,.423,.033,.315,0x936d45)
     crate(U,top,D+.147,.396,.316,sign<0?1:0,sign+3)
     crate(U,top+.2945,D-.181,.398,.308,sign<0?3:2,sign+2)
   }
 }else{
   const depth=z-.691
   small(x,.884,depth,2.141,.06,.754,0x855738)
   small(x,.854,depth+.356,2.138,.019,.042,0x452b1d)
   for(let side of [-1,1]){
     const U=x+side*1.02
     small(U,(.854+B)/2,depth,.064,.854-B,.666,0x4a4540)
     small(U,B+.035,depth,.097,.07,.688,0x2b2726)
     small(U,1.116,depth-.181,.061,.404,.321,0x503c28)
   }
   small(x,1.347,depth-.182,2.132,.06,.386,0x87613e)
   small(x,1.362,depth+.013,2.136,.037,.014,0xa79071)
   strip(x,1.298,depth-.044,2.01)
   for(let i=0;i<4;i++){
     const U=x+(i-1.5)*.519
     crate(U,.914,depth+.194+vary(.006),.506,.327,[0,3,1,2][i],i)
     crate(U,1.377,depth-.184+vary(.009),.508,.333,[3,2,0,1][i],4+i)
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 g.setIndex(index);g.computeVertexNormals();g.computeBoundingSphere()
 const stock=stock54.fill
 const skin=harvest60.skin??=standard(0xffffff,.557,.015,{vertexColors:true,side:T.DoubleSide})
 skin.onBeforeCompile=stock.onBeforeCompile
 skin.customProgramCacheKey=stock.customProgramCacheKey
 const origin=p(x,z)
 instance(g,skin,origin.x,0,origin.z,1,1,1,0xffffff,e.a,2)
}
