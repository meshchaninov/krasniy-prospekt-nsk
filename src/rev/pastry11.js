// Bakery display. Mesh all three trays and the takeaway cups as one local batch.
// Named prices and stock are set dressing. No changes to the global RNG.
{
 let positions=[],uv=[],colors=[],triangles=[],seed11=26049
 const random=()=>((seed11=(Math.imul(seed11,1664525)+1013904223)>>>0)/4294967296)
 const palette=textureCanvas(1024,768,(g,W,H)=>{
  g.fillStyle='white';g.fillRect(0,0,W,H)
  const names=['С ПОВИДЛОМ','С КОРИЦЕЙ','С КАПУСТОЙ']
  for(let i=0;i<3;i++){
   g.save();g.translate(i*340,0)
   g.fillStyle='#f4efdf';g.fillRect(0,0,334,153)
   g.fillStyle='#8e2821';g.fillRect(0,0,334,46)
   typeLine(g,names[i],167,24,31,315,'#f9eed9')
   typeLine(g,['65 ₽','69 ₽','59 ₽'][i],132,103,68,220,'#212025')
   typeLine(g,'1 шт.',273,114,23,97,'#54473c')
   g.restore()
  }
  let r=g.createRadialGradient(888,311,0,888,311,126)
  r.addColorStop(0,'#140e0a');r.addColorStop(.53,'#493729');r.addColorStop(.88,'#dfd6cb');r.addColorStop(1,'white')
  g.fillStyle=r;g.fillRect(760,182,256,256)
  g.fillStyle='#942a27';g.fillRect(0,190,719,253)
  for(let i=0;i<2;i++){
   typeLine(g,'Тесто-ресто',180+358*i,304,48,323,'#fff1d9')
   typeLine(g,'ПИРОГИ   •   КОФЕ',180+358*i,365,23,264,'#fdd6af')
  }
  const img=g.createImageData(1024,305)
  for(let i=0;i<img.data.length;i+=4){
   const val=197+random()*58-(random()>.975?63:0)
   img.data[i]=val;img.data[i+1]=val;img.data[i+2]=val;img.data[i+3]=255
  }
  g.putImageData(img,0,463)
 })
 let emit=(u,y,z,c,v=1,s=999,t=168)=>{
  let i=positions.length/3,co=C(c)
  positions.push(u,y,z);uv.push(s/1024,1-t/768);colors.push(co.r*v,co.g*v,co.b*v)
  return i
 }
 let join=(j,k)=>{
  triangles.push(j-k-1,j-k,j,j,j-1,j-k-1)
 }
 function quad(u,v,d,w,h,clr,rect,flat=false){
  let i=positions.length/3
  for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   emit(u+a*w*.5,flat?v:v+b*h*.5,flat?d-b*h*.5:d,clr,1,rect[0]+(1+a)*rect[2]*.5,rect[1]+(1-b)*rect[3]*.5)
  }
  triangles.push(i,i+1,i+2,i,i+2,i+3)
 }
 function bun(cx,base,cz,kind,k){
  let turn=(random()-.5)*.41,co=cos(turn),si=sin(turn),size=.941+random()*.081
  let width=(kind===2?.092:.078)*size,depth=(kind===1?.072:.066)*size
  let tint=.84+random()*.308
  let rows=[[.59,0,.37],[.89,.006,.68],[.978,.014,.89],[1,.026,1],[.954,.038,1.12],[.881,.046,1.16],[.768,.053,1.23],[.645,.057,1.25],[.53,.06,1.18],[.421,.062,1.25],[.326,.063,1.34],[.24,.064,1.35],[.155,.066,1.37],[.08,.068,1.35],[.0001,.07,1.26]]
  const phase=random()*6.28,N=29,twist=kind===2?.31:.05
  quad(cx,base-.0004,cz,width*2.52,depth*2.36,0xc7b497,[762,185,250,250],true)
  for(let [j,[r,y,shade]] of rows.entries()){
   for(let i=0;i<=N;i++){
    let angle=2*PI*(i%N)/N,s=sin(angle),c=cos(angle)
    let irregular=(.023*sin(3*angle+phase)+.029*cos(6*angle-phase)+.015*cos(11*angle+phase))
    let radius=r*(1+irregular)
    let U=s*radius,V=c*radius
    let top=y,clr=0xd38335
    if(j===1)clr=0xbe732b
    if(kind===0){
     let inside=j>=9
     if(j>3)top+=j===7?.005:inside?-.004:j>=6?.002:0
     clr=inside?(j===9?0x721713:0xad1711):j===8?0xfbd18c:j>4?0xcb6522:0xe7953d
     if(inside)shade*=1+.21*cos(11*angle+j*13.78)
    }else if(kind===1){
     let seam=cos(23*r+angle+phase)
     top+=j>4?.006*seam:0
     clr=j>4&&seam<-.407?0x773316:j>3?0xd17b2c:0xf3c174
    }else{
     let crest=Math.exp(-44*V*V)
     top+=.007*crest*(1.32+.4*sin(23*U))
     clr=j<4?0xe29e4a:crest>.48?0xeda343:0xbb5c13
    }
    let q=(1+.084*sin(7*angle+phase)+.136*cos(29*r+phase+12*angle))*(1+.24*c)
    let u=U*width,z=V*depth*(1-twist*U*U)
    let b=emit(cx+u*co+z*si,base+top*size*(1+irregular),cz+z*co-u*si,clr,shade*q*tint,478+442*U,610+133*V)
    if(i&&j)join(b,N+1)
   }
  }
  if(kind===2)for(let i=0;i<12;i++){
   let u=(random()-.5)*.117,z=(random()<.5?-1:1)*(.017+random()*.017)
   let r=hypot(u/width,z/depth)
   let v=base+size*(.065-.023*r*r)
   let X=cx+u*co+z*si,Z=cz+z*co-u*si
   let b=emit(X,v+.001,Z,0xfbe1a2,1.43)
   for(let l=0;l<6;l++){
    let a=l*PI*.4,xx=.0035*cos(a),zz=.0014*sin(a)
    let i=emit(X+xx,v-.001,Z+zz,0xf6d598,1.23)
    if(l)triangles.push(b,i,i-1)
   }
  }
 }
 for(let j=0;j<3;j++){
  const y=1.337+j*.234,m=x+.446
  b(m,y,-.809,1.582,.034,.456,0x888076,metal)
  b(m,y+.011,-.591,1.596,.032,.034,0x706559,metal)
  b(m,y+.028,-.59,1.594,.004,.032,0xe4cda7,metal)
  b(m,y-.021,-.609,1.568,.008,.017,0xffdb91,light,1)
  quad(m,y+.0174,-.816,1.536,.382,0xc7b497,[999,168,1,1],true)
  let card=m-.227+(j===1?-.341:.02)
  b(card,y-.009,-.567,.196,.088,.012,0x4a3a31,metal)
  quad(card,y-.009,-.559,.19,.082,0xffffff,[j*340+1,1,331,150])
  for(let k=0;k<7;k++)for(let s=0;s<2;s++){
   if(s===0&&((j===0&&k===2)||(j===2&&k===5)))continue
   bun(m+(k-3)*.211+.009*sin(17*k+j)+s*.017,y+.0184,-.718-s*.179+.009*cos(k+j),j,k)
  }
 }
 for(let i=0;i<3;i++){
  let u=x+.242+i*.118,z=-.24+.009*cos(i*8),y=1.197,phase=i===2?.27:-.58-.22*i
  let profile=[[.035,0],[.037,.006],[.0399,.0329],[.04,.033],[.047,.127],[.0471,.1271],[.049,.142],[.05,.144],[.05,.146],[.052,.147],[.052,.151],[.051,.153],[.048,.154],[.047,.162],[.043,.164],[.039,.162],[.036,.156],[0,.156]]
  for(let [k,[r,h]] of profile.entries())for(let j=0;j<=33;j++){
   let a=TAU*j/33+phase-PI*.5,print=k===3||k===4
   let id=emit(u+r*sin(a),y+h,z+r*cos(a),k>8?0x282222:0xefe0c6,k===0?.46:k===3?.78:1.19,print?9+j*696/33:999,print?k===3?438:193:168)
   if(k&&j)join(id,34)
  }
  quad(u,y+.0004,-.24,.118,.146,0x68594b,[762,185,250,250],true)
 }
 b(x+.36,1.194,-.24,.374,.006,.167,0x504034,mat,1)
 for(let s of [-1,1]){
  b(x+.36,1.201,-.24+s*.082,.375,.018,.006,0x796d5d,metal,1)
  b(x+.36+s*.184,1.201,-.24,.007,.017,.164,0x6a5d50,metal,1)
 }
 // Customer display, raised keypad and a satin bezel
 const receipt11=plaque(294,147,(g,w,h)=>{
  g.fillStyle='#162c32';g.fillRect(0,0,w,h)
  typeLine(g,'ДОБРЫЙ ДЕНЬ',147,43,27,272,'#a0c9ae')
  typeLine(g,'0,00 ₽',202,104,45,144,'#b6e2ca')
  g.fillStyle='#79a79c';g.fillRect(13,71,268,1)
 })
 decal(x-.375,1.426,-.249,.238,.126,receipt11)
 for(let k=0;k<11;k++)b(x-.476+k*.019,1.35,-.266,.01,.008,.016,0x171a1a,metal,1)
 for(let k=0;k<3;k++)b(x-.492+k*.031,1.29,-.155,.011,.005,.003,k?0x777b79:0x62dc99,k?mat:light,1)
 const tray=new T.BufferGeometry()
 for(let [key,data,s] of [['position',positions,3],['uv',uv,2],['color',colors,3]])tray.setAttribute(key,new T.Float32BufferAttribute(data,s))
 tray.setIndex(triangles);tray.computeVertexNormals();tray.computeBoundingSphere()
 const finish=standard(0xffffff,.482,.025,{map:palette,vertexColors:true,emissiveMap:palette,emissive:0xffffff,emissiveIntensity:.344})
 finish.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',T.ShaderChunk.emissivemap_fragment+'\ntotalEmissiveRadiance*=vColor.rgb;')
 }
 const o=mesh(tray,finish,A[0],0,A[1],scene,false)
 o.rotation.y=a
}

