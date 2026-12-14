// Granite ashlar on the two freestanding heads. The local texture is
// generated once; it uses no scene RNG and shares one material across slabs.
const granite11=(()=>{
 const map=textureCanvas(512,384,(g,w,h)=>{
  let n=9513
  const rnd=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
  g.fillStyle='#d0c9c3';g.fillRect(0,0,w,h)
  for(let j=0;j<32000;j++){
   g.fillStyle=['#fff6df82','#221f1c60','#6049425d','#6852484d','#e6dfdc92','#30291f4a'][j%6]
   g.fillRect(rnd()*w,rnd()*h,.7+rnd()*2.5,.5+rnd()*2.04)
  }
  for(let j=0;j<40;j++){
   let u=rnd()*w
   g.fillStyle='#50483c0c';g.fillRect(u,0,2+rnd()*11,32+rnd()*169)
  }
 })
 map.anisotropy=4
 return standard(0xfffefc,.517,.158,{map,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.104,.104)})
})()
const metro11Backing=standard(0x343d41,.396,.373,{side:T.DoubleSide})
function northHouse11(p,b,a,V,block){
 const D=11.824,front=.619,L=D+front,mid=(front-D)*.5
 block(0,mid,V*2,L)
 const steel=0x808687,post=0x515a5e,cap=0xbabbb6,stone=0xb7a79b
 // The roof returns to a lower height over the descending stair.
 const level=t=>4.298-.287*max(0,t-2.849)
 const slope=(u,d1,d2,y1,y2,w,h,c,m=metal,lod=1)=>{
  const o=p(u,-(d1+d2)*.5,(y1+y2)*.5),r=Math.atan2(y2-y1,d2-d1)
  instance(unit,m,o.x,o.y,o.z,w,h,hypot(d2-d1,y2-y1),c,new T.Quaternion().setFromEuler(new T.Euler(r,a,0,'YXZ')),lod)
 }
 const coords=[],glass=[],uv=[],indices=[]
 const course=(L-.016)/13
 b(0,.564,mid,2*V, .852,L,0x564c43,granite11)
 b(0,1.253,mid,2*V-.161,.554,L-.059,0x605b54,granite11)
 b(0,2.27,-1.098,V*2-.107,3.985,3.431,0x817a70,archSkin)
 for(let side of [-1,1]){
  const u=side*(V-.017)
  for(let j=0;j<13;j++){
   const z=front-course*(j+.5)
   const swatch=[0xb0a59c,0xa19587,0xa59588,0xada090][(j*5+(side===1?1:2))%4]
   for(let row=0;row<3;row++){
    b(u,.345+row*.396,z,.089,.386,course-.009,row===0?0x756a60:swatch,granite11)
   }
  }
  for(let j=0;j<4;j++)for(let k=0;k<7;k++){
   const z=front-(j+.5)*(front+2.85)/4
   b(u,1.527+.422*k,z,.097,.411,(front+2.85)/4-.009,(k+j)%3===0?0xc1b5a6:0xd4c8ba,granite11)
  }
  b(u,.177,mid,.151,.118,L+.042,0x443e39,granite11)
  b(u,1.332,mid,.153,.066,L+.056,0xbcafa0,granite11)
  b(u,1.381,mid,.124,.034,L+.026,0x494948,metal)
  const span=(D-2.85)/8
  // Glazed windbreaks have a dark backing, real mullions and an aluminium
  // bar at the sill. The glazed upper area is never a transparent tunnel.
  for(let j=0;j<8;j++){
   let d=2.85+j*span,high=level(d),low=level(d+span),height=high-1.376
   const h=low-1.376
   b(u*1.002,1.372+height*.5,-d,.123,height+.075,.071,post,metal,1)
   b(u+side*.067,1.389+height*.5,-d,.017,height,.048,cap,metal,1)
   if(h>.494){
    b(u,1.541,-d-span*.5,.064,.042,span,steel,metal,1)
    if(h>1.56)b(u,2.914,-d-span*.5,.083,.065,span,steel,metal,1)
   }
   // The outer and inner faces share the same slanted head. Each bay
   // stays continuous up to the flashing, including the narrow end pane.
   const pts=[[-d,1.361],[-d-span,1.361],[-d-span,low+.021],[-d,high+.021]]
   const first=coords.length/3
   for(let [z,y] of pts){
    let q=p(u-side*.055,z,y);coords.push(q.x,q.y,q.z)
    q=p(u-side*.031,z,y);glass.push(q.x,q.y,q.z)
   }
   indices.push(first,first+1,first+2,first,first+2,first+3);uv.push(0,0,1,0,1,1,0,1)
  }
  // Wall intake in the stone section. A deep dark face remains behind
  // the overlapping louvres even at a low viewing angle.
  const h=3.487,t=-1.557
  b(u+side*.055,h,t,.071,.577,1.37,cap,metal,1)
  b(u+side*.099,h,t,.016,.529,1.322,0x282d30,mat,1)
  for(let j=0;j<9;j++)b(u+side*.115,h-.237+j*.058,t,.039,.027,1.314,0x848787,metal,1)
  b(u+side*.125,h,t,.02,.539,.031,0x54585c,metal,1)
  b(u,3.076,.558,.187,2.469,.093,0xc2b7a9,granite11)
  b(u,4.305,-1.107,.189,.147,3.515,steel,metal)
  b(u,4.375,-1.107,.216,.046,3.515,cap,metal)
  slope(u,2.85,D,4.314,level(D)+.018,.203,.208,steel,metal,0)
  slope(u+side*.084,2.85,D,4.384,level(D)+.088,.059,.056,cap,metal)
  for(let j=0;j<=8;j++){
   const d=2.85+span*j
   b(u,level(d)+.031,-d,.219,.19,.077,0x63696c,metal,1)
  }
 }
 for(let [vertices,material] of [[coords,metro11Backing],[glass,stationGlass]]){
  const casing=new T.BufferGeometry()
  casing.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  casing.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  casing.setIndex(indices);casing.computeVertexNormals()
  mesh(casing,material,0,0,0,scene,false)
 }
 b(0,4.321,-1.129,V*2,.122,3.502,steel,metal)
 slope(0,2.85,D,4.298,level(D),2*V,.146,0x676f71,metal,0)
 for(let j=-3;j<=3;j++)slope(j*.837,2.85,D,4.393,level(D)+.095,.035,.064,0x9a9e9e,metal)
 // Low rear in stone with a recessed vent bank under the downturned cap.
 const rear=level(D)
 b(0,(rear+.169)*.5,-D+.058,V*2,rear-.167,.132,0x58534c,granite11)
 for(let j=0;j<8;j++){
  const x=(j-3.5)*V/4
  for(let k=0;k<3;k++)b(x,.342+k*.396,-D-.014,V*.25-.01,.382,.073,k===0?0x7d7368:stone,granite11)
  b(x,1.507,-D-.019,V*.25-.009,.298,.066,post,metal)
  for(let k=0;k<5;k++)b(x,1.398+.051*k,-D-.063,V*.25-.042,.026,.041,0x969893,metal,1)
 }
 b(0,rear,-D-.031,V*2+.169,.192,.186,steel,metal)
 b(0,rear+.086,-D-.021,V*2+.222,.052,.214,cap,metal)
 for(let side of [-1,1]){
  let u=side*(V-.143)
  bar(p(u,-D-.129,.35),p(u,-D-.129,rear),.061,steel)
  for(let y of [.429,1.246])bar(p(u,-D-.129,y),p(u,-D-.129,y+.048),.068,post)
  bar(p(u,-D-.129,.34),p(u,-D-.254,.254),.063,steel)
 }
}

