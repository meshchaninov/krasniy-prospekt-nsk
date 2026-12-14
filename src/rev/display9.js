// A shared sheet for dimensional display graphics. All graphics are original.
// The numbers and product names dress the scene and are not a stock catalogue.
const shopPrint9=textureCanvas(1536,1200,(g,w,h)=>{
 g.fillStyle='#fff';g.fillRect(0,0,w,h)
 function cell(x,y,w,h,fill,draw){
  g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip()
  g.fillStyle=fill;g.fillRect(0,0,w,h);draw();g.restore()
 }
 const text=(s,x,y,size,width,c,b='bold',font='Arial')=>typeLine(g,s,x,y,size,width,c,b,font)
 const names=['РИСЛИНГ','МЕРЛО','МУСКАТ','САПЕРАВИ','ШАРДОНЕ','КУПАЖ','КАБЕРНЕ','АЛИГОТЕ','ПИНО НУАР','СОВИНЬОН','МАЛЬБЕК','СИРА']
 for(let i=0;i<12;i++){
  const x=i%6*160,y=floor(i/6)*204
  const paper=['#fbecce','#e8d5b4','#392f2e','#842c36','#fcf9ea','#c8b17b','#202628','#b9baa0','#f7ecdc','#f1efd6','#6e1f25','#f1e0be'][i]
  const ink=[2,3,6,10].includes(i)?'#f7e7bc':'#352925',gold=[1,4,8].includes(i)?'#8e3326':'#ae8244'
  cell(x,y,156,200,paper,()=>{
   g.strokeStyle=gold;g.lineWidth=1.5
   if(i%4!==1)g.strokeRect(7,7,142,186)
   text(['ВИНОГРАДНИКИ','КОЛЛЕКЦИЯ','РЕЗЕРВ','СЕЛЕКЦИЯ'][i%4],78,23,11,122,ink,'normal','Georgia')
   if(i%3===0){
    g.lineWidth=2
    for(let j=0;j<4;j++){g.beginPath();g.arc(78,70,28-j*3,.02,TAU);g.stroke()}
    text('✦',78,70,40,54,ink)
   }else if(i%3===1){
    g.fillStyle=gold
    for(let j=0;j<6;j++){
     g.beginPath();g.moveTo(20,88+j*3);g.quadraticCurveTo(79,32+j*6,143,84+j*4);g.stroke()
    }
    g.fillRect(54,51,32,13);g.fillRect(56,40,9,24);g.fillRect(72,45,16,13)
    for(let t of [26,32,41,95,102,113,122]){
     g.beginPath();g.ellipse(t,60+abs(t-66)*.16,2.4,13+sin(t)*4,0,0,TAU);g.fill()
    }
   }else{
    g.fillStyle=gold
    for(let j=0;j<4;j++)for(let k=0;k<4-j;k++){
     g.beginPath();g.arc(78+(k-(3-j)*.5)*13,57+j*12,6,0,TAU);g.fill()
    }
    g.beginPath();g.ellipse(90,44,14,5,-.5,0,TAU);g.fill()
   }
   text(names[i],78,121,22,130,ink,'bold',i%2?'Arial':'Georgia')
   text('2 0 '+(19+i%6).toString().split('').join(' '),78,151,16,110,ink,'normal','Georgia')
   g.fillStyle=gold;g.fillRect(31,171,94,2)
   text('0,75 л',78,183,10,90,ink,'normal')
  })
  cell(i%6*160,413+floor(i/6)*91,156,84,i%4===2?'#f5d68a':'#efebdf',()=>{
   g.fillStyle='#282223';g.fillRect(0,0,156,21)
   text(names[i],77,12,13,140,'#f8f3e2')
   text([569,749,529,679,819,429,899,639,729,599,789,669][i]+' ₽',79,44,34,118,'#241d20')
   g.fillStyle='#3b3430'
   for(let j=0;j<22;j++)g.fillRect(9+j*3.05,67,(i+j)%3?1.3:2.1,11)
   text('0,75 л',122,73,10,55,'#302629')
  })
 }
 for(let i=0;i<8;i++){
  const x=i%4*140,y=floor(i/4)*275
  cell(964+x,y,134,269,'#162334',()=>{
   const c=['#c65fb0','#3a80d4','#d24d52','#8c69b2','#1ba984','#eeb570','#8099d6','#d54d78'][i]
   let grad=g.createLinearGradient(13,5,109,259)
   grad.addColorStop(0,c);grad.addColorStop(1,'#12192f')
   g.fillStyle=grad;g.fillRect(0,0,134,269)
   for(let j=0;j<7;j++){
    g.strokeStyle=j%2?'#ffffff55':c;g.lineWidth=3+j*2;g.beginPath()
    g.arc(i%3?139:26,154+sin(j*.57)*23,22+13*j,.76,6.141);g.stroke()
   }
   g.fillStyle='#111217';g.fillRect(56,0,24,6)
   text('19:56',67,48,32,121,'#fff','normal')
   text('25 АВГУСТА',67,76,10,104,'#f7f7fd')
   for(let j=0;j<4;j++){
    g.fillStyle=['#61cd87','#4d79ce','#c4ced5','#ebad5a'][j];g.beginPath();g.arc(20+31*j,238,10,0,TAU);g.fill()
    text(['☎','●','◉','♪'][j],20+31*j,238,12,14,'#fff')
   }
   g.fillStyle='white';g.fillRect(45,259,44,2)
  })
  cell(i%4*176,602+floor(i/4)*106,170,100,'#edece8',()=>{
   g.fillStyle='#282c39';g.fillRect(0,0,170,24)
   text((i===6?'ПЛАНШЕТ':'СМАРТФОН')+'  /  '+[128,64,256,128,512,256,128,128][i]+' ГБ',85,13,12,152,'#fff')
   text(['14 990','8 490','29 990','21 990','46 490','24 990','32 990','15 490'][i]+' ₽',85,52,35,150,'#1d2231')
   g.fillStyle='#282c39'
   for(let j=0;j<24;j++)g.fillRect(12+j*3.19,79,(j+i)%3?1:1.9,14)
   text('00'+i+'183',132,87,11,62,'#403e44')
  })
 }
 for(let i=0;i<4;i++){
  const colors=['#432822','#413329','#b82b2f','#128750']
  cell(0,816+i*52,503,48,colors[i],()=>{
   g.strokeStyle='#e7cc9d';g.lineWidth=1.3;g.strokeRect(6,5,491,38)
   text(['КРАСНЫЕ ВИНА','БЕЛЫЕ ВИНА','СМАРТФОНЫ','АКСЕССУАРЫ'][i],251,26,26,434,'#f9f3de','bold',i<2?'Georgia':'Arial')
  })
 }
 // Subtle radial occlusion, printed into shelf contact planes.
 cell(710,600,186,186,'#fff',()=>{
  let shade=g.createRadialGradient(93,93,0,93,93,91)
  shade.addColorStop(0,'#222222');shade.addColorStop(.45,'#5a5a5a');shade.addColorStop(.72,'#b9b9b9');shade.addColorStop(1,'#ffffff')
  g.fillStyle=shade;g.fillRect(0,0,186,186)
 })
 cell(922,600,154,153,'#852527',()=>{
  g.strokeStyle='#f2e6d4';g.lineWidth=5;g.beginPath();g.arc(77,76,62,0,TAU);g.stroke()
  text('18+',77,80,51,107,'#f8ead6')
 })
 cell(1092,600,382,92,'#131f32',()=>{
  text('БЕСКОНТАКТНАЯ ОПЛАТА',153,47,25,279,'#ebf3fb')
  g.strokeStyle='#ecebe8';g.lineWidth=6
  for(let i=0;i<4;i++){g.beginPath();g.arc(305,47,11+i*12,-.77,.77);g.stroke()}
 })
 cell(1101,710,352,124,'#17313d',()=>{
  text('АКСЕССУАРЫ',173,37,36,314,'#f5fbff')
  text('КАБЕЛИ   /   ЧЕХЛЫ',173,87,26,314,'#f5fbff')
 })
 cell(788,1030,352,124,'#17313d',()=>{
  text('ПЛАНШЕТЫ',173,37,36,314,'#f5fbff')
  text('WI-FI   /   LTE',173,87,26,314,'#f5fbff')
 })
 // Landscape artwork prevents stretching the handsets' portrait screens.
 for(let i=0;i<3;i++)cell(258*i,1026,246,170,'#122139',()=>{
  let gradient=g.createLinearGradient(10,0,244,158)
  gradient.addColorStop(0,['#342a6b','#7c2a48','#153245'][i])
  gradient.addColorStop(1,['#389fc3','#df9344','#4fbd97'][i])
  g.fillStyle=gradient;g.fillRect(0,0,246,170)
  for(let j=0;j<11;j++){
   g.lineWidth=3;g.strokeStyle='rgba(255,255,255,'+(.06+.024*j)+')'
   g.beginPath();g.ellipse(164-12*i,158+j*4,86+j*14,62+j*3,-.54,0,TAU);g.stroke()
  }
  text('19:56',65,44,38,110,'#fff','normal')
  text('25 АВГУСТА',65,72,11,101,'#fff')
  for(let j=0;j<6;j++){
   g.fillStyle=['#4288d5','#b2434b','#e1e7ff','#68bc83','#d5a34c','#596eae'][j]
   g.beginPath();g.arc(53+28*j,148,9,0,TAU);g.fill()
  }
 })
 cell(1154,1030,121,157,'#f0ede6',()=>{
  g.strokeStyle='#51545c';g.lineWidth=8
  g.beginPath();g.arc(59,69,39,.4,TAU);g.stroke()
  g.fillStyle='#484c52'
  g.fillRect(97,63,7,56);g.fillRect(91,112,19,22)
  text('USB-C',48,133,16,76,'#393940')
 })
 cell(1286,1030,121,157,'#f4f2ef',()=>{
  g.fillStyle='#375561';g.fillRect(29,15,63,109)
  g.fillStyle='#1d2d35';g.fillRect(34,19,27,26)
  text('ЧЕХОЛ',60,140,16,90,'#343948')
 })
 // Natural wood grain, shared by joinery and the strip below the case.
 cell(545,847,921,157,'#edd9c6',()=>{
  for(let i=0;i<151;i++){
   let y=i+3
   g.strokeStyle=i%7?'#7251321a':'#60361b28'
   g.lineWidth=.78+.52*sin(i*13)
   g.beginPath();g.moveTo(0,y)
   for(let j=1;j<=46;j++)g.lineTo(20*j,y+1.93*sin(j*.414+i*.253)+1.2*sin(j*.113+13*i))
   g.stroke()
  }
 })
})
const retailSurface9=standard(0xffffff,.61,.01,{vertexColors:true,map:shopPrint9,envMapIntensity:1.18,side:T.DoubleSide})
retailSurface9.customProgramCacheKey=()=>'display9'
retailSurface9.onBeforeCompile=shader=>{
 shader.vertexShader='attribute vec4 displayFinish; varying vec4 displayF;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 displayF=displayFinish;`)
 shader.fragmentShader='varying vec4 displayF;\n'+shader.fragmentShader
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=displayF.x;')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=displayF.y;')
  .replace('#include <opaque_fragment>',`
  outgoingLight+=diffuseColor.rgb*displayF.z;
  // The cylindrical glass reflects the narrow vertical cabinet lights. The projected
  // strips follow the view as the player walks past the window and fade at distance.
  if(displayF.w>.5){
   vec3 incident=normalize(vViewPosition);
   vec3 reflected=(vec4(reflect(-incident,normal),0.)*viewMatrix).xyz;
   float angle=reflected.x*.745+reflected.z*.667;
   float lamp=pow(max(0.,1.-abs(angle-.414)),33.)+.54*pow(max(0.,1.-abs(angle+.671)),24.);
   float grazing=pow(1.-clamp(dot(incident,normal),.0,1.),4.);
   float rim=pow(max(0.,1.-abs(reflected.y-.618)),22.);
   float nearCase=1.-smoothstep(3.,13.,length(vViewPosition));
   outgoingLight+=vec3(1.,.933,.79)*((lamp*.285+.099*rim)*(.42+.58*nearCase)+.053*grazing);
  }
  #include <opaque_fragment>`)
}
function displayCase9(e,x,rear,w,mode,seed,compact=false,right=1,accent=0xaf1521){
 if(w<.81)return
 const {p,a}=e,wine=mode==='bottles',produce=mode==='fruit',mobile=mode==='phones',wide=!compact
 // Coordinates are local to the glass; the last 55 mm form the glazing channel.
 const grain=[547,849,917,153],shadow=[711,601,184,184]
 const wood=0xaa7348,veneer=0x83502e,walnut=0x543622
 const mid=mobile?0xe8e7e4:0x917256
 const plain=[.57,.04,.063,0],metallic=[.307,.59,.091,0],bright9=[.208,.72,.23,0],oak=[.446,.046,.079,0],ink=[.55,.035,.23,0]
 const led=[.34,.014,1.44,0],screen=[.153,.29,.84,0],bottle=[.123,.185,.082,1],low=[.83,.0,.013,0]
 let pos=[],norms=[],uvs=[],colors=[],ix=[],fin=[]
 const origin=p(x,rear),ca=cos(a),sa=sin(a)
 function vertex([x,y,z],c,f,n,u,v,q=1){
  pos.push(origin.x+x*ca+z*sa,y,origin.z-x*sa+z*ca)
  norms.push(n[0]*ca+n[2]*sa,n[1],n[2]*ca-n[0]*sa)
  colors.push(c.r*q,c.g*q,c.b*q);fin.push(f[0],f[1],f[2],f[3]);uvs.push(u,v)
 }
 const tex9=([l,t,u,v])=>[(l+1)/1536,1-(t+v-1)/1200,(l+u-1)/1536,1-(t+1)/1200]
 const white=[.986,.133,.986,.133]
 function quad(P,color,F=plain,tex=null,levels=null){
  let base=pos.length/3,col=C(color)
  const [A,B,D]=P,nn=V(B[0]-A[0],B[1]-A[1],B[2]-A[2]).cross(V(D[0]-A[0],D[1]-A[1],D[2]-A[2])).normalize().toArray()
  const [u,v,h,k]=tex?tex9(tex):white
  for(let i=0;i<4;i++)vertex(P[i],col,F,nn,i===1||i===2?h:u,i<2?v:k,levels?.[i]??1)
  ix.push(base,base+1,base+2,base+2,base+3,base)
 }
 function front(x,y,z,w,h,c,F=plain,tex=null,shade=null){
  let a=x-w*.5,b=x+w*.5,d=y-h*.5,e=y+h*.5
  quad([[a,d,z],[b,d,z],[b,e,z],[a,e,z]],c,F,tex,shade)
 }
 function top(x,y,z,w,d,c,F=plain,tex=null,shade=null){
  let a=x-w*.5,b=x+w*.5,l=z-d*.5,r=z+d*.5
  quad([[a,y,r],[b,y,r],[b,y,l],[a,y,l]],c,F,tex,shade)
 }
 function box9(x,y,z,w,h,d,c,F=plain,tex=null,skipBack=true){
  let l=x-w*.5,r=x+w*.5,t=y+h*.5,b=y-h*.5,f=z+d*.5,q=z-d*.5
  front(x,y,f,w,h,c,F,tex,[.79,.79,1,1])
  top(x,t,z,w,d,c,F,null,[1,1,.72,.72])
  quad([[l,b,q],[r,b,q],[r,b,f],[l,b,f]],c,F,null,[.31,.31,.58,.58])
  for(let [xx,u,v] of [[l,q,f],[r,f,q]])quad([[xx,b,u],[xx,b,v],[xx,t,v],[xx,t,u]],c,F,null,[.65,.65,.94,.94])
  if(!skipBack)quad([[r,b,q],[l,b,q],[l,t,q],[r,t,q]],c,F)
 }
 // Smooth normal revolutions for glass, labels and foil. Lathe rows are radius, height, exposure.
 function turned(x,y,z,rows,n,col,F,start=0,end=TAU,tex=null){
  const base=pos.length/3,color=C(col),[u,v,h,k]=tex?tex9(tex):white
  for(let j=0;j<rows.length;j++){
   const [r,hgt,level=1]=rows[j],l=rows[max(0,j-1)],r0=rows[min(rows.length-1,j+1)]
   let dr=r0[0]-l[0],dh=r0[1]-l[1],d=1/max(.00001,hypot(dr,dh))
   for(let i=0;i<=n;i++){
    let q=i/n,theta=start+q*(end-start),s=sin(theta),c=cos(theta)
    vertex([x+r*s,y+hgt,z+r*c],color,F,[s*dh*d,-dr*d,c*dh*d],u+(h-u)*q,v+(k-v)*j/(rows.length-1),level)
    if(i&&j){
     let a=base+j*(n+1)+i
     ix.push(a-n-2,a-n-1,a,a,a-1,a-n-2)
    }
   }
  }
 }
 function imprint(x,y,z,w,d,c,F=plain){
  top(x,y+.00061,z,w,d,c,F,shadow)
 }
 function price(x,y,z,slot,phone=false){
  let w=phone?.122:.112,h=phone?.071:.056
  let tex=phone?[slot%4*176,602+floor(slot/4)*106,170,100]:[slot%6*160,413+floor(slot/6)*91,156,84]
  box9(x,y,z,w+.008,h+.008,.009,phone?0xbcbfbf:0x594630,metallic)
  front(x,y,z+.0055,w,h,0xffffff,ink,tex)
  front(x,y+h*.49,z+.006,w,.0017,0xf8f8f5,bright9)
 }
 function bottle9(x,y,z,slot,turn,small=false,back=false){
  let tall=[.316,.301,.31,.306,.312,.321,.308,.305,.315,.324,.313,.311][slot]*(small?.87:1)
  let r=[.036,.038,.037,.04][slot%4],t=slot%3===1?.622:slot%3===2?.693:.559
  let c=[0x4b5425,0x382124,0x46441e,0x311e1a,0x575124,0x322724,0x31211c,0x555d29,0x462321,0x4a5931,0x3f231f,0x302421][slot]
  let lid=[0xbcbbae,0x7c222f,0xc8a555,0xa26e49,0xc9c09f,0x282124,0x731427,0xb38d51,0xa3a5a6,0xdee0c9,0x75151b,0x29272b][slot]
  let shape=[[r*.79,0,.38],[r,.007,.69],[r,.024],[r,t*tall],[r*.955,(t+.042)*tall],[r*.56,(t+.115)*tall],[.014,(t+.144)*tall],[.014,tall*.946]]
  imprint(x,y,z,.122,.126,0x987452,oak)
  turned(x,y,z,shape,back?8:13,c,bottle)
  let y0=y+tall*.883
  turned(x,y0,z,[[.015,-.012],[.015,.011],[.016,.013],[.016,y+tall-y0-.001],[.014,y+tall-y0],[.0002,y+tall-y0]],back?8:12,lid,metallic)
  if(!back)turned(x,y0,z,[[.0154,-.012],[.0154,-.008]],12,slot%2===0?0x863327:0xe3c58a,bright9)
  let labelH=tall*(slot%3===0?.365:.334),base=.044+(slot%2)*.006
  let plate=[slot%6*160,floor(slot/6)*204,156,200]
  turned(x,y+base,z,[[r+.0007,0,.81],[r+.0007,labelH]],back?6:10,0xffffff,ink,turn-1.33,turn+1.33,plate)
  if(!back&&slot%3===2)turned(x,y+base+labelH+.009,z,[[r+.0006,0],[r+.0006,.005]],10,0xc9ab68,metallic,turn-1.28,turn+1.28)
 }

 function handset9(cx,y,z,id,tablet=false){
  let variant=id%3
  id=tablet?6:id===6?3:id
  let size=tablet?1.23:.948+.024*(id%4)
  let w=tablet?.208:.076*size,h=tablet?.149:.155*size,r=tablet?.011:.007
  let tilt=tablet?.278:.179+.094*(id%3),a=cos(tilt),d=sin(tilt)
  const shell=[0x56514a,0x363e45,0x676668,0x625868,0x617681,0xc0b6a3,0x465662,0xc4b9b0][id]
  const height=tablet?.062:.042
  const point=(x,t,f)=>[cx+x,y+height+t*a+f*d,z-t*d+f*a]
  const plate=(u,v,w,h,f,c,F,tex=null)=>{
   quad([point(u-w/2,v,f),point(u+w/2,v,f),point(u+w/2,v+h,f),point(u-w/2,v+h,f)],c,F,tex)
  }
  const screenUV=tablet?[258*variant,1026,246,170]:[964+id%4*140,floor(id/4)*275,134,269]
  let baseW=tablet?.19:.111
  imprint(cx,y,z,baseW+.106,.178,0xafb0ae)
  box9(cx,y+.008,z,baseW,.016,.113,0xe3ded6,plain)
  box9(cx,y+.017,z-.008,baseW-.015,.004,.086,0xafaead,metallic)
  box9(cx,y+.028,z-.018,.041,.022,.042,0xe3e1dd)
  let mount=height+.045
  box9(cx,y+mount*.5,z-.037,.035,mount,.034,0x9a9fa2,metallic)
  for(let side of [-1,1]){
   let x=side*w*.301
   box9(cx+x,y+height*.596,z+.006,.011,height*.85,.019,0x636669,metallic)
   box9(cx+x,y+height+.003,z+.011,.011,.016,.008,0xc6c9c7,bright9)
  }
  let rim=[]
  for(let j=0;j<4;j++){
   let xx=(j===0||j===3?1:-1)*(w*.5-r),yy=j<2?h-r:r
   for(let i=0;i<4;i++){
    let t=(j+i/3)*PI*.5
    rim.push([xx+cos(t)*r,yy+sin(t)*r])
   }
  }
  for(let j=0;j<rim.length;j++){
   let [x0,t0]=rim[j],[x1,t1]=rim[(j+1)%rim.length]
   quad([point(x0,t0,.005),point(x0,t0,-.006),point(x1,t1,-.006),point(x1,t1,.005)],shell,bright9)
   quad([point(x0,t0,.005),point(x1,t1,.005),point(x1*.85,(t1-h*.5)*.85+h*.5,.005),point(x0*.85,(t0-h*.5)*.85+h*.5,.005)],0x10131b,metallic)
  }
  plate(0,.005,w-.008,h-.011,.00552,0xffffff,screen,screenUV)
  plate(0,h-.0048,w*.117,.0014,.0061,0x72767c,bright9)
  plate(w*.5-.0015,h*.463,.0012,h*.183,.00584,0xe2ded2,bright9)
  // Lipped price rail fitted into the front of each docking base.
  const cardX=cx+(tablet?.016:.046)
  box9(cardX,y+.004,z+.076,.131,.008,.048,0xadaaa9,metallic)
  price(cardX,y+.043,z+.082,id,true)
 }
 function phonePackage9(x,y,z,slot,high){
  let w=.091,h=high?.185:.117,d=.064
  imprint(x,y,z,.133,.104,0xaaa8a6)
  box9(x,y+h*.5,z,w,h,d,slot%3===1?0x36383a:0xf0eee7,plain)
  front(x,y+h*.522,z+d*.5+.0006,w*.717,h*.774,0xffffff,ink,high?[964+slot%4*140,floor(slot/4)*275,134,269]:[1154+132*(slot%2),1030,121,157])
  front(x,y+.0115,z+d*.5+.001,w*.72,.0019,slot%3===1?0xe2e3e5:0x45464a,plain)
  if(!high){
   box9(x,y+h+.006,z,.041,.018,.008,0xc9c9c8,metallic)
   front(x,y+h+.01,z+.0046,.019,.005,0x515358)
  }
 }
 // Cases are made from individual panels, a recessed plinth and an aluminium cap.
 const gap=compact?.088:.116,left=-w/2+gap,rightEdge=w/2-gap,clear=rightEdge-left
 const pairs=clear>1.35?2:1
 const caseY=wide?mobile?1.02:1.071:mobile?.859:.931
 const base=wide?.643:.622
 const cabinet=(u,width,side)=>{
  let h=caseY-base,inner=width-.065,d=-.257
  box9(u,base+h*.51,d-.017,width-.041,h-.031,.332,0x282726,plain)
  box9(u,caseY-.035,d,width,.058,.388,mid,metallic)
  box9(u,caseY-.003,d,width+.004,.006,.388,mobile?0xc8c7bf:0x987452,mobile?plain:oak)
  const cnt=max(2,Math.round(width/.549))
  for(let i=0;i<cnt;i++){
   let w0=inner/cnt,x=u+(i+.5-cnt*.5)*w0
   let doorGrain=[549+((i+5*side+19)*131)%350,849+((i+2*side+6)*11)%22,547,127]
   box9(x,base+h*.5-.022,-.097,w0-.005,h-.085,.039,mobile?accent:wood,mobile?plain:oak,mobile?null:doorGrain)
   if(!mobile){
    for(let j=1;j<=2;j++){
     let k=base+(h-.085)*j/3+.022
     front(x,k,-.076,w0-.007,.008,0x352117,low)
     front(x,k-.006,-.075,w0-.011,.003,0xb48e66,oak)
    }
    box9(x,caseY-.112,-.071,.125,.018,.014,0x655346,metallic)
    front(x,caseY-.114,-.063,.112,.009,0x2a211e)
   }else{
    front(x,caseY-.085,-.076,w0-.005,.01,0x331d1b)
    box9(x,caseY-.085,-.064,.124,.009,.011,0xccccbf,bright9)
   }
  }
  box9(u,caseY-.038,-.066,width+.013,.035,.021,mobile?0xc5c7c5:walnut,metallic)
  front(u,caseY-.018,-.054,width+.012,.006,mobile?0xedebe4:0xe0b273,bright9)
  front(u,caseY-.049,-.054,width-.012,.007,mobile?0xe4f4f8:0xe7b981,led)
  for(let s of [-1,1]){
   let x=u+s*(width/2-.014)
   box9(x,base+h*.5,d-.01,.029,h-.026,.373,mobile?0xa7a7a3:walnut,metallic)
   box9(x,caseY+.011,d,.017,.021,.362,mobile?0xacaaa6:wood,metallic)
  }
  if(produce){
   assortment(e,x+u,caseY,rear-.255,inner-.015,'grocer',seed+side+3)
   return
  }
  if(mobile){
   const k=seed+side+1,raised=caseY+(compact?.211:.163)
   box9(u,caseY+(raised-caseY)*.5,-.365,inner,raised-caseY,.152,0xe6e7e6)
   front(u,raised-.087,-.288,inner-.01,.106,0xadaaab,metallic)
   box9(u,raised-.016,-.372,inner+.004,.032,.175,0xc4c5c1,metallic)
   front(u,raised-.014,-.282,inner,.007,0xf8f4e5,led)
   let n=max(1,floor(inner/.304))
   for(let j=0;j<n;j++){
    let x0=u+(j+.5-n/2)*inner/n
    handset9(x0,caseY,-.182,(j+3*k)%8,j===1&&side<0&&inner>.948)
   }
   let groups=max(1,floor(inner/.478))
   for(let j=0;j<groups;j++){
    let x0=u+(j+.5-groups/2)*inner/groups,id=(k*3+j+1)%8
    if((j+k)%3===0&&inner>.468){
     handset9(x0,raised,-.362,id,true)
    }else{
     let count=max(1,min(4,floor(inner/groups/.114)))
     for(let i=0;i<count;i++)phonePackage9(x0+(i+.5-count/2)*.102,raised,-.359,(id+i%2)%8,(j+k)%2&&j<groups-1)
    }
   }
   if(inner>.91){
    // Split the rear display with an acrylic information card.
    let at=u+inner*.355
    let tabletSign=(groups-1+k)%3===0
    box9(at,raised+.147,-.449,.013,.293,.01,0x777979,metallic)
    box9(at,raised+.293,-.44,.281,.106,.012,0x98999a,metallic)
    front(at,raised+.293,-.433,.268,.094,0xffffff,ink,tabletSign?[788,1030,352,124]:[1101,710,352,124])
   }
   return
  }

  // Open-backed wine rack. The posts carry the upper shelf and cover strip.
  const secondY=caseY+.394,capY=secondY+(compact?.343:.382)
  for(let sign of [-1,1]){
   let x0=u+sign*(width*.5-.024),hh=capY-caseY
   box9(x0,caseY+hh*.5,-.365,.046,hh,.16,veneer,oak,grain)
   box9(x0,caseY+hh*.5,-.173,.028,hh,.047,walnut,oak)
   front(x0,caseY+hh*.5,-.149,.006,hh-.006,0xc1945b,bright9)
   box9(x0,caseY+hh*.5,-.282,.015,hh-.012,.008,0xffe1a6,led)
   for(let y of [secondY,capY])box9(x0,y-.053,d,.051,.044,.304,walnut,oak)
  }
  box9(u,secondY-.017,d,width,.034,.386,0x805736,oak,grain)
  top(u,secondY+.0002,d,width,.384,0x987452,oak)
  box9(u,secondY-.034,-.091,width,.036,.037,walnut,oak)
  front(u,secondY-.021,-.071,width,.006,0xd9b373,bright9)
  front(u,secondY-.047,-.071,width,.005,0xf8dbaf,led)
  box9(u,capY+.012,d,width,.029,.355,veneer,oak,grain)
  box9(u,capY-.003,-.096,width,.044,.034,walnut,oak,grain)
  front(u,capY-.019,-.078,width-.002,.005,0xffe2bb,led)
  if(!compact&&width>.76){
   let heading=min(.746,width*.76)
   box9(u,capY,-.071,heading,.079,.018,0xb69866,metallic)
   front(u,capY,-.061,heading-.009,.071,0xffffff,ink,[0,side<0?816:868,503,48])
  }
  // Grouped stock with different caps and grouped prices on the shelf edge.
  for(let tier=0;tier<2;tier++){
   let y=tier?secondY:caseY
   let stock=side<0?[1,3,5,6,8,10,11]:[0,2,4,7,9],avail=inner-.058
   let groups=max(1,Math.round(avail/.406)),pitch=avail/groups
   for(let j=0;j<groups;j++){
    let cx=u+(j+.5-groups*.5)*pitch,salt=j*43+tier*13+seed*5+side
    let slot=stock[(j+seed+3*tier)%stock.length]
    let pack=pitch>.33&&j===(tier?groups-1:0)&&(!tier||side===1)
    let count=max(1,floor((pitch-(pack?.123:0))/.101))
    if(count>2&&salt%4===2)count--
    let offset=0
    if(pack){
     let k=tier?1:-1,px=cx+k*(pitch*.5-.064),h=.294
     offset=-k*.06
     box9(px,y+h*.5,-.236,.113,h,.114,side>0?0xb39152:0x6e2934,oak)
     front(px,y+h*.535,-.178,.095,.154,0xffffff,ink,[slot%6*160,floor(slot/6)*204,156,200])
     front(px,y+.024,-.178,.113,.007,0xe7c58c,metallic)
     front(px,y+h-.023,-.178,.113,.005,0xe7c58c,metallic)
    }
    for(let i=0;i<count;i++){
     let xx=cx+offset+(i+.5-count*.5)*.098,turn=sin(41*i+salt)*.245
     if((i+salt)%3===0)bottle9(xx+.014,y,-.342,slot,turn,false,true)
     bottle9(xx,y,-.197+.015*cos(i*7.6+salt),slot,turn,slot===2||slot===5)
    }
    price(cx,y-.031,tier?-.066:-.049,slot)
   }
  }
 }
 if(pairs===2){
  for(let side of [-1,1])cabinet(side*(clear+.096)*.25,(clear-.096)*.5,side)
 }else cabinet(0,clear,1)
 // Bonded seals, channel edging and a rolled sill cap. The line of the opening
 // stays clear of the animated door, whose jamb lies outside the compact case.
 const ss=wide?.674:.6475,zz=wide?.42:.39
 box9(0,ss+.005,(zz+.09)*.5,w-.012,.01,zz-.09,0x888884,metallic)
 box9(0,ss-.022,zz,w+.009,.062,.023,0x676664,metallic)
 front(0,ss-.038,zz+.0128,w,.007,0x3a3937,plain)
 for(let s of [-1,1]){
  let x0=s*(w*.5-.113)
  box9(x0,ss+.019,(zz+.093)*.5,.023,.027,zz-.09,0x6a6b69,metallic)
  box9(x0*.75,ss+.014,.117,.134,.008,.034,0x363938)
 }
 const bottom=wide?.764:ss,head=wide?2.645:2.632
 let height=head-bottom,cy=(head+bottom)*.5
 if(wide||w>1.55){
  let faceZ=wide?.060:.098
  for(let s of [-1,1]){
   box9(s*.035,cy,faceZ-.025,.009,height,.06,0x1f2529,plain)
   front(s*.024,cy,faceZ+.003,.003,height,0xbdbfbb,metallic)
  }
  front(0,bottom+.032,faceZ+.002,.043,.019,0x383838,metallic)
 }
 for(let s of [-1,1]){
  let x0=s*(w*.5-(wide?.083:.012))
  box9(x0,cy,.011,.016,height,.106,0x23282b,plain)
  front(x0-s*.007,cy,.065,.004,height,0xb8b8b1,metallic)
 }
 box9(0,bottom+.006,.004,w-.04,.012,.084,0x24292b,plain)
 if(wide){
  front(0,.754,.089,w-.033,.008,0xbdbdb7,metallic)
  front(0,.685,.089,w-.033,.005,0x414344,plain)
 }
 if(w>.97){
  let posX=(wide?1:right)*(w*.5-.279),z=wide?-.021:-.001
  if(wine)front(posX,wide?1.999:1.831,z,.119,.119,0xffffff,ink,[922,600,154,153])
  if(mobile)front(posX,wide?1.59:1.635,z,.262,.062,0xffffff,ink,[1092,600,382,92])
 }
 let g=new T.BufferGeometry()
 for(let [name,data,n] of [['position',pos,3],['normal',norms,3],['uv',uvs,2],['color',colors,3],['displayFinish',fin,4]])g.setAttribute(name,new T.Float32BufferAttribute(data,n))
 g.setIndex(ix);g.computeBoundingSphere()
 mesh(g,retailSurface9,0,0,0,scene,false)
}
