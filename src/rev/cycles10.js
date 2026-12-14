 // One indexed mesh per rack, built from continuous swept profiles. Local
 // coordinates are along the frame, above the pavement and across the bike.
 const spokes10=standard(0xffffff,.384,.39,{vertexColors:true,envMapIntensity:1.28})
 const steel10=standard(0xffffff,.313,.68,{vertexColors:true,envMapIntensity:1.36})
 const enamel10=standard(0xffffff,.461,.18,{vertexColors:true})
 let pile10=new Map()
 function wireTools10(x,z,a){
  const {p,block}=wall(x,z,a),pt=([u,y,s=0])=>p(u,s,.171+y)
  const alum=0xafaead,nickel=0x828380,black=0x202325,edge=0x444849
  function port(m){
   if(!pile10.has(m))pile10.set(m,{xyz:[],norm:[],rgb:[],indices:[]})
   return pile10.get(m)
  }
  function sweep(points,R,c,m=spokes10,n=9,flat=1,axis=V(0,1,0)){
   let P=points.map(pt),f=port(m),col=C(c),U=axis
   for(let i=0;i<P.length;i++){
     const v=P[i],forward=P[min(i+1,P.length-1)].clone().sub(P[max(0,i-1)]).normalize()
     if(abs(forward.dot(U))>.986)U=abs(forward.x)<.74?V(1,0,0):V(0,0,1)
     let S=forward.clone().cross(U).normalize()
     U=S.clone().cross(forward).normalize()
     let r=Array.isArray(R)?R[i]:R,base=f.xyz.length/3
     for(let j=0;j<n;j++){
       let b=TAU*j/n,ds=sin(b),du=cos(b)
       let q=v.clone().addScaledVector(S,r*ds).addScaledVector(U,r*flat*du)
       let normal=U.clone().multiplyScalar(du/flat).addScaledVector(S,ds).normalize()
       f.xyz.push(q.x,q.y,q.z);f.norm.push(...normal.toArray());f.rgb.push(col.r,col.g,col.b)
       if(i){let l=base+j,k=base+(j+1)%n;f.indices.push(l-n,k-n,l,k-n,k,l)}
     }
   }
  }
  const along=V(sin(a),0,cos(a))
  function loop(u,y,z,r,d,c,m=spokes10,start=0,end=TAU,n=52,profile=7){
    let arr=[]
    for(let i=0;i<=n;i++){let a=start+(end-start)*i/n;arr.push([u+r*cos(a),y+r*sin(a),z])}
    sweep(arr,d,c,m,profile,1,along)
  }
  const line=(a,b,r,c=black,m=spokes10,n=8)=>sweep([a,b],r,c,m,n)
  const cord=(P,r,c=black,m=enamel10,n=5,steps=13)=>{
   const curve=new T.CatmullRomCurve3(P.map(x=>new T.Vector3(...x)))
   sweep(curve.getPoints(steps).map(v=>v.toArray()),r,c,m,n)
  }
  function stub(x,y,z,w,h,d,c,m=spokes10){
    const t=pt([x,y,z]);box(t.x,t.y,t.z,w,h,d,c,a,m===enamel10?mat:metal,2)
  }
  function shade(x,z,w,h){
    let v=pt([x,0,z])
    instance(pl,touch10,v.x,.181,v.z,w,h,1,0xffffff,floorRot(a),2)
  }
  return {alum,nickel,black,edge,block,sweep,loop,line,cord,stub,shade}
 }
 function store10(){
   for(let [m,f] of pile10){
     const g=new T.BufferGeometry()
     for(let [attr,src] of [['position',f.xyz],['normal',f.norm],['color',f.rgb]])g.setAttribute(attr,new T.Float32BufferAttribute(src,3))
     g.setIndex(f.indices);g.computeBoundingSphere()
     const obj=mesh(g,m);obj.boundingSphere=g.boundingSphere;batches.push([obj,2])
   }
   pile10.clear()
 }
 const touch10=flat(0xffffff,{map:contact,transparent:true,depthWrite:false,opacity:.57})
 function rails10(x,z,a){
   const {sweep,line,stub,shade}=wireTools10(x,z,a)
   for(let j=0;j<5;j++){
     const z=.74*j,P=[[.47,0,z],[.47,.35,z],[.47,.48,z]]
     for(let k=1;k<=40;k++)P.push([.47*cos(k*PI/40),.481+.46*sin(k*PI/40),z])
     P.push([-.47,.35,z],[-.47,0,z])
     sweep(P,.026,0x777d7a,steel10,16,1,V(sin(a),0,cos(a)))
     for(let s of [-1,1]){
       let u=s*.47
       stub(u,.011,z,.136,.022,.134,0x45494a)
       shade(u,z,.263,.24)
       line([u,.016,z],[u,.044,z],.034,0x696b69,steel10,16)
       for(let k of [-1,1])for(let h of [-1,1])line([u+k*.047,.017,z+h*.047],[u+k*.047,.034,z+h*.047],.0088,0x969695,steel10,6)
       if(j%3===0)line([u,.32,z],[u,.356,z],.0267,0x47494a,enamel10,16)
     }
   }
 }
 let bikeNo10=0
 function cycle(x,z,a,tone){
  const {sweep,line,loop,cord,shade,block,alum,nickel,edge,black,stub}=wireTools10(x,z,a)
  block(0,0,1.747,.396)
  const variant=bikeNo10++%3,low=variant===2,red=0x71120c,ochre=0xf49b22
  const yf=low?.672:.811,ys=low?.595:.755,paint=enamel10
  for(let h of [-.521,.521]){
   const rear=h<0
   loop(h,.346,0,.324,.022,0x1c1d1b,enamel10,0,TAU,64,12)
   loop(h,.346,0,.302,.0115,0x565b5e,steel10,0,TAU,64)
   for(let s of [-1,1]){
    let accent=variant===0?0xc7baa0:0x595755
    loop(h,.346,s*.0194,.314,.0018,accent,enamel10,0,TAU,57,4)
    loop(h,.346,s*.011,.299,.002,alum,spokes10,0,TAU,57,4)
    line([h,.346,.024*s],[h,.346,.033*s],.033,edge)
    line([h,.346,.048*s],[h,.346,.064*s],.012,nickel,steel10,6)
    if(variant!==1) {
     const start=rear?.69:.37,end=rear?3.49:2.53
     loop(h,.346,s*.013,.369,.014,0x2c2f31,enamel10,start,end,27)
     let b=rear?3.196:.601
     line([h,.346,.056*s],[h+.366*cos(b),.346+.366*sin(b),s*.021],.0026,alum)
    }
   }
   line([h,.346,-.053],[h,.346,.052],.018,alum)
   for(let j=0;j<32;j++){
    const b=TAU*j/32+.154,phi=b+(j%4<2?.91:-.91)
    const r=[h+.027*cos(phi),.346+.027*sin(phi),j%2?.027:-.027]
    line(r,[h+.297*cos(b),.346+.297*sin(b),0],.00129,j%2?0xbec0bc:0x7d7d7b,steel10,4)
   }
   const angle=(rear?1.22:4.8)+variant*.6
   line([h+.266*cos(angle),.346+.266*sin(angle),0],[h+.298*cos(angle),.346+.298*sin(angle),0],.0034,black)
   if(variant!==1)line([h-.19,.322,.004],[h-.19,.385,.004],.011,ochre,paint)
   shade(h,0,.36,.138)
  }
  // Replace the rigid stick saddle with a narrow nose, stitched sides and sprung rails.
  const sy=low?.871:variant===1?.966:.927
  for(let s of [-1,1]){
    cord([[-.32,sy-.029,s*.043],[-.246,sy-.059,s*.022],[-.137,sy-.022,s*.023]],.0042,alum)
    sweep([[-.521,.346,s*.051],[-.446,.59,s*.044],[-.202,ys,s*.012]],[.011,.0105,.012],tone,paint)
    line([-.52,.346,.054*s],[-.062,.297,.036*s],.012,tone,paint)
    sweep([[.521,.346,.052*s],[.469,.42,.048*s],[.389,.678,.044*s],[.352,.713,0]],[.01,.016,.019,.021],variant===1?edge:tone,paint)
    line([.43,.543,.046*s],[.412,.601,.046*s],.0187,nickel)
  }
  sweep([[-.357,sy+.004,0],[-.339,sy+.007,0],[-.298,sy+.008,0],[-.251,sy,0],[-.191,sy-.004,0],[-.121,sy-.001,0],[-.101,sy,0]],[.009,.062,.079,.067,.036,.028,.002],0x231f1d,paint,15,.414)
  line([-.19,ys-.064,0],[-.245,sy-.048,0],.0154,nickel,steel10)
  line([-.063,.296,0],[-.201,ys+.021,0],.0185,tone,paint)
  line([-.195,ys+.013,0],[-.201,ys+.034,0],.0216,black)
  sweep([[-.064,.297,0],[.123,.485,0],[.353,.729,0]],[.026,.025,.028],tone,paint,12,1.19)
  line([-.193,ys,0],[.329,yf,0],.018,tone,paint)
  line([.365,.687,0],[.312,.853,0],.024,tone,paint,11)
  line([.313,.84,0],[.292,.923,0],.017,black)
  line([.307,.859,0],[.302,.877,0],.021,nickel,steel10)
  line([.294,.906,0],[.381,.955,0],.018,edge)
  // Brake cables, shifter housings, bell and independent grip collars.
  for(let s of [-1,1]){
   cord([[.38,.955,0],[.381,.958,s*.102],[.355,.979,s*.19],[.334,.986,s*.303]],.012,edge)
   line([.359,.979,s*.185],[.331,.987,s*.316],.018,black,paint,12)
   line([.36,.978,s*.174],[.358,.979,s*.193],.019,alum,steel10)
   line([.333,.987,s*.314],[.329,.988,s*.32],.018,edge)
   sweep([[.331,.987,s*.316],[.328,.988,s*.323],[.327,.988,s*.326]],[.018,.017,.001],black,paint,12)
   line([.366,.972,s*.161],[.415,.954,s*.193],.011,black)
   cord([[.413,.955,s*.189],[.425,.945,s*.202],[.401,.946,s*.275]],.0065,edge)
   cord([[.405,.955,s*.184],[.47,.884,s*.117],[.427,.754,s*-.056],s===1?[.132,.519,-.023]:[.451,.57,.057]],.0034,black)
   line([.072,.434,s*.026],[.187,.55,s*.026],.0036,low?0xe9d7c4:0xaaa499,paint)
  }
  line([.368,.96,-.128],[.368,.995,-.128],.012,edge)
  line([.368,.985,-.128],[.368,1.005,-.128],.025,nickel,steel10,13)
  // Wheel cassette, spider and chain tensioner.
  line([-.062,.296,-.083],[-.062,.296,.086],.036,black)
  for(let j=0;j<5;j++){
    const b=j*TAU/5
    line([-.062,.296,.069],[-.062+.076*cos(b),.296+.076*sin(b),.069],.011,nickel)
    loop(-.521,.346,.031+j*.004,.066-j*.006,.0047,nickel,steel10,0,TAU,24,5)
  }
  loop(-.062,.296,.068,.079,.007,edge)
  loop(-.062,.296,.071,.084,.0027,alum)
  loop(-.449,.215,.072,.021,.005,nickel,steel10,0,TAU,18,5)
  line([-.521,.346,.06],[-.449,.215,.072],.013,edge)
  cord([[-.06,.378,.064],[-.538,.402,.044],[-.573,.349,.044],[-.551,.289,.048],[-.45,.195,.074],[-.06,.214,.066]],.0047,0x5d5548,steel10,6,38)
  for(let s of [-1,1]){
   let u=-.062+s*.171*cos(1.04+variant*.89),y=.296+s*.171*sin(1.04+variant*.89)
   line([-.062,.296,.085*s],[u,y,.085*s],.012,nickel)
   stub(u,y,.141*s,.084,.021,.102,black)
   for(let b of [-1,1])stub(u+b*.043,y,.141*s,.004,.011,.063,ochre,paint)
  }
  stub(-.238,sy-.096,0,.033,.039,.059,black,paint)
  stub(-.256,sy-.096,0,.008,.032,.054,red,paint)
  line([-.223,sy-.093,0],[-.254,sy-.093,0],.018,edge)
  // A cable lock goes around the rear stay and left rack post.
  cord([[-.346,.501,.071],[-.427,.482,.037],[-.559,.48,-.14],[-.473,.46,-.193],[-.324,.462,-.089],[-.311,.491,.051],[-.346,.501,.071]],.0097,0x141416,paint,8,26)
  line([-.34,.499,.074],[-.395,.49,.053],.015,black)
  if(variant===0){
    for(let s of [-1,1]){
     line([-.52,.346,s*.059],[-.586,.75,s*.066],.007,edge)
     line([-.571,.747,s*.066],[-.2,.753,s*.017],.006,edge)
     line([-.698,.748,s*.065],[-.368,.748,s*.065],.007,edge)
    }
    for(let j=0;j<4;j++)line([-.698+j*.108,.748,-.065],[-.698+j*.108,.748,.065],.005,edge)
    stub(-.699,.74,0,.025,.034,.084,black)
    stub(-.714,.74,0,.008,.031,.08,red)
    for(let s of [-1,1])line([-.684,.748,.051*s],[-.521,.346,.057*s],.0055,edge)
  }
 }


