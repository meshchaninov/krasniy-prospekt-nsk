// Visual references for the arch lettering, entrance number, panel direction and bridge banner
// https://novosibirsk-history.ru/projects/metro/stantsiya-zaeltsovskaya/
// https://nsk.novosibdom.ru/node/2338
// Granite landing and replacement lettering at entrance 4
// https://gorsite.ru/news/transport/v_novosibirske_dosrochno_otkryli_vkhod_stantsii_metro_zaeltsovskaya/
// Original geometry and graphics. Vestibule layout, fittings and prints are illustrative.
{
const txt=read('metro7.js')
swap('const subwayTile=','function metro(x,z,a,num)',txt)
sub(' b(0,2.24,.385,2*v,4.22,.122,0x1d201d)',`
 b(0,2.24,.385,2*v,4.22,.122,0x1d201d)
 if(num<=2){
  // Freestanding pavilions continue around the corner. Keep the existing rear block.
  b(0,2.21,.357,2*v,4.079,.566,0x6f706b,archSkin)
  for(let s of [-1,1]){
   const x=s*(v+.013)
   b(x,.547,-1.903,.054,.718,4.994,0x938877,archSkin)
   b(x,.917,-1.903,.058,.031,4.994,0x908575,metal,1)
   for(let i=0;i<9;i++){
    let y=1.11+i*.377
    for(let j=0;j<5;j++){
     const tone=0xc8c4bd+0x010101*((3*j+7*i)%15)
     b(x,y,-3.874+j*.991,.035,.372,.985,tone,archSkin)
    }
   }
   for(let h of [4.27,4.357])b(x,h,-1.909,.107,.056,5.011,0xa3a49f,metal)
   b(x,4.221,-1.908,.079,.037,4.997,0x3c4040,metal)
   b(x,2.566,.611,.091,3.353,.076,0xc9c4bc,archSkin)
   // Metal intake louvres and rainwater leader at the back edge.
   for(let j=0;j<2;j++){
    let t=-3.373+1.028*j
    b(x+s*.031,3.151,t,.041,.674,.912,0xa9a9a5,metal,1)
    b(x+s*.056,3.151,t,.012,.631,.876,0x2f3332,mat,1)
    for(let k=0;k<11;k++)b(x+s*.073,2.878+k*.054,t,.039,.019,.857,0x797f7e,metal,1)
    b(x+s*.091,3.151,t,.021,.652,.024,0x939590,metal,1)
   }
   const tx=v-.224
   bar(p(s*tx,-4.456,.35),p(s*tx,-4.456,4.344),.056,0x8e9290,metal,1)
   for(let y of [.641,1.782,2.92,4.11]){
    bar(p(s*tx,-4.456,y-.022),p(s*tx,-4.456,y+.022),.064,0x585b5b,metal,1)
    b(s*tx,y,-4.421,.052,.039,.085,0x6f6f6b,metal,1)
   }
  }
  b(0,.548,-4.398,2*v,.724,.046,0x938877,archSkin)
  for(let i=0;i<9;i++){
   const n=Math.round(2*v/1.05)
   for(let j=0;j<n;j++)b((j+.5-n*.5)*2*v/n,1.11+i*.377,-4.387,2*v/n-.006,.371,.029,0xd2cfc6,archSkin,1)
  }
  b(0,4.346,-4.398,2*v+.097,.107,.078,0x91928d,metal)
 }
`)
swap(' b(mid,1.97,.452,half*2',' for(let y of [.406,2.44,2.52,3.52])b(mid',`
 metro7Hall(p,a,mid,half,side,num)
 for(let q of [-1,1]){
  b(mid+q*(half-.028),1.944,.748,.044,3.107,.47,0x999a96,metal)
  b(mid+q*half,1.925,1.036,.085,3.17,.142,silver,metal)
  b(mid+q*(half-.047),1.942,1.092,.012,3.046,.021,0x292f2e,mat,2)
 }
 b(mid,.407,.903,2*half,.022,.293,0x777775,metal)
 b(mid,3.502,.898,2*half,.025,.282,0x716c65,metal)`)
swap(' b(u,1.45,1.024,w-.056',' // Stone shoulders of the arch.',`
 b(u,1.45,1.024,w-.056,1.98,.023,0xb5c0c8,metro7Leaf)
 b(u,3.01,1.02,w-.05,.94,.025,0xc8d6df,metro7Leaf)
 metro7Door(b,p,a,u,w,side,num)
 }
 for(let y of [2.395,2.561,3.475])b(mid,y,1.089,half*2,.014,.022,0x393b37,metal,1)
 // Fine joints along the stone voussoirs and a bronze drip edge.
 const rim=t=>p(mid-half*cos(t),1.171,3.528+.784*sin(t))
 for(let j=0;j<32;j++){
  let t=j*PI/32
  bar(rim(t),rim(t+PI/32),.009,0x948879,metal,1)
  if(j%4===0&&j!==0)bar(rim(t),p(mid-(half+.074)*cos(t),1.172,min(4.301,3.529+.843*sin(t))),.003,0x75695e,mat,2)
 }`)
swap(' label(mid,3.812,.71,half',' for(let j of [-1,0,1]){\n let width=j?v-hub-half:',`
 const signW=min(2.477,half*1.737)
 b(mid,3.784,.732,signW+.047,.283,.074,0x77786f,metal)
 metro7Decal(p,a,mid,3.784,.77,signW,.251,side>0?1016:0,218,1016,128)
 for(let s of [-1,1])b(mid,3.784+s*.134,.773,signW+.023,.014,.027,0xa7a89e,metal,1)
 b(mid,4.065,.828,.375,.095,.198,0x545756,metal)
 b(mid,4.044,.926,.314,.061,.022,0xe5e0cb,light)
 b(mid,4.013,.837,.324,.013,.114,0xffe8c4,light)
 for(let i of [-1,1])b(mid+i*.195,4.062,.828,.016,.114,.226,0x737674,metal,1)
 }`)
swap(' if(j){block(u,.78,width,1);bar',' b(0,4.38,1.306,v*2+.38',`
 b(u,.911,1.189,width-.009,.021,.035,0x6d6862,metal,1)
 b(u,.416,1.197,width-.009,.032,.027,0x413d36,metro7Step,1)
 for(let edge of [-1,1])b(u+edge*(width/2-.021),2.621,1.176,.027,3.38,.013,0xbcb5a9,archSkin,1)
 if(j){
  block(u,.78,width,1)
  bar(p(u,1.15,2.97),p(u,2.56,4.38),.062,silver)
  b(u,3.045,1.193,.262,.343,.049,0x838380,metal)
  b(u,4.287,2.494,.341,.038,.315,0x7b8081,metal)
  for(let l of [-1,1])for(let t of [-1,1]){
   bar(p(u+l*.097,1.208,3.045+t*.122),p(u+l*.097,1.231,3.045+t*.122),.015,silver,metal,2)
   bar(p(u+l*.111,2.486+t*.105,4.26),p(u+l*.111,2.486+t*.105,4.28),.015,silver,metal,2)
  }
  b(u,1.806,1.199,.314,.407,.037,0x5e5d55,metal)
  metro7Decal(p,a,u,1.806,1.22,.29,.384,1032,352,288,384)
  for(let t of [-1,1])for(let k of [-1,1])bar(p(u+t*.128,1.22,1.806+k*.173),p(u+t*.128,1.227,1.806+k*.173),.006,silver,metal,2)
 }else{
  // Tamper-resistant enamel line strip and station plate on the centre pier.
  b(0,1.825,1.199,.713,.673,.041,0x555953,metal)
  b(0,1.825,1.222,.695,.656,.012,0xb6b2a5,metal)
  metro7Decal(p,a,0,1.826,1.23,.664,.617,1328,352,712,661)
  b(0,2.304,1.2,.77,.235,.036,0x5d5d54,metal)
  metro7Decal(p,a,0,2.304,1.221,.742,.208,0,740,985,272)
  for(let k of [-1,1])for(let t of [-1,1])bar(p(k*.344,1.224,1.825+t*.317),p(k*.344,1.236,1.825+t*.317),.007,silver,metal,2)
 }
 }
 // Service access to the canopy ends, pressed drip rail and recessed linear lights.
 for(let k of [-1,1]){
  let u=k*(v+.199)
  b(u,4.86,1.311,.017,.779,2.961,0x7b878a,metal)
  for(let i=0;i<6;i++){
   let s=.108+i*.49
   b(u+k*.013,4.862,s,.014,.739,.012,0x424d4f,metal,1)
   for(let j of [-1,1])bar(p(u+k*.014,s+.036,4.862+j*.334),p(u+k*.029,s+.036,4.862+j*.334),.008,silver,metal,2)
  }
  for(let y of [4.475,5.249])b(u, y,1.308,.056,.04,3.051,0xa6acad,metal)
  b(u,4.86,2.827,.062,.834,.042,0xb9bab5,metal)
  b(k*v*.48,4.269,1.792,1.484,.052,.246,0x63635f,metal)
  b(k*v*.48,4.239,1.792,1.414,.019,.198,0xd4d6cb,metal)
  for(let r of [-1,1])b(k*v*.48,4.227,1.792+r*.047,1.361,.012,.059,0xe4e2d6,light)
  for(let i=0;i<13;i++)b(k*v*.48+(i-6)*.105,4.218,1.792,.009,.009,.189,0xabab9f,metal,2)
 }
 for(let h of [4.454,5.275]){
  b(0,h,2.838,2*v+.394,.047,.037,0xb4b7b6,metal)
  for(let i=-11;i<=11;i++)bar(p(i*v/11,2.85,h),p(i*v/11,2.865,h),.008,0x74766f,metal,2)
 }
 b(0,4.332,2.822,2*v+.391,.031,.037,0x62686a,metal)
 b(0,4.391,2.842,2*v+.39,.076,.009,0xa6acad,metal)
 b(0,4.298,2.786,2*v+.39,.044,.019,0x909598,metal)
 for(let i of [-1,1]){
  b(i*.355,5.54,2.162,.062,.577,.061,0x77736a,metal)
  b(i*.355,5.295,2.155,.206,.043,.231,0x615e59,metal)
 }
`)
sub(' b(0,.294+k*.094,2.194-k*.438,2*v,.022,.041,silver,metal)',`
 const near=2.194-k*.438,height=.302+k*.094
 b(0,height-.027,near,2*v,.045,.031,0x605c58,metal)
 b(0,height-.007,near,2*v,.013,.041,0xb4afa5,metro7Polish)
 let count=2*Math.ceil(v/.857)
 for(let i=0;i<count;i++){
  let span=v*2/count,u=-v+(i+.5)*span,w=k?.59:.412
  const value=0x858177+0x010101*((i*23+k*11)%13)
  b(u,height+.002,near-w/2-.011,span-.004,.009,w-.002,value,metro7Step)
  b(u,height-.047,near+.003,span-.004,.087,.013,value,metro7Step)
 }
 for(let i=0;i<3;i++)b(0,height+.008,near-.034-.013*i,2*v-.023,.004,.006,0x514f4a,mat,1)
 if(k){
  for(let j of [-1,1]){
   b(j*v*.48,height+.009,1.324,2*half-.043,.008,.428,0x343536,metal)
   for(let i=0;i<23;i++)b(j*v*.48,height+.015,1.129+i*.017,2*half-.062,.006,.009,0x656865,metal,1)
   for(let i of [-1,0,1])b(j*v*.48+(half-.029)*i,height+.017,1.321,.015,.007,.421,0x7f7b70,metal,1)
  }
 }`)
}