// Entrance 2 follows the U-shaped retaining wall on Красный проспект.
// Keep the surrounding pavement intact. The lower stairs are a real mesh
// whose depth is remapped along camera rays only inside a horizontal opening.
function northStair11(x,z,a){
 const {b,p,block}=wall(x,z,a),V=2.641,W=V-.317,D=12.49,H=.279
 const dark=0x474b4b,trim=0x858987,granite=0x9a9088
 // The entire opening is a solid boundary. No stair landing is inserted in
 // stairs[], which only covers the stepped upper aprons of enclosed doors.
 block(0,-D*.5,2*V,D)
 // Low retaining walls and a metal post on each side of the main portal.
 for(let side of [-1,1]){
  const u=side*(V-.156)
  b(u,.739,-D*.5,.291,1.179,D,0x564e43,granite11)
  for(let j=0;j<13;j++){
   const d=-D*(j+.5)/13
   for(let k=0;k<3;k++){
    const c=k===0?0x736c62:[0xc0b8ae,0xb7ada2,0xb4aaa0][(j*7+k*11)%3]
    b(u,.346+k*.371,d,.319,.361,D/13-.012,c,granite11)
   }
   b(u,1.323,d,.395,.123,D/13-.006,0xa09489,granite11)
  }
  b(u,1.244,-D*.5,.351,.037,D,0x534e47,metal,1)
  b(u,2.262,-.253,.13,2.461,.144,trim,metal)
  b(u,1.391,-.253,.248,.067,.243,dark,metal)
  b(u,2.119,-.178,.156,.878,.074,0x464849,metal,1)
  b(u,2.144,-.123,.39,.463,.046,0x585652,metal)
  metro7Decal(p,a,u,2.144,-.098,.376,.447,1032,352,288,384)
  for(let y of [1.705,2.915])bar(p(u,-.232,y),p(u,-.732,y-.512),.023,trim,metal,1)
  bar(p(u,-.732,1.316),p(u,-.732,2.413),.049,trim,metal,1)
  // Above-pavement stainless rails continue through the virtual plane.
  const rail=side*(W-.159)
  for(let q of [.158,.668]){
   bar(p(rail,-q,1.213),p(side*W,-q,1.098),.022,trim,metal,1)
   bar(p(side*W,-q,1.098),p(side*(W+.058),-q,1.098),.057,trim,metal,1)
  }
  bar(p(rail,-.067,1.205),p(rail,-.684,1.205),.037,0xc0bdb4,metro7Polish)
  bar(p(rail,-.676,1.205),p(rail,-2.522,H-.012),.038,0xc0bdb4,metro7Polish)
 }
 b(0,.707,-D+.131,2*W,1.174,.261,0x574f48,granite11)
 for(let j=0;j<5;j++){
  const t=(j-2)*2*W/5
  for(let k=0;k<3;k++)b(t,.346+k*.371,-D+.127,2*W/5-.009,.362,.319,k===0?0x6a645f:0xb3aa9e,granite11)
  b(t,1.323,-D+.127,2*W/5-.006,.123,.395,0xa69f95,granite11)
 }
 b(0,.222,.123,2*W,.097,.267,granite,granite11)
 b(0,.181,.356,2*W,.052,.213,0x766d61,granite11)
 for(let j=0;j<4;j++)b(0,.274,.021+j*.027,2*W,.009,.013,0x817363,metal,1)
 // Back-to-back station identity over the opening instead of a blind rear wall.
 b(0,3.249,-.264,2*V-.093,.507,.195,0x4e5251,metal)
 for(let t of [-1,1]){
  const pt=p(0,-.264+t*.106)
  const edge=wall(pt.x,pt.z,t===1?a:a+PI)
  for(let sign of [-1,1])edge.b(sign*1.242,3.242,0,2.469,.443,.021,0xc7c5ba,metal,1)
  metro7Decal(edge.p,edge.a,-1.243,3.245,.022,2.409,.306,0,218,1016,128)
  metro7Decal(edge.p,edge.a,1.243,3.245,.022,2.409,.306,1016,218,1016,128)
  b(0,3.477,-.264+.088*t,2*V-.055,.067,.083,0xbbbcb7,metal)
  b(t*1.104,2.989,-.264,1.074,.039,.111,0xf4eee0,light,1)
 }
 // Reuse the station's red M profile as a double-faced beacon.
 const mark=new T.Shape()
 for(let [i,[u,h]] of [[-.67,0],[-.37,.89],[0,.38],[.37,.89],[.67,0],[.426,0],[.302,.421],[0,.015],[-.302,.421],[-.426,0]].entries()){
  if(i)mark.lineTo(u,h);else mark.moveTo(u,h)
 }
 mark.closePath()
 const level=p(0,-.331,3.559)
 const beacon=mesh(new T.ExtrudeGeometry(mark,{depth:.129,bevelEnabled:true,bevelThickness:.012,bevelSize:.009,bevelSegments:1}),standard(0xcf1121,.249,.27,{emissive:0x65000b}),level.x,level.y,level.z)
 beacon.rotation.y=a
 for(let s of [-1,1])b(s*.406,3.532,-.267,.081,.143,.171,dark,metal,1)

 const pos=[],tone=[],dims=[],uv=[],fin=[],idx=[]
 function surface(P,c,k=0,lum=.72,r=[0,0,1,1]){
  const n=pos.length/3,col=C(c).multiplyScalar(lum)
  for(let j=0;j<4;j++){
   pos.push(...P[j]);tone.push(col.r,col.g,col.b);dims.push(W,D-.251);fin.push(k)
   uv.push((r[0]+2+((j===1||j===2)?r[2]-4:0))/2048,1-(r[1]+2+(j<2?r[3]-4:0))/1024)
  }
  idx.push(n,n+1,n+2,n,n+2,n+3)
 }
 const top=(u,d,y,w,l,...m)=>surface([[u-w*.5,d,y],[u+w*.5,d,y],[u+w*.5,d+l,y],[u-w*.5,d+l,y]],...m)
 const rise=(u,d,y,w,h,...m)=>surface([[u-w*.5,d,y],[u+w*.5,d,y],[u+w*.5,d,y+h],[u-w*.5,d,y+h]],...m)
 const flank=(u,d,y,l,h,...m)=>surface([[u,d,y],[u,d+l,y],[u,d+l,y+h],[u,d,y+h]],...m)
 const tread=.303,drop=.154,origin=.672
 top(0,0,0,W*2,.485,0x8d8177,4,.74)
 for(let j=0;j<3;j++){
  top(0,.485+j*.05,0,W*2,.022,0xe7c44b,1,.74)
  top(0,.507+j*.05,0,W*2,j===2?.065:.028,0x8d8177,4,.74)
 }
 let d=origin,y=0
 const rails=[]
 for(let run=0;run<2;run++){
  const n=run===0?15:14
  let start=d,startY=y
  for(let j=0;j<n;j++){
   rise(0,d,y-drop,2*W,drop,0x504136,0,.49)
   y-=drop
   top(0,d,y,W*2,.022,0x554f45,1,.49)
   top(0,d+.022,y,W*2,tread-.058,j%3===2?0xb1aba3:0xaaa49e,4,.619)
   top(0,d+tread-.036,y,W*2,.036,j===0||j===n-1?0xdab74f:0xbab6ad,3,.714)
   d+=tread
  }
  // Two angle sections above the nosings, interrupted at the intermediate
  // landing. The raised edges cast narrow dark bands across the treads.
  for(const center of [1.221,1.793]){
   const ramp=(u,w,h,c)=>{
    let h0=min(0,startY+h),h1=y+h
    surface([[u-w/2,start,h0],[u+w/2,start,h0],[u+w/2,d,h1],[u-w/2,d,h1]],c,3,.73)
   }
   ramp(center,.168,.017,0x88817a)
   for(let k of [-1,1]){
    let u=center+k*.084,d0=start
    ramp(u,.017,.069,0xc4c3b8)
    surface([[u,d0,min(0,startY+.069)],[u,d,y+.069],[u,d,y-.034],[u,d0,startY-.034]],0x645c54,3,.56)
   }
  }
  rails.push([start,startY+.927,d,y+.927])
  if(run===0){
   for(let m=0;m<4;m++)top(0,d+.345*m,y,2*W,.345,0x989085,4,.68)
   rails.push([d,y+.927,d+1.38,y+.927])
   d+=1.38
  }
 }
 top(0,d,y,W*2,1.545,0x8e857a,4,.65)
 rise(0,12.208,y,2*W,-y,0x69625a)
 for(let side of [-1,1]){
  flank(W*side,0,-4.52,D,4.52,0x6a5b51,0,.69)
  for(let j=0;j<14;j++)for(let k=0;k<9;k++)if(k<=j*.57+1)flank((W-.021)*side,.874*j,-.502*(k+1),.865,.49,[0xc5b6a7,0xc0af9f,0xbaaa9b][(k+2*j)%3],0,.68)
  for(let [d0,h0,d1,h1] of rails){
   if(h0>0){d0+=h0/(h0-h1)*(d1-d0);h0=0}
   let u=side*(W-.159)
   surface([[u,d0,h0],[u,d1,h1],[u,d1,h1-.062],[u,d0,h0-.062]],0x7b776f,3,.68)
   surface([[u-.029,d0,h0],[u+.029,d0,h0],[u+.029,d1,h1],[u-.029,d1,h1]],0xdadcd8,3,.72)
   for(let j=0;j<4;j++){
    let t=(j+.18)/4
    const z=d0+(d1-d0)*t
    rise(u,z,h0+(h1-h0)*t-1.116,.033,1.075,0x929695,3,.696)
    flank(u,z,h0+(h1-h0)*t-1.116,.039,1.075,0x878986,3,.736)
   }
  }
 }
 // Inner windbreaks at the foot of the two flights.
 for(let k=0;k<6;k++){
  const w=W/3,u=(k-2.5)*w
  rise(u,12.136,y,w-.028,2.422,0x43494a,6,.734)
  rise(u,12.105,y,w,.161,0xbbb4a5,3,.69)
  rise(u-.46*w,12.095,y,.056,2.43,0xc6c4b9,3,.698)
  rise(u,12.086,y+.628,w,.051,0x938f86,3,.67)
  rise(u+w*.334,12.06,y+.781,.034,.582,0xccc7bf,3,.82)
  rise(u,12.079,y+1.101,.34,.254,0xffffff,2,.94,[k<3?0:516,352,512,360])
  rise(u,12.073,y+1.789,w*.89,.128,0xffffff,2,.92,k<3?[0,108,512,104]:[512,0,512,104])
 }
 rise(0,12.072,y+2.341,2*W,.103,0xb9b4a9,3,.761)
 rise(0,10.804,y+2.916,2*W,-y-2.916,0x958778,0,.71)
 for(let m=0;m<5;m++)rise((m-2)*W*.4,10.772,y+2.929,W*.4-.021,.235,0x6b635c,0,.67)
 rise(0,10.738,y+2.922,1.59,.257,0x2b3134,1,.56)
 rise(0,10.718,y+2.945,1.49,.215,0xffffff,2,.94,[520,108,760,104])
 for(let k of [-1,1])rise(k*1.308,10.735,y+2.968,.815,.091,0xfff6d7,5,1.10)
 top(0,10.804,y+2.916,W*2,1.431,0x776f69,0,.51)
 const g=new T.BufferGeometry()
 for(const [k,data,s] of [['position',pos,3],['uv',uv,2],['tint',tone,3],['dimensions',dims,2],['finishType',fin,1]])g.setAttribute(k,new T.Float32BufferAttribute(data,s))
 g.setIndex(idx)
 let eye=p(0,0,H)
 let hall=mesh(g,metro7Interior,eye.x,eye.y,eye.z,scene,false)
 hall.receiveShadow=false;hall.rotation.order='YXZ';hall.rotation.y=a;hall.rotation.x=-PI/2
}
