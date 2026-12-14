// Local +Z points towards the driver's cab. Most of the fittings share
// the same vertex streams and cost a single instanced draw per material.
const tramModel65=(()=>{
 const {v,at,L}=tram65,root=new T.Group(),body=new T.Group()
 root.name='Городской трамвай · Площадь Калинина'
 scene.add(root);root.add(body)
 const paint=standard(0xffffff,.47,.19),iron=standard(0xffffff,.42,.54)
 const lit=flat(0xffe8ae),head=flat(0xfff3cc),tail=flat(0xff230b)
 const glass=standard(0x41545b,.13,.34,{transparent:true,opacity:.43,depthWrite:false,envMapIntensity:1.83})
 const red=0xa4231e,cream=0xe5dfca,dark=0x252c2e,grey=0x666961,black=0x15191a
 const cube=new T.BoxGeometry(),disk=new T.CylinderGeometry(1,1,1,24),ball=new T.SphereGeometry(1,12,9)
 const bank=new Map(),o=new T.Object3D(),axis=V(0,1,0)
 function item(parent,g,m,c){
   let k=parent.id+'/'+g.id+'/'+m.id
   if(!bank.has(k))bank.set(k,{parent,g,m,list:[]})
   o.updateMatrix();bank.get(k).list.push([o.matrix.clone(),C(c)])
 }
 function box(x,y,z,w,h,d,c,m=paint,parent=body,rx=0,ry=0,rz=0,g=cube){
   o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);item(parent,g,m,c)
 }
 function bar(a,b,r,c,parent=body,m=iron){
   const p=V(...a),q=V(...b),d=q.clone().sub(p)
   o.position.lerpVectors(p,q,.5);o.scale.set(r,d.length(),r)
   o.quaternion.setFromUnitVectors(axis,d.normalize());item(parent,disk,m,c)
 }
 function panel(parent,x,y,z,w,h,a,tex,glow=.12){
   const q=new T.Mesh(pl,standard(0xffffff,.46,.09,{map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:glow}))
   q.position.set(x,y,z);q.rotation.y=a;q.scale.set(w,h,1)
   parent.add(q);return q
 }
 const label=(w,h,text,ink,base,font='bold')=>textureCanvas(w,h,(g,W,H)=>{
   g.fillStyle=base;g.fillRect(0,0,W,H)
   g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font=font+' '+floor(H*.76)+'px Arial'
   g.fillText(text,W/2,H*.535,W*.94)
 })
 const line=textureCanvas(1024,156,(g,w,h)=>{
   g.fillStyle='#121514';g.fillRect(0,0,w,h)
   g.textBaseline='middle';g.fillStyle='#ffb644';g.font='bold 142px Arial';g.fillText('5',27,85)
   g.fillRect(134,19,3,119);g.font='bold 94px Arial';g.fillText('ПЛ. КАЛИНИНА',164,81,837)
   g.fillStyle='#18150760'
   for(let i=0;i<w;i+=5)g.fillRect(i,0,1,h)
   for(let i=0;i<h;i+=5)g.fillRect(0,i,w,1)
 })
 const number=label(384,144,'3051','#f5edcf','#a4231e')
 const stripe=textureCanvas(2048,128,(g,w,h)=>{
   g.fillStyle='#aa261e';g.fillRect(0,0,w,h)
   for(let i=0;i<15;i++){
     let x=i*w/14;g.fillStyle='#57161088';g.fillRect(x,0,2,h)
     for(let j of [6,116]){g.fillStyle='#dc7767';g.fillRect(x+6,j,3,3)}
   }
   for(let i=0;i<3700;i++){
     const x=i*113.34%w,y=(.5+.5*sin(i*723.82))*h
     g.fillStyle=i%2?'#4a291823':'#ffc29b13';g.fillRect(x,y,1+i%4,1+i%3)
   }
   const grad=g.createLinearGradient(0,0,0,h)
   grad.addColorStop(0,'#1e0d0b30');grad.addColorStop(.25,'#ffba9500');grad.addColorStop(1,'#34282980')
   g.fillStyle=grad;g.fillRect(0,0,w,h)
 })
 const routeBoards=[]
 // Rolled roof shoulders, shallow chamfers at the ends and wraparound bands.
 function casing(y,h,w,d,bevel,c){
   box(0,y,0,w,h,d-2*bevel,c)
   for(let s of [-1,1]){
     box(0,y,s*(d-bevel)/2,w-2*bevel,h,bevel,c)
     for(let x of [-1,1])box(x*(w-bevel)/2,y,s*(d-bevel)/2,bevel*1.4143,h,.023,c,paint,body,0,s*x*PI/4)
   }
 }
 casing(.69,.49,2.39,14.35,.36,0x622822)
 casing(1.14,.52,2.47,14.52,.39,red)
 casing(1.43,.065,2.49,14.54,.39,0xf0b33a)
 casing(1.498,.083,2.50,14.56,.39,cream)
 casing(2.95,.42,2.475,14.50,.39,cream)
 casing(3.173,.083,2.50,14.55,.395,red)
 casing(3.247,.086,2.40,14.45,.39,0x8d9088)
 casing(3.321,.092,2.13,14.2,.35,0x83877e)
 box(0,.79,0,2.23,.19,13.93,0x383d3c)
 box(0,2.73,0,2.27,.046,13.91,0xd3cbb2)
 for(let j=-6;j<=6;j++)box(0,3.38,j,2.04,.021,.027,grey,iron)
 for(let z of [-4.9,-2.5,.05]){
   box(0,3.465,z,1.38,.158,1.66,0x858881,iron)
   for(let j=-7;j<=7;j++)box(0,3.552,z+j*.097,1.18,.021,.039,0x454a48,iron)
 }
 for(let x of [-.85,.85]){
   bar([x,3.4,-5.7],[x,3.4,5.74],.033,0x483a35)
   bar([x,2.51,-6.6],[x,2.51,6.6],.023,0xedac42)
   for(let z of [-4,-2,0,2,4])box(x,2.688,z,.105,.032,1.62,0xffffff,lit)
 }
 // Project the existing commuter portraits onto the front of each head.
 const faces=[[160,156,291],[162,454,590],[161,1075,1219],[787,764,905],[1106,457,590],[164,768,915],[786,150,286],[475,782,907]]
 const skin=standard(0xffffff,.88,0,{map:tex.portraits})
 const heads=new T.BufferGeometry(),xyz=[],uv=[],indices=[]
 function person(x,y,z,turn,id){
   const [u,v,chin]=faces[id],n=xyz.length/3
   for(let j=0;j<=10;j++)for(let i=0;i<=12;i++){
     const a=(i/12-.5)*2.7,b=(j/10-.5)*2.32,cs=cos(b),sy=sin(b)
     const side=.095*sin(a)*cs,depth=.118*cos(a)*cs
     xyz.push(x+side*cos(turn)+depth*sin(turn),y+.137*sy,z+depth*cos(turn)-side*sin(turn))
     uv.push((u+96*sin(a)*cs)/tex.portraits.image.width,1-(v-sy*(chin-v)*1.024)/tex.portraits.image.height)
     if(i<12&&j<10){const k=n+j*13+i;indices.push(k,k+1,k+13,k+1,k+14,k+13)}
   }
   box(x,y,z-.024,.093,.135,.092,0x473931,paint,body,0,turn,0,ball)
   box(x,y+.079,z-.013,.096,.074,.108,0x392d26,paint,body,0,turn,0,ball)
   box(x,y-.157,z,.061,.069,.063,0xab7252,paint,body,0,0,0,disk)
 }
 const doors=[]
 for(let s of [-1,1]){
   const x=s*1.205
   panel(body,s*1.238,1.144,0,13.70,.51,s*PI/2,stripe,.012)
   for(let y of [.49,.76,1.546,2.701,3.11])box(s*1.242,y,0,.043,.039,13.72,y<1?0x353734:0x797e78,iron)
   for(let j=0;j<11;j++){
     const z=(j-5)*1.24
     const entrance=s<0&&(j===1||j===5||j===9)
     if(entrance){
       box(-1.254,1.024,z,.017,1.053,1.245,0x292b29)
       for(let j=0;j<3;j++)box(-1.267,.62+j*.267,z,.016,.033,1.177,0xc5a654)
       for(let a of [-1,1])bar([-1.133,1.36,z+a*.52],[-1.133,2.66,z+a*.52],.021,0xe9ae37)
       for(let side of [-1,1]){
         const q=new T.Group();body.add(q);doors.push({q,side})
         const u=z+side*.311
         box(-1.274,1.61,u,.068,2.21,.61,cream,paint,q)
         box(-1.313,1.02,u,.023,1.009,.595,red,paint,q)
         box(-1.322,2.04,u,.018,1.031,.477,black,paint,q)
         box(-1.335,2.04,u,.014,.941,.396,0x314448,iron,q)
         box(-1.34,1.58,z+side*.025,.04,2.23,.04,black,paint,q)
         box(-1.335,1.43,u,.021,.038,.585,0xeab043,paint,q)
         box(-1.34,1.254,u,.02,.092,.30,0xf9e7c5,paint,q)
       }
       for(let i=0;i<3;i++)box(-1.28+i*.08,.5+i*.185,z,.19,.057,1.24,0xe8b239,iron)
       box(-1.29,2.754,z,.137,.108,2.56,0x7a7a6f,iron)
       continue
     }
     box(x,2.13,z,.045,1.18,1.218,0xffffff,glass)
     for(const y of [1.574,2.417,2.689])box(x,y,z,.065,.046,1.237,dark)
     for(const a of [-1,1]){
       box(x,2.133,z+a*.566,.083,1.154,.054,dark)
       box(x,2.133,z+a*.606,.097,1.21,.04,cream)
     }
     box(x,2.541,z,.057,.24,.036,dark)
     if(j>0&&j<10){
       box(s*.821,1.227,z,.56,.092,.51,0x805142)
       box(s*.821,1.486,z-.231,.559,.53,.087,0x6a3930,paint,body,-.12)
       bar([s*.626,.912,z],[s*.626,1.18,z],.031,grey)
       if(j%2===0)bar([s*.549,.9,z-.35],[s*.549,2.67,z-.35],.021,0xedb23d)
       if((j+(s>0?0:2))%3===0){
         box(s*.786,1.568,z,.227,.348,.18,[0x483c37,0x394a60,0x454b35][j%3],paint,body,0,0,0,ball)
         person(s*.786,2.01,z,s*.26,(j+(s>0?2:0))%8)
       }
     }
   }
   for(let z of [-3.76,3.76]){
     box(s*1.225,.619,z, .044,.397,2.81,0x342f2c)
     for(let i=0;i<11;i++)box(s*1.253,.67,z-1.17+i*.23,.035,.053,.153,0x604740)
   }
   panel(body,s*1.25,1.117,2.72,.68,.249,s*PI/2,number)
   routeBoards.push(panel(body,s*1.246,2.928,2.72,1.87,.284,s*PI/2,line,.7))
   for(let z of [-5.9,-2.3,2.3,5.9])box(s*1.245,.8,z,.043,.067,.14,0xf98f24,lit)
 }
 for(const s of [-1,1]){
   const z=s*7.21
   box(0,2.128,z,1.676,1.18,.033,0xffffff,glass)
   for(let x of [-.832,0,.832])box(x,2.114,z,.059,1.237,.077,dark)
   for(let y of [1.552,2.711])box(0,y,z,1.695,.07,.102,dark)
   for(let a of [-1,1]){
     box(a*1.04,2.126,s*7.03,.567,1.221,.042,0xffffff,glass,body,0,s*a*PI/4)
     box(a*1.199,2.12,s*6.831,.086,1.255,.095,cream)
     box(a*.736,1.129,s*7.274,.417,.327,.07,0x292b2b)
     for(let [r,d,m,col] of [[.139,7.326,iron,0xbfc2b8],[.104,7.343,s>0?head:tail,0xffffff]])
       box(a*.697,1.141,d*s,r,.027,r,col,m,body,PI/2,0,0,disk)
     box(a*.872,1.145,s*7.319,.062,.17,.045,0xff8125,lit)
     box(a*.84,3.054,s*7.249,.131,.081,.035,0xffffff,s>0?head:tail)
     if(s>0){
       bar([a*.35,1.578,7.314],[a*.555,2.046,7.316],.013,black)
       bar([a*.31,1.79,7.33],[a*.759,2.32,7.33],.019,black)
       bar([a*1.21,2.71,6.82],[a*1.49,2.54,6.96],.022,dark)
       box(a*1.49,2.39,6.964,.16,.35,.079,black)
     }
   }
   box(0,.761,s*7.185,2.03,.123,.22,0x252625,iron)
   box(0,.535,s*7.34,.32,.17,.33,0x3b3934,iron)
   for(let i=0;i<5;i++)box(0,.39+i*.063,s*7.214,1.81,.033,.042,0x494b4a,iron)
   panel(body,0,1.148,s*7.27,.679,.254,s<0?PI:0,number,.028)
   routeBoards.push(panel(body,0,2.943,s*7.27,1.719,.297,s<0?PI:0,line,.89))
 }
 // Driver's desk, partition, seat and uniform.
 box(0,1.458,6.7,1.813,.269,.517,0x424743)
 box(0,2.105,5.614,2.29,1.175,.03,0xffffff,glass)
 box(.397,1.575,6.078,.243,.321,.186,0x263b50,paint,body,.09,0,0,ball)
 person(.397,2.018,6.149,-.07,6)
 heads.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 heads.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 heads.setIndex(indices);heads.computeVertexNormals();body.add(new T.Mesh(heads,skin))
 for(let a of [-1,1])bar([.397+a*.215,1.782,6.15],[.397+a*.263,1.595,6.53],.064,0x263b50,body,paint)
 const bogies=[]
 for(const side of [-1,1]){
   const truck=new T.Group();root.add(truck)
   bogies.push({truck,side})
   box(0,.321,0,1.39,.32,2.2,0x252522,iron,truck)
   for(const z of [-.955,.955]){
     bar([-.94,.325,z],[.94,.325,z],.107,dark,truck)
     for(const s of [-1,1]){
       for(const [x,r,w,c] of [[.763,.326,.115,0x777775],[.698,.347,.021,0x434242],[.837,.249,.036,0x333332],[.861,.111,.046,0x5d5b55]])
         box(s*x,.326,z,r,w,r,c,iron,truck,0,0,PI/2,disk)
       box(s*.98,.349,z,.219,.207,.293,0x35332f,iron,truck)
     }
   }
   for(let x of [-1,1]){
     box(x,.431,0,.136,.155,2.37,0x3a3832,iron,truck)
     for(let j=-2;j<3;j++)box(x,.34+j*.056,0,.117,.033,.213,0x615950,iron,truck)
   }
 }
 // A diamond linkage raises the carbon shoe to the interpolated contact
 // wire. All links share the same hinges as the suspension height changes.
 const frame=new T.Group();body.add(frame);frame.position.set(0,3.605,3.49)
 for(let x of [-.57,.57])for(let z of [2.45,4.54])
   box(x,3.495,z,.094,.235,.094,0x51372d,iron,body,0,0,0,disk)
 for(let x of [-.57,.57])box(x,3.59,3.49,.068,.084,2.34,dark,iron)
 for(let x of [-.493,.493])for(let a of [-1,1]){
   bar([x,0,0],[x,.5,a*1.13],.032,0x462e27,frame)
   bar([x,.5,a*1.13],[x,1,0],.028,0x5e4133,frame)
   bar([x,.5,a*1.13],[-x,.5,a*1.13],.021,0x493935,frame)
   bar([x*.37,1,0],[x,.5,a*1.13],.017,0x44322d,frame)
 }
 for(let z of [-.117,.117]){
   bar([-1.02,1,z],[1.02,1,z],.022,dark,frame)
   for(let x of [-1,1])bar([x*1.02,1,z],[x*1.24,.903,z],.019,grey,frame)
 }
 for(const {parent,g,m,list} of bank.values()){
   const mesh=new T.InstancedMesh(g,m,list.length)
   list.forEach(([mat,c],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,c)})
   mesh.castShadow=m===paint||m===iron;mesh.receiveShadow=!m.isMeshBasicMaterial
   parent.add(mesh)
 }
 bank.clear()
 const shade=textureCanvas(128,512,(g,w,h)=>{
   const img=g.createImageData(w,h)
   for(let i=0;i<w*h;i++){
     const u=abs(i%w/64-1),v=abs(floor(i/w)/256-1)
     img.data[i*4+3]=225*(1-T.MathUtils.smoothstep(max(u,v),.51,1))
   }
   g.putImageData(img,0,0)
 })
 const shadow=new T.Mesh(pl,flat(0x170e09,{map:shade,transparent:true,depthWrite:false}))
 shadow.scale.set(3.54,15.15,1);shadow.rotation.x=-PI/2;grounds.add(shadow)
 // Yellow waiting strip and an enamel stop flag at the south platform.
 const stopFlag=textureCanvas(512,640,(g,W,H)=>{
   g.fillStyle='#1c4b86';g.fillRect(0,0,W,H);g.fillStyle='#f7f3e8';g.fillRect(23,23,466,594)
   g.fillStyle='#172431';g.fillRect(119,159,274,198);g.fillRect(153,130,205,22)
   g.fillStyle='#f7f3e8';g.fillRect(145,180,103,95);g.fillRect(264,180,103,95)
   for(const x of [171,341]){g.beginPath();g.arc(x,318,18,0,TAU);g.fill()}
   g.strokeStyle='#172431';g.lineWidth=15;g.beginPath()
   g.moveTo(256,132);g.lineTo(175,86);g.lineTo(256,42);g.lineTo(337,86);g.closePath()
   g.moveTo(182,356);g.lineTo(121,416);g.moveTo(330,356);g.lineTo(391,416);g.stroke()
   g.textAlign='center';g.fillStyle='#1c4b86';g.font='bold 112px Arial';g.fillText('5',256,523)
   g.font='bold 44px Arial';g.fillText('ПЛ. КАЛИНИНА',256,586,440)
 })
 const post=wall(-6.93,43.24,0)
 post.b(0,1.636,0,.073,2.96,.073,grey,iron);post.block(0,0,.1,.1)
 post.b(0,2.802,0,.605,.758,.05,0x354552,iron)
 for(const a of [-1,1])panel(scene,-6.93,2.802,43.24+a*.027,.593,.742,a<0?PI:0,stopFlag)
 for(let k=0;k<28;k++){
   const p=at(521+k*.707),q=at(521+(k+1)*.707)
   const s=rail.getTangentAt((521+k*.707)/L)
   const e=edge([p.x-s.z*2.22,p.z+s.x*2.22],[q.x-s.z*2.22,q.z+s.x*2.22])
   e.b(e.len/2,.151,0,e.len-.036,.009,.117,0xf1be54,paint)
 }
 const height=p=>.0285+.142*(1-T.MathUtils.smoothstep(hypot(p.x,p.z),45.2,47.8))
 function contact(s){
   const t=s/L
   let lo=0,hi=pickups65.length-1
   if(hi<1||t<pickups65[0].t||t>pickups65[hi].t)return 5.82
   while(hi-lo>1){const mid=(lo+hi)>>1;if(pickups65[mid].t<t)lo=mid;else hi=mid}
   const a=pickups65[lo],b=pickups65[hi],f=(t-a.t)/max(1e-8,b.t-a.t)
   return 5.82-4*f*(1-f)*clamp(a.pt.distanceToSquared(b.pt)*.000148,.011,.175)
 }
 let prior=-1
 function update(){
   const b=v.bound,heading=atan2(b.s,b.c)
   if(prior!==v.at){
     prior=v.at
     let rise=0,dy=0
     for(const {truck,side} of bogies){
       const s=v.at+side*3.76,p=at(s),q=rail.getTangentAt(s/L),y=height(p)
       truck.position.set(p.x,y,p.z);truck.rotation.y=atan2(q.x,q.z)
       rise+=y*.5;dy+=side*y
     }
     body.position.set(b.x,rise,b.z)
     body.rotation.set(-atan2(dy,7.52),heading,0,'YXZ')
     frame.scale.y=contact(v.at+3.49)-rise-3.605-dy*3.49/7.52-.027
     shadow.position.set(b.x,rise-.015,b.z);shadow.rotation.set(-PI/2,heading,0,'YXZ')
     shadow.visible=abs(dy)<.01
   }
   for(const {q,side} of doors){q.position.z=side*.616*v.door;q.position.x=-.044*min(1,v.door*6)}
   tail.color.setRGB(v.braking?4.3:1.17,.018,.003)
   head.color.setRGB(3.72,3.14,2.31)
   lit.color.setRGB(1.2,1.01,.72).multiplyScalar(.71+night40.value*1.75)
   for(const board of routeBoards)board.material.emissiveIntensity=.68+night40.value*.74
 }
 let channel
 function sound(){
   if(!channel){
     const pan=audio.createPanner(),gain=audio.createGain(),motor=audio.createOscillator()
     pan.distanceModel='inverse';pan.refDistance=6;pan.rolloffFactor=1.48;pan.connect(master)
     motor.type='triangle';motor.connect(gain);gain.gain.value=0;gain.connect(pan);motor.start()
     channel={pan,gain,motor,noise:noiseSource(pan,1220,0),bell:v.bell,beat:0}
   }
   const {pan,gain,motor,noise}=channel,t=audio.currentTime
   const level=state==='walk'?min(1,v.speed*.19):0
   pan.positionX.setTargetAtTime(v.bound.x,t,.06);pan.positionY.value=1;pan.positionZ.setTargetAtTime(v.bound.z,t,.06)
   motor.frequency.setTargetAtTime(64+v.speed*21,t,.11)
   gain.gain.setTargetAtTime(level*.116,t,.15);noise.gain.setTargetAtTime(level*.25,t,.1)
   const beat=floor(v.rolling/11.5)
   if(channel.beat!==beat&&level>.1&&abs(beat-channel.beat)===1)noiseSource(pan,438,.52,.098)
   channel.beat=beat
   if(channel.bell!==v.bell&&state==='walk')for(let freq of [767,1193,1645]){
     const a=audio.createOscillator(),g=audio.createGain()
     a.frequency.value=freq;a.connect(g);g.connect(pan)
     g.gain.setValueAtTime(.073,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.16)
     a.start(t);a.stop(t+1.19)
   }
   channel.bell=v.bell
 }
 return {update,sound,body,frame,bogies}
})()
