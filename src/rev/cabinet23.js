// Five twin-door pavement cabinets. The dimensions and first inventory
// plate come from the original model. Wear and sheet details are inferred.
{
 const zones=[[6,6,208,462],[224,6,208,462],[442,6,234,462],[686,6,332,462],
              [6,478,560,317],[576,478,442,317],[6,805,288,157],[304,805,288,157],
              [605,805,220,192],[840,810,172,186],[32,981,485,33]]
 const atlas=textureCanvas(1024,1024,(g,w,h)=>{
   let state=728103
   const R=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
   g.fillStyle='#cccac4';g.fillRect(0,0,w,h)
   function region(i,fn){
     const [x,y,W,H]=zones[i]
     g.save();g.translate(x,y);g.beginPath();g.rect(-2,-2,W+4,H+4);g.clip();fn(W,H);g.restore()
   }
   function stain(x,y,w,h,c){
     g.save();g.translate(x,y);g.scale(w,h)
     const k=g.createRadialGradient(0,0,0,0,0,1)
     k.addColorStop(0,c);k.addColorStop(1,c.slice(0,7)+'00')
     g.fillStyle=k;g.fillRect(-1,-1,2,2);g.restore()
   }
   function scratch(x,y,w,h,ink){
     g.fillStyle=ink;g.beginPath();g.moveTo(x,y)
     for(let i=0;i<8;i++)g.lineTo(x+i*w/7,y+R()*.49*h)
     for(let i=7;i>=0;i--)g.lineTo(x+i*w/7,y+h*(.57+.43*R()))
     g.fill()
   }
   for(const i of [0,1,2,3,4,5,10])region(i,(W,H)=>{
     g.fillStyle='#edece9';g.fillRect(-3,-3,W+6,H+6)
     const f=g.createLinearGradient(0,0,0,H)
     for(let [k,t] of [[0,'#211d19a9'],[.054,'#342b261e'],[.19,'#31292406'],[.64,'#eee7dc06'],[.92,'#8d796b1f'],[1,'#49372382']])f.addColorStop(k,t)
     g.fillStyle=f;g.fillRect(-2,-2,W+4,H+4)
     for(let j=0;j<79;j++){
       const u=W*R(),v=H*R()
       stain(u,v,5+33*R(),7+125*R(),j%3?'#5538220b':'#fff8f032')
     }
     for(let j=0;j<102;j++){
       let x=W*R(),y=H*R()**3
       stain(x,y,1+5*R(),H*.52*R(),j%4?'#39362816':'#fff8ec48')
     }
     // Patches of oxidation at sheared edges and below fixing points.
     for(let j=0;j<89;j++){
       const u=R()*W,v=j%4?H*(1-.28*R()**2):H*.058*R()
       const t=.7+R()**3*6
       stain(u,v,t*2.4,t*2,'#99644665')
       scratch(u-t*.5,v,t,.6+t*.33,'#5b341a94')
       if(j%7===0)stain(u,v+t*1.74,t*.6,t*4.3,'#9c4b217f')
     }
     if(i<2){
       for(let j=0;j<3;j++){
         const x=i?W-3:3,y=H*(.112+j*.39)
         stain(x,y,15,25,'#402b2076');stain(x,y+28,5,53,'#a0532586')
       }
       const x=i?26:W-26
       stain(x,H*.53,31,62,'#5f544972');stain(x,H*.54,19,37,'#e9e5dfc2')
       for(let j=0;j<33;j++)scratch(x+R()*23-10,H*.57+R()*22,R()*6,.6,'#6351437a')
       stain(W/2,H*.22,W*.46,23,'#39271850')
       for(let j=0;j<14;j++)stain((.2+R()*.6)*W,.23*H,4,15+55*R(),'#59463234')
     }
     for(let j=0;j<W*H*.021;j++){
       g.fillStyle=j%4?'#442e2019':'#fffcf18c'
       g.fillRect(R()*W,R()*H,.4+1.6*R(),.5+R())
     }
   })
   // The existing number stays on one cabinet only. The other holders
   // have faded inserts without inventing identifiers or operator names.
   for(let i of [6,7])region(i,(W,H)=>{
     g.fillStyle=i===6?'#d5d5bf':'#96978a';g.fillRect(-3,-3,W+6,H+6)
     g.strokeStyle='#58584e';g.lineWidth=3;g.strokeRect(5,5,W-10,H-10)
     if(i===6){
       g.fillStyle='#373731';g.font='bold 72px Arial';g.textAlign='center';g.fillText('№ 157',W*.5,H*.665,W*.83)
     }else{
       g.fillStyle='#b3b5ac';g.fillRect(24,21,W-48,H-42)
       for(let j=0;j<66;j++)scratch(25+R()*(W-60),22+R()*(H-45),6+R()*24,3,'#8c8c8456')
     }
     for(let j=0;j<104;j++)scratch(W*R(),H*R(),2+R()*10,1+R()*4,'#805d3652')
   })
   region(8,(W,H)=>{
     g.fillStyle='#1f211f';g.fillRect(-3,-3,W+6,H+6)
     g.fillStyle='#dcab36';g.beginPath();g.moveTo(110,13);g.lineTo(209,186);g.lineTo(11,186);g.fill()
     g.fillStyle='#27231f';g.beginPath()
     for(const [x,y] of [[111,47],[123,49],[98,104],[137,82],[114,153],[123,148],[107,168],[105,142],[110,151],[119,105],[82,124]])g.lineTo(x,y)
     g.fill()
     for(let j=0;j<94;j++)scratch(W*R(),H*R(),R()*7,1+R()*4,'#e6d5aa53')
   })
   region(9,(W,H)=>{
     // Old adhesive and torn paper under the rear stiffening fold.
     g.fillStyle='#a5a095';g.fillRect(-2,-2,W+4,H+4)
     for(let j=0;j<260;j++)scratch(R()*W,R()*H,2+R()*51,2+R()*12,j%2?'#ede7d691':'#f1e2bf44')
   })
 })
 const coating=standard(0xffffff,.584,.285,{map:atlas,vertexColors:true,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.135,.135)})
 // One reusable steel shell, one sheet of varied identification plates.
 function sheet(){
   const xyz=[],uv=[],rgb=[],idx=[]
   function quad(corners,zone,color){
     let [x,y,W,H]=zones[zone],a=xyz.length/3
     const tint=C(color)
     for(let j=0;j<corners.length;j++){
       const [u,h,d]=corners[j]
       xyz.push(u,h,d)
       uv.push((x+(corners.length===3&&j===2?.5*W:j===1||j===2?W:0))/1024,1-(y+(j<2?H:0))/1024)
       rgb.push(tint.r,tint.g,tint.b)
     }
     idx.push(a,a+1,a+2)
     if(corners.length===4)idx.push(a,a+2,a+3)
   }
   function finish(){
     const g=new T.BufferGeometry()
     g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
     g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
     g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
     g.setIndex(idx);g.computeVertexNormals();return g
   }
   return {quad,finish}
 }
 const shell=sheet(),plates=sheet()
 const rotate=(side,[x,y,z])=>side===1?[z,y,-x]:side===2?[-x,y,-z]:side===3?[-z,y,x]:[x,y,z]
 const face=(side,P,t,c)=>shell.quad(P.map(q=>rotate(side,q)),t,c)
 const palette=0x9b9f93
 function rect(x,y,d,w,h){return [[x-w*.5,y-h*.5,d],[x+w*.5,y-h*.5,d],[x+w*.5,y+h*.5,d],[x-w*.5,y+h*.5,d]]}
 function press(side,x,y,v,w,h,drop,bevel,zone,c){
   const edge=rect(x,y,v,w,h),top=rect(x,y,v+drop,w-2*bevel,h-2*bevel)
   face(side,top,zone,c)
   for(let j=0;j<4;j++){
     let k=(j+1)%4
     face(side,[edge[j],edge[k],top[k],top[j]],10,[0x454740,0x85877d,0xb3b8ad,0x777d72][j])
   }
 }
 // The cap falls to the back. It has a projecting folded drip edge
 // and a dark return under the lip on all four sides.
 const ht=d=>1.784+.039*d
 shell.quad([[-.64,ht(.3615),.3615],[.64,ht(.3615),.3615],[.64,ht(-.3615),-.3615],[-.64,ht(-.3615),-.3615]],4,0x9a9b8f)
 for(let side=0;side<4;side++){
   const x=side%2?.3615:.64,v=side%2?.64:.3615
   const hi=u=>ht(rotate(side,[u,0,v])[2])
   face(side,[[-x,1.734,v],[x,1.734,v],[x,hi(x),v],[-x,hi(-x),v]],10,0x9fa196)
   face(side,[[-x,1.72,v-.009],[x,1.72,v-.009],[x,1.734,v],[-x,1.734,v]],10,0x555854)
   face(side,[[-x,1.72,v-.009],[-x,1.72,v-.066],[x,1.72,v-.066],[x,1.72,v-.009]],10,0x383d37)
 }
 // Shadowed gasket edges. The outer leaves sit ahead of the jambs.
 face(0,rect(0,1.107,.317,1.18,1.224),5,0x40443f)
 for(let j of [-1,1]){
   const u=j*.288
   press(0,u,1.109,.317,.562,1.198,.027,.006,j===1?1:0,palette)
   for(let i=0;i<6;i++){
     const y=1.43+i*.035,l=u-.156,r=u+.156
     face(0,rect(u,y,.345,.304,.021),10,0x232626)
     // Individual pressed hoods with closed ends and an open underside.
     face(0,[[l+.009,y-.005,.361],[r-.009,y-.005,.361],[r,y+.014,.344],[l,y+.014,.344]],10,0xa3a99b)
     face(0,[[l,y-.012,.344],[l+.009,y-.005,.361],[l,y+.014,.344],[l-.001,y+.012,.344]],10,0x77776d)
     face(0,[[r-.009,y-.005,.361],[r,y-.012,.344],[r+.001,y+.012,.344],[r,y+.014,.344]],10,0x77776d)
   }
   press(0,j*.082,1.064,.344,.063,.181,.008,.003,5,0x333736)
   press(0,j*.082,1.073,.352,.041,.139,.018,.005,5,0x666963)
 }
 for(let side of [1,3]){
   press(side,0,1.107,.584,.63,1.224,.009,.007,2,0x95998d)
   // Narrow pressed returns at each back corner.
   for(let d of [-.278,.277])press(side,d,1.11,.593,.022,1.177,.006,.003,10,0x90958b)
 }
 press(2,0,1.108,.313,1.18,1.221,.009,.006,3,0x93988e)
 for(let u of [-.478,0,.478])press(2,u,1.109,.322,.036,1.169,.009,.005,10,0x8f9389)
 const assembly=shell.finish()
 let index23=0
 for(let [x,z,a] of []){
   const {p,b,block}=wall(x,z,a),id=index23++
   block(0,0,1.14,.62)
   const color=[0xf9fff8,0xe5edf8,0xf6eadf,0xf2f9fa,0xe5ede5][id]
   instance(assembly,coating,x,0,z,1,1,1,color,a)
   const base=[0xb2a899,0x918b81,0xbaa98f,0xa09d94,0x9c9483][id]
   // Retain the full original footprint and height at the paving.
   // The north-west box stands on asphalt, below the raised pavers.
   const toe=id===1?-.004:.167
   b(0,(.259+toe)*.5,0,1.35,.259-toe,.77,0x645e54,concrete,1)
   b(0,.365,0,1.327,.232,.751,base,concrete,1)
   b(0,.485,0,1.35,.047,.77,0xaaa59a,concrete,1)
   b(0,.512,0,1.222,.032,.677,0x3d403d,metal,1)
   b(0,1.1,0,1.161,1.224,.621,0x505145,metal,1)
   for(let j of [-1,1]){
     const u=j*.575
     for(let k of [.639,1.102,1.562]){
       const pin=p(u,.343,k)
       instance(rod,metal,pin.x,k,pin.z,.012,.092,.012,0x545752,0,2)
       for(let dh of [-.026,.026])instance(rod,metal,pin.x,k+dh,pin.z,.016,.042,.016,0x949381,0,2)
       b(u-j*.016,k,.348,.034,.044,.012,0x74776b,metal,2)
     }
     b(.082*j,1.082,.381,.024,.082,.024,0x232829,metal,1)
     b(.082*j,1.045,.374,.024,.018,.043,0x343837,metal,1)
     b(.082*j,1.124,.372,.024,.014,.036,0x76766f,metal,1)
     b(.082*j,1.017,.371,.006,.016,.004,black,mat,2)
     for(let d of [-.252,.252])for(let Y of [.551,1.651]){
       b(j*.596,Y,d,.011,.012,.012,0x5f6058,metal,2)
     }
   }
   function mark(pts,side,zone,c){
     plates.quad(pts.map(pt=>{const [u,h,d]=rotate(side,pt);return p(u,d,h).toArray()}),zone,c)
   }
   const n=id===0?.855:.837+.047*(id%3)
   b(.28,n,.349,.227,.123,.009,0x545851,metal,1)
   mark(rect(.28,n,.355,.216,.113),0,id===0?6:7,0xf5f1e3)
   for(let u of [.187,.373])b(u,n,.356,.007,.007,.003,0x6d6c62,metal,2)
   const side=id===2?1:0
   const D=side?.596:.347,offset=side?0:-.287,H=1.224-.053*(id%3)
   mark([[offset-.093,H-.079,D],[offset+.093,H-.079,D],[offset,H+.082,D]],side,8,0xdcd6c4)
   if(id!==3){
     const u=id%2?.182:-.289,y=1.193+.109*(id%3)
     mark([[u-.048,y-.072,.324],[u+.042,y-.047,.324],[u+.073,y+.058,.324],[u-.051,y+.051,.324]],2,9,0xa9a48f)
   }
 }
 instance(plates.finish(),coating,0,0,0,1,1,1,0xffffff)
}
