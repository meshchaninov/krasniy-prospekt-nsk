// Retail objects in front of the parallax layer. Use the existing signage atlas.
const samples=Array.from({length:6},(_,i)=>plaque(104,206,(g,w,h)=>{
 const grad=g.createLinearGradient(0,0,w*.8,h)
 grad.addColorStop(0,['#161445','#55bed6','#ffbe91','#21214b','#0c2b49','#63529c'][i])
 grad.addColorStop(.48,['#843c9f','#2378a5','#d44960','#587da5','#239681','#df7883'][i])
 grad.addColorStop(1,'#101733');g.fillStyle=grad;g.fillRect(0,0,w,h)
 for(let j=0;j<7;j++){g.lineWidth=3;g.strokeStyle='#ffffff26';g.beginPath();g.arc(75,146,20+j*6,.7,5.94);g.stroke()}
 typeLine(g,'19:56',52,37,27,93,'white','normal')
 typeLine(g,'25 АВГУСТА',52,59,8,88,'white')
 g.fillStyle='#121417';g.fillRect(42,1,20,5)
 for(let t=0;t<4;t++){g.beginPath();g.fillStyle=['#2dc385','#5d7cee','#e4ac32','#d5e9ee'][t];g.arc(17+t*23,179,8,0,TAU);g.fill()}
 g.fillStyle='white';g.fillRect(33,199,38,2)
}))
const cards=['14 990','19 490','12 990','28 990','8 990','21 490','159','129','199','99'].map((cost,i)=>plaque(137,83,(g,w,h)=>{
 g.fillStyle=i%4===2?'#f6cf61':'#eae7dc';g.fillRect(0,0,w,h)
 g.fillStyle=i<6?'#292835':'#60452f';g.fillRect(0,0,w,19)
 typeLine(g,i>=6?['ЯБЛОКИ','АПЕЛЬСИНЫ','ГРУШИ','ЯБЛОКИ'][i-6]+'   /   КГ':'СМАРТФОН   •   '+(i%2?'128':'64')+' ГБ',68,10,11,121,'white')
 typeLine(g,cost+' ₽',67,45,30,123,'#201f1e')
 g.fillStyle='#312b24'
 for(let j=0;j<57;j+=2)g.fillRect(j+6,67,1+(j*i%4)*.29,10)
 typeLine(g,'00'+i+'41',104,71,11,47,'#222325')
}))
const bottleBody=new T.LatheGeometry([[0,0],[.029,0],[.035,.01],[.035,.195],[.034,.21],[.032,.216],[.017,.236],[.014,.25],[.014,.29],[.015,.294],[.015,.299],[0,.299]].map(v=>new T.Vector2(...v)),12)
const bustShape=new T.LatheGeometry([[0,0],[.083,.001],[.091,.012],[.088,.041],[.114,.114],[.122,.145],[.118,.165],[.061,.183],[.052,.222],[.051,.236],[.038,.239],[0,.238]].map(v=>new T.Vector2(...v)),19)
const fruit=new T.SphereGeometry(1,9,7),pendant=new T.OctahedronGeometry(1,0)
const enamel=standard(0xffffff,.23,.13,{envMapIntensity:1.14})
const glossy=standard(0xffffff,.41,.035)
function assortment(e,u,y,d,width,kind,idx){
 const {b,p,a,decal}=e
 const put=(g,m,x,h,depth,s,v,r,col)=>{let pt=p(x,depth,h);instance(g,m,pt.x,pt.y,pt.z,s,v,r,col,a,2)}
 const under=(x,thick,c)=>b(x,y+.007,d,thick,.014,.131,c,mat,2)
 const tag=(x,h,depth,k)=>{b(x,h,depth,.095,.061,.012,0xd4d5d2,mat,2);decal(x,h,depth+.007,.092,.057,cards[k])}
 const row=(n,doit)=>{for(let i=0;i<n;i++)doit(u+(i+.5-n/2)*width/n,i+idx*13,i)}
 if(kind==='phones'){
  row(max(1,floor(width/.264)),(x,k)=>{
   const scale=k%4===1?.94:1,screenH=.154*scale
   under(x,.119,0xf0eee7)
   b(x,y+.05,d-.021,.036,.08,.031,0xa3a5aa,metal,2)
   b(x,y+.116,d,.082*scale,screenH+.012,.014,0x20242d,metal,2)
   decal(x,y+.114,d+.008,.073*scale,screenH,samples[k%6])
   b(x,y+.031,d+.055,.011,.048,.01,0xdad8d2,metal,2)
   tag(x+.054,y+.043,d+.096,k%6)
  })
 }else if(kind==='jewels'){
  row(max(1,floor(width/.356)),(x,k)=>{
   const linen=k%3===1?0xe2d2b9:0x2a2426,gold=k%2?0xd6aa65:0xe9c588
   let size=k%2?.84:1
   under(x,.242,0x493d35)
   put(bustShape,mat,x,y+.013,d,size,size,.68*size,linen)
   const point=t=>p(x+size*.067*t,d+size*(.081-.058*t*t),y+.014+size*(.074+.118*t*t))
   for(let i=0;i<16;i++)bar(point(i/8-1),point(i/8-.875),.0028,gold,metal,2)
   put(pendant,metal,x,y+.01+.061*size,d+.084*size,.014,.023,.008,gold)
   put(pendant,enamel,x,y+.01+.059*size,d+.089*size,.008,.012,.005,k%3?0xece4d9:0x498481)
  })
 }else if(kind==='bottles'){
  row(max(1,floor(width/.092)),(x,k)=>{
   let high=.683+.072*(floor(k/4)%2),col=[0x342226,0x293427,0x55402a,0x282524][floor(k/5)%4]
   put(bottleBody,enamel,x,y,d,1,high,1,col)
   put(rod,mat,x,y+high*.092,d,.036,.108*high,.036,k%5?0xefe2c6:0x903d33)
   put(rod,metal,x,y+high*.28,d,.016,.038*high,.016,k%3?0x8b3032:0xd5ab64)
   b(x,y+.083*high,d+.036,.036,.012,.003,0x745142,mat,2)
  })
 }else if(kind==='grocer'){
  let N=max(1,floor(width/.52)),W=width/N
  row(N,(x,k)=>{
   let t=k%4
   for(let n=0;n<3;n++)b(x,y+.026+n*.038,d+.14,W-.011,.033,.02,0xa07341,mat,2)
   for(let s of [-1,1])b(x+s*(W/2-.023),y+.065,d,.022,.127,.296,0x9b6a3f,mat,2)
   for(let l=0;l<3;l++)for(let j=0;j<floor(W/.089);j++){
    let offset=sin(k*18+j*7+l*1.9),r=.041+.004*cos(k+j+3*l)
    put(fruit,glossy,x-W*.5+.063+j*.086+offset*.008,y+.123+l*.023+.01*offset,d+.077-.081*l,r,r*(t===2?1.27:1),r,C([0xad2920,0xf58421,0xb4ae36,0x79952c][t]).multiplyScalar(.94+.222*offset))
   }
   tag(x,y+.061,d+.162,6+t)
  })
 }
}

