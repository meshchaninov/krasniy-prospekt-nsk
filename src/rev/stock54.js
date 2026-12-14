// Recessed shop fittings are opaque world geometry behind the planar
// glass. Keep the ceiling light inside the cabinet when the street goes dark.
function stock54(e,i,kind,x,z,w,B,door){
 const {p,face,panel,b,decal}=e
 const mat54=stock54.fill??=standard(0xffffff,.58,.07)
 mat54.customProgramCacheKey=()=>'shop54'
 mat54.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
     'outgoingLight+=diffuseColor.rgb*(.31+.17*normal.y);\n#include <opaque_fragment>')
 }
 const small=(x,y,z,w,h,d,c)=>b(x,y,z,w,h,d,c,mat54,1)
 function object(g,u,y,t,r,h,d,c,m=mat54){
   let q=p(u,t,y)
   instance(g,m,q.x,y,q.z,r,h,d,c,e.a,1)
 }
 function paper(x,y,z,W,H,code,depth=.015){
   const poster=print22(code)
   small(x,y,z-depth/2,W+.014,H+.014,depth,0x302e28)
   decal(x,y,z+.002,W,H,poster)
   for(let s of [-1,1])bar(p(x+s*.34*W,z,y+H/2),p(x+s*.34*W,z,2.892),.006,0x4e483d,metal,2)
 }
 function table(u,y,d,W,D,tone){
   small(u,y-.029,d,W,.058,D,tone)
   for(let s of [-1,1]){
     small(u+s*(W*.5-.044),B+(y-B)*.5,d,.062,y-B,D-.076,0x4a4540)
     small(u+s*(W*.5-.044),B+.042,d,.089,.084,D-.033,0x292622)
   }
 }
 function strip(x,y,z,w){
   b(x,y,z,w,.038,.089,0x594e43,metal,1)
   b(x,y-.018,z+.027,w-.03,.013,.052,0xf6dcac,light,1)
 }
 if(i===5)optics54(e,x,B+.096,z-.226,w-.204,1.942,0)
 if(i===4){
   const U=x-.805
   small(U,1.027,z-.558,.34,1.411,.321,0xaaa693)
   small(U,1.747,z-.55,.369,.03,.349,0xd6c7b5)
   paper(U,2.01,z-.212,.375,.53,'cv')
   const r=x+.77
   for(let k=0;k<5;k++){
     small(r,1.01+k*.263,z-.399,.354,.024,.201,0x847664)
     for(let l=0;l<=1;l++){
       const a=r+(l-.5)*.164
       object(taperCup,a,1.094+k*.263,z-.377,.06,.133,.066,l?0x879c8d:0xddd7c2)
       object(rod,a,1.16+k*.263,z-.377,.059,.023,.066,0xb1ada4)
     }
   }
 }
 if(i===2){
   for(let s of [-1,1]){
    const u=x+s*.826
    small(u,1.316,z-1,.112,1.958,.144,0xd5d8cf)
    small(u,2.285,z-1,.089,.046,.136,0xaa1d27)
    small(u,1.089,z-.977,.222,1.285,.046,0x827f7a)
    small(u,.349,z-.981,.258,.12,.325,0x38393c)
   }
   for(let j=0;j<3;j++){
    const d=.073*cos(j*2.094)
    const stamp=plaque(170,170,(g,W,H)=>{
      g.translate(85,85);g.rotate(.785);g.fillStyle=['#00865a','#dd2220','#83be31'][j];g.fillRect(-59,-59,118,118)
    })
    decal(x-.803+d,1.242+j*.256,z+.008,.271,.27,stamp)
   }
 }
 if(i===3){
   const d=z-.622
   table(x,.914,d,w-.25,.68,0x704329)
   assortment(e,x,.928,d+.082,w-.31,'grocer',17)
   table(x,1.377,d-.164,w-.243,.411,0x866146)
   assortment(e,x,1.389,d-.143,w-.337,'grocer',15)
   small(x,1.363,d+.052,w-.231,.077,.014,0xc2b596)
   strip(x,1.328,d+.036,w-.261)
   const placard=plaque(392,470,(g,W,H)=>{
     g.fillStyle='#6ec5d5';g.fillRect(0,0,W,H)
     g.fillStyle='#de3142';g.beginPath();g.moveTo(0,76);g.lineTo(W,41);g.lineTo(W,138);g.lineTo(0,173);g.fill()
     g.save();g.translate(196,112);g.rotate(-.09);typeLine(g,'ВЫГОДНО',0,0,63,311,'#fff7da');g.restore()
     typeLine(g,'БМК МАРКЕТ',196,33,25,290,'#232e3b')
     tile22(g,12,0,193,392,278)
   })
   const U=x+.365
   small(U,2.162,z-.124,.879,1.058,.016,0x41362f)
   decal(U,2.163,z-.113,.873,1.046,placard)
   for(let s of [-1,1])bar(p(U+s*.298,z-.126,2.682),p(U+s*.298,z-.126,3.058),.006,0xb5aea1,metal,2)
   // Radial strips in the upper fanlight.
   for(let j=0;j<7;j++){
     const point=k=>[x+1.047*cos(k*PI/7),2.904+.971*sin(k*PI/7),z-.049]
     face(office,[[x+.008,2.872,z-.049],point(j),point(j+1),[x-.008,2.872,z-.049]],[0x0c9255,0xbc241d,0x5e9c36,0xf34124][j%4])
   }
 }
 if(i===0||i===6){
   // Tall cold case returns on both sides of the central aisle.
   for(let s of [-1,1]){
     const u=x+s*(w/2-.196),t=z-.795
     small(u,1.342,t,.373,2.014,.688,i===6?0x52292c:0x78877d)
     for(let k=0;k<6;k++){
       const y=.678+k*.261
       small(u,y,t+.464,.364,.023,.241,0xc2c0b1)
       for(let j=0;j<4;j++){
         if((3*k+j+s)%11===0)continue
         const a=u+(j-1.5)*.081,H=.12+.058*cos(k*14+j*.41)**2
         const tint=i===6?[0xa84435,0x8a3831,0xaf6650,0x97301d][(k+s+5)%4]:[0x468495,0x819c70,0xc8cabc,0x749487][(k+s+5)%4]
         if(i===6){
           object(rod,a,y+.105,t+.513,.033,.194,.034,tint)
           object(rod,a,y+.105,t+.514,.034,.064,.035,0xdfb16b)
           object(lampGlobe,a,y+.199,t+.513,.033,.022,.034,tint)
         }else{
           small(a,y+.014+H*.5,t+.511,.076,H,.08,0xebeadf)
           small(a,y+.064,t+.554,.076,.04,.012,tint)
         }
       }
       small(u,y-.018,t+.588,.122,.043,.009,0xece2ad)
     }
     strip(u,2.153,t+.505,.364)
   }
 }
 if(kind==='coffee'){
   if(i===7){
     const art=plaque(490,598,(g,W,H)=>{
      g.fillStyle='#511e1a';g.fillRect(0,0,W,H)
      tile22(g,8,11,161,468,372)
      typeLine(g,'SKURATOV',245,57,46,419,'#ffe2b6')
      typeLine(g,'КОФЕ С СОБОЙ',245,121,39,418,'#fff8e4','600')
      typeLine(g,'КРАСНЫЙ ПРОСПЕКТ  159',245,568,20,401,'#efc59a')
     })
     decal(x,1.877,z-.029,1.463,1.79,art)
     small(x,1.877,z-.049,1.477,1.804,.026,0x3d3027)
   }else{
     const U=i===8?x:x-.813,d=z-.551,W=i===8?w-.23:.547
     table(U,.984,d,W,.615,0x633f2f)
     for(let j=0;j<(i===8?3:1);j++){
       const a=U+(i===8?(j-1)*.421:0),t=d+.073*cos(5*j)
       object(taperCup,a,1.049,t,.05,.126,.05,j===1?0x88372e:0xd5c6af)
       object(rod,a,1.046,t,.045,.054,.045,0x614031)
       object(rod,a,1.119,t,.053,.015,.053,0x282723)
       object(rod,a,1.129,t,.049,.006,.049,0x433b35)
       object(rod,a,1.187,t-.021,.004,.121,.004,0xd1c2a9)
     }
     if(i===8){
       let U=x+.21
       small(U,1.089,d+.151,.189,.21,.027,0x37302a)
       decal(U,1.09,d+.166,.172,.203,print22('sv'))
       for(const s of [-1,1]){
         const u=x+s*.341,y=2.155+s*.107
         bar(p(u,d,y),p(u,d,2.979),.009,0x363331,mat,1)
         object(shadeCone,u,y,d,.145,.201,.145,0x98613c)
         object(lampGlobe,u,y-.103,d,.068,.075,.068,0xffdd9e,light)
       }
     }
   }
 }
 if(kind==='book')library54(e,i,x,z,w,B,small,strip)
 if(kind==='fabric')textile54(e,i,x,z,w,B,small,object,strip)
}

