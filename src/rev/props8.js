 // Shared hardware. Colour the small fittings per vertex so each prop needs one extra mesh at most.
 function fittings8(callback){
  let p=[],n=[],c=[],i=[]
  callback((g,shade,x,y,z,w,h,d,yaw=0,rx=0)=>{
   const q=new T.Quaternion().setFromEuler(new T.Euler(rx,yaw,0)),o=V(x,y,z),color=C(shade)
   let start=p.length/3,a=g.attributes.position,b=g.attributes.normal
   for(let j=0;j<a.count;j++){
    let loc=V(w*a.getX(j),h*a.getY(j),d*a.getZ(j)).applyQuaternion(q).add(o)
    let normal=V(b.getX(j)/w,b.getY(j)/h,b.getZ(j)/d).normalize().applyQuaternion(q)
    p.push(...loc.toArray());n.push(...normal.toArray());c.push(color.r,color.g,color.b)
    if(!g.index)i.push(start+j)
   }
   if(g.index)for(let j of g.index.array)i.push(start+j)
  })
  let g=new T.BufferGeometry()
  for(let [key,arr] of [['position',p],['normal',n],['color',c]])g.setAttribute(key,new T.Float32BufferAttribute(arr,3))
  g.setIndex(i)
  return g
 }
 const phoneParts8=fittings8(add=>{
  add(new RoundedBoxGeometry(.026,.033,.0038,1,.003),0x2f3439,.019,.064,.006,1,1,1)
  for(let y of [.058,.071]){
   add(rod,0x66676a,.022,y,.0081,.0061,.0024,.0061,0,PI/2)
   add(rod,0x0b121d,.022,y,.0091,.0053,.0014,.0053,0,PI/2)
   add(rod,0x294859,.022,y,.0099,.0036,.0008,.0036,0,PI/2)
   add(rod,0x090b15,.022,y,.0103,.0021,.0005,.0021,0,PI/2)
  }
  add(rod,0xd6cbbb,.011,.066,.0081,.0025,.001,.0025,0,PI/2)
  add(unit,0x858182,.0363,.032,.0002,.0018,.018,.003)
  add(unit,0x858182,-.0363,.048,.0002,.0018,.026,.003)
  add(unit,0x696d70,0,.081,-.00567,.019,.001,.0008)
  add(unit,0x59595a,0,-.062,.0007,.014,.0015,.002)
 })
 const phoneSkin8=standard(0xffffff,.267,.44,{vertexColors:true})
 const screen8=textureCanvas(160,338,(g,w,h)=>{
  g.fillStyle='#1d2934';g.fillRect(0,0,w,h);g.fillStyle='#a4c7de'
  g.font='bold 11px Arial';g.fillText('Сообщения',12,27)
  for(let j=0;j<5;j++){
   let x=j%2?31:6,y=j*47+48
   g.fillStyle=j%2?'#245775':'#384652';g.fillRect(x,y,119,37)
   for(let i=0;i<3;i++){g.fillStyle='#b4c4c6';g.fillRect(x+5,y+8+8*i,89-(j*8+i*23)%40,2)}
  }
  g.fillStyle='#34404b';g.fillRect(7,292,146,23)
  g.fillStyle='#829199';g.fillRect(59,328,42,2)
 })
 phoneMat.map=phoneMat.emissiveMap=screen8
 phoneMat.color.setHex(0xa2b3c2);phoneMat.emissive.setHex(0x63758a)
 const handles8=[-1,1].map(s=>new T.TubeGeometry(new T.CatmullRomCurve3(
   [[26,-99,-99],[23,-63,-91],[14,-18,-69],[6,10,-47],[4.89,14,-26],[4.89,14,26],[6,10,47],[14,-18,69],[23,-63,91],[26,-99,99]].map(([x,y,z])=>V(s*x*.001,y*.001,z*.001))
 ),24,.0049,7,false))
 const hardware8=fittings8(add=>{
  for(let s of [-1,1])for(let q of [-1,1]){
   add(unit,0x342e27,s*.031,-.098,.098*q,.028,.014,.03)
   add(unit,0x94754d,s*.031,-.092,.098*q,.029,.007,.024)
   add(rod,0x856c4e,s*.048,-.088,.098*q,.003,.007,.003,0,PI/2)
  }
  add(unit,0x36312d,0,-.087,0,.006,.004,.27)
  add(unit,0x947658,0,-.083,.107,.017,.004,.025)
  add(unit,0x52473b,.075,-.208,0,.005,.009,.246)
  add(unit,0x987a58,.079,-.209,.094,.005,.013,.009)
  add(unit,0x9a815e,.081,-.224,.094,.004,.024,.012)
  for(let i=0;i<22;i++)add(unit,0x847763,.077,-.208,(i-11)*.0104,.003,.005,.004)
 })
 const bagParts8=standard(0xffffff,.425,.384,{vertexColors:true})
 const strap8=fittings8(add=>{
  // Webbing bends back into the front of the pack, around the side of the rib cage.
  const p=[],n=[],i=[]
  const points=[[.109,.362,-.166],[.116,.42,-.103],[.13,.453,-.048],[.132,.461,.01],[.129,.439,.073],[.124,.392,.104],[.121,.335,.115],[.122,.282,.119],[.127,.206,.105],[.137,.136,.093],[.15,.101,.082],[.173,.073,.04],[.18,.058,-.035],[.161,.054,-.095],[.113,.058,-.137]].map(a=>V(...a))
  for(let j=0;j<points.length;j++){
   let t=points[min(j+1,points.length-1)].clone().sub(points[max(j-1,0)]).normalize()
   let bin=V().crossVectors(t,V(1,0,0)).normalize(),w=V().crossVectors(bin,t)
   for(let k=0;k<=8;k++){
    const a=k*TAU/8,b=Math.sign(cos(a))*Math.pow(abs(cos(a)),.5),z=Math.sign(sin(a))*Math.pow(abs(sin(a)),.54)
    const q=points[j].clone().addScaledVector(w,.022*b).addScaledVector(bin,.006*z)
    p.push(q.x,q.y,q.z)
    if(j&&k){let v=p.length/3-1;i.push(v-10,v-9,v,v-10,v,v-1)}
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(i);g.computeVertexNormals()
  add(g,0xffffff,0,0,0,1,1,1)
  for(let j of [-1,1])add(unit,0x9b9992,.129+j*.023,.205,.123,.006,.044,.013,0,.38)
  for(let j of [-1,1])add(unit,0xb5b5ab,.129,.205+j*.019,.124+j*.008,.05,.005,.016,0,.38)
  add(unit,0x979592,.129,.205,.123,.051,.004,.016,0,.38)
  for(let j=4;j<8;j++){
   const a=points[j],b=points[j+1],cx=(a.x+b.x)*.5,cy=(a.y+b.y)*.5,cz=(a.z+b.z)*.5
   const slope=atan2(a.z-b.z,a.y-b.y)
   for(const dir of [-1,1])add(unit,0x787777,cx+.017*dir,cy-.005*sin(slope),cz+.005*cos(slope),.0016,a.distanceTo(b),.002,0,slope)
  }
 })
