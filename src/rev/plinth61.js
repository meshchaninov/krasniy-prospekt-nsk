// Ground-floor metalwork, honed paving and splayed supports at 179/2.
// The cladding modules follow the established six-course division. Joint,
// tread and metal trim profiles are interpretations at pedestrian scale.
// Soft loss of skylight against vertical stone. Use one texture and a
// shared quad batch, with separate end caps to keep the falloff metric.
const apron61=flat(0xffffff,{
 transparent:true,depthWrite:false,
 map:textureCanvas(256,128,(g,w,h)=>{
   const px=g.createImageData(w,h),a=px.data
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
     const dx=max(0,abs((i+.5)/w-.5)-.25)*4
     const dz=max(0,(j-6)/119)
     const d=hypot(dx,dz)
     const k=4*(j*w+i)
     a[k]=20;a[k+1]=17;a[k+2]=13
     a[k+3]=Math.round(255*(.3*exp(-d*17)+.215*exp(-d*4.6))*(1-T.MathUtils.smoothstep(d,.54,1)))
   }
   g.putImageData(px,0,0)
 })
})
function bookContact61(e,x,z,w,spread,y=.174){
 const edges=[x-w*.5-spread,x-w*.5,x+w*.5,x+w*.5+spread]
 const uv=[0,.25,.75,1]
 for(let i=0;i<3;i++){
   const l=edges[i],r=edges[i+1],fr=z+spread,back=z-.014
   e.face(apron61,[[l,y,fr],[r,y,fr],[r,y,back],[l,y,back]],0xffffff,[uv[i],0,uv[i+1],1])
 }
}
// Longitudinal section of a slab, profile in (height, depth) order.
// Preserve real floor texture pitch, including the horizontal tread.
function ledge61(e,x,w,profile,stone,t,shift=0){
 const l=x-w*.5,r=x+w*.5
 for(let i=1;i<profile.length;i++){
   const [y,z,a]=profile[i-1],[h,d,b,colour,material]=profile[i]
   const u=(l+shift)*.27,v=(z-y+shift)*.27
   e.face(material||honed,[[l,y,z],[r,y,z],[r,h,d],[l,h,d]],colour||stone,
     [u,v,u+w*.27,v+.27*hypot(d-z,h-y)],[a*t,a,b,b*t])
 }
}
function bookTreads61(e,x,w,n,first,pitch,top,rise,back){
 const count=Math.round(w/1.05),run=w/count
 for(let j=0;j<n;j++){
   const y=top+rise*j,z=first-j*pitch,depth=z-back
   // The inset core closes side returns and the deep joints between panels.
   e.b(x,y-.074,z-depth*.5-.012,w-.002,.127,depth-.016,0x4f4e49,patinated)
   for(let k=0;k<count;k++){
     const u=x+(k+.5)*run-w*.5
     const shade=[0x93918a,0x8d8d86,0x868680,0x8f8d89,0x95958d][(k+3*j)%5]
     const end=j===n-1?back:z-pitch
     ledge61(e,u,run-.005,[
       [y-rise-.003,z-.018,.35],[y-.044,z-.018,.69],
       [y-.041,z-.018,.27,0x343334,office],
       [y-.039,z-.004,.41],[y-.035,z,.76],
       [y-.006,z,.86],[y,z-.006,1.19],
       [y,z-.035,1.04],[y,z-.099,.95,0x444641,office],
       [y,z-.122,1.05],[y,end+.029,.72],[y,end,.42]
     ],shade,.978+.019*cos(k+3*j),j*1.17+k*.69)
     for(const d of [.043,.063,.083])
       e.b(u,y+.001,z-d,run-.014,.0027,.007,0x818180,metal,2)
     // Sandwiched edge returns, outside the dark core of each run.
     if(k===0||k===count-1){
       const side=k===0?-1:1
       e.b(u+side*(run*.5-.001),y-.032,z-depth*.5,.004,.059,depth-.009,shade,patinated,1)
     }
   }
 }
 bookContact61(e,x,first-.018,w,.39)
}
function bookSill61(e,x,w){
 const step=w/4
 for(let j=0;j<4;j++){
   const u=x-w*.5+step*(j+.5)
   const base=[0x646666,0x666667,0x706f6c,0x686767][(j+floor(x))%4]
   ledge61(e,u,step-.007,[
     [.155,.192,.34],[.193,.192,.49],[.202,.206,.63],
     [.367,.206,.96],[.374,.201,.97],[.379,.201,.51,0x41403e,office],
     [.383,.221,.52,0x393c3d,office],[.413,.221,.84,0x666c70,office],
     [.419,.217,.91,0x888e92,office],[.431,.048,.7,0x6d7478,office]
   ],base,.967,j*.341)
   // Weather seals at sill, weep openings with a folded rim.
   e.b(u,.434,.045,step-.008,.017,.029,0x353c3d,metal,1)
   for(const s of [-1,1]){
     const a=u+s*(step*.5-.136)
     e.b(a,.395,.222,.043,.008,.004,0x222421,mat,2)
     e.b(a,.401,.226,.049,.003,.013,0x84868a,metal,2)
   }
 }
 bookContact61(e,x,.201,w,.55)
}
function bookSupport(e,u,s){
 const lower=u+.434*s,upper=u-.368*s
 const ring=(x,y,w,d,round,z=.484)=>[
   [x-w+round,y,z+d],[x+w-round,y,z+d],
   [x+w,y,z+d-round],[x+w,y,z-d+round],
   [x+w-round,y,z-d],[x-w+round,y,z-d],
   [x-w,y,z-d+round],[x-w,y,z+d-round]
 ]
 // Distinct front, arris, side and rear normals on every course.
 function course(lo,hi,tone,ambient0,ambient1,mat,phase){
   for(let k=0;k<8;k++){
     const v=(k+1)%8,back=k===4?.58:k===0?1:.889
     const u0=.6*phase+k*.261+lower*.15,v0=lo[k][1]*.289+lower
     const du=.29*hypot(lo[k][0]-lo[v][0],lo[k][2]-lo[v][2])
     const dv=.29*hypot(hi[k][0]-lo[k][0],hi[k][1]-lo[k][1],hi[k][2]-lo[k][2])
     e.face(mat,[lo[k],lo[v],hi[v],hi[k]],tone,
       [u0,v0,u0+du,v0+dv],[ambient0*back,ambient0*back,ambient1*back,ambient1*back])
   }
 }
 const r=(y,inset)=>{
   const t=(y-.339)/4.098
   return ring(lower+(upper-lower)*t,y,.289+.094*t-inset,.349-inset,.008)
 }
 const base=(y,w,d)=>ring(lower,y,w,d,.012,.49)
 const shoe=[
   [base(.148,.375,.4),.24],
   [base(.198,.375,.4),.53,0x515150],
   [base(.206,.386,.414),.7,0x6c6b66],
   [base(.326,.386,.414),.88,0x706f6b],
   [base(.334,.379,.407),.99,0x696961],
   [base(.342,.379,.407),.52,0x282b2d,office],
   [base(.346,.391,.417),.4,0x4e5455,office],
   [base(.368,.391,.417),.73,0x747777,office],
   [base(.375,.386,.412),.99,0x848486,office],
   [r(.382,.011),.54,0x616261,office]
 ]
 for(let j=1;j<shoe.length;j++){
   const [lo,a]=shoe[j-1],[hi,b,tone,m]=shoe[j]
   course(lo,hi,tone,a,b,m||honed,4)
 }
 for(let j=0;j<6;j++){
   const y=j===0?.384:.339+j*.683,top=.339+(j+1)*.683
   const t=[0xbebbb3,0xc5c3be,0xc0bcb6,0xc8c6c1,0xc1bfb9][(floor(3*u)+j*3)%5]
   const a=j===0?.62:.93,b=j===5?.49:.94
   course(r(y-.004,.006),r(y+.004,.006),0x474341,.67,.67,office,j)
   course(r(y+.004,.006),r(y+.009,0),t,.61,a,honed,j)
   course(r(y+.009,0),r(top-.009,0),t,a,b,honed,j)
   course(r(top-.009,0),r(top-.004,.006),t,b,1.08,honed,j)
 }
 e.b(upper,4.413,.49,.925,.139,.853,0x616466,metal)
 e.b(upper,4.334,.49,.829,.023,.76,0x343739,metal,1)
 e.block(lower,.49,.68,.8)
 bookContact61(e,lower,.892,.76,.27)
}
